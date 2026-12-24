/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var nt=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var Se=(m,p)=>()=>{try{return p||m((p={exports:{}}).exports,p),p.exports}catch(o){throw p=0,o}};var $n=(m,p,o,S)=>{if(p&&typeof p=="object"||typeof p=="function")for(let F of _n(p))!En.call(m,F)&&F!==o&&nt(m,F,{get:()=>p[F],enumerable:!(S=In(p,F))||S.enumerable});return m};var ke=(m,p,o)=>(o=m!=null?kn(Tn(m)):{},$n(p||!m||!m.__esModule?nt(o,"default",{value:m,enumerable:!0}):o,m));var at=Se(()=>{(function(){"use strict";var m=4,p=2500,o=3e3,S=Object.create(null);function F(){return Date.now()}function T(_,A){return(A?"ok:":"err:")+_}function C(_,A){return"var("+_+", "+A+")"}function L(_){return _?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function H(_){for(var A=Array.prototype.slice.call(_.children);A.length>m;){var $=A.shift();$&&$.parentNode&&$.parentNode.removeChild($)}}function E(_,A){_.remaining=A,_.startedAt=F(),_.timer=setTimeout(function(){g(_)},A)}function I(_){_.timer&&(clearTimeout(_.timer),_.timer=null,_.remaining=Math.max(600,_.remaining-(F()-_.startedAt)))}function y(_){_.timer||!_.el.parentNode||E(_,_.remaining)}function g(_){clearTimeout(_.timer),_.timer=null,_.key&&S[_.key]===_&&delete S[_.key];var A=_.el;!A||!A.parentNode||(A.style.opacity="0",A.style.transform="translateX(8px)",setTimeout(function(){A.parentNode&&A.parentNode.removeChild(A)},180))}function R(_,A){var $=document.getElementById("toast-container");if($){A=A!==!1;var N=T(String(_),A),x=S[N];if(x&&x.el.parentNode&&F()-x.startedAt<p){x.count+=1,x.countEl&&(x.countEl.textContent="\xD7"+x.count,x.countEl.hidden=!1),I(x),y(x);return}var b=A?C("--color-ink-success","#639922"):C("--color-ink-error","#e24b4a"),d=C("--color-surface","#ffffff"),w=C("--color-text-primary","#1a1a1a"),f=C("--color-border-soft","rgba(0,0,0,.12)"),a=document.createElement("div");a.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+d,"color:"+w,"border:1px solid "+f,"border-left:3px solid "+b,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var i=document.createElement("span");i.style.cssText="display:inline-flex;color:"+b+";flex:0 0 auto",i.innerHTML=L(A);var n=document.createElement("span");n.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",n.textContent=_;var e=document.createElement("span");e.hidden=!0,e.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",a.appendChild(i),a.appendChild(n),a.appendChild(e),$.appendChild(a),H($),requestAnimationFrame(function(){a.style.opacity="1",a.style.transform="translateX(0)"});var u={key:N,el:a,countEl:e,count:1,timer:null,remaining:o,startedAt:F()};S[N]=u,E(u,o),a.addEventListener("mouseenter",function(){I(u)}),a.addEventListener("mouseleave",function(){y(u)}),a.addEventListener("focusin",function(){I(u)}),a.addEventListener("focusout",function(){y(u)})}}window.showToast=R})()});var it=Se(()=>{(function(){"use strict";var m="admin-details-open-state";function p(){try{return JSON.parse(localStorage.getItem(m))||{}}catch{return{}}}function o(b){try{localStorage.setItem(m,JSON.stringify(b))}catch{}}var S={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function F(b){return b==null?"":String(b).replace(/[&<>"']/g,function(d){return S[d]})}function T(){var b=document.querySelector("script[nonce]");return b&&b.nonce||""}function C(b,d){var w=T();return"<style"+(b?' id="'+F(b)+'"':"")+(w?' nonce="'+F(w)+'"':"")+">"+(d||"")+"</style>"}var L='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',H=[],E=null;function I(b){if(!b)return!1;for(var d=b,w=null;d&&d!==document.documentElement;w=d,d=d.parentElement)if(d.style&&d.style.display==="none"||d.tagName==="DETAILS"&&!d.open&&!(w&&w.tagName==="SUMMARY"))return!1;return!!(b.offsetParent||b.getClientRects().length)}function y(){var b=document.hidden;H.forEach(function(d){var w=typeof d.el=="function"?d.el():d.el,f=!b&&I(w);if(f&&!d.timer){if(d.immediate!==!1)try{d.tick()}catch{}d.timer=setInterval(d.tick,d.intervalMs)}else!f&&d.timer&&(clearInterval(d.timer),d.timer=0)})}function g(b){var d={el:b.el,intervalMs:b.intervalMs,tick:b.tick,immediate:b.immediate,timer:0};return H.push(d),E||(E=new MutationObserver(function(){y()}),E.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){d.timer&&clearInterval(d.timer);var f=H.indexOf(d);f!==-1&&H.splice(f,1)}}function R(b){let d=document.createElement("textarea");d.value=b,d.setAttribute("readonly",""),d.style.position="fixed",d.style.opacity="0",document.body.appendChild(d),d.select();let w=!1;try{w=!!document.execCommand("copy")}catch{w=!1}return document.body.removeChild(d),w}function _(b,d){let w=i=>window.ServerI18n?window.ServerI18n.t(i):i,f=i=>(window.showToast&&window.showToast(i?d||w("sohCopied"):w("sohCopyFailed"),i),i);if(!b)return Promise.resolve(f(!1));let a=navigator.clipboard;return a&&typeof a.writeText=="function"?a.writeText(b).then(()=>f(!0),()=>f(R(b))):Promise.resolve(f(R(b)))}let A=/^[=+\-@\t\r\n]/;function $(b){let d=b==null?"":String(b);return typeof b=="string"&&A.test(d)?"'"+d:d}function N(b){let d=$(b);return/[",\r\n]/.test(d)?'"'+d.replace(/"/g,'""')+'"':d}function x(b){let d=new Blob([JSON.stringify(b,null,2)],{type:"application/json;charset=utf-8"}),w=URL.createObjectURL(d),f=document.createElement("a");f.href=w,f.download="audit-"+new Date().toISOString().replace(/[:.]/g,"-")+".json",document.body.appendChild(f),f.click(),f.remove(),setTimeout(function(){URL.revokeObjectURL(w)},1e3)}window.AdminUtils={downloadAuditJson:x,csvCell:N,csvSafeText:$,copyText:_,DETAILS_STATE_KEY:m,loadDetailsState:p,saveDetailsState:o,escapeHtml:F,cspNonce:T,styleTag:C,closeIcon:L,pollWhileVisible:g}})()});var st=Se(()=>{(function(m){"use strict";let p={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",section:"admin-backup-v2-page"},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function o(R){return Array.isArray(R.sections)?R.sections:R.section?[R.section]:[]}function S(R){return!!p[R]}function F(R){return p[R]||null}let T={moderation:{filters:"blacklist",fingerprints:"bans"}},C={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function L(R,_){if(!_)return null;let A=C[R]&&C[R][_];if(A)return{tab:null,section:A};let $=p[R];if(!$)return null;let N=$.tabs.find(x=>x.folds&&x.folds[_]);return N?{tab:N.slug,section:N.folds[_]}:null}function H(R,_){let A=p[R];if(!A)return null;let $=d=>A.tabs.some(w=>w.slug===d),N=L(R,_);if(N)return N.tab;let x=T[R]?.[_];if(x&&$(x))return x;if(_&&$(_))return _;let b=m.AdminRouter?.tabMemory?.get?.(R);return b&&$(b)?b:A.defaultTab}function E(R,_,A){let $=p[R];if(!$)return null;let N=document.createElement("div");return N.className="admin-tabs-strip",N.dataset.nav=R,N.setAttribute("role","tablist"),N.setAttribute("aria-label",ServerI18n.t("ariaTabsOf",{name:ServerI18n.t("adminRouteTitle_"+R)})),$.tabs.forEach(x=>{let b=document.createElement("button");b.type="button",b.className="admin-tabs-btn"+(x.slug===_?" is-active":""),b.dataset.nav=R,b.dataset.tab=x.slug,b.tabIndex=x.slug===_?0:-1,b.setAttribute("role","tab"),b.setAttribute("aria-selected",x.slug===_?"true":"false");let d=document.createElement("span");d.className="admin-tabs-btn-label",d.textContent=x.labelKey?ServerI18n.t(x.labelKey):x.label,b.appendChild(d);let w=document.createElement("span");w.className="admin-tabs-btn-count",w.dataset.tabCount=x.slug,w.textContent=I[R]&&I[R][x.slug]?I[R][x.slug]:"",b.appendChild(w),b.addEventListener("click",()=>{typeof A?.onSelect=="function"&&A.onSelect(x.slug)}),N.appendChild(b)}),N.addEventListener("keydown",x=>{let b=Array.from(N.querySelectorAll('[role="tab"]')),d=b.indexOf(x.target);if(d<0)return;let w={ArrowLeft:(d+b.length-1)%b.length,ArrowRight:(d+1)%b.length,Home:0,End:b.length-1}[x.key];Number.isInteger(w)&&(x.preventDefault(),b[w].click())}),N}let I={};function y(R,_,A){if(!p[R])return;I[R]=I[R]||{},I[R][_]=A==null?"":String(A);let $=document.querySelector('.admin-tabs-strip[data-nav="'+R+'"] [data-tab-count="'+_+'"]');$&&($.textContent=I[R][_])}function g(R,_,A){let $=p[R];!$||!A||$.tabs.forEach(N=>{let x=N.slug===_,b=new Map;o(N).forEach(d=>{let w=A.querySelector("#"+d);if(!w)return;w.style.display=x?"":"none";let f=b.get(w.parentElement);x&&N.folds&&f&&f.nextElementSibling!==w&&f.after(w),b.set(w.parentElement,w)})})}m.AdminTabs={hasTabsFor:S,getConfig:F,foldFor:L,resolveActiveTab:H,renderTabStrip:E,applyTabSectionVisibility:g,setTabCount:y}})(window)});var ot=Se(()=>{(function(){"use strict";let m={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=m;let p={_key:T=>"admin:tab:"+T,get(T){try{return sessionStorage.getItem(this._key(T))||null}catch{return null}},set(T,C){try{C?sessionStorage.setItem(this._key(T),C):sessionStorage.removeItem(this._key(T))}catch{}}};function o(T){let C=(T||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return C?{nav:C[1],tab:C[2]||null}:null}function S(T,C){return C?"#/"+T+"/"+C:"#/"+T}function F(T,C){let L=m[T]?T:"live";L!==T&&(C=null);let H=window.AdminTabs,E=H?.hasTabsFor?.(L)?H.resolveActiveTab(L,C):null,I=H?.foldFor?H.foldFor(L,C):null;return{route:L,tab:E,fold:I?C:null,foldSection:I?I.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:p,parseHash:o,buildHash:S,resolveRoute:F,resolve(T){let C=o(T);return C?F(C.nav,C.tab):null}})})()});var rt=Se(()=>{(function(){"use strict";let m=window.ADMIN_ROUTES,p=window.AdminRouter.parseHash,o=window.AdminRouter.buildHash,S=window.AdminRouter.resolveRoute,F=null,T=null,C={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function L(){Object.values(C).forEach(E=>{let I=document.getElementById(E.containerId);I&&E.orderedIds.forEach(y=>{let g=document.getElementById(y);g&&g.parentElement!==I&&I.appendChild(g)})})}function H(){let E=document.querySelector(".admin-dash-grid");if(!E)return;let I="live",y=null;function g(r){return C.moderation.orderedIds.indexOf(r)!==-1?"moderation-grid":C.assets.orderedIds.indexOf(r)!==-1?"assets-grid":"settings-grid"}function R(){let r=E.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),c=E.querySelector("[data-route-note]"),t=E.querySelector("[data-route-action]"),s=t?Array.prototype.slice.call(t.children):[],l=z=>z.querySelector(".admin-ui-page-actions")||s.find(M=>M._adminHomeHead===z)||null,h=(z,M)=>{t&&(s.forEach(v=>{v!==z&&(v._adminHomeHead?v._adminHomeHead.appendChild(v):v.remove())}),z&&z.parentNode!==t&&(z._adminHomeHead=M,t.appendChild(z)))};if(!r){h(null,null);return}let q=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(I)),B=Array.prototype.slice.call(E.querySelectorAll(".admin-ui-page-head"));B.forEach(z=>z.classList.remove("is-merged-into-topbar"));let P=(m[I]?.title||"").trim().replace(/\s+/g," "),K=null,J=null,re=null;if(B.forEach(z=>{let M=z.querySelector(".admin-ui-page-title"),v=M&&M.textContent.trim().replace(/\s+/g," ");if(v&&(q||v===r||v===P)){if(z.offsetParent!==null){K===null&&(K=z.querySelector(".admin-ui-page-note")?.innerHTML||"");let U=l(z);U&&!J&&(J=U,re=z)}z.classList.add("is-merged-into-topbar")}}),h(J,re),c){let z=K||"";c.innerHTML!==z&&(c.innerHTML=z),c.toggleAttribute("hidden",!K)}}function _(){let r=m[I],c=new Set((r.sections||[]).map(g)),t=s=>Array.from(s.children).some(l=>getComputedStyle(l).display!=="none");E.querySelectorAll(".admin-route-sections").forEach(s=>{if(!c.has(s.id)){s.style.display="none";return}s.style.display="",s.style.display=t(s)?"":"none"})}let A=()=>{let r=m[I],c=new Set(r.sections);E.querySelectorAll('[id^="sec-"]').forEach(t=>{t.id&&(t.style.display=c.has(t.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.(I)&&window.AdminTabs.applyTabSectionVisibility(I,y,E),_(),R()},$=null,N=null;function x(){let r=N&&document.getElementById(N);!r||!r.getClientRects().length||(N=null,r.tagName==="DETAILS"&&(r.open=!0),r.scrollIntoView({block:"start"}))}function b(r){let c=window.location.hash||"",t=c.indexOf("?");if(t===-1)return"";let s=p(c);if(!s)return"";let l=S(s.nav,s.tab);return l.route===r.route&&(l.tab||null)===(r.tab||null)&&(l.fold||null)===(r.fold||null)?c.slice(t):""}let d=(r,c)=>{let t=S(r,c);I=t.route,E.dataset.activeRoute=I;let s=t.tab,l=(t.fold?o(I,t.fold):o(I,s))+b(t);if(window.location.hash!==l){try{history.replaceState(null,"",l)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let h=m[I];Array.from(E.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(z=>{let M=z.dataset.route===I;z.classList.toggle("is-active",M),z.setAttribute("aria-selected",M?"true":"false")});let B=E.querySelector("[data-route-title]");var P=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(z){return z},K="adminRouteTitle_"+I,J=P(K);B&&(B.textContent=J!==K?J:h.title);let re=I==="live";E.querySelectorAll('[data-route-view="dashboard"]').forEach(z=>{z.style.display=re?"":"none"}),y=s,s&&window.AdminRouter?.tabMemory?.set?.(I,s),E.dataset.activeLeaf=s||I,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:I,leaf:s}})),A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:I,leaf:s}})),_(),R(),w(I,s),t.fold!==$&&($=t.fold,N=t.foldSection),x();try{history.replaceState(null,"",l)}catch{}};function w(r,c){let t=E.querySelector("[data-admin-tabs-host]");if(!t){let l=E.querySelector(".admin-dash-topbar");if(!l)return;t=document.createElement("div"),t.dataset.adminTabsHost="",l.insertAdjacentElement("afterend",t)}let s=t.contains(document.activeElement);if(t.innerHTML="",window.AdminTabs?.hasTabsFor?.(r)&&c){t.hidden=!1;let l=window.AdminTabs.renderTabStrip(r,c,{onSelect:h=>d(r,h)});if(l){t.appendChild(l);let h=l.querySelector('[aria-selected="true"]');if(h){s&&h.focus({preventScroll:!0});let q=h.getBoundingClientRect(),B=l.getBoundingClientRect();(q.right>B.right||q.left<B.left)&&(l.scrollLeft+=q.left-B.left-(B.width-q.width)/2)}}t.classList.remove("admin-tabs-host--accordion");return}t.classList.remove("admin-tabs-host--accordion"),t.hidden=!0}T&&window.removeEventListener("hashchange",T),T=()=>{if(!E.isConnected)return;let r=p(window.location.hash);r&&d(r.nav,r.tab)},window.addEventListener("hashchange",T),E.querySelectorAll("[data-route]").forEach(r=>{r.addEventListener("click",c=>{c.preventDefault(),d(r.dataset.route)})});let f=p(window.location.hash);d(f?.nav||"live",f?.tab||null),window._adminNavigateTo=()=>d(I,$||y);let a=!1,i=0,n=0;function e(){if(a)return;a=!0;let r=()=>{a&&(a=!1,i&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(i),clearTimeout(n),i=0,n=0,E.isConnected&&(A(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:I,leaf:y}})),x()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(i=requestAnimationFrame(r),n=setTimeout(r,100)):n=setTimeout(r,0)}let u=E.querySelector(".admin-dash-main");u&&typeof MutationObserver=="function"&&(F?.disconnect(),F=new MutationObserver(r=>{let c=r.some(({target:t})=>t.matches(".admin-route-sections"));c&&L(),(c||r.some(({target:t})=>t.closest(".admin-ui-page-head")||t.parentElement?.matches(".admin-route-sections")))&&e()}),F.observe(u,{childList:!0,subtree:!0}),e())}window.addEventListener("beforeunload",()=>{F&&(F.disconnect(),F=null)}),Object.assign(window.AdminRouter,{init:H,syncSectionLayout:L})})()});var lt=Se(()=>{(function(m,p){"use strict";let o="data-quick-action-host",S="admin-quick-action-bar";function F(E){if(E?.host instanceof HTMLElement)return E.host;let I=p.querySelector(".admin-dash-main");if(!I)return p.body;let y=I.querySelector(`[${o}]`);if(!y){y=p.createElement("div"),y.setAttribute(o,"");let g=I.querySelector(".admin-dash-topbar"),_=I.querySelector("[data-admin-tabs-host]")||g;_&&_.parentNode?_.insertAdjacentElement("afterend",y):I.prepend(y)}return y}function T(E,I){typeof m.showToast=="function"&&m.showToast(E,I!==!1)}function C({label:E,undoLabel:I,onUndo:y,windowMs:g}){let R=F(),_=R.querySelector("."+S);_&&_.remove();let A=p.createElement("div");A.className=S,A.setAttribute("role","status"),A.setAttribute("aria-live","polite");let $=p.createElement("span");$.className=S+"-text",$.textContent="\u2713 "+E,A.appendChild($);let N=p.createElement("button");N.type="button",N.className=S+"-undo",N.textContent="\u21B6 "+(I||ServerI18n.t("qaUndoLabel")),A.appendChild(N);let x=()=>{A.classList.add("is-leaving"),setTimeout(()=>A.remove(),200)},b=setTimeout(x,g||5e3);return N.addEventListener("click",async()=>{clearTimeout(b),N.disabled=!0,N.textContent=ServerI18n.t("qaUndoing");try{await y(),T(ServerI18n.t("qaUndone"),!0)}catch(d){T(ServerI18n.t("qaUndoFailed",{msg:d?.message||String(d)}),!1)}finally{x()}}),R.appendChild(A),requestAnimationFrame(()=>A.classList.add("is-entering")),A}function L(E){if(!E||typeof E!="object")return;let I=E.label||ServerI18n.t("qaDone");E.toast!==!1&&T(I,!0),E.undo&&typeof E.undo.run=="function"&&C({label:I,undoLabel:E.undo.label,onUndo:E.undo.run,windowMs:E.undo.window})}function H(){p.querySelectorAll("."+S).forEach(E=>E.remove())}m.AdminQuickAction={fire:L,dismissAll:H}})(window,document)});var dt=Se(()=>{(function(){"use strict";let m="admin-hud-modal-root",p=null,o=null,S='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function F(){let H=document.getElementById(m);return H?Array.prototype.slice.call(H.querySelectorAll(S)).filter(E=>E.offsetParent!==null||E===document.activeElement):[]}function T(H){let E=document.getElementById(m);if(E&&E.remove(),p&&(p(H),p=null),document.removeEventListener("keydown",C),o&&typeof o.focus=="function")try{o.focus()}catch{}o=null}function C(H){if(H.key==="Escape"){H.preventDefault(),T(!1);return}if(H.key==="Tab"){let E=F();if(!E.length){H.preventDefault();return}let I=E[0],y=E[E.length-1],g=document.activeElement;H.shiftKey?(g===I||!E.includes(g))&&(H.preventDefault(),y.focus()):(g===y||!E.includes(g))&&(H.preventDefault(),I.focus())}}function L(H){return new Promise(E=>{p&&T(!1),p=E,o=document.activeElement;let{icon:I="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:g="",severity:R="warn",body:_="",titleText:A,bodyText:$,confirmLabel:N=ServerI18n.t("hudConfirmLabel"),cancelLabel:x=ServerI18n.t("cancel"),width:b=480,defaultFocus:d}=H||{},w=document.createElement("div");w.id=m,w.className=`admin-hud-modal admin-hud-modal--${R}`,w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.setAttribute("aria-labelledby","admin-hud-modal-title");let f=g?`<div class="admin-hud-modal__subtitle">${g}</div>`:"",a=typeof _=="string"?_:"",i=typeof _!="string"&&_&&_.nodeType;if(w.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${b}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${I}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${f}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${a}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${x}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${N}</button>
          </div>
        </div>`,A!=null){let e=w.querySelector(".admin-hud-modal__title");e&&(e.textContent=String(A))}if($!=null){let e=w.querySelector("[data-modal-body]");e&&(e.textContent=String($))}if(i){let e=w.querySelector("[data-modal-body]");e.innerHTML="",e.appendChild(_)}w.addEventListener("click",function(e){let u=e.target.closest("[data-modal-action]");u&&(e.stopPropagation(),T(u.dataset.modalAction==="confirm"))}),document.body.appendChild(w),document.addEventListener("keydown",C);let n=d==="cancel"||d==="confirm"?d:R==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{w.querySelector(`.admin-hud-modal__btn--${n}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:L}})()});var ct=Se(()=>{(function(){"use strict";var m=8,p=30;function o($,N){return window.ServerI18n?window.ServerI18n.t($,N):$}function S($,N){return $?$.length>N?$.slice(0,N)+"\u2026":$:""}function F($){return o($==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function T($,N){return $==="keyword"?S(N,p):N.slice(0,m)}async function C($,N,x){if(!N)return{ok:!1,error:"empty-value"};try{var b={type:$==="keyword"?"keyword":"fingerprint",value:N};x&&(b.reason=x);var d=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return d.ok?{ok:!0}:{ok:!1,error:"HTTP "+d.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function L($,N,x){if(!$)return{ok:!1,error:"empty-fingerprint"};var b=parseInt(N||0,10)||0;try{var d=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:$,duration_s:b,reason:x||"",kind:"ban"})});return d.ok?{ok:!0}:{ok:!1,error:"HTTP "+d.status}}catch(w){return{ok:!1,error:w&&w.message||"network"}}}async function H($){if(!$)return{ok:!1,error:"empty-message-id"};try{var N=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:$})});return N.ok?{ok:!0}:{ok:!1,error:"HTTP "+N.status}}catch(x){return{ok:!1,error:x&&x.message||"network"}}}function E($,N){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:o("lfBlockTitle"),subtitle:o("cfmSubBlockFuture"),severity:"danger",bodyText:o("blockConfirm").replace("{label}",F($)).replace("{display}",T($,N)),confirmLabel:o("lfBlockTitle")}):(window.showToast&&window.showToast(o("blockFailed"),!1),Promise.resolve(!1))}function I($,N,x){window.showToast&&window.showToast($?o(N,x||{}):o("blockFailed"),!!$)}async function y($,N){if(!$||(N=N||{},!N.skipConfirm&&!await E("keyword",$)))return!1;var x=await C("keyword",$);return I(x.ok,"blockFallback",{label:F("keyword"),display:T("keyword",$)}),x.ok}async function g($,N){if(!$||(N=N||{},!N.skipConfirm&&!await E("fingerprint",$)))return!1;var x=await C("fingerprint",$,N.reason);return I(x.ok,"blockFallback",{label:F("fingerprint"),display:T("fingerprint",$)}),x.ok}function R($){var N=window.AdminUtils&&window.AdminUtils.escapeHtml;return N?N($):String($??"").replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})}async function _($){$=$||{};var N=$.fp;if(!N||N==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(o("blockFailed"),!1),null;for(var x=$.nick||o("msgDrawerAnonymous"),b=0,d=0;d<N.length;d++)b=b*31+N.charCodeAt(d)&65535;b=b%360;var w=document.createElement("div");w.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+b+')">'+R(x.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+R(x)+'</div><div class="fp">fp:'+R(N.slice(0,12))+"</div>"+($.meta?'<div class="ip">'+R($.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(o("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+R(o("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(n){return!$.permanentOnly||n[0]==="0"}).map(function(n){var e=n[0]==="0";return'<span class="admin-bancfm-dchip'+(e?" is-active":"")+'" role="radio" aria-checked="'+e+'" tabindex="0" data-ban-duration="'+n[0]+'">'+R(o(n[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+R(o("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+R(o("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+R(o("msgDrawerBanWarn"))+"</div>";function f(n){w.querySelectorAll(".admin-bancfm-dchip").forEach(function(e){e.classList.remove("is-active"),e.setAttribute("aria-checked","false")}),n.classList.add("is-active"),n.setAttribute("aria-checked","true")}w.addEventListener("click",function(n){var e=n.target.closest("[data-ban-duration]");e&&f(e)}),w.addEventListener("keydown",function(n){if(!(n.key!=="Enter"&&n.key!==" ")){var e=n.target.closest("[data-ban-duration]");e&&(n.preventDefault(),f(e))}});var a=await window.HudConfirm.open({icon:"\u2298",title:o("msgDrawerBanConfirmTitle"),subtitle:o("cfmSubBanConfirm"),severity:"danger",body:w,confirmLabel:o("msgDrawerConfirmBan"),cancelLabel:o("cancel"),width:480});if(!a)return null;var i=w.querySelector(".admin-bancfm-dchip.is-active");return{seconds:i&&parseInt(i.dataset.banDuration||"0",10)||0,label:i?i.textContent.trim():o("msgDrawerPermanent"),reason:((w.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function A($,N){return N.seconds>0?L($,N.seconds,N.reason):C("fingerprint",$,N.reason)}window.AdminModeration={chooseFingerprintBan:_,applyFingerprintBan:A,callBlock:C,banFingerprint:L,recall:H,blockKeyword:y,blockFingerprint:g}})()});var ut=Se(()=>{(function(){"use strict";function p(L){let H=document.createElement("div");return H.className="admin-skel-slow",H.hidden=!0,H.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",L.appendChild(H),setTimeout(function(){H.isConnected&&(H.hidden=!1)},3e3),L}function o(L,H){let E=document.createElement("div");if(E.className="admin-skel "+(L||""),H)for(let I in H)E.style[I]=H[I];return E}function S({rows:L=8}={}){let H=document.createElement("div");H.className="admin-skel-card admin-skel-list";let E=document.createElement("div");E.className="admin-skel-list__head",[60,80,140,200,80].forEach(I=>{E.appendChild(o("admin-skel-bar",{width:I+"px",height:"10px"}))}),H.appendChild(E);for(let I=0;I<L;I++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(o("admin-skel-circle",{width:"24px",height:"24px"}));let g=document.createElement("div");g.className="admin-skel-list__col",g.appendChild(o("admin-skel-bar",{width:50+I*13%40+"%",height:"10px"})),g.appendChild(o("admin-skel-bar",{width:30+I*7%30+"%",height:"8px"})),y.appendChild(g),y.appendChild(o("admin-skel-bar",{width:"60px",height:"10px"})),H.appendChild(y)}return p(H)}function F({cols:L=4}={}){let H=document.createElement("div");H.className="admin-skel-stats",H.style.gridTemplateColumns=`repeat(${L}, 1fr)`;for(let E=0;E<L;E++){let I=document.createElement("div");I.className="admin-skel-card admin-skel-tile",I.appendChild(o("admin-skel-bar",{width:"60px",height:"8px"})),I.appendChild(o("admin-skel-bar",{width:"80px",height:"28px"})),I.appendChild(o("admin-skel-bar",{width:"100%",height:"18px"})),I.appendChild(o("admin-skel-bar",{width:"90px",height:"8px"})),H.appendChild(I)}return p(H)}function T(){let L=document.createElement("div");L.className="admin-skel-card admin-skel-chart";let H=document.createElement("div");H.className="admin-skel-chart__head",H.appendChild(o("admin-skel-bar",{width:"120px",height:"10px"}));let E=document.createElement("span");E.style.flex="1",H.appendChild(E),H.appendChild(o("admin-skel-bar",{width:"80px",height:"10px"})),L.appendChild(H);let I=document.createElement("div");I.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(o("admin-skel-bar",{width:"24px",height:"6px"}))),I.appendChild(y);let g=document.createElement("div");return g.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(_=>g.appendChild(o("admin-skel-bar admin-skel-chart__bar",{height:_+"%"}))),I.appendChild(g),L.appendChild(I),p(L)}function C(L,H){let E={listRows:S,statsTiles:F,chart:T}[L];return E?E(H||{}).outerHTML:""}window.AdminSkeletons={listRows:S,statsTiles:F,chart:T,html:C}})()});var mt=Se(()=>{(function(){"use strict";let m={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},p={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:m.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:m.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:m.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:m.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:m.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:m.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:m.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:m.cyan}};function o(F){let{icon:T="\xB7",title:C="",desc:L="",accent:H=m.cyan,ctaAccent:E,actionLabel:I,action:y,extra:g}=F||{},R=document.createElement("div");R.className="admin-empty",R.dataset.empty="1",R.style.setProperty("--admin-empty-accent",H),E&&R.style.setProperty("--admin-empty-cta",E);let _=document.createElement("div");if(_.className="admin-empty__icon",_.textContent=T,R.appendChild(_),C){let A=document.createElement("div");A.className="admin-empty__title",A.textContent=C,R.appendChild(A)}if(L){let A=document.createElement("div");A.className="admin-empty__desc",A.textContent=L,R.appendChild(A)}if(I){let A=document.createElement("button");A.type="button",A.className="admin-empty__btn",A.textContent=I,typeof y=="function"&&A.addEventListener("click",y),R.appendChild(A)}if(g){let A=document.createElement("div");A.className="admin-empty__extra",typeof g=="string"?A.innerHTML=g:A.appendChild(g),R.appendChild(A)}return R}function S(F){let T=p[F];if(!T)return o({title:ServerI18n.t("emptyNoData"),desc:""});let C=Object.assign({},T,{title:T.titleKey?ServerI18n.t(T.titleKey):T.title,desc:T.descKey?ServerI18n.t(T.descKey):T.desc,actionLabel:T.actionLabelKey?ServerI18n.t(T.actionLabelKey):T.actionLabel});return o(C)}window.AdminEmpty={render:S,renderCustom:o,PRESETS:p}})()});var pt=Se(()=>{(function(){"use strict";var m=8;function p(C){return C?String(C).slice(0,m):""}function o(C){if(!C||typeof C!="object")return{nickname:"",fp:"",ip:""};var L=C.fingerprint||C.fp||C.hash||"",H=C.clientIp||C.client_ip||C.ip||"",E=C.nickname||C.nick||"";return{nickname:String(E||""),fp:String(L||""),ip:String(H||"")}}function S(C){if(!C||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var L=new TextEncoder().encode(String(C));return window.crypto.subtle.digest("SHA-256",L).then(function(H){var E=Array.from(new Uint8Array(H));return E.map(function(I){return I.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function F(C){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var L=document.getElementById("sec-fingerprints");if(L&&!L.open&&(L.open=!0),L)try{L.scrollIntoView({behavior:"smooth",block:"start"})}catch{}S(C).then(function(H){if(H)var E=0,I=setInterval(function(){E+=1;var y=document.querySelector('[data-fp-hash="'+H+'"]');if(y){clearInterval(I),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else E>12&&clearInterval(I)},250)})}function T(C){C=C||{};var L=C.nickname||"",H=C.fp||"",E=C.ip||"",I=!!C.compact,y=typeof C.onNicknameClick=="function"?C.onNicknameClick:null,g=typeof C.onFpClick=="function"?C.onFpClick:F,R=document.createElement("span");R.className="admin-identity-row";var _;if(y?(_=document.createElement("button"),_.type="button",_.className="admin-identity-nick is-clickable",_.addEventListener("click",function(d){d.stopPropagation(),y(L)})):(_=document.createElement("span"),_.className="admin-identity-nick"),L)_.textContent="@"+L;else{var A="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var $=ServerI18n.t("anonymousPlaceholder");$&&$!=="anonymousPlaceholder"&&(A=$)}}catch{}_.textContent="@"+A,_.classList.add("is-guest")}if(L&&(_.title=L),R.appendChild(_),H){var N;if(g?(N=document.createElement("button"),N.type="button",N.className="admin-identity-fp is-clickable",N.addEventListener("click",function(d){d.stopPropagation(),g(H)})):(N=document.createElement("span"),N.className="admin-identity-fp"),H==="new"){var x=document.createElement("span");x.className="admin-identity-dot",N.appendChild(x),N.appendChild(document.createTextNode("fp:new"))}else N.textContent="fp:"+p(H);N.title=H,R.appendChild(N)}if(E&&!I){var b=document.createElement("span");b.className="admin-identity-ip",b.textContent=E,b.title=E,R.appendChild(b)}return R}window.AdminIdentity={render:T,parse:o,focusFingerprint:F,hashFp:S,FP_DISPLAY_LEN:m}})()});var ft=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function p(l,h){return window.csrfFetch(l,h)}function o(l,h){return window.showToast(l,h)}let S="default",F=[],T={},C=null,L=!1,H="sec-themes";function E(){let l=h=>m(ServerI18n.t(h));return`
      <div id="${H}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${l("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${l("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${l("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${l("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${l("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${l("themeDetailColor")}
                <span class="sub">${l("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${l("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${l("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${m(A)}</span>${m(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function I(){if(document.getElementById(H))return!1;let l=document.getElementById("settings-grid");return l?(l.insertAdjacentHTML("beforeend",E()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:S}}))}function g(){let l=document.getElementById("themesList");l&&window.AdminSkeletons&&(l.innerHTML="",l.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function R(l){l&&L||g();try{let h=await p("/admin/themes");if(!h.ok)return!1;let q=await h.json();return S=q.active||"default",F=q.themes||[],T=q.overrides||{},C=q.style_defaults||null,L=!0,w(F,S),i(),y(),!0}catch(h){return console.warn("[Themes] Failed to fetch themes:",h),!1}}async function _(l){let h;try{h=await p("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:l})})}catch{return{ok:!1,error:""}}return h.ok?(S=l,await R(!0)||(C=null,w(F,l),i(),y()),{ok:!0,error:""}):{ok:!1,error:(await h.json().catch(()=>({}))).error||""}}var A="guest";function $(l,h){var q=String(l||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(q)?q:h}function N(l){var h=String(l||"").trim(),q=h.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return q&&(h="#"+q[1]+q[1]+q[2]+q[2]+q[3]+q[3]),/^[0-9a-fA-F]{6}$/.test(h)&&(h="#"+h),/^#[0-9a-fA-F]{6}$/.test(h)?h.toLowerCase():null}function x(l){var h=T[l.name]||{},q=C&&C.Color&&C.Color.global;return N(h.color)||N(q)||"#ffffff"}function b(l){var h=l.styles||{},q=x(l),B=["color:"+q];if(h.textStroke){var P=Math.max(0,Math.min(6,Number(h.strokeWidth)||0));B.push("-webkit-text-stroke:"+P+"px "+$(h.strokeColor,"#000000")),B.push("paint-order:stroke fill")}if(h.textShadow){var K=Math.max(0,Math.min(40,Number(h.shadowBlur)||0));B.push("text-shadow:0 0 "+K+"px "+q)}var J=(T[l.name]||{}).font_family||C&&C.FontFamily&&C.FontFamily.global;return J&&/^[\w\s-]{1,40}$/.test(J)&&B.push("font-family:'"+J+"', var(--font-sans)"),l.font&&Number(l.font.weight)&&B.push("font-weight:"+Math.max(100,Math.min(900,Number(l.font.weight)))),B.join(";")}function d(l){var h=l.bg&&l.bg.gradient;return h&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(h).trim())?"background:"+String(h).trim():""}function w(l,h){let q=document.getElementById("themesList");if(q){if(q.innerHTML="",l.length===0){q.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}l.forEach(B=>{let P=B.name===h,K=m(ServerI18n.t("theme_"+B.name)!=="theme_"+B.name?ServerI18n.t("theme_"+B.name):B.label||B.name),J=document.createElement("div");J.className=`theme-pack-card${P?" is-active":""}`,J.innerHTML=`
        <div class="theme-pack-name">${K}</div>
        <div class="theme-pack-sample" style="${m(d(B))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${m(b(B))}">
            <span class="theme-pack-sample-nick">${m(A)}</span>
            ${m(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${B.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${m(B.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${P?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${m(B.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,q.appendChild(J)}),q.querySelectorAll(".theme-delete-btn").forEach(B=>{B.addEventListener("click",async()=>{let P=B.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let J=await p("/admin/themes/"+encodeURIComponent(P),{method:"DELETE"});if(!J.ok)throw new Error("HTTP "+J.status);o(ServerI18n.t("themeDeleted"),!0),R()}catch{o(ServerI18n.t("themesDeleteFailed"),!1)}})}),q.querySelectorAll(".theme-activate-btn").forEach(B=>{B.addEventListener("click",async()=>{let P=await _(B.dataset.theme);P.ok?o(ServerI18n.t("themeActivated"),!0):o(P.error||ServerI18n.t("setThemeFailed"),!1)})})}}function f(){return F.find(l=>l.name===S)||null}function a(l,h){let q=T[S]||{};if(q[l])return q[l];let B=h&&h.styles||{};return l==="stroke"?B.textStroke?Number(B.strokeWidth)>=3?"thick":"thin":"none":B.textShadow?Number(B.shadowBlur)>=10?"strong":"soft":"none"}function i(){let l=document.getElementById("themeDetail"),h=document.getElementById("themeDetailLabel");if(!l||!h)return;let q=f();if(!q)return;let B=ServerI18n.t("theme_"+q.name)!=="theme_"+q.name?ServerI18n.t("theme_"+q.name):q.label||q.name;h.textContent=ServerI18n.t("themeDetailGroup",{name:B});let P=T[S]||{},K=l.querySelector('[data-theme-ov="color"]');K&&(K.value=N(P.color)||x(q));let J=l.querySelector('[data-theme-ov-clear="color"]');J&&(J.hidden=!P.color),e(),u(q)}var n=[];function e(){let l=document.getElementById("themeOvFont");if(!l)return;let q=(T[S]||{}).font_family||"";l.innerHTML=`<option value="">${m(ServerI18n.t("themeDetailFontInherit"))}</option>`+n.map(B=>{let P=String(B.name||B);return`<option value="${m(P)}"${P===q?" selected":""}>${m(P)}</option>`}).join("")}function u(l){let h=document.querySelector("[data-theme-preview-line]");h&&h.setAttribute("style",b(l))}async function r(l){try{let h=await p("/admin/themes/"+encodeURIComponent(S)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)});if(!h.ok)throw new Error("HTTP "+h.status);o(ServerI18n.t("themeDetailSaved"),!0),await R(!0)}catch{o(ServerI18n.t("themeDetailSaveFailed"),!1)}}function c(){let l=document.getElementById("themeDetail");l&&(l.addEventListener("change",h=>{let q=h.target.closest("[data-theme-ov]");q&&r({[q.getAttribute("data-theme-ov")]:q.value})}),l.addEventListener("click",h=>{let q=h.target.closest("[data-theme-ov-clear]");q&&r({[q.getAttribute("data-theme-ov-clear")]:""})}))}function t(){let l=document.getElementById("themeNewBtn");l&&l.addEventListener("click",async()=>{let h=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!h||!h.trim()))try{let q=await p("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:h.trim(),base:S})});if(!q.ok)throw new Error("HTTP "+q.status);o(ServerI18n.t("themeCreated"),!0),R()}catch{o(ServerI18n.t("themesNewFailed"),!1)}})}function s(){let l=I();if(R(),!l)return;c(),t();let h=document.getElementById("themeReloadBtn");h&&h.addEventListener("click",async()=>{try{(await p("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(o(ServerI18n.t("themesReloaded")),R()):o(ServerI18n.t("themesReloadFailed"),!1)}catch{o(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:s,setFontOptions(l){n=l,e()},segOf(l){let h=f();return L&&h?a(l,h):null},activeStyles(){let l=f();return l&&l.styles||{}},styleDefaults(){return C},activate:_,refresh(){return R(!0)},setSeg(l,h){return l!=="stroke"&&l!=="shadow"?Promise.resolve():r({[l]:h})}}})()});var vt=Se(()=>{(function(){"use strict";function m(v,k){return window.csrfFetch(v,k)}function p(v,k){return window.showToast(v,k)}var o=window.ServerI18n;function S(v,k){return window.AdminUtils.styleTag(v,k)}let F=null;function T(){let v=document.getElementById("effectEditModal");return v?Array.from(v.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(k=>!k.hasAttribute("disabled")&&k.getAttribute("aria-hidden")!=="true"):[]}function C(v){let k=document.getElementById("effectEditModal");if(!k||k.classList.contains("hidden"))return;if(v.key==="Escape"){v.preventDefault(),L();return}if(v.key!=="Tab")return;let U=T();if(U.length===0){v.preventDefault();return}let O=U[0],W=U[U.length-1],ee=document.activeElement;v.shiftKey&&ee===O?(v.preventDefault(),W.focus()):!v.shiftKey&&ee===W&&(v.preventDefault(),O.focus())}function L(){let v=document.getElementById("effectEditModal");v&&(v.classList.add("hidden"),v.classList.remove("flex"),v.removeEventListener("keydown",C),F&&(F.focus(),F=null))}let H={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(v){return!!H[v]}};let E=new Map,I=new Map;function y(v){if(!v||!v.styleId||!v.keyframes)return;let k="dme-user-"+v.styleId;if(document.getElementById(k))return;let U=document.createElement("style");U.id=k,U.textContent=v.keyframes,document.head.appendChild(U)}async function g(v){if(E.has(v))return E.get(v);if(I.has(v))return I.get(v);let k=(async()=>{try{let U=await m(`/admin/effects/${encodeURIComponent(v)}/content`);if(!U.ok)throw new Error("content fetch failed");let O=await U.json(),W=O&&O.content||"";if(!W)throw new Error("empty content");let ee=await m("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!ee.ok)throw new Error("preview failed");let ne=await ee.json();if(!ne||!ne.animation)throw new Error("no animation");return y(ne),E.set(v,ne),ne}catch{return E.set(v,"failed"),null}finally{I.delete(v)}})();return I.set(v,k),k}function R(v,k){let U=v.querySelector(".effect-demo-text");if(!U)return;U.style.animation=k.animation||"",k.animationComposition&&(U.style.animationComposition=k.animationComposition),U.style.animationPlayState="paused";let O=A();O&&O.observe(v)}let _=null;function A(){return _||(typeof IntersectionObserver>"u"?null:(_=new IntersectionObserver(v=>{v.forEach(k=>{let U=k.target.querySelector(".effect-demo-text");U&&(U.style.animationPlayState=k.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),_))}let $=null;function N(v){let k=document.getElementById("effectPreviewParams");if(!k)return{};let U;try{let W=v.split(`
`),ee=!1,ne=0,se=null,me=0,ve={};for(let Le of W){let xe=Le.trimStart(),Ne=Le.length-xe.length;if(xe.startsWith("params:")){ee=!0,ne=Ne;continue}if(!ee||xe===""||xe.startsWith("#"))continue;if(Ne<=ne&&!xe.startsWith("params:")){ee=!1;continue}let X=xe.match(/^([a-zA-Z0-9_]+):\s*$/);if(X&&Ne===ne+2){se=X[1],me=Ne,ve[se]={};continue}if(se&&Ne>me){let ie=xe.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(ie){let ce=ie[1],de=ie[2].trim();if((de.startsWith('"')&&de.endsWith('"')||de.startsWith("'")&&de.endsWith("'"))&&(de=de.slice(1,-1)),ce!=="options"){let ge=Number(de);ve[se][ce]=isNaN(ge)?de:ge}}if(xe.startsWith("- value:")){ve[se].options||(ve[se].options=[]);let ce=xe.match(/^- value:\s*(.+)$/);if(ce){let de=ce[1].trim();(de.startsWith('"')&&de.endsWith('"')||de.startsWith("'")&&de.endsWith("'"))&&(de=de.slice(1,-1)),ve[se].options.push({value:de,label:de})}}if(xe.startsWith("label:")&&ve[se].options&&ve[se].options.length>0){let ce=xe.match(/^label:\s*(.+)$/);if(ce){let de=ce[1].trim();(de.startsWith('"')&&de.endsWith('"')||de.startsWith("'")&&de.endsWith("'"))&&(de=de.slice(1,-1)),ve[se].options[ve[se].options.length-1].label=de}}}}U=ve}catch{U={}}k.innerHTML="";let O={};for(let[W,ee]of Object.entries(U||{})){let ne=ee.type||"float",se=document.createElement("div");se.className="flex flex-col gap-0.5";let me=document.createElement("label");if(me.className="font-mono",me.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",me.textContent=`${W} (${ne})`,se.appendChild(me),ne==="select"&&Array.isArray(ee.options)){let ve=document.createElement("select");ve.className="admin-ui-select",ve.style.cssText="font-size:13px;padding:4px 8px",ve.dataset.paramKey=W;for(let Le of ee.options){let xe=document.createElement("option");xe.value=Le.value,xe.textContent=Le.label||Le.value,Le.value===String(ee.default)&&(xe.selected=!0),ve.appendChild(xe)}O[W]=String(ee.default||ee.options[0]&&ee.options[0].value||""),ve.addEventListener("change",()=>{d()}),se.appendChild(ve)}else{let ve=ee.min!=null?ee.min:0,Le=ee.max!=null?ee.max:10,xe=ee.step!=null?ee.step:ne==="int"?1:.1,Ne=ee.default!=null?ee.default:ve,X=document.createElement("div");X.className="flex items-center gap-2";let ie=document.createElement("input");ie.type="range",ie.min=ve,ie.max=Le,ie.step=xe,ie.value=Ne,ie.dataset.paramKey=W,ie.className="flex-1",ie.style.accentColor="var(--color-primary)";let ce=document.createElement("span");ce.className="font-mono",ce.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",ce.textContent=String(Ne),ie.addEventListener("input",()=>{ce.textContent=ie.value,d()}),X.appendChild(ie),X.appendChild(ce),se.appendChild(X),O[W]=Ne}k.appendChild(se)}return O}function x(){let v=document.getElementById("effectPreviewParams");if(!v)return{};let k={};return v.querySelectorAll("[data-param-key]").forEach(U=>{k[U.dataset.paramKey]=U.type==="range"?Number(U.value):U.value}),k}async function b(){let v=document.getElementById("effectEditModalTextarea"),k=document.getElementById("effectPreviewText"),U=document.getElementById("effectPreviewStyle"),O=document.getElementById("effectPreviewError");if(!v||!k||!U)return;let W=v.value;if(!W||W===o.t("effectLoadContent")||W===o.t("effectsNetworkError"))return;let ee=x();O?.classList.add("hidden");try{let ne=await m("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:ee})}),se=await ne.json().catch(()=>({}));ne.ok?(U.textContent=se.keyframes||"",k.style.animation=se.animation||"none",k.style.animationComposition=se.animationComposition||""):(k.style.animation="none",U.textContent="",O&&(O.textContent=se.error||o.t("previewFailed"),O.classList.remove("hidden")))}catch{k.style.animation="none",U.textContent="",O&&(O.textContent=o.t("effectsNetworkError"),O.classList.remove("hidden"))}}function d(){clearTimeout($),$=setTimeout(()=>b(),500)}async function w(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                ${S("effectPreviewStyle","")}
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",L),document.getElementById("effectEditModalCancel").addEventListener("click",L),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&L()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(N(W.value),d())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{b()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),ee=document.getElementById("effectEditModalTextarea"),ne=document.getElementById("effectEditModalSave"),se=W?.dataset.effectName;if(!(!se||!ee)){ne.disabled=!0;try{let me=await m("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:se,content:ee.value})}),ve=await me.json().catch(()=>({}));me.ok?(p(ve.message||o.t("effectSaveFallback"),!0),L(),await i()):p(ve.error||o.t("saveFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}finally{ne.disabled=!1}}})),await i(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let ee=await m("/admin/effects/reload",{method:"POST"}),ne=await ee.json().catch(()=>({}));ee.ok?(p(ne.message||o.t("effectsReloadFallback")),await i()):p(ne.error||o.t("reloadFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function v(W){if(!W)return;let ee=new FormData;ee.append("effectfile",W);try{let ne=await m("/admin/effects/upload",{method:"POST",body:ee}),se=await ne.json().catch(()=>({}));ne.ok?(p(se.message||o.t("effectUploadFallback")),await i()):p(se.error||o.t("uploadFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}}let k=document.getElementById("effectUploadInput"),U=k&&!k.dataset.uploadWired;U&&(k.dataset.uploadWired="1"),(U?k:null)?.addEventListener("change",async W=>{await v(W.target.files?.[0]),W.target.value=""});let O=document.getElementById("sec-effects-mgmt");if(O){let W=0,ee=ve=>{ve.preventDefault(),W++,O.classList.add("is-drag")},ne=ve=>{ve.preventDefault()},se=ve=>{ve.preventDefault(),W=Math.max(0,W-1),W===0&&O.classList.remove("is-drag")},me=async ve=>{ve.preventDefault(),W=0,O.classList.remove("is-drag");let Le=ve.dataTransfer?.files?.[0];if(Le){if(!/\.dme$/i.test(Le.name)){p(o.t("fxToastBadExt"),!1);return}await v(Le)}};O.addEventListener("dragenter",ee),O.addEventListener("dragover",ne),O.addEventListener("dragleave",se),O.addEventListener("drop",me)}}function f(v){let k=(v||"").toLowerCase();return k.startsWith("glow")||k.includes("neon")?"GLOW":k.startsWith("shake")?"SHAKE":k.startsWith("wave")||k.startsWith("spin")||k.startsWith("bounce")||k.startsWith("zoom")||k.startsWith("fire")||k.includes("motion")?"MOTION":k.startsWith("rainbow")||k.startsWith("blink")||k.includes("color")?"COLOR":k.startsWith("type")||k.includes("text")?"TEXT":"MISC"}let a={all:[],filter:"ALL",selected:null};async function i(){let v=document.getElementById("effectsList");if(v)try{let k=await m("/admin/effects");if(!k.ok){v.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+o.t("effectsLoadFailed")+"</span>";return}let U=await k.json();a.all=U.effects||[],n(),u()}catch{v.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+o.t("effectsNetworkError")+"</span>"}}function n(){let v=document.getElementById("effectsFilterRow");if(!v)return;let k={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};a.all.forEach(ne=>{k[f(ne.name)]+=1});let U=a.all.length,O=[["ALL",o.t("fxChipAll"),U],["GLOW",o.t("fxCatGlow"),k.GLOW],["MOTION",o.t("fxCatMotion"),k.MOTION],["COLOR",o.t("fxCatColor"),k.COLOR],["SHAKE",o.t("fxCatShake"),k.SHAKE],["TEXT",o.t("fxCatText"),k.TEXT]];k.MISC>0&&O.push(["MISC",o.t("fxCatMisc"),k.MISC]);let W=O.map(([ne,se,me])=>`<span class="hud-filter-chip ${a.filter===ne?"is-active":""}" data-effect-filter="${ne}">${se} ${me}</span>`).join(""),ee=v.querySelector("[data-toolbar-spacer]");ee?(v.querySelectorAll("[data-effect-filter]").forEach(ne=>ne.remove()),ee.insertAdjacentHTML("beforebegin",W)):v.innerHTML=W,v.querySelectorAll("[data-effect-filter]").forEach(ne=>{ne.addEventListener("click",()=>{a.filter=ne.dataset.effectFilter,n(),u()})})}function e(v){let k=(ne,se)=>{let me=document.querySelector(ne);me&&(me.textContent=se==null?"\u2014":String(se))},U=v.length,O=v.filter(ne=>ne.enabled!==!1).length,W=new Set(v.map(ne=>f(ne.name))),ee=v.filter(ne=>!H[ne.name]).length;k("[data-eflib-total]",U),k("[data-eflib-active]",O),k("[data-eflib-cats]",W.size),k("[data-eflib-user]",ee)}function u(){let v=document.getElementById("effectsList");if(!v)return;let k=a.all;e(k);let U=a.filter==="ALL"?k:k.filter(O=>f(O.name)===a.filter);if(!U.length){v.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(k.length?o.t("fxNoFilterMatch"):o.t("noEffectsLoaded"))+"</span>";return}_&&_.disconnect(),v.innerHTML="",U.forEach(O=>{let W=f(O.name),ee=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",ne=H[O.name]||"",se=!!ne,me=document.createElement("div");me.className="hud-effect-card"+(a.selected===O.name?" is-selected":""),me.dataset.effectName=O.name,me.title=[O.description,o.t("fxFileTitle",{name:O.filename})].filter(Boolean).join(`
`);var ve="effect_"+O.name;let Le=o.t(ve)!==ve?o.t(ve):O.label||O.name,xe=o.t(se?"fxAuthorBuiltin":"fxAuthorUser"),Ne=ne?`animation:${ne};animation-play-state:paused;`:"";if(me.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${ee}"><span class="effect-demo-text" style="${Ne}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${r(Le)}</div>
          <div class="hud-effect-card-meta">${r(o.t("fxCardMeta",{cat:o.t("fxCat"+W.charAt(0)+W.slice(1).toLowerCase())||W,author:xe}))}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">${o.t("enabled")}</span>
          <button type="button" class="admin-ui-action" data-role="fire">${o.t("effectBroadcastNow")}</button>
          <button type="button" class="admin-ui-action" data-role="edit">${o.t("lbEdit")}</button>
          <button type="button" class="admin-ui-action is-danger" data-role="delete" style="margin-left:auto">${o.t("lbDelete")}</button>
        </div>
      `,v.appendChild(me),ne){let de=A();de&&de.observe(me)}else{let de=E.get(O.name);de&&de!=="failed"?(y(de),R(me,de)):de!=="failed"&&g(O.name).then(ge=>{if(!ge)return;let pe=v.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(O.name)}"]`);pe&&R(pe,ge)})}me.addEventListener("click",de=>{de.target.closest("[data-role]")||q(O)});let X=me.querySelector('[data-role="fire"]');X.addEventListener("click",async()=>{if(!X.disabled){X.disabled=!0;try{let de=await m("/admin/effects/"+encodeURIComponent(O.name)+"/fire",{method:"POST"}),ge=await de.json();if(!de.ok||!ge.fired)throw new Error(ge.error||o.t("updateFailed"));p(o.t("effectBroadcastSent"),!0)}catch(de){p(de.message||o.t("effectsNetworkError"),!1)}finally{X.disabled=!1}}});let ie=me.querySelector('[data-role="edit"]'),ce=me.querySelector('[data-role="delete"]');ie.addEventListener("click",async()=>{let de=document.getElementById("effectEditModal"),ge=document.getElementById("effectEditModalTitle"),pe=document.getElementById("effectEditModalFile"),we=document.getElementById("effectEditModalTextarea"),Ce=document.getElementById("effectEditModalSave");if(!de)return;F=document.activeElement instanceof HTMLElement?document.activeElement:null,ge.textContent=O.label||O.name,pe.textContent=O.filename,we.value=o.t("effectLoadContent"),we.disabled=!0,Ce.disabled=!0,de.dataset.effectName=O.name,de.classList.remove("hidden"),de.classList.add("flex"),de.addEventListener("keydown",C),we.focus();let Be=document.getElementById("effectPreviewText"),Z=document.getElementById("effectPreviewStyle"),te=document.getElementById("effectPreviewError"),ue=document.getElementById("effectPreviewParams");Be&&(Be.style.animation="none"),Z&&(Z.textContent=""),te&&te.classList.add("hidden"),ue&&(ue.innerHTML="");try{let le=await m(`/admin/effects/${encodeURIComponent(O.name)}/content`),Ee=await le.json().catch(()=>({}));le.ok?(we.value=Ee.content||"",we.disabled=!1,Ce.disabled=!1,we.focus(),N(we.value),b()):(we.value=Ee.error||o.t("effectLoadContentFailed"),p(Ee.error||o.t("effectLoadContentFailed"),!1))}catch{we.value=o.t("effectsNetworkError"),p(o.t("effectsNetworkError"),!1)}}),ce.addEventListener("click",async()=>{let de=O.label||O.name;if(await window.HudConfirm?.open({icon:"\u2297",title:o.t("fxDeleteTitle"),subtitle:o.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${o.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${de}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${o.t("fxDeleteWarn")}
                </div>`,confirmLabel:o.t("fxDeleteConfirm"),cancelLabel:o.t("cancel"),width:400}))try{let pe=await m("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:O.name})}),we=await pe.json().catch(()=>({}));pe.ok?(p(we.message||o.t("effectDeleteFallback"),!0),await i()):p(we.error||o.t("deleteFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}})})}function r(v){return String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function c(v){let k={name:"",label:"",description:"",params:[]};if(!v)return k;let U=v.split(`
`),O="top",W=null;for(let ee of U){let ne=ee.replace(/\r$/,""),se=ne.trimStart();if(!se||se.startsWith("#"))continue;let me=ne.length-se.length;if(me===0){if(O="top",W&&(k.params.push(W),W=null),se==="params:"){O="params";continue}let ve=se.match(/^([a-z_]+):\s*(.+)$/);ve&&(ve[1]==="name"?k.name=ve[2].trim():ve[1]==="label"?k.label=ve[2].trim():ve[1]==="description"&&(k.description=ve[2].trim()));continue}if(!(O!=="params"&&O!=="param-fields"&&O!=="options")){if(me===2&&(O==="params"||O==="param-fields"||O==="options")){W&&(k.params.push(W),W=null);let ve=se.match(/^(\w+):$/);ve&&(W={key:ve[1]},O="param-fields");continue}if(me===4&&O==="param-fields"&&W){let ve=se.match(/^(\w+):\s*(.*)$/);if(ve){let Le=ve[1],xe=ve[2].trim();Le==="label"?W.label=xe:Le==="type"?W.type=xe:Le==="default"?W.default=xe:Le==="min"?W.min=parseFloat(xe):Le==="max"?W.max=parseFloat(xe):Le==="step"?W.step=parseFloat(xe):Le==="options"&&(W.options=[],O="options")}continue}if(O==="options"&&W&&me>=6){let ve=se.match(/^-\s*value:\s*(.+)$/);ve&&(W.options||(W.options=[]),W.options.push({value:ve[1].trim(),label:ve[1].trim()}));let Le=se.match(/^label:\s*(.+)$/);Le&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=Le[1].trim())}}}return W&&k.params.push(W),k}function t(v,k){let U=v.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),O=U?U[1]:"",W=v.match(/^animation:\s*["']?(.+?)["']?\s*$/m),ee=W?W[1].trim():"";for(let ne of k.params){let se=ne.default!==void 0?ne.default:"",me=new RegExp(`\\{${ne.key}\\}`,"g");O=O.replace(me,se),ee=ee.replace(me,se)}return{keyframes:O,animation:ee}}function s(v,k){if(v==="COLOR"){let U=k.find(O=>O.key==="duration");if(U&&U.default){let O=parseFloat(U.default);if(O<.25)return"crimson";if(O<.33)return"amber"}}if(v==="MOTION"){let U=k.find(O=>O.key==="height");if(U&&U.default){let O=parseFloat(U.default);if(O>30)return"crimson";if(O>24)return"amber"}}return"lime"}function l(v,k){return v==="COLOR"?k==="crimson"?o.t("fxHintFlashBlock"):k==="amber"?o.t("fxHintFlashWarn"):o.t("fxHintFlashOk"):k==="crimson"?o.t("fxHintAmpBlock"):k==="amber"?o.t("fxHintAmpWarn"):o.t("fxHintAmpOk")}function h(v,k){let U=c(k),{keyframes:O,animation:W}=t(k,U),ee=f(v.name),ne=U.params.filter(pe=>pe.type!=="select"),se=U.params.filter(pe=>pe.type==="select"),me=s(ee,U.params),ve=me==="crimson"?"BLOCK":me==="amber"?"WARN":"OK",Le=l(ee,me),xe="fx-anim-"+v.name.replace(/[^a-z0-9]/gi,"-"),Ne=O&&W?S(xe,O):"",X=W?`animation:${W};animation-play-state:running;`:"",ie=ne.map(pe=>{let we=parseFloat(pe.default)||0,Ce=pe.min??0,Be=pe.max??100,Z=Math.max(0,Math.min(100,(we-Ce)/(Be-Ce)*100)),te=(pe.label||"").match(/\(([^)]+)\)$/),ue=te?te[1]:"",le=pe.label||pe.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${r(le)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${we}<span style="color:var(--color-text-muted);margin-left:2px">${r(ue)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Z}%"></div>
          <div class="fx-slider-knob" style="left:${Z}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ce}${r(ue)}</span><span>${Be}${r(ue)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${o.t("fxNoNumericParams")}</span>`,ce=se.map(pe=>{let we=pe.options||[],Ce=String(pe.default||""),Be=we.map(Z=>`<span class="fx-radio-btn${Z.value===Ce||Z.label===Ce?" is-active":""}">${r(Z.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${r(pe.label||pe.key)}</div>
        <div class="fx-radio-group">${Be||"<span>\u2014</span>"}</div>
      </div>`}).join(""),de=["dark","light","photo"].map(pe=>{let we=pe==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${pe}">
        <span class="fx-preview-bg-label">${pe.toUpperCase()}</span>
        <span class="fx-preview-text" style="${X}color:${we}">ABC</span>
      </div>`}).join(""),ge=`${Ne}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${o.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${ie}</div>
      </div>`;return ce&&(ge+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${o.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${ce}</div>
      </div>`),ge+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${o.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${de}</div>
      </div>
      <div class="fx-warn-box${me!=="lime"?" is-"+me:""}">
        <span class="fx-warn-chip${me!=="lime"?" is-"+me:""}">${ve}</span>
        <span class="fx-warn-text">${r(Le)}</span>
      </div>
    </div>`,ge}async function q(v){a.selected=v.name;let k=document.getElementById("effectsInspector"),U=document.getElementById("effectsInspectorTitle"),O=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(k){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),U&&(U.textContent=v.label||v.name),O&&(O.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+o.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(ee=>{ee.classList.toggle("is-selected",ee.dataset.effectName===v.name)});try{let ee=await m(`/admin/effects/${encodeURIComponent(v.name)}/content`),ne=await ee.json().catch(()=>({}));if(ee.ok){let se=ne.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=h(v,se)),O&&(O.textContent=f(v.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(ne.error||o.t("effectLoadContentFailed"))),O&&(O.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+o.t("effectsNetworkError")),O&&(O.textContent="NETWORK")}}}function B(){let v=document.getElementById("effectsInspectorReload"),k=document.getElementById("effectsInspectorEdit");v?.addEventListener("click",async()=>{if(!a.selected){p(o.t("fxSelectFirst"),!1);return}let U=a.all.find(O=>O.name===a.selected);U&&await q(U)}),k?.addEventListener("click",()=>{if(!a.selected){p(o.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(a.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",B())}).observe(document.body,{childList:!0,subtree:!0});function K(v){let k=U=>o.t(U);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${k("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${v}">${k(v?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${v}" aria-label="${k("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${v?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function J(){let v=k=>o.t(k);return`
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${v("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${v("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>\u2014</span> / <span data-eflib-total>\u2014</span> ${v("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>\u2014</span><span hidden data-eflib-user>\u2014</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${v("fxChipAll")} \u2014</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${v("fxUploadTitle")}">${v("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${v("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${v("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">\u2014</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${v("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${v("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${v("lbEdit")}</button>
              </div>
            </div>

            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${v("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>\xB7 ${v("fxStackSameType")}</li>
                <li>\xB7 ${v("fxStackCrossType")}</li>
                <li>\xB7 ${v("fxStackViewerPick")}</li>
                <li>\xB7 ${v("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function re(v,k){v.checked=k,v.setAttribute("aria-checked",String(k));let U=document.querySelector("#sec-effects .admin-master-toggle__state");U&&(U.dataset.on=String(k),U.textContent=o.t(k?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:v})=>{let k=document.getElementById("toggle-Effects");if(!(!k||!v||v.area!=="style"))try{let U=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(U.Effects)&&re(k,U.Effects[0]!==!1)}catch{}});function z(v){let k=document.getElementById("toggle-Effects");k&&k.addEventListener("change",async()=>{let U=k.checked,O=o.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:U})}),ee=await W.json().catch(()=>({}));if(!W.ok){re(k,!U),window.showToast(ee.error||o.t("updateFailed"),!1);return}v&&(Array.isArray(v.Effects)||(v.Effects=[!1,"","",""]),v.Effects[0]=U),re(k,U),window.showToast(O,!0)}catch(W){console.error("Effects toggle failed:",W),re(k,!U),window.showToast(o.t("updateFailed"),!1)}})}function M(v,k){if(!v)return;let U=k&&k.Effects?k.Effects[0]!==!1:!0;v.insertAdjacentHTML("beforeend",K(U)),v.insertAdjacentHTML("beforeend",J()),z(k)}window.AdminEffects={init:w,renderPage:M}})()});var gt=Se(()=>{(function(){"use strict";var m={};window.DanmuEvents={on:function(p,o){m[p]||(m[p]=[]),m[p].push(o)},off:function(p,o){m[p]=(m[p]||[]).filter(function(S){return S!==o})},emit:function(p,o){(m[p]||[]).forEach(function(S){S(o)})}}})()});var ht=Se(()=>{(function(){"use strict";let m="sec-events",p="/admin/audit?limit=200",S=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})},F={events:[],filterSev:"all",filterCat:"all",timer:0};function T(x){let b=(x.source||x.kind||"").toLowerCase(),d=(x.action||"").toLowerCase();return b.includes("plugin")||d.includes("plugin")?"plugin":b.includes("webhook")||d.includes("webhook")?"webhook":b.includes("rate")||d.includes("rate")||d.includes("limit")?"rate":b.includes("filter")||d.includes("filter")?"filter":b.includes("overlay")||d.includes("overlay")||b==="broadcast"?"overlay":b.includes("backup")||d.includes("backup")?"backup":b.includes("msg")||b==="messaging"?"msg":b.includes("ws")||b==="websocket"?"ws":"system"}let C=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,L=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function H(x){let b=(x.action||x.kind||"").toLowerCase();return x.severity?x.severity:C.test(b)?"error":L.test(b)?"warn":"info"}function E(x){let b=x.source||"system",d=x.action||x.kind||"";return d?`${b.toUpperCase()}_${d.toUpperCase()}`:b.toUpperCase()}function I(x){if(!x)return"\u2014";let b=new Date(x*1e3),d=w=>String(w).padStart(2,"0");return`${d(b.getHours())}:${d(b.getMinutes())}:${d(b.getSeconds())}`}function y(x){if(x.message)return x.message;let b=x.meta||{},d=[];if(b.from&&b.to)d.push(`${b.from} \u2192 ${b.to}`);else if(b.text_preview)d.push(`"${b.text_preview.slice(0,60)}"`);else if(Object.keys(b).length){let w=Object.keys(b).slice(0,3);for(let f of w)d.push(`${f}=${JSON.stringify(b[f]).slice(0,30)}`)}return d.length?d.join(" \xB7 "):`${x.source||"system"}.${x.action||x.kind||"?"}`}function g(){return`
      <div id="${m}" class="admin-ev-v4 hud-page-stack lg:col-span-2" style="display:none">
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
      </div>`}function R(){let x=document.querySelector("[data-ev-rows]");if(!x)return;let b=F.events,d=b.filter(a=>!(F.filterSev!=="all"&&H(a)!==F.filterSev||F.filterCat!=="all"&&T(a)!==F.filterCat));d.length===0?(x.innerHTML="",window.AdminEmpty?x.appendChild(window.AdminEmpty.render("events")):x.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):x.innerHTML=d.map(a=>{let i=H(a);return`
          <div class="admin-ev-v4__row" data-sev="${i}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${S(I(a.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${i}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${i}">${S(E(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${S(a.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${S(y(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let w={all:b.length,info:0,warn:0,error:0};for(let a of b)w[H(a)]+=1;Object.keys(w).forEach(a=>{let i=document.querySelector(`[data-ev-cnt="${a}"]`);i&&(i.textContent=String(w[a]))});let f=document.querySelector("[data-ev-total]");f&&(f.textContent=`${d.length} / ${b.length}`)}async function _(){try{let x=await fetch(p,{credentials:"same-origin"});if(!x.ok)return;let b=await x.json();F.events=Array.isArray(b.events)?b.events:[],R()}catch{}}function A(){let x=document.getElementById(m);x&&x.addEventListener("click",b=>{let d=b.target.closest("[data-ev-sev]");if(d){x.querySelectorAll("[data-ev-sev]").forEach(a=>a.classList.toggle("is-active",a===d)),F.filterSev=d.dataset.evSev,R();return}let w=b.target.closest("[data-ev-cat]");if(w){x.querySelectorAll("[data-ev-cat]").forEach(a=>a.classList.toggle("is-active",a===w)),F.filterCat=w.dataset.evCat,R();return}let f=b.target.closest("[data-ev-action]");f&&f.dataset.evAction==="refresh"&&_()})}function $(){let x=document.querySelector(".admin-dash-grid"),b=document.getElementById(m);if(!b)return;let w=(x?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";b.style.display=w?"":"none",w?(_(),F.timer||(F.timer=setInterval(_,15e3))):F.timer&&(clearInterval(F.timer),F.timer=0)}function N(){let x=document.getElementById("settings-grid");!x||document.getElementById(m)||(x.insertAdjacentHTML("beforeend",g()),A(),$())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&N(),$()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",$),document.addEventListener("admin-panel-rendered",()=>{N(),$()}),N()})})()});var yt=Se(()=>{(function(){"use strict";let m="sec-modqueue",p="/admin/modqueue/list",F=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},T=new Set,C={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},L={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},H={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function E(i){let n=0,e=String(i||"");for(let u=0;u<e.length;u++)n=n*31+e.charCodeAt(u)&65535;return n%360}function I(i){let n=i.created_at_ms??i.created_at*1e3;if(!Number.isFinite(n))return null;let e=(Date.now()-n)/1e3,u=Math.max(0,C.autoRejectSec-e);return Math.ceil(u)}function y(i,n){let e=(i.severity||"low").toLowerCase(),u=L[e]||L.low,r=E(i.fp),c=String(i.fp||"\u2014").slice(0,8),t=i.nick||i.nickname||ServerI18n.t("audienceAnonymous"),s=(t||"?").slice(0,2).toUpperCase(),l=n==="pending"?I(i):null,h=n==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${F(i.id||"")}">${F(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${F(i.id||"")}">${F(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",q=n==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${F(ServerI18n.t("modqueueStampApproved"))} \xB7 ${F(i.resolved_by||"admin")} \xB7 ${F(i.resolved_ago||"")}
        </div>`:n==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${i.auto_rejected?`${F(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${F(ServerI18n.t("modqueueAutoRejectTimeout",{n:C.autoRejectSec}))}`:`${F(ServerI18n.t("modqueueStampRejected"))} \xB7 ${F(i.resolved_by||"admin")} \xB7 ${F(i.resolved_ago||"")}`}
        </div>`:"",B=n==="pending"&&l!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${l}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${F(i.id||"")}" data-mq-sev="${F(e)}" style="--mq-sev:${u}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${r})">${F(s)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${F(t)}</div>
            ${i.fp?`<div class="admin-mq-card__fp">fp:${F(c)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${F(i.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${F(i.content||i.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${u}">${F(ServerI18n.t(H[e]||H.low))}</span>
          <span class="admin-mq-card__rule">${F(ServerI18n.t("modqueueRuleLabel"))}: ${F(i.rule||i.matched_rule||"?")}</span>
          ${B}
        </div>
        ${h}
        ${q}
      </div>`}function g(i,n,e){if(!i)return;let u=JSON.stringify([document.documentElement.lang,C.autoRejectSec,n]);i._snapshot!==u&&(i._snapshot=u,i.innerHTML=n.map(r=>y(r,e)).join(""))}function R(){let i=document.querySelector("[data-mq-col-pending]");i&&C.pending.forEach((n,e)=>{let u=i.children[e]?.querySelector("[data-mq-seconds]");if(u){let r=I(n)+"s";u.textContent!==r&&(u.textContent=r)}})}function _(){let i=document.getElementById(m);if(!i)return;i.querySelectorAll("[data-mq-bulk]").forEach(e=>{e.disabled=!0}),i.querySelector(".admin-mq__body").hidden=!0;let n=i.querySelector("[data-mq-empty]");n&&window.AdminEmpty&&(n.hidden||!n.childElementCount)&&(n.hidden=!1,n.innerHTML="",n.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function A(){let i=document.getElementById(m);if(!i)return;let n=C.pending.length+C.approved.length+C.rejected.length,e=i.querySelector("[data-mq-status]"),u=C.readFailed?C.lastUpdated?ServerI18n.t("mqReadStale",{time:C.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(C.lastUpdated?"mqQueueHealthy":"loading");if(e.textContent!==u&&(e.textContent=u),e.classList.toggle("is-stale",C.readFailed),n===0&&(C.readFailed||!C.lastUpdated)){C.lastUpdated||i.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(s=>{s.textContent!=="\u2014"&&(s.textContent="\u2014")}),i.querySelector("[data-mq-empty]").hidden=!0,i.querySelector(".admin-mq__body").hidden=!0,i.querySelectorAll("[data-mq-bulk]").forEach(s=>{s.disabled=!0});return}i.querySelector(".admin-mq__body").hidden=!1;let r=i.querySelector("[data-mq-empty]");r&&n&&(r.hidden=!0),g(i.querySelector("[data-mq-col-pending]"),C.pending,"pending"),g(i.querySelector("[data-mq-col-approved]"),C.approved,"approved"),g(i.querySelector("[data-mq-col-rejected]"),C.rejected,"rejected");let c=(s,l)=>{i.querySelectorAll(s).forEach(h=>{h.textContent=String(l)})};c("[data-mq-cnt-pending]",C.pending.length),c("[data-mq-cnt-approved]",C.approved.length),c("[data-mq-cnt-rejected]",C.rejected.length);let t=C.readFailed||C.pending.length===0;c("[data-mq-autoreject]",C.autoRejectSec+"s"),i.querySelectorAll("[data-mq-action]").forEach(s=>{s.disabled=C.readFailed||T.has(s.dataset.mqId)}),i.querySelectorAll("[data-mq-bulk]").forEach(s=>{s.disabled=t}),c("[data-mq-throughput]",C.stats.throughput.toFixed?C.stats.throughput.toFixed(1):C.stats.throughput),c("[data-mq-avg-review]",C.stats.avg_review_sec.toFixed?C.stats.avg_review_sec.toFixed(1):C.stats.avg_review_sec),c("[data-mq-auto-rate]",Math.round(C.stats.auto_reject_pct||0)+"%"),n===0&&_()}let $=0,N=0;async function x(){let i=++$;try{let n=await fetch(p,{credentials:"same-origin"});if(!n.ok)throw new Error("HTTP "+n.status);let e=await n.json();if(![e.pending,e.approved,e.rejected].every(Array.isArray))throw new Error("Invalid queue");if(i<N)return;C.version=e.control_version,C.pending=e.pending,C.approved=e.approved,C.rejected=e.rejected,C.lastUpdated=new Date,C.readFailed=!1,Object.assign(C.stats,e.stats),typeof e.auto_reject_sec=="number"&&(C.autoRejectSec=e.auto_reject_sec)}catch{if(i<N)return;C.readFailed=!0}N=i,!C.readFailed&&C.timer&&window.AdminLiveFeed?.updatePending?.(C.pending.length),A()}async function b(i,n,e){if(window.csrfFetch)try{let u=await window.csrfFetch("/admin/modqueue/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i,...e||{}})});if(u.ok){let r=(e?.action||n)==="approve",c=n==="bulk"?ServerI18n.t(r?"mqBulkApproved":"mqBulkRejected",{n:(await u.json()).applied}):ServerI18n.t(r?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(c,!0),x()}else{if(u.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),x();let r=await u.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:r.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function d(){return`
      <div id="${m}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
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
          <span>${ServerI18n.t("mqStatThroughput")} \xB7 <span data-mq-throughput>0</span> ${ServerI18n.t("mqPerMinute")}</span>
          <span>${ServerI18n.t("mqStatAvgReview")} \xB7 <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} \xB7 <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function w(){let i=document.getElementById(m);i&&i.addEventListener("click",async n=>{let e=n.target.closest("[data-mq-action]");if(e){let r=e.dataset.mqId,c=e.dataset.mqAction;if(C.readFailed||T.has(r))return;T.add(r),e.parentNode.querySelectorAll("button").forEach(t=>{t.disabled=!0});try{await b(r,c)}finally{T.delete(r),i.querySelectorAll("[data-mq-action]").forEach(t=>{t.dataset.mqId===r&&(t.disabled=C.readFailed)})}return}let u=n.target.closest("[data-mq-bulk]");if(u){let r=C.version??null,c=u.dataset.mqBulk,t=c==="approve-low";if(!await window.HudConfirm?.open({icon:t?"\u2713":"\u2298",title:t?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:t?"warn":"danger",body:t?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:t?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||C.readFailed)return;let l=c.startsWith("approve")?"approve":"reject",h=c.endsWith("low")?"low":"high";b(null,"bulk",{action:l,severity:h,expected_version:r})}})}function f(){let i=document.querySelector(".admin-dash-grid"),n=document.getElementById(m);if(!n)return;let e=(location.hash||"").replace("#/","").split("/"),u=i?.dataset.activeRoute||e[0]||"",r=i?.dataset.activeLeaf||e[1]||"",c=u==="modqueue"||u==="moderation"&&(r==="queue"||r===""||r==="moderation");n.style.display=c?"":"none",c&&!document.hidden?(C.timer||(x(),C.timer=setInterval(x,4e3)),C.countdownTimer||(C.countdownTimer=setInterval(R,1e3))):(C.timer&&(clearInterval(C.timer),C.timer=0),C.countdownTimer&&(clearInterval(C.countdownTimer),C.countdownTimer=0))}function a(){let i=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!i||document.getElementById(m)||(i.insertAdjacentHTML("beforeend",d()),w(),A(),f())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(m)&&a(),f()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",f),document.addEventListener("visibilitychange",f),document.addEventListener("admin-panel-rendered",()=>{a(),f()}),a()})})()});var bt=Se(()=>{(function(){"use strict";let m="sec-modbans-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function($){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[$]})},o=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],S={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},F={fingerprint:"FP",ip:"IP",nick:"NICK"};async function T(){try{let A=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!A.ok)return;let $=await A.json();H(Array.isArray($.bans)?$.bans:[])}catch{}}function C(A){if(!A||A<=0)return"\u2014";let $=Math.floor(A/86400),N=Math.floor(A%86400/3600),x=Math.floor(A%3600/60);return $>0?`${$}d ${N}h`:N>0?`${N}h ${x}m`:`${x}m`}function L(A){let $=A.target_kind;return $==="fingerprint"?`fp:${(A.target||"").slice(0,8)}`:$==="nick"?`@${A.target}`:A.target||"\u2014"}function H(A){let $=document.querySelector("[data-modbans-list]");if(!$)return;let N=document.querySelector("[data-modbans-count]");if(N&&(N.textContent=String(A.length)),A.length===0){$.innerHTML="";let x=window.AdminEmpty.render("blacklist");x.dataset.emptyKind="modbans",$.appendChild(x);return}$.innerHTML=A.map(function(x){let b=x.status==="expired",d=x.status==="permanent",w="admin-modbans-chip is-"+x.status,f=d?ServerI18n.t("modbansPermanent"):b?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:C(x.remaining_s)}),a=encodeURIComponent(x.target_kind)+"|"+encodeURIComponent(x.target);return`
        <div class="admin-modbans-row ${b?"is-expired":""}">
          <span class="admin-modbans-target">${p(L(x))}</span>
          <span class="admin-modbans-kind">${p(F[x.target_kind]||x.target_kind)}</span>
          <span class="admin-modbans-reason">${p(x.reason||"\u2014")}</span>
          <span class="${w}">
            ${x.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${p(f)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${a}"
            ${b?"disabled":""}
            title="${b?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${b?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function E(A){let $=A||{},N=$.kind||"ban",x=window.HudConfirm,b=!$.target,d=$.target_kind||"fingerprint",w=$.target||"";return new Promise(function(f){if(!x){f(!1);return}let a=86400,i=!1,n=12,e="hour",u=document.createElement("div");u.className="admin-modbans-modal-body",u.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${p(S[d]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${p(F[d]||"?")} ${p((N||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${p(w?L({target_kind:d,target:w}):"\u2014")}</div>
          </div>
        </div>
        ${b?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(O){return`<button type="button" class="admin-modbans-modal-preset${O===d?" is-active":""}"
                data-modbans-target-kind="${O}">${p(S[O])} ${p(F[O])}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let r=u.querySelector("[data-modbans-custom-row]"),c=u.querySelector("[data-modbans-custom-input]"),t=u.querySelector("[data-modbans-custom-seconds]"),s=u.querySelector("[data-modbans-when]"),l=u.querySelector("[data-modbans-custom]"),h=u.querySelector("[data-modbans-target]"),q=u.querySelector("[data-modbans-target-icon]"),B=u.querySelector("[data-modbans-target-label]"),P=u.querySelector("[data-modbans-target-val]"),K=function(){q.textContent=S[d]||"?",B.textContent=`${F[d]||"?"} ${(N||"ban").toUpperCase()}`,P.textContent=w?L({target_kind:d,target:w}):"\u2014"},J=function(){return Math.max(1,parseInt(c.value,10)||1)*(e==="day"?86400:3600)},re=function(){if(a===0){s.textContent=ServerI18n.t("modbansWhenPermanent"),s.classList.remove("is-custom");return}let O=new Date(Date.now()+a*1e3),W=ne=>String(ne).padStart(2,"0"),ee=`${O.getFullYear()}-${W(O.getMonth()+1)}-${W(O.getDate())} ${W(O.getHours())}:${W(O.getMinutes())}`;i?(s.textContent=ServerI18n.t("modbansWhenCustom",{n,unit:ServerI18n.t(e==="day"?"modbansDay":"modbansHour"),stamp:ee}),s.classList.add("is-custom")):(s.textContent=ServerI18n.t("modbansWhenPreset",{dur:C(a),stamp:ee}),s.classList.remove("is-custom"))},z=function(){let O=J();t.textContent=`= ${O.toLocaleString()}s`,i&&(n=Math.max(1,parseInt(c.value,10)||1),a=O,re())},M=u.querySelector("[data-modbans-presets]"),v=function(){i=!0,r.hidden=!1,M.querySelectorAll(".admin-modbans-modal-preset").forEach(function(O){O.classList.toggle("is-active",O===l)}),z()},k=function(O){i=!1,r.hidden=!0,M.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===O)})};K(),re(),z(),u.addEventListener("click",function(O){let W=O.target.closest("[data-modbans-target-kind]");if(W){d=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(se){se.classList.toggle("is-active",se===W)}),K();return}if(O.target.closest("[data-modbans-custom]")){v();return}let ee=O.target.closest("[data-modbans-custom-unit]");if(ee){e=ee.dataset.modbansCustomUnit||"hour",u.querySelectorAll("[data-modbans-custom-unit]").forEach(function(se){se.classList.toggle("is-active",se===ee)}),z();return}let ne=O.target.closest("[data-modbans-duration]");ne&&(a=parseInt(ne.dataset.modbansDuration,10)||0,k(ne),re())}),c.addEventListener("input",z),h&&h.addEventListener("input",function(){w=h.value.trim(),K()});let U=u.querySelector("[data-modbans-reason]");x.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:u,width:480}).then(function(O){if(!O){f(!1);return}if(!w){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),f(!1);return}a===0?x.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${p(L({target_kind:d,target:w}))}</b>`})}).then(function(W){if(!W){f(!1);return}I(d,w,a,U.value.trim(),N).then(f)}):I(d,w,a,U.value.trim(),N).then(f)})})}async function I(A,$,N,x,b){try{let d=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:A,target:$,duration_s:N,reason:x||"",kind:b||"ban"})});if(!d.ok)throw new Error(`HTTP ${d.status}`);return window.showToast&&window.showToast(N===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:C(N)}),!0),T(),!0}catch(d){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:d.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(A){let $=(A||"").split("|");if($.length!==2)return;let N=decodeURIComponent($[0]),x=decodeURIComponent($[1]);try{let b=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:N,target:x})});if(!b.ok)throw new Error(`HTTP ${b.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),T()}catch(b){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:b.message||ServerI18n.t("modbansUnknownError")}),!1)}}function g(){return`
      <div id="${m}" style="display:none" class="admin-modbans-page hud-page-stack lg:col-span-2">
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
      </div>`}function R(){let A=document.getElementById(m);if(!A||A.dataset.modbansBound==="1")return;A.dataset.modbansBound="1",A.addEventListener("click",function(N){if(N.target.closest("[data-modbans-add]")){E({kind:"ban"});return}let x=N.target.closest("[data-modbans-unban]");x&&!x.disabled&&y(x.dataset.modbansUnban)});let $=A.querySelector("[data-modbans-list]");$&&window.AdminSkeletons&&!$.children.length&&$.appendChild(window.AdminSkeletons.listRows({rows:4}))}function _(){let A=document.getElementById("settings-grid");!A||document.getElementById(m)||(A.insertAdjacentHTML("beforeend",g()),R())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",_),_(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:T}))}),window.ModBans={openPicker:E,refreshList:T,formatTarget:L,formatRemaining:C}})()});var wt=Se(()=>{(function(){"use strict";let m="admin-mobile-nav-root",p=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],o=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],S=!1;function F(){return`
      <nav id="${m}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${o.map(y=>`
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
          ${p.map(y=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${y.id}" data-mn-route="${y.route||""}" ${y.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${y.icon}</span>
              <span class="admin-mobile-nav__label" ${y.labelKey?`data-i18n="${y.labelKey}"`:""}>${y.labelKey?ServerI18n.t(y.labelKey):y.label}</span>
              ${y.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${y.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function T(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return p.some(g=>g.id===y)?y:o.some(g=>g.route===y)?"more":""}function C(){let y=document.getElementById(m);if(!y)return;let g=T();y.querySelectorAll("[data-mn-tab]").forEach(R=>{R.classList.toggle("is-active",R.dataset.mnTab===g),R.dataset.mnTab!=="more"&&R.setAttribute("aria-current",R.dataset.mnTab===g?"page":"false")})}function L(y){let g=document.getElementById(m);if(!g)return;S=y,g.dataset.overflow=y?"open":"closed",g.querySelector("[data-mn-overflow]").hidden=!y,g.querySelector("[data-mn-backdrop]").hidden=!y;let R=g.querySelector("[data-mn-tab='more']");R?.classList.toggle("is-active",y),R?.setAttribute("aria-expanded",y?"true":"false")}function H(y){if(y.target.closest("[data-mn-backdrop]")){L(!1);return}if(y.target.closest("[data-mn-logout]")){L(!1);let _=document.getElementById("logoutButton");_&&_.click();return}let g=y.target.closest("[data-mn-tab]");if(g){if(g.dataset.mnTab==="more"){L(!S);return}if(L(!1),g.dataset.mnRoute){let A=g.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(A?"moderation/queue":g.dataset.mnRoute)}return}let R=y.target.closest("[data-mn-route]");R&&R.classList.contains("admin-mobile-nav__o-row")&&(L(!1),location.hash="#/"+R.dataset.mnRoute)}function E(){let y=0;function g(){let R=document.activeElement,_=R&&!R.readOnly&&(R.isContentEditable||R.tagName==="TEXTAREA"||R.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(R.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!_)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(g)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(g,50))})}function I(){document.getElementById(m)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",F()),document.addEventListener("click",H),window.addEventListener("hashchange",()=>{L(!1),C()}),C(),E())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",I):I()})()});var St=Se(()=>{(function(){"use strict";var m="admin-session-expired-root",p=!1,o=null;function S(H,E){try{var I=window.ServerI18n&&ServerI18n.t(H);return I&&I!==H?I:E}catch{return E}}function F(){var H=document.getElementById(m);if(H&&H.remove(),document.body.classList.remove("is-session-expired"),p=!1,o&&o.focus)try{o.focus()}catch{}o=null}function T(H){if(H.key==="Tab"){var E=document.getElementById(m);if(E){var I=E.querySelectorAll("input, button");if(I.length){var y=I[0],g=I[I.length-1];H.shiftKey&&document.activeElement===y?(H.preventDefault(),g.focus()):!H.shiftKey&&document.activeElement===g&&(H.preventDefault(),y.focus())}}}}function C(){if(!(p||document.getElementById(m))){p=!0,o=document.activeElement,document.body.classList.add("is-session-expired");var H=document.createElement("div");H.id=m,H.className="admin-sx",H.setAttribute("role","alertdialog"),H.setAttribute("aria-modal","true"),H.setAttribute("aria-labelledby","admin-sx-title"),H.setAttribute("aria-describedby","admin-sx-body"),H.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+S("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+S("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+S("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+S("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+S("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+S("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(H),document.addEventListener("keydown",T,!0);var E=H.querySelector("#admin-sx-password");setTimeout(function(){try{E.focus()}catch{}},30),H.querySelector("[data-sx-form]").addEventListener("submit",function(I){I.preventDefault(),L(H,E)})}}function L(H,E){var I=H.querySelector("[data-sx-error]"),y=H.querySelector(".admin-sx__submit");I.hidden=!0,y.disabled=!0;var g=new URLSearchParams;g.set("password",E.value),H.querySelector("#admin-sx-remember").checked&&g.set("remember","1");var R=window.__adminRawFetch||window.fetch;R.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:g.toString()}).then(function(_){return _.json().then(function(A){return{status:_.status,data:A}},function(){return{status:_.status,data:{}}})}).then(function(_){if(y.disabled=!1,_.status===200&&_.data&&_.data.ok){var A=document.querySelector('meta[name="csrf-token"]');A&&_.data.csrf_token&&(A.content=_.data.csrf_token),document.removeEventListener("keydown",T,!0),F(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(S("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}_.status===429?I.textContent=S("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):I.textContent=S("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),I.hidden=!1,E.select()}).catch(function(){y.disabled=!1,I.textContent=S("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),I.hidden=!1})}window.AdminSessionExpired={open:C,close:F,isOpen:function(){return p}}})()});var kt=Se(()=>{(function(){"use strict";let m="admin-reconnect-banner",F=0,T=0,C="ok",L=0,H=5e3,E=!1,I=0;function y(f){if(C!==f){if(C=f,f==="ok"||f==="dismissed"){R(),f==="ok"&&(F=0,T=0,H=5e3);return}g()}}function g(){let f=document.getElementById(m);f||(f=document.createElement("div"),f.id=m,f.className="admin-rcb",f.setAttribute("role","status"),f.setAttribute("aria-live","polite"),document.body.insertBefore(f,document.body.firstChild)),f.dataset.state=C;let a=C==="exhausted",i=a?"admin-rcb--crimson":"admin-rcb--amber";f.className=`admin-rcb ${i}`,f.innerHTML=a?A():_(),f.querySelector("[data-rcb-action='retry']")?.addEventListener("click",N),f.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",a),I||(I=setInterval($,250))}function R(){let f=document.getElementById(m);f&&f.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),I&&(clearInterval(I),I=0)}function _(){let f=Math.max(0,(L-Date.now())/1e3),a=H/1e3,i=Math.min(100,(a-f)/a*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:T})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${i}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function A(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function $(){if(C!=="reconnecting")return;let f=document.getElementById(m);if(!f)return;let a=Math.max(0,(L-Date.now())/1e3),i=H/1e3,n=Math.min(100,(i-a)/i*100),e=f.querySelector(".admin-rcb__progress-fill");e&&(e.style.width=n+"%")}function N(){T=0,F=0,H=5e3,y("reconnecting"),x()}async function x(){try{let f=await fetch("/admin/bootstrap",{credentials:"same-origin"});f.ok?b():f.status===401||f.status===403?y("ok"):d()}catch{d()}}function b(){y("ok")}function d(){if(F+=1,T+=1,T>=10){y("exhausted");return}F>=3&&(H=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,T-1))),L=Date.now()+H,y("reconnecting"),setTimeout(x,H))}function w(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let f=window.csrfFetch,a=window.fetch;window.__adminRawFetch=a,document.addEventListener("admin:session-restored",()=>{E=!1,b()});async function i(n){try{let e=await n;return e&&e.ok?C!=="ok"&&C!=="dismissed"&&b():e&&e.status===401&&!E?(E=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):e&&e.status>=500&&d(),e}catch(e){throw d(),e}}typeof f=="function"&&(window.csrfFetch=function(){return i(f.apply(this,arguments))}),window.fetch=function(n,e){let u=typeof n=="string"?n:n&&n.url||"",r=a.call(this,n,e);return u.startsWith("/admin/")||u.indexOf("//")===-1&&u.startsWith("admin/")?i(r):r}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w()})()});var It=Se(()=>{(function(){"use strict";let m="admin-help-drawer-root",p={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},o=[{termKey:"helpDrawerGlossaryDesktopTerm",defKey:"helpDrawerGlossaryDesktopDef"},{termKey:"helpDrawerGlossarySessionTerm",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{termKey:"helpDrawerGlossaryFingerprintTerm",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],S=[{labelKey:"helpDrawerResRepo",url:"https://github.com/guan4tou2/danmu-desktop"},{labelKey:"helpDrawerResIssues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{labelKey:"helpDrawerResChangelog",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{labelKey:"helpDrawerResPluginSdk",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function F(_){return _==null?"":String(_).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}function T(){let _=(location.hash||"").replace("#/","").split("/")[0]||"";return p[_]?_:"_default"}function C(){return`
      <div id="${m}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function L(){let _=p[T()],A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",$=_.titleKey?ServerI18n.t(_.titleKey):_.title,N=_.tipKeys.map(w=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${F(typeof w=="string"?ServerI18n.t(w):w.literal)}</span>
      </div>`).join(""),x=_.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${F(ServerI18n.t(_.fieldTipKey))}</span>
      </div>`:"",b=o.map(w=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${F(w.termKey?ServerI18n.t(w.termKey):w.term)}</div>
        <div class="admin-help__glossary-def">${F(ServerI18n.t(w.defKey))}</div>
      </div>`).join(""),d=S.map(w=>`
      <a class="admin-help__resource" href="${F(w.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${F(w.labelKey?ServerI18n.t(w.labelKey):w.label)}</span>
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
            <span class="admin-help__route-title">${F($)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${N}</div>
          ${x}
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
          <div class="admin-help__glossary">${b}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${d}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${A?"v"+F(A):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function H(){let _=document.getElementById(m);_||(document.body.insertAdjacentHTML("beforeend",C()),_=document.getElementById(m),_.addEventListener("click",A=>{if(A.target.closest("[data-help-close]")){E();return}A.target.closest("[data-help-shortcuts]")&&(E(),window.AdminShortcuts&&window.AdminShortcuts.open())})),_.querySelector("[data-help-body]").innerHTML=L(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function E(){let _=document.getElementById(m);_&&_.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function I(){document.getElementById(m)?E():H()}function y(_){_.key==="Escape"&&(_.preventDefault(),E())}function g(_){let A=_.target;A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)||_.key==="F1"&&(_.preventDefault(),I())}function R(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",g)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",R):R(),window.AdminHelp={open:H,close:E,toggle:I}})()});var _t=Se(()=>{(function(){"use strict";var m="admin-shortcuts-root",p=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function o(d,w){try{var f=window.ServerI18n&&ServerI18n.t(d);return f&&f!==d?f:w}catch{return w}}function S(d,w){window.showToast&&window.showToast(d,w!==!1)}function F(d,w){return(window.csrfFetch||window.fetch)(d,w||{})}function T(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function C(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function L(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function H(){var d="idle";try{var w=await fetch("/admin/poll/status",{credentials:"same-origin"});w.ok&&(d=(await w.json()).state||"idle")}catch{}if(d==="idle"){location.hash="#/polls",S(o("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var f=d==="active";try{var a=await F(f?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!a.ok)throw new Error("HTTP "+a.status);S(o(f?"ksToastPollEnded":"ksToastPollStarted",f?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{S(o("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function E(d){return p?d.metaKey:d.ctrlKey}var I=p?"\u2318":"Ctrl",y=[{group:"global",keys:[I,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(d){return E(d)&&(d.key==="k"||d.key==="K")},run:T},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(d){return d.key==="?"&&!E(d)&&!d.altKey||d.key==="/"&&E(d)},run:function(){N()}},{group:"global",keys:[I,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(d){return E(d)&&d.shiftKey&&(d.key==="d"||d.key==="D")},run:C},{group:"global",keys:[I,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(d){return E(d)&&d.shiftKey&&d.key==="Backspace"},run:L},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(d){return!E(d)&&"jkJK".indexOf(d.key)>=0},run:function(d){window.AdminLiveFeed.moveFocus(d.key==="j"||d.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(d){return!E(d)&&(d.key==="b"||d.key==="B")},run:function(d){window.AdminLiveFeed.blockFocused(d.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(d){return!E(d)&&d.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(d){return!E(d)&&(d.key==="p"||d.key==="P")},run:H}];function g(d){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(d):d==null?"":String(d).replace(/[&<>"']/g,function(w){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[w]})}function R(d){return y.filter(function(w){return w.group===d}).map(function(w){var f=w.keys.map(function(a){return a==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+g(a)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+g(o(w.labelKey,w.fallback))+'</span><span class="admin-ks__keys">'+f+"</span></div>"}).join("")}function _(){var d=document.getElementById(m);d&&d.remove(),document.removeEventListener("keydown",A,!0)}function A(d){(d.key==="Escape"||d.key==="?")&&(d.preventDefault(),_())}function $(){if(!document.getElementById(m)){var d=document.createElement("div");d.id=m,d.className="admin-ks",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-labelledby","admin-ks-title"),d.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+g(o("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+g(o("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+R("global")+'</div><div class="admin-ks__group-label">'+g(o("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+R("feed")+'</div><p class="admin-ks__note">'+g(o("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+g(o("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(d),d.addEventListener("click",function(f){f.target.closest("[data-ks-close]")&&_()}),document.addEventListener("keydown",A,!0);var w=d.querySelector(".admin-ks__close");w&&setTimeout(function(){try{w.focus()}catch{}},30)}}function N(){document.getElementById(m)?_():$()}function x(d){if(!d)return!1;if(d.isContentEditable)return!0;var w=(d.tagName||"").toLowerCase();return w==="input"||w==="textarea"||w==="select"}function b(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(d){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var w=x(document.activeElement),f=0;f<y.length;f++){var a=y[f];if(a.group==="feed"){if(w||!b())continue}else if(w&&!E(d))continue;if(a.match(d)){d.preventDefault(),a.run(d);return}}}),window.AdminShortcuts={open:$,close:_,toggle:N,list:function(){return y.slice()}}})()});var Tt=Se(()=>{(function(){"use strict";let m="theme-mode",p="admin-theme-mode",o="admin-theme-toggle";(function(){try{if(localStorage.getItem(m)!=null)return;let g=localStorage.getItem(p);(g==="light"||g==="dark"||g==="auto")&&(localStorage.setItem(m,g),localStorage.removeItem(p))}catch{}})();function F(){try{let y=localStorage.getItem(m);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function T(y){try{localStorage.setItem(m,y)}catch{}}function C(y){let g=document.documentElement;y==="auto"?g.removeAttribute("data-theme"):g.setAttribute("data-theme",y),H(y)}function L(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function H(y){let g=document.getElementById(o);if(!g)return;let R=L(y);g.dataset.mode=y,g.dataset.effective=R,g.textContent=y==="auto"?"\u25D0":R==="light"?"\u2600":"\u263E",g.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:R==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function E(){let y=F(),g=y==="auto"?"light":y==="light"?"dark":"auto";T(g),C(g)}function I(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,g=document.getElementById(o);if(g){y&&g.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(g)&&(g.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(g,y));return}let R=document.createElement("button");R.id=o,R.type="button",R.className="admin-theme-toggle",R.addEventListener("click",E),y&&y.parentNode?y.parentNode.insertBefore(R,y):(R.classList.add("admin-theme-toggle--floating"),document.body.appendChild(R)),H(F())}if(C(F()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{F()==="auto"&&H("auto")})}catch{}window.addEventListener("storage",y=>{y.key===m&&C(F())}),window.AdminThemeSwitcher={getMode:F,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||(T(y),C(y),H(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{I(),new MutationObserver(I).observe(document.body,{childList:!0,subtree:!0})}):(I(),new MutationObserver(I).observe(document.body,{childList:!0,subtree:!0}))})()});var Et=Se(()=>{(function(){"use strict";var m={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},p=[];window.DanmuStore={get:function(o){return m[o]},set:function(o,S){m[o]=S,p.forEach(function(F){F(o,S)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+o,S)},subscribe:function(o){p.push(o)},getAll:function(){return Object.assign({},m)}}})()});var $t=Se(()=>{(function(){"use strict";let m=window.DANMU_CONFIG||{},p=Number(m.loginLimit)>0?Number(m.loginLimit):5,o=Number(m.loginWindow)>0?Number(m.loginWindow):300,S=0;function F(){return window.__adminCtx||{}}function T(){let H=F();return typeof H.getSettings=="function"?H.getSettings()||{}:{}}function C(){let H=F().appContainer||document.getElementById("app-container");if(!H)return;let E=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";H.innerHTML=`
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
    `;let I=H.querySelector("[data-login-reveal]");I&&I.addEventListener("click",()=>{let _=document.getElementById("password");if(!_)return;let A=_.type==="text";_.type=A?"password":"text",I.textContent=ServerI18n.t(A?"adminLoginReveal":"adminLoginHide");try{_.focus()}catch{}});let y=document.getElementById("loginForm"),g=document.getElementById("password"),R=document.getElementById("loginAttemptsHint");if(y){try{let _=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(_)&&_>0){S=_;let A=Math.max(0,p-S);if(R&&S>0&&A>0){R.hidden=!1;let $=document.getElementById("password");$&&$.classList.add("is-error"),R.textContent=ServerI18n.t("loginAttemptsRemaining",{n:A,min:Math.max(1,Math.ceil(o/60))})}}}catch{}y.addEventListener("submit",async _=>{if(_.preventDefault(),!g)return;let A=new URLSearchParams;A.set("password",g.value),document.getElementById("admin-login-remember")?.checked&&A.set("remember","1");try{let $=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:A.toString(),redirect:"manual"});if($.status===429){let N=$.headers.get("Retry-After"),x=parseInt(N,10),b=Number.isFinite(x)&&x>0?x:o;L(b);return}S+=1;try{sessionStorage.setItem("admin_login_attempts",String(S))}catch{}window.location.reload()}catch($){console.error("Login submit failed:",$),R&&(R.hidden=!1,R.textContent=ServerI18n.t("networkError"))}})}}function L(H){let E=document.getElementById("adminLoginCard");if(!E)return;E.classList.add("admin-lockout-card"),E.innerHTML=`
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
    `;let I=document.getElementById("lockoutCountdown"),y=H,g=_=>{let A=Math.floor(_/60),$=_%60;return`${String(A).padStart(2,"0")}:${String($).padStart(2,"0")}`};I&&(I.textContent=g(y));let R=setInterval(()=>{y-=1,I&&(I.textContent=g(Math.max(0,y))),y<=0&&(clearInterval(R),S=0,C(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:C,renderLockout:L}})()});var xt=Se(()=>{(function(){"use strict";function m(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function p(P){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(P):String(P??"").replace(/[&<>"']/g,K=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[K])}async function o(){let P=document.querySelector('[data-kpi="peak"]');if(!(!P||P.dataset.loaded)){P.dataset.loaded="1";try{let K=m();await K.prime();let J=K.get("history_stats"),[re,z]=await Promise.all([J?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!z.ok){delete P.dataset.loaded;return}let M=J||(re&&re.ok?await re.json():null);if(!M){delete P.dataset.loaded;return}let k=((await z.json()).distribution||[]).reduce((W,ee)=>ee.count>(W?.count||-1)?ee:W,null),U=k?k.count:0;P.querySelector("[data-kpi-value]").textContent=U.toLocaleString();let O=document.querySelector('[data-kpi="unique-fp"]');if(O){let W=new Set;(M.records||[]).forEach(ee=>{let ne=ee.fingerprint||ee.fp||ee.user_fingerprint;ne&&W.add(ne)}),O.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete P.dataset.loaded}}}let S=null,F=null,T=0;function C(){return++T}function L(P){return P===T}function H(){let P=S?_(S):"\u2014";for(let K of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))K.textContent!==P&&(K.textContent=P)}function E(P){let K=!!(P&&P.status==="live"&&P.started_at),J=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(J){let re=K&&typeof P.message_count=="number"?P.message_count.toLocaleString():"\u2014";J.textContent!==re&&(J.textContent=re)}S=K?P.started_at:null,H(),K&&!document.hidden&&!F?F=setInterval(H,1e3):!K&&F&&(clearInterval(F),F=null)}function I(P,K){let J=document.querySelector(P);if(J){if(typeof K!="number"||K<=0){J.hidden=!0;return}J.hidden=!1,J.textContent=K>999?"999+":String(K)}}async function y(){try{let P=m();await P.prime();let K=P.get("blacklist"),J=P.get("history_stats"),re=P.get("effects");I("[data-count-blacklist]",Array.isArray(K)?K.length:0),I("[data-count-messages]",J?.stats?.last_24h||0),I("[data-count-effects]",Array.isArray(re?.effects)?re.effects.length:0)}catch{}}let g=null,R=null;function _(P){let K=Math.max(0,Math.floor(Date.now()/1e3-P)),J=Math.floor(K/3600),re=Math.floor(K%3600/60),z=K%60;return J>0?`${J}:${String(re).padStart(2,"0")}:${String(z).padStart(2,"0")}`:`${String(re).padStart(2,"0")}:${String(z).padStart(2,"0")}`}function A(P){let K=document.getElementById("admin-session-banner"),J=document.getElementById("sec-live-feed");if(J&&J.classList.toggle("is-idle-collapsed",!(P&&P.status==="live")),K&&K.classList.toggle("is-hero",!(P&&P.status==="live")),!K)return;let re=P&&P.status==="live",z=g;g=P,!(!re&&K.querySelector("[data-sess-name]"))&&(re&&z?.status==="live"&&z.id===P.id&&z.started_at===P.started_at&&z.name===P.name&&z.viewer_end_behavior===P.viewer_end_behavior&&K.querySelector("[data-sess-timer]")||(re?(K.hidden=!1,K.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${p(P.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
          <div class="admin-session-live-actions" data-current-behavior="${P.viewer_end_behavior||"continue"}">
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
        </div>`),K.dataset.bound||(K.dataset.bound="1",K.addEventListener("click",$),K.addEventListener("keydown",M=>{M.key!=="Enter"||M.isComposing||M.keyCode===229||!M.target.matches("[data-sess-name]")||(M.preventDefault(),K.querySelector('[data-sess-action="open"]')?.click())}))))}async function $(P){let K=P.target.closest("[data-sess-action]");if(!K)return;let J=K.dataset.sessAction;if(J==="open"){let re=document.querySelector("[data-sess-name]"),z=(re?re.value:"").trim();if(!z){re&&re.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}K.disabled=!0;try{let M=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:z})}),v=await M.json();if(!M.ok){window.showToast&&window.showToast(v.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:z}),!0),C(),A(v.session),e(),E(Object.assign({message_count:0},v.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{K.disabled=!1}}else if(J==="close"){let re=g?.id,z=K.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",M=(U,O)=>`<option value="${U}"${U===z?" selected":""}>${O}</option>`,v=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${M("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${M("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${M("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),k=document.getElementById("sessCloseBehavior");if(!await v)return;K.disabled=!0;try{let U=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:re,viewer_end_behavior:k?.value})}),O=await U.json();if(!U.ok){window.showToast&&window.showToast(O.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),C(),A({status:"idle",viewer_end_behavior:O.archived&&O.archived.viewer_end_behavior||"continue"}),E(null),e()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{K.disabled=!1}}}async function N(){try{let P=C(),K=await fetch("/admin/session/current",{credentials:"same-origin"});if(!K.ok)return;let J=await K.json();if(!L(P))return;A(J),E(J)}catch{}}function x(){R||(N(),R=setInterval(N,1e4))}function b(){C(),clearInterval(R),clearInterval(F),R=F=null}let d=null,w=null,f=0;function a(){let P=document.querySelector("[data-overlay-pill]"),K=w;if(!P||!K)return;let J=K.live&&K.count>0;P.classList.toggle("is-on",!!J),P.classList.toggle("is-off",!J);let re=P.querySelector("[data-overlay-pill-state]");if(re){let z=K.live==null?"uiDisplayUnavailable":K.live?K.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",M=ServerI18n.t(z);re.dataset.i18n=z,re.textContent!==M&&(re.textContent=M)}}async function i(){document.querySelector("[data-overlay-pill]")&&await s(!1)}function n(){a();let P=document.querySelector("[data-cockpit-overlay]"),K=window.AdminOverlayControl,J=w;if(!P||!K||!J)return;P.classList.toggle("is-on",J.live&&J.count>0);let re=(k,U)=>{k.textContent!==U&&(k.textContent=U)},z=P.querySelector("[data-cockpit-status]");z&&re(z,K.statusText(J.live,J.count));let M=P.querySelector("[data-cockpit-lost]");M&&(M.hidden=!J.lost,J.lost&&re(M.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:J.lost})));let v=P.querySelector('[data-cockpit-action="toggle"]');v&&(v.disabled=J.live==null,v.dataset.i18n=v.disabled?"uiDisplayRetrying":K.toggleKey(J.live),re(v,ServerI18n.t(v.dataset.i18n)),v.dataset.next=v.disabled?"":J.live?"standby":"live")}async function e(){let P=document.querySelector("[data-cockpit-overlay]");!P||P.offsetParent===null||await s()}let u=0,r=35e3;function c(){Date.now()-u<r||e()}let t=0;async function s(P=!0){let K=f,J=++t,re=null,z;try{let v=await fetch("/overlay_status",{credentials:"same-origin"});if(v.ok){let k=await v.json();Number.isInteger(k.overlay_count)&&k.overlay_count>=0&&(re=k.overlay_count),z=k.mode}}catch{}if(P&&z!=="live"&&z!=="standby")try{let v=await fetch("/admin/broadcast/status",{credentials:"same-origin"});v.ok&&(z=(await v.json()).mode)}catch{}if(K!==f||J!==t)return;let M=z==="live"||z==="standby";w={live:M?z==="live":w?.live??null,count:M?re:re??w?.count??null,lost:w?.lost??0},n()}document.addEventListener("admin-overlay-state",P=>{u=Date.now();let K=P&&P.detail||{};K.session&&K.session.id!==g?.id&&(C(),A(K.session),N()),f+=1,w={live:K.live??null,count:K.count===void 0?w?.count??null:K.count,lost:K.lost===void 0||K.lost===null?w?.lost??0:K.lost},n()});let l=null;function h(P){if(P!==l&&(l=P,b(),clearInterval(d),d=null,!!P)){if(P!=="live"){P!=="overlay"&&i();return}q(),o(),document.getElementById("admin-session-banner")&&x(),e(),d=setInterval(c,5e3)}}document.addEventListener("admin-panel-rendered",()=>h(null)),document.addEventListener("admin-route-applied",P=>{h(document.hidden?null:P.detail.route),P.detail.route==="live"&&n()}),document.addEventListener("visibilitychange",()=>{let P=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;h(document.hidden?null:P)});function q(){let P=document.querySelector("[data-cockpit-overlay]");if(!P||P.dataset.bound)return;P.dataset.bound="1",P.addEventListener("click",async re=>{let z=re.target.closest("[data-cockpit-action]");if(!z)return;let M=z.dataset.cockpitAction;if(M==="clear"){window.AdminOverlayControl?.clearScreen();return}M==="toggle"&&(await window.AdminOverlayControl?.setDisplay(z.dataset.next==="live"),e())});let K=P.parentElement&&P.parentElement.querySelector('[data-cockpit-action="idle-qr"]');K&&K.addEventListener("click",B);let J=P.parentElement&&P.parentElement.querySelector('[data-cockpit-action="poll"]');J&&J.addEventListener("click",()=>{location.hash="#/polls"})}async function B(){let P;try{let z=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!z.ok)throw new Error("HTTP "+z.status);P=await z.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let K=document.createElement("div"),J=document.createElement("div");if(J.className="admin-soh-qr",J.innerHTML=P.svg,K.appendChild(J),P.source==="unavailable"){let z=document.createElement("p");z.className="admin-soh-urlwarn",z.textContent=P.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:P.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),K.appendChild(z)}await window.HudConfirm?.open({icon:"\u25A6",titleText:P.url,body:K,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(P.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:N,startSessionPolling:x,stopSessionPolling:b,refreshCockpitOverlay:e,renderCockpitOverlay:n}})()});var Lt=Se(()=>{(function(){"use strict";let m="sec-viewer-config-defaults",p="sec-overlay-layout",o="sec-viewer-config-limits",S=["sec-themes",m,"sec-viewer-theme",o],F=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(j){return String(j).replace(/[&<>"']/g,function(Y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Y]})},C=window.DANMU_CONFIG?.settingRanges||{},L=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([j,Y])=>{let Q=C[j]||{};return[j,{...Y,min:Number.isFinite(Number(Q.min))?Number(Q.min):Y.min,max:Number.isFinite(Number(Q.max))?Number(Q.max):Y.max}]})),H=[16,20,32,44,64],E=window.DANMU_CONFIG?.defaultColorPalette||[],I=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function g(j,Y){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Q=window.ServerI18n.t(j,Y);if(Q&&Q!==j)return Q}return j}let R={};function _(j){if(R[j]!=null)return R[j];let Y=L[j];return Y?Y.step:1}function A(j,Y){R[j]=Number(Y)||_(j)}let $={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},N=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],x=["Color","FontFamily","Layout"];function b(j){return x.indexOf(j)!==-1}function d(j){let Y=$.options&&$.options[j],Q=Y&&Y[1];return Array.isArray(Q)?Q.slice():[]}function w(j){return j==="Color"?E.map(Y=>Y.replace(/^#/,"").toUpperCase()):j==="Layout"?I.map(Y=>Y.value):j==="FontFamily"?($.fonts&&$.fonts.length?$.fonts:["NotoSansTC","Inter"]).map(Q=>typeof Q=="string"?Q:Q.name||Q.family||"").filter(Boolean):[]}function f(j,Y){return j==="Color"?String(Y||"").replace(/^#/,"").toUpperCase():String(Y||"")}function a(){return`
      <div id="${m}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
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
                ${N.map(j=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${j.value}" />
                  <span>${j.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function i(){return`
      <details id="${p}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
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
      </details>`}let n=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:j=>`${Math.round(j)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:j=>`${j}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:j=>`${(+j).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:j=>`#${String(j||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:j=>j||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:j=>e(j)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function e(j){let Y=I.find(Q=>Q.value===j);return Y?g(Y.labelKey):j||"\u2014"}function u(j){let Y=window.AdminThemes;return Y&&typeof Y.segOf=="function"?Y.segOf(j):null}function r(j){let Y=$.options||{};if(j.kind==="theme")return!1;if(j.kind==="effects")return!Y.Effects||Y.Effects[0]!==!1;let Q=Y[j.key];return!!(Q&&Q[0]!==!1)}function c(j){let Y=window.AdminThemes,Q=Y&&typeof Y.styleDefaults=="function"?Y.styleDefaults():null;return Q&&Q[j]||null}function t(j){let Y=c(j);return Y&&Y.source==="theme"?Y.value:($.options&&$.options[j]||[])[3]}function s(j){if(j.key!=="Color"&&j.key!=="FontFamily")return"";let Y=c(j.key);return Y?Y.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${T(g("styleFromTheme"))}</span>`:Y.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${T(String(Y.theme_value||""))}">${T(g("styleThemeValueUnused"))}</span>`:"":""}function l(j){let Y=r(j),Q=h(j);return(Q?`<div class="admin-dsp2-value-badge ${Y?"is-on":""}" data-value-badge>${T(Q)}</div>`:"")+s(j)}function h(j){if(j.key==="Color"||j.key==="FontFamily")return j.fmt(t(j.key));if(j.kind==="theme"){let oe=u(j.key),he=y[j.key].find(ye=>ye.value===oe);return he?g(he.labelKey):"\u2014"}if(j.kind==="effects")return"";let Q=($.options&&$.options[j.key]||[])[3];return j.fmt?j.fmt(Q):Q!=null?String(Q):"\u2014"}function q(j,Y){let Q=Y[3],oe=L[j.key],he=r(j);if(j.kind==="slider"){let ye=oe,be=Q!=null?Number(Q):ye.min,Ie=isFinite(be)?be:ye.min,De=(Ie-ye.min)/Math.max(1e-6,ye.max-ye.min)*100,Ae=T(g(j.labelKey));return`
        <div class="admin-dsp2-track" data-track="${j.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${j.key}" data-num-index="3"
            aria-label="${Ae}"
            min="${ye.min}" max="${ye.max}" step="${_(j.key)}" value="${T(String(Ie))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${De.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${De.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${j.key}" aria-label="${Ae}"
              min="${ye.min}" max="${ye.max}" step="${_(j.key)}" value="${T(String(Ie))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${ye.min}${ye.unit}</span><span>${ye.max}${ye.unit}</span>
            </div>
          </div>
        </div>`}if(j.kind==="size"){let ye=Number(Q);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${H.map(be=>{let Ie=ye===be;return`<button type="button" class="admin-dsp2-fchip ${Ie?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${be}" aria-pressed="${Ie}">${be}</button>`}).join("")}
        </div>`}if(j.kind==="color"){let ye="#"+String(Q||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${M().map(be=>{let Ie=be.slice(1),De=be.toUpperCase()===ye;return`<button type="button" class="admin-dsp2-swatch ${De?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Ie}"
              style="background:${be}" aria-label="${be}" aria-pressed="${De}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${T(g("specificColor"))}">
            <span class="sr-only">${T(g("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${T(ye)}" />
          </label>
        </div>
      `}if(j.key==="FontFamily"){let ye=($.fonts&&$.fonts.length?$.fonts:["NotoSansTC","Inter"]).map(_e=>{let Pe=typeof _e=="string"?_e:_e.name||_e.family||"",Oe=typeof _e=="string"?_e:_e.label||_e.name||_e.family||"";return{value:Pe,label:Oe}}).filter(_e=>_e.value),be=String(Q||""),Ie=he&&!!$.allowlistEdit.FontFamily,De=Ie?$.allowlistEdit.FontFamily:new Set(d("FontFamily").map(_e=>f("FontFamily",_e))),Ae=!Ie&&De.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${ye.map(_e=>{let Pe=_e.value===be,Oe=Ie?De.has(_e.value):Ae||De.has(_e.value),je=["admin-dsp2-tchip",Pe?"is-active":"",Ie?"is-editing":"",he&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=Ie?`data-allow-key="FontFamily" data-allow-value="${T(_e.value)}"`:`data-chip-key="FontFamily" data-chip-value="${T(_e.value)}"`;return`<button type="button" class="${je}" ${Ge}
              aria-pressed="${Ie?Oe?"true":"false":Pe?"true":"false"}">
              ${Ie?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${T(_e.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${T(g("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${B(j)}
      `}if(j.key==="Layout"){let ye=String(Q||"scroll"),be=he&&!!$.allowlistEdit.Layout,Ie=be?$.allowlistEdit.Layout:new Set(d("Layout").map(Ae=>f("Layout",Ae))),De=!be&&Ie.size===0;return`
        <div class="admin-dsp2-tiles">
          ${I.map(Ae=>{let _e=Ae.value===ye,Pe=be?Ie.has(Ae.value):De||Ie.has(Ae.value),Oe=["admin-dsp2-tile",_e?"is-active":"",be?"is-editing":"",he&&!Pe?"is-blocked":""].filter(Boolean).join(" "),je=be?`data-allow-key="Layout" data-allow-value="${Ae.value}"`:`data-chip-key="Layout" data-chip-value="${Ae.value}"`;return`<button type="button" class="${Oe}" ${je}
              aria-pressed="${be?Pe?"true":"false":_e?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${Ae.icon}</span>
              <span class="admin-dsp2-tile-label">${g(Ae.labelKey)}</span>
              ${be?`<span class="admin-dsp2-allow-mark">${Pe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${B(j)}
      `}if(j.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${T(g("adminNavEffects"))} \u203A</a>`;if(j.kind==="theme"){let ye=u(j.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${j.key}" role="group"
              aria-label="${T(g(j.labelKey))}">
          ${y[j.key].map(be=>{let Ie=be.value===ye;return`<button type="button" data-theme-opt="${be.value}" class="${Ie?"is-active":""}"
              aria-pressed="${Ie?"true":"false"}">${T(g(be.labelKey))}</button>`}).join("")}
        </span>`}return""}function B(j){if(!b(j.key)||!r(j))return"";let Y=!!$.allowlistEdit[j.key],Q=d(j.key),oe=w(j.key).length||0,he=Q.length>0?g("displayAllowSummaryPartial",{n:Q.length,total:oe,label:P(j.key)}):g("displayAllowSummaryAll",{total:oe});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${j.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${j.key}">${T(he)}</span>
        ${Y?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${j.key}">${T(g("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${j.key}">${T(g("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${j.key}">${T(g("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${j.key}">${T(g("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function P(j){return g(j==="Color"?"displayLabelColor":j==="FontFamily"?"displayLabelFontFamily":j==="Layout"?"displayLabelLayout":"displayLabelOption")}function K(j,Y){if(j.kind!=="slider"&&j.kind!=="size"||!r(j))return"";let Q=L[j.key],oe=Y[1]!=null?Y[1]:Q.min,he=Y[2]!=null?Y[2]:Q.max,ye=_(j.key),be=(Ie,De,Ae,_e)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${T(g(Ie))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${j.key}" data-num-index="${De}" ${_e}
              value="${T(String(Ae))}" />
            ${Q.unit?`<span>${Q.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${be("displayMinAudience",1,oe,`min="${Q.min}" max="${Q.max}" step="${ye}"`)}
        ${be("displayMaxAudience",2,he,`min="${Q.min}" max="${Q.max}" step="${ye}"`)}
        ${j.kind==="size"?`<p class="admin-dsp2-band-note">${T(g("displaySizeBandNote"))}</p>`:be("mlStep","step",ye,'min="0.1" step="0.1"')}
      </div>`}function J(j){let Y=r(j),Q=T(g(j.labelKey)+" \xB7 "+g("displayColAudience")),oe=T(g(Y?"displayCustomizable":"displayLocked")),he=j.fixed?`disabled aria-disabled="true" data-fixed-toggle="${j.key}"`:`data-toggle-key="${j.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${Y?"is-on":""}" ${he}
        aria-pressed="${Y?"true":"false"}" aria-label="${Q}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${oe}</span>
      </button>`}function re(j){let Y=$.options&&$.options[j.key]||[!1,"","",""],Q=r(j),oe=j.kind==="color"&&Q?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Q?"is-on":"is-off"} ${j.fixed?"is-fixed":""}" data-row-key="${j.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${T(g(j.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${l(j)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${q(j,Y)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${K(j,Y)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${J(j)}</div>
      </div>${oe}`}function z(){let j=document.getElementById("dsp2-rows");if(j){if(!$.options){j.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):T(g("loading"))}`;return}j.innerHTML=n.map(re).join(""),O(),ne()}}function M(){let j=d("Color");return[...new Set((j.length?j:E).map(Y=>"#"+String(Y).replace(/^#/,"").toUpperCase()).filter(Y=>/^#[0-9A-F]{6}$/.test(Y)))]}function v(j){let Y=j.slice(1).match(/.{2}/g).map(Q=>{let oe=parseInt(Q,16)/255;return oe<=.04045?oe/12.92:((oe+.055)/1.055)**2.4});return Y[0]*.2126+Y[1]*.7152+Y[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function k(j,Y="error"){$.paletteNotice={message:j,type:Y};let Q=document.querySelector("[data-palette-feedback]");Q&&(Q.textContent=j,Q.classList.toggle("is-error",Y==="error"))}function U(j,Y=!0){let Q=document.querySelector("[data-admin-color-palette]"),oe=Q?.querySelector("[data-palette-preview-text]");!oe||!/^#[0-9A-F]{6}$/i.test(j)||($.palettePreview=j.toUpperCase(),oe.style.color=j,Q.querySelector("[data-palette-preview-code]").textContent=j.toUpperCase(),Q.querySelectorAll("[data-palette-preview]").forEach(he=>{let ye=he.dataset.palettePreview===j.toUpperCase();he.setAttribute("aria-pressed",String(ye)),he.closest(".admin-color-palette-chip").classList.toggle("is-previewing",ye)}),Y&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(oe.getAnimations().forEach(he=>he.cancel()),oe.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function O(){let j=document.querySelector("[data-admin-color-palette]");if(!j||!$.options)return;let Y=M(),Q=($.options.ViewerColorPicker||[!0])[0]!==!1,oe=$.paletteBusy?"disabled":"",he=$.palettePreview||Y[0],ye=T($.paletteDraft),be=$.paletteNotice;j.setAttribute("aria-busy",String($.paletteBusy)),j.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${T(g("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${T(g("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${Y.length}</strong><span>${T(g("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${Y.map((Ie,De)=>`<div class="admin-color-palette-chip" style="--palette-color:${Ie};--palette-ink:${v(Ie)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Ie}"
                aria-label="${T(g("viewerPalettePreviewColor",{color:Ie}))}" aria-pressed="${Ie===he}" ${oe}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(De+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Ie}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Ie}" ${Y.length<=1?"disabled":oe}
                aria-label="${T(g("viewerPaletteRemove",{color:Ie}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${T(g("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${T(g("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test($.paletteDraft)?ye:"#38bdf8"}" data-palette-picker ${oe} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${ye}"
                ${$.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${oe} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${Y.length>=64?"disabled":oe}>
                <span aria-hidden="true">\uFF0B</span> ${T(g("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${T(g(Y.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${be?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${be?T(be.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${T(g("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${T(g("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${he}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${T(g("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${T(g("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${T(g("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Q?"checked":""} ${oe} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${T(g("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,U(he,!1)}async function W(j,Y){if($.paletteBusy)return;let Q=document.querySelector("[data-admin-color-palette]");$.paletteBusy=!0,Q.setAttribute("aria-busy","true"),Q.querySelector("[data-palette-sync-status]").textContent=g("viewerPaletteSaving"),Q.querySelectorAll("input, button").forEach(ye=>{ye.disabled=!0});let oe=await xe("Color",j);$.paletteBusy=!1,$.paletteNotice={type:oe?"success":"error",message:g(oe?"viewerPaletteSaved":"updateFailed")},oe&&Y&&($.palettePreview=Y),O(),(Y&&oe?Q.querySelector(`[data-palette-preview="${Y}"]`):Q.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function ee(j,Y){let Q=$.options&&$.options[j];return Q&&Q[3]!=null?Q[3]:Y}function ne(){let j=document.querySelector("[data-preview-stage]"),Y=document.querySelector("[data-preview-pill='1']"),Q=document.querySelector("[data-preview-pill='2']"),oe=document.querySelector("[data-preview-foot-l]"),he=document.querySelector("[data-preview-foot-r]");if(!j||!Y||!Q||!$.options)return;let ye=Number(ee("FontSize",32)),be=Number(ee("Opacity",92)),Ie=Number(ee("Speed",1)),De="#"+String(t("Color")||ee("Color","7DD3FC")).replace(/^#/,""),Ae=String(t("FontFamily")||ee("FontFamily","NotoSansTC")),_e=String(ee("Layout","scroll")),Pe=Math.min(ye,36),Oe=Math.max(0,Math.min(100,be))/100,je=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=je.textStroke?Math.max(0,Math.min(6,Number(je.strokeWidth)||0)):0,Xe=/^#[0-9a-fA-F]{3,8}$/.test(String(je.strokeColor||""))?je.strokeColor:"#000000",tt=je.textShadow?Math.max(0,Math.min(40,Number(je.shadowBlur)||0)):0;Y.style.fontSize=Pe+"px",Y.style.color=De,Y.style.opacity=Oe.toFixed(2),Y.style.fontFamily=Ae+", system-ui, sans-serif",Y.style.webkitTextStroke=Ge?`${Ge}px ${Xe}`:"",Y.style.paintOrder=Ge?"stroke fill":"",Y.style.textShadow=tt?`0 0 ${tt}px ${De}`:"none",Q.style.fontSize=(Pe*.78).toFixed(0)+"px",Q.style.opacity=(Oe*.9).toFixed(2),Q.style.fontFamily=Ae+", system-ui, sans-serif",j.dataset.layout=_e,oe&&(oe.textContent=`${e(_e)} \xB7 ${ye}px \xB7 ${(+Ie).toFixed(1)}\xD7`),he&&(he.textContent=g("displayOpacitySuffix",{n:Math.round(be)}))}let se=["Color","ViewerColorPicker","FontFamily"];function me(j){se.includes(j)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function ve(j,Y){try{let Q=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:j,enabled:!!Y})});if(!Q.ok)throw new Error("toggle "+Q.status);Array.isArray($.options[j])||($.options[j]=[!1,"","",""]),$.options[j][0]=!!Y,Y||delete $.allowlistEdit[j],z(),me(j),j==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${j}"]`)?.focus({preventScroll:!0});let oe=n.find(ye=>ye.key===j),he=j==="ViewerColorPicker"?g("viewerPaletteAllowPicker"):oe?g(oe.labelKey):j;window.showToast&&window.showToast(`${he} ${g("settingsUpdated")}`,!0)}catch(Q){console.warn("[admin-display] toggle failed:",Q),window.showToast&&window.showToast(g("updateFailed"),!1),await X(),z()}}async function Le(j,Y,Q){try{let oe=Q;if(j==="Color"){let ye=String(oe).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(ye)){window.showToast&&window.showToast(g("colorFormatError"),!1);return}oe=ye.toUpperCase()}else if(j==="Opacity"||j==="FontSize"||j==="Speed"){oe=j==="Speed"?parseFloat(oe):parseInt(oe,10);let ye=L[j];if(Number.isNaN(oe)||ye&&(oe<ye.min||oe>ye.max)){window.showToast&&window.showToast(`${j} ${ye.min}\u2013${ye.max}`,!1);return}}let he=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:j,value:oe,index:Y})});if(!he.ok)throw new Error("update "+he.status);Array.isArray($.options[j])||($.options[j]=[!1,"","",""]),$.options[j][Y]=oe,Ne(j),ne(),me(j)}catch(oe){console.warn("[admin-display] update failed:",oe),window.showToast&&window.showToast(g("updateFailed"),!1)}}async function xe(j,Y){try{let Q=await window.csrfFetch(`/admin/options/${encodeURIComponent(j)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:Y})});if(!Q.ok)throw new Error("allowlist "+Q.status);let oe=await Q.json().catch(()=>({}));oe&&Array.isArray(oe.option)?$.options[j]=oe.option:Array.isArray($.options[j])&&($.options[j][1]=Y.slice()),Ne(j),ne(),me(j);let he=w(j).length||0,ye=j==="Color"?g("settingsUpdated"):Y.length>0?g("displayAllowlistToastPartial",{key:j,n:Y.length,total:he}):g("displayAllowlistToastAll",{key:j});return j!=="Color"&&window.showToast&&window.showToast(ye,!0),!0}catch(Q){return console.warn("[admin-display] allowlist failed:",Q),j!=="Color"&&window.showToast&&window.showToast(g("updateFailed"),!1),!1}}function Ne(j){let Y=document.querySelector(`#${m} [data-row-key="${j}"]`);if(!Y||!$.options)return;let Q=n.find(be=>be.key===j);if(!Q)return;let oe=$.options[j]||[!1,"","",""],he=oe[3],ye=Y.querySelector("[data-row-badges]");if(ye&&(ye.innerHTML=l(Q)),b(j)||Q.kind==="theme"){let be=Y.querySelector("[data-picker-host]");be&&(be.innerHTML=q(Q,oe));return}if(j==="FontSize"){Y.querySelectorAll(`[data-chip-key="${j}"]`).forEach(Ie=>{let De=String(Ie.getAttribute("data-chip-value"))===String(he??"");Ie.classList.toggle("is-active",De),Ie.setAttribute("aria-pressed",De?"true":"false")});let be=Y.querySelector("[data-band-host]");be&&!be.contains(document.activeElement)&&(be.innerHTML=K(Q,oe))}if(Q.kind==="slider"){let be=L[j],Ie=Number(he??be.min),De=(Ie-be.min)/Math.max(1e-6,be.max-be.min)*100,Ae=Y.querySelector(".admin-dsp2-slider-fill"),_e=Y.querySelector(".admin-dsp2-slider-thumb");Ae&&(Ae.style.width=De.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${De.toFixed(2)}% - 8px)`);let Pe=Y.querySelector(".admin-dsp2-range");Pe&&document.activeElement!==Pe&&(Pe.value=String(Ie));let Oe=Y.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(Ie));let je=Y.querySelector("[data-band-host]");je&&!je.contains(document.activeElement)&&(je.innerHTML=K(Q,oe))}}async function X(){try{let j=await fetch("/get_settings",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);$.options=await j.json()}catch(j){console.warn("[admin-display] /get_settings failed:",j),$.options=$.options||{}}}async function ie(){try{let j=await fetch("/fonts",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);let Y=await j.json();$.fonts=Array.isArray(Y)?Y:Y.fonts||[],window.AdminThemes?.setFontOptions?.($.fonts)}catch{$.fonts=["NotoSansTC","Inter"]}}let ce=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],de=["Color","FontFamily","Layout"];function ge(){let j=window.DANMU_CONFIG?.settingDefaults||{},Y=window.DANMU_CONFIG?.settingRanges||{},Q=[];for(let oe of ce){let he=j[oe];if(!Array.isArray(he)||he.length<4)return null;if(Q.push({url:"/admin/Set",body:{key:oe,enabled:!!he[0]}}),de.includes(oe)){if(he[3]!==""&&he[3]!=null){let ye=oe==="Color"?String(he[3]).replace(/^#/,"").toUpperCase():he[3];Q.push({url:"/admin/update",body:{type:oe,value:ye,index:3}})}}else{let ye=Y[oe];if(!ye)return null;let be=Ie=>Math.min(ye.max,Math.max(ye.min,Number(Ie)));Q.push({url:"/admin/update",body:{type:oe,value:ye.min,index:1}}),Q.push({url:"/admin/update",body:{type:oe,value:ye.max,index:2}}),Q.push({url:"/admin/update",body:{type:oe,value:be(he[3]),index:3}})}}return Q}async function pe(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:g("displayRevertConfirmTitle"),subtitle:g("cfmSubRevertDefaults"),severity:"danger",body:g("displayRevertConfirm"),confirmLabel:g("displayDeployRevert")}))return;let Y=!1;try{let Q=ge();if(!Q)throw new Error("server defaults unavailable");for(let oe of Q){let he=await window.csrfFetch(oe.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(oe.body)});if(!he||!he.ok)throw new Error(`${oe.url} ${he?he.status:"?"}`)}}catch(Q){Y=!0,console.warn("[admin-display] revert failed:",Q)}await X(),z(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(g(Y?"updateFailed":"displayRevertDone"),!Y)}function we(j){j.addEventListener("click",Y=>{let Q=Y.target.closest("[data-palette-preview]");if(Q){U(Q.dataset.palettePreview);return}let oe=Y.target.closest("[data-palette-remove]");if(oe){let Ae=M();if(Ae.length>1){let _e=Ae.filter(Pe=>Pe!==oe.dataset.paletteRemove);W(_e,_e.includes($.palettePreview)?$.palettePreview:_e[0])}return}if(Y.target.closest("[data-palette-add]")){let Ae=j.querySelector("[data-palette-hex]"),_e=String(Ae.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(_e)){$.paletteInvalid=!0,Ae.setAttribute("aria-invalid","true"),k(g("colorFormatError"));return}let Pe=M();if(Pe.includes("#"+_e)){k(g("viewerPaletteDuplicate"));return}Pe.length<64&&W([...Pe,"#"+_e],"#"+_e);return}let he=Y.target.closest("[data-toggle-key]");if(he){let Ae=he.getAttribute("data-toggle-key"),_e=!!($.options[Ae]||[])[0];ve(Ae,!_e);return}let ye=Y.target.closest("[data-theme-opt]");if(ye){let Ae=ye.closest("[data-theme-seg]");Ae&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(Ae.getAttribute("data-theme-seg"),ye.getAttribute("data-theme-opt"));return}let be=Y.target.closest("[data-allow-action]");if(be){let Ae=be.getAttribute("data-allow-action"),_e=be.getAttribute("data-allow-key");if(!_e)return;if(Ae==="edit"){let Pe=d(_e).map(Oe=>f(_e,Oe));$.allowlistEdit[_e]=new Set(Pe.length?Pe:w(_e)),Ne(_e);return}if(Ae==="cancel"){delete $.allowlistEdit[_e],Ne(_e);return}if(Ae==="clear"){delete $.allowlistEdit[_e],xe(_e,[]);return}if(Ae==="apply"){let Pe=$.allowlistEdit[_e]||new Set,Oe=w(_e),je=Array.from(Pe),Ge=Oe.length>0&&je.length===Oe.length&&Oe.every(Xe=>Pe.has(Xe));delete $.allowlistEdit[_e],xe(_e,Ge?[]:je);return}}let Ie=Y.target.closest("[data-allow-key][data-allow-value]");if(Ie){let Ae=Ie.getAttribute("data-allow-key"),_e=$.allowlistEdit[Ae];if(_e){let Pe=f(Ae,Ie.getAttribute("data-allow-value"));_e.has(Pe)?_e.delete(Pe):_e.add(Pe),Ne(Ae)}return}let De=Y.target.closest("[data-chip-key]");if(De){let Ae=De.getAttribute("data-chip-key"),_e=De.getAttribute("data-chip-value");j.querySelectorAll(`[data-chip-key="${Ae}"]`).forEach(Pe=>Pe.classList.remove("is-active")),De.classList.add("is-active"),Le(Ae,3,_e);return}if(Y.target.closest("#dsp2-revert")){pe();return}}),j.addEventListener("keydown",Y=>{Y.key==="Enter"&&Y.target.matches("[data-palette-hex]")&&!Y.isComposing&&(Y.preventDefault(),j.querySelector("[data-palette-add]")?.click())}),j.addEventListener("change",Y=>{let Q=Y.target;if(!Q)return;if(Q.matches("[data-viewer-color-picker]")){Q.disabled=!0,ve("ViewerColorPicker",Q.checked);return}if(Q.closest("[data-vi-toggle]")){Te({enabled:Q.checked});return}if(Q.closest("[data-vi-ext]")){let Ie=Array.from(j.querySelectorAll("[data-vi-ext]")).filter(De=>De.checked).map(De=>De.getAttribute("data-vi-ext"));Te({extensions:Ie});return}if(Q.id==="viewer-images-hosts"){Te({hosts:Q.value.split(/[\s,]+/).filter(Boolean)});return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){Le(Q.getAttribute("data-range-key"),3,Q.value);return}let oe=Q.getAttribute("data-num-key");if(!oe)return;let he=Q.getAttribute("data-num-index");if(he==="step"){A(oe,Q.value);let Ie=Q.closest("[data-row-key]"),De=n.find(_e=>_e.key===oe),Ae=Ie&&Ie.querySelector("[data-band-host]");Ae&&De&&(Ae.innerHTML=K(De,$.options[oe]||[])),Ne(oe);return}let ye=parseInt(he,10);if(Number.isNaN(ye))return;let be=Q.value;oe==="Color"&&(be=String(be).replace(/^#/,"").toUpperCase()),Le(oe,ye,be)}),j.addEventListener("input",Y=>{let Q=Y.target;if(Q){if(Q.matches("[data-palette-picker]")){$.paletteDraft=Q.value.toUpperCase(),$.paletteInvalid=!1;let oe=j.querySelector("[data-palette-hex]");oe.value=$.paletteDraft,oe.removeAttribute("aria-invalid"),k("","success"),U($.paletteDraft);return}if(Q.matches("[data-palette-hex]")){$.paletteDraft=Q.value,$.paletteInvalid=!1;let oe=Q.value.replace(/^#/,"");Q.removeAttribute("aria-invalid"),k("","success"),/^[0-9a-fA-F]{6}$/.test(oe)&&(j.querySelector("[data-palette-picker]").value="#"+oe,U("#"+oe));return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){let oe=Q.getAttribute("data-range-key"),he=L[oe],ye=Number(Q.value),be=(ye-he.min)/Math.max(1e-6,he.max-he.min)*100,Ie=Q.closest("[data-row-key]");if(Ie){let De=Ie.querySelector(".admin-dsp2-slider-fill"),Ae=Ie.querySelector(".admin-dsp2-slider-thumb");De&&(De.style.width=be.toFixed(2)+"%"),Ae&&(Ae.style.left=`calc(${be.toFixed(2)}% - 8px)`);let _e=Ie.querySelector(".admin-dsp2-num");_e&&(_e.value=String(ye))}Array.isArray($.options[oe])&&($.options[oe][3]=ye),ne();return}if(Q.classList&&Q.classList.contains("admin-dsp2-num")){let oe=Q.getAttribute("data-num-key"),he=parseInt(Q.getAttribute("data-num-index"),10);if(Number.isNaN(he)||!Array.isArray($.options[oe]))return;$.options[oe][he]=Q.type==="number"?Number(Q.value):Q.value,ne()}}})}function Ce(j){j.addEventListener("click",Y=>{let Q=Y.target.closest("[data-dl-step]");if(Q){let he=Q.closest("[data-dl-stepper]");if(!he)return;let ye=he.getAttribute("data-dl-stepper"),be=Number(He[ye]??0);Fe(ye,be+Number(Q.getAttribute("data-dl-step")));return}let oe=Y.target.closest("[data-dl-opt]");if(oe){let he=oe.closest("[data-dl-seg]");if(!he)return;let ye=he.getAttribute("data-dl-seg"),be=oe.getAttribute("data-dl-opt");Fe(ye,["safe_area","poll_vote_opacity"].indexOf(ye)!==-1?Number(be):be)}}),j.addEventListener("change",Y=>{let Q=Y.target.closest("[data-dl-toggle]");if(Q){Fe(Q.getAttribute("data-dl-toggle"),Q.checked);return}let oe=Y.target.closest("[data-dl-range]");oe&&Fe(oe.getAttribute("data-dl-range"),Number(oe.value))}),j.addEventListener("input",Y=>{let Q=Y.target.closest("[data-dl-range]");if(!Q)return;let oe=Q.getAttribute("data-dl-range"),he=j.querySelector(`[data-dl-value="${oe}"]`);he&&(he.textContent=Q.value+"%")})}let Be=null,Z=null,te={},ue=0,le="",Ee=j=>(j&&j.hosts||[]).join(`
`);function $e(){return Object.assign({},Be||{},Z||{},te)}function D(){let j=document.getElementById(m);if(!j||!Be)return;let Y=$e(),Q=j.querySelector("[data-vi-toggle]");Q&&(Q.checked=!!Y.enabled),G(j,!!Y.enabled);let oe=j.querySelector("#viewer-images-hosts"),he=Z&&"hosts"in Z||"hosts"in te;oe&&!he&&document.activeElement!==oe&&oe.value===le&&(oe.value=Ee(Be),le=oe.value);let ye=Y.extensions||[];j.querySelectorAll("[data-vi-ext]").forEach(be=>{be.checked=ye.indexOf(be.getAttribute("data-vi-ext"))!==-1})}function G(j,Y){j.querySelectorAll("[data-vi-row]").forEach(Q=>{Q.style.display=Y?"":"none"})}async function V(j){try{let Y=await j(),Q=null;try{Q=await Y.json()}catch{Q=null}return{ok:!!(Y.ok&&Q),body:Q}}catch(Y){return console.warn("[admin-display] viewer-images request failed:",Y),{ok:!1,body:null}}}async function ae(){let j=ue,Y=await V(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Q=!Z&&!Object.keys(te).length;Y.ok&&Q&&j===ue&&(Be=Y.body,D())}function fe(j){let Y=j&&j.code;return Y==="invalid_host"?g("viErrInvalidHost",{host:String(j.detail||"")}):Y==="too_many_hosts"?g("viErrTooManyHosts",{max:j.max}):g("updateFailed")}function Te(j){ue+=1;let Y=document.getElementById("viewer-images-hosts");if("hosts"in j&&Y&&(le=Y.value),"enabled"in j){let Q=document.getElementById(m);Q&&G(Q,!!j.enabled)}Object.assign(te,j),Z||Me()}async function Me(){if(Z||!Object.keys(te).length)return;let j=te;te={},Z=j;let Y=await V(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)}));if(Z=null,Y.ok){Be=Y.body,D(),Me();return}let Q=te;te={},window.showToast&&window.showToast(fe(Y.body),!1),("hosts"in j||"hosts"in Q)&&(le=null),D(),ae()}let He={};function Re(){let j=document.getElementById(p);j&&Object.entries(He).forEach(([Y,Q])=>{let oe=j.querySelector(`[data-dl-value="${Y}"]`);oe&&(oe.textContent=Y==="max_tracks"?Number(Q)===0?g("dlMaxTracksAuto"):String(Q):String(Q)+"%");let he=j.querySelector(`[data-dl-range="${Y}"]`);he&&document.activeElement!==he&&(he.value=String(Q));let ye=j.querySelector(`[data-dl-toggle="${Y}"]`);ye&&(ye.checked=!!Q);let be=j.querySelector(`[data-dl-seg="${Y}"]`);be&&be.querySelectorAll("[data-dl-opt]").forEach(Ie=>{let De=Ie.getAttribute("data-dl-opt")===String(Q);Ie.classList.toggle("is-active",De),Ie.setAttribute("aria-pressed",De?"true":"false")})})}async function qe(){try{let j=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!j.ok)throw new Error("HTTP "+j.status);He=await j.json(),Re()}catch(j){let Y=document.getElementById(p);Y&&delete Y.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",j)}}async function Fe(j,Y){let Q=He[j];He[j]=Y,Re();try{let oe=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[j]:Y})});if(!oe.ok)throw new Error("display-layer "+oe.status);He=await oe.json(),Re()}catch(oe){He[j]=Q,Re(),console.warn("[admin-display] display-layer update failed:",oe),window.showToast&&window.showToast(g("updateFailed"),!1)}}let Ue=!1;async function Ke(){let j=document.getElementById("sec-viewer-config-limits");if(!j||Ue)return;Ue=!0;let Y=(Q,oe)=>{let he=j.querySelector(Q);he&&(he.textContent=oe==null?"\u2014":String(oe))};try{let Q=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Q.ok)return;let oe=await Q.json(),he=oe.rate_limits&&oe.rate_limits.fire||{},ye=oe.rate_limits&&oe.rate_limits.totals||{},be=Math.max(1,(oe.server_time||0)-(oe.server_started_at||0)),Ie=(he.hits||0)/be;Y("[data-vc-avg-rate]",Ie.toFixed(2)+"/s"),Y("[data-vc-throttled]",he.violations||0),Y("[data-vc-blocked]",ye.locked_sources||0)}catch{}finally{Ue=!1}}function Je(){F.forEach(j=>{let Y=document.getElementById(j);Y&&Y.setAttribute("data-admin-ui-replaced","1")})}function ze(){let j=null;S.forEach(Y=>{let Q=document.getElementById(Y);Q&&(j&&j.parentElement===Q.parentElement&&j.nextElementSibling!==Q&&j.after(Q),j=Q)})}let Ve=null;function We(){let j=window.ServerI18n&&window.ServerI18n.currentLang;if(!j||j===Ve)return;let Y=Ve===null;if(Ve=j,Y)return;let Q=document.createElement("div"),oe=document.getElementById(m);oe&&(Q.innerHTML=a(),oe.replaceChildren(...Q.firstElementChild.childNodes),z(),le="",D());let he=document.getElementById(p);if(he){let ye=he.open;Q.innerHTML=i(),he.replaceChildren(...Q.firstElementChild.childNodes),he.open=ye,Re()}}function Qe(){if(document.getElementById(o))return;let j=document.getElementById("settings-grid");if(!j)return;function Y(oe,he,ye,be,Ie,De){let Ae=De?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+oe+'</div></div><div class="admin-vc-limit-row__value" style="color:'+Ae+'">'+ye+'<span class="admin-vc-limit-row__unit">'+(be||"")+"</span></div>"+(Ie?'<div class="admin-vc-limit-row__hint">'+Ie+"</div>":"")+"</div>"}let Q=document.createElement("details");Q.id=o,Q.className="admin-dsp2-fold lg:col-span-2",Q.innerHTML='<summary class="admin-ui-page-title">'+T(g("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+Y(T(g("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",T(g("displayMsgLenUnit")),T(g("displayMsgLenHint")))+Y(T(g("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",T(g("displayNickLenUnit")),T(g("displayNickLenHint")))+Y(T(g("displayDedupLabel")),"",T(g("displayDedupValue")),"",T(g("displayDedupHint")))+Y(T(g("displayProfanityLabel")),"",T(g("displayProfanityDefaultValue")),"",T(g("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+T(g("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(g("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(g("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(g("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+T(g("displayAuditLogLink"))+"</a></div></div>",j.appendChild(Q),ze()}let Ye=!1;function Ze(j){let Y=document.getElementById("settings-grid");if(!Y)return;let Q=j==="viewer"&&!Ye;if(Ye=j==="viewer",!(!Ye&&j!=="overlay")){if(We(),document.getElementById(p)||(Y.insertAdjacentHTML("beforeend",i()),Ce(document.getElementById(p))),j==="overlay"){let oe=document.getElementById(p);oe.dataset.loaded||(oe.dataset.loaded="1",qe());return}!Q&&document.getElementById(m)||(document.getElementById(m)||(Y.insertAdjacentHTML("beforeend",a()),we(document.getElementById(m)),Qe(),Je(),ae()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),ze(),Ke(),Promise.all([X(),ie()]).then(z))}}function et(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:Y})=>Ze(Y.route)),document.addEventListener("admin-undo-applied",({detail:Y})=>{let Q=Y&&Y.area;Q==="style"?Promise.all([X(),ie()]).then(z):Q==="viewer-images"?ae():Q==="display-layer"&&qe()}),document.addEventListener("admin-themes-changed",()=>{Ne("stroke"),Ne("shadow"),Ne("Color"),Ne("FontFamily"),ne()});let j=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&Ze(j?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",et):et()})()});var At=Se(()=>{(function(){"use strict";let m=window.AdminUtils.escapeHtml;function p(){return`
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
                                         aria-label="${m(ServerI18n.t("adminSearchHint"))}"
                                         title="${m(ServerI18n.t("adminSearchHint"))} \u2318K">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/></svg>
                                    </button>
                                    <!-- \u8A2D\u8A08\u7A3F 15 \xB7 HD1\uFF1A\u8AAA\u660E\u62BD\u5C5C\u7531\u300C?\u300D\u6309\u9215\u958B\u3002
                                         \u5728\u9019\u4E4B\u524D\u62BD\u5C5C\u53EA\u6709\u9375\u76E4\uFF08F1\uFF09\u80FD\u958B\uFF0C\u7B49\u65BC\u5C0D\u6ED1\u9F20\u4F7F\u7528\u8005
                                         \u4E0D\u5B58\u5728\u3002\u9375\u76E4\u7684 ? \u5DF2\u6539\u6210\u53EB\u300C\u5FEB\u901F\u9375\u4E00\u89BD\u300D\uFF08KS1\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${m(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${m(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4M12 17h.01"/></svg>
                                    </button>
                                    <!-- \u8AA0\u5BE6\u7684\u72C0\u614B\u71C8\uFF0B\u6377\u5F91\uFF1A\u5B83\u662F\u5C0E\u822A\uFF08\u524D\u5F80\u986F\u793A\u5C64\u9801\uFF09\uFF0C
                                         \u4E0D\u662F\u958B\u95DC\u3002 -->
                                    <button class="admin-dash-broadcast" type="button" aria-live="polite"
                                        title="${m(ServerI18n.t("adminRouteTitle_overlay"))}" data-i18n-title="adminRouteTitle_overlay" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        <span data-i18n="adminRouteTitle_overlay">${m(ServerI18n.t("adminRouteTitle_overlay"))}</span> \xB7 <span data-overlay-pill-state>\u2014</span>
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
                                                data-i18n="loading">${m(ServerI18n.t("loading"))}</button>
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
                `}window.AdminShell={html:p}})()});var Ct=Se(()=>{document.addEventListener("DOMContentLoaded",()=>{function m(){let b=document.querySelector('meta[name="csrf-token"]');return b&&b.content||""}let o=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function S(b,d={}){let w={credentials:"same-origin",...d},f=new Headers(d.headers||{});return f.set("X-CSRF-Token",m()),w.headers=f,fetch(b,w)}window.csrfFetch=S;let F=5e3,T={at:0,data:null,promise:null};function C(){return T.data&&Date.now()-T.at<F}function L(){return C()?Promise.resolve(T.data):(T.promise||(T.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(b=>b.ok?b.json():null).then(b=>(b&&(T.data=b,T.at=Date.now()),T.promise=null,b)).catch(()=>(T.promise=null,null))),T.promise)}function H(b){if(!C())return null;let d=T.data[b];return d&&typeof d=="object"&&"_error"in d?null:d}window.__danmuAdminBootstrap={prime:L,get:H},L();let E={};var I=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:L,bootstrapSection:H};async function y(){try{let b=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!b.ok)throw new Error("get_settings "+b.status);E=await b.json()}catch(b){console.error("Get settings failed:",b),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let g=document.getElementById("app-container"),R=(b,d=500)=>"requestIdleCallback"in window?window.requestIdleCallback(b,{timeout:d}):setTimeout(b,d);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=g,window.__adminCtx.getSettings=()=>E;function _(){g&&(g.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${I(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function A(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():_()}function $(){g.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),E),N(),R(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function N(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let b=document.querySelector("[data-open-help]");b&&b.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let d=document.querySelector("[data-open-palette]");if(d){let f=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};d.addEventListener("click",f),d.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),f())})}let w=document.getElementById("logoutButton");w&&w.addEventListener("click",async()=>{try{let f=await S("/logout",{method:"POST"});f.redirected&&(window.location.href=f.url),showToast(ServerI18n.t("logoutSuccess"))}catch(f){console.error("Logout Failed:",f),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function x(){if(o.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),$()}else A();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}x()},{once:!0})});var Bt=Se(()=>{(function(){"use strict";let S=n=>n.ok?n.json():Promise.reject(new Error("HTTP "+n.status)),F=n=>fetch(n,{credentials:"same-origin"}).then(S),T=[{id:"style",labelKey:"undoAreaStyle",match:(n,e)=>n==="POST"&&(e==="/admin/Set"||e==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(e)),snapshot:()=>F("/get_settings"),changedKeys:(n,e)=>Object.keys(n).filter(u=>JSON.stringify(n[u])!==JSON.stringify(e[u])),restore:(n,e,u)=>{let r={};return(u||Object.keys(n)).forEach(c=>{c in n&&(r[c]=n[c])}),e("/admin/settings/restore","POST",r)},remount:!0},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(n,e)=>n==="PATCH"&&e==="/admin/viewer-images",snapshot:()=>F("/admin/viewer-images").then(n=>({enabled:n.enabled,hosts:n.hosts,extensions:n.extensions})),restore:(n,e)=>e("/admin/viewer-images","PATCH",n)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(n,e)=>n==="PATCH"&&e==="/admin/display-layer",snapshot:()=>F("/admin/display-layer"),restore:(n,e)=>e("/admin/display-layer","PATCH",n)},{id:"theme",labelKey:"undoAreaTheme",match:(n,e)=>n==="POST"&&e==="/admin/themes/active",snapshot:()=>F("/admin/themes").then(n=>({name:n.active})),restore:(n,e)=>e("/admin/themes/active","POST",n),after:()=>window.AdminThemes?.refresh?.()},{id:"plugin-settings",labelKey:"undoAreaPluginSettings",match:(n,e)=>n==="POST"&&/^\/admin\/plugins\/[^/]+\/settings$/.test(e),snapshot:n=>F(n).then(e=>({url:n,values:e.values})),scope:n=>n.url,changedKeys:(n,e)=>Object.keys(n.values||{}).filter(u=>JSON.stringify(n.values[u])!==JSON.stringify((e.values||{})[u])),restore:(n,e)=>e(n.url,"POST",{values:n.values})}],C=[],L=!1,H=Promise.resolve(),E=null,I=null,y=0;function g(n){try{return new URL(n,window.location.origin).pathname}catch{return""}}function R(n,e){let u=String(n||"GET").toUpperCase(),r=g(e);return T.find(c=>c.match(u,r))||null}function _(n,e,u,r){return!!n&&n.domain.id===e&&(n.scope||"")===(r||"")&&u-n.at<2e3}function A(n,e,u){let r=Date.now(),c=C[C.length-1],t=n.scope?n.scope(e):"";_(c,n.id,r,t)?(c.at=r,c.keys&&u?u.forEach(s=>{c.keys.includes(s)||c.keys.push(s)}):c.keys=null):(C.push({domain:n,snapshot:e,keys:u,scope:t,at:r}),C.length>20&&C.shift()),b(ServerI18n.t("undoChanged",{area:ServerI18n.t(n.labelKey)}))}function $(n,e,u){return E(n,{method:e,headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}).then(r=>{if(!r.ok){let c=new Error("HTTP "+r.status);throw c.status=r.status,c}return r})}function N(n){if(document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:n.id}})),n.remount){let e=document.querySelector(".admin-dash-grid"),u=e?.dataset.activeRoute;u&&document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:u,leaf:e.dataset.activeLeaf||null}}))}n.after?.()}async function x(){if(L)return!1;let n=C.pop();if(!n)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let e=ServerI18n.t(n.domain.labelKey);L=!0;let u=H.then(()=>n.domain.restore(n.snapshot,$,n.keys));H=u.catch(()=>{});try{return await u,N(n.domain),d(),window.showToast?.(ServerI18n.t("undoDone",{area:e}),!0),!0}catch(r){return r&&r.status>=400&&r.status<500||C.push(n),window.showToast?.(ServerI18n.t("undoFailed",{area:e}),!1),!1}finally{L=!1}}function b(n){if(!I){I=document.createElement("div"),I.className="admin-undo-bar",I.setAttribute("role","status"),I.setAttribute("aria-live","polite"),I.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',I.querySelector("button").addEventListener("click",()=>x());let u=()=>clearTimeout(y),r=()=>{clearTimeout(y),y=setTimeout(d,6e3)};I.addEventListener("mouseenter",u),I.addEventListener("focusin",u),I.addEventListener("mouseleave",r),I.addEventListener("focusout",r),document.body.appendChild(I)}I.querySelector(".admin-undo-bar-text").textContent=n;let e=I.querySelector("button");e.textContent=ServerI18n.t("undoAction"),e.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),I.hidden=!1,clearTimeout(y),y=setTimeout(d,6e3)}function d(){clearTimeout(y),I&&(I.hidden=!0)}function w(n){if(!n)return!1;if(n.isContentEditable)return!0;let e=n.tagName;return e==="TEXTAREA"||e==="SELECT"?!0:e!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(n.type)}function f(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(n=>n.getClientRects().length>0)}function a(n){n.key!=="z"&&n.key!=="Z"||!(n.metaKey||n.ctrlKey)||n.shiftKey||n.altKey||w(n.target)||f()||(n.preventDefault(),x())}function i(){E||typeof window.csrfFetch!="function"||(E=window.csrfFetch,window.csrfFetch=function(n,e){let u=R(e&&e.method,n);if(!u)return E.apply(this,arguments);let r=this,c=arguments,t=H.then(async()=>{let s=null;try{s=await u.snapshot(n)}catch{}let l=await E.apply(r,c);if(l&&l.ok&&s){let h=null;if(u.changedKeys)try{h=u.changedKeys(s,await u.snapshot(n))}catch{h=null}(!h||h.length)&&A(u,s,h)}return l});return H=t.catch(()=>{}),t},document.addEventListener("keydown",a))}window.AdminUndo={undo:x,domainFor:R,shouldCoalesce:_,size:()=>C.length},document.readyState==="complete"?i():(document.addEventListener("DOMContentLoaded",i),window.addEventListener("load",i))})()});var Ft=Se(()=>{(function(){"use strict";var m=null,p=null;function o(I){return window.csrfFetch("/admin/poll/"+I,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:p})})}async function S(){var I=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),g=Array.from(y).map(function(A){return A.value.trim()}).filter(Boolean);if(!I){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(g.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var R=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:I,options:g})}),_=await R.json();if(!R.ok){window.showToast(_.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),H(_),C()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function F(){try{var I=await o("end"),y=await I.json();if(!I.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),H(y),m&&(clearInterval(m),m=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function T(){try{var I=await o("reset"),y=await I.json();if(!I.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),H(y),m&&(clearInterval(m),m=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function C(){m&&(clearInterval(m),m=null);var I=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var g=await y.json(),R=document.getElementById("sec-polls");g.active&&R&&R.dispatchEvent(new CustomEvent("admin-poll-active",{detail:g})),R?.dataset.pollView==="builder"&&H(g),(g.state!=="active"||R?.dataset.pollView==="live")&&m&&(clearInterval(m),m=null)}}catch{}};I(),m=setInterval(I,2e3)}function L(){var I=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return I.dataset.emptyKind="poll",I}function H(I){p=I?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!I||I.state==="idle"){y.appendChild(L());return}var g=I.total_votes||0,R=Math.max(1,...I.options.map(function(d){return d.count})),_=document.createElement("div");_.className="admin-poll-status-card";var A=document.createElement("div");A.className="admin-poll-status-header";var $=document.createElement("span");$.className="admin-poll-status-dot"+(I.state==="active"?" is-active":" is-ended"),A.appendChild($);var N=document.createElement("span");N.className="admin-poll-status-question",N.textContent=I.question||"",A.appendChild(N);var x=document.createElement("span");x.className="admin-poll-status-state",x.textContent=I.state,A.appendChild(x),_.appendChild(A),I.options.forEach(function(d){var w=document.createElement("div");w.className="admin-poll-status-row";var f=document.createElement("div");f.className="admin-poll-status-label";var a=document.createElement("span"),i=document.createElement("b");i.textContent=d.key+".",a.appendChild(i),a.appendChild(document.createTextNode(" "+d.text));var n=document.createElement("span");n.textContent=d.count+" ("+d.percentage+"%)",f.appendChild(a),f.appendChild(n);var e=document.createElement("div");e.className="admin-poll-status-bar";var u=document.createElement("div");u.className="admin-poll-status-bar-fill",u.style.width=d.count/R*100+"%",e.appendChild(u),w.appendChild(f),w.appendChild(e),_.appendChild(w)});var b=document.createElement("div");b.className="admin-poll-status-footer",b.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",g),_.appendChild(b),y.appendChild(_)}}function E(){var I=document.getElementById("sec-polls");if(I&&I.dataset.pollLegacyBound!=="1"){I.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",S);var g=document.getElementById("pollEndBtn");g&&g.addEventListener("click",F);var R=document.getElementById("pollResetBtn");R&&R.addEventListener("click",T);var _=document.getElementById("pollAddOptionBtn");_&&_.addEventListener("click",function(){var N=document.getElementById("pollOptionsContainer");if(N){var x=N.querySelectorAll(".poll-option-input").length;if(x>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var b=document.createElement("input");b.type="text",b.className="poll-option-input admin-ui-input",b.placeholder=String.fromCharCode(65+x)+". Option "+(x+1),b.maxLength=100,N.appendChild(b)}});var A=document.getElementById("pollRemoveOptionBtn");A&&A.addEventListener("click",function(){var N=document.getElementById("pollOptionsContainer");if(N){var x=N.querySelectorAll(".poll-option-input");if(x.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}x[x.length-1].remove()}});var $=I;$&&($.addEventListener("toggle",function(){$.open&&C()}),C()),window.addEventListener("beforeunload",function(){m&&(clearInterval(m),m=null)})}}document.addEventListener("admin-poll-ready",E),document.addEventListener("admin-panel-rendered",function(){E()}),document.addEventListener("DOMContentLoaded",function(){E()}),window.addEventListener("hashchange",function(){var I=window.location.hash||"";I.indexOf("/polls")!==-1&&E()})})()});var Dt=Se(()=>{(function(){"use strict";let m="admin-replay-bar";function p(){let S=document.getElementById(m);return S||(document.body?(S=document.createElement("div"),S.id=m,S.className="admin-replay-bar",S.hidden=!0,S.setAttribute("role","status"),S.setAttribute("aria-live","polite"),S.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(S,document.body.firstChild),S):null)}function o(S){let F=p();F&&(F.hidden=!S)}window.AdminReplayBar={ensure:p,setActive:o},document.addEventListener("admin-panel-rendered",p)})()});var Nt=Se(()=>{(function(){"use strict";let m=null;function p(g){window.AdminReplayBar&&window.AdminReplayBar.ensure();let R=document.getElementById("replayPauseBtn"),_=document.getElementById("replayResumeBtn"),A=document.getElementById("replayStopBtn"),$=document.getElementById("replayProgress"),N=(d,w)=>{d&&d.classList.toggle("hidden",!w)},x=g==="playing",b=g==="paused";N(R,x),N(_,b),N(A,x||b),N($,x||b),!x&&!b&&$&&($.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(x||b)}function o(){m&&clearInterval(m),m=setInterval(async()=>{try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json(),_=document.getElementById("replayProgress");_&&(_.textContent=ServerI18n.t("replayingProgress").replace("{sent}",R.sent).replace("{total}",R.total)),p(R.state),R.state==="stopped"&&(clearInterval(m),m=null)}catch{}},500)}async function S(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),p("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function F(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),p("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function T(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),p("stopped"),m&&(clearInterval(m),m=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let C=null,L=null,H=0,E=null;function I(){[["replayPauseBtn",S],["replayResumeBtn",F],["replayStopBtn",T]].forEach(function([R,_]){let A=document.getElementById(R);A&&!A.dataset.replayCtrlsBound&&(A.addEventListener("click",_),A.dataset.replayCtrlsBound="1")})}async function y(){try{let g=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!g.ok)return;let R=await g.json();(R.state==="playing"||R.state==="paused")&&(p(R.state),o())}catch{}}window.AdminReplayControls={notifyStarted:function(){p("playing"),o()}},document.addEventListener("admin-panel-rendered",function(){I(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(I,800)})})()});var Mt=Se(()=>{(function(){"use strict";let m="sec-ratelimit",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},o=(y,g)=>ServerI18n.t(y,g),S=(y,g)=>{typeof showToast=="function"&&showToast(y,g)},F={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},T={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},C=[10,30,60,300,3600];function L(y){return y>=3600&&y%3600===0?o("rlHours",{n:y/3600}):y>60&&y%60===0?o("rlMinutes",{n:y/60}):o("rlSeconds",{n:y})}function H(y){let g=F[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${o("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${g.targets.map(R=>`<option value="${R}">${p(o(T[R]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${o(g.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${o("rlPer")}</span>
                  <select data-rl-window>
                    ${C.map(R=>`<option value="${R}">${p(L(R))}</option>`).join("")}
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
      <div id="${m}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${H("viewer")}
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
            <span class="hud-stat-tile-label">${o("ratelimitLoginLabel")} \xB7 ${o("ratelimitLockedHint")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-cyan" data-rl-sum-black>\u2014</span>
            <span class="hud-stat-tile-label">${o("ratelimitBlacklistHint")}</span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="other">
          <summary class="admin-ui-page-title">${o("rlFoldOther")}</summary>
          <div class="admin-ratelimit-row">
            ${H("other")}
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
      </div>`}function I(y){let g={},R={},_=!1,A=0,$=Array.from(y.querySelectorAll("[data-rl-form]")),N=v=>({target:v.querySelector("[data-rl-target]"),limit:v.querySelector("[data-rl-limit]"),window:v.querySelector("[data-rl-window]"),current:v.querySelector("[data-rl-current]"),barWrap:v.querySelector("[data-rl-bar-wrap]"),bar:v.querySelector("[data-rl-bar]"),spark:v.querySelector("[data-rl-spark]")}),x=v=>o(T[v]||v);function b(v){let k=N(v);k.window.disabled=k.limit.value.trim()!==""&&Number(k.limit.value)===0}function d(v){let k=N(v),U=g[k.target.value];if(U){if(k.limit.min=U.min,k.limit.max=U.max,k.limit.value=U.limit,k.window.querySelectorAll("option[data-rl-custom]").forEach(O=>O.remove()),!k.window.querySelector(`option[value="${U.window}"]`)){let O=document.createElement("option");O.value=String(U.window),O.textContent=L(U.window),O.dataset.rlCustom="1",k.window.appendChild(O)}k.window.value=String(U.window),b(v)}}function w(v){let k=N(v),U=R[k.target.value],O=U&&U.hits||0,W=U&&U.violations||0;k.current.textContent=U?o("ratelimitHitsViolations",{hits:O.toLocaleString(),viol:W.toLocaleString()}):"\u2014",k.barWrap.hidden=O+W===0,k.bar.style.width=O+W===0?"0":(W/(O+W)*100).toFixed(1)+"%",f(k.spark,U&&(U.bucket_history||U.history))}function f(v,k){if(!v)return;let U=96,O=24,W=Array.isArray(k)&&k.length?k.slice(-24):new Array(24).fill(0),ee=Math.max(1,...W),ne=U/Math.max(1,W.length-1),se=W.map((ve,Le)=>`${(Le*ne).toFixed(1)},${(O-2-ve/ee*(O-4)).toFixed(1)}`).join(" "),me=v.querySelector("polyline");me&&me.setAttribute("points",se)}async function a(){let v=A;try{let k=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!k.ok)return;let U=await k.json();if(v!==A){await a();return}g=U&&U.scopes||{},$.forEach(d)}catch{}}let i=!1;async function n(){if(i)return;i=!0;let v=null;try{let ee=await fetch("/admin/metrics",{credentials:"same-origin"});ee.ok&&(v=await ee.json())}catch{}finally{i=!1}let k=v&&v.rate_limits;if(R=k||{},$.forEach(w),!v)return;r(),u(v.recent_violations);let U=y.querySelector("[data-rl-sum-viol]"),O=y.querySelector("[data-rl-sum-viol-rate]"),W=y.querySelector("[data-rl-sum-locked]");if(k&&k.totals){let ee=k.totals.hits||0,ne=k.totals.violations||0;U&&(U.textContent=ne.toLocaleString()),O&&(O.textContent=ee+ne>0?o("ratelimitBlockRateValue",{rate:(ne/(ee+ne)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=o("ratelimitLockedSources",{n:(k.totals.locked_sources||0).toLocaleString()}))}else U&&(U.textContent="\u2014"),O&&(O.textContent="\u2014"),W&&(W.textContent="\u2014")}async function e(){try{let v=window.AdminBootstrap;v&&typeof v.primeBootstrap=="function"&&await v.primeBootstrap();let k=v&&v.bootstrapSection?v.bootstrapSection("history_stats"):null,U=v&&v.bootstrapSection?v.bootstrapSection("blacklist"):null,[O,W]=await Promise.all([k?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),U?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),ee=k||(O&&O.ok?await O.json():null);if(ee){let se=y.querySelector("[data-rl-sum-hits]"),me=y.querySelector("[data-rl-sum-hits-delta]");se&&(se.textContent=(ee.stats&&ee.stats.last_24h||0).toLocaleString()),me&&(me.textContent=o("ratelimitSumTotal",{n:(ee.stats&&ee.stats.total||0).toLocaleString()}))}let ne=U||(W&&W.ok?await W.json():null);if(ne){let se=Array.isArray(ne)?ne:ne.entries||ne.keywords||[],me=y.querySelector("[data-rl-sum-black]");me&&(me.textContent=se.length?o("ratelimitCountUnit",{n:se.length}):"0")}}catch{}}function u(v){let k=y.querySelector("[data-rl-vbody]"),U=y.querySelector("[data-rl-vcount]");if(!k)return;let O=Array.isArray(v)?v:[];if(U&&(U.textContent=O.length?String(O.length):""),O.length===0){k.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${o("ratelimitNoViolationsYet")}</div>`;return}let W=ne=>String(ne).padStart(2,"0"),ee=ne=>{let se=new Date(ne*1e3);return`${W(se.getHours())}:${W(se.getMinutes())}:${W(se.getSeconds())}`};k.innerHTML=O.slice(0,30).map(ne=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${ee(ne.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${p(x(ne.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${p(ne.ip||"")}</span>
        </div>
      `).join("")}function r(){let v=y.querySelector("[data-rl-suggestions]");if(v&&(v.innerHTML=Object.keys(T).map(k=>{let U=R[k],O=U&&U.suggestion;if(!O)return"";let W=o("ratelimitSuggestDetail",{p95:Number(O.p95_per_second||0).toFixed(2),limit:U.limit||"\u2014",window:U.window||"\u2014",suggLimit:O.suggested_limit,suggWindow:O.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${k}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${p(x(k))}</span>
              <span class="admin-ratelimit-suggest-detail">${p(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${k}" data-rl-suggest-limit="${Number(O.suggested_limit)}" data-rl-suggest-window="${Number(O.suggested_window)}">${o("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),v.children.length&&!_)){_=!0;let k=v.closest("details");k&&(k.open=!0)}}async function c(v,k,U,O){v.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:k,limit:U,window:O})});if(W.ok){let ne=await W.json();return A+=1,g[k]=Object.assign({},g[k],{limit:ne.limit,window:ne.window,saved:!0}),ne.persisted===!1?S(o("rlNotPersisted"),!1):S(o("ratelimitPaceSavedToast"),!0),!0}let ee=await W.clone().json().catch(()=>({}));S(o("ratelimitApplyFailedToast",{msg:ee&&ee.error||`HTTP ${W.status}`}),!1)}catch{S(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{v.disabled=!1}return!1}let t={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function s(){try{let v=await fetch("/get_settings",{credentials:"same-origin"});if(v.ok){let k=(await v.json()).ViewerFireCooldownSec;t.cooldown&&Array.isArray(k)&&(t.cooldown.value=k[1])}}catch{}try{let v=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(v.ok){let k=await v.json();t.max&&(t.max.value=k.max_onscreen_danmu),t.mode&&(t.mode.value=k.overflow_mode),l()}}catch{}}function l(){!t.max||!t.mode||(t.mode.disabled=Number(t.max.value)===0)}t.max&&t.max.addEventListener("input",l);async function h(v,k,U){v.disabled=!0;try{let O=await window.csrfFetch(k,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(U)});if(O.ok)S(o("ratelimitPaceSavedToast"),!0);else{let W=await O.clone().json().catch(()=>({}));S(o("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${O.status}`}),!1)}}catch{S(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{v.disabled=!1}}y.addEventListener("click",async v=>{let k=v.target.closest("[data-rl-action]");if(!k)return;let U=k.dataset.rlAction;if(U==="save"){let O=k.closest("[data-rl-form]"),W=N(O),ee=W.limit.value.trim(),ne=Number(ee),se=parseInt(W.window.value,10);if(ee===""||!Number.isInteger(ne)||ne<0||!Number.isFinite(se)){S(o("ratelimitInvalidInputToast"),!1);return}let me=g[W.target.value];if(me&&(ne<me.min||ne>me.max)){S(o("rlOutOfRange",{min:me.min,max:me.max}),!1);return}await c(k,W.target.value,ne,se)&&(d(O),n());return}if(U==="apply-suggest"){let O=k.dataset.rlApply,W=parseInt(k.dataset.rlSuggestLimit,10),ee=parseInt(k.dataset.rlSuggestWindow,10);if(!O||!Number.isFinite(W)||!Number.isFinite(ee))return;let ne=g[O];if(ne&&(W<ne.min||W>ne.max)){S(o("rlOutOfRange",{min:ne.min,max:ne.max}),!1);return}await c(k,O,W,ee)&&($.forEach(se=>{N(se).target.value===O&&d(se)}),n());return}if(U==="save-cooldown"){let O=parseFloat(t.cooldown&&t.cooldown.value);if(!Number.isFinite(O)||O<0||O>10){S(o("ratelimitInvalidInputToast"),!1);return}await h(k,"/admin/update",{type:"ViewerFireCooldownSec",value:O,index:1});return}if(U==="save-onscreen"){let O=t.max?t.max.value.trim():"",W=Number(O);if(O===""||!Number.isInteger(W)||W<0||W>200){S(o("ratelimitInvalidInputToast"),!1);return}await h(k,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:t.mode&&t.mode.value==="queue"?"queue":"drop"});return}if(U==="reset"){k.disabled=!0;try{let O=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(O.ok){let W=await O.json();A+=1,g=W&&W.scopes||g,$.forEach(d),n(),W&&W.persisted===!1?S(o("rlNotPersisted"),!1):S(o("ratelimitResetDoneToast"),!0)}else S(o("ratelimitApplyFailedToast",{msg:`HTTP ${O.status}`}),!1)}catch{S(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{k.disabled=!1}}}),y.addEventListener("change",v=>{let k=v.target.closest&&v.target.closest("[data-rl-form]");!k||!v.target.matches("[data-rl-target]")||(d(k),w(k),n())}),y.addEventListener("input",v=>{let k=v.target.closest&&v.target.closest("[data-rl-form]");k&&v.target.matches("[data-rl-limit]")&&b(k)});let q=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,B={allowlist:[],denylist:[]},P={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function K(v){if(P.error){if(!v){P.error.hidden=!0,P.error.textContent="";return}P.error.hidden=!1,P.error.textContent=v}}function J(v){let k=v==="allowlist"?P.allowBody:P.denyBody,U=v==="allowlist"?P.allowCount:P.denyCount;if(!k||!U)return;let O=Array.isArray(B[v])?B[v]:[];if(U.textContent=String(O.length),O.length===0){let W=ServerI18n.t(v==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");k.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}k.innerHTML=O.map(W=>{let ee=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:p(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${p(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${p(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${p(W)}" data-rl-ip-remove-kind="${v}" title="${ee}" aria-label="${ee}">\xD7</button>
        </div>
      `}).join("")}function re(){if(J("allowlist"),J("denylist"),P.summary){let v=(B.allowlist||[]).length,k=(B.denylist||[]).length;P.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:v,deny:k})}}async function z(){try{let v=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!v.ok){P.summary&&(P.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:v.status}));return}let k=await v.json();k&&typeof k=="object"&&(B={allowlist:Array.isArray(k.allowlist)?k.allowlist:[],denylist:Array.isArray(k.denylist)?k.denylist:[]},re())}catch{P.summary&&(P.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function M(v,{toastLabel:k}={}){try{let U=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)});if(U.ok){let ee=await U.json();return B={allowlist:Array.isArray(ee.allowlist)?ee.allowlist:[],denylist:Array.isArray(ee.denylist)?ee.denylist:[]},re(),K(""),k&&typeof showToast=="function"&&showToast(k,!0),!0}let O=await U.json().catch(()=>({})),W=O&&O.error||`HTTP ${U.status}`;return K(W),!1}catch{return K(ServerI18n.t("ratelimitNetworkError")),!1}}P.addBtn&&P.addBtn.addEventListener("click",async()=>{if(!P.input||!P.select)return;let v=(P.input.value||"").trim();if(!v){K(ServerI18n.t("ratelimitIpRequiredError"));return}if(!q.test(v)){K(ServerI18n.t("ratelimitIpFormatError"));return}let k=P.select.value==="denylist"?"denylist":"allowlist",U=Array.from(new Set([...B[k]||[],v]));await M({[k]:U},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(k==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:v})})&&(P.input.value="")}),P.input&&(P.input.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),P.addBtn&&P.addBtn.click())}),P.input.addEventListener("input",()=>{P.error&&!P.error.hidden&&K("")})),y.addEventListener("click",async v=>{let k=v.target.closest("[data-rl-ip-remove]");if(!k)return;let U=k.dataset.rlIpRemove,O=k.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(B[O]||[]).filter(ee=>ee!==U);await M({[O]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(O==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:U})})}),z(),a(),s(),document.addEventListener("admin-undo-applied",({detail:v})=>{v&&v.area==="style"&&document.body.contains(y)&&s()}),n(),e()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(m)&&y.insertAdjacentHTML("beforeend",E())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let g=document.getElementById(m);!g||g.dataset.bound||(g.dataset.bound="1",I(g))})})()});var Pt=Se(()=>{(function(){"use strict";let m="sec-viewer-theme",p="danmu.viewerTheme.v1",o=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function S(){return`
      <!-- 2026-11-14 \u5F48\u5E55\u6A23\u5F0F\u5408\u4E00\uFF1A\u89C0\u773E\u9801\u5916\u89C0\u8B8A\u6210\u5F48\u5E55\u6A23\u5F0F\u9801\u88E1\u9810\u8A2D\u6536\u5408\u7684\u4E00\u584A
           \uFF08\u5C11\u7528\uFF1B#/viewer/page \u6703\u5C55\u958B\u5B83\uFF09\u3002summary \u5C31\u662F\u6A19\u984C\u3002 -->
      <details id="${m}" class="admin-vt-page admin-dsp2-fold lg:col-span-2">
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
      </details>`}let F=/^#[0-9a-f]{6}$/i,T=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function C(I){return String(I??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function L(I){let y={};return!I||typeof I!="object"||(["bg","primary","hero"].forEach(g=>{typeof I[g]=="string"&&F.test(I[g])&&(y[g]=I[g])}),(I.mode==="dark"||I.mode==="light")&&(y.mode=I.mode),typeof I.font=="string"&&/^[\w .-]{1,64}$/.test(I.font)&&(y.font=I.font),(I.logo===null||typeof I.logo=="string"&&T.test(I.logo))&&(y.logo=I.logo)),y}function H(I){let y={...o[0],logo:null};try{let h=localStorage.getItem(p);h&&(y={...y,...L(JSON.parse(h))})}catch{}let g=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,R=!1,_="default";function A(){try{localStorage.setItem(p,JSON.stringify(y))}catch{}}function $(h){let q=/^#?([0-9a-f]{6})$/i.exec(h);if(!q)return[0,0,0];let B=parseInt(q[1],16);return[B>>16&255,B>>8&255,B&255]}function N([h,q,B]){let P=[h,q,B].map(K=>(K/=255,K<=.03928?K/12.92:Math.pow((K+.055)/1.055,2.4)));return .2126*P[0]+.7152*P[1]+.0722*P[2]}function x(h,q){let B=N($(h)),P=N($(q)),[K,J]=B>P?[B,P]:[P,B];return(K+.05)/(J+.05)}function b(h){return h>=7?{label:"AAA",cls:"is-good"}:h>=4.5?{label:"AA",cls:"is-ok"}:h>=3?{label:ServerI18n.t("vtGradeAaLarge"),cls:"is-meh"}:{label:ServerI18n.t("vtGradeFail"),cls:"is-fail"}}function d(){let h=I.querySelector("[data-vt-presets]");h.innerHTML="",o.forEach(q=>{let B=document.createElement("button");B.type="button",B.className="admin-vt-preset"+(_===q.id?" is-active":""),B.innerHTML=`
          <div class="swatch" style="background:${q.bg}">
            <span style="background:${q.primary}"></span>
            <span style="background:${q.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(q.nameKey)}</div>
          <div class="mode">${ServerI18n.t(q.mode==="dark"?"lbDark":"lbLight")}</div>
        `,B.addEventListener("click",()=>{y={...y,...q},_=q.id,A(),l()}),h.appendChild(B)})}function w(){I.querySelectorAll("[data-vt-mode-btn]").forEach(h=>{h.classList.toggle("is-active",y.mode===h.dataset.vtModeBtn)})}function f(){let h=I.querySelector("[data-vt-colors]"),q=y.mode==="dark"?"#F8FAFC":"#0F172A",B=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:q,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];h.innerHTML=B.map(P=>{let K=x(y[P.key],P.vs),J=b(K),re=C(y[P.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${re}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${P.label}</span>
                <span class="grade ${J.cls}">${J.label} ${K.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${re}" data-vt-color="${P.key}" />
                <input type="text" value="${re}" data-vt-hex="${P.key}" spellcheck="false" />
                <span class="vs">${ServerI18n.t("vtVs",{name:P.vsLbl})}</span>
              </div>
            </div>
          </div>`}).join("")}function a(){let h=I.querySelector("[data-vt-logo-preview]"),q=I.querySelector(".hint-empty"),B=I.querySelector("[data-vt-logo-actions]");I.querySelector("[data-vt-logo-publish]").hidden=!y.logo,I.querySelector("[data-vt-logo-input]").disabled=R,B.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),B.querySelectorAll("button").forEach(P=>{P.disabled=R}),y.logo||g?(h.src=y.logo||g,h.hidden=!1,q.style.display="none",B.hidden=!1):(h.hidden=!0,q.style.display="",B.hidden=!0)}function i(){let h=I.querySelector("[data-vt-font]");h.value=y.font;let q=I.querySelector("[data-vt-font-specimen]");q.style.fontFamily=y.font}function n(){let h=y.mode==="dark"?"#F8FAFC":"#0F172A",q=P=>ServerI18n.t("vtContrastPair",{a:ServerI18n.t(P),b:ServerI18n.t("viewerThemeColorLabelBg")}),B=[{lbl:q("viewerThemeColorLabelText"),ratio:x(h,y.bg)},{lbl:q("viewerThemeColorLabelPrimary"),ratio:x(y.primary,y.bg)},{lbl:q("viewerThemeColorLabelHero"),ratio:x(y.hero,y.bg)}];I.querySelector("[data-vt-contrast]").innerHTML=B.map(P=>{let K=b(P.ratio);return`<span class="vt-contrast-chip ${K.cls}">${ServerI18n.t("vtContrastChip",{pair:P.lbl,grade:`${K.label} ${P.ratio.toFixed(1)}`})}</span>`}).join("")}function e(){let h=I.querySelector("[data-vt-stage]"),q=y.mode==="dark"?"#F8FAFC":"#0F172A";h.style.setProperty("--vt-bg",y.bg),h.style.setProperty("--vt-primary",y.primary),h.style.setProperty("--vt-hero",y.hero),h.style.setProperty("--vt-fg",q),h.style.fontFamily=y.font;let B=I.querySelector("[data-vt-preview-logo]");if(y.logo||g){let P=document.createElement("img");P.src=y.logo||g,P.style.maxHeight="40px",B.replaceChildren(P)}else B.textContent="Danmu Fire"}let u=window.__adminCtx?.getSettings?.(),r=u?.ViewerThemeMode?.[1]||"auto",c=u?.ViewerLangMode?.[1]||"auto";document.addEventListener("admin-undo-applied",async({detail:h})=>{if(!(!h||h.area!=="style"||!document.body.contains(I)))try{let q=await(await fetch("/get_settings",{credentials:"same-origin"})).json();r=q?.ViewerThemeMode?.[1]||"auto",c=q?.ViewerLangMode?.[1]||"auto",t()}catch{}});function t(){I.querySelectorAll("[data-vt-theme-btn]").forEach(h=>{h.classList.toggle("is-active",h.dataset.vtThemeBtn===r)}),I.querySelectorAll("[data-vt-lang-btn]").forEach(h=>{h.classList.toggle("is-active",h.dataset.vtLangBtn===c)})}async function s(h,q){if(window.csrfFetch)try{let B=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:h,value:q,index:1})});if(!B.ok)throw new Error(B.status);window.showToast&&window.showToast(`${h} = ${q}`,!0)}catch(B){console.warn("[admin-viewer-theme] force-mode update failed:",B),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:h}),!1)}}function l(){d(),w(),f(),a(),i(),n(),e(),t()}I.addEventListener("input",h=>{if(h.target.matches("[data-vt-color]")){let q=h.target.dataset.vtColor;F.test(h.target.value)&&(y[q]=h.target.value,_="custom",A(),l())}else if(h.target.matches("[data-vt-hex]")){let q=h.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(h.target.value)&&(y[q]=h.target.value,_="custom",A(),l())}else h.target.matches("[data-vt-font]")&&(y.font=h.target.value,A(),l())}),I.addEventListener("change",h=>{if(h.target.matches("[data-vt-logo-input]")){let q=h.target.files&&h.target.files[0];if(!q)return;if(q.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let B=new FileReader;B.onload=()=>{h.target.files?.[0]===q&&(y.logo=String(B.result||""),A(),l())},B.readAsDataURL(q)}}),I.addEventListener("click",async h=>{let q=h.target.closest("[data-vt-mode-btn]");if(q){y.mode=q.dataset.vtModeBtn,_="custom",A(),l();return}let B=h.target.closest("[data-vt-theme-btn]");if(B){r=B.dataset.vtThemeBtn,t(),s("ViewerThemeMode",r);return}let P=h.target.closest("[data-vt-lang-btn]");if(P){c=P.dataset.vtLangBtn,t(),s("ViewerLangMode",c);return}let K=h.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(K){if(R)return;let z=K.hasAttribute("data-vt-logo-publish");if(!z&&y.logo){y.logo=null,I.querySelector("[data-vt-logo-input]").value="",A(),l();return}R=!0,a();try{let M={method:z?"POST":"DELETE"};if(z){let[U,O]=y.logo.split(","),W=U.slice(5,U.indexOf(";")),ee=Uint8Array.from(atob(O),ne=>ne.charCodeAt(0));M.body=new FormData,M.body.append("logo",new Blob([ee],{type:W}),"logo")}let v=await window.csrfFetch("/admin/logo",M),k=await v.json();if(!v.ok)throw new Error(k.error||ServerI18n.t("updateFailed"));g=z?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=z,y.logo=null,I.querySelector("[data-vt-logo-input]").value="",A(),window.showToast(ServerI18n.t(z?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(M){window.showToast(M.message||ServerI18n.t("updateFailed"),!1)}finally{R=!1,l()}return}let J=h.target.closest("[data-vt-device-btn]");if(J){I.querySelectorAll("[data-vt-device-btn]").forEach(z=>z.classList.toggle("is-active",z===J)),I.querySelector("[data-vt-frame]").dataset.device=J.dataset.vtDeviceBtn;return}let re=h.target.closest("[data-vt-action]");re&&re.dataset.vtAction==="reset"&&(y={...o[0],logo:null},_="default",A(),l())}),l()}document.addEventListener("click",function(I){let y=I.target.closest("[data-vt-jump]");if(!y)return;let g=y.dataset.vtJump;if(g){I.preventDefault();try{location.hash="#/"+g}catch{}}});function E(){let I=document.getElementById("settings-grid");if(!I||document.getElementById(m))return;I.insertAdjacentHTML("beforeend",S());let y=document.getElementById(m);y&&H(y)}document.addEventListener("admin-route-mount",({detail:I})=>{I.route==="viewer"&&E()})})()});var Rt=Se(()=>{(function(){"use strict";let m="sec-system-overview";function p(){return`
      <div id="${m}" class="admin-soh-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`}function o(E){let I=Math.floor(E/86400),y=Math.floor(E%86400/3600),g=Math.floor(E%3600/60);return I>0?`${I}d ${String(y).padStart(2,"0")}h ${String(g).padStart(2,"0")}m`:y>0?`${y}h ${String(g).padStart(2,"0")}m`:`${g}m ${String(E%60).padStart(2,"0")}s`}function S(E,I,y){let g=document.querySelector(`[data-m="${E}"]`);if(!g)return;let R=g.querySelector("[data-m-v]");R&&(R.textContent=I);let _=g.querySelector("[data-m-sub]");_&&(_.textContent=y||"")}function F(E){let I=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),g=document.querySelector("[data-soh-chip]"),_=!(E.queue_size!=null&&E.queue_capacity!=null&&E.queue_size>=E.queue_capacity);g&&g.classList.toggle("is-warn",!_),I&&I.classList.toggle("is-warn",!_),y&&(y.textContent=_?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function T(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let g=await y.json(),R=d=>Array.isArray(d)&&d.length?d[d.length-1]:null,_=g.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-g.server_started_at)):0;S("uptime",_>0?o(_):"\u2014","");let A=null;try{let d=await fetch("/admin/audience/stats",{credentials:"same-origin"});d.ok&&(A=(await d.json()).total_live)}catch{}let $=g.ws_clients??0;S("conn",String($+(A||0)),A==null?ServerI18n.t("sohConnOverlaysOnly",{n:$}):ServerI18n.t("sohConnBreakdown",{overlays:$,viewers:A}));let N=R(g.mem_series||[]),x=g.mem_total_mb?(g.mem_total_mb/1024).toFixed(0):null;S("ram",N!=null?`${Number(N).toFixed(0)}%`:"\u2014",x?ServerI18n.t("sohMemorySub",{total:x}):"");let b=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";S("ver",`v${b}`,ServerI18n.t("sohVersionSub")),F(g)}catch{}})();let E=document.getElementById(m);if(!E)return;let I=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";E.querySelectorAll("[data-soh-mode]").forEach(g=>{let R=g.dataset.sohMode===y;g.classList.toggle("is-active",R),g.setAttribute("aria-pressed",R?"true":"false")})};I(),document.addEventListener("admin:theme-mode",I),E.addEventListener("click",function(y){let g=y.target.closest("[data-soh-mode]");if(g){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(g.dataset.sohMode),I();return}let R=y.target.closest("[data-soh-action]");if(!(!R||R.disabled)){if(R.dataset.sohAction==="copy-url"){let _=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(_);return}if(R.dataset.sohAction==="show-qr"){let _=E.querySelector("[data-soh-qr]");if(!_)return;if(!_.hidden){_.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():Promise.reject(A)).then(A=>{C(E,A),_.innerHTML=A.svg,_.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),L(E)}function C(E,I){let y=E.querySelector("#sysoPublicUrl"),g=E.querySelector("[data-soh-urlwarn]");y&&I&&I.url&&(y.textContent=I.url),g&&(g.hidden=!(I&&I.source==="unavailable"),g.textContent=I&&I.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:I.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function L(E){fetch("/admin/qr/public",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{I&&C(E,I)}).catch(()=>{})}function H(){let E=document.getElementById("settings-grid");!E||document.getElementById(m)||(E.insertAdjacentHTML("beforeend",p()),window.ServerI18n.bindLanguageSelector(),T())}document.addEventListener("admin-route-applied",({detail:E})=>{E.route==="system"&&E.leaf==="overview"&&H()})})()});var qt=Se(()=>{(function(){"use strict";let m="sec-polls",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(T){return String(T).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})};function o(){return`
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
  `}function S(){let T=document.getElementById("sec-polls");if(!T)return;let C=T.querySelector("[data-poll-queue]"),L=T.querySelector("[data-poll-editor]"),H=T.querySelector("[data-poll-view-builder]"),E=T.querySelector("[data-poll-view-live]"),I=T.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function g(){return"q_"+Math.random().toString(36).slice(2,8)}function R(){return"o_"+Math.random().toString(36).slice(2,6)}function _(X){return{id:R(),label:""}}function A(){return{id:g(),text:"",timer:90,image_url:"",server_q_id:"",options:[_("A"),_("B")]}}let $=null,N="builder",x=null,b=0,d=!1,w="danmu.poll.autoAdvance";function f(X){d=X;try{X?sessionStorage.setItem(w,t.pollId):sessionStorage.removeItem(w)}catch{}}let a=!1,i=null,n=[];try{let X=localStorage.getItem(y);if(X){let ie=JSON.parse(X);Array.isArray(ie)?n=ie:ie&&Array.isArray(ie.queue)&&(n=ie.queue)}}catch{}(!Array.isArray(n)||n.length===0)&&(n=[A()]),n.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let e=n[0].id,u="manual",r=null,c=null,t={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function s(){try{localStorage.setItem(y,JSON.stringify({queue:n,activeId:e,mode:u}))}catch{}}function l(X){return n.find(ie=>ie.id===X)}function h(X,ie){let ce=l(X);ce&&Object.assign(ce,ie)}function q(X,ie,ce){let de=X.slice(),[ge]=de.splice(ie,1);return de.splice(ce,0,ge),de}function B(){C.innerHTML="",n.forEach((X,ie)=>{let ce=document.createElement("div");ce.className="admin-poll-qrow",X.id===e&&ce.classList.add("is-active");let de=t.active&&t.currentIndex===ie;de&&ce.classList.add("is-running"),ce.dataset.qid=X.id,ce.draggable=!0;let ge=!!X.image_url;ce.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${ie+1}</span>
            <div class="info">
              <div class="text">${p(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})} \xB7 ${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"} \xB7 ${ge?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${de?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===e?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,C.appendChild(ce)})}function P(){let X=l(e)||n[0];if(!X){L.innerHTML="";return}let ie=n.indexOf(X);L.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${ie+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:ie+1})}</span>
            </div>
            <span class="progress">Q${ie+1} / ${n.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${p(X.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${X.image_url?`
              <img class="admin-poll-q-image-thumb" src="${p(X.image_url)}" alt="" />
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
            ${X.options.map((ce,de)=>`
              <div class="admin-poll-opt" data-oid="${ce.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+de)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${ce.id}" value="${p(ce.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+de)})}" maxlength="100" />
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
        `}function K(){$&&$.active?N="live":x?N="results":N="builder",T.dataset.pollView=N;let X=T.querySelector("#pollStatusDisplay");X&&(X.hidden=N!=="builder"),H.hidden=N!=="builder",E.hidden=N!=="live",I.hidden=N!=="results",B(),P(),ne(),N==="live"?k():N==="results"&&O(),N==="live"?J():re()}function J(){i||(i=setInterval(()=>{N!=="live"||!$||!$.active||U()},1e3))}function re(){i&&(clearInterval(i),i=null)}function z(X,ie){if(!X||!X.time_limit_seconds)return null;if(!ie)return X.time_limit_seconds;let ce=Date.now()/1e3-ie;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,ce)))}function M(X){if(X==null)return"\u221E";let ie=String(Math.floor(X/60)).padStart(2,"0"),ce=String(X%60).padStart(2,"0");return`${ie}:${ce}`}function v(X,ie){return X==null?ServerI18n.t("pollBuilderNoTimeLimit"):ie>0&&X===0?ServerI18n.t("pollBuilderTimeUp"):M(X)}function k(){if(!$||!$.questions||$.questions.length===0){E.innerHTML="";return}let X=$.current_index>=0?$.current_index:0,ie=$.questions.length,ce=$.questions[X],de=z(ce,$.question_started_at??$.started_at),ge=ce.time_limit_seconds||0,pe=ge>0&&de!=null?Math.max(0,Math.min(1,de/ge)):1,we=ge>0&&de!=null&&de<=Math.max(5,ge*.15),Ce=ce.options.reduce((D,G)=>D+(G.count||0),0),Be=[...ce.options].sort((D,G)=>(G.count||0)-(D.count||0)),Z=Be[0]?Be[0].count:0,te=$.questions[X+1],ue=110,le=ue/2-6,Ee=2*Math.PI*le,$e=Ee*pe;E.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${p(($.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${X+1}</strong>`,total:ie})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${ue} ${ue}" width="56" height="56">
                      <circle cx="${ue/2}" cy="${ue/2}" r="${le}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${ue/2}" cy="${ue/2}" r="${le}" fill="none"
                        stroke="${we?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${$e} ${Ee}" stroke-linecap="round"
                        transform="rotate(-90 ${ue/2} ${ue/2})"
                        style="filter: drop-shadow(0 0 4px ${we?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${we?"is-low":""}" data-live-mmss>${p(v(de,ge))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${p(ce.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Be.map(D=>{let G=Ce>0?D.count/Ce*100:0,V=(D.count||0)>0&&D.count===Z;return`
                    <div class="admin-polls-live-bar ${V?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${p(D.key)}</span>
                        <span class="lbl">${p(D.text||"")}</span>
                        ${V?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${G.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:D.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${G.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ce}</strong>`})}</span>
                ${te?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${p(te.text||"")}</em>`})}</span>`:""}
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
                  ${$.questions.map((D,G)=>{let V=G<X?"done":G===X?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${V}">
                        <span class="idx">${V==="done"?"\u2713":G+1}</span>
                        <span class="t">${p(D.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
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
                  <button type="button" role="switch" aria-checked="${d}"
                    class="admin-polls-live-toggle ${d?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function U(){if(!$||!$.active)return;let X=$.current_index>=0?$.current_index:0,ie=$.questions[X];if(!ie)return;let ce=z(ie,$.question_started_at??$.started_at),de=ie.time_limit_seconds||0,ge=E.querySelector("[data-live-mmss]"),pe=E.querySelector("[data-live-ring]");if(ge&&(ge.textContent=v(ce,de),ge.classList.toggle("is-low",de>0&&ce!=null&&ce<=Math.max(5,de*.15))),pe&&de>0&&ce!=null){let we=+pe.getAttribute("r"),Ce=2*Math.PI*we,Be=Math.max(0,Math.min(1,ce/de));pe.setAttribute("stroke-dasharray",`${Ce*Be} ${Ce}`);let Z=ce<=Math.max(5,de*.15);pe.setAttribute("stroke",Z?"var(--hud-crimson)":"var(--color-primary)")}d&&de>0&&ce===0&&(X>=$.questions.length-1?xe():Le())}function O(){let X=x;if(!X||!X.questions||X.questions.length===0){I.innerHTML="";return}let ie=X.questions.length,ce=Math.max(0,Math.min(b,ie-1)),de=X.questions[ce],ge=de.options.reduce(($e,D)=>$e+(D.count||0),0),pe=[...de.options].sort(($e,D)=>(D.count||0)-($e.count||0)),we=pe[0]||{key:"-",text:"\u2014",count:0},Ce=pe.filter($e=>$e.count>0&&$e.count===we.count),Be=pe[1],Z=ge>0?we.count/ge*100:0,te=Be?Math.max(0,we.count-Be.count):we.count,ue=X.started_at||0,le=X.ended_at||Date.now()/1e3,Ee=Math.max(0,Math.round(le-ue));I.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${ie>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${X.questions.map(($e,D)=>`
                    <button type="button" aria-pressed="${D===ce}" class="${D===ce?"is-active":""}" data-results-tab="${D}">
                      Q${D+1}<span class="t">${p(($e.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${ce+1}/${ie} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:M(Ee),n:ge})}</span>
                </div>
                <div class="text">${p(de.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ce.length===1?`<div class="badge">${p(we.key)}</div>
                <div class="info">
                  <div class="lbl">${p(we.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:we.count})} \xB7 ${Z.toFixed(1)}% ${Be?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:te}):""}</div>
                </div>
                <div class="pct">${Z.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ce.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ce.length?`<div class="sub">${Ce.map($e=>p($e.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:ge})}</span>
                </div>
                ${pe.map($e=>{let D=ge>0?$e.count/ge*100:0,G=Ce.includes($e),V=pe.findIndex(ae=>ae.count===$e.count)+1;return`
                    <div class="admin-polls-results-bar ${G?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${ge?"#"+V:"\u2014"}</span>
                        <span class="tag">${p($e.key)}</span>
                        <span class="lbl">${p($e.text||"")}</span>
                        <span class="pct">${D.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:$e.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${D.toFixed(1)}%"></div></div>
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
                  <span class="big">${ge}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:de.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${de.time_limit_seconds?M(de.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${M(Ee)}</span></div>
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
        `}function W(X){let ie=[["question_index","question","option_key","option_text","count","percentage"]];return X.questions.forEach((ce,de)=>{let ge=ce.options.reduce((pe,we)=>pe+(we.count||0),0);ce.options.forEach(pe=>{let we=ge>0?(pe.count/ge*100).toFixed(1):"0";ie.push([de+1,ce.text,pe.key,pe.text,pe.count,we])})}),ie.map(ce=>ce.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function ee(X,ie,ce){let de=new Blob([ce],{type:ie}),ge=document.createElement("a");ge.href=URL.createObjectURL(de),ge.download=X,document.body.appendChild(ge),ge.click(),setTimeout(()=>{URL.revokeObjectURL(ge.href),ge.remove()},0)}T.addEventListener("click",X=>{let ie=X.target.closest("[data-live-action]");if(ie){let pe=ie.dataset.liveAction;pe==="advance"?Le():pe==="end"?xe():pe==="pause"&&(f(!1),k());return}let ce=X.target.closest("[data-live-toggle]");if(ce){f(!d),ce.classList.toggle("is-on",d),ce.setAttribute("aria-checked",String(d));return}let de=X.target.closest("[data-results-tab]");if(de){b=+de.dataset.resultsTab||0,O(),I.querySelector(`[data-results-tab="${b}"]`)?.focus({preventScroll:!0});return}let ge=X.target.closest("[data-results-action]");if(ge){let pe=ge.dataset.resultsAction,we=x;if(!we)return;if(pe==="copy"){let Ce=we.questions.map((Be,Z)=>{let te=Be.options.reduce((le,Ee)=>le+(Ee.count||0),0),ue=Be.options.map(le=>{let Ee=te>0?(le.count/te*100).toFixed(1):"0.0";return`  ${le.key}. ${le.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:le.count})} (${Ee}%)`});return`Q${Z+1}: ${Be.text}
${ue.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ce,ServerI18n.t("pollBuilderToastResultsCopied"))}else pe==="csv"?ee(`poll_${(we.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",W(we)):pe==="json"?ee(`poll_${(we.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(we,null,2)):pe==="reset"&&(x=null,b=0,K());return}}),C.addEventListener("dragstart",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&(r=ie.dataset.qid,ie.classList.add("is-dragging"))}),C.addEventListener("dragend",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&ie.classList.remove("is-dragging"),r=null,C.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over"))}),C.addEventListener("dragover",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-qrow");!ie||!r||ie.dataset.qid===r||(C.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over")),ie.classList.add("is-drag-over"))}),C.addEventListener("drop",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-qrow");if(!ie||!r)return;let ce=n.findIndex(ge=>ge.id===r),de=n.findIndex(ge=>ge.id===ie.dataset.qid);ce<0||de<0||ce===de||(n=q(n,ce,de),s(),K())}),C.addEventListener("click",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&(e=ie.dataset.qid,s(),K())}),L.addEventListener("input",X=>{let ie=l(e);if(ie){if(X.target.matches("[data-ed-text]")){ie.text=X.target.value,s(),B();return}if(X.target.matches("[data-ed-opt-text]")){let ce=X.target.dataset.edOptText,de=ie.options.find(ge=>ge.id===ce);de&&(de.label=X.target.value,s(),B())}}}),L.addEventListener("change",X=>{let ie=l(e);ie&&X.target.matches("[data-ed-timer]")&&(ie.timer=+X.target.value,s(),B())}),L.addEventListener("click",async X=>{let ie=l(e);if(!ie)return;let ce=X.target.closest("[data-ed-opt-remove]");if(ce){let ge=ce.dataset.edOptRemove;ie.options.length>2&&(ie.options=ie.options.filter(pe=>pe.id!==ge),s(),P(),B());return}if(X.target.closest("[data-ed-opt-add]")){ie.options.length<6&&(ie.options.push(_()),s(),P(),B());return}let de=X.target.closest("[data-ed-action]");if(de)if(de.dataset.edAction==="remove-q"){if(n.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=n.findIndex(we=>we.id===e);n=n.filter(we=>we.id!==e),e=n[Math.min(pe,n.length-1)].id,s(),K()}}else if(de.dataset.edAction==="upload-q-image"){let ge=L.querySelector("[data-ed-q-image-input]");ge&&ge.click()}else de.dataset.edAction==="remove-q-image"&&(ie.image_url="",s(),P(),B())}),L.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let ie=X.target.files&&X.target.files[0];if(!ie)return;let ce=l(e);if(!ce)return;if(!t.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!ce.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(ie.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let de=new FormData;de.append("file",ie);try{let ge=await csrfFetch(`/admin/poll/${encodeURIComponent(t.pollId)}/upload-image/${encodeURIComponent(ce.server_q_id)}`,{method:"POST",body:de}),pe=await ge.json().catch(()=>({}));if(!ge.ok)throw new Error(pe.error||"upload failed");ce.image_url=pe.image_url,s(),P(),B(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(ge){showToast&&showToast(String(ge.message||ge),!1)}finally{X.target.value=""}}),L.addEventListener("dragstart",X=>{let ie=X.target.closest(".admin-poll-opt");ie&&(c=ie.dataset.oid,ie.classList.add("is-dragging"))}),L.addEventListener("dragend",X=>{L.querySelectorAll(".is-dragging, .is-drag-over").forEach(ie=>ie.classList.remove("is-dragging","is-drag-over")),c=null}),L.addEventListener("dragover",X=>{let ie=X.target.closest(".admin-poll-opt");!ie||!c||ie.dataset.oid===c||(X.preventDefault(),L.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over")),ie.classList.add("is-drag-over"))}),L.addEventListener("drop",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-opt"),ce=l(e);if(!ie||!c||!ce)return;let de=ce.options.findIndex(pe=>pe.id===c),ge=ce.options.findIndex(pe=>pe.id===ie.dataset.oid);de<0||ge<0||de===ge||(ce.options=q(ce.options,de,ge),s(),P())}),T.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let pe=A();n.push(pe),e=pe.id,s(),K();return}let ce=X.target.closest("[data-poll-template]");if(ce){let pe=A(),we=ce.dataset.pollTemplate,Ce=["A","B","C","D","E"],Be=Z=>Z.map((te,ue)=>{let le=_(Ce[ue]);return le.label=te,le});we==="yesno"?(pe.text="",pe.options=Be([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):we==="stars"?(pe.timer=60,pe.options=Be(["1","2","3","4","5"])):we==="four"&&(pe.options=Be(["","","",""])),n.push(pe),e=pe.id,s(),K();return}let de=X.target.closest("[data-poll-mode]");de&&(u=de.dataset.pollMode,T.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===de)),s());let ge=X.target.closest("[data-poll-session-action]");if(ge){let pe=ge.dataset.pollSessionAction;pe==="start"?ve():pe==="advance"?Le():pe==="end"&&xe()}});function ne(){let X=T.querySelector("[data-poll-session]");if(!X)return;let ie=X.querySelector("[data-poll-session-status]"),ce=X.querySelector("[data-poll-session-action='start']"),de=X.querySelector("[data-poll-session-action='advance']"),ge=X.querySelector("[data-poll-session-action='end']");if(!t.pollId||!t.active){ie.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,ce.hidden=!1,de.hidden=!0,ge.hidden=!0;return}let pe=$?.questions.length??n.length,we=t.currentIndex+1,Ce=t.currentIndex>=pe-1;ie.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${we} / ${pe}</span>`,ce.hidden=!0,de.hidden=Ce,ge.hidden=!1}function se(X,ie){t.pollId=X.poll_id,t.active=!0,t.currentIndex=X.current_index,$=X,x=null,f(ie),K(),Ne()}T.addEventListener("admin-poll-active",({detail:X})=>{if(a||t.active||x||!X.poll_id||!X.questions?.[X.current_index])return;let ie=!1;try{ie=sessionStorage.getItem(w)===X.poll_id}catch{}se(X,ie)});function me(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:t.pollId})})}async function ve(){if(!a){a=!0;try{let X=n.map((we,Ce)=>{let Be=(we.text||"").trim(),Z=we.options.map(te=>(te.label||"").trim()).filter(Boolean);if(!Be)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ce+1}));if(Z.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ce+1}));return{text:Be,options:Z,time_limit_seconds:we.timer&&we.timer>0?we.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let ie=(()=>{let we=n.map(Ce=>Number(Ce.timer)||0).filter(Ce=>Ce>0);return we.length?Math.round(we.reduce((Ce,Be)=>Ce+Be,0)/we.length):null})(),ce=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:u||"manual",default_duration_s:ie})}),de=await ce.json().catch(()=>({}));if(!ce.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrCreateFailed"));t.pollId=de.poll_id,(de.questions||[]).forEach((we,Ce)=>{n[Ce]&&(n[Ce].server_q_id=we.id)}),s();let ge=await me("start"),pe=await ge.json().catch(()=>({}));if(!ge.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));se(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{a=!1}}}async function Le(){if(!a){a=!0;try{let X=await me("advance"),ie=await X.json().catch(()=>({}));if(!X.ok)throw new Error(ie.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));t.currentIndex=ie.current_index,t.active=!!ie.active,$=ie,K(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:t.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{a=!1}}}async function xe(){if(!a){a=!0;try{let X=await me("end"),ie=await X.json();if(!X.ok)throw new Error(ie.error||ServerI18n.t("pollBuilderErrEndFailed"));ie.questions&&(x=ie,b=Math.max(0,ie.current_index??0)),f(!1),t.active=!1,t.pollId="",t.currentIndex=-1,$=null,t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),K(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{a=!1}}}function Ne(){t.statusTimer&&clearInterval(t.statusTimer),t.statusTimer=setInterval(async()=>{if(t.pollId)try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let ie=await X.json();if(!t.active||a)return;if(ie.state==="idle"){clearInterval(t.statusTimer),t.statusTimer=null,f(!1),t.active=!1,t.pollId="",t.currentIndex=-1,$=null,K();return}if(ie.poll_id!==t.pollId||ie.current_index<t.currentIndex)return;t.active=!!ie.active,t.currentIndex=ie.current_index??-1;let ce=$,de=!!ce?.active;if($=ie,ie.active||(f(!1),clearInterval(t.statusTimer),t.statusTimer=null,de&&ie.questions&&!x&&(x=ie,b=ie.current_index>=0?ie.current_index:0),$=null),N==="live"&&ie.active){if(ce?.current_index===ie.current_index&&ce?.total_votes===ie.total_votes)return;let ge=E.contains(document.activeElement)?document.activeElement:null;k(),ge?.dataset.liveToggle&&E.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),ge?.dataset.liveAction&&E.querySelector(`[data-live-action="${ge.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else K()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),re()}),K(),document.dispatchEvent(new Event("admin-poll-ready"))}function F(){let T=document.getElementById("settings-grid");!T||document.getElementById(m)||(T.insertAdjacentHTML("beforeend",o()),document.getElementById(m)&&S())}document.addEventListener("admin-panel-rendered",F),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&F()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()})})()});var Ot=Se(()=>{(function(){"use strict";let S="sec-live-feed",F={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},T=[],C=[],L=!1,H="",E="all",I=0,y=0,g=null,R=null,_=null;function A(D){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(D):String(D??"").replace(/[&<>"']/g,function(G){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[G]})}function $(D,G){return D?D.length>G?D.slice(0,G)+"\u2026":D:""}function N(D){let G=new Date(D),V=ae=>String(ae).padStart(2,"0");return`${V(G.getHours())}:${V(G.getMinutes())}:${V(G.getSeconds())}`}function x(D){if(!H)return!0;let G=H.toLowerCase(),V=D.data;return V.text&&V.text.toLowerCase().includes(G)||V.nickname&&V.nickname.toLowerCase().includes(G)||V.fingerprint&&V.fingerprint.toLowerCase().includes(G)||V.layout&&V.layout.toLowerCase().includes(G)}function b(D){return E==="muted"?!!D.muted:!0}function d(){E="all",document.querySelectorAll(".admin-live-feed-tab").forEach(D=>D.classList.toggle("is-active",D.dataset.tab==="all"))}function w(){H="",_&&(_.value=""),d()}function f(D,G){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ae;return D==="paused"?ae=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:G||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):D==="no-result"?ae=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:G||ServerI18n.t("lfNoMatchDesc")}):ae=window.AdminEmpty.render("messages"),ae.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ae.setAttribute("data-empty-kind","live-feed"),ae}let V=document.createElement("div");return V.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",V.setAttribute("data-empty-kind","live-feed"),V.innerHTML=`<div class="admin-proto-placeholder-title">${A(D)}</div><div class="admin-proto-placeholder-body">${A(G||"")}</div>`,V}function a(D){let G=D.data,V=document.createElement("div");V.className="admin-live-feed-row"+(D.muted?" is-muted":""),V.dataset.id=D.id,V.tabIndex=-1;let ae=document.createElement("span");ae.className="admin-live-feed-time",ae.textContent=N(D.ts),V.appendChild(ae);let fe=[F[G.integration]];G.layout&&G.layout.toLowerCase()!=="scroll"&&fe.push(G.layout);let Te=fe.filter(Boolean).join(" \xB7 ");if(Te){let Fe=document.createElement("span");Fe.className="admin-ui-chip admin-live-feed-tag",Fe.textContent=Te,V.appendChild(Fe)}let Me=document.createElement("span");Me.className="admin-live-feed-text",Me.textContent=$(G.text||"",80),Me.title=G.text||"",V.appendChild(Me);let He=document.createElement("span");He.className="admin-live-feed-identity",window.AdminIdentity&&He.appendChild(AdminIdentity.render({nickname:G.nickname||"",fp:"",onNicknameClick:function(Fe){!Fe||!_||(_.value=Fe,_.dispatchEvent(new Event("input",{bubbles:!0})),_.focus())}})),V.appendChild(He);let Re=document.createElement("span");if(Re.className="admin-live-feed-actions is-hover-reveal",G.message_id){let Fe=document.createElement("button");Fe.type="button",Fe.className="admin-ui-chip admin-live-feed-action",Fe.textContent=ServerI18n.t("lfRecallBtn"),Fe.title=ServerI18n.t("lfRecallTitle"),Fe.addEventListener("click",Ue=>{Ue.stopPropagation(),n(D)}),Re.appendChild(Fe)}let qe=document.createElement("button");if(qe.type="button",qe.className="admin-ui-chip is-danger admin-live-feed-action",qe.textContent=ServerI18n.t("blockKeywordBtn"),qe.title=ServerI18n.t("blockKeywordTitle"),qe.addEventListener("click",Fe=>{Fe.stopPropagation(),e("keyword",G.text,D.id)}),Re.appendChild(qe),G.fingerprint){let Fe=document.createElement("button");Fe.type="button",Fe.className="admin-ui-chip is-warn admin-live-feed-action",Fe.textContent=ServerI18n.t("blockFpBtn"),Fe.title=ServerI18n.t("blockFpTitle").replace("{fp}",G.fingerprint),Fe.addEventListener("click",Ue=>{Ue.stopPropagation(),e("fingerprint",G.fingerprint,D.id)}),Re.appendChild(Fe)}return V.appendChild(Re),V.classList.add("is-clickable"),V.addEventListener("click",Fe=>{Fe.target.closest(".admin-live-feed-actions")||i(D)}),V.addEventListener("keydown",Fe=>{Fe.key!=="Enter"||Fe.target.closest("button")||(Fe.preventDefault(),i(D))}),V}function i(D){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(D)}async function n(D){let G=D&&D.data&&D.data.message_id;if(!G)return;let V=await window.AdminModeration.recall(G);if(!V.ok){console.error("[LiveFeed] Recall failed:",V.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}D.recalled=!0;let ae=u(D.id);ae&&ae.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function e(D,G,V){if(!(!G||!await(D==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,G))){if(V){let Te=T.find(Me=>Me.id===V);Te&&(Te.muted=!0)}else T.forEach(Te=>{D==="keyword"&&Te.data.text===G&&(Te.muted=!0),D==="fingerprint"&&Te.data.fingerprint===G&&(Te.muted=!0)});t()}}function u(D){if(!g||!D)return null;let G=g.children;for(let V=0;V<G.length;V++)if(G[V].dataset&&G[V].dataset.id===D)return G[V];return null}function r(){let D=document.activeElement,G=D&&D.closest?D.closest(".admin-live-feed-row"):null;return G?G.dataset.id:null}function c(D){if(!D)return;let G=u(D);G&&document.activeElement!==G&&G.focus({preventScroll:!0})}function t(){if(!g)return;let D=r(),G=document.createDocumentFragment(),V=T.filter(ae=>x(ae)&&b(ae));for(let ae=V.length-1;ae>=0;ae--)G.appendChild(a(V[ae]));if(g.textContent="",G.childNodes.length===0){let ae=L?f("paused"):T.length===0?f("empty"):f("no-result");g.appendChild(ae)}else g.appendChild(G);h(),c(D)}function s(D){if(!g||!x(D)||!b(D))return null;let G=g.querySelector("[data-empty-kind='live-feed']");G&&G.remove();let V=g.scrollTop<=8,ae=a(D);if(V)g.insertBefore(ae,g.firstChild);else{let fe=g.scrollHeight;g.insertBefore(ae,g.firstChild),g.scrollTop+=g.scrollHeight-fe,y+=1}return ae}function l(){let D=T.length-200;if(D<=0)return;T.splice(0,D).forEach(V=>{let ae=u(V.id);ae&&ae.remove()})}function h(){K(),J(),B()}function q(D,G){let V={ts:typeof G=="number"&&G>0?G*1e3:Date.now(),data:D,id:D&&D.message_id?"m"+D.message_id:"e"+ ++I};if(D&&D.status==="blocked"&&(V.muted=!0),L){C.push(V),J(),B();return}T.push(V),s(V),l(),h()}function B(){let D=document.querySelector("[data-lf-jump]"),G=document.querySelector("[data-lf-jump-n]");if(!D||!G)return;let V=C.length,ae=V>0?V:y;ae>0?(D.hidden=!1,G.textContent=String(ae)):D.hidden=!0}function P(){L&&re(),y=0,g&&(g.scrollTop=0),B()}function K(){let D=document.querySelector("[data-lf-state]");D&&(D.className=L?"ui-status is-warning":"ui-status is-success",D.textContent=L?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function J(){let D=document.getElementById(S)||document,G=(V,ae)=>{let fe=D.querySelector(V);fe&&(fe.textContent=String(ae))};G("[data-cnt-all]",T.length),G("[data-cnt-mut]",T.filter(V=>V.muted).length)}function re(){if(L=!L,g&&g.setAttribute("aria-live",L?"off":"polite"),R&&(R.textContent=L?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),R.classList.toggle("is-primary",L),R.classList.toggle("is-ghost",!L)),L)J(),B();else{for(let D of C)T.push(D);C=[],T.length>200&&T.splice(0,T.length-200),y=0,t()}}function z(){let D=document.getElementById("settings-grid");if(!D)return!1;let G=`
      <div id="${S}" class="admin-live-feed-page admin-lf-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`;return D.insertAdjacentHTML("beforeend",G),!0}let M=!1,v=null,k=0,U=1500,O=15e3,W=null,ee=!1,ne=3e4,se=null,me=!1,ve=0;function Le(){return!!(se&&window.EventSource&&se.readyState===window.EventSource.OPEN)}function xe(){Le()&&Date.now()-ve<ne||Ne()}async function Ne(){if(ee){me=!0;return}ee=!0,ve=Date.now();try{let D=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(k),{credentials:"same-origin"});if(!D.ok)return;let G=await D.json();if(Array.isArray(G.entries)){for(let V of G.entries)if(!(!V||!V.data)){if(typeof V.seq=="number"){if(V.seq<=k)continue;k=V.seq}q(V.data,V.ts)}}typeof G.next_since=="number"&&G.next_since>k&&(k=G.next_since)}catch{}finally{ee=!1,me&&(me=!1,Ne())}}function X(){let D=W&&!document.hidden&&window.EventSource;D&&!se?(se=new EventSource("/admin/live-feed/events"),se.onmessage=G=>{let V=Number(G.data);(!Number.isFinite(V)||V>k)&&Ne()}):!D&&se&&(se.close(),se=null)}function ie(){let D=document.getElementById("admin-mobile-nav-root");return D&&getComputedStyle(D).display!=="none"}let ce=null,de=!1;function ge(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function pe(D){let G=document.querySelector("[data-mn-badge='pending']");G&&(G.textContent!==String(D)&&(G.textContent=String(D)),G.toggleAttribute("hidden",D===0));let V=document.getElementById(S);if(!V)return;let ae=V.querySelector("[data-cnt-q]");ae&&ae.textContent!==String(D)&&(ae.textContent=String(D));let fe=V.querySelector("[data-lf-pending-link]");fe&&fe.classList.toggle("has-pending",D>0)}async function we(){if(!(de||ge()||document.hidden||!(W||ie()))){de=!0;try{let D=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!D.ok)return;let G=await D.json(),V=Array.isArray(G.pending)?G.pending.length:0;ge()||pe(V)}catch{}finally{de=!1}}}function Ce(){if(M)return;M=!0;function D(){clearInterval(v),clearInterval(ce),X()}function G(){clearInterval(ce),!(document.hidden||!(W||ie()))&&(we(),ce=setInterval(we,W?5e3:8e3))}function V(fe=!1){D(),!document.hidden&&((W||fe)&&Ne(),X(),v=setInterval(xe,W?U:O),G())}function ae(fe){if(W===fe)return;let Te=W===null;W=fe,V(Te)}document.addEventListener("admin-route-applied",({detail:fe})=>{ae(fe.route==="live")}),queueMicrotask(()=>{W===null&&ae(!0)}),document.addEventListener("visibilitychange",()=>V()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",G),window.addEventListener("beforeunload",D)}function Be(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(S)&&z()&&(Z(),t())}function Z(){g=document.getElementById("liveFeedList"),R=document.getElementById("liveFeedPauseBtn"),_=document.getElementById("liveFeedSearch");let D=document.getElementById("liveFeedClearBtn"),G=document.querySelectorAll(".admin-live-feed-tab");R&&R.addEventListener("click",re),D&&D.addEventListener("click",()=>{T=[],C=[],y=0,t()});let V=document.querySelector("[data-lf-jump-btn]");if(V&&V.addEventListener("click",P),g&&g.addEventListener("scroll",()=>{g.scrollTop<=8&&y>0&&(y=0,B())},{passive:!0}),G.forEach(ae=>{ae.addEventListener("click",()=>{G.forEach(fe=>fe.classList.remove("is-active")),ae.classList.add("is-active"),E=ae.dataset.tab||"all",t()})}),_){let ae=null;_.addEventListener("input",()=>{clearTimeout(ae),ae=setTimeout(()=>{H=_.value.trim(),t()},200)})}Ce()}function te(D){if(!("ontouchstart"in window))return;let G=0,V=0,ae=0,fe=null,Te=null,Me=!1;function He(Re){if(Re.querySelector(".admin-live-feed-row__swipe-actions"))return;let qe=Re.dataset.id,Fe=T.find(Je=>Je.id===qe),Ue=!!(Fe&&Fe.data&&Fe.data.message_id),Ke=document.createElement("div");Ke.className="admin-live-feed-row__swipe-actions",Ke.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Ue?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ke.addEventListener("click",function(Je){let ze=Je.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Ve=Re.dataset.id,We=T.find(Ye=>Ye.id===Ve);if(!We||!We.data)return;let Qe=ze.dataset.swipeAct;Qe==="ban"?We.data.fingerprint&&e("fingerprint",We.data.fingerprint,Ve):Qe==="recall"&&n(We),Re.classList.remove("is-swiped")}),Re.appendChild(Ke)}D.addEventListener("touchstart",function(Re){let qe=Re.target.closest(".admin-live-feed-row");qe&&(Re.target.closest(".admin-live-feed-row__swipe-actions")||(fe=qe,Me=!1,G=Re.touches[0].clientX,V=Re.touches[0].clientY,ae=0))},{passive:!0}),D.addEventListener("touchmove",function(Re){if(!fe||Me)return;let qe=Re.touches[0],Fe=qe.clientX-G,Ue=qe.clientY-V;if(Math.abs(Ue)>Math.abs(Fe)&&Math.abs(Ue)>12){Me=!0;return}if(ae=Fe,Fe<-10){He(fe),Te=fe,fe.classList.add("is-swiping");let Ke=Math.max(-180,Fe);fe.style.transform=`translateX(${Ke}px)`}else Fe>10&&fe.classList.contains("is-swiped")&&(fe.style.transform="")},{passive:!0}),D.addEventListener("touchend",function(){fe&&(fe.classList.remove("is-swiping"),fe.style.transform="",ae<=-60?fe.classList.add("is-swiped"):fe.classList.remove("is-swiped"),fe=null,Te=null,ae=0)},{passive:!0})}function ue(){return g?Array.from(g.querySelectorAll(".admin-live-feed-row")):[]}function le(){let D=ue(),G=document.activeElement;for(let V of D)if(V===G||V.contains(G))return V;return null}function Ee(D){let G=ue();if(!G.length)return!1;let V=le(),ae=V?G.indexOf(V)+D:D>0?0:G.length-1;return ae=Math.max(0,Math.min(G.length-1,ae)),G[ae].focus(),G[ae].scrollIntoView({block:"nearest"}),!0}function $e(D){let G=le();if(!G)return!1;let V=T.find(fe=>fe.id===G.dataset.id);if(!V)return!1;let ae=D==="keyword"?V.data.text:V.data.fingerprint;return ae?(e(D,ae,V.id),!0):!1}window.AdminLiveFeed={updatePending:pe,getEntries:function(){return T.slice()},isVisible:function(){return!!(g&&g.offsetParent!==null)},isPaused:function(){return L},moveFocus:Ee,blockFocused:$e,togglePause:function(){re()}},document.addEventListener("admin-panel-rendered",Be),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Be):Be()})()});var Ht=Se(()=>{(function(){"use strict";let m=a=>window.AdminUtils.escapeHtml(String(a??"")),p=(a,i)=>ServerI18n.t(a,i);function o(a,i){if(a==null)return"";if(typeof a=="string")return a;if(typeof a!="object")return"";if(a[i])return a[i];if(a.en)return a.en;let n=Object.keys(a).find(e=>typeof a[e]=="string"&&a[e]);return n?a[n]:""}function S(){return window.ServerI18n&&ServerI18n.currentLang||"en"}function F(a){return"/admin/plugins/"+encodeURIComponent(a)+"/settings"}function T(a){let i=/^#?([0-9a-fA-F]{6})$/.exec(String(a||""));return i?"#"+i[1].toLowerCase():"#ffffff"}function C(a,i){return a+"-f-"+i}function L(a,i,n,e){let u=`id="${m(n)}" name="${m(a.key)}" data-ps-key="${m(a.key)}" aria-describedby="${m(e)}"`;switch(a.type){case"textarea":return`<textarea ${u} class="admin-ui-input admin-ps-textarea" rows="3" maxlength="${a.max_length}">${m(i)}</textarea>`;case"number":{let r=[a.min!=null?`min="${a.min}"`:"",a.max!=null?`max="${a.max}"`:"",`step="${a.step!=null?a.step:a.integer?1:"any"}"`].join(" ");return`<input ${u} type="number" class="admin-ui-input admin-ps-number" value="${m(i)}" ${r} />`}case"bool":return`<input ${u} type="checkbox" class="admin-ui-checkbox admin-ps-check" ${i?"checked":""} />`;case"select":return`<select ${u} class="admin-ui-select">${a.options.map(r=>`<option value="${m(r.value)}" ${r.value===i?"selected":""}>${m(o(r.label,S()))}</option>`).join("")}</select>`;case"color":return`<input ${u} type="color" class="admin-ps-color" value="${T(i)}" />`;default:return`<input ${u} type="text" class="admin-ui-input" maxlength="${a.max_length}" value="${m(i)}" />`}}function H(a,i,n){let e=C(n,a.key),u=e+"-err",r=e+"-help",c=m(o(a.label,S())||a.key),t=o(a.help,S());return`
      <div class="admin-ps-field${a.type==="bool"?" is-bool":""}" data-ps-field="${m(a.key)}">
        <label class="admin-ps-label" for="${m(e)}">${c}</label>
        <div class="admin-ps-control">${L(a,i,e,t?r+" "+u:u)}</div>
        ${t?`<p class="admin-ps-help" id="${m(r)}">${m(t)}</p>`:""}
        <p class="admin-ps-err" id="${m(u)}" aria-live="polite"></p>
      </div>`}function E(a,i,n){let e=(i.schema||[]).map(u=>H(u,(i.values||{})[u.key],n)).join("");return`
      <form class="admin-ps-form" data-ps-plugin="${m(a)}" novalidate>
        ${e}
        <div class="admin-ps-actions">
          <button type="submit" class="admin-ui-action is-primary">${m(p("pluginsSettingsSave"))}</button>
          <button type="button" class="admin-ui-action" data-ps-reset>${m(p("pluginsSettingsReset"))}</button>
          <span class="admin-ps-status" data-ps-status role="status"></span>
        </div>
      </form>`}function I(a,i){let n={};return i.forEach(e=>{let u=g(a,e.key);u&&(e.type==="bool"?n[e.key]=!!u.checked:e.type==="number"?n[e.key]=u.value.trim()===""?null:Number(u.value):e.type==="color"?n[e.key]=String(u.value||"").replace(/^#/,"").toUpperCase():n[e.key]=u.value)}),n}function y(a,i){switch(i){case"too_long":return p("pluginsSettingErrTooLong",{n:a?a.max_length:""});case"min":return p("pluginsSettingErrMin",{n:a?a.min:""});case"max":return p("pluginsSettingErrMax",{n:a?a.max:""});case"integer":return p("pluginsSettingErrInteger");case"option":return p("pluginsSettingErrOption");case"color":return p("pluginsSettingErrColor");case"control_chars":return p("pluginsSettingErrControl");default:return p("pluginsSettingErrType")}}function g(a,i){return[...a.querySelectorAll("[data-ps-key]")].find(n=>n.dataset.psKey===i)||null}function R(a,i){let n=[...a.querySelectorAll("[data-ps-field]")].find(e=>e.dataset.psField===i);return n?n.querySelector(".admin-ps-err"):null}function _(a){a.querySelectorAll(".admin-ps-err").forEach(i=>{i.textContent=""}),a.querySelectorAll("[aria-invalid]").forEach(i=>i.removeAttribute("aria-invalid"))}function A(a,i,n){let e=a.querySelector("[data-ps-status]");e&&(e.textContent=i,e.classList.toggle("is-error",n===!1))}async function $(a,i){let n=await window.csrfFetch(F(a),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}),e=await n.json().catch(()=>({}));return{ok:n.ok,status:n.status,data:e}}function N(a,i,n){let e=a.querySelector("form"),u=n.schema||[],r=t=>e.querySelectorAll("button").forEach(s=>{s.disabled=t});async function c(t){_(e),A(e,"",null),r(!0);try{let s=await $(i,t);if(s.ok){await x(a,i,t.reset?p("pluginsSettingsResetDone"):p("pluginsSettingsSaved"),t.reset?"[data-ps-reset]":'button[type="submit"]');return}if(s.data&&s.data.code==="invalid_setting"&&s.data.field){let l=u.find(B=>B.key===s.data.field),h=g(e,s.data.field),q=R(e,s.data.field);q&&(q.textContent=y(l,s.data.reason)),h&&(h.setAttribute("aria-invalid","true"),h.focus()),A(e,p("pluginsSettingsFixField"),!1)}else s.status===404?A(e,p("pluginsSettingsGone"),!1):A(e,p("pluginsSettingsSaveFailed"),!1)}catch{A(e,p("pluginsSettingsSaveFailed"),!1)}finally{r(!1)}}e.addEventListener("submit",t=>{t.preventDefault(),c({values:I(e,u)})}),e.querySelector("[data-ps-reset]").addEventListener("click",()=>c({reset:!0}))}async function x(a,i,n,e){let u=a.id||"ps";try{let r=await fetch(F(i),{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);let c=await r.json();a.innerHTML=E(i,c,u),N(a,i,c);let t=a.querySelector("form");if(e){let s=t.querySelector(e);s&&s.focus()}n&&setTimeout(()=>A(t,n,!0),50)}catch{a.innerHTML=`<p class="admin-ps-loadfail" role="alert">${m(p("pluginsSettingsLoadFailed"))}</p>`}}function b(a){let i=document.getElementById(a.getAttribute("aria-controls"));if(!i)return;let n=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",n?"false":"true"),i.hidden=n,n||(i.innerHTML=`<p class="admin-ps-loading">${m(p("pluginsSettingsLoading"))}</p>`,x(i,a.dataset.pluginName))}document.addEventListener("admin-undo-applied",a=>{!a.detail||a.detail.area!=="plugin-settings"||document.querySelectorAll(".admin-plugins-settings:not([hidden])").forEach(i=>{let n=i.dataset.pluginName;n&&x(i,n)})});function d(a){return"plugin-settings-"+Array.from(String(a)).map(i=>i.codePointAt(0).toString(16)).join("-")}function w(a){return[...a.querySelectorAll(".admin-plugins-settings:not([hidden])")].map(i=>i.dataset.pluginName)}function f(a,i){(i||[]).forEach(n=>{let e=[...a.querySelectorAll(".admin-plugins-settings-btn")].find(u=>u.dataset.pluginName===n);e&&e.getAttribute("aria-expanded")!=="true"&&b(e)})}window.AdminPluginSettings={pickText:o,readForm:I,errorText:y,renderField:H,settingsUrl:F,toggle:b,toColorInput:T,panelId:d,openPanels:w,reopen:f}})()});var jt=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var m=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="system"||i.leaf!=="integrations")return;let n=document.getElementById("settings-grid");n&&!document.getElementById("sec-plugins")&&p(n)});function p(i){let n=`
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
      `;i.insertAdjacentHTML("beforeend",n);let e=document.querySelector("[data-console-filters]");e&&e.addEventListener("click",r=>{let c=r.target.closest("[data-console-filter]");c&&(e.querySelectorAll("[data-console-filter]").forEach(t=>t.classList.toggle("is-active",t===c)),F=c.dataset.consoleFilter,E())}),document.getElementById("pluginsReloadBtn").addEventListener("click",a);let u=document.getElementById("sec-plugins");u.addEventListener("toggle",()=>{u.open&&g()}),y()}let o=0,S=0,F="all",T=[],C=80;function L(i){let n=(i||"INFO").toUpperCase();return n==="ERROR"?"is-error":n==="WARN"?"is-warn":n==="DEBUG"?"is-debug":"is-info"}function H(i){let n=new Date(i*1e3),e=u=>String(u).padStart(2,"0");return`${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}function E(){let i=document.getElementById("pluginsConsoleBody");if(!i)return;let n=F==="all"?T:T.filter(e=>(e.level||"INFO").toUpperCase()===F);if(n.length===0){let e=F==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${F} lines yet \xB7 waiting\u2026`;i.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${e}</span>
          </div>`;return}i.innerHTML=n.map(e=>{let u=H(e.ts),r=(e.msg||"").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s]),c=(e.plugin||"\u2014").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s]),t=(e.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${u}</span>
          <span class="lv ${L(e.level)}">${t}</span>
          <span class="plg">${c}</span>
          <span class="msg">${r}</span>
        </div>`}).join("")}async function I(){try{let i=await fetch(`/admin/plugins/console?since=${o}`,{credentials:"same-origin"});if(!i.ok)return;let n=await i.json();if(!Array.isArray(n.events)||n.events.length===0)return;for(T.unshift(...n.events);T.length>C;)T.pop();o=n.latest_seq||o,E()}catch{}}function y(){S||(S=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:I}))}async function g(){let i=document.getElementById("pluginsList");if(i)try{let n=await csrfFetch("/admin/plugins/list");if(!n.ok)throw new Error(`HTTP ${n.status}`);let e=await n.json(),u=e.plugins||[];if(R(e.upload_allowed!==!1),u.length===0){i.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",_([]);return}let r=window.AdminPluginSettings.openPanels(i);i.innerHTML=u.map(A).join(""),w(i),window.AdminPluginSettings.reopen(i,r),_(u)}catch(n){console.error("Failed to load plugins:",n),i.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function R(i){let n=document.getElementById("pluginsUploadBtn");n&&(n.disabled=!i,n.toggleAttribute("data-upload-disabled",!i),n.textContent=ServerI18n.t(i?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),i?n.removeAttribute("title"):n.title="ALLOW_PLUGIN_UPLOAD")}function _(i){let n=i.length,e=i.filter(s=>s.enabled).length,u=n-e,r=i.map(s=>s.priority).filter(s=>typeof s=="number"),c=r.length?Math.round(r.reduce((s,l)=>s+l,0)/r.length):null,t=(s,l)=>{document.querySelectorAll(`[data-plugins-stat="${s}"]`).forEach(h=>{h.textContent=l})};t("loaded",n),t("running",e),t("paused",u),t("priority",c??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(s=>{s.textContent=n})}function A(i){let{name:n,version:e,description:u,priority:r,enabled:c,is_user:t,file:s,has_settings:l}=i,h=window.AdminPluginSettings.panelId(n),q=l?`<button type="button" class="admin-ui-action admin-plugins-settings-btn"
            data-plugin-name="${m(n)}" aria-expanded="false" aria-controls="${m(h)}">${ServerI18n.t("pluginsSettingsBtn")}</button>`:"",B=l?`<div class="admin-plugins-settings" id="${m(h)}" data-plugin-name="${m(n)}" hidden></div>`:"",P=`plugin-toggle-${n}`,K=x(r),J=d(r),re=N(i),z=t&&s?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${m(s)}"
            data-plugin-name="${m(n)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${m(n)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${m(n)}">
          <span class="admin-plugins-dot ${c?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${m(n)}</div>
            ${u?`<div class="desc">${m(u)}</div>`:""}
            ${q}
          </div>
          <span class="admin-plugins-ver">${e?"v"+m(e):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${K}">${r??"\u2014"}${J?" \xB7 "+J:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${b(re)}">${re}</span>
          <div class="admin-plugins-toggle-cell">
            ${z}
            <label class="admin-plugins-switch" for="${P}">
              <input type="checkbox" id="${P}" role="switch"
                aria-checked="${!!c}" aria-label="Toggle plugin ${m(n)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${m(n)}"
                ${c?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
        ${B}
      `}async function $(i,n){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:i}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:n}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let u=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:n})}),r=await u.json().catch(()=>({}));if(!u.ok){showToast(r.error||ServerI18n.t("pluginsToastRemoveFailed",{status:u.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:i}),!0),await g()}catch(u){showToast(ServerI18n.t("pluginsToastNetError",{msg:u.message||""}),!1)}}function N(i){let n=i.file||i.path||i.source||"";if(typeof n=="string"){if(n.endsWith(".py"))return"PY";if(n.endsWith(".js"))return"JS"}return(i.language||"PY").toUpperCase()}function x(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function b(i){return i==="JS"?"is-cyan":i==="PY"?"is-warn":"is-muted"}function d(i){return i==null?"":i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL"}function w(i){i.querySelectorAll(".plugin-toggle").forEach(n=>{n.addEventListener("change",async function(){let e=this.dataset.pluginName,u=this.checked;await f(e,u,this)})}),i.querySelectorAll(".admin-plugins-settings-btn").forEach(n=>{n.addEventListener("click",function(){window.AdminPluginSettings.toggle(this)})}),i.querySelectorAll(".plugin-uninstall").forEach(n=>{n.addEventListener("click",function(){$(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function f(i,n,e){let u=n?"/admin/plugins/enable":"/admin/plugins/disable";try{let r=await csrfFetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})});if(!r.ok){let c=await r.json().catch(()=>({}));throw new Error(c.error||`HTTP ${r.status}`)}showToast(n?ServerI18n.t("pluginEnabled").replace("{name}",i):ServerI18n.t("pluginDisabled").replace("{name}",i),!0)}catch(r){console.error(`Failed to ${n?"enable":"disable"} plugin:`,r),showToast(r.message||ServerI18n.t("operationFailed"),!1),e&&(e.checked=!n)}}async function a(){let i=document.getElementById("pluginsReloadBtn");i&&(i.disabled=!0);try{let n=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!n.ok){let e=await n.json().catch(()=>({}));throw new Error(e.error||`HTTP ${n.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await g()}catch(n){console.error("Failed to reload plugins:",n),showToast(n.message||ServerI18n.t("reloadFailed"),!1)}finally{i&&(i.disabled=!1)}}})})()});var Ut=Se(()=>{(function(){"use strict";let m=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},p={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},o=null,S=null;function F(){return o||(o=document.createElement("div"),o.className="admin-pu-backdrop",o.hidden=!0,o.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(o),o.addEventListener("click",a=>{(a.target.matches("[data-pu-close]")||a.target===o)&&f()}),o)}function T(a){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((n,e)=>{let u=e+1,r=u<a,t=r?"is-done":u===a?"is-active":"";return(e>0?`<span class="admin-pu-step-line ${r?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${t}">
          <span class="circle">${r?"\u2713":u}</span>
          <span class="label">${n}</span>
        </div>`}).join("")}function C(a,i){S.step=a;let n=o.querySelector("[data-pu-steps]");n&&(n.innerHTML=T(a));let e=o.querySelector("[data-pu-body]");e&&(e.innerHTML=i)}function L(a){let i=a==="error-type"?ServerI18n.t("pluginsUploadErrorType"):a==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):a==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):a==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),n=(a||"").startsWith("error")?"\u2715":a==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(a||"").startsWith("error")?"is-error":a==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${n}</div>
          <div class="admin-pu-dropzone-msg">${m(i)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function H(){let a=o.querySelector("[data-pu-dropzone]"),i=o.querySelector("[data-pu-file]"),n=o.querySelector("[data-pu-browse]");n&&n.addEventListener("click",()=>i&&i.click()),i&&i.addEventListener("change",()=>{i.files&&i.files[0]&&E(i.files[0])}),a&&(a.addEventListener("click",()=>i&&i.click()),a.addEventListener("dragover",e=>{e.preventDefault(),a.classList.add("is-over")}),a.addEventListener("dragleave",()=>a.classList.remove("is-over")),a.addEventListener("drop",e=>{e.preventDefault(),a.classList.remove("is-over");let u=e.dataTransfer&&e.dataTransfer.files;if(!(!u||u.length===0)){if(u.length>1){C(1,L("error-multi")),H();return}E(u[0])}}))}function E(a){if(!a.name.match(/\.py$/i)){C(1,L("error-type")),H();return}if(a.size>256*1024){C(1,L("error-size")),H();return}S.file=a,C(2,I(a.name)),y(a)}function I(a){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${m(a)}</div>
      </div>`}async function y(a){try{let i=new FormData;i.append("file",a);let n=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:i}),e=await n.json().catch(()=>({}));if(!n.ok&&!e.validation){window.showToast?.(e.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:n.status}),!1),C(1,L()),H();return}S.manifest=e.manifest||{},S.validation=e.validation||{},S.filename=e.filename||a.name,g(S)}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),C(1,L()),H()}}function g(a){let i=a.manifest||{},n=a.validation||{},e="";if(!n.syntax_ok)e=R(n.syntax_err,a);else if(Object.keys(i).length===0)e=_(a);else{let u=(n.deps||[]).some(r=>r.status==="missing");e=N(i,n,a,u)}C(2,`<div class="admin-pu-step2">${e}</div>`),x()}function R(a,i){let n=a&&a.line?a.line:"?",e=a&&a.msg?a.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${n}</span>
        </div>
        <pre class="admin-pu-syntax-body">${m(`>>> ${i.filename}
${e}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function _(a){return`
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
      </footer>`}function A(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function $(a){if(a==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let i=A(a),n=a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${i}">${a} \xB7 ${n}</span>`}function N(a,i,n,e){let u=a.name||n.filename.replace(/\.(py|js)$/i,""),r=a.version?`v${m(a.version)}`:"\u2014",c=a.author?`@${m(a.author.replace(/^@/,""))}`:"\u2014",t=a.description||ServerI18n.t("pluginsUploadNoDescription"),s="PY",l="is-warn",h=Array.isArray(a.permissions)?a.permissions:[],q=Object.keys(p).map(re=>{let z=h.includes(re);return`
        <div class="admin-pu-perm-row ${z?"is-req":"is-not"}">
          <span class="dot">${z?"\u25CF":"\u25CB"}</span>
          <span class="key">${m(re)}</span>
          <span class="label">${m(ServerI18n.t(p[re]))}</span>
        </div>`}).join(""),B=i.deps||[],P=B.map(re=>{let z=re.status==="ok"?"is-ok":re.status==="warn"?"is-warn":"is-err",M=re.status==="ok"?"\u2713":re.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${z}">
          <span class="dot">${M}</span>
          <span class="name">${m(re.name)}</span>
          <span class="note">${m(re.note||"")}</span>
        </div>`}).join(""),K=i.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${m(u)}</span>`})}
      </div>`:"",J=B.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${P}</div>
      </section>`;return`
      ${K}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${m(u)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${r}</span>
          <span class="author">${c}</span>
          <span class="admin-ui-pill admin-pu-pill ${l}" style="margin-left:auto">${s}</span>
        </div>
        <div class="admin-pu-manifest-desc">${m(t)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${$(a.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${q}</div>
        </section>
        ${J}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${e?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${e?"disabled":""} data-pu-confirm>${e?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function x(){let a=o.querySelector("[data-pu-back]");a&&a.addEventListener("click",()=>{S.file=null,S.manifest=null,S.validation=null,C(1,L()),H()});let i=o.querySelector("[data-pu-confirm]");i&&i.addEventListener("click",()=>b());let n=o.querySelector("[data-pu-no-manifest-ack]");n&&i&&n.addEventListener("change",()=>{i.disabled=!n.checked})}function b(){let a=S.manifest||{},i=a.name||(S.filename||"").replace(/\.(py|js)$/i,""),n=a.version?`v${m(a.version)}`:"\u2014",e=Array.isArray(a.permissions)?a.permissions:[],u=e.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:e.map(t=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${m(t)}</span></div>`).join("");C(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${m(i)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${n}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${u}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${m(S.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:a.priority!=null?a.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let r=o.querySelector("[data-pu-install]");r&&r.addEventListener("click",d);let c=o.querySelector("[data-pu-back]");c&&c.addEventListener("click",()=>g(S))}async function d(){C(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let a=new FormData;a.append("file",S.file);let i=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:a}),n=await i.json().catch(()=>({}));if(!i.ok){window.showToast?.(n.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:i.status}),!1),g(S);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:n.name||S.filename}),!0),f();let e=document.getElementById("pluginsReloadBtn");e&&e.click()}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),g(S)}}function w(){F(),S={step:1,file:null,manifest:null,validation:null,filename:null},C(1,L()),H(),o.hidden=!1,document.body.classList.add("admin-pu-open")}function f(){o&&(o.hidden=!0,document.body.classList.remove("admin-pu-open"),S=null)}window.AdminPluginUpload={open:w,close:f},document.addEventListener("click",a=>{let i=a.target.closest("#pluginsUploadBtn");i&&!i.disabled&&(a.preventDefault(),w())})})()});var Kt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function p(r){var c=Math.max(0,Math.min(10,Number(r)||0));if(c===0)return ServerI18n.t("whBackoffNone");for(var t=[],s=0;s<c;s++)t.push(String(Math.pow(2,s)));return ServerI18n.t("whBackoffValue",{list:t.join(ServerI18n.t("whListSep"))})}let o="sec-webhooks",S=12e3,F=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function T(r,c){return r?r.length>c?r.slice(0,c)+"\u2026":r:""}function C(r){if(!r)return"\u2014";try{let c=new Date(r),t=Math.max(0,(Date.now()-c.getTime())/1e3);return t<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(t)}):t<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(t/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(t/86400)})}catch{return"\u2014"}}function L(r){if(!r)return"\u2014";try{return new URL(r).hostname}catch{return T(r,30)}}function H(r){return r==="active"?"is-success":r==="degraded"?"is-warn":"is-muted"}let E={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:F,eventCatalogLoaded:!1};function I(){let r=document.getElementById("settings-grid");!r||document.getElementById(o)||(r.insertAdjacentHTML("beforeend",`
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
    `),y())}function y(){let r=document.getElementById(o);if(!r)return;let c=document.getElementById("wh-register-form");c&&c.addEventListener("submit",async s=>{s.preventDefault();let l=document.getElementById("wh-url").value.trim();if(!l)return;let h=Array.from(c.querySelectorAll('input[name="wh-event"]:checked')).map(K=>K.value);if(h.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let q=document.getElementById("wh-format").value,B=document.getElementById("wh-secret").value.trim(),P={url:l,events:h,format:q};B&&(P.secret=B);try{let K=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(P)}),J=await K.json();K.ok&&J.hook_id?(showToast(ServerI18n.t("webhookRegistered")),c.reset(),N(),c.hidden=!0,await g()):showToast(J.error||ServerI18n.t("registrationFailed"),!1)}catch(K){console.error("Webhook register error:",K),showToast(ServerI18n.t("registrationFailed"),!1)}});async function t(s){let l=r.querySelector("[data-wh-try-result]"),h=document.getElementById("wh-url").value.trim(),q=Array.from(c.querySelectorAll('input[name="wh-event"]:checked')).map(K=>K.value);if(!h){document.getElementById("wh-url").focus();return}if(q.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let B={url:h,events:q,format:document.getElementById("wh-format").value},P=document.getElementById("wh-secret").value.trim();P&&(B.secret=P),s.disabled=!0,l.hidden=!1,l.dataset.state="pending",l.textContent=ServerI18n.t("webhooksTrySending");try{let K=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(B)}),J=await K.json().catch(()=>({}));if(K.ok&&J.ok)l.dataset.state="ok",l.textContent=ServerI18n.t("webhooksTryOk",{status:J.status});else{l.dataset.state="fail";let re=J.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):J.error||"";l.textContent=ServerI18n.t("webhooksTryFail",{reason:re})}}catch(K){l.dataset.state="fail",l.textContent=ServerI18n.t("webhooksTryFail",{reason:String(K&&K.message||K)})}finally{s.disabled=!1}}r.addEventListener("click",s=>{if(s.target.closest("[data-wh-action='show-add']")){c&&(c.hidden=!1);return}if(s.target.closest("[data-wh-action='hide-add']")){c&&(c.hidden=!0);return}let q=s.target.closest("[data-wh-action='try']");if(q){t(q);return}let B=s.target.closest("[data-wh-log-filter]");if(B){E.deliveryFilter=B.dataset.whLogFilter,r.querySelectorAll("[data-wh-log-filter]").forEach(k=>{k.classList.toggle("is-active",k.dataset.whLogFilter===E.deliveryFilter)}),f();return}let P=s.target.closest("[data-wh-action='test']");if(P){s.stopPropagation(),n(P.dataset.whHookId);return}let K=s.target.closest("[data-wh-action='settings']");if(K){s.stopPropagation(),a(K.dataset.whHookId);return}if(s.target.closest("[data-wh-action='close-detail']")){E.selectedHookId=null,i(),d();return}let re=s.target.closest("[data-wh-action='detail-ping']");if(re){n(re.dataset.whHookId);return}let z=s.target.closest("[data-wh-action='detail-toggle']");if(z){e(z.dataset.whHookId,z.dataset.whNextEnabled==="1");return}let M=s.target.closest("[data-wh-action='detail-delete']");if(M){u(M.dataset.whHookId);return}let v=s.target.closest("[data-wh-hook-row]");if(v&&!s.target.closest("button")){a(v.dataset.whHookId);return}}),E.stopPoll||(E.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(o)},intervalMs:S,tick:g}))}async function g(){await A(),await Promise.all([R(),_()]),x(),d(),f(),i()}async function R(){try{let c=await(await csrfFetch("/admin/webhooks/list")).json();E.hooks=Array.isArray(c.webhooks)?c.webhooks:[]}catch{E.hooks=[]}}async function _(){try{let r=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!r.ok)return;let c=await r.json();E.deliveries=Array.isArray(c.deliveries)?c.deliveries:[],E.stats=c.stats||null}catch{}}async function A(){if(!E.eventCatalogLoaded)try{let r=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(r.ok){let c=await r.json(),t=Array.isArray(c.events)?c.events:[];t.length&&(E.eventCatalog=t)}}catch{}finally{E.eventCatalogLoaded=!0,N()}}function $(r){let c=r&&r.slug?String(r.slug):"";if(r&&r.labelKey){let q=ServerI18n.t(r.labelKey);return{slug:c,label:q?q+" \xB7 "+c:c,title:q}}let t=r&&r.zh?String(r.zh):"",s=r&&r.en?String(r.en):"",l=window.ServerI18n&&ServerI18n.currentLang||"zh",h=(r&&r[l]?String(r[l]):"")||s||t;return{slug:c,label:h?h+" \xB7 "+c:c,title:t&&s?t+" \xB7 "+s:t||s}}function N(){let r=document.querySelector("[data-wh-register-events]");r&&(r.innerHTML=E.eventCatalog.map(function(c){let t=$(c);if(!t.slug)return"";let s=t.slug==="on_danmu"?" checked":"";return'<label title="'+m(t.title)+'"><input type="checkbox" name="wh-event" value="'+m(t.slug)+'"'+s+" /> "+m(t.label)+"</label>"}).join(""))}function x(){let r=document.querySelector("[data-wh-stats]");if(!r)return;let c=E.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};r.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${c.endpoints_enabled} / ${c.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${c.deliveries_24h.toLocaleString?c.deliveries_24h.toLocaleString():c.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${c.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${c.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:b()})}</div>
        <div class="v" style="color:${c.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${c.dropped_24h}</div>
      </div>`}function b(){return E.hooks.length&&E.hooks[0].retry_count||3}function d(){let r=document.getElementById("wh-list"),c=document.querySelector("[data-wh-count]");if(r){if(c&&(c.textContent=String(E.hooks.length)),E.hooks.length===0){r.innerHTML="";let t=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let s=document.getElementById("wh-register-form");s&&(s.hidden=!1),document.getElementById("wh-url")?.focus()}});t.dataset.emptyKind="webhooks",r.appendChild(t);return}r.innerHTML=E.hooks.map(w).join("")}}function w(r){let c=m(r.id||""),t=Number(r.success_count)||0,s=Number(r.fail_count)||0,l=t+s,h=l>0?Math.round(t/l*1e3)/10:100,q=r.enabled!==!1,B=Number(r.last_status)||null,P=q?B&&B>=400||r.last_error?"degraded":"active":"paused",K=P==="active"?"var(--hud-lime)":P==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",J=P==="active"?"ACTIVE":P==="degraded"?"DEGRADED":"PAUSED",re=E.selectedHookId===r.id?" is-selected":"",z=H(P),M=(r.events||[]).map(function(k){return'<span class="admin-ui-pill admin-wh-evt-chip">'+m(k)+"</span>"}).join(""),v=r.last_error?'<div class="admin-wh-card-warn">\u26A0 '+m(T(r.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${re}" data-wh-hook-row data-wh-hook-id="${c}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${K};box-shadow:${q?"0 0 6px "+K:"none"}"></span>
          <span class="name">${m(L(r.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${z}">${J}</span>
          <span class="last">last \xB7 ${m(C(r.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${m(r.url)}</div>
        <div class="admin-wh-card-events">${M}</div>
        ${v}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${h}%;background:${K}"></div></div>
            <span class="pct" style="color:${K}">${h}%</span>
          </div>
          <span class="counter ok">\u2713 ${t.toLocaleString()}</span>
          <span class="counter ${s>0?"fail":"fail-zero"}">\u2717 ${s}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${c}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${c}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function f(){let r=document.getElementById("wh-log-list");if(!r)return;let c=E.deliveries.filter(function(t){return E.deliveryFilter==="all"?!0:E.deliveryFilter==="failed"?!t.ok:E.deliveryFilter==="2xx"?t.code&&t.code>=200&&t.code<300:E.deliveryFilter==="5xx"?t.code&&t.code>=500:!0});if(c.length===0){r.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}r.innerHTML=c.map(function(t){let s=t.ts?new Date(t.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",l=t.code?String(t.code):"\u2014",h=t.ok?"var(--hud-lime)":"var(--hud-crimson)",q=t.duration_ms?t.duration_ms>=1e3?(t.duration_ms/1e3).toFixed(1)+"s":t.duration_ms+"ms":"\u2014",B=t.ok?"var(--color-text-strong)":"var(--hud-amber)",P=m(L(t.hook_url||"")),K=(t.retries||0)===0?"\u2014":"\xD7"+t.retries,J=(t.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${t.dropped?" is-dropped":""}">
          <span class="time">${m(s)}</span>
          <span class="code" style="color:${h};border-color:${h}55;background:${h}15;">${l}</span>
          <span class="dur" style="color:${B}">${m(q)}</span>
          <span class="ep">${P}</span>
          <span class="evt">${m(t.event||"")}</span>
          <span class="retry" style="color:${J}">${K}</span>
        </div>`}).join("")}function a(r){E.selectedHookId=r,d(),i()}function i(){let r=document.querySelector("[data-wh-detail]");if(!r)return;let c=E.hooks.find(function(P){return P.id===E.selectedHookId});if(!c){r.hidden=!0,r.innerHTML="";return}r.hidden=!1;let t=c.enabled!==!1,s=Number(c.last_status)||null,l=t?s&&s>=400||c.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",h=new Set(c.events||[]),q=E.eventCatalog.map(function(P){let K=$(P),J=h.has(K.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(J?"is-active is-on":"")+'" title="'+m(K.title)+'"><span aria-hidden="true">'+(J?"\u2713":"\u25CB")+"</span><span>"+m(K.label)+"</span></label>"}).join(""),B={event:c.events&&c.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:c.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};r.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+l+";box-shadow:0 0 6px "+l+'"></span><span class="name">'+m(L(c.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+q+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">'+ServerI18n.t("whMaxRetries")+'</span><span class="v">'+(c.retry_count!=null?c.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whBackoff")+'</span><span class="v">'+p(c.retry_count!=null?c.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whTimeout")+'</span><span class="v">'+ServerI18n.t("whTimeoutValue",{n:10})+'</span></div><div><span class="k">'+ServerI18n.t("whHmacSign")+'</span><span class="v" style="color: var(--color-ink-success)">'+(c.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+m(JSON.stringify(B,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+m(c.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+m(c.id)+'" data-wh-next-enabled="'+(t?"0":"1")+'">'+(t?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+m(c.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function n(r){if(r)try{let c=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r})}),t=await c.json();c.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(t.error||ServerI18n.t("testFailed"),!1),setTimeout(g,1500)}catch(c){console.error("Webhook test error:",c),showToast(ServerI18n.t("testFailed"),!1)}}async function e(r,c){if(r)try{let t=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r,enabled:c})}),s=await t.json();if(!t.ok){showToast(s.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let l=E.hooks.find(function(h){return h.id===r});l&&(l.enabled=s.enabled),showToast(s.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),x(),d(),i()}catch(t){console.error("Webhook toggle error:",t),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function u(r){if(!(!r||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let t=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r})}),s=await t.json();t.ok?(showToast(ServerI18n.t("webhookDeleted")),E.selectedHookId===r&&(E.selectedHookId=null),g()):showToast(s.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("Webhook delete error:",t),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="system"&&r.leaf==="integrations"&&I()})})()});var Wt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let p="sec-sounds",o=null,S=[],F=[];async function T(){try{let d=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!d.ok)throw new Error(await d.text());let w=await d.json();S=w.sounds||[],F=w.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",S.length||"")}catch(d){console.error("Failed to fetch sounds:",d),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),S=[],F=[]}}async function C(d,w){let f=new FormData;f.append("file",d),f.append("name",w);let a=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:f}),i=await a.json();if(!a.ok)throw new Error(i.error||"Upload failed");return i}async function L(d){let w=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:d})}),f=await w.json();if(!w.ok)throw new Error(f.error||"Delete failed");return f}async function H(d){let w=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}),f=await w.json();if(!w.ok)throw new Error(f.error||"Failed to add rule");return f}async function E(d){let w=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:d})}),f=await w.json();if(!w.ok)throw new Error(f.error||"Failed to delete rule");return f}function I(){let d=document.getElementById("soundsList");if(d){if(S.length===0){d.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});w.dataset.emptyKind="sounds",w.style.gridColumn="1 / -1",d.appendChild(w);return}d.innerHTML=S.map(function(a){var i=m(a.name),n=Math.round((a.volume!=null?a.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+m(a.name)+'"><div class="name" title="'+i+'">'+i+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+m(a.name)+'" min="0" max="100" step="1" value="'+n+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+m(a.name)+'" style="min-width:32px;text-align:right">'+n+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+m(a.name)+'">'+m(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+m(a.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),d.querySelectorAll(".sound-play-btn").forEach(function(a){a.addEventListener("click",function(){var i=a.dataset.name,n=S.find(function(e){return e.name===i});n&&(o&&(o.pause(),o=null),o=new Audio(n.url),o.volume=.5,o.play().catch(function(e){console.warn("Audio preview failed:",e)}))})}),d.querySelectorAll(".sound-delete-btn").forEach(function(a){a.addEventListener("click",async function(){var i=a.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await L(i),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",i),!0),await T(),I(),g()}catch(e){window.showToast(e.message,!1)}})});var f={};d.querySelectorAll(".sound-volume-slider").forEach(function(a){var i=a.dataset.name,n=d.querySelector('.sound-volume-label[data-name="'+CSS.escape(i)+'"]');a.addEventListener("input",function(){n&&(n.textContent=a.value+"%"),clearTimeout(f[i]),f[i]=setTimeout(function(){y(i,Number(a.value)/100)},300)}),a.addEventListener("change",function(){clearTimeout(f[i]),y(i,Number(a.value)/100)})})}}async function y(d,w){try{var f=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(d)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:w})}),a=await f.json();if(!f.ok){window.showToast(a.error||"Volume update failed",!1);return}var i=S.find(function(n){return n.name===d});i&&(i.volume=w),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(w*100)}),!0)}catch(n){console.warn("[admin-sounds] volume save failed:",n),window.showToast("Network error",!1)}}function g(){let d=document.getElementById("ruleSoundName");if(!d)return;let w=d.value;if(d.innerHTML="",S.length===0){let f=document.createElement("option");f.value="",f.textContent=ServerI18n.t("noSoundsAvailable"),f.disabled=!0,d.appendChild(f);return}S.forEach(f=>{let a=document.createElement("option");a.value=f.name,a.textContent=f.name,d.appendChild(a)}),w&&[...d.options].some(f=>f.value===w)&&(d.value=w)}function R(){let d=document.getElementById("rulesList");if(d){if(F.length===0){d.innerHTML="";var w=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});w.dataset.emptyKind="sound-rules",d.appendChild(w);return}d.innerHTML=F.map(function(f){var a=f.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):f.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",f.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",f.trigger_value),i=Math.round((f.volume!=null?f.volume:1)*100),n=ServerI18n.t("soundDetailLine").replace("{sound}",f.sound_name).replace("{vol}",i).replace("{cd}",f.cooldown!=null?f.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+m(String(f.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+m(a)+'</div><div class="admin-sounds-rule-detail">'+m(n)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+m(String(f.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),d.querySelectorAll(".sound-rule-del-btn").forEach(function(f){f.addEventListener("click",async function(){try{await E(f.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await T(),R()}catch(a){window.showToast(a.message,!1)}})})}}function _(){let d=document.getElementById("soundUploadBtn");d&&d.addEventListener("click",async()=>{let w=document.getElementById("soundFileInput"),f=document.getElementById("soundNameInput"),a=w.files[0];if(!a){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let i=f.value.trim();if(!i){window.showToast(ServerI18n.t("enterSoundName"),!1);return}d.disabled=!0,d.textContent=ServerI18n.t("uploadingStatus");try{await C(a,i),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",i),!0),w.value="",f.value="",await T(),I(),g()}catch(n){window.showToast(n.message,!1)}finally{d.disabled=!1,d.textContent=ServerI18n.t("soundsUploadIdle")}})}function A(){let d=document.getElementById("addRuleBtn");d&&d.addEventListener("click",async()=>{let w=document.getElementById("ruleTriggerType").value,f=document.getElementById("ruleTriggerValue").value.trim(),a=document.getElementById("ruleSoundName").value,i=document.getElementById("ruleVolume"),n=document.getElementById("ruleCooldown");if(w!=="all"&&!f){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!a){window.showToast(ServerI18n.t("selectSound"),!1);return}let e=parseInt(i.value,10)/100,u=parseInt(n.value,10)||0,r={trigger_type:w,trigger_value:w==="all"?"":f,sound_name:a,volume:Math.max(0,Math.min(1,e)),cooldown:Math.max(0,u)};d.disabled=!0;try{await H(r),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await T(),R()}catch(c){window.showToast(c.message,!1)}finally{d.disabled=!1}})}function $(){let d=document.getElementById("ruleTriggerType"),w=document.getElementById("ruleTriggerValue");if(!d||!w)return;function f(){d.value==="all"?(w.disabled=!0,w.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),w.value=""):d.value==="keyword"?(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):d.value==="effect"&&(w.disabled=!1,w.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}d.addEventListener("change",f),f()}function N(){let d=document.getElementById("ruleVolume"),w=document.getElementById("ruleVolumeLabel");!d||!w||d.addEventListener("input",()=>{w.textContent=d.value+"%"})}function x(){return`
      <div id="${p}" class="admin-sounds-page hud-page-stack lg:col-span-2" data-tpl="B">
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
                  <input type="text" id="soundNameInput" placeholder="${m(ServerI18n.t("soundNamePlaceholder"))}" maxlength="100" class="admin-ui-input" />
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
                    <option value="keyword">${m(ServerI18n.t("triggerTypeKeyword"))}</option>
                    <option value="effect">${m(ServerI18n.t("triggerTypeEffect"))}</option>
                    <option value="all">${m(ServerI18n.t("triggerTypeAll"))}</option>
                  </select>
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerValue")}</span>
                  <input type="text" id="ruleTriggerValue" placeholder="${m(ServerI18n.t("triggerValueKeywordPlaceholder"))}" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field admin-sounds-form-full">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlSound")}</span>
                  <select id="ruleSoundName" class="admin-ui-select">
                    <option value="" disabled>${m(ServerI18n.t("soundLoading"))}</option>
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
    `}async function b(){let d=document.getElementById("assets-grid");if(!(!d||document.getElementById(p))){if(d.insertAdjacentHTML("beforeend",x()),window.AdminSkeletons){let w=document.getElementById("soundsList");w&&(w.innerHTML="",w.appendChild(window.AdminSkeletons.listRows({rows:3})));let f=document.getElementById("rulesList");f&&(f.innerHTML="",f.appendChild(window.AdminSkeletons.listRows({rows:3})))}await T(),I(),g(),R(),_(),A(),$(),N()}}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="assets"&&b()})})()});var Gt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let p=/^[a-zA-Z0-9_]{1,32}$/,o=".png,.gif,.webp",S="sec-emojis",F=[];function T(){return`
      <div id="${S}" class="admin-emojis-page admin-em-v4 hud-page-stack lg:col-span-2" data-tpl="B">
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
    `}function C(x){let b=":"+x.name+":",d=Number(x.used)||0,w=d>0?ServerI18n.t("emojisUsedCount",{n:d}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+E(x.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+E(x.url)+'" alt="'+E(b)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+m(b)+'</div><div class="admin-em-v4__tile-meta">'+m(w)+'</div><span class="admin-em-v4__tile-dot" aria-label="'+ServerI18n.t("enabled")+'"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+E(b)+'" title="'+E(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+E(x.name)+'" title="'+E(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function L(x){let b=document.querySelector("[data-em-quota-label]"),d=document.querySelector("[data-em-quota-fill]");if(!b||!d)return;let w=x.length,f=100;b.textContent=ServerI18n.t("emojisQuotaUsed",{n:w,max:f}),d.style.width=Math.min(100,w/f*100)+"%"}function H(x){let b=document.querySelector("[data-em-preview-body]");if(!b)return;if(!x||x.length===0){b.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let w=x.slice(0,3).map(f=>`<span class="admin-em-v4__preview-pair"><code>:${m(f.name)}:</code> \u2192 <img src="${E(f.url)}" alt=":${E(f.name)}:" /></span>`);b.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:w.join(" \xB7 ")})}function E(x){return m(x)}function I(x){var b=document.getElementById("emojiGrid"),d=document.getElementById("emojiCount");b&&(!x||x.length===0?(window.AdminEmpty?(b.innerHTML="",b.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var w=document.getElementById("emojiFileInput");w&&w.click()}}))):b.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("noEmojisUploaded"))+"</div>",d&&(d.textContent="0")):(b.innerHTML=x.map(C).join(""),d&&(d.textContent=String(x.length))),L(F),H(F))}function y(){var x=document.getElementById("emojiGrid");if(x)if(window.AdminSkeletons){x.innerHTML="";for(var b=0;b<8;b++){var d=document.createElement("div");d.className="admin-em-v4__tile admin-em-v4__tile--skel";var w=document.createElement("div");w.className="admin-em-v4__tile-thumb";var f=document.createElement("div");f.className="admin-skel",f.style.width="100%",f.style.height="100%",w.appendChild(f),d.appendChild(w);var a=document.createElement("div");a.className="admin-skel admin-skel-bar",a.style.width="60%",a.style.height="8px",a.style.margin="6px auto",d.appendChild(a),x.appendChild(d)}}else x.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadingEmojis"))+"</div>"}async function g(){try{var x=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!x.ok)throw new Error("HTTP "+x.status);var b=await x.json();F=b.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",F.length||""),R()}catch(w){console.error("[admin-emojis] fetch failed:",w);var d=document.getElementById("emojiGrid");d&&(d.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function R(){var x=document.getElementById("emojiSearchInput"),b=(x&&x.value||"").trim().toLowerCase(),d=b?F.filter(function(w){return(w.name||"").toLowerCase().includes(b)}):F;I(d)}async function _(){var x=document.getElementById("emojiNameInput"),b=document.getElementById("emojiFileInput"),d=document.getElementById("emojiUploadBtn");if(!(!x||!b||!d)){var w=x.value.trim(),f=b.files&&b.files[0];if(!w){showToast(ServerI18n.t("emojiNameRequired"),!1),x.focus();return}if(!p.test(w)){showToast(ServerI18n.t("emojiNameInvalid"),!1),x.focus();return}if(!f){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var a=f.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(a)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}d.disabled=!0,d.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("name",w),i.append("emojifile",f);var n=await csrfFetch("/admin/emojis/upload",{method:"POST",body:i}),e=await n.json();n.ok?(showToast(e.message||ServerI18n.t("emojiUploadFallback")),x.value="",b.value="",await g()):showToast(e.error||ServerI18n.t("uploadFailed"),!1)}catch(u){console.error("[admin-emojis] upload error:",u),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{d.disabled=!1,d.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function A(x){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",x),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var d=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:x})}),w=await d.json();d.ok?(showToast(w.message||ServerI18n.t("emojiDeleteFallback")),await g()):showToast(w.error||ServerI18n.t("deleteFailed"),!1)}catch(f){console.error("[admin-emojis] delete error:",f),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function $(x){return window.AdminUtils.copyText(x,ServerI18n.t("copiedLabel").replace("{label}",x))}function N(){var x=document.getElementById("assets-grid");if(!(!x||document.getElementById(S))){x.insertAdjacentHTML("beforeend",T());var b=document.getElementById("emojiUploadBtn");b&&b.addEventListener("click",_);var d=document.getElementById("emojiNameInput");d&&d.addEventListener("keydown",function(n){n.key==="Enter"&&(n.preventDefault(),_())});var w=document.getElementById("emojiSearchInput");w&&w.addEventListener("input",R);var f=document.getElementById("emojiGrid");f&&f.addEventListener("click",function(n){var e=n.target.closest(".emoji-copy-btn");if(e){$(e.dataset.label);return}var u=n.target.closest(".emoji-delete-btn");u&&A(u.dataset.name)});var a=document.querySelector("[data-em-dropzone]"),i=document.getElementById("emojiFileInput");a&&i&&(["dragenter","dragover"].forEach(function(n){a.addEventListener(n,function(e){e.preventDefault(),a.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(n){a.addEventListener(n,function(e){e.preventDefault(),a.classList.remove("is-dragover")})}),a.addEventListener("drop",function(n){var e=n.dataTransfer&&n.dataTransfer.files&&n.dataTransfer.files[0];if(e){var u=new DataTransfer;u.items.add(e),i.files=u.files;var r=document.getElementById("emojiNameInput");if(r&&!r.value){var c=e.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");r.value=c.slice(0,32),r.focus()}a.classList.add("is-dropping"),setTimeout(function(){a.classList.remove("is-dropping")},1200)}})),y(),g()}}document.addEventListener("admin-route-mount",({detail:x})=>{x.route==="assets"&&N()})})()});var zt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml,p="sec-stickers",o=["png","gif","webp"],S=".gif,.png,.webp",F="__all__",T=[],C=[],L=F;function H(w){return m(w)}function E(){var w=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,f=w?`
          <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("stickersAddLabel")}</div>
          <div class="admin-stickers-upload">
            <label class="admin-stickers-field">
              <span class="admin-ui-monolabel">${ServerI18n.t("stickersFileHint")}</span>
              <input
                type="file"
                id="stickerFileInput"
                accept="${S}"
                class="admin-ui-input"
              />
            </label>
            <button id="stickerUploadBtn" type="button" class="admin-ui-action is-primary admin-sticker-action">${ServerI18n.t("stickersUploadBtn")}</button>
          </div>`:"";return`
      <div id="${p}" class="admin-stickers-page hud-page-stack lg:col-span-2" data-tpl="B">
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
            ${w?`<div class="admin-ui-card">${f}</div>`:""}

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
                ${window.AdminSkeletons?window.AdminSkeletons.html("statsTiles",{cols:4}):m(ServerI18n.t("loadingStickers"))}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}function I(w){return w===F?T.length:T.filter(function(f){return f.pack_id===w}).length}function y(){var w=document.getElementById("stickerPackList");if(w){var f='<button type="button" class="admin-stickers-pack'+(L===F?" is-active":"")+'" data-pack="'+F+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+I(F)+"</span></button>";C.forEach(function(a){var i=a.enabled?"is-success":"is-muted",n="admin-stickers-pack"+(a.id===L?" is-active":""),e=a.id==="default",u=e?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+H(a.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+H(a.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+H(a.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+H(a.id)+'" title="'+(a.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(a.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+H(a.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";f+='<div class="'+n+'" data-pack="'+H(a.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+H(a.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+i+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+m(a.name)+'</span><span class="admin-stickers-pack-count">'+I(a.id)+"</span></button>"+u+"</div>"}),w.innerHTML=f}}function g(w){var f=":"+w.name+":";return'<div class="admin-stickers-tile"><img src="'+H(w.url)+'" alt="'+H(f)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+H(f)+'">'+m(f)+"</span>"+(C.length>1?"<label>"+m(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+H(w.name)+'">'+C.map(a=>'<option value="'+H(a.id)+'"'+(a.id===w.pack_id?" selected":"")+">"+m(a.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+H(f)+'" title="'+H(ServerI18n.t("copyToClipboard"))+'">'+m(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+H(w.name)+'" title="'+H(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function R(){var w=document.getElementById("stickerGrid"),f=document.getElementById("stickerCount");if(w){var a=document.getElementById("stickerSearchInput"),i=(a&&a.value||"").trim().toLowerCase(),n=T.filter(function(u){return!(L!==F&&u.pack_id!==L||i&&!(u.name||"").toLowerCase().includes(i))});if(n.length===0){w.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});e.dataset.emptyKind="stickers",e.style.gridColumn="1 / -1",w.appendChild(e),f&&(f.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}w.innerHTML=n.map(g).join(""),f&&(f.textContent=ServerI18n.t("stickersItemCount",{n:n.length}))}}async function _(){var w=document.getElementById("stickerGrid");if(w)try{var[f,a]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!f.ok)throw new Error("HTTP "+f.status);T=(await f.json()).stickers||[],C=a.ok?(await a.json()).packs||[]:[],L!==F&&!C.some(function(i){return i.id===L})&&(L=F),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",C.length?ServerI18n.t("tabCountPacks",{n:C.length}):""),y(),R()}catch(i){console.error("[admin-stickers] fetch failed:",i),w.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function A(w,f){if(w==="select"){L=f,y(),R();return}if(w==="rename"){var a=C.find(function(B){return B.id===f}),i=prompt(ServerI18n.t("stickersPackNamePrompt"),a?a.name:"");if(!i)return;try{var n=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})}),e=await n.json();n.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await _()):window.showToast(e.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="toggle"){try{var u=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f)+"/toggle",{method:"POST"});u.ok&&await _()}catch{}return}if(w==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var r=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f),{method:"DELETE"}),c=await r.json();r.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),L===f&&(L=F),await _()):window.showToast(c.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(w==="up"||w==="down"){var t=C.slice().sort(function(B,P){return(B.order||0)-(P.order||0)}),s=t.findIndex(function(B){return B.id===f});if(s<0)return;var l=w==="up"?s-1:s+1;if(l<0||l>=t.length)return;var h=t[s],q=t[l];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(h.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:q.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(q.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:h.order||0})})]),await _()}catch{}}}async function $(){var w=prompt(ServerI18n.t("stickersNewPackPrompt"));if(w)try{var f=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:w})}),a=await f.json();f.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),L=a.pack&&a.pack.id?a.pack.id:L,await _()):window.showToast(a.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function N(){var w=document.getElementById("stickerFileInput"),f=document.getElementById("stickerUploadBtn");if(!(!w||!f)){var a=w.files&&w.files[0];if(!a){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var i=a.name.split(".").pop().toLowerCase();if(o.indexOf(i)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}f.disabled=!0;var n=f.textContent;f.textContent=ServerI18n.t("uploadingStatus");try{var e=new FormData;e.append("file",a),L&&L!==F&&e.append("pack_id",L);var u=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:e}),r=await u.json();u.ok?(window.showToast(r.message||ServerI18n.t("stickerUploadFallback")),w.value="",await _()):window.showToast(r.error||ServerI18n.t("uploadFailed"),!1)}catch(c){console.error("[admin-stickers] upload error:",c),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{f.disabled=!1,f.textContent=n}}}async function x(w){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",w),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var a=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(w),{method:"DELETE"}),i=await a.json();a.ok?(window.showToast(i.message||ServerI18n.t("stickerDeleteFallback")),await _()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(n){console.error("[admin-stickers] delete error:",n),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function b(w){return window.AdminUtils.copyText(w,ServerI18n.t("copiedLabel").replace("{label}",w))}function d(){var w=document.getElementById("assets-grid");if(!(!w||document.getElementById(p))){w.insertAdjacentHTML("beforeend",E());var f=document.getElementById("stickerUploadBtn");f&&f.addEventListener("click",N);var a=document.getElementById("stickerPackAddBtn");a&&a.addEventListener("click",$);var i=document.getElementById("stickerSearchInput");i&&i.addEventListener("input",R);var n=document.getElementById("stickerPackList");n&&n.addEventListener("click",function(u){var r=u.target.closest("[data-pack-action]");if(!r){var c=u.target.closest("[data-pack]");c&&A("select",c.dataset.pack);return}var t=r.dataset.packAction,s=r.dataset.packId;t==="select"&&!s&&(s=r.closest("[data-pack]")&&r.closest("[data-pack]").dataset.pack),A(t,s)});var e=document.getElementById("stickerGrid");e&&(e.addEventListener("change",async u=>{let r=u.target.closest("[data-move-sticker]");if(!r||r.disabled)return;r.disabled=!0;let c=r.dataset.moveSticker;try{let t=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(c)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:r.value})});if(!t.ok)throw new Error((await t.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await _()}catch(t){r.value=T.find(s=>s.name===c)?.pack_id||"default",window.showToast(t.message||ServerI18n.t("updateFailed"),!1)}finally{r.disabled=!1}}),e.addEventListener("click",function(u){var r=u.target.closest(".sticker-copy-btn");if(r){b(r.dataset.label);return}var c=u.target.closest(".sticker-delete-btn");c&&x(c.dataset.name)})),_()}}document.addEventListener("admin-route-mount",({detail:w})=>{w.route==="assets"&&d()})})()});var Vt=Se(()=>{(function(){"use strict";let m="sec-extensions-overview",p=window.AdminUtils.escapeHtml,o=15e3,S=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:F},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function F(e){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+e+" --channel CHANNEL_ID"}let T={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},C=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function L(e){let u=e&&!e.stale?e.report:null;if(!u&&e&&e.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!u)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(u.state==="error"){let r=C.includes(u.error)?u.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+r)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:u.sent||0,queued:u.queued||0,held:u.held||0,blocked:u.blocked||0,skipped:u.late_skipped||0})}}function H(){return`
      <div id="${m}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${y()}
          ${S.map(g).join("")}
        </div>
      </div>`}function E(e){let u=p(ServerI18n.t(e.labelKey));if(e.kind==="download"&&e.href)return`<li><a class="admin-ext-step-link" href="${p(e.href)}" download>${u}</a></li>`;if(e.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${u}</a></li>`;if(e.kind==="command")return`<li>${u}<pre class="admin-ext-step-code admin-ext-step-cmd">${p(e.command(window.location.origin))}</pre></li>`;let r=e.showOrigin?` <code class="admin-ext-step-code">${p(window.location.origin)}</code>`:"";return`<li>${u}${r}</li>`}function I(){return`
        <div class="admin-ext-install admin-ext-link" data-ext-link>
          <div class="admin-ext-link-fields">
            <label class="admin-ext-link-field">
              <span>${p(ServerI18n.t("extLinkNick"))}</span>
              <input type="text" class="admin-ui-input" data-ext-link-nick maxlength="12"
                autocomplete="off" spellcheck="false" />
            </label>
            <label class="admin-ext-link-field">
              <input type="checkbox" class="admin-ui-checkbox" data-ext-link-use-color />
              <span>${p(ServerI18n.t("extLinkColor"))}</span>
              <input type="color" class="admin-ext-link-color" data-ext-link-color value="#ffd700"
                aria-label="${p(ServerI18n.t("extLinkColor"))}" disabled />
            </label>
          </div>
          <code class="admin-ext-step-code" data-ext-link-url></code>
          <p class="admin-ext-link-warn" data-ext-link-warn hidden></p>
          <div class="admin-ext-token-row">
            <button type="button" class="admin-ui-action admin-ext-token-action" data-ext-link-copy>${p(ServerI18n.t("extLinkCopy"))}</button>
          </div>
        </div>`}function y(){return`
      <article class="admin-ext-card is-ready admin-ext-token-card" data-ext="firetoken">
        <div class="admin-ext-head">
          <div class="admin-ext-title">
            <div class="name">Fire Token</div>
          </div>
          <a href="#/system/firetoken" class="admin-ext-token-deeplink">${ServerI18n.t("extTokenDeepLink")}</a>
        </div>
        <p class="admin-ext-desc">${p(ServerI18n.t("extTokenCardDesc"))}</p>
        <div class="admin-ext-token" data-ext-token>
          <div class="admin-ext-token-row">
            <code class="admin-ext-token-code" data-fire-token-display>${ServerI18n.t("firetokenTokenUnsetPlaceholder")}</code>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="copy" disabled>${ServerI18n.t("extTokenCopyBtn")}</button>
            <button type="button" class="admin-ui-action admin-ext-token-action" data-fire-token-action="regen">${ServerI18n.t("firetokenGenerateBtn")}</button>
            <button type="button" class="admin-ui-action is-danger admin-ext-token-action" data-fire-token-action="revoke" disabled>${ServerI18n.t("firetokenRevokeBtn")}</button>
          </div>
        </div>
      </article>`}function g(e){let u=e.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${e.install.steps.map(E).join("")}
          </ol>
        </div>`:"",r=e.sourceMatch?'<span class="admin-ext-status-dot is-cold" data-ext-dot></span>':"";return`
      <article class="admin-ext-card is-ready" data-ext="${e.id}">
        <div class="admin-ext-head">
          ${r}
          <div class="admin-ext-title">
            <div class="name">${p(ServerI18n.t(e.nameKey))}</div>
            ${e.version?`<span class="meta" data-ext-version>${p(e.version)}</span>`:""}
          </div>
        </div>
        <p class="admin-ext-desc">${p(ServerI18n.t(e.descKey))}</p>
        ${e.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${p(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${u}
        ${e.hasLinkBuilder?I():""}
      </article>`}function R(e,u,r){let c=new URL(e||window.location.origin+"/"),t=String(u||"").trim().slice(0,12);t&&c.searchParams.set("nick",t);let s=String(r||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(s)&&c.searchParams.set("color",s.toLowerCase()),c.toString()}function _(){let e=document.querySelector("[data-ext-link]");if(!e)return;let u=e.querySelector("[data-ext-link-use-color]"),r=e.querySelector("[data-ext-link-color]");r.disabled=!u.checked;let c=T.joinUrl,t=R(c&&c.url,e.querySelector("[data-ext-link-nick]").value,u.checked?r.value:"");e.querySelector("[data-ext-link-url]").textContent=t;let s=e.querySelector("[data-ext-link-warn]"),l=c&&c.source==="unavailable";s.hidden=!l,l&&(s.textContent=c.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:c.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function A(){try{let e=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!e.ok)return;let u=await e.json();T.joinUrl={url:u.url,source:u.source,blocked_host:u.blocked_host}}catch{}_()}async function $(){try{let e=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!e.ok)return;T.fireToken=await e.json(),f()}catch{}}async function N(){try{let e=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!e.ok)return;let u=await e.json();T.sources=Array.isArray(u.sources)?u.sources:[],a()}catch{}}async function x(){try{let e=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!e.ok)return;T.slidoStatus=await e.json(),i()}catch{}}function b(){N(),x()}async function d(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);let r=await u.json();T.fireToken={enabled:r.enabled,prefix:r.prefix,has_token:!0,rotated_at:r.rotated_at},T.plainToken=r.token,f(),window.AdminUtils.copyText(r.token,ServerI18n.t("extToastTokenGenerated"))}catch(u){console.warn("[ext] regen failed:",u),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function w(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);T.fireToken=await u.json(),T.plainToken=null,f(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(u){console.warn("[ext] revoke failed:",u),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function f(){let e=document.querySelector("[data-fire-token-display]"),u=document.querySelector('[data-fire-token-action="copy"]'),r=document.querySelector('[data-fire-token-action="regen"]'),c=document.querySelector('[data-fire-token-action="revoke"]');if(!e)return;let t=T.fireToken;T.plainToken?(e.textContent=T.plainToken,e.classList.add("is-plain")):t&&t.has_token?(e.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:t.prefix||""}),e.classList.remove("is-plain")):(e.textContent=ServerI18n.t("extTokenNotSetHint"),e.classList.remove("is-plain")),u&&(u.disabled=!T.plainToken),r&&(r.textContent=t&&t.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),c&&(c.disabled=!(t&&t.has_token))}function a(){let e=new Set(T.sources.map(u=>u.source));document.querySelectorAll(".admin-ext-card").forEach(u=>{let r=S.find(s=>s.id===u.dataset.ext);if(!r)return;let c=u.querySelector("[data-ext-dot]");if(!c)return;let t=r.sourceMatch&&e.has(r.sourceMatch);c.classList.toggle("is-live",!!t),c.classList.toggle("is-cold",!t)})}function i(){let e=document.querySelector("[data-slido-status]");if(!e)return;let u=L(T.slidoStatus);e.textContent!==u.text&&(e.textContent=u.text),e.classList.toggle("is-live",u.tone==="is-live"),e.classList.toggle("is-error",u.tone==="is-error");let r=T.slidoStatus&&T.slidoStatus.extension,c=e.closest(".admin-ext-card"),t=c&&c.querySelector("[data-ext-download-step]"),s=c&&c.querySelector("[data-ext-download]"),l=c&&c.querySelector("[data-ext-version]");r&&r.download_url&&r.version?(s&&s.getAttribute("href")!==r.download_url&&s.setAttribute("href",r.download_url),t&&t.hidden&&(t.hidden=!1),l&&l.textContent!=="v"+r.version&&(l.textContent="v"+r.version)):t&&!t.hidden&&(t.hidden=!0)}function n(){let e=document.getElementById("settings-grid");if(!e||document.getElementById(m))return;e.insertAdjacentHTML("beforeend",H());let u=document.getElementById(m);u&&u.addEventListener("click",c=>{let t=c.target.closest("[data-fire-token-action]");if(!t)return;let s=t.dataset.fireTokenAction;s==="regen"?d():s==="revoke"?w():s==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))});let r=u&&u.querySelector("[data-ext-link]");r&&(r.addEventListener("input",_),r.addEventListener("change",_),r.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let c=r.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(c,ServerI18n.t("extLinkCopied"))}),_(),A()),$(),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(m)},intervalMs:o,tick:b}))}window.AdminExtensions={slidoStatusView:L,buildViewerLink:R},document.addEventListener("admin-route-mount",({detail:e})=>{e.route==="system"&&e.leaf==="integrations"&&n()})})()});var Jt=Se(()=>{(function(){"use strict";let m="sec-firetoken-overview",p=window.AdminUtils.escapeHtml,o=15e3,S={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function F(){return`
      <div id="${m}" class="admin-ft-page hud-page-stack lg:col-span-2">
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
    `}async function T(){await Promise.all([C(),L(),H()])}async function C(){try{let b=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!b.ok)return;S.token=await b.json(),R()}catch{}}async function L(){try{let b=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!b.ok)return;let d=await b.json();S.usage24h=Array.isArray(d.usage_24h)?d.usage_24h:[],S.ceilingPerMin=Number(d.ceiling_per_min)||0;let w=document.querySelector("[data-ft-ceiling]");w&&(w.textContent=S.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:S.ceilingPerMin}):""),S.ips=Array.isArray(d.ips)?d.ips:[],A(),$(),_()}catch{}}async function H(){try{let b=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!b.ok)return;let d=await b.json();S.audit=Array.isArray(d.events)?d.events:[],N()}catch{}}async function E(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let d=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!d.ok)throw new Error("HTTP "+d.status);let w=await d.json();S.token={enabled:w.enabled,prefix:w.prefix,has_token:!0,rotated_at:w.rotated_at,created_at:w.created_at||w.rotated_at},S.plainToken=w.token,R(),window.AdminUtils.copyText(w.token,ServerI18n.t("firetokenToastGenerated")),H()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function I(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let d=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!d.ok)throw new Error("HTTP "+d.status);S.token=await d.json(),S.plainToken=null,R(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),H()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(b){if(!b)return"\u2014";let d=Date.now()/1e3-b;return d<60?ServerI18n.t("firetokenJustNow"):d<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(d/60)}):d<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(d/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(d/86400)})}function g(b){if(!b)return"\u2014";try{return new Date(b*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function R(){let b=S.token,d=document.querySelector("[data-ft-token-display]"),w=document.querySelector("[data-ft-status]"),f=document.querySelector('[data-ft-action="copy"]'),a=document.querySelector('[data-ft-action="regen"]'),i=document.querySelector('[data-ft-action="revoke"]'),n=document.querySelector('[data-ft-stat="created"]'),e=document.querySelector('[data-ft-stat="rotated"]'),u=document.getElementById("adminFtCurl");if(d&&(S.plainToken?(d.textContent=S.plainToken,d.classList.add("is-plain")):b&&b.has_token?(d.textContent=(b.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",d.classList.remove("is-plain")):(d.textContent=ServerI18n.t("firetokenNotSetHint"),d.classList.remove("is-plain")),w&&(b&&b.enabled&&b.has_token?(w.textContent=ServerI18n.t("firetokenStatusHealthy"),w.className="admin-ft-status is-good"):b&&b.has_token?(w.textContent=ServerI18n.t("firetokenStatusDisabled"),w.className="admin-ft-status is-warn"):(w.textContent=ServerI18n.t("firetokenStatusUnset"),w.className="admin-ft-status is-muted")),f&&(f.disabled=!S.plainToken),i&&(i.disabled=!(b&&b.has_token)),a&&(a.textContent=b&&b.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),n&&(n.textContent=b?g(b.created_at):"\u2014"),e&&(e.textContent=b?y(b.rotated_at):"\u2014"),u)){let r=S.plainToken?S.plainToken:b&&b.prefix?b.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";u.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${r}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function _(){let b=S.usage24h.map(n=>Number(n)||0),d=b.reduce((n,e)=>n+e,0),w=b.length?Math.max(...b):0,f=document.querySelector('[data-ft-stat="hits"]'),a=document.querySelector('[data-ft-stat="peak"]'),i=document.querySelector("[data-ft-peak-meta]");f&&(f.textContent=d.toLocaleString()),a&&(a.textContent=w.toLocaleString()),i&&(i.textContent=ServerI18n.t("firetokenPeakMeta",{peak:w.toLocaleString()}))}function A(){let b=document.getElementById("adminFtChart24h");if(!b)return;let d=S.usage24h.map(i=>Number(i)||0);if(!d.length){b.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let w=Math.max(...d),f=(S.ceilingPerMin||0)*60,a=w>0?Math.min(100,f/Math.max(w,f)*100):100;b.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${d.map((i,n)=>{let e=w>0?Math.max(2,i/w*100):2;return`<div class="bar ${w>0&&i===w?"is-peak":""}" style="height:${e}%" title="${n.toString().padStart(2,"0")}:00 \u2014 ${i}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(i=>`<span>${String(i).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function $(){let b=document.getElementById("adminFtIps"),d=document.querySelector("[data-ft-ip-count]");if(!b)return;let w=S.ips||[];if(d&&(d.textContent=w.length?`${w.length} IP`:"\u2014"),!w.length){b.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let f=w[0]?.ip;b.innerHTML=w.map((a,i)=>{let n=i===0,e=a.source==="web"&&(a.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${n?"is-top":""}">
          <span class="ip">${p(a.ip||"?")}</span>
          ${n?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${e?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${p(a.source||"\u2014")}</span>
          <span class="cnt">${a.count||0} hits</span>
          <span class="when">${y(a.last_seen)}</span>
        </div>`}).join("")}function N(){let b=document.getElementById("adminFtAudit");if(!b)return;let d=S.audit||[];if(!d.length){b.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let w={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},f={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};b.innerHTML=d.map(a=>{let i=f[a.kind]||"is-info",n=w[a.kind]||a.kind,e=a.meta||{},u=e.prefix?` \xB7 prefix=${p(e.prefix)}`:e.enabled!=null?` \xB7 enabled=${e.enabled}`:"";return`
        <div class="admin-ft-audit-row ${i}">
          <span class="ts">${g(a.ts)}</span>
          <span class="kind">${p(n)}</span>
          <span class="detail">${u}</span>
        </div>`}).join("")}function x(){let b=document.getElementById("settings-grid");if(!b||document.getElementById(m))return;b.insertAdjacentHTML("beforeend",F());let d=document.getElementById(m);d&&d.addEventListener("click",w=>{let f=w.target.closest("[data-ft-action]");if(!f)return;let a=f.dataset.ftAction;a==="regen"?E():a==="revoke"?I():a==="copy"&&S.plainToken&&window.AdminUtils.copyText(S.plainToken,ServerI18n.t("firetokenToastCopied"))}),S.stopPoll||(S.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:o,tick:T}))}document.addEventListener("admin-route-mount",({detail:b})=>{b.route==="system"&&b.leaf==="firetoken"&&x()})})()});var Yt=Se(()=>{(function(){"use strict";let m="sec-about-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(N){return String(N).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},o="Danmu Fire",S="https://github.com/guan4tou2/danmu-desktop",F=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],T="danmu.about.lastUpdateCheck",C={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function L(){return`
      <div id="${m}" style="display:none" class="admin-about-page hud-page-stack lg:col-span-2">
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
                <span class="v" style="grid-column: span 2" data-about-admin-url>${p(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${S}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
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
              ${F.slice(0,6).map(N=>`
                <div class="admin-about-oss-row">
                  <span class="n">${p(N.n)}</span>
                  <span class="v">${p(N.v)}</span>
                  <span class="l">${p(N.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function H(N){if(!N||N<0)return"\u2014";let x=Math.floor(N/86400),b=Math.floor(N%86400/3600),d=Math.floor(N%3600/60);return x>0?`${x}d ${b}h`:b>0?`${b}h ${d}m`:`${d}m`}function E(){let N=document.querySelector("[data-about-tag]"),x=document.querySelector("[data-about-build]"),b=document.querySelector("[data-about-uptime]"),d=document.querySelector("[data-about-update]"),w=document.querySelector("[data-about-checked]"),f=document.querySelector("[data-about-env]"),a=document.querySelector("[data-about-ws-path]");if(N&&(N.textContent=`v${C.appVersion}`),x){let i=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",n="aboutEnv_"+i,e=ServerI18n.t(n);x.textContent=ServerI18n.t("aboutBuildLine",{env:e!==n?e:i}),f&&(f.textContent=e!==n?e:i)}if(b){let i=C.serverStartedAt?C.serverTime-C.serverStartedAt:0;b.textContent=H(i)}if(d&&(C.isLatest===!0?d.textContent=ServerI18n.t("aboutIsLatestYes"):C.isLatest===!1?d.textContent=ServerI18n.t("aboutHasNewVersion",{v:C.latestVersion||""}):d.textContent="\u2014",d.style.color=C.isLatest===!0?"var(--hud-lime)":C.isLatest===!1?"var(--hud-amber)":""),w&&(w.textContent=C.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:I(C.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),a){let i=window.DANMU_CONFIG||{};a.textContent=i.wsPath||"/ws"}}function I(N){let x=Number(N)||0;if(!x)return"\u2014";let b=String(x).length>12?x:x*1e3,d=(Date.now()-b)/1e3;return d<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(d)}):d<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(d/60)}):d<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(d/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(d/86400)})}function y(N,x){let b=a=>String(a||"").replace(/^v/i,"").split("-")[0].split(".").map(function(i){return parseInt(i,10)||0}),d=b(N),w=b(x),f=Math.max(d.length,w.length);for(let a=0;a<f;a++){let i=d[a]||0,n=w[a]||0;if(i>n)return!0;if(i<n)return!1}return!1}async function g({silent:N}={}){N||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let x=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!x.ok)throw new Error("HTTP "+x.status);let d=((await x.json()).tag_name||"").replace(/^v/i,"");C.latestVersion=d,C.lastCheckedAt=Date.now(),C.isLatest=!y(d,C.appVersion);try{localStorage.setItem(T,JSON.stringify({ts:C.lastCheckedAt,latest:d,isLatest:C.isLatest}))}catch{}E(),N||window.showToast&&window.showToast(C.isLatest?ServerI18n.t("aboutToastLatest",{v:C.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:d}),!0)}catch(x){N||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:x.message||""}),!1)}}function R(){try{let N=localStorage.getItem(T);if(!N)return;let x=JSON.parse(N);C.latestVersion=x.latest,C.lastCheckedAt=Number(x.ts)||0,C.isLatest=!!x.isLatest}catch{}}async function _(){try{let N=await fetch("/admin/metrics",{credentials:"same-origin"});if(!N.ok)return;let x=await N.json();C.serverStartedAt=Number(x.server_started_at)||0,C.serverTime=Number(x.server_time)||Date.now()/1e3,E()}catch{}}function A(){let N=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",x=C.serverStartedAt?C.serverTime-C.serverStartedAt:0,b=(navigator.userAgent||"").slice(0,200),d=[`${o} v${C.appVersion}`,`Channel: ${N}`,`Uptime: ${H(x)}`,`User-Agent: ${b}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(d,ServerI18n.t("aboutToastCopied"))}function $(){let N=document.getElementById("settings-grid");if(!N||document.getElementById(m))return;N.insertAdjacentHTML("beforeend",L()),C.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",R(),E();let x=document.getElementById(m);x&&x.addEventListener("click",function(b){let d=b.target.closest("[data-about-action]");if(!d)return;let w=d.dataset.aboutAction;w==="copy"?A():w==="check-update"?g({silent:!1}):w==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():w==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",$),$(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:_}))})})()});var Qt=Se(()=>{(function(){"use strict";let m="admin-setup-wizard-root",p="danmu.setupWizard.completed",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(c){return String(c).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},S=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],F=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function T(c){return c?c.label?c.label:c.labelKey?ServerI18n.t(c.labelKey):c.name||c.id||"\u2014":"\u2014"}function C(c){return c?c.descriptionKey?ServerI18n.t(c.descriptionKey):c.description||"":""}let L={open:!1,step:0,themes:F.slice(),activeTheme:F[0].name,selectedTheme:F[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function H(){L.publicUrl||(L.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(c=>c.ok?c.json():null).then(c=>{if(!c||!c.url)return;let t=c.url+"/",s="";c.source==="unavailable"&&(s=c.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:c.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(t===L.publicUrl&&s===L.publicUrlWarning)&&(L.publicUrl=t,L.publicUrlWarning=s,L.open&&_())}).catch(()=>{})}function E(){let c=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";c==="setup"&&!L.open?y():c!=="setup"&&L.open&&g({silent:!0})}let I;function y(){L.open||(I=document.activeElement),L.open=!0,L.step=0,H(),document.body.dataset.setupWizardOpen="1",document.getElementById(m)||(document.body.insertAdjacentHTML("beforeend",R()),f()),i(),$(),_(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function g(c){let t=c&&c.silent;L.open=!1,document.body.dataset.setupWizardOpen="";let s=document.getElementById(m);if(s&&s.remove(),I?.isConnected&&I.focus({preventScroll:!0}),I=null,!t&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function R(){return`
      <div id="${m}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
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
            ${S.map(function(c,t){return`
                <div class="admin-setup-step" data-step-index="${t}">
                  <span class="bullet">${t+1}</span>
                  <span class="lbl">${o(ServerI18n.t(c.labelKey))}</span>
                </div>
                ${t<S.length-1?'<span class="admin-setup-step-sep"></span>':""}
              `}).join("")}
          </div>

          <div class="admin-setup-content" data-setup-content></div>

          <footer class="admin-setup-foot" data-setup-foot>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="close">${ServerI18n.t("setupWizardSkip")}</button>
            <span class="admin-setup-foot-meta" data-setup-meta>${ServerI18n.t("setupWizardStepMeta",{current:1,total:S.length})}</span>
            <span class="admin-setup-foot-spacer"></span>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="prev" disabled>${ServerI18n.t("setupWizardBack")}</button>
            <button type="button" class="admin-ui-action is-primary admin-setup-foot-action" data-setup-action="next">${ServerI18n.t("setupWizardNext")}</button>
          </footer>
        </div>
      </div>`}function _(){let c=document.getElementById(m);if(!c)return;c.querySelectorAll(".admin-setup-step").forEach(function(K,J){K.classList.toggle("is-done",J<L.step),K.classList.toggle("is-active",J===L.step),J===L.step?K.setAttribute("aria-current","step"):K.removeAttribute("aria-current")}),c.querySelectorAll(".admin-setup-step-sep").forEach(function(K,J){K.classList.toggle("is-done",J<L.step)});let t=c.querySelector("[data-setup-meta]");t&&(t.textContent=ServerI18n.t("setupWizardStepMeta",{current:L.step+1,total:S.length}));let s=c.querySelector('[data-setup-action="prev"]');s&&(s.disabled=L.step===0);let l=c.querySelector('[data-setup-action="next"]');if(l){let K=S[L.step].id;l.textContent=ServerI18n.t("setupWizardNext")}let h=c.querySelector("[data-setup-foot]");h&&(h.hidden=S[L.step].id==="done");let q=c.querySelector("[data-setup-content]");if(!q)return;let B=S[L.step].id,P=q.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");B==="server"?q.innerHTML=A():B==="moderation"?q.innerHTML=N():B==="theme"?q.innerHTML=d():q.innerHTML=w(),a(B),P&&q.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),B==="done"&&q.querySelector("[data-setup-complete-cta]")?.focus()}function A(){let c=L.readiness,t=c?Number(c.overlay_count)||0:null,s=t!==null&&t>0,h=[{ok:!L.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:L.publicUrlWarning||L.publicUrl},{ok:s,unknown:t===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:s?ServerI18n.t("setupWizardReadyDisplayOk",{n:t}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(L.activeTheme||L.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:T(L.themes.filter(function(q){return(q.name||q.id)===(L.selectedTheme||L.activeTheme)})[0]||L.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(q){let B=q.unknown?"is-unknown":q.ok?"is-done":"is-pending",P=q.unknown?"?":q.ok?"\u2713":"!",K='<span class="admin-setup-ready-title">'+o(q.title)+'</span><span class="admin-setup-ready-value">'+o(q.value||"")+"</span>",J=q.goto?'<a class="admin-setup-ready-go" href="'+q.goto+'" data-setup-goto="'+q.goto+'">'+o(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+B+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+P+"</span>"+K+J+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${o(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${o(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${h}</div>
      </div>`}async function $(){try{let c=await fetch("/overlay_status",{credentials:"same-origin"});if(!c.ok)throw new Error("HTTP "+c.status);let t=await c.json();L.readiness={overlay_count:Number(t.overlay_count)||0,mode:t.mode||""}}catch{L.readiness=null}L.open&&S[L.step].id==="server"&&_()}function N(){let c=L.moderationRules.map(function(t){return`
        <a class="admin-setup-mod-row" href="#/${t.route}" data-setup-goto="#/${t.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${o(ServerI18n.t(t.labelKey))}</span>
            <span class="admin-setup-mod-desc">${o(ServerI18n.t(t.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${o(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${o(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${o(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${c}</div>
      </div>`}let x=["default","neon","retro","cinema"];function b(){let c={};return(L.themes||[]).forEach(function(t){c[t.name||t.id]=t}),x.map(function(t){let s=F.filter(function(h){return h.name===t})[0],l=c[t];return s?{name:t,label:l&&l.label,labelKey:s.labelKey,descriptionKey:s.descriptionKey,colors:s.colors}:l}).filter(Boolean)}function d(){let c=b();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${c.map(function(t){let s=t.name||t.id||"",l=(L.selectedTheme||L.activeTheme)===s,h=(t.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${l?" is-selected":""}" aria-pressed="${l}" data-setup-theme="${o(s)}">
                ${l?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${h.map(function(q,B){let P=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${o(q)};font-size:${10+B*2}px;text-shadow:0 0 6px ${o(q)}66;">${P[B]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${o(T(t))}</div>
                <div class="admin-setup-theme-sub">${o(C(t))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function w(){let c=(function(){for(let t=0;t<L.themes.length;t+=1){let s=L.themes[t];if((s.name||s.id)===(L.selectedTheme||L.activeTheme))return T(s)}return L.selectedTheme||L.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${o(L.publicUrlWarning||L.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${o(c)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${o(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${o(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function f(){let c=document.getElementById(m);c&&(c.addEventListener("keydown",function(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),g();return}if(t.key!=="Tab")return;let s=[...c.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(q=>q.getClientRects().length&&q.tabIndex>=0),l=s[0],h=s[s.length-1];(t.shiftKey&&t.target===l||!t.shiftKey&&t.target===h)&&(t.preventDefault(),(t.shiftKey?h:l).focus())}),c.addEventListener("click",function(t){if(t.target===c){g();return}let s=t.target.closest("[data-setup-action]");if(s){if(s.dataset.setupAction==="close"){g();return}if(s.dataset.setupAction==="prev"&&L.step>0){L.step-=1,_();return}s.dataset.setupAction==="next"&&e()}}))}function a(c){let t=document.getElementById(m);if(t){if(c==="moderation"||c==="done"||c==="server"){if(t.querySelectorAll("[data-setup-goto]").forEach(function(s){s.addEventListener("click",function(){g();let l=s.dataset.setupGoto;l&&(window.location.hash=l)})}),c==="done"){let s=t.querySelector("[data-setup-complete-cta]");s&&s.addEventListener("click",u)}return}if(c==="theme"){t.querySelectorAll("[data-setup-theme]").forEach(function(s){s.addEventListener("click",function(){L.selectedTheme=s.dataset.setupTheme||L.selectedTheme,_()})});return}}}async function i(){try{let c=await fetch("/admin/themes",{credentials:"same-origin"});if(!c.ok)return;let t=await c.json(),s=Array.isArray(t.themes)?t.themes:[];if(!s.length)return;L.themes=s.map(function(l){return{name:l.name||l.id||"",label:l.label||l.display_name||l.name||"",description:l.description||"",colors:l.preview_colors||l.colors||l.palette||F[0].colors}}),L.activeTheme=t.active||L.themes[0]&&L.themes[0].name||L.activeTheme,L.selectedTheme||(L.selectedTheme=L.activeTheme),L.open&&S[L.step].id==="theme"&&_()}catch{}}async function n(){if(!L.selectedTheme||L.selectedTheme===L.activeTheme)return!0;try{let c=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:L.selectedTheme})});if(!c.ok)throw new Error("HTTP "+c.status);return L.activeTheme=L.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function e(){if(!(S[L.step].id==="theme"&&!await n())){if(L.step<S.length-1){L.step+=1,_();return}u()}}function u(){try{localStorage.setItem(p,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),g()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){g()},isCompleted:function(){try{return!!localStorage.getItem(p)}catch{return!1}},__setCapabilityForTest:function(){}};function r(){window.addEventListener("hashchange",E),E()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&r()})})()});var Xt=Se(()=>{(function(){"use strict";let m="sec-poll-deepdive-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(_){return String(_).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},o=null;function S(){return`
      <div id="${m}" style="display:none" class="admin-pdd-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title" data-pdd-title>${ServerI18n.t("adminRouteTitle_poll-deepdive")}</h2>
          <!-- \u8FD4\u56DE\u9023\u7D50\u5728\u5361\u7247\u9801\u9996\uFF08\u2039 \u6295\u7968\uFF0C\u8A2D\u8A08\u7A3F 08 \xB7 P1\uFF09\u2014\u2014\u9019\u88E1\u518D\u653E\u4E00\u500B
               \u300C\u2190 \u56DE\u6295\u7968\u5217\u8868\u300D\u662F\u540C\u4E00\u4EF6\u4E8B\u8AAA\u5169\u6B21\u3002 -->
          <p class="admin-ui-page-note" data-pdd-note>${ServerI18n.t("pollDeepdivePageNote")}</p>
        </div>

        <div class="admin-pdd-grid" data-pdd-grid>
          <div class="admin-pdd-loading">${ServerI18n.t("pollDeepdiveLoadingText")}</div>
        </div>
      </div>`}function F(_){if(_.innerHTML="",!window.AdminEmpty){_.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let A=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});A.classList.add("lg:col-span-2"),A.dataset.emptyKind="poll-deepdive",_.appendChild(A)}let T=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function C(_){return _?new Date(_*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function L(_){if(!_||_.length<2)return"";let A=Math.max.apply(null,_.map(function(d){return d.n}).concat([1])),$=100,N=32,x=$/(_.length-1),b=_.map(function(d,w){let f=(w*x).toFixed(2),a=(N-d.n/A*(N-2)-1).toFixed(2);return f+","+a});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+$+" "+N+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+b.join(" ")+'" /></svg>'}function H(_){let A=_.state||(_.active?"active":"ended"),$=_.question||"\u2014",N=Array.isArray(_.options)?_.options:[],x=function(c){return Number(c.votes!=null?c.votes:c.count)||0},b=N.reduce(function(c,t){return c+x(t)},0),d=A==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:C(_.ended_at)}),w=(function(){let c=Number(_.started_at)||0;if(!c)return"\u2014";let t=A==="active"?Date.now()/1e3:Number(_.ended_at)||c,s=Math.max(0,Math.floor(t-c));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")})(),f=Number(window._lastOverlayCount)||0,a=f>0?Math.round(b/f*100)+"%":"\u2014",i=f>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:b,audience:f}):ServerI18n.t("pollDeepdiveParticipationUnknown"),n=(function(){let c=Array.isArray(_.questions)?_.questions:[],t=0;for(let s of c)t+=Number(s.duplicate_attempts)||0;return c.length||(t=Number(_.duplicate_attempts)||0),t})(),e=N.map(function(c,t){let s=x(c),l=b>0?s/b*100:0,h=T[t%T.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${p(c.label||c.text||c.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:t+1}))}</span>
            <span class="votes">${s} \xB7 ${l.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${l.toFixed(2)}%;background:${h}"></div>
          </div>
        </div>`}).join(""),u=Array.isArray(_.vote_timeline)?_.vote_timeline:[],r=u.length>=2?L(u):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${p($)}</div>
          <div class="admin-pdd-state">${p(d)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${b}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${a}</div><div class="sub">${p(i)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${p(w)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${n}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${N.length?e:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${r}</div>
        </article>
      </div>`}function E(){let _=document.querySelector("[data-pdd-grid]");if(_){if(!o||!o.poll_id){F(_);return}_.innerHTML=H(o)}}async function I(){try{let _=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!_.ok)return;o=await _.json(),E()}catch{}}function y(){if(!o||!Array.isArray(o.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let _=[["option_label","votes","percentage"]],A=o.options.reduce(function(d,w){return d+(Number(w.votes!=null?w.votes:w.count)||0)},0);o.options.forEach(function(d,w){let f=Number(d.votes!=null?d.votes:d.count)||0,a=A>0?(f/A*100).toFixed(2):"0.00";_.push([d.label||"option_"+(w+1),f,a])});let $=_.map(function(d){return d.map(window.AdminUtils.csvCell).join(",")}).join(`
`),N=new Blob([$],{type:"text/csv;charset=utf-8"}),x=URL.createObjectURL(N),b=document.createElement("a");b.href=x,b.download="poll-"+(o.poll_id||"current")+".csv",document.body.appendChild(b),b.click(),document.body.removeChild(b),setTimeout(function(){URL.revokeObjectURL(x)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function g(){try{let _=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!_.ok)throw new Error("HTTP "+_.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function R(){let _=document.getElementById("settings-grid");if(!_||document.getElementById(m))return;_.insertAdjacentHTML("beforeend",S());let A=document.getElementById(m);A&&A.addEventListener("click",function($){let N=$.target.closest("[data-pdd-action]");N&&(N.dataset.pddAction==="export-csv"?y():N.dataset.pddAction==="push"&&g())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",R),R(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:5e3,tick:I}))})})()});var Zt=Se(()=>{(function(){"use strict";let m="admin-message-drawer-root",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},S={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},F=null;function T(i){let n=i.detail&&i.detail.entry;n&&(S.open||(F=document.activeElement),S.entry=n,C(),n.data&&n.data.fingerprint&&I(n.data.fingerprint),y(n))}function C(){S.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(m)||(document.body.insertAdjacentHTML("beforeend",g()),R()),_();let i=document.querySelector("#"+m+" .admin-msgd-v4__close")||document.querySelector("#"+m+" button");if(i)try{i.focus({preventScroll:!0})}catch{}}function L(){S.open=!1,document.body.dataset.messageDrawerOpen="";let i=document.getElementById(m);if(i&&i.remove(),F&&typeof F.focus=="function"&&document.contains(F))try{F.focus({preventScroll:!0})}catch{}F=null}function H(i){if(!S.open)return;if(i.key==="Escape"){L();return}let n=document.activeElement,e=n?(n.tagName||"").toLowerCase():"";if(!(n&&(n.isContentEditable||e==="input"||e==="textarea"||e==="select"))){if(i.key==="ArrowLeft"||i.key==="k"){E(-1),i.preventDefault();return}if(i.key==="ArrowRight"||i.key==="j"){E(1),i.preventDefault();return}}}function E(i){if(!S.entry)return;let n=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(n=window.AdminLiveFeed.getEntries()),!n.length)return;let e=n.findIndex(function(c){return c.id===S.entry.id});if(e<0)return;let u=e+-i;if(u<0||u>=n.length){window.showToast&&window.showToast(i<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let r=n[u];S.entry=r,S.fingerprintRecord=null,y(r),_(),r.data&&r.data.fingerprint&&I(r.data.fingerprint)}async function I(i){try{let n=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!n.ok)return;let e=await n.json(),r=(Array.isArray(e.records)?e.records:[]).find(function(c){return c.fingerprint===i});S.fingerprintRecord=r||null,_()}catch{}}function y(i){let n=i.data&&i.data.fingerprint;if(!n){S.sameFpEntries=[];return}let e=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(e=window.AdminLiveFeed.getEntries()),S.sameFpEntries=e.filter(function(u){return(u.data&&u.data.fingerprint||u.fingerprint||"")===n}).slice(0,8)}function g(){return`
      <div id="${m}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function R(){let i=document.getElementById(m);i&&i.addEventListener("click",function(n){let e=n.target.closest("[data-msgd-action]");if(!e)return;n.stopPropagation();let u=e.dataset.msgdAction;u==="close"?L():u==="ban-fp"?b():u==="ban-fp-quick"?x():u==="recall-msg"?w():u==="blacklist-kw"?f():u==="reply"?a():u==="prev"?E(-1):u==="next"&&E(1)})}function _(){let i=document.getElementById(m);if(!i)return;let n=i.querySelector("[data-msgd-body]");n&&(n.innerHTML=A())}function A(){let i=S.entry;if(!i)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let n=i.data||{},e=n.fingerprint||"\u2014",u=e==="\u2014"?"\u2014":e.slice(0,8),r=e==="\u2014"?"\u2014":e.slice(0,12),c=i.ts?$(i.ts):"\u2014",t=n.nickname||ServerI18n.t("msgDrawerAnonymous"),s=S.fingerprintRecord||{},l=Number(s.message_count)||0,h=Number(s.violation_count)||0,q=S.sameFpEntries||[],B=q.length?Math.round(q.reduce((K,J)=>K+((J.data||J).text||"").length,0)/q.length):(n.text||"").length,P=0;for(let K=0;K<e.length;K++)P=P*31+e.charCodeAt(K)&65535;return P=P%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${P})">${o((t||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${o(t)}</div>
          <div class="admin-msgd-v4__fp">fp:${o(r)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${o(c)}</span>
      </div>

      <div class="admin-msgd-v4__body">${o(n.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${l||q.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${B}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${h>0?"warn":"good"}">${h}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${o(n.ip||"\u2014")}<br/>
          UA \xB7 ${o(n.user_agent||n.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${e==="\u2014"?"disabled":""}>${o(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${n.message_id?"":"disabled"}>${o(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function $(i){try{let n=new Date(i),e=String(n.getHours()).padStart(2,"0"),u=String(n.getMinutes()).padStart(2,"0"),r=String(n.getSeconds()).padStart(2,"0");return e+":"+u+":"+r}catch{return"\u2014"}}function N(i){let n;if(typeof i=="number")n=i*1e3;else if(typeof i=="string")n=new Date(i).getTime();else return"\u2014";if(!n)return"\u2014";let e=(Date.now()-n)/1e3;return e<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(e/86400)})}async function x(i,n,e){let u=S.entry&&S.entry.data&&S.entry.data.fingerprint;if(!u)return;let r=parseInt(n||0,10)||0,c=await window.AdminModeration.applyFingerprintBan(u,{seconds:r,reason:i});if(!c.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:c.error||""}),!1);return}let t=e||(r>0?ServerI18n.t("msgDrawerSecondsLabel",{n:r}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:u.slice(0,8),label:t}),!0),L()}async function b(){let i=S.entry&&S.entry.data||{},n=i.fingerprint||"\u2014";if(n==="\u2014")return;let e=await window.AdminModeration.chooseFingerprintBan({fp:n,nick:i.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:"IP \xB7 "+(i.ip||"\u2014")+" \xB7 "+(i.user_agent||i.ua||"\u2014")});if(e)return x(e.reason,e.seconds,e.label)}function d(){}async function w(){let i=S.entry,n=i&&i.data&&i.data.message_id;if(!n)return;if(!(await window.AdminModeration.recall(n)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),L()}async function f(){let i=S.entry&&S.entry.data&&S.entry.data.text;if(!i)return;await window.AdminModeration.blockKeyword(i)&&L()}async function a(){let i=document.querySelector("[data-msgd-reply]"),n=i?i.value.trim():"";if(n)try{let e=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:n})});if(!e.ok)throw new Error("HTTP "+e.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),i&&(i.value="")}catch(e){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:e.message||""}),!1)}}window.AdminMessageDrawer={open:function(i){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:i}}))},close:L},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",T),document.addEventListener("keydown",H))})})()});var en=Se(()=>{(function(){"use strict";let m="danmu.notifications.read",p="danmu.notifications.archived",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(c){return String(c).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},S={items:[],refreshTimer:0};function F(c){try{let t=localStorage.getItem(c);if(!t)return new Set;let s=JSON.parse(t);return new Set(Array.isArray(s)?s:[])}catch{return new Set}}function T(c,t){try{localStorage.setItem(c,JSON.stringify(Array.from(t)))}catch{}}function C(c){let t=F(m);t.add(c),T(m,t)}async function L(){let c=[H().catch(function(){return[]}),y().catch(function(){return[]}),g().catch(function(){return[]}),R().catch(function(){return[]})],s=(await Promise.all(c)).flat();s.sort(function(l,h){return(h.ts||0)-(l.ts||0)}),S.items=s,x(),w()&&b()}async function H(){let c=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!c.ok)return[];let t=await c.json();return(Array.isArray(t.events)?t.events:[]).map(function(l,h){let q=(Number(l.ts)||0)*1e3,B="tok-"+(l.ts||h)+"-"+(l.kind||"x"),P=l.kind||"?",K="info",J=ServerI18n.t("notifTitleFireTokenEvent");if(P==="rotated")K="info",J=ServerI18n.t("notifTitleFireTokenRotated");else if(P==="revoked")K="warn",J=ServerI18n.t("notifTitleFireTokenRevoked");else if(P==="toggled"){let re=l.meta&&l.meta.enabled;K=re?"good":"warn",J=ServerI18n.t("notifTitleFireTokenToggled",{state:re?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:B,sev:K,src:"Fire Token",ts:q,title:J,desc:ServerI18n.t("notifDescEventType",{kind:P})+(l.meta?" \xB7 "+JSON.stringify(l.meta):""),raw:l}})}function E(c){let t=typeof c=="string"?c:JSON.stringify(c||""),s=5381;for(let l=0;l<t.length;l++)s=(s<<5)+s+t.charCodeAt(l)>>>0;return s.toString(36)}function I(c,t,s){return c+(t.id?String(t.id):s)}async function y(){let c=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!c.ok)return[];let t=await c.json();return(Array.isArray(t.events)?t.events:[]).map(function(l,h){let q=(Number(l.ts)||0)*1e3,B="flt-"+(l.ts||0)+"-"+(l.seq!=null?"s"+l.seq:(l.action||"x")+"-"+E([l.rule_id,l.text_excerpt])),P=l.action||"match";return{id:B,sev:P==="drop"?"warn":"info",src:"Moderation",ts:q,title:ServerI18n.t("notifTitleFilterHit",{action:P}),desc:ServerI18n.t("notifDescFilterHit",{rule:l.rule_id||"?",text:(l.text_excerpt||"").slice(0,60)}),raw:l}})}async function g(){let c=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!c.ok)return[];let t=await c.json();return(Array.isArray(t.events)?t.events:[]).map(function(l,h){let q=(Number(l.ts)||0)*1e3,B=String(l.kind||"?");return{id:I("wh-",l,(l.ts||0)+"-"+B+"-"+E([l.actor,l.meta])),sev:B==="unregister"?"warn":"info",src:"Webhooks",ts:q,title:ServerI18n.t("notifTitleWebhookEvent",{kind:B}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:l.actor||"system"})+(l.meta?" \xB7 "+JSON.stringify(l.meta):""),raw:l}})}async function R(){let c=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!c.ok)return[];let t=await c.json(),s=Array.isArray(t.events)?t.events:[],l=new Set(["auth","broadcast","system","session","sessions"]);return s.filter(function(h){return l.has(String(h.source||""))?!(String(h.source)==="auth"&&(h.kind==="login"||h.kind==="logout")):!1}).map(function(h){let q=(Number(h.ts)||0)*1e3,B=String(h.kind||"?"),P=I("sys-",h,(h.ts||0)+"-"+(h.source||"x")+"-"+B+"-"+E([h.actor,h.meta])),K=B==="login_failed"?"warn":"info",J=h.source==="broadcast"&&B==="mode_changed"?h.meta?.to:null;return{id:P,sev:K,src:"System",ts:q,title:J==="live"?ServerI18n.t("uiDisplayEnabled"):J==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:B}),desc:ServerI18n.t("notifDescSystemEvent",{source:h.source||"?",actor:h.actor||"system"}),raw:h}})}let _="admin-notif-panel",A={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function $(c){let t=A[c];return t?ServerI18n.t(t.key):c}function N(){let c=F(m),t=F(p);return S.items.filter(s=>!c.has(s.id)&&!t.has(s.id))}function x(){let c=document.querySelector("[data-notif-badge]");if(!c)return;let t=N().length;c.textContent=t>99?"99+":String(t),c.hidden=t===0}function b(){let c=document.getElementById(_);if(!c)return;let t=c.contains(document.activeElement)?document.activeElement:null,s=N().slice(0,20),l=s.length?s.map(h=>{let q=A[h.src];return'<li class="admin-notif__item" data-sev="'+o(h.sev)+'"><div class="admin-notif__text">'+o(h.title)+'</div><div class="admin-notif__meta">'+o($(h.src))+" \xB7 "+o(d(h.ts))+"</div>"+(q?'<button type="button" class="admin-notif__action" data-notif-go="'+o(q.hash)+'" data-notif-id="'+o(h.id)+'">'+o(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+o(ServerI18n.t("notifEmpty"))+"</li>";c.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+o(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+o(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+l+"</ul>",t&&(Array.from(c.querySelectorAll("[data-notif-id]")).find(q=>q.dataset.notifId===t.dataset.notifId)||c.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function d(c){if(!c)return"\u2014";let t=(Date.now()-c)/1e3;return t<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(t)}):t<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(t/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(t/86400)})}function w(){let c=document.getElementById(_);return!!c&&!c.hidden}function f(){let c=document.getElementById(_);c&&(b(),c.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),c.querySelector("[data-notif-readall]").focus({preventScroll:!0}),S.refreshTimer||(S.refreshTimer=setInterval(L,3e4)))}function a(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&f()}function i(){let c=document.getElementById(_),t=document.getElementById("admin-notif-bell");t?.setAttribute("aria-expanded","false"),c?.contains(document.activeElement)&&t?.focus({preventScroll:!0}),c&&(c.hidden=!0),S.refreshTimer&&(clearInterval(S.refreshTimer),S.refreshTimer=0)}function n(){w()?i():f()}function e(){let c=document.querySelector(".admin-dash-topbar-actions");if(!c||document.getElementById("admin-notif-bell"))return;let t=document.createElement("button");if(t.id="admin-notif-bell",t.type="button",t.className="admin-dash-search is-icon-only admin-notif-bell",t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-controls",_),t.setAttribute("aria-expanded",String(w())),t.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),t.title=ServerI18n.t("adminRouteTitle_notifications"),t.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',c.insertBefore(t,c.firstChild),!document.getElementById(_)){let s=document.createElement("div");s.id=_,s.className="admin-notif",s.setAttribute("role","dialog"),s.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),s.hidden=!0,document.body.appendChild(s)}x(),a()}function u(){document.addEventListener("click",c=>{if(c.target.closest("#admin-notif-bell")){c.preventDefault(),n();return}let t=c.target.closest("[data-notif-go]");if(t){C(t.dataset.notifId),i(),location.hash=t.dataset.notifGo,x();return}if(c.target.closest("[data-notif-readall]")){N().forEach(s=>C(s.id)),b(),x();return}w()&&!c.target.closest("#"+_)&&i()}),document.addEventListener("keydown",c=>{c.key==="Escape"&&w()&&i()}),window.addEventListener("hashchange",a),a()}function r(){e(),L()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(e).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),u(),r()})})()});var tn=Se(()=>{(function(){"use strict";let m="sec-audit-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},o={auth:{labelKey:"auditSrc_auth"},fire_token:{label:"Fire Token"},broadcast:{labelKey:"adminRouteTitle_overlay"},moderation:{labelKey:"adminRouteTitle_moderation"},session:{labelKey:"auditSrc_session"}},S={events:[],filterActor:"all",filterSeverity:"all"};function F(){return`
      <div id="${m}" style="display:none" class="admin-audit-page hud-page-stack lg:col-span-2">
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
      </div>`}function T(a){if(!a)return"\u2014";try{let i=new Date(Number(a)*1e3),n=String(i.getHours()).padStart(2,"0"),e=String(i.getMinutes()).padStart(2,"0"),u=String(i.getSeconds()).padStart(2,"0");return`${n}:${e}:${u}`}catch{return"\u2014"}}function C(a){let i=String(a.action||a.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(i)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(i)?"warn":"info"}function L(a){return a==="danger"?"var(--hud-crimson, #f87171)":a==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function H(a){return S.filterActor==="all"||String(a.actor||"").toLowerCase()===S.filterActor}function E(a){return S.filterSeverity==="all"||C(a)===S.filterSeverity}function I(){return S.events.filter(function(a){return H(a)&&E(a)})}function y(a){let i=a&&a.meta&&typeof a.meta=="object"?a.meta:{};return i.target||i.keyword||i.fp||i.fingerprint||i.name||i.mode||i.session||i.hook_id||a.target||""}function g(a,i){let n=a!=null,e=i!=null;if(!n&&!e)return"";let u=n?p(JSON.stringify(a)):"",r=e?p(JSON.stringify(i)):"";return n?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${u}</span> \u2192 <span class="admin-audit-diff-a">${r}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${r}</span></span>`}function R(a){let i=a&&a.meta&&typeof a.meta=="object"?a.meta:{},n=[];a.detail&&n.push(`<span>${p(String(a.detail))}</span>`);let e=g(a.before,a.after);e&&n.push(e);let u=Object.assign({},i);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(c){delete u[c]}),Object.keys(u).length&&n.push(`<code class="admin-ui-code admin-audit-meta-extra">${p(JSON.stringify(u))}</code>`),!n.length){let c=o[a.source],t=c&&(c.labelKey?ServerI18n.t(c.labelKey):c.label)||a.source||ServerI18n.t("auditActor_system");n.push(`<span>${p(String(t))}</span>`)}return n.join(" ")}function _(a){let i="auditActor_"+a,n=ServerI18n.t(i);return n!==i?n:a}function A(a){return a==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":a==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function $(){let a=document.querySelector("[data-audit-rows]");if(!a)return;let i=I();if(!i.length){a.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}a.innerHTML=i.map(function(n){let e=C(n),u=L(e),r=String(n.actor||"system"),c=y(n);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${e}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${p(T(n.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${u};box-shadow:0 0 6px ${u}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${A(r)}">${p(_(r))}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${p(String(n.action||n.kind||"\u2014"))}</span>
              ${c?`<span class="admin-ui-target admin-audit-target">\u2192 ${p(String(c))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${R(n)}</div>
          </div>
        </div>`}).join("")}function N(){let a=document.querySelector("[data-audit-summary]");if(!a)return;let i=I().length,n=S.filterActor==="all"?ServerI18n.t("auditAllRoles"):_(S.filterActor),e={info:"uiLevelInfo",warn:"uiLevelWarn",danger:"uiLevelDanger"},u=S.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):ServerI18n.t(e[S.filterSeverity]||"auditAllLevels");a.textContent=ServerI18n.t("auditSummaryLine",{n:i,actor:n,sev:u})}function x(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(a){a.classList.toggle("is-active",a.dataset.auditActorFilter===S.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(a){a.classList.toggle("is-active",a.dataset.auditSeverityFilter===S.filterSeverity)})}async function b(){try{let a=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!a.ok)return;let i=await a.json(),n=Array.isArray(i.events)?i.events.slice():[];n.sort(function(e,u){return Number(u.ts||0)-Number(e.ts||0)}),S.events=n,x(),$(),N()}catch{}}function d(){let a=I();if(!a.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}window.AdminUtils.downloadAuditJson(a),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:a.length}),!0)}function w(){let a=document.getElementById(m);a&&a.addEventListener("click",function(i){let n=i.target.closest("[data-audit-actor-filter]");if(n){S.filterActor=n.dataset.auditActorFilter||"all",x(),$(),N();return}let e=i.target.closest("[data-audit-severity-filter]");if(e){let u=e.dataset.auditSeverityFilter||"all";S.filterSeverity=S.filterSeverity===u?"all":u,x(),$(),N();return}if(i.target.closest("[data-audit-export]")){d();return}i.target.closest("[data-audit-refresh]")&&b()})}function f(){let a=document.getElementById("settings-grid");!a||document.getElementById(m)||(a.insertAdjacentHTML("beforeend",F()),w())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",f),f(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:b}))})})()});var nn=Se(()=>{(function(){"use strict";let m="sec-audience-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},o=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],S=20,F={records:[],filter:"all",shown:S,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function T(t){if(!t)return o[0];let s=0;for(let l=0;l<t.length;l++)s=s*31+t.charCodeAt(l)>>>0;return o[s%o.length]}function C(t){if(!t)return"\u2014";let s=typeof t=="number"?t*1e3:new Date(t).getTime();if(!s)return"\u2014";let l=Math.max(0,(Date.now()-s)/1e3);return l<60?Math.floor(l)+"s":l<3600?Math.floor(l/60)+"m":l<86400?Math.floor(l/3600)+"h":Math.floor(l/86400)+"d"}function L(t){return t==="blocked"||t==="high"?"is-danger":t==="mid"?"is-warn":"is-success"}function H(){return`
      <div id="${m}" style="display:none" class="admin-audience-page hud-page-stack lg:col-span-2">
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
      </div>`}function E(){let t=F.search.trim().toLowerCase(),s=F.records.slice();return t&&(s=s.filter(function(l){return String(l.nickname||"").toLowerCase().indexOf(t)!==-1||String(l.hash||"").toLowerCase().indexOf(t)!==-1})),s.sort(function(l,h){return F.sort==="last_seen"?(Number(h.last_seen)||0)-(Number(l.last_seen)||0):(Number(h.msgs)||0)-(Number(l.msgs)||0)}),F.filter==="all"?s:F.filter==="flagged"?s.filter(function(l){return l.state==="flagged"||l.state==="blocked"}):F.filter==="extension"?s.filter(function(l){return l.fingerprint&&(l.fingerprint.indexOf("slido")===0||l.fingerprint.indexOf("ext_")===0)}):s}function I(){let t=document.querySelector("[data-aud-stats]");if(!t)return;let s=F.records,l=s.length,h=s.filter(function(K){return K.state==="flagged"}).length,q=s.filter(function(K){return K.state==="blocked"}).length,B=s.reduce(function(K,J){return K+(Number(J.msgs)||0)},0),P=s.filter(function(K){let J=K.last_seen;if(!J)return!1;let re=typeof J=="number"?J*1e3:new Date(J).getTime();return(Date.now()-re)/1e3<300}).length;t.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${l}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${P}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${B}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${h}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${q}</div></div>`}function y(){let t=document.querySelector("[data-aud-filters]");if(!t)return;let s=F.records.length,l=F.records.filter(function(h){return h.state==="flagged"||h.state==="blocked"}).length;t.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:s})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:l})}</button>`}let g="__anon__";function R(t){let s=(t.nickname||"").trim();return!s||s==="\u533F\u540D"}function _(t){let s=t.hash||t.fingerprint||"";return s?s.length>9?s.slice(0,4)+"\u2026"+s.slice(-4):s:"\u2014"}function A(){let t=[],s=[];return E().forEach(function(l){R(l)?s.push(l):t.push(l)}),s.length&&t.push({_anonGroup:!0,_count:s.length,fingerprint:g,msgs:s.reduce(function(l,h){return l+(Number(h.msgs)||0)},0),blocked:s.reduce(function(l,h){return l+(Number(h.blocked)||0)},0),last_seen:Math.max.apply(null,s.map(function(l){return l.last_seen||0})),state:s.some(function(l){return l.state==="blocked"})?"blocked":"active"}),t}function $(){let t=document.querySelector("[data-aud-list]"),s=document.querySelector("[data-aud-summary]");if(!t)return;let l=A(),h=Math.min(l.length,F.shown);if(s&&(s.textContent=ServerI18n.t("audienceShownOfTotal",{n:h,total:l.length})),l.length===0){t.innerHTML="";let K=window.AdminEmpty.render("audience");K.dataset.emptyKind="audience",t.appendChild(K);return}let q=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,B=l.slice(0,h).map(function(K){let J=K.fingerprint||"\u2014",re=K.state==="blocked",z=K._anonGroup?ServerI18n.t("audienceAnonymous"):(K.nickname||"").trim(),M=K._anonGroup?"?":z.slice(0,1),v=T(J);return`
        <div class="admin-aud-row${F.selectedFp===J?" is-selected":""}" data-aud-row data-aud-fp="${p(J)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${v}">${p(M)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${p(z)}</span>
            ${K._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:K._count})}</span>`:""}
            ${re&&!K._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${K._anonGroup?"\u2014":p(_(K))}</span>
          <span class="col col-msgs">${Number(K.msgs)||0}</span>
          <span class="col col-blocked">${Number(K.blocked)||0}</span>
          <span class="col col-seen">${p(C(K.last_seen))}</span>
          <span class="col col-actions">
            ${K._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${p(J)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),P=l.length>h?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";t.innerHTML=q+B+P}function N(t){return t&&F.records.find(function(s){return s.fingerprint===t})||null}function x(t){if(!t)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let s=[],l=Number(t.msgs)||0,h=t.fingerprint||"";t.state==="blocked"&&s.push(ServerI18n.t("audienceRuleBlocked")),t.state==="flagged"&&s.push(ServerI18n.t("audienceRuleFlagged")),l>=25?s.push(ServerI18n.t("audienceRuleMsgOver",{n:l})):l>=15&&s.push(ServerI18n.t("audienceRuleMsgNear",{n:l}));let q=F.records.filter(function(J){return J.ip&&t.ip&&J.ip===t.ip}).length;q>=3&&s.push(ServerI18n.t("audienceRuleSameIp",{n:q})),(h.indexOf("slido")===0||h.indexOf("ext_")===0)&&s.push(ServerI18n.t("audienceRuleBridge")),(t.nickname==="\u533F\u540D"||!t.nickname)&&s.push(ServerI18n.t("audienceRuleNoNick"));let B="normal",P="var(--hud-lime)",K="NORMAL";return t.state==="blocked"?(B="blocked",P="var(--hud-crimson)",K="BLOCKED"):t.state==="flagged"||l>=25?(B="high",P="var(--hud-crimson)",K="HIGH RISK"):(l>=15||q>=3)&&(B="mid",P="var(--hud-amber)",K="MID"),{level:B,color:P,label:K,rules:s}}async function b(t){F.detailLoading=!0;try{let s=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!s.ok){F.detailMessages=[];return}let l=await s.json(),h=Array.isArray(l.records)?l.records:[],q=Date.now()-300*1e3;F.detailMessages=h.filter(function(B){return(B.fingerprint||"")!==t?!1:(B.timestamp?new Date(B.timestamp).getTime():0)>=q}).slice(0,8)}catch{F.detailMessages=[]}finally{F.detailLoading=!1}}function d(){let t=document.querySelector("[data-aud-detail]");if(!t)return;let s=F.selectedFp;if(!s){t.hidden=!0,t.innerHTML="";return}let l=N(s);if(!l){F.selectedFp=null,t.hidden=!0;return}t.hidden=!1;let h=x(l);t.dataset.riskLevel=h.level;let q=T(s),B=!l.nickname||l.nickname==="\u533F\u540D",P=B?ServerI18n.t("audienceAnonymous"):l.nickname,K=B?"?":P.slice(0,1),J="fp:"+(s||"").slice(0,8),re=h.rules.length?h.rules.map(function(M){return"<li>"+p(M)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",z="";F.detailLoading?z='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":F.detailMessages.length===0?z='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":z=F.detailMessages.map(function(M){let v=M.muted?"MASKED":M.banned?"BLOCKED":"SHOWN",k=M.muted?"var(--hud-amber)":M.banned?"var(--hud-crimson)":"var(--hud-lime)",U=M.timestamp?new Date(M.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+p(U)+'</span><span class="m">'+p(M.text||"")+'</span><span class="s" style="color:'+k+'">'+v+"</span></div>"}).join(""),t.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+L(h.level)+'">'+p(h.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+q+'">'+p(K)+'</span><div><div class="nick">'+p(P)+'</div><div class="fp">'+p(J)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+h.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:h.rules.length})+"</div><ul>"+re+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+z+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(l.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+p(s)+'" data-aud-flagged="'+(l.is_flagged?"true":"false")+'">'+(l.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function w(t){F.selectedFp=t,F.detailMessages=[],d(),b(t).then(d)}async function f(){try{let t=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!t.ok)return;let s=await t.json();F.records=Array.isArray(s.entries)?s.entries:[],F.serverStats=s&&s.stats||null,I(),y(),$(),F.selectedFp&&d()}catch{}}async function a(t,s,l){if(t)try{let h=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:t,flagged:!!s,note:l||""})});if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(s?ServerI18n.t("audienceToastFlagged",{fp:t.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:t.slice(0,8)}),!0),f()}catch(h){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:h.message||""}),!1)}}async function i(t,s){if(!t||t==="\u2014")return;let l=s??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:t.slice(0,8)}),"")||"");if(l!==null)try{let h=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:t,reason:l})});if(!h.ok)throw new Error("HTTP "+h.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:t.slice(0,8)}),!0),f()}catch(h){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:h.message||""}),!1)}}async function n(t){if(!(!t||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+p(t.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let l=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:t})});if(!l.ok)throw new Error("HTTP "+l.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),f()}catch(l){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:l.message||""}),!1)}}async function e(t){if(!(!t||t==="\u2014"))try{let s=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let l=await s.json(),q=(Array.isArray(l.rules)?l.rules:[]).filter(function(J){return J&&J.type==="fingerprint"&&J.pattern===t}),B=N(t),P=0;if(B&&B.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(z){return z.ok?z.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(z){return z.target_kind==="fingerprint"&&z.target===t&&z.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:t,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(P=1),q.length===0&&!P){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let K=0;for(let J of q)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:J.rule_id||J.id})}).catch(function(){return{ok:!1}})).ok&&(K+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:K+P,fp:t.slice(0,8)}),!0),f()}catch(s){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:s.message||""}),!1)}}async function u(t){if(!t||t==="\u2014")return;let s=N(t),l=await window.AdminModeration.chooseFingerprintBan({fp:t,nick:s&&s.nickname?s.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(s&&s.is_kicked)});if(!l)return;let h=await window.AdminModeration.applyFingerprintBan(t,l);if(!h.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:h.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:t.slice(0,8),label:l.label}),!0),f()}function r(){let t=document.getElementById(m);t&&(t.addEventListener("input",function(s){let l=s.target.closest("[data-aud-search]");l&&(F.search=l.value||"",F.shown=S,$())}),t.addEventListener("change",function(s){let l=s.target.closest("[data-aud-sort]");l&&(F.sort=l.value,$())}),t.addEventListener("click",function(s){let l=s.target.closest("[data-aud-filter]");if(l){F.filter=l.dataset.audFilter,F.shown=S,y(),$();return}let h=s.target.closest("[data-aud-action='ban']");if(h){s.stopPropagation(),u(h.dataset.audFp);return}if(s.target.closest("[data-aud-action='refresh']")){f();return}if(s.target.closest("[data-aud-action='more']")){F.shown+=S,$();return}if(s.target.closest("[data-aud-action='close-detail']")){F.selectedFp=null,d();return}let K=s.target.closest("[data-aud-action='detail-ban']");if(K){u(K.dataset.audFp);return}let J=s.target.closest("[data-aud-action='detail-safe']");if(J){e(J.dataset.audFp);return}let re=s.target.closest("[data-aud-action='flag']");if(re){s.stopPropagation(),a(re.dataset.audFp,re.dataset.audFlagged!=="true");return}let z=s.target.closest("[data-aud-action='kick']");if(z){s.stopPropagation(),i(z.dataset.audFp);return}let M=s.target.closest("[data-aud-action='unkick']");if(M){s.stopPropagation(),n(M.dataset.audFp);return}let v=s.target.closest("[data-aud-row]");if(!(v&&v.dataset.audFp===g)&&v&&!s.target.closest("button")){w(v.dataset.audFp);return}}))}function c(){let t=document.getElementById("settings-grid");!t||document.getElementById(m)||(t.insertAdjacentHTML("beforeend",H()),r())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",c),c(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:15e3,tick:f}))})})()});var an=Se(()=>{(function(){"use strict";let m=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],p={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},o=2500,S=0,F=0,T=null;function C(){if(T)return T;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),T=y,y}function L(){if(S===0){T&&T.classList.remove("is-on");return}let y=C();y.classList.add("is-on");let g=y.querySelector(".admin-konami-hud-keys");g&&(g.innerHTML=m.map((_,A)=>`<span class="admin-konami-hud-key ${A<S?"is-filled":""}">${p[_]}</span>`).join(""));let R=y.querySelector(".admin-konami-hud-progress");if(R){let _=Math.round(S/m.length*100);R.style.width=_+"%"}}function H(y){S=0,F&&(clearTimeout(F),F=0),y||L()}function E(){F&&clearTimeout(F),F=setTimeout(()=>H(),o)}async function I(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let g=y.target;if(g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA"||g.isContentEditable))return;let R=m[S];if(!(y.key===R||R==="b"&&y.key.toLowerCase()==="b"||R==="a"&&y.key.toLowerCase()==="a")){S=y.key===m[0]?1:0,L(),S>0?E():F&&(clearTimeout(F),F=0);return}if(S++,L(),S>=m.length){H(!0),I();return}E()}),window.AdminKonami={trigger:I}})()});var sn=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function p(e){return e==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:e==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:e==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function o(){let e=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,u=e?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${e?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${m(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${u}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${e?`
            <div class="admin-ui-card admin-fonts-upload-card" id="adminFontDropWrap" style="margin-top:12px">
              <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("fontsUploadCustomLabel")}</div>
              <div
                id="adminFontDrop"
                class="admin-fonts-drop"
                role="button"
                tabindex="0"
                aria-label="${m(ServerI18n.t("uploadFont"))}"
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
    `}var S=null,F=[];function T(e,u){var r=document.getElementById("adminFontEmptyStateHost");if(!r)return;if((e||[]).some(s=>s.type==="uploaded")){r.innerHTML="";return}r.innerHTML="";var t=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:u?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var s=document.getElementById("adminFontFileInput");s&&s.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});t.dataset.emptyKind="fonts",r.appendChild(t)}function C(e,u){let r=e.weight||"\u2014",c=e.sizeLabel||"\u2014",t=e.foundry==="System"||!e.foundry&&e.type==="system"?ServerI18n.t("fontsFoundrySystem"):e.foundry||(e.type==="default"?"Google / Noto":ServerI18n.t("fontsFoundryUploaded")),s=String(e.format||"").toUpperCase()==="SYS"?ServerI18n.t("fontsFoundrySystem"):e.format||"\u2014",l=e.status||e.type,h=`font-family: "${m(e.name)}", sans-serif;`,q=p(l),B=[];if(u){if(l!=="default"&&B.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${m(e.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),l!=="default"){let P=l==="enabled"||l==="system",K=P?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");B.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${m(e.name)}" data-enabled="${P?"true":"false"}">${K}</button>`)}e.type==="uploaded"&&(B.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${m(e.name)}" title="${m(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),B.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${m(e.name)}">${m(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${m(e.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${h}" class="truncate">${m(e.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(B.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${B.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${m(t)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${m(r)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${m(c)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${m(s)}</span><div style="text-align:right">${q}</div></div>`}let L=null,H={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function E(){if(L)return L;try{let e=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return e.ok?(L=(await e.json()).presets||{},L):{}}catch{return{}}}function I(e){return!e||!Number.isFinite(e)?"\u2014":e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/(1024*1024)).toFixed(2)+" MB"}async function y(e){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let u=await E();if(!Object.keys(u).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let r=new Set(["cjk_common","latin"]),c="",t=document.createElement("div");t.className="admin-font-subset-modal-body";let s=()=>{let q=Object.keys(u).map(P=>{let K=H[P]||{label:P,glyphs:"\u2014",estSize:"\u2014"},J=K.labelKey?ServerI18n.t(K.labelKey):K.label,re=r.has(P);return`
          <label class="admin-font-subset-chip${re?" is-active":""}" data-subset-preset="${P}">
            <span class="admin-font-subset-chip-check">${re?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${m(J)}</span>
            <span class="admin-font-subset-chip-range">${m(u[P])}</span>
            <span class="admin-font-subset-chip-meta">${K.glyphs} glyphs \xB7 ${K.estSize}</span>
          </label>`}).join("");t.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${m(e)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${q}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${m(c)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,t.querySelectorAll("[data-subset-preset]").forEach(P=>{P.addEventListener("click",K=>{K.preventDefault();let J=P.dataset.subsetPreset;r.has(J)?r.delete(J):r.add(J),s()})});let B=t.querySelector("[data-subset-custom]");B&&B.addEventListener("input",()=>{c=B.value})};if(s(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:t,width:540}))return;let h=[];if(r.forEach(q=>{u[q]&&h.push(u[q])}),c.trim()&&h.push(c.trim()),!h.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await g(e,h.join(","))}async function g(e,u){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:e}),!0);let r=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(e)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:u})}),c=await r.json().catch(()=>({}));if(r.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!r.ok){window.showToast?.(c.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:r.status}),!1);return}let t=c.saved_bytes||0,s=Math.round((c.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:e,before:I(c.original_size),after:I(c.new_size),pct:s}),!0),A()}catch(r){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:r.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function R(e){try{let u=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:e})});if(!u.ok)throw new Error("HTTP "+u.status);S=e,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:e}),!0),A()}catch(u){console.error("[admin-fonts] set default failed:",u),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function _(e,u){try{let r=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(e)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!u})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast(ServerI18n.t(u?"fontsToggleOffToast":"fontsToggleOnToast",{name:e}),!0),A()}catch(r){console.error("[admin-fonts] toggle failed:",r),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function A(){var e=document.getElementById("adminFontList");if(!e)return;let u=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var r=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!r.ok)throw new Error("HTTP "+r.status);var c=await r.json(),t=c.fonts||[];if(F=t,window.AdminTabs?.setTabCount?.("assets","fonts",t.length||""),T(t,u),t.length===0){e.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,d(t);return}e.innerHTML=t.map(s=>C(s,u)).join(""),d(t),w()}catch(s){console.error("[admin-fonts] fetch failed:",s),e.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,T([],u)}}async function $(e){try{let u=await e.slice(0,4).arrayBuffer(),r=new Uint8Array(u);return r[0]===0&&r[1]===1&&r[2]===0&&r[3]===0?"TTF":r[0]===79&&r[1]===84&&r[2]===84&&r[3]===79?"OTF":r[0]===119&&r[1]===79&&r[2]===70&&r[3]===50?"WOFF2":r[0]===116&&r[1]===114&&r[2]===117&&r[3]===101?"TTF":r[0]===116&&r[1]===116&&r[2]===99&&r[3]===102?"TTC":null}catch{return null}}function N(e,u){let r=document.getElementById("adminFontDropStatus");if(r){if(!e){r.textContent="",r.hidden=!0,r.classList.remove("is-good","is-bad");return}r.hidden=!1,r.textContent=e,r.classList.toggle("is-good",u==="good"),r.classList.toggle("is-bad",u==="bad")}}function x(e){let u=document.getElementById("adminFontUploadError");if(!u)return;if(!e){u.hidden=!0,u.innerHTML="";return}u.hidden=!1,u.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${m(e)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let r=u.querySelector("[data-font-error-retry]");r&&r.addEventListener("click",function(){let c=document.getElementById("adminFontFileInput");c&&c.click()})}async function b(e){if(!e)return;x("");let u=e.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(u)){window.showToast(ServerI18n.t("invalidFileType"),!1),N(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),x(ServerI18n.t("fontsExtNotSupportedFull"));return}if(e.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),N(ServerI18n.t("fontsFileTooLarge"),"bad"),x(ServerI18n.t("fontsFileTooLargeFull"));return}let r=await $(e);if(!r){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),N(ServerI18n.t("fontsMagicInvalid"),"bad"),x(ServerI18n.t("fontsMagicValidationFailed"));return}N(ServerI18n.t("fontsUploadValidated",{magic:r,size:(e.size/1024).toFixed(1)}),"good");try{var c=new FormData;c.append("fontfile",e);var t=await window.csrfFetch("/admin/upload_font",{method:"POST",body:c}),s=await t.json();t.ok?(window.showToast(s.message||ServerI18n.t("fontUploadFallback")),N(ServerI18n.t("fontsUploadedStatus",{filename:e.name}),"good"),x(""),await A()):(window.showToast(s.error||ServerI18n.t("uploadFailed"),!1),N(s.error||ServerI18n.t("uploadFailed"),"bad"),x(s.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(l){console.error("[admin-fonts] upload error:",l),window.showToast(ServerI18n.t("uploadNetworkError"),!1),N(ServerI18n.t("fontsNetworkErrorShort"),"bad"),x(ServerI18n.t("fontsNetworkDisconnected"))}}function d(e){let u=document.getElementById("fontsTotalSize");u&&(u.textContent=ServerI18n.t("fontsTotalCount",{n:e.length}))}function w(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(e=>{e.addEventListener("click",u=>{if(u.target.closest(".admin-font-delete-btn"))return;let r=e.dataset.font,c=document.getElementById("fontsPreviewFamily"),t=document.getElementById("fontsPreviewHeadline"),s=document.getElementById("fontsPreviewLatin"),l=document.getElementById("fontsPreviewCJK");c&&(c.textContent=r);let h=`"${r}", sans-serif`;t&&(t.style.fontFamily=h),s&&(s.style.fontFamily=h),l&&(l.style.fontFamily=h)})})}async function f(){var e=document.getElementById("adminFontFileInput");if(e){var u=e.files&&e.files[0];if(!u){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await b(u),e.value=""}}function a(){let e=document.getElementById("adminFontDrop"),u=document.getElementById("adminFontFileInput");!e||!u||(e.addEventListener("click",r=>{r.target!==u&&u.click()}),e.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),u.click())}),["dragenter","dragover"].forEach(r=>{e.addEventListener(r,c=>{c.preventDefault(),c.stopPropagation(),e.classList.add("is-drag")})}),["dragleave","drop"].forEach(r=>{e.addEventListener(r,c=>{c.preventDefault(),c.stopPropagation(),e.classList.remove("is-drag")})}),e.addEventListener("drop",async r=>{let c=r.dataTransfer&&r.dataTransfer.files;c&&c[0]&&await b(c[0])}))}async function i(e){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",e),confirmLabel:ServerI18n.t("deleteBtn")}))try{var r=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(e),{method:"DELETE"}),c=await r.json();r.ok?(window.showToast(c.message||ServerI18n.t("fontDeleteFallback")),await A()):window.showToast(c.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("[admin-fonts] delete error:",t),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function n(){var e=document.getElementById("assets-grid");if(!(!e||document.getElementById("sec-fonts"))){e.insertAdjacentHTML("beforeend",o());var u=document.getElementById("adminFontFileInput");u&&u.addEventListener("change",f),a();var r=document.getElementById("adminFontList");r&&r.addEventListener("click",function(c){var t=c.target.closest(".admin-font-delete-btn");if(t){c.stopPropagation(),i(t.dataset.name);return}var s=c.target.closest(".admin-font-default-btn");if(s){c.stopPropagation(),R(s.dataset.name);return}var l=c.target.closest(".admin-font-toggle-btn");if(l){c.stopPropagation();let q=l.dataset.enabled==="true";_(l.dataset.name,q);return}var h=c.target.closest(".admin-font-subset-btn");h&&(c.stopPropagation(),y(h.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(c=>c.ok?c.json():null).then(c=>{c&&Array.isArray(c.FontFamily)&&(S=c.FontFamily[3]||null)}).catch(()=>{}).finally(A)}}document.addEventListener("admin-route-mount",({detail:e})=>{e.route==="assets"&&n()}),document.addEventListener("admin-undo-applied",({detail:e})=>{!e||e.area!=="style"||!document.getElementById("sec-fonts")||fetch("/get_settings",{credentials:"same-origin"}).then(u=>u.ok?u.json():null).then(u=>{u&&Array.isArray(u.FontFamily)&&(S=u.FontFamily[3]||null)}).catch(()=>{}).finally(A)})})()});var on=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let p="sec-scheduler",o=5e3,S=null;function F(f,a,i,n){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${f}">
        <input type="text" placeholder="${L(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${L(a)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${L(i||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${n||48}" />
        <button type="button" class="admin-ui-action is-danger scheduler-remove-msg" title="${L(ServerI18n.t("remove"))}" aria-label="${L(ServerI18n.t("remove"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function T(f){var a=f==="active"?"is-success":f==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+a+'" title="'+L(f)+'"></span>'}function C(f){let a=f.state==="paused",i=f.repeat_count===void 0?"\u2014":f.repeat_count===-1?"\u221E":String(f.repeat_count),n=f.repeat_count>0&&typeof f.remaining=="number"?String(f.repeat_count-f.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${L(f.id)}">
        ${T(f.state)}
        <div>
          <div class="admin-scheduler-job-title">#${m(f.id)}</div>
          <div class="admin-scheduler-job-meta">${m(ServerI18n.t("schedulerMessages"))} ${f.messages?f.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${f.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${m(n)}</span>
        <span class="admin-scheduler-job-val">${m(i)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${a?"is-primary":"is-warn"}"
            data-job-id="${L(f.id)}" data-action="${a?"resume":"pause"}">
            ${m(ServerI18n.t(a?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${L(f.id)}"
            title="${L(ServerI18n.t("cancelJobBtn"))}" aria-label="${L(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function L(f){return m(f)}function H(){let f=document.querySelectorAll("#schedulerMessages [data-msg-index]"),a=[];return f.forEach(function(i){let n=i.querySelector(".scheduler-msg-text").value.trim(),e=i.querySelector(".scheduler-msg-color").value,u=parseInt(i.querySelector(".scheduler-msg-size").value,10)||48;n&&a.push({text:n,color:e,size:u})}),a}function E(f,a,i){let n=document.getElementById("schedulerMessages");if(!n)return;let e=n.children.length;n.insertAdjacentHTML("beforeend",F(e,f||"",a||"#ffffff",i||48))}function I(f){let a=f.closest("[data-msg-index]");a&&a.remove();let i=document.getElementById("schedulerMessages");i&&i.querySelectorAll("[data-msg-index]").forEach(function(n,e){n.dataset.msgIndex=e})}async function y(){let f=H();if(f.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let a=parseInt(document.getElementById("schedulerInterval").value,10);if(!a||a<1||a>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let i=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(i)||i<-1||i>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let n=document.getElementById("schedulerCreateBtn");n&&(n.disabled=!0);try{let e=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:f,interval_sec:a,repeat_count:i})}),u=await e.json();e.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await x()):showToast(u.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(e){console.error("Scheduler create error:",e),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{n&&(n.disabled=!1)}}function g(f){return"msg"}function R(f){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[f]||"\u25C8"}function _(f){return f.next_run_at?new Date(f.next_run_at*1e3).getHours():new Date().getHours()}function A(f){if(f.next_run_at){let a=new Date(f.next_run_at*1e3);return String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}return"--:--"}function $(f){let a=f.id||"job",i=Array.isArray(f.messages)?f.messages.length:null;return i!=null?ServerI18n.t("schJobDesc",{id:a,n:i}):"#"+a}function N(f){let a=document.querySelector("[data-sch-timeline]");if(!a)return;let i=[],n=new Date().getHours();for(let u=0;u<24;u++){let r=u>=Math.max(0,n-1)&&u<=Math.min(23,n+2);i.push('<div class="admin-sch-timeline-hour'+(r?" is-peak":"")+'">'+String(u).padStart(2,"0")+"</div>")}let e=(f||[]).map(function(u){let r=g(u),c=R(r),t=u.state!=="paused";return'<div class="admin-sch-timeline-row'+(t?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+m(A(u))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+r+'">'+c+'</span><span class="admin-sch-evt-desc">'+m($(u))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(t?" is-on":"")+'">'+ServerI18n.t(t?"uiOn":"uiOff")+"</span></div></div>"}).join("");a.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+i.join("")+"</div></div>"+e}async function x(){let f=document.getElementById("schedulerJobsList"),a=document.getElementById("schedulerJobsCount");if(f)try{let i=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!i.ok){f.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadJobsFailed"))+"</div>",a&&(a.textContent="\u2014");return}let n=await i.json();if(!Array.isArray(n.jobs)){f.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadJobsFailed"))+"</div>",a&&(a.textContent="\u2014");return}a&&(a.textContent=ServerI18n.t("schItemCount",{n:n.jobs.length})),N(n.jobs);let e=document.querySelector("[data-sch-meta]");if(e){let u=new Date().toISOString().slice(0,10);e.textContent=ServerI18n.t("schTodayMeta",{date:u,n:n.jobs.length})}if(n.jobs.length===0){f.innerHTML="";let u=window.AdminEmpty.render("scheduler");u.dataset.emptyKind="scheduler",f.appendChild(u);return}f.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+m(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+m(ServerI18n.t("schColInterval"))+"</span><span>"+m(ServerI18n.t("schColSent"))+"</span><span>"+m(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+n.jobs.map(C).join("")}catch(i){console.error("Scheduler fetch error:",i),f.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadJobsError"))+"</div>"}}async function b(f,a){try{let i=await csrfFetch("/admin/scheduler/"+encodeURIComponent(a),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:f})}),n=await i.json();i.ok?(showToast(a==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await x()):showToast(n.error||ServerI18n.t("actionFailed"),!1)}catch(i){console.error("Scheduler toggle error:",i),showToast(ServerI18n.t("actionFailed"),!1)}}async function d(f){try{let a=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:f})}),i=await a.json();a.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await x()):showToast(i.error||ServerI18n.t("cancelFailed"),!1)}catch(a){console.error("Scheduler cancel error:",a),showToast(ServerI18n.t("cancelFailed"),!1)}}function w(){let f=document.getElementById("settings-grid");if(!f||document.getElementById(p))return;f.insertAdjacentHTML("beforeend",`
      <details id="${p}" class="admin-dsp2-fold lg:col-span-2">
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
              <button type="button" id="schedulerAddMsg" class="admin-ui-action admin-sch-add-msg">${m(ServerI18n.t("addMessageBtn"))}</button>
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
                <button type="button" id="schedulerCreateBtn" class="admin-ui-action is-primary admin-sch-create-btn">${m(ServerI18n.t("createBtn"))}</button>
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
            ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):m(ServerI18n.t("loadingJobs"))}
          </div>
        </div>
        </div>
      </details>
    `),E("","#ffffff",48);let a=document.getElementById("schedulerMessages");a&&a.addEventListener("click",function(u){let r=u.target.closest(".scheduler-remove-msg");r&&I(r)});let i=document.getElementById("schedulerAddMsg");i&&i.addEventListener("click",function(){E("","#ffffff",48)});let n=document.getElementById("schedulerCreateBtn");n&&n.addEventListener("click",y);let e=document.getElementById("schedulerJobsList");e&&e.addEventListener("click",function(u){let r=u.target.closest(".scheduler-job-toggle");if(r){b(r.dataset.jobId,r.dataset.action);return}let c=u.target.closest(".scheduler-job-cancel");c&&d(c.dataset.jobId)}),S||(S=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(p)},intervalMs:o,tick:x}),window.addEventListener("beforeunload",function(){S&&(S(),S=null)}))}document.addEventListener("admin-route-mount",({detail:f})=>{f.route==="system"&&f.leaf==="integrations"&&w()})})()});var rn=Se(()=>{(function(){"use strict";let m="admin-security-v2-page";var p=window.AdminUtils.escapeHtml;let o=null,S=!1,F=!1,T=0;function C(){let t=s=>ServerI18n.t(s);return`
        <div id="${m}" class="admin-security-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${t("security2PageTitle")}</h2>
          <p class="admin-ui-page-note">${t("security2PageNote")}</p>
        </div>

        <div class="admin-ui-group-label">${t("security2CardPasswordTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2PwRowLabel")}
              <span class="sub">${t("security2PwDiscloseHint")}</span>
            </span>
            <span class="val">
              <button type="button" class="admin-ui-action" data-sec-disclose="sec2-pw-form">${t("security2SubmitChangePassword")}\u2026</button>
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
              <button type="submit" class="admin-ui-action is-primary admin-sec-action">${t("security2SubmitChangePassword")}</button>
            </form>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${t("security2CurrentSessionRowLabel")}</span>
            <span class="val" id="sec2-session-self-line">\u2014</span>
          </div>
        </div>

        <div class="admin-ui-group-label">${t("security2CardWsTokenTitle")}</div>
        <div class="admin-ui-group admin-security-ws">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2WsTokenToggleLabel")}
              <span class="sub" id="sec2-wsa-toggle-hint">${t("security2WsTokenToggleHint")}</span>
            </span>
            <span class="val">
              <span id="sec2-wsa-status" class="admin-ui-chip admin-sec-status-chip" role="status">${t("security2Loading")}</span>
              <input id="sec2-wsa-toggle" type="checkbox" class="admin-ui-checkbox" aria-label="${t("security2WsTokenToggleLabel")}" aria-describedby="sec2-wsa-toggle-hint sec2-wsa-connection-hint" disabled />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall admin-security-ws-token-row">
            <input id="sec2-wsa-token" type="password" class="admin-ui-input admin-ui-grow" aria-label="${t("security2CardWsTokenTitle")}" placeholder="${t("security2NotConfigured")}" autocomplete="off" spellcheck="false" disabled />
            <span class="val">
              <button type="button" id="sec2-wsa-reveal" class="admin-ui-action admin-sec-token-action" aria-label="${t("security2WsAuthRevealLabel")}" aria-pressed="false" disabled>${t("security2WsAuthRevealLabel")}</button>
              <button type="button" id="sec2-wsa-copy" class="admin-ui-action admin-sec-token-action" disabled>${t("security2CopyButton")}</button>
              <button type="button" id="sec2-wsa-rotate" class="admin-ui-danger-btn" disabled>${t("security2RegenerateButton")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${t("security2LastRotationLabel")}</span>
            <span class="val">
              <span id="sec2-wsa-lastrot" class="admin-security-timestamp">\u2014</span>
              <button type="button" id="sec2-wsa-save" class="admin-ui-action is-primary" disabled>${t("security2SaveButton")}</button>
            </span>
          </div>
        </div>
        <p id="sec2-wsa-disabled-warning" class="admin-ui-notice is-warn" role="status" hidden>${t("security2WsAuthDisabledWarning")}</p>
        <p id="sec2-wsa-draft-hint" class="admin-ui-notice is-warn" role="status" hidden>${t("security2WsAuthDraftHint")}</p>
        <p id="sec2-wsa-saving-hint" class="admin-ui-notice" role="status" hidden>${t("security2WsAuthSavingHint")}</p>
        <p id="sec2-wsa-load-error" class="admin-ui-notice is-danger" role="alert" hidden>${t("security2WsAuthLoadFailed")}</p>
        <p id="sec2-wsa-connection-hint" class="admin-ui-page-note">${t("security2WsAuthConnectionHint")}</p>
        <details class="admin-security-ws-migration">
          <summary>${t("security2WsAuthMigrationTitle")}</summary>
          <ol>
            <li>${t("security2WsAuthMigrationPrepare")}</li>
            <li>${t("security2WsAuthMigrationDesktop")}</li>
            <li>${t("security2WsAuthMigrationEnable")}</li>
            <li>${t("security2WsAuthMigrationVerify")}</li>
          </ol>
        </details>

        <div class="admin-ui-group-label">${t("security2CardIpTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2IpToggleLabel")}
              <span class="sub" id="sec2-ip-status-line">\u2014</span>
            </span>
            <span class="val">
              <span id="sec2-ip-dot" class="admin-ui-dot is-amber"></span>
              <span id="sec2-ip-status-chip" class="admin-ui-chip admin-sec-status-chip">${t("security2Loading")}</span>
              <input id="sec2-ip-toggle" type="checkbox" class="admin-ui-checkbox" />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <textarea id="sec2-ip-entries" class="admin-ui-input admin-ui-grow" rows="3" spellcheck="false" placeholder="127.0.0.1/32"></textarea>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${t("security2CurrentIpLabel")}</span>
            <span class="val">
              <span id="sec2-ip-current" class="admin-security-timestamp">\u2014</span>
              <button type="button" id="sec2-ip-save" class="admin-ui-action is-primary">${t("security2SaveButton")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${t("security2CardAuditTitle")}</span>
            <span class="val"><a href="#/history/audit" class="admin-ui-action">${t("security2ViewFullLogLink")}</a></span>
          </div>
        </div>

        <div class="admin-ui-group-label">${t("security2CardCorsTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2CorsOriginsRowLabel")}
              <span class="sub" id="sec2-cors-origins-line">\u2014</span>
            </span>
            <textarea id="sec2-cors-origins" class="admin-ui-input" rows="2" spellcheck="false" placeholder="*"></textarea>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2CorsCredentialsToggleLabel")}
              <span class="sub" id="sec2-cors-credentials-line">\u2014</span>
            </span>
            <span class="val">
              <span id="sec2-cors-cred-dot" class="admin-ui-dot is-lime"></span>
              <input id="sec2-cors-credentials" type="checkbox" class="admin-ui-checkbox" />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2CorsMethodsLabel")}<span class="sub" id="sec2-cors-methods-line">\u2014</span></span>
            <span class="val">
              <input id="sec2-cors-methods" type="text" class="admin-ui-input" spellcheck="false" placeholder="GET, POST, DELETE, PATCH, OPTIONS" />
              <button type="button" id="sec2-cors-save" class="admin-ui-action is-primary">${t("security2SaveButton")}</button>
            </span>
          </div>
        </div>

        <div class="admin-ui-group-label">HTTPS / TLS</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2StatusLabel")}
              <span class="sub">${t("security2TlsRecommendationNote")}</span>
            </span>
            <span class="val">
              <span class="admin-ui-dot" id="sec2-tls-dot"></span>
              <span id="sec2-tls-status">\u2014</span>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${t("security2HstsLabel")}</span>
            <span class="val" id="sec2-hsts-status">\u2014</span>
          </div>
        </div>

        <div class="admin-ui-danger-label">${t("security2CardDangerTitle")}</div>
        <div class="admin-ui-group is-danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2RevokeApiTokensTitle")}
              <span class="sub">${t("security2RevokeApiTokensDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="revoke-tokens">${t("security2RevokeButton")}\u2026</button></span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2RevokeFireTokenTitle")}
              <span class="sub">${t("security2RevokeFireTokenDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="revoke-firetoken">${t("security2RevokeButton")}\u2026</button></span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${t("security2ResetWsTokenTitle")}
              <span class="sub">${t("security2ResetWsTokenDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="reset-ws">${t("security2RegenerateButton")}\u2026</button></span>
          </div>
        </div>
      </div>`}function L(t){if(!t)return 0;let s=0;t.length>=8&&s++,t.length>=12&&s++;let l=(/[a-z]/.test(t)?1:0)+(/[A-Z]/.test(t)?1:0)+(/\d/.test(t)?1:0)+(/[^\w]/.test(t)?1:0);return l>=2&&s++,l>=3&&s++,Math.min(4,s)}function H(t){let s=document.getElementById("sec2-pw-meter"),l=document.getElementById("sec2-pw-label");if(!s||!l)return;let h=L(t),q=[0,25,50,75,100],B=["","is-bad","is-warn","is-warn","is-good"],P=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];s.style.width=q[h]+"%",s.className=B[h],l.textContent=P[h]}async function E(t){t.preventDefault();let s=document.getElementById("sec2-pw-current").value,l=document.getElementById("sec2-pw-new").value,h=document.getElementById("sec2-pw-confirm").value;if(!s||!l||!h){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(l.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(l!==h){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let q=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:s,new_password:l,confirm_password:h})}),B=await q.json().catch(()=>({}));q.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),H(""),B.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(B.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(q){console.error("Password change error:",q),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function I(){let t=++T,s=document.getElementById("sec2-wsa-status");F=!0,y(!0),s.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let l=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!l.ok)throw new Error(l.status);let h=await l.json();if(t!==T)return!1;o={require_token:!!h.require_token,token:h.token||""},document.getElementById("sec2-wsa-toggle").checked=!!h.require_token,document.getElementById("sec2-wsa-token").value=h.token||"",s.textContent=h.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),s.className="admin-ui-chip admin-sec-status-chip "+(h.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,_();let q=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=q?new Date(parseInt(q,10)).toLocaleString():"\u2014",!0}catch{return t!==T||(o=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,s.textContent=ServerI18n.t("security2LoadFailed"),s.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{t===T&&(F=!1,y(S||!o),S||_())}}function y(t){["toggle","token","save","rotate","copy","reveal"].forEach(s=>{document.getElementById("sec2-wsa-"+s).disabled=t}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",t)}function g(){return S||F||!o?!1:(S=!0,++T,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function R(){if(S=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(F||!o),o&&!F){let t=document.getElementById("sec2-wsa-status");t.textContent=ServerI18n.t(o.require_token?"security2StatusEnabled":"security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(o.require_token?"is-active":""),_()}}function _(){if(S||F||!o)return;document.getElementById("sec2-wsa-disabled-warning").hidden=o.require_token;let t=document.getElementById("sec2-wsa-toggle").checked!==o.require_token||document.getElementById("sec2-wsa-token").value.trim()!==o.token;document.getElementById("sec2-wsa-draft-hint").hidden=!t}function A(t){return String(t||"").split(/\n+/).map(s=>s.trim()).filter(Boolean)}function $(t){return String(t||"").split(",").map(s=>s.trim().toUpperCase()).filter(Boolean)}function N(t,s){let l=document.getElementById(t);l&&(l.textContent=s==null||s===""?"\u2014":String(s))}async function x(){try{let t=await fetch("/admin/security/settings",{credentials:"same-origin"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||t.status);let l=s.ip_allowlist||{},h=s.cors||{},q=s.tls||{},B=!!l.enabled,P=Array.isArray(l.entries)?l.entries:[],K=document.getElementById("sec2-ip-dot"),J=document.getElementById("sec2-ip-status-chip"),re=document.getElementById("sec2-ip-toggle"),z=document.getElementById("sec2-ip-entries");K&&(K.classList.toggle("is-lime",B),K.classList.toggle("is-amber",!B)),J&&(J.textContent=B?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),J.className="admin-ui-chip admin-sec-status-chip "+(B?"is-active":"is-warn")),re&&(re.checked=B),z&&(z.value=P.join(`
`)),N("sec2-ip-current",l.current_ip||"\u2014"),N("sec2-ip-status-line",B?ServerI18n.t("security2IpStatusEnabled",{n:P.length}):ServerI18n.t("security2IpStatusDisabled"));let M=Array.isArray(h.origins)?h.origins:["*"],v=Array.isArray(h.methods)?h.methods:[],k=document.getElementById("sec2-cors-origins"),U=document.getElementById("sec2-cors-credentials"),O=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");k&&(k.value=M.join(`
`)),U&&(U.checked=!!h.supports_credentials),O&&(O.value=v.join(", ")),W&&(W.classList.toggle("is-lime",!h.supports_credentials),W.classList.toggle("is-amber",!!h.supports_credentials)),N("sec2-cors-origins-line",M.join(", ")),N("sec2-cors-credentials-line",h.supports_credentials?"true":"false"),N("sec2-cors-methods-line",v.join(", "));let ee=q.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:q.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");N("sec2-hsts-status",ee)}catch(t){console.error("Security settings load error:",t);let s=document.getElementById("sec2-ip-status-chip");s&&(s.textContent=ServerI18n.t("security2LoadFailed"),s.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function b(t){let s={};if(t==="ip")s.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:A(document.getElementById("sec2-ip-entries")?.value||"")};else if(t==="cors"){let l=A(document.getElementById("sec2-cors-origins")?.value||"");s.cors={origins:l.length?l:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:$(document.getElementById("sec2-cors-methods")?.value||"")}}try{let l=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),h=await l.json().catch(()=>({}));if(!l.ok){window.showToast&&showToast(h.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await x()}catch(l){console.error("Security settings save error:",l),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function d(){if(S||F||!o)return;let t=document.getElementById("sec2-wsa-toggle").checked,s=document.getElementById("sec2-wsa-token").value.trim();if(t&&!s){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(g())try{let l=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:t,token:s})}),h=await l.json().catch(()=>({}));l.ok?await I()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(h.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}async function w(){if(!(S||F||!o||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&g())try{let s=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),l=await s.json().catch(()=>({}));if(s.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await I()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(l.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{R()}}function f(){let t=document.getElementById("sec2-wsa-token").value;if(!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(t,ServerI18n.t("security2ToastCopied"))}function a(){let t=document.getElementById("sec2-wsa-token");t.type=t.type==="password"?"text":"password";let s=t.type==="text",l=document.getElementById("sec2-wsa-reveal");l.setAttribute("aria-pressed",String(s)),l.textContent=ServerI18n.t(s?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),l.setAttribute("aria-label",l.textContent)}async function i(t){if(t==="reset-ws"&&(S||F||!o))return;let s={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:h=>ServerI18n.t("security2ToastApiTokensRevoked",{n:h.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[t];if(!(!s||!await window.HudConfirm?.open({icon:"\u26A0",title:s.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:s.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:s.severity||"warn",defaultFocus:"cancel",body:s.confirm,confirmLabel:s.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(t==="reset-ws"&&!g()))try{let h=await window.csrfFetch(s.url,{method:"POST"}),q=await h.json().catch(()=>({}));if(!h.ok){window.showToast&&showToast(q.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(t==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await I())return}window.showToast&&showToast(s.ok(q),!0)}catch(h){console.error("Security danger action error:",h),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{t==="reset-ws"&&R()}}function n(){let t=document.getElementById("sec2-session-self-line");if(t){let h=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),q=navigator.platform||navigator.userAgentData?.platform||"",B=h?h[0].split("/")[0]:"Browser";t.textContent=ServerI18n.t("security2SessionSelfLine",{browser:B,platform:q})}let s=document.getElementById("sec2-tls-dot"),l=document.getElementById("sec2-tls-status");if(s&&l){let h=location.protocol==="https:";s.classList.add(h?"is-lime":"is-crimson"),l.textContent=h?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function e(){let t=document.getElementById("sec2-pw-form");t&&t.addEventListener("submit",E);let s=document.getElementById("sec2-pw-new");s&&s.addEventListener("input",l=>H(l.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",d),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",w),document.getElementById("sec2-wsa-copy")?.addEventListener("click",f),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",a),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",_),document.getElementById("sec2-wsa-token")?.addEventListener("input",_),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>b("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>b("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(l=>{l.addEventListener("click",()=>{let h=document.querySelector(`[data-sec-disclosure="${l.dataset.secDisclose}"]`);h&&(h.hidden=!h.hidden,l.setAttribute("aria-expanded",h.hidden?"false":"true"),h.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(l=>{l.dataset.secBound!=="1"&&(l.dataset.secBound="1",l.addEventListener("click",()=>i(l.dataset.secDanger)))}),n(),I(),x()}function u(){let t=document.querySelector(".admin-dash-grid"),s=document.getElementById(m);if(!t||!s)return;let l=(t.dataset.activeLeaf||t.dataset.activeRoute)==="security";s.style.display=l?"":"none",!(!l||s.dataset.bound)&&(s.dataset.bound="1",e())}function r(){let t=document.getElementById("settings-grid");!t||document.getElementById(m)||(t.insertAdjacentHTML("beforeend",C()),u())}function c(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),document.addEventListener("admin-route-applied",u),r())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c()})()});var ln=Se(()=>{(function(){"use strict";let m="admin-backup-v2-page",o=(Z,te)=>ServerI18n.t(Z,te),S=Z=>window.AdminUtils.escapeHtml(Z),F=["full","settings","assets","records","audit"],T={full:"backupKindFull",settings:"backupKindSettings",assets:"backupKindAssets",records:"backupKindRecords",audit:"backupKindAudit"},C=[["live","historyV2RangeLive"],["1h","historyV2Range1h"],["24h","historyV2Range24h"],["today","sessionsBucketToday"],["yest","sessionsBucketYesterday"],["7d","historyV2Range7d"],["custom","historyV2RangeCustom"]],L=[["24h","historyV2Range24h"],["7d","historyV2Range7d"],["all","backupAuditRangeAll"]];function H(Z,te){return Z.map(([ue,le])=>`<option value="${ue}"${ue===te?" selected":""}>${S(o(le))}</option>`).join("")}function E(Z,te,ue){return`<label class="admin-ui-group-row" for="${Z}">
            <span class="lbl">${S(o(te))}${ue?`<span class="sub" id="${ue}"></span>`:""}</span>
            <span class="val"><input type="checkbox" class="admin-ui-checkbox" id="${Z}" /></span>
          </label>`}function I(){return`
      <div id="${m}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${S(o("backupPageTitle"))}</h2>
          <p class="admin-ui-page-note">${S(o("backupPageNote"))}</p>
        </div>

        <div class="admin-ui-group" data-zone="export">
          <label class="admin-ui-group-row" for="bk2-kind">
            <span class="lbl">${S(o("backupExportWhat"))}</span>
            <span class="val">
              <select id="bk2-kind" class="admin-ui-select">
                ${F.map(Z=>`<option value="${Z}">${S(o(T[Z]))}</option>`).join("")}
              </select>
            </span>
          </label>

          <div data-bk2-kind="full">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${S(o("backupPackContentList"))}
                <span class="sub" id="bk2-pack-summary">${S(o("backupCalculatingSize"))}</span>
              </span>
            </div>
            ${E("bk2-pack-include-credentials","backupIncludeCredentials")}
            ${E("bk2-pack-include-records","backupIncludeRecords","bk2-records-size")}
          </div>

          <div data-bk2-kind="settings" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${S(o("backupSettingsSnapshotDesc"))}</span>
            </div>
          </div>

          <div data-bk2-kind="assets" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${S(o("backupAssetContentList"))}
                <span class="sub" id="bk2-assets-summary">${S(o("backupCalculatingAssetSize"))}</span>
              </span>
            </div>
          </div>

          <div data-bk2-kind="records" hidden>
            <label class="admin-ui-group-row" for="bk2-rec-range">
              <span class="lbl">${S(o("backupRecordsRange"))}</span>
              <span class="val"><select id="bk2-rec-range" class="admin-ui-select">${H(C,"24h")}</select></span>
            </label>
            <div class="admin-ui-group-row" id="bk2-rec-custom" hidden>
              <span class="lbl">${S(o("historyV2RangeCustom"))}</span>
              <span class="val">
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-from" aria-label="${S(o("historyV2From"))}" />
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-until" aria-label="${S(o("historyV2Until"))}" />
              </span>
            </div>
            <label class="admin-ui-group-row" for="bk2-rec-format">
              <span class="lbl">${S(o("backupRecordsFormat"))}</span>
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
              <span class="lbl">${S(o("backupRecordsRange"))}
                <span class="sub">${S(o("backupAuditNote"))}</span>
              </span>
              <span class="val"><select id="bk2-audit-range" class="admin-ui-select">${H(L,"24h")}</select></span>
            </label>
          </div>

          <div class="admin-ui-group-row">
            <span class="lbl"><span class="sub" id="bk2-export-status" role="status" aria-live="polite"></span></span>
            <span class="val">
              <button type="button" id="bk2-download" class="admin-ui-action is-primary">${S(o("backupDownloadBtn"))}</button>
            </span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-restore-fold">
          <summary class="admin-ui-page-title">${S(o("backupGroupRestore"))}</summary>
          <div class="admin-ui-group" data-zone="restore">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${S(o("backupRestorePick"))}
                <span class="sub">${S(o("backupRestoreNote"))}</span>
              </span>
              <span class="val">
                <input id="bk2-restore-file" type="file" accept=".json,.tar.gz,.tgz,application/json,application/gzip,application/x-gzip" class="admin-ui-input" aria-label="${S(o("backupRestorePick"))}" />
                <button type="button" id="bk2-restore-dryrun" class="admin-ui-action">${S(o("backupDryRunBtn"))}</button>
                <button type="button" id="bk2-restore-apply" class="admin-ui-danger-btn" disabled title="${S(o("backupApplyDisabledTitle"))}">${S(o("backupApplyBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row"><pre id="bk2-restore-out" class="admin-backup-diff" hidden></pre></div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-danger-fold">
          <summary class="admin-ui-page-title">${S(o("backupGroupDanger"))}</summary>
          <div class="admin-ui-group is-danger" data-zone="danger">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${S(o("backupSecClearHistory"))}
                <span class="sub">${S(o("backupClearHistoryDesc"))}</span>
              </span>
              <span class="val">
                <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${S(o("backupClearBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${S(o("backupSecFactoryReset"))}
                <span class="sub">${S(o("backupFactoryResetDesc"))}</span>
              </span>
              <span class="val">
                <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" aria-label="${S(o("backupEnterResetToConfirm"))}" />
                <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${S(o("backupFactoryResetBtn"))}</button>
              </span>
            </div>
          </div>
        </details>
      </div>`}function y(Z,te){window.showToast&&window.showToast(Z,te)}function g(Z){let te=document.getElementById("bk2-export-status");te&&(te.textContent=Z||"")}function R(Z){let te=Z||0;return te<1024*1024?Math.max(1,Math.round(te/1024))+" KB":(te/(1024*1024)).toFixed(1)+" MB"}function _(Z,te){let ue=URL.createObjectURL(Z),le=document.createElement("a");le.href=ue,le.download=te,document.body.appendChild(le),le.click(),le.remove(),setTimeout(()=>URL.revokeObjectURL(ue),4e3)}function A(Z){window.location.href=Z}function $(){return new Date().toISOString().replace(/[:.]/g,"-")}function N(){return document.getElementById("bk2-kind")?.value||"full"}function x(Z){document.querySelectorAll(`#${m} [data-bk2-kind]`).forEach(te=>{te.hidden=te.dataset.bk2Kind!==Z}),g(""),Z==="records"&&t()}async function b(){let Z=document.getElementById("bk2-pack-summary"),te=document.getElementById("bk2-records-size");if(Z)try{let ue=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!ue.ok){Z.textContent=o("backupPreviewUnavailable");return}d=await ue.json(),w(),te&&(te.textContent=o("backupSizeOnly",{size:R((d.options||{}).records)}))}catch{Z.textContent=o("backupPreviewFailedNetwork")}}let d=null;function w(){let Z=document.getElementById("bk2-pack-summary");if(!Z||!d)return;let te=d,ue=!!document.getElementById("bk2-pack-include-records")?.checked,le=(te.total_bytes||0)+(ue&&(te.options||{}).records||0),Ee=o("backupPackSizeSummary",{count:te.file_count||0,size:R(le)});le>67108864&&(Ee+=" "+o("backupPackOverRestoreLimit")),Z.textContent=Ee}async function f(){let Z=document.getElementById("bk2-assets-summary");if(Z)try{let te=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!te.ok){Z.textContent=o("backupAssetPreviewUnavailable");return}let ue=await te.json();Z.textContent=o("backupPackSizeSummary",{count:ue.file_count||0,size:R(ue.total_bytes)})}catch{Z.textContent=o("backupAssetPreviewFailedNetwork")}}function a(){let Z=new URLSearchParams;document.getElementById("bk2-pack-include-credentials")?.checked&&Z.set("include_credentials","1"),document.getElementById("bk2-pack-include-records")?.checked&&Z.set("records","1");let te=Z.toString();A("/admin/backup/export"+(te?"?"+te:"")),g(o("backupDownloadingFullSnapshot"))}function i(){A("/admin/backup/assets/export"),g(o("backupDownloadingAssetPack"))}async function n(){try{let Z=await fetch("/get_settings",{credentials:"same-origin"});if(!Z.ok)throw new Error(String(Z.status));let te=await Z.json(),ue=["password","token","secret","hash"],le={};Object.keys(te||{}).forEach($e=>{ue.some(D=>$e.toLowerCase().includes(D))||(le[$e]=te[$e])});let Ee=JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:le},null,2);_(new Blob([Ee],{type:"application/json"}),"danmu-settings-"+$()+".json"),g(o("backupSettingsSnapshotDownloaded"))}catch{g(o("backupSnapshotFailed")),y(o("backupSnapshotFailed"),!1)}}function e(){let Z=document.getElementById("bk2-rec-range")?.value||"24h",te=new URLSearchParams({format:document.getElementById("bk2-rec-format")?.value||"csv",rawText:"1",polls:document.getElementById("bk2-rec-polls")?.checked?"1":"0",masked:document.getElementById("bk2-rec-blocked")?.checked?"1":"0",metadata:document.getElementById("bk2-rec-pii")?.checked?"1":"0"});if(Z==="live")return te.set("range","live"),te;let ue=new Date,le;if(Z==="custom"){if(le=new Date(document.getElementById("bk2-rec-from")?.value||""),ue=new Date(document.getElementById("bk2-rec-until")?.value||""),!(le<ue))throw new Error(o("historyV2InvalidRange"))}else if(Z==="today"||Z==="yest")le=new Date(ue.getFullYear(),ue.getMonth(),ue.getDate()),Z==="yest"&&(ue=new Date(le),le.setDate(le.getDate()-1));else{let Ee={"1h":1,"24h":24,"7d":168}[Z]||24;le=new Date(ue.getTime()-Ee*36e5)}return te.set("since",le.toISOString()),te.set("until",ue.toISOString()),te}async function u(Z){let te=await fetch("/admin/history/selection?"+Z,{credentials:"same-origin",cache:"no-store"});if(!te.ok){let ue=await te.json().catch(()=>({})),le=ue&&ue.error;throw new Error(le&&String(le).startsWith("historyV2")?o(le):"HTTP "+te.status)}return te}let r=0,c=null;function t(){let Z=++r;clearTimeout(c);let te=document.getElementById("bk2-rec-custom");te&&(te.hidden=document.getElementById("bk2-rec-range")?.value!=="custom"),g(""),c=setTimeout(async()=>{try{let ue=e();ue.set("preview","1");let le=await(await u(ue)).json();if(Z!==r)return;g(le.count?o("historyV2Coverage",{count:le.count,first:new Date(le.first).toLocaleString(ServerI18n.dateLocale?.()),last:new Date(le.last).toLocaleString(ServerI18n.dateLocale?.())}):o("historyV2NoMatchingRecords"))}catch(ue){Z===r&&g(ue.message)}},250)}async function s(){r++,clearTimeout(c);try{let Z=e(),te=await u(Z),ue=await te.blob(),le=Number(te.headers.get("X-Record-Count"))||0;_(ue,"danmu-history-"+$()+"."+Z.get("format")),g(o("historyV2ToastExported",{n:le}))}catch(Z){g(o("historyV2ToastExportFailed",{msg:Z.message})),y(o("historyV2ToastExportFailed",{msg:Z.message}),!1)}}async function l(){try{let Z=await fetch("/admin/audit?limit=500",{credentials:"same-origin"});if(!Z.ok)throw new Error("HTTP "+Z.status);let te=await Z.json(),ue=document.getElementById("bk2-audit-range")?.value||"24h",le={"24h":24,"7d":168}[ue],Ee=le?Date.now()/1e3-le*3600:-1/0,$e=(te.events||[]).filter(D=>Number(D.ts)>=Ee);if(!$e.length){g(o("auditNothingToExport"));return}window.AdminUtils.downloadAuditJson($e),g(o("auditToastExported",{n:$e.length}))}catch(Z){g(o("historyV2ToastExportFailed",{msg:Z.message}))}}function h(){let Z=N();Z==="full"?a():Z==="assets"?i():Z==="settings"?n():Z==="records"?s():Z==="audit"&&l()}function q(Z){return typeof Z.arrayBuffer=="function"?Z.arrayBuffer().then(te=>new Uint8Array(te)):new Promise((te,ue)=>{let le=new FileReader;le.onload=()=>te(new Uint8Array(le.result)),le.onerror=()=>ue(le.error),le.readAsArrayBuffer(Z)})}function B(Z){if(typeof TextDecoder=="function")return new TextDecoder().decode(Z);let te="";for(let ue=0;ue<Z.length;ue++)te+=String.fromCharCode(Z[ue]);try{return decodeURIComponent(escape(te))}catch{return te}}function P(Z){let te=[],ue=null,le=0,Ee=($e,D)=>{let G="";for(let V=$e;V<D&&Z[V];V++)G+=String.fromCharCode(Z[V]);return G};for(;le+512<=Z.length&&!Z.subarray(le,le+512).every(V=>V===0);){let $e=Ee(le+345,le+500),D=($e?$e+"/":"")+Ee(le,le+100),G=parseInt(Ee(le+124,le+136).trim()||"0",8)||0;if(te.push(D),D==="manifest.json")try{ue=JSON.parse(B(Z.subarray(le+512,le+512+G)))}catch{ue=null}le+=512+Math.ceil(G/512)*512}return{names:te,manifest:ue}}let K=["emojis/","stickers/","sounds/"];function J(Z){let{names:te,manifest:ue}=P(Z),le=ue&&ue.tool;if(le==="danmu-fire asset backup")return"assets";if(le==="danmu-fire backup")return"full";let Ee=te.filter($e=>$e!=="manifest.json");return Ee.length&&Ee.every($e=>K.some(D=>$e.startsWith(D)))?"assets":"full"}async function re(Z){let te=await q(Z.slice(0,2));if(te[0]===31&&te[1]===139){if(typeof DecompressionStream!="function"||typeof Z.stream!="function")return"full";try{let le=Z.stream().pipeThrough(new DecompressionStream("gzip")),Ee=new Uint8Array(await new Response(le).arrayBuffer());return J(Ee)}catch{return"full"}}if(!B(await q(Z.slice(0,64))).trimStart().startsWith("{"))return null;try{let le=JSON.parse(B(await q(Z)));if(!le||typeof le!="object"||Array.isArray(le))return null;if(le.settings&&typeof le.settings=="object"&&!Array.isArray(le.settings))return"settings";let Ee=Object.keys(le);return Ee.length&&Ee.every($e=>/^[A-Z]/.test($e))?"settings":null}catch{return null}}let z={file:null,kind:null,settings:null};function M(Z){let te=document.getElementById("bk2-restore-out");te&&(te.hidden=!1,te.textContent=Array.isArray(Z)?Z.join(`
`):String(Z))}function v(Z){let te=document.getElementById("bk2-restore-apply");te&&(te.disabled=!Z,te.title=o(Z?"backupApplyEnabledTitle":"backupApplyDisabledTitle"))}function k(){z.file=null,z.kind=null,z.settings=null,v(!1)}let U={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch",too_large:"backupSkipTooLarge",bad_content:"backupSkipBadContent"},O={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function W(Z){return!Z||!Z.length?[]:["",o("backupMergedHeader")].concat(Z.map(te=>{let ue=te&&O[te.code];return"  "+te.path+"\uFF1A"+(ue?o(ue):te.reason)}))}function ee(Z){return!Z||!Z.length?[]:["",o("backupOutSkipped",{n:Z.length})].concat(Z.map(te=>{let ue=te&&U[te.code];return"  "+te.path+"\uFF1A"+(ue?o(ue):te.reason)}))}function ne(Z){let te=Z&&Z.errors||[];return te.length?te.map(ue=>"  "+ue):[JSON.stringify(Z||{},null,2)]}async function se(){let Z=document.getElementById("bk2-restore-file"),te=Z&&Z.files&&Z.files[0];if(k(),!te){y(o("backupRestorePickFirst"),!1);return}let ue=await re(te);if(!ue){M(o("backupRestoreUnknown"));return}if(ue!=="settings"&&te.size>67108864){M(o("backupFileTooLarge"));return}let le=o("backupRestoreDetected",{kind:o(T[ue])});return ue==="settings"?me(te,le):Le(te,ue,le)}async function me(Z,te){try{let ue=JSON.parse(B(await q(Z))),le=ue.settings||ue;if(!le||typeof le!="object"||Array.isArray(le))throw new Error(o("backupSettingsMustBeObject"));let Ee=await fetch("/get_settings",{credentials:"same-origin"}),$e=Ee.ok?await Ee.json():{},D=[];Object.keys(le).forEach(G=>{let V=JSON.stringify($e[G]),ae=JSON.stringify(le[G]);V!==ae&&(V===void 0?D.push("+ "+G+": "+ae):D.push("~ "+G+": "+V+" \u2192 "+ae))}),M([te,o("backupSettingsRestoreNote"),""].concat(D.length?D:[o("backupNoDiff")])),z.kind="settings",z.settings=le,v(!0)}catch(ue){M([te,o("backupParseFailedDetail",{msg:ue&&ue.message?ue.message:String(ue)})])}}function ve(Z){return Z==="assets"?"/admin/backup/assets/import":"/admin/backup/import"}async function Le(Z,te,ue){let le=new FormData;le.append("file",Z);try{let Ee=await window.csrfFetch(ve(te)+"?dry_run=true",{method:"POST",body:le}),$e=await Ee.json().catch(()=>({}));if(!Ee.ok||!$e.ok){M([ue,o("backupDryRunFailed")].concat(ne($e)));return}let D=$e.manifest||{},G=[ue];te==="full"&&G.push(o("backupFullPackRestoreNote")),D.generated_at&&G.push(o("backupOutMadeAt",{when:new Date(D.generated_at*1e3).toLocaleString(ServerI18n.dateLocale?.())})),$e.credentials==="omitted"&&G.push(o("backupCredentialsKept")),$e.session_rules>0&&G.push(o("backupSessionRulesNote",{n:$e.session_rules})),G.push("",o("backupOutWillWrite",{n:($e.members||[]).length})),($e.members||[]).forEach(V=>G.push("  "+V.path+" ("+(V.size||0)+" B)")),G.push(...ee($e.skipped),...W($e.merged)),M(G),z.file=Z,z.kind=te,v(!0)}catch(Ee){M([ue,o("backupDryRunErrorDetail",{msg:Ee.message||""})])}}async function xe(){if(!z.kind){y(o("backupDryRunFirst"),!1);return}let Z=z.kind,te={settings:["backupApplySettingsConfirmTitle","cfmSubRestoreSettings","backupApplySettingsConfirmBody","backupApplyBtn"],full:["backupApplyFullPackConfirmTitle","cfmSubRestorePack","backupApplyFullPackConfirmBody","backupApplyPackConfirmLabel"],assets:["backupApplyAssetPackConfirmTitle","cfmSubRestoreAssets","backupApplyAssetPackConfirmBody","backupApplyAssetPackConfirmTitle"]}[Z];if(await window.HudConfirm?.open({icon:"\u26A0",title:o(te[0]),subtitle:o(te[1]),severity:"danger",body:o(te[2]),confirmLabel:o(te[3])}))return Z==="settings"?Ne():X(Z)}async function Ne(){try{let Z=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:z.settings})}),te=await Z.json().catch(()=>({}));if(!Z.ok){M([o("backupSettingsApplyFailed"),JSON.stringify(te.details||te,null,2)]),y(o("backupSettingsApplyFailed"),!1);return}M([o("backupApplyCompleteHeader"),o("backupOutSettingsApplied",{n:(te.applied||[]).length})]),k(),y(o("backupSettingsApplied"),!0)}catch(Z){M(o("backupApplyErrorDetail",{msg:Z&&Z.message?Z.message:String(Z)})),y(o("backupNetworkError"),!1)}}async function X(Z){let te=new FormData;te.append("file",z.file);try{let le=await(await window.csrfFetch(ve(Z),{method:"POST",body:te})).json().catch(()=>({})),Ee=[];if(le.ok?(Ee.push(o("backupApplyCompleteHeader"),o("backupOutApplied",{n:le.applied||0})),le.restart_required&&Ee.push(o("backupRestartRequired")),le.session_rules>0&&Ee.push(o("backupSessionRulesNote",{n:le.session_rules})),Ee.push(...ee(le.skipped),...W(le.merged))):(Ee.push(o("backupApplyFailedHeader")),le.restart_required&&Ee.push(o("backupRestartRequired")),Ee.push(...ne(le))),M(Ee),le.ok){let $e=Z==="assets"?"backupAssetPackApplied":le.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";y(o($e,{n:le.applied}),!0),k(),b(),f()}else y(o("backupApplyFailedHeader"),!1)}catch(ue){y(o("backupApplyErrorToast",{msg:ue.message||""}),!1)}}async function ie(){if(await window.HudConfirm?.open({icon:"\u2298",title:o("backupClearHistoryConfirmTitle"),subtitle:o("cfmSubClearHistory"),severity:"danger",body:o("backupClearHistoryConfirmBody"),confirmLabel:o("backupClearHistoryConfirmLabel")}))try{let te=await window.csrfFetch("/admin/history/clear",{method:"POST"});y(o(te.ok?"backupHistoryCleared":"backupClearFailed"),te.ok),te.ok&&b()}catch{y(o("backupNetworkError"),!1)}}function ce(){let Z=document.getElementById("bk2-factory-confirm"),te=document.getElementById("bk2-factory-reset");!Z||!te||(Z.addEventListener("input",()=>{let ue=Z.value.trim()==="reset";te.classList.toggle("is-ready",ue),te.disabled=!ue}),te.addEventListener("click",de))}async function de(){let Z=document.getElementById("bk2-factory-confirm"),te=document.getElementById("bk2-factory-reset");if((Z?.value||"").trim()!=="reset"){y(o("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:o("backupSecFactoryReset"),subtitle:o("cfmSubFactoryReset"),severity:"danger",body:o("backupFactoryResetConfirmBody"),confirmLabel:o("backupFactoryResetConfirmLabel")}))try{te&&(te.disabled=!0);let le=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),Ee=await le.json().catch(()=>({}));if(!le.ok||!Ee.ok){y(o("backupFactoryResetFailed"),!1),te&&(te.disabled=!1);return}Z&&(Z.value=""),te&&(te.classList.remove("is-ready"),te.disabled=!0),y(o("backupFactoryResetDone"),!0),b()}catch{te&&(te.disabled=!1),y(o("backupFactoryResetNetworkError"),!1)}}function ge(){let Z=document.getElementById(m);document.getElementById("bk2-kind")?.addEventListener("change",te=>x(te.target.value)),document.getElementById("bk2-download")?.addEventListener("click",h),Z?.querySelector('[data-bk2-kind="records"]')?.addEventListener("change",t),document.getElementById("bk2-pack-include-records")?.addEventListener("change",w),document.getElementById("bk2-restore-file")?.addEventListener("change",()=>{k();let te=document.getElementById("bk2-restore-out");te&&(te.hidden=!0)}),document.getElementById("bk2-restore-dryrun")?.addEventListener("click",se),document.getElementById("bk2-restore-apply")?.addEventListener("click",xe),document.getElementById("bk2-clear-history")?.addEventListener("click",ie),ce(),b(),f()}function pe(){let Z=/[?&]export=([a-z]+)/.exec(location.hash||""),te=document.getElementById("bk2-kind");!Z||!te||!F.includes(Z[1])||(te.value=Z[1],x(Z[1]))}function we(){let Z=document.querySelector(".admin-dash-grid"),te=document.getElementById(m);if(!Z||!te)return;let ue=(Z.dataset.activeLeaf||Z.dataset.activeRoute)==="backup";te.style.display=ue?"":"none",ue&&(te.dataset.bound||(te.dataset.bound="1",ge()),pe())}function Ce(){let Z=document.getElementById("settings-grid");!Z||document.getElementById(m)||(Z.insertAdjacentHTML("beforeend",I()),we())}function Be(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",Ce),document.addEventListener("admin-route-applied",we),Ce())}window.AdminBackup={readTar:P,kindFromTar:J,detectKind:re},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Be):Be()})()});var dn=Se(()=>{(function(){let m=o=>ServerI18n.t(o);function p(o,S,{act:F,order:T="votes",spotlight:C,liked:L=new Set,find:H="",unanswered:E=!1}){let I=C!==void 0,y=JSON.stringify([S,T,C,[...L],H,E,document.documentElement.lang]);if(o._snapshot===y)return;let g=o.contains(document.activeElement)&&document.activeElement.dataset.control;o._snapshot=y,o.replaceChildren();let R=S.filter(A=>I&&A.id===C||(!E||A.state!=="answered")&&(!H||A.text.toLowerCase().includes(H)));R.length||(o.textContent=S.length?ServerI18n.t("liveFeedNoMatches"):m("stageEmpty")),R.sort((A,$)=>I&&($.id===C)-(A.id===C)||$.pinned-A.pinned||(A.state==="answered")-($.state==="answered")||(T==="votes"?$.votes-A.votes:0)||$.created-A.created);for(let A of R){let d=function(w,f,a=!1){let i=document.createElement("button");i.type="button",i.dataset.control=A.id+f,i.textContent=w,i.disabled=a,i.onclick=()=>F(A.id,f,S),b.appendChild(i)};var _=d;let $=document.createElement("article"),N=document.createElement("strong");N.textContent=A.text;let x=document.createElement("small");I&&A.id===C&&($.className="is-projected"),x.textContent=[I&&A.id===C&&m("stageOnAir"),A.pinned&&m("stagePinned"),A.source==="slido"&&"Slido",A.state!=="open"&&m("stage"+A.state),A.copies>1&&"\xD7 "+A.copies].filter(Boolean).join(" \xB7 "),$.append(N,x);let b=document.createElement("div");b.className="stage-line",I?(b.append(m("stageLikes")+" "+A.votes),d(m(A.pinned?"stageUnpin":"stagePin"),"pin"),d(m(C===A.id?"stageHide":"stageProject"),"project"),A.state!=="answered"&&d(m("stageanswered"),"answered"),A.state!=="later"&&d(m("stagelater"),"later"),A.state!=="open"&&d(m("stageReopen"),"open"),S.length>1&&d(m("stageMerge"),"merge")):d(m(L.has(A.id)?"stageLiked":"stageLike")+" \xB7 "+A.votes,"vote",L.has(A.id)||A.state==="answered"),$.append(b),o.append($)}g&&Array.from(o.querySelectorAll("button")).find(A=>A.dataset.control===g)?.focus({preventScroll:!0})}window.StageBoard={render:p}})()});var cn=Se(()=>{(function(){let m=T=>ServerI18n.t(T),p=(T,C,L=!1)=>`<button type="button" data-stage="${T}" class="admin-ui-action${L?" is-danger":""}">${m("stage"+C)}</button>`,o=(T,C)=>`<details><summary><span>${m("stage"+T)}</span><small data-summary="${T}"></small></summary>${C}</details>`;function S(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${p("discard","Discard")}${p("stop","Stop",!0)}
      </div>
      ${o("Rehearsal",`<p data-practice-note>${m("stagePracticeNote")}</p>
        <div class="stage-line">${p("rehearse","Begin")}${p("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${m("stageSample")}" maxlength="120" value="${m("stageSample")}">
          <div class="stage-line">
            <label>${m("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${m("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${m("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${m("stageEffect")}</label>
            ${p("sample","SendTest")}
          </div>
        </div>`)}
      ${o("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${m("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${m("stageMode")}"><option value="scroll">${m("stageFollow")}</option>
            <option value="local">${m("stageLocal")}</option><option value="top_fixed">${m("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${p("notice","SendNow")}
        </div>`)}
      ${o("Board",`<label><input type="checkbox" data-stage="questions"> ${m("stageCollect")}</label>
        <p>${m("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${m("stageFind")}" placeholder="${m("stageFind")}">
            <select data-sort aria-label="${m("stageSort")}"><option value="votes">${m("stageLikes")}</option><option value="recent">${m("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${m("stageUnanswered")}</label>
          </div>
          <p class="stage-board-full" data-board-full role="status" hidden></p>
          <div class="stage-list"></div>
        </div>`)}
      ${o("Density",`<label><input type="checkbox" data-auto> ${m("stageAdaptive")}</label>
        <p>${m("stageDensityNote")}</p>
        <div class="stage-line"><label>${m("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${p("density","Apply")}</div>`)}
    </div>`}function F(T,C){let L=b=>T.querySelector(b),H=L("[data-notice]"),E=L('[data-stage="notice"]'),I=T.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,g=!1;function R(){L("[data-length]").textContent=H.value.length+" / 500",E.disabled=g||!y||y.stopped||y.stage.rehearsing||!H.value.trim()}H.addEventListener("input",R),R();async function _(b,d="control"){try{let w=await window.csrfFetch("/admin/broadcast/"+d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});if(w.status===409)return window.showToast?.(m("stageChanged"),!1),C();if(!w.ok)throw new Error;d==="send"?(H.value.trim()===b.text&&(H.value=""),window.showToast?.(m("stageSent"),!0)):b.action==="density"&&window.showToast?.(m("stageDone"),!0)}catch{window.showToast?.(m("stageFailed"),!1)}await C()}async function A(b,d,w){let f=y?.control_version??null,a;if(d==="merge"){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",m("stageMergeInto")),w.filter(n=>n.id!==b).forEach(n=>i.add(new Option(n.text,n.id))),!await window.HudConfirm.open({title:m("stageMergeInto"),body:i,confirmLabel:m("stageMerge"),defaultFocus:"cancel"}))return;a=i.value}return _({action:"question",id:b,operation:d,target:a,expected_version:f})}T.addEventListener("click",async b=>{let d=b.target.closest("[data-stage]");if(!d||!y)return;let w=d.dataset.stage,f=y?.control_version??null;if((w==="stop"||w==="discard")&&!await window.HudConfirm.open({titleText:d.textContent,severity:"danger",bodyText:m(w==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:d.textContent}))return;let a={action:w,expected_version:f};if(w==="notice"){let i=H.value.trim();if(!i||g)return;let n=L("[data-kind]").value;g=!0,R();try{await _({text:i,expected_version:f,layout:n==="local"?"scroll":n,localOnly:n==="local"},"send")}finally{g=!1,R()}return}w==="sample"&&Object.assign(a,{count:Number(L("[data-count]").value),size:Number(L("[data-size]").value),text:L("[data-sample-text]").value||m("stageSample"),color:L("[data-color]").value,effect:L("[data-effect]").checked}),w==="questions"&&(a.enabled=d.checked),w==="density"&&Object.assign(a,{enabled:L("[data-auto]").checked,seconds:Number(L("[data-age]").value)}),d.disabled=!0;try{await _(a)}finally{d.disabled=!1,y&&x(y)}});function $(){if(!y)return;let b=y.stage;window.StageBoard.render(L(".stage-list"),b.questions,{act:A,order:L("[data-sort]").value,spotlight:b.spotlight,find:L("[data-find]").value.trim().toLowerCase(),unanswered:L("[data-unanswered]").checked})}L("[data-sort]").onchange=$,L("[data-find]").oninput=$,L("[data-unanswered]").onchange=$;let N;function x(b){if(!b?.stage)return;y=b;let d=b.stage,w=d.pending,f=b.queue_size+w.count;I.textContent=[b.stopped?m("stageStopped"):d.rehearsing?m("stageRehearsal"):"",d.confirmed!=null?m("stageConfirmed")+" "+d.confirmed+" / "+b.overlay_count:"",m("stageWaiting")+" "+f,w.count>(w.expiring||0)?m("stageEstimate")+" "+w.seconds+" s":"",w.expiring?m("stageExpiring")+" "+w.expiring:"",m("stageActive")+" "+w.active+" / "+(w.cap||"\u221E")].filter(Boolean).join(" \xB7 ");let a=I.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");a&&(a.hidden=!w.lost,w.lost&&(a.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:w.lost}))),L('[data-stage="discard"]').disabled=!f,L('[data-stage="stop"]').disabled=!!b.stopped,L('[data-stage="rehearse"]').hidden=d.rehearsing,L('[data-stage="rehearse"]').disabled=!!b.stopped||!b.overlay_count||b.session?.status==="live",L('[data-stage="finish"]').hidden=!d.rehearsing,L("[data-samples]").hidden=!d.rehearsing,R();let i=b.stopped?m("stageStopped"):b.session?.status==="live"?m("stageLiveNote"):b.overlay_count?"":ServerI18n.t("uiDisplayNoClients");L("[data-practice-note]").textContent=!d.rehearsing&&i||m("stagePracticeNote");let n=b.stopped?m("stageStopped"):d.rehearsing?m("stageRehearsal"):b.mode==="standby"?m("stageStandbyNotice"):"";L("[data-notice-note]").hidden=!n,L("[data-notice-note]").textContent=n,L('[data-summary="Board"]').textContent=d.questions_enabled?(d.spotlight?m("stageOnAir")+" \xB7 ":"")+d.questions.length:ServerI18n.t("notifStateDisabled"),L('[data-summary="Density"]').textContent=d.adaptive?d.max_age+" s":ServerI18n.t("notifStateDisabled"),L('[data-stage="questions"]').checked=d.questions_enabled,L("[data-questions]").hidden=!d.questions_enabled;let e=L("[data-board-full]");if(e){let u=Number(d.questions_dropped)||0,r=(d.questions||[]).length>=(d.questions_max||200);e.hidden=!(d.questions_enabled&&u>0&&r),e.hidden||(e.textContent=ServerI18n.t("stageBoardFull",{max:d.questions_max||200,n:u}))}N!==String(d.adaptive)+d.max_age&&(L("[data-auto]").checked=d.adaptive,L("[data-age]").value=d.max_age,N=String(d.adaptive)+d.max_age),$()}return x}window.AdminStage={template:S,bind:F}})()});var un=Se(()=>{(function(){"use strict";let m="admin-broadcast-v2-page",p="/admin/broadcast/status",o="/admin/broadcast/toggle",S={mode:null},F=0,T=null,C,L,H;async function E(){let t=++F;try{let s=await fetch(p,{credentials:"same-origin"});if(!s.ok)return!1;let l=await s.json();return t!==F||!["live","standby"].includes(l.mode)?!1:(T=l.session||null,S=l,C?.(l),Number.isInteger(l.overlay_count)&&l.overlay_count>=0?H=l.overlay_count:I(t),y(),n(),!0)}catch{return!1}}async function I(t){let s=null;try{let l=await fetch("/overlay_status",{credentials:"same-origin"});if(l.ok){let h=(await l.json()).overlay_count;Number.isInteger(h)&&h>=0&&(s=h)}}catch{}t===F&&(H=s,y(),n())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:T,live:S.mode==null?null:S.mode==="live",count:H,lost:S.stage?.pending?.lost??null}}))}async function g(t,s){try{let l=await window.csrfFetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:t,...s})});if(!l.ok){if(l.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let h=await l.json().catch(()=>({}));throw new Error(h&&h.error?h.error:`HTTP ${l.status}`)}return S={...S,...await l.json(),stopped:!1},C?.(S),F+=1,y(),!0}catch(l){return console.warn("[admin-broadcast] toggle failed:",l),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:l&&l.message||""}),!1),!1}}function R(t,s){let l=t==null?"uiDisplayUnknown":t?s>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",h=s==null?ServerI18n.t("uiDisplayCountUnknown"):s===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:s});return ServerI18n.t(l)+" \xB7 "+h}function _(t){return t?"broadcastBigPause":"broadcastBigResume"}async function A(t){let s=t?"standby":"live";if(!await E()||S.mode!==s||S.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let l={expected:s,expected_version:S.control_version},h=!!S.stopped,q=S.queue_size+(S.stage?.pending?.count||0);if(t&&(q||S.stopped)){let P=document.createElement("select");if(P.className="admin-ui-select",P.setAttribute("aria-label",ServerI18n.t("stageWaiting")),P.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+q,"play")),P.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:q?P:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;l.discard=P.value==="discard",l.resume=h}let B=await g(t?"live":"standby",l);return B||await E(),B&&window.showToast&&window.showToast(ServerI18n.t(t?"broadcastToastResumed":"broadcastToastPaused"),!0),n(),B}async function $(){return await E()?A(S.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function N(){if(!S.control_version&&!await E()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let t=S.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let l=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:t})});if(l.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await E();return}l.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:l.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:$,clearScreen:N,statusText:R,toggleKey:_};function x(){let t=s=>ServerI18n.t(s);return`
      <div id="${m}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="unknown">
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
                    disabled data-i18n="loading">${t("loading")}</button>
          </div>
          <p class="admin-bc-v5__lost" data-bc-lost role="status" hidden>
            <span data-bc-lost-text></span>
            <a class="admin-bc-v5__session-link" href="#/moderation/ratelimit"
               data-i18n="stageLostAdjust">${t("stageLostAdjust")}</a>
          </p>
          ${window.AdminStage?.template()||""}
          <div class="admin-bc-v5__session-ctx" data-bc-session-ctx hidden>
            <div class="admin-bc-v5__session-row">
              <span class="admin-bc-v5__session-id" data-bc-session-id>\u2014</span>
              <span class="admin-bc-v5__spacer"></span>
              <a class="admin-bc-v5__session-link" href="#/sessions"
                 data-i18n="broadcastManageSessionsLink">${t("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`}let b=0,d=!1,w=0,f=3e4;function a(){L&&window.EventSource&&L.readyState===window.EventSource.OPEN&&Date.now()-w<f||i()}async function i(){if(!d){d=!0,w=Date.now();try{!await E()&&S.mode==null&&(H=null,n())}finally{d=!1}}}function n(){let t=document.getElementById(m);if(!t)return;let s=S.mode==null?null:S.mode==="live",l=s&&H>0?"live":s===!1?"standby":"unavailable",h=(z,M)=>{z&&z.textContent!==M&&(z.textContent=M)};t.dataset.bcState=l;let q=t.querySelector("[data-bc-statedot]");q&&(q.dataset.state=l);let B=t.querySelector("[data-bc-statelabel]");B&&(h(B,R(s,H)),B.dataset.state=l);let P=t.querySelector("[data-bc-big]");P&&(P.disabled=s==null||!!S.stage?.rehearsing,P.dataset.i18n=P.disabled?H===void 0?"loading":"uiDisplayRetrying":_(s),S.stage?.rehearsing&&(P.dataset.i18n="stageRehearsal"),S.stopped&&(P.dataset.i18n="stageResume"),h(P,ServerI18n.t(P.dataset.i18n)));let K=T||{},J=!!(K.id||K.name),re=t.querySelector("[data-bc-session-ctx]");re&&(re.hidden=!J),J&&h(t.querySelector("[data-bc-session-id]"),String(K.name||K.id))}function e(){let t=document.getElementById(m);t&&(C=window.AdminStage?.bind(t.querySelector("#stage-tools"),E),t.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(S.mode!=="live")),t.querySelector("[data-bc-clear]")?.addEventListener("click",N))}function u(){let t=document.getElementById(m),s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,l=s==="overlay"||s==="broadcast";if(!document.hidden&&t&&(l||s==="live")?!L&&window.EventSource&&(L=new EventSource("/admin/broadcast/events"),L.onmessage=i):L&&(L.close(),L=null),t&&(t.style.display=l?"":"none"),!l&&s!=="live"||!t||document.hidden){clearInterval(b),b=0;return}n(),!b&&(i(),b=setInterval(a,5e3))}function r(){let t=document.getElementById("settings-grid");!t||document.getElementById(m)||(t.insertAdjacentHTML("afterbegin",x()),e(),u())}function c(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),document.addEventListener("admin-route-applied",u),document.addEventListener("visibilitychange",u),r())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c()})()});var mn=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function p(D,G){return window.ServerI18n?window.ServerI18n.t(D,G):D}let o=["keyword","regex","rate_limit","fingerprint"],S={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},F=["block","replace","allow","review"],T={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},C={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},L={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},H=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function E(D){switch(D.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:D.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:D.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:D.action||"block"}}}function I(D,G){return D==="keyword"?G==="block"?"word":"keyword":D==="regex"?G==="replace"?"replace":"regex":D}function y(D){return D==="permanent"||D==="session"?{lifetime:D}:D==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(D,10)}}function g(D){let G=new Date(D*1e3),V=Te=>String(Te).padStart(2,"0"),ae=`${V(G.getHours())}:${V(G.getMinutes())}`,fe=new Date;return G.toDateString()===fe.toDateString()?ae:`${G.getMonth()+1}/${G.getDate()} ${ae}`}function R(D){return D.lifetime==="session"?p("blkLifeSession"):D.lifetime==="timed"&&D.expires_at?p("blkLifeUntil",{time:g(D.expires_at)}):p("msgDrawerPermanent")}function _(D){return D.type==="rate_limit"?p("blkRateSummary",{n:D.max_count||5,s:D.window_sec||60}):D.type==="replace"?`${D.pattern}  \u2192  ${D.replacement||""}`:D.pattern}let A=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function $(D,G){return G.find(V=>V.type==="regex"&&V.pattern===D.pattern&&V.action===D.action)}let N=[],x="all",b=null,d=!1,w=new Set,f=0,a=0,i=!0;function n(D,G,V){return D.map(ae=>`<option value="${m(ae)}"${ae===V?" selected":""}>${m(G(ae))}</option>`).join("")}function e(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(p("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${m(p("modAddWordPlaceholder"))}" aria-label="${m(p("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${m(p("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${m(p("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${m(p("blkMatchLabel"))}">
              ${n(o,D=>p(S[D]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${m(p("blkActionLabel"))}">
              ${n(F,D=>p(T[D]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${m(p("blkLifetimeLabel"))}">
              ${H.map(D=>`<option value="${D.value}">${m(p(D.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${m(p("fltColReplacement"))}" aria-label="${m(p("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${m(p("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${m(p("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
          <p id="blockRulePreview" class="admin-block-preview" aria-live="polite"></p>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${A.map(D=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${D.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${m(p(D.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(o).map(D=>`
              <button type="button" class="seg-item${D==="all"?" is-active":""}" data-scope="${D}">
                ${m(p(D==="all"?"fltChipAll":S[D]))}
                <span class="admin-block-scope-count" data-scope-count="${D}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${m(p("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${m(p("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${m(p("uiColPriority"))} \xB7 ${m(p("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${m(p("sampleText"))}" aria-label="${m(p("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${m(p("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${m(p("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function u(D){let G=E(D),V=m(D.id);return`
      <div class="hud-rule-row admin-block-row${D.enabled?"":" is-off"}" data-rule-id="${V}" data-rule-type="${m(D.type)}"
        style="${D.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${m(_(D))}</span>
        <span class="admin-block-row__meta">
          <span>${m(p(S[G.match]))}</span>
          <span class="admin-block-row__action" data-action="${m(G.action)}">${m(p(T[G.action]||"fltActBlock"))}</span>
          <span>${m(R(D))}</span>
          ${D.timeouts?`<span class="admin-block-row__warn" title="${m(p("blkTimedOutHint"))}">${m(p("blkTimedOut",{n:D.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${m(D.enabled?p("enabled"):p("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${V}" ${D.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${D.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${V}">${m(p("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${V}" title="${m(p("deleteRule"))}" aria-label="${m(p("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function r(){let D=document.getElementById("blockRuleList");if(!D)return;let G={all:N.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};N.forEach(Te=>{G[E(Te).match]+=1}),Object.keys(G).forEach(Te=>{let Me=document.querySelector(`[data-scope-count="${Te}"]`);Me&&(Me.textContent=String(G[Te]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",N.length||"");let V=N.filter(Te=>Te.lifetime==="session").length,ae=document.getElementById("blockRuleClearSession");ae&&(ae.hidden=V===0);let fe=x==="all"?N:N.filter(Te=>E(Te).match===x);D.innerHTML=fe.map(u).join(""),c(fe.length===0),t()}function c(D){let G=document.querySelector("[data-block-list-group]"),V=document.querySelector("[data-block-empty]");if(!(!G||!V)&&(G.hidden=D,V.hidden=!D,V.innerHTML="",!!D))if(window.AdminEmpty){let ae=window.AdminEmpty.renderCustom({icon:"\u2298",title:p("blkEmpty"),accent:"var(--color-ink-error)"});ae.dataset.emptyKind="filters",V.appendChild(ae)}else V.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${m(p("blkEmpty"))}</div>`}function t(){A.forEach(D=>{let G=document.querySelector(`[data-flt-quick-id="${D.id}"]`);if(!G)return;let V=$(D,N),ae=!!V&&V.enabled!==!1;G.classList.toggle("is-active",ae),G.setAttribute("aria-pressed",ae?"true":"false")})}let s=0,l=new Map;async function h(){let D=++s;try{let G=await window.csrfFetch("/admin/filters/list");if(!G.ok)throw new Error("HTTP "+G.status);let V=await G.json();if(D!==s)return;N=Array.isArray(V.rules)?V.rules:[],l.forEach((ae,fe)=>{D>=ae&&l.delete(fe)}),i=V.session_live!==!1}catch(G){if(D!==s)return;console.error("Failed to fetch block rules:",G),window.showToast(p("fetchFiltersFailed"),!1)}r(),q()}function q(){let D=B("blockRuleLifetime");if(!D)return;let G=D.querySelector('option[value="session"]'),V=i||!!(b&&b.lifetime==="session");G&&(G.hidden=!V,G.disabled=!V),!V&&D.value==="session"&&(D.value="permanent")}function B(D){return document.getElementById(D)}function P(){let D=B("blockRuleMatch").value,G=B("blockRuleAction"),V=C[D];Array.from(G.options).forEach(ae=>{ae.disabled=V.indexOf(ae.value)===-1}),V.indexOf(G.value)===-1&&(G.value=V[0]),G.disabled=V.length===1,B("blockRuleInput").placeholder=p(L[D]),B("blockRuleReplacement").hidden=G.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(ae=>{ae.hidden=D!=="rate_limit"})}function K(){let D=B("blockRuleMatch").value,G=B("blockRuleAction").value,V=B("blockRuleInput").value||"",ae={type:I(D,G),pattern:D==="regex"?V:V.trim(),action:G,priority:parseInt(B("blockRulePriority").value,10)||0};return b&&b.type===ae.type&&(ae.type==="fingerprint"||ae.type==="rate_limit")&&(ae.action=b.action||G),ae.type==="replace"&&(ae.replacement=B("blockRuleReplacement").value||""),ae.type==="rate_limit"&&(ae.max_count=parseInt(B("blockRuleMaxCount").value,10)||5,ae.window_sec=parseFloat(B("blockRuleWindowSec").value)||60),Object.assign(ae,y(B("blockRuleLifetime").value))}function J(D,G){let V=D&&D.code;return p(V==="duplicate"?"blkErrDuplicate":V==="invalid_regex"?"blkErrRegex":V==="invalid_replacement"?"blkErrReplacement":V==="unsafe_regex"?"blkErrUnsafe":V==="regex_timeout"?"blkErrTimeout":V==="no_session"?"blkErrNoSession":V==="save_failed"?"blkErrNotSaved":V==="conflict"?"blkErrConflict":V==="regex_busy"?"blkErrBusy":G)}let re=0,z=0;function M(){let D=B("blockRulePreview");D&&(D.textContent="",D.dataset.state="")}function v(){clearTimeout(re),re=setTimeout(k,500)}async function k(){let D=B("blockRulePreview");if(!D)return;let G=B("blockRuleMatch").value,V=K();if(!V.pattern||G==="rate_limit"||G==="fingerprint"){M();return}let ae=++z;try{let fe=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:V})}),Te=await fe.json().catch(()=>({}));if(ae!==z)return;fe.ok?Te.timed_out?(D.dataset.state="fail",D.textContent=p("blkPreviewTimedOut")):Te.checked?(D.dataset.state=Te.matched?"hit":"",D.textContent=p("blkPreviewResult",{checked:Te.checked,matched:Te.matched})+(Te.samples&&Te.samples[0]?" "+p("blkPreviewExample",{text:Te.samples[0]}):"")):(D.dataset.state="",D.textContent=p("blkPreviewNoMessages")):(D.dataset.state="fail",D.textContent=J(Te,"testError"))}catch{ae===z&&M()}}function U(){f+=1,clearTimeout(re),z+=1,M(),b=null,B("blockRuleInput").value="",B("blockRuleReplacement").value="",B("blockRuleMatch").value="keyword",B("blockRuleAction").value="block";let D=B("blockRuleLifetime"),G=D.querySelector('option[value="keep"]');G&&G.remove(),D.value="permanent",B("blockRulePriority").value="0",B("blockRuleSubmit").textContent=p("modAddWordBtn"),B("blockRuleCancel").hidden=!0,P(),q()}function O(D){f+=1,b=D;let G=E(D);B("blockRuleMatch").value=G.match,P(),B("blockRuleAction").value=G.action,B("blockRuleInput").value=D.pattern||"",B("blockRuleReplacement").value=D.replacement||"",B("blockRuleMaxCount").value=String(D.max_count||5),B("blockRuleWindowSec").value=String(D.window_sec||60),B("blockRulePriority").value=String(D.priority||0);let V=B("blockRuleLifetime"),ae=V.querySelector('option[value="keep"]');if(ae&&ae.remove(),D.lifetime==="timed"&&D.expires_at){let fe=document.createElement("option");fe.value="keep",fe.textContent=R(D),V.insertBefore(fe,V.firstChild),V.value="keep"}else V.value=D.lifetime==="session"?"session":"permanent";P(),q(),B("blockRuleSubmit").textContent=p("blkSave"),B("blockRuleCancel").hidden=!1,B("blockRuleInput").focus()}async function W(){if(d)return;let D=K();if(!D.pattern&&D.type!=="rate_limit"){window.showToast(p("patternRequired"),!1),B("blockRuleInput").focus();return}let G=b,V=f,ae=()=>V===f,fe=G?"/admin/filters/update":"/admin/filters/add",Te=G?{rule_id:G.id,updates:D}:D,Me=B("blockRuleSubmit"),He=++a;d=!0,G&&w.add(G.id),Me&&(Me.disabled=!0);try{let Re=await window.csrfFetch(fe,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Te)}),qe=await Re.json().catch(()=>({}));if(G&&Re.status===404){ae()&&U(),await h(),window.showToast(p("blkErrGone"),!1);return}if(!Re.ok){window.showToast(J(qe,G?"updateRuleFailed":"addRuleFailed"),!1);return}ae()&&U(),G&&l.set(G.id,s+1),await h(),G?window.showToast(p("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:p("blkAdded",{pattern:D.pattern||_(D)}),undo:{label:p("histUndo"),run:async()=>{if(!await ee(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(p("ruleAdded"),!0)}catch(Re){console.error("Save block rule error:",Re),window.showToast(p(G?"updateRuleFailed":"addRuleFailed"),!1)}finally{G&&w.delete(G.id),He===a&&(d=!1),Me&&(Me.disabled=!1)}}async function ee(D){let G=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:D})});return G.ok&&await h(),G.ok}async function ne(D){let G=N.find(ae=>ae.id===D);if(await window.HudConfirm?.open({icon:"\u2298",title:p("filtersDeleteTitle"),severity:"danger",bodyText:G?_(G):"",confirmLabel:p("filtersDeleteConfirm")}))try{await ee(D)?(b&&b.id===D&&U(),window.showToast(p("ruleDeleted"),!0)):window.showToast(p("deleteRuleFailed"),!1)}catch(ae){console.error("Delete block rule error:",ae),window.showToast(p("deleteRuleFailed"),!1)}}let se={};async function me(D,G){try{let V=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:D,updates:{enabled:G}})}),ae=await V.json().catch(()=>({}));if(!V.ok)return window.showToast(J(ae,"updateRuleFailed"),!1),!1;let fe=N.find(Te=>Te.id===D);return fe&&(fe.enabled=G),t(),!0}catch(V){return console.error("Toggle block rule error:",V),window.showToast(p("updateRuleFailed"),!1),!1}}function ve(D,G){let V=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(Te=>Te.dataset.ruleId===D);if(!V)return;let ae=V.querySelector(".filter-toggle-cb");ae&&(ae.checked=G);let fe=V.querySelector(".admin-filter-toggle-dot");fe&&(fe.classList.toggle("is-on",G),fe.classList.toggle("is-off",!G)),V.classList.toggle("is-off",!G),V.style.opacity=G?"":"0.45"}async function Le(D,G){let V=se[D]||(se[D]={want:G,busy:!1});if(V.want=G,V.busy)return null;V.busy=!0;try{let ae;do if(ae=V.want,!await me(D,ae))return await h(),!1;while(V.want!==ae);return ve(D,ae),!0}finally{delete se[D]}}async function xe(){let D=N.filter(V=>V.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:p("blkClearSessionTitle"),severity:"danger",bodyText:p("blkClearSessionBody",{n:D}),confirmLabel:p("blkClearSession")}))try{let V=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),ae=await V.json().catch(()=>({}));if(!V.ok)throw new Error("HTTP "+V.status);window.showToast(p("blkClearedSession",{n:ae.removed||0}),!0),await h()}catch(V){console.error("Clear session rules error:",V),window.showToast(p("deleteRuleFailed"),!1)}}async function Ne(D){let G=A.find(fe=>fe.id===D);if(!G)return;let V=p(G.key),ae=$(G,N);if(ae&&ae.enabled===!1){await Le(ae.id,!0)&&(window.showToast(p("filtersToastEnabled",{label:V}),!0),await h());return}if(ae){let fe=await ee(ae.id).catch(()=>!1);window.showToast(fe?p("filtersToastDisabled",{label:V}):p("filtersToastDisableFailed"),fe);return}try{let fe=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:G.pattern,action:G.action,priority:50,lifetime:i?"session":"permanent"})});if(!fe.ok){let Te=await fe.json().catch(()=>({}));window.showToast(p("filtersToastEnableFailed",{msg:J(Te,"addRuleFailed")}),!1);return}window.showToast(p("filtersToastEnabled",{label:V}),!0),await h()}catch{window.showToast(p("filtersToastEnableFailed",{msg:""}),!1)}}async function X(){let D=B("filterTestText"),G=B("filterTestResult"),V=(D.value||"").trim();if(!V){window.showToast(p("sampleTextRequired"),!1),D.focus();return}let ae=K();if(!ae.pattern&&ae.type!=="rate_limit"){window.showToast(p("patternRequired"),!1),B("blockRuleInput").focus();return}G.textContent=p("testing");try{let fe=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:ae,text:V})}),Te=await fe.json().catch(()=>({}));if(!fe.ok){G.textContent=J(Te,"testError");return}let Me={block:p("blocked"),replace:p("replaced"),allow:p("allowed"),review:p("fltActReview")}[Te.action]||p("noMatch");G.dataset.verdict=Te.action||"pass",G.textContent=Te.action==="replace"?`${Me} \u2192 ${Te.text||""}`:Me}catch(fe){console.error("Test block rule error:",fe),G.textContent=p("testError")}}let ie=6,ce=[],de=0,ge=null,pe=null;function we(D){let G=new Date(D*1e3),V=ae=>String(ae).padStart(2,"0");return`${V(G.getHours())}:${V(G.getMinutes())}:${V(G.getSeconds())}`}let Ce={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Be(){let D=B("filterLiveLog");if(D){if(ce.length===0){D.innerHTML=`<div class="admin-block-empty">${m(p("fltNoEvents"))}</div>`;return}D.innerHTML=ce.map(G=>{let V=String(G.action||"").toUpperCase(),ae=Ce[V]?p(Ce[V]):V,fe=String(G.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${m(V)}">
        <span class="admin-filter-log-row__time">${m(we(G.ts))}</span>
        <span class="admin-filter-log-row__action">${m(ae)}</span>
        <span class="admin-filter-log-row__text">\u300C${m(G.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${m(p("blkLogRule",{pattern:G.pattern||""}))}${fe?" \xB7 "+m(fe):""}</span></span>
      </div>`}).join("")}}async function Z(){try{let D=await fetch("/admin/session/current",{credentials:"same-origin"});if(!D.ok)return;let G=(await D.json()).status==="live";if(G===i)return;i=G,q(),h()}catch{}}async function te(){try{let D=await fetch(`/admin/filters/events?since=${de}`,{credentials:"same-origin"});if(!D.ok)return;let G=await D.json();if(!Array.isArray(G.events)||G.events.length===0)return;for(ce.unshift(...G.events);ce.length>ie;)ce.pop();de=G.latest_seq||de,Be()}catch{}}function ue(D){B("blockRuleMatch").addEventListener("change",P),B("blockRuleAction").addEventListener("change",P),B("blockRuleMatch").addEventListener("change",v),B("blockRuleAction").addEventListener("change",v),B("blockRuleInput").addEventListener("input",v),B("blockRuleSubmit").addEventListener("click",W),B("blockRuleCancel").addEventListener("click",U),B("blockRuleInput").addEventListener("keydown",ae=>{ae.key==="Enter"&&!ae.isComposing&&(ae.preventDefault(),W())}),B("filterTestBtn").addEventListener("click",X),B("filterTestText").addEventListener("keydown",ae=>{ae.key==="Enter"&&!ae.isComposing&&(ae.preventDefault(),X())}),B("blockRuleClearSession").addEventListener("click",xe),D.querySelector("[data-flt-quick]").addEventListener("click",ae=>{let fe=ae.target.closest("[data-flt-quick-id]");fe&&Ne(fe.dataset.fltQuickId)});let G=B("blockRuleScope");G.addEventListener("click",ae=>{let fe=ae.target.closest("[data-scope]");fe&&(x=fe.dataset.scope,G.querySelectorAll("[data-scope]").forEach(Te=>Te.classList.toggle("is-active",Te===fe)),r())});let V=B("blockRuleList");V.addEventListener("change",ae=>{let fe=ae.target.closest(".filter-toggle-cb");if(!fe)return;Le(fe.dataset.ruleId,fe.checked);let Te=fe.closest(".admin-block-row"),Me=Te?.querySelector(".admin-filter-toggle-dot");Me&&(Me.classList.toggle("is-on",fe.checked),Me.classList.toggle("is-off",!fe.checked)),Te&&(Te.style.opacity=fe.checked?"":"0.45")}),V.addEventListener("click",ae=>{let fe=ae.target.closest(".filter-delete-btn");if(fe)return ne(fe.dataset.ruleId);let Te=ae.target.closest(".block-rule-edit");if(Te){let Me=N.find(He=>He.id===Te.dataset.ruleId);Me&&l.has(Me.id)&&!w.has(Me.id)?h():Me&&!w.has(Me.id)&&O(Me)}}),ge&&ge(),ge=window.AdminUtils.pollWhileVisible({el:()=>B("filterLiveLog"),intervalMs:4e3,tick:te}),pe&&pe(),pe=window.AdminUtils.pollWhileVisible({el:()=>B("sec-blacklist"),intervalMs:1e4,tick:Z})}function le(){let D=document.getElementById("settings-grid");if(!D)return;b=null,x="all",d=!1,a+=1,f+=1,D.insertAdjacentHTML("beforeend",e());let G=document.getElementById("sec-blacklist");ue(G),P(),Be(),h()}let Ee=!1;document.addEventListener("admin-route-applied",D=>{let G=!!(D.detail&&D.detail.route==="moderation"&&D.detail.leaf==="blacklist");G&&!Ee&&document.getElementById("blockRuleList")&&h(),Ee=G});function $e(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let D=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{D()&&le()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),D()&&le()}window.AdminBlockRules={viewOf:E,typeFor:I,lifetimePayload:y,ACTIONS_FOR_MATCH:C,QUICK:A,refresh:h},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$e):$e()})()});var pn=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function p(){return`
      <div id="sec-fingerprints" style="display:none" class="admin-fp-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(ServerI18n.t("fingerprintsTitle"))}</h2>
          <p class="admin-ui-page-note">${m(ServerI18n.t("fingerprintsDesc"))}</p>
        </div>

        <div class="admin-fp-toolbar">
          <span id="adminFingerprintCount" class="admin-fp-count">\u2014</span>
          <span style="flex:1"></span>
          <button id="adminFingerprintRefreshBtn" class="admin-ui-action admin-fp-toolbar-action" type="button">${m(ServerI18n.t("refreshBtn"))}</button>
          <button id="adminFingerprintResetBtn" class="admin-ui-action is-danger admin-fp-toolbar-action" type="button">${m(ServerI18n.t("fingerprintResetBtn"))}</button>
        </div>

        <div class="admin-fp-card" id="adminFingerprintTableWrap">
          <div class="admin-fp-loading">${m(ServerI18n.t("loadingFingerprints"))}</div>
        </div>
      </div>
    `}function o(H){var E=ServerI18n.t("fingerprintState_"+H),I="";return H==="blocked"?I=" is-crimson":H==="flagged"?I=" is-amber":H==="active"?I=" is-cyan":I=" is-mute",'<span class="admin-fp-state'+I+'">'+m(E)+"</span>"}function S(H){if(!H)return"\u2014";try{var E=new Date(H*1e3);return E.toLocaleTimeString()}catch{return String(H)}}function F(H){var E=document.getElementById("adminFingerprintTableWrap");if(E){if(!H||H.length===0){E.innerHTML="";var I=window.AdminEmpty.render("audience");I.dataset.emptyKind="fingerprints",E.appendChild(I);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+m(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",g=H.map(function(R){var _=R.blocked|0,A=R.hash||"",$=A.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+m(A)+'"><span class="admin-fp-hash admin-identity-fp" title="'+m(A)+'">fp:'+m($)+'</span><span class="admin-fp-ip admin-identity-ip">'+m(R.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+m(R.ua||"")+'">'+m(R.ua||"\u2014")+'</span><span class="admin-fp-num">'+(R.msgs|0)+'</span><span class="admin-fp-num">'+(R.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(_>0?"is-crimson":"is-mute")+'">'+_+"</span><span>"+o(R.state||"active")+'</span><span class="admin-fp-ts">'+m(S(R.last_seen))+"</span></div>"}).join("");E.innerHTML=y+g}}async function T(){var H=document.getElementById("adminFingerprintCount");try{var E=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!E.ok)throw new Error("HTTP "+E.status);var I=await E.json(),y=I.records||[];if(F(y),H){var g=I.count||y.length,R=I.flagged!=null?I.flagged:y.filter(function(A){return A.state==="flagged"||A.state==="blocked"}).length;H.textContent=ServerI18n.t("fpCountSummary",{unique:g,flagged:R})}}catch(A){console.error("[admin-fingerprints] fetch failed:",A);var _=document.getElementById("adminFingerprintTableWrap");_&&(_.innerHTML='<span class="hud-pill is-danger">'+m(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function C(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var E=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(E.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await T();else{var I=await E.json().catch(function(){return{}});window.showToast(I.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function L(){var H=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!H||document.getElementById("sec-fingerprints"))){H.insertAdjacentHTML("beforeend",p());var E=document.getElementById("adminFingerprintRefreshBtn");E&&E.addEventListener("click",T);var I=document.getElementById("adminFingerprintResetBtn");I&&I.addEventListener("click",C)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",L),L(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:T}))})})()});var fn=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var m=window.AdminUtils.escapeHtml;let p=(e,u)=>{let r=window.ServerI18n?.t?.(e);return r&&r!==e?r:u||e};document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="widgets"||document.getElementById("sec-widgets"))return;let u=document.getElementById("assets-grid");u&&o(u)});function o(e){let u=document.createElement("div");u.id="sec-widgets",u.className="admin-widgets-page hud-page-stack lg:col-span-2";let r=location.origin+"/overlay";u.dataset.tpl="B",u.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(p("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${m(p("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${m(p("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${m(p("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${m(p("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${m(p("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${m(p("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${m(p("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${m(p("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${m(p("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${m(p("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${m(r)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${m(p("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${m(p("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,e.appendChild(u);let c=document.getElementById("widget-add"),t=u.querySelector("[data-ow-addmenu]");c.addEventListener("click",s=>{s.stopPropagation(),t.hidden=!t.hidden}),t.addEventListener("click",s=>{let l=s.target.closest("[data-ow-add]")?.dataset.owAdd;l&&(t.hidden=!0,T(l))}),document.addEventListener("click",s=>{!t.hidden&&!s.target.closest(".admin-ui-page-actions")&&(t.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",E),u.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let s=u.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(s,ServerI18n.t("widgetsToastUrlCopied"))}),F()}async function S(e,u="GET",r=null){let c={method:u,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(r){let s=document.querySelector('meta[name="csrf-token"]');s&&(c.headers["X-CSRF-Token"]=s.content),c.body=JSON.stringify(r)}return(await fetch("/admin/widgets/"+e,c)).json()}async function F(){try{let e=await S("list");y(e.widgets||[])}catch(e){console.error("[admin-widgets] Load failed:",e)}}async function T(e){let u={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await S("create","POST",{type:e,config:u[e]||{}}),F()}catch(r){console.error("[admin-widgets] Create failed:",r)}}async function C(e){let u=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:u,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await S("delete","POST",{id:e}),F()}catch(c){console.error("[admin-widgets] Delete failed:",c)}}async function L(e,u){try{await S("update","POST",{id:e,config:u}),F()}catch(r){console.error("[admin-widgets] Update failed:",r)}}async function H(e,u,r){try{await S("score","POST",{id:e,team_index:u,delta:r}),F()}catch(c){console.error("[admin-widgets] Score update failed:",c)}}async function E(){let e=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:e,confirmLabel:ServerI18n.t("clearAll")}))try{await S("clear","POST",{}),F()}catch(r){console.error("[admin-widgets] Clear failed:",r)}}let I=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(e){let u=document.getElementById("widgets-list");if(u){if(u.innerHTML="",d(e),e.length===0){let r=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});r.dataset.emptyKind="widgets",u.appendChild(r);return}e.forEach(r=>{u.appendChild($(r))})}}let g={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function R(e){return p("widgetPos_"+String(e||"top-left").replace("-","_"),e||"")}function _(e){let u=e.config||{},r="";e.type==="scoreboard"?r=(u.teams||[]).map(t=>`${t.name} ${t.score}`).join(" \xB7 "):e.type==="ticker"?(r=(u.messages||[])[0]||"",r&&(r=`\u300C${r}\u300D`)):e.type==="label"&&(r=u.text?`\u300C${u.text}\u300D`:"");let c=R(e.position);return r?`${r} \xB7 ${c}`:c}function A(e){return e==="scoreboard"?p("widgetScoreboard"):e==="ticker"?p("widgetTicker"):e==="label"?p("widgetLabel"):e}function $(e){let u=document.createElement("div");u.className="admin-widget-card",e.visible!==!1&&u.classList.add("is-on");let r=document.createElement("button");r.type="button",r.className="admin-widget-summary",r.setAttribute("aria-expanded","false"),r.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+m(g[e.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+m(A(e.type))+'</span><span class="admin-widget-summary-text">'+m(_(e))+"</span>"+(e.visible===!1?'<span class="admin-widget-summary-off">'+m(p("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',u.appendChild(r);let c=document.createElement("div");c.className="admin-widget-card-body",c.hidden=!0,r.addEventListener("click",()=>{c.hidden=!c.hidden,r.setAttribute("aria-expanded",c.hidden?"false":"true"),u.classList.toggle("is-open",!c.hidden)});let t=n(p("widgetPosition"),I,e.position,q=>L(e.id,{position:q}));c.appendChild(t),e.type==="scoreboard"?w(c,e):e.type==="ticker"?f(c,e):e.type==="label"&&a(c,e);let s=document.createElement("div");s.className="admin-widget-card-actions";let l=document.createElement("button");l.type="button",l.className="admin-ui-action admin-widget-card-action",l.textContent=e.visible?p("widgetHide"):p("widgetShow"),l.addEventListener("click",()=>L(e.id,{visible:!e.visible})),s.appendChild(l);let h=document.createElement("button");return h.type="button",h.className="admin-ui-action is-danger admin-widget-card-action",h.textContent=p("remove"),h.addEventListener("click",()=>C(e.id)),s.appendChild(h),c.appendChild(s),u.appendChild(c),u}let N={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function x(e,u){let r="top-left",c=1/0;for(let[t,[s,l]]of Object.entries(N)){let h=e-s/2,q=u-l/2,B=h*h+q*q;B<c&&(c=B,r=t)}return r}function b(e){let u=e.config||{};return e.type==="scoreboard"?(u.teams||[]).map(r=>`${r.name} ${r.score}`).join("  ")||p("widgetScoreboard"):e.type==="ticker"?(u.messages||[])[0]||p("widgetTicker"):e.type==="label"?u.text||p("widgetLabel"):e.type}function d(e){let u=document.querySelector("[data-ow-stage]");if(u){if(u.innerHTML="",!e.length){u.innerHTML='<span class="admin-ow-stage-empty">'+m(p("widgetsStageEmpty"))+"</span>";return}e.forEach(r=>{let c=document.createElement("div");c.className="admin-ow-box is-"+(r.position||"top-left"),r.visible===!1&&c.classList.add("is-off"),c.dataset.owBox=r.id,c.draggable=!0,c.textContent=b(r),c.title=A(r.type),c.addEventListener("dragend",t=>{let s=u.getBoundingClientRect();if(!s.width||!s.height)return;let l=(t.clientX-s.left)/s.width,h=(t.clientY-s.top)/s.height;if(l<0||l>1||h<0||h>1)return;let q=x(l,h);q!==r.position&&L(r.id,{position:q})}),u.appendChild(c)})}}function w(e,u){let r=u.config||{},c=i(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",r.title||"",t=>L(u.id,{title:t}));e.appendChild(c),(r.teams||[]).forEach((t,s)=>{let l=document.createElement("div");l.className="admin-widget-team";let h=document.createElement("input");h.type="color",h.value=t.color||"#38bdf8",h.className="admin-widget-team-color",h.addEventListener("change",()=>{let J=[...r.teams];J[s]={...J[s],color:h.value},L(u.id,{teams:J})}),l.appendChild(h);let q=document.createElement("input");q.type="text",q.value=t.name,q.className="admin-widget-input",q.addEventListener("change",()=>{let J=[...r.teams];J[s]={...J[s],name:q.value},L(u.id,{teams:J})}),l.appendChild(q);let B=document.createElement("span");B.className="admin-widget-team-score",B.textContent=t.score,l.appendChild(B);let P=document.createElement("button");P.type="button",P.className="admin-widget-step",P.textContent="\u2212",P.addEventListener("click",()=>H(u.id,s,-1)),l.appendChild(P);let K=document.createElement("button");K.type="button",K.className="admin-widget-step",K.textContent="+",K.addEventListener("click",()=>H(u.id,s,1)),l.appendChild(K),e.appendChild(l)})}function f(e,u){let r=u.config||{},c=document.createElement("div");c.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=window.ServerI18n?.t?.("speed")||"SPEED",c.appendChild(t);let s=document.createElement("input");s.type="range",s.min="10",s.max="200",s.value=r.speed||60,s.style.flex="1",s.addEventListener("change",()=>{L(u.id,{speed:parseInt(s.value)})}),c.appendChild(s);let l=document.createElement("span");l.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",l.textContent=s.value,s.addEventListener("input",()=>{l.textContent=s.value}),c.appendChild(l),e.appendChild(c);let h=document.createElement("div");h.className="admin-widget-row",h.style.alignItems="flex-start";let q=document.createElement("span");q.className="lbl",q.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",h.appendChild(q);let B=document.createElement("textarea");B.className="admin-widget-textarea",B.value=(r.messages||[]).join(`
`),B.rows=3,B.placeholder=ServerI18n.t("widgetTickerPlaceholder"),B.addEventListener("change",()=>{let P=B.value.split(`
`).filter(K=>K.trim());L(u.id,{messages:P})}),h.appendChild(B),e.appendChild(h)}function a(e,u){let r=u.config||{};e.appendChild(i(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",r.text||"",c=>L(u.id,{text:c}))),e.appendChild(i(window.ServerI18n?.t?.("size")||"SIZE",String(r.fontSize||24),c=>L(u.id,{fontSize:parseInt(c)||24}),"number"))}function i(e,u,r,c="text"){let t=document.createElement("div");t.className="admin-widget-row";let s=document.createElement("span");s.className="lbl",s.textContent=e,t.appendChild(s);let l=document.createElement("input");return l.type=c,l.value=u,l.className="admin-widget-input",l.addEventListener("change",()=>r(l.value)),t.appendChild(l),t}function n(e,u,r,c){let t=document.createElement("div");t.className="admin-widget-row";let s=document.createElement("span");s.className="lbl",s.textContent=e,t.appendChild(s);let l=document.createElement("select");return l.className="admin-widget-select",u.forEach(h=>{let q=document.createElement("option");q.value=h,q.textContent=h,h===r&&(q.selected=!0),l.appendChild(q)}),l.addEventListener("change",()=>c(l.value)),t.appendChild(l),t}})})()});var vn=Se(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let m=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function p(){let z=window.ADMIN_ROUTES||{},M={};return m.forEach(v=>{let k=z[v];k&&k.title&&(M[v]={title:k.title})}),M}let o=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],S=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function F(){let z=document.querySelector('meta[name="csrf-token"]');return z&&z.content||""}function T(z,M){if(typeof window.csrfFetch=="function")return window.csrfFetch(z,M);let v=Object.assign({credentials:"same-origin"},M||{}),k=new Headers(M&&M.headers||{});return k.set("X-CSRF-Token",F()),v.headers=k,fetch(z,v)}function C(z,M){typeof window.showToast=="function"&&window.showToast(z,M!==!1)}let L=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>T("/effects/reload",{method:"POST"}).then(z=>C(z.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),z.ok)).catch(()=>C(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>T("/admin/poll/reset",{method:"POST"}).then(z=>C(z.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),z.ok)).catch(()=>C(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"export-backup",labelKey:"cmdkActionExportBackup",subKey:"adminNavBackup",action:()=>{location.hash="#/system/backup?export=full"}},{id:"export-records",labelKey:"cmdkActionExportRecords",subKey:"adminNavBackup",action:()=>{location.hash="#/system/backup?export=records"}},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavBackup",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return T("/admin/history/clear",{method:"POST"}).then(M=>C(M.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),M.ok)).catch(()=>C(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],H=null,E=null,I=null,y="",g=[],R=[],_=0,A=null,$=null,N=null,x=15e3;function b(z){return String(z??"").replace(/[&<>"']/g,M=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[M])}function d(z,M){if(!M)return 0;let v=String(z||"").toLowerCase(),k=M.toLowerCase(),U=0,O=0,W=0,ee=0;for(;U<v.length&&O<k.length;)v[U]===k[O]?(O++,ee++,W+=2+ee):ee=0,U++;return O<k.length?-1:(v.startsWith(k)&&(W+=10),W)}function w(){let z=document.createElement("div");z.className="admin-cmdk",z.setAttribute("hidden",""),z.setAttribute("aria-hidden","true"),z.innerHTML=`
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
    `,document.body.appendChild(z),H=z,E=z.querySelector(".admin-cmdk-input"),I=z.querySelector(".admin-cmdk-list"),z.addEventListener("click",M=>{M.target.matches("[data-cmdk-close]")&&J()}),E.addEventListener("input",M=>{y=M.target.value,B()}),E.addEventListener("keydown",f),I.addEventListener("click",M=>{let v=M.target.closest("[data-cmdk-idx]");v&&(_=parseInt(v.dataset.cmdkIdx,10)||0,i())})}function f(z){if(z.key==="Escape"){z.preventDefault(),J();return}if(z.key==="ArrowDown"){z.preventDefault(),a(1);return}if(z.key==="ArrowUp"){z.preventDefault(),a(-1);return}if(z.key==="Enter"){z.preventDefault(),i();return}}function a(z){if(!g.length)return;_=(_+z+g.length)%g.length,P();let M=I.querySelector(`[data-cmdk-idx="${_}"]`);M&&M.scrollIntoView({block:"nearest"})}function i(){let z=g[_];if(z){if(z.type==="route")window.location.hash="#/"+z.route,J();else if(z.type==="setting")window.location.hash="#/"+z.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let M=document.getElementById(z.section);M&&(M.scrollIntoView({behavior:"smooth",block:"start"}),M.tagName==="DETAILS"&&!M.open&&(M.open=!0))},80),J();else if(z.type==="message")window.location.hash="#/live",J();else if(z.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let M=document.getElementById("sec-fingerprints");M&&M.scrollIntoView({behavior:"smooth",block:"start"})},80),J();else if(z.type==="theme"){let M=window.AdminThemes;(M&&M.activate?M.activate(z.id):Promise.resolve({ok:!1})).then(v=>{v.ok?(C(ServerI18n.t("cmdkThemeApplied",{name:z.label}),!0),N=null):C(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>C(ServerI18n.t("cmdkThemeApplyFailed"),!1)),J()}else if(z.type==="action"){try{let M=z.action&&z.action();M&&typeof M.then=="function"&&M.catch(()=>{})}catch{}J()}}}let n={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function e(z){return Object.entries(p()).map(([M,v])=>{let k=Math.max(d(v.title,z),d(M,z)),U=n[M];return{type:"route",route:M,label:v.title,sub:U?ServerI18n.t(U):"",score:k}}).filter(M=>M.score>=0)}function u(z){let M=p()[z];if(!M)return"";let v="adminRouteTitle_"+z,k=ServerI18n.t(v);return k!==v?k:M.title}function r(z){return o.map(M=>{let v=M.labelKey?ServerI18n.t(M.labelKey):M.label;return{type:"setting",route:M.route,tab:M.tab,section:M.section,label:u(M.route.split("/")[0])?`${u(M.route.split("/")[0])} \u203A ${v}`:v,sub:"",score:d(v,z)}}).filter(M=>M.score>=0)}function c(z){return A?(A.records||[]).map(v=>{let k=v.text||v.message||"",U=v.nickname||v.user||"guest",O=(v.timestamp||"").slice(11,19)||"\u2014",W=(v.fingerprint||v.fp||"").slice(0,8);return{type:"message",label:`${k}  \xB7  @${U}`,sub:W?`${O} \xB7 fp:${W}`:O,score:Math.max(d(k,z),d(U,z))}}).filter(v=>v.score>=0):[]}function t(z){if(!N)return[];let M=N.records||[],v=N.active||"";return M.map(k=>{let U=k.label||k.display_name||k.name||"",O=k.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=k.name===v;return{type:"theme",id:k.name,label:W?ServerI18n.t("cmdkThemeActive",{name:U}):U,sub:O,score:Math.max(d(U,z),d(k.name||"",z),d(O,z))}}).filter(k=>k.score>=0)}function s(z){return L.map(M=>{let v=ServerI18n.t(M.labelKey),k=M.subKey?ServerI18n.t(M.subKey):M.sub;return{type:"action",id:M.id,label:v,sub:k,action:M.action,score:Math.max(d(v,z),d(M.id,z),d(k,z))}}).filter(M=>M.score>=0)}function l(z){return $?($.records||[]).map(v=>{let k=v.fingerprint||v.fp||v.id||"",U=v.ip||v.last_ip||"",O=v.nickname||"";return{type:"user",label:O?`@${O}  \xB7  ${k.slice(0,12)}\u2026`:`${k.slice(0,12)}\u2026`,sub:`user \xB7 ${U||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(d(k,z),d(U,z),d(O,z))}}).filter(v=>v.score>=0):[]}async function h(){let z=Date.now(),M=[];(!A||z-A.at>x)&&M.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(v=>v.ok?v.json():null).then(v=>{A={at:z,records:v&&v.records||[]}}).catch(()=>{A={at:z,records:[]}})),(!$||z-$.at>x)&&M.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(v=>v.ok?v.json():null).then(v=>{$={at:z,records:v&&v.records||[]}}).catch(()=>{$={at:z,records:[]}})),(!N||z-N.at>x)&&M.push(fetch("/admin/themes",{credentials:"same-origin"}).then(v=>v.ok?v.json():null).then(v=>{N={at:z,records:v&&v.themes||[],active:v&&v.active||""}}).catch(()=>{N={at:z,records:[],active:""}})),M.length&&await Promise.all(M)}let q={actions:5,pages:5,messages:4};async function B(){await h();let z=y.trim(),M={action:s(z),route:e(z),setting:r(z),theme:t(z),message:c(z),user:l(z)};g=[],R=[],S.forEach(v=>{let k=v.types.reduce((U,O)=>U.concat(M[O]||[]),[]).sort((U,O)=>O.score-U.score).slice(0,q[v.id]||5);k.length&&(R.push({id:v.id,labelKey:v.labelKey,from:g.length,count:k.length}),g=g.concat(k))}),_=0,P()}function P(){if(!g.length){I.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let z=[];R.forEach(M=>{z.push(`<li class="admin-cmdk-group" role="presentation">${b(ServerI18n.t(M.labelKey))}</li>`);for(let v=M.from;v<M.from+M.count;v++){let k=g[v],U=v===_;z.push(`
        <li class="admin-cmdk-row ${U?"is-active":""}"
            data-cmdk-idx="${v}" role="option" aria-selected="${U}">
          <span class="admin-cmdk-label">${b(k.label)}</span>
          <span class="admin-cmdk-sub">${b(k.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${U?"\u21B5":""}</span>
        </li>`)}}),I.innerHTML=z.join("")}function K(){H||w(),H.removeAttribute("hidden"),H.setAttribute("aria-hidden","false"),H.classList.add("is-open"),y="",E.value="",B(),setTimeout(()=>E.focus(),20)}function J(){H&&(H.setAttribute("hidden",""),H.setAttribute("aria-hidden","true"),H.classList.remove("is-open"))}function re(){return!!(H&&!H.hasAttribute("hidden"))}window.AdminCommandPalette={open:K,close:J,isOpen:re,toggle:()=>re()?J():K()}})()});var gn=Se(()=>{(function(){"use strict";let m="sec-sessions-overview";var p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},o={sessions:[],total:0,exportId:null,exportExtra:null,exportFormat:"csv",exportPii:!1,loading:!0};function S(n){if(n=Number(n)||0,n<=0)return"\u2014";var e=Math.floor(n/3600),u=Math.floor(n%3600/60),r=n%60;return e>0?e+"h "+u+"m":u>0?u+"m":r+"s"}function F(n){if(!n)return"\u2014";try{var e=typeof n=="number"?new Date(n<1e12?n*1e3:n):new Date(n);return e.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(n)}}function T(){return'<div id="'+m+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function C(){return'<div class="admin-sessions-th"><span>'+p(ServerI18n.t("sessionsColSession"))+"</span><span>"+p(ServerI18n.t("sessionsColMessages"))+"</span><span>"+p(ServerI18n.t("sessionsColViewers"))+"</span><span>"+p(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function L(n){return n.name||ServerI18n.t("sessionsFallbackName",{id:(n.id||"").slice(0,12)})}function H(){var n=document.getElementById("admin-sessions-table-body");if(n){if(o.loading){window.AdminSkeletons?(n.innerHTML="",n.appendChild(window.AdminSkeletons.listRows({rows:5}))):n.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!o.sessions.length){n.innerHTML="";var e=window.AdminEmpty.render("sessions");e.dataset.emptyKind="sessions",n.appendChild(e);return}var u=o.sessions.map(function(r){var c=p(r.id||"");return'<div class="admin-sessions-tr'+(r.is_live?" is-live":"")+'" data-session-id="'+c+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(r.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+p(L(r))+'<span class="admin-sessions-td-sub">'+p(F(r.started_at))+'</span></span><span class="admin-sessions-td-num">'+_(r.msg_count)+'</span><span class="admin-sessions-td-num">'+_(r.viewer_count)+'</span><span class="admin-sessions-td-num">'+p(S(r.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+c+'">'+p(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");n.innerHTML=C()+u}}var E=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function I(){var n=document.querySelector("[data-sessions-export]");if(n){if(!o.exportId){n.hidden=!0,n.innerHTML="";return}var e=o.sessions.find(function(r){return r.id===o.exportId})||(o.exportExtra&&o.exportExtra.id===o.exportId?o.exportExtra:null);if(!e){o.exportId=null,n.hidden=!0,n.innerHTML="";return}var u=E.map(function(r){return'<button type="button" class="admin-sx-export__seg'+(r.id===o.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+r.id+'" aria-pressed="'+(r.id===o.exportFormat?"true":"false")+'">'+p(ServerI18n.t(r.labelKey))+"</button>"}).join("");n.hidden=!1,n.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+p(ServerI18n.t("sessionsExportTitle",{name:L(e)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+p(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+u+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(o.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+p(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+p(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+p(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+p(ServerI18n.t("sessionsDownloadBtn",{fmt:o.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(o.exportId){var n="/admin/sessions/"+encodeURIComponent(o.exportId)+"/export?format="+encodeURIComponent(o.exportFormat)+"&include_pii="+(o.exportPii?"1":"0"),e=document.createElement("a");e.href=n,e.rel="noopener",document.body.appendChild(e),e.click(),e.remove()}}async function g(){var n=o.exportId;if(n)try{var e=await fetch("/admin/sessions/"+encodeURIComponent(n)+"/export?format=json",{credentials:"same-origin"});if(!e.ok)throw new Error("HTTP "+e.status);var u=await e.json(),r=(u.records||[]).slice(0,500);if(!r.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var c=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:r,speedMultiplier:1})});if(c.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!c.ok)throw new Error("HTTP "+c.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function R(){H(),I()}function _(n){return n==null||n===""||!isFinite(Number(n))?"\u2014":Number(n).toLocaleString()}function A(n){return n==null||n===""?NaN:typeof n=="number"?n*1e3:Date.parse(n)}function $(n){var e=Date.now(),u=n.filter(function(r){return r._explicit&&r.msg_count!=null}).map(function(r){var c=A(r.started_at),t=r.ended_at==null?e:A(r.ended_at);return[c,isNaN(t)?e:t]}).filter(function(r){return!isNaN(r[0])});return n.filter(function(r){if(r._explicit)return!0;var c=A(r.started_at),t=A(r.ended_at);return isNaN(c)?!0:(isNaN(t)&&(t=c),!u.some(function(s){return c<=s[1]&&t>=s[0]}))})}async function N(){o.loading=!0,H();try{var[n,e]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),u=[],r=[];if(n.ok){var c=await n.json();u=Array.isArray(c.sessions)?c.sessions:[],u.forEach(function(P){P._explicit=!0})}if(e.ok){var t=await e.json();r=Array.isArray(t.sessions)?t.sessions:[]}var s=u.slice(),l=new Set(u.map(function(P){return P.id}));r.forEach(function(P){l.has(P.id)||s.push(P)}),s.sort(function(P,K){return(A(K.started_at)||0)-(A(P.started_at)||0)});try{var h=await fetch("/admin/session/current",{credentials:"same-origin"});if(h.ok){var q=await h.json();if(q.status==="live"){var B=Object.assign({},q,{id:q.id,ended_at:null,is_live:!0,msg_count:q.message_count,viewer_count:q.viewer_count,duration_s:q.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(q.started_at))):null,_explicit:!0});s.unshift(B)}}}catch{}s=$(s),o.sessions=s,o.total=s.length}catch(P){console.error("[admin-sessions] fetch error:",P),o.sessions=[],o.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:P.message||""}),!1)}finally{o.loading=!1,R(),d()}}function x(n){n&&(window.location.hash="#/session-detail?id="+encodeURIComponent(n))}function b(n){o.exportId=n,I();var e=document.querySelector("[data-sessions-export]");e&&e.scrollIntoView({block:"nearest"})}function d(){var n=/[?&]export=([^&]+)/.exec(window.location.hash||"");if(n){var e=decodeURIComponent(n[1]);if(o.sessions.some(function(u){return u.id===e})){b(e);return}fetch("/admin/session/archive/"+encodeURIComponent(e),{credentials:"same-origin"}).then(function(u){return u.ok?u.json():null}).then(function(u){var r=u&&u.session;if(!r||r.id!==e){window.showToast&&window.showToast(ServerI18n.t("sessionsExportNotFound"),!1);return}o.exportExtra=r,b(e)}).catch(function(){window.showToast&&window.showToast(ServerI18n.t("sessionsExportNotFound"),!1)})}}function w(){var n=document.getElementById(m);n&&(n.addEventListener("click",function(e){var u=e.target.closest("[data-sessions-export-open]");if(u){e.stopPropagation(),b(u.dataset.sessionsExportOpen);return}if(e.target.closest("[data-sessions-export-close]")){o.exportId=null,I();return}var r=e.target.closest("[data-sessions-export-fmt]");if(r){o.exportFormat=r.dataset.sessionsExportFmt,I();return}if(e.target.closest("[data-sessions-replay]")){g();return}if(e.target.closest("[data-sessions-download]")){y();return}var c=e.target.closest(".admin-sessions-tr");c&&x(c.dataset.sessionId||null)}),n.addEventListener("change",function(e){var u=e.target.closest("[data-sessions-export-pii]");u&&(o.exportPii=!!u.checked)}),n.addEventListener("keydown",function(e){if(!(e.key!=="Enter"&&e.key!==" ")){var u=e.target.closest(".admin-sessions-tr");u&&(e.preventDefault(),x(u.dataset.sessionId||null))}}))}function f(){let n=document.getElementById(m);if(!n)return;let e=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";n.style.display=e?"":"none",e&&!n.dataset.active&&N(),n.dataset.active=e?"1":""}function a(){let n=document.getElementById("settings-grid");!n||document.getElementById(m)||(n.insertAdjacentHTML("beforeend",T()),w(),f())}function i(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",a),document.addEventListener("admin-route-applied",f),a())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})()});var hn=Se(()=>{(function(){"use strict";let m="sec-session-detail-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(M){return String(M).replace(/[&<>"']/g,function(v){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[v]})},o={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},S=!1,F={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function T(){let M=window.location.hash||"",v=M.indexOf("?");if(v===-1)return null;let k=M.slice(v+1);return new URLSearchParams(k).get("id")||null}function C(M){if(!M)return"\u2014";try{let v=new Date(typeof M=="number"&&M<1e12?M*1e3:M);if(isNaN(v.getTime()))return String(M);let k=U=>String(U).padStart(2,"0");return`${v.getFullYear()}-${k(v.getMonth()+1)}-${k(v.getDate())} ${k(v.getHours())}:${k(v.getMinutes())}:${k(v.getSeconds())}`}catch{return String(M)}}function L(M){if(!M||M<0)return"\u2014";let v=Math.round(Number(M)),k=Math.floor(v/3600),U=Math.floor(v%3600/60),O=v%60;return k>0?`${k}h ${U}m ${O}s`:U>0?`${U}m ${O}s`:`${O}s`}function H(M,v){if(!M||!v)return"";try{let k=Math.max(0,Math.round((new Date(M)-new Date(v))/1e3)),U=Math.floor(k/60),O=k%60;return`+${String(U).padStart(2,"0")}:${String(O).padStart(2,"0")}`}catch{return""}}function E(M){let v=Number(M);return isNaN(v)?"\u2014":v.toLocaleString()}function I(M){if(!M)return"#64748b";let v=0;for(let U=0;U<M.length;U++)v=v*31+M.charCodeAt(U)>>>0;return`hsl(${v%360}, 60%, 60%)`}function y(){return`
      <div id="${m}" class="admin-sd-page hud-page-stack lg:col-span-2">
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
    `}async function g(M){if(!M){x(ServerI18n.t("sessionDetailErrMissingId"));return}N(!0);try{let v=await fetch(`/admin/sessions/${encodeURIComponent(M)}`,{credentials:"same-origin"});if(v.status===404&&(v=await fetch(`/admin/session/archive/${encodeURIComponent(M)}`,{credentials:"same-origin"})),!v.ok)throw new Error(`HTTP ${v.status}`);let k=await v.json();o.session=k.session||null,o.records=k.records||[],o.density=k.density||[],N(!1),i(),R()}catch(v){N(!1),x(ServerI18n.t("sessionDetailErrLoadFailed",{msg:v.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function R(){if(o.sessionId)try{let M=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(o.sessionId)}`,{credentials:"same-origin"});if(!M.ok)return;let v=await M.json();o.annotations=Array.isArray(v.annotations)?v.annotations:[],t()}catch{}}function _(){let M=o.session;if(!M)return 0;if(M.duration_s)return Math.round(M.duration_s*1e3);if(M.duration)return Math.round(M.duration*1e3);let v=M.started_at||M.start_time,k=M.ended_at||M.end_time;if(v&&k)try{return Math.max(0,new Date(k)-new Date(v))}catch{return 0}return o.density&&o.density.length?o.density.length*60*1e3:0}function A(M){let v=Date.parse(M||0);if(Number.isNaN(v))return"\u2014";let k=new Date(v),U=O=>String(O).padStart(2,"0");return`${U(k.getHours())}:${U(k.getMinutes())}:${U(k.getSeconds())}`}function $(M){let v=Math.floor(M/1e3),k=Math.floor(v/3600),U=Math.floor(v%3600/60),O=v%60,W=ee=>String(ee).padStart(2,"0");return k>0?`${W(k)}:${W(U)}:${W(O)}`:`${W(U)}:${W(O)}`}function N(M){o.loading=M;let v=document.querySelector("[data-sd-loading]"),k=document.querySelector("[data-sd-error]");v&&(v.hidden=!M),k&&M&&(k.hidden=!0);let U=document.querySelector("[data-sd-timeline-wrap]");if(U&&window.AdminSkeletons){let O=U.querySelector("[data-sd-timeline-skel]");M?(U.hidden=!1,O||(O=window.AdminSkeletons.chart(),O.setAttribute("data-sd-timeline-skel","1"),U.appendChild(O))):O&&O.remove()}}function x(M){o.error=M;let v=document.querySelector("[data-sd-error]"),k=document.querySelector("[data-sd-error-msg]");v&&(v.hidden=!1),k&&(k.textContent=M),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(U){let O=document.querySelector(`[${U}]`);O&&(O.hidden=!0)})}function b(){return(o.session&&Array.isArray(o.session.questions)?o.session.questions.slice():[]).sort(function(v,k){return(k.votes||0)+(k.copies||0)-((v.votes||0)+(v.copies||0))})}function d(){let M=o.session||{},v=Array.isArray(M.polls)?M.polls:[],k=document.querySelector("[data-sd-polls]"),U=document.querySelector("[data-sd-polls-list]");k&&U&&(k.hidden=v.length===0,U.innerHTML=v.map(function(se){return(se.questions||[]).map(function(me){let ve=me.total_votes||0,Le=Math.max.apply(null,(me.options||[]).map(function(xe){return xe.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+p(me.text||"")+'<span class="admin-sd-poll-total">'+p(ServerI18n.t("sessionDetailPollVotes",{n:ve}))+"</span></div>"+(me.options||[]).map(function(xe){let Ne=ve?Math.round((xe.count||0)*100/ve):0;return'<div class="admin-sd-poll-opt'+(ve&&(xe.count||0)===Le?" is-lead":"")+'"><span class="admin-sd-poll-key">'+p(xe.key||"")+'</span><span class="admin-sd-poll-text">'+p(xe.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+Ne+'%"></span></span><span class="admin-sd-poll-num">'+(xe.count||0)+'<span class="admin-sd-poll-pct">'+Ne+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let O=b(),W=document.querySelector("[data-sd-questions]"),ee=document.querySelector("[data-sd-questions-list]"),ne=document.querySelector("[data-sd-questions-title]");W&&ee&&(W.hidden=O.length===0,ne&&(ne.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:O.length})),ee.innerHTML=O.map(function(se){let me=[ServerI18n.t("sessionDetailQuestionAsked",{n:se.copies||1})];return se.votes&&me.push(ServerI18n.t("sessionDetailQuestionVotes",{n:se.votes})),se.state==="answered"&&me.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(se.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+p(se.text||"")+'</span><span class="admin-sd-qa-meta">'+me.map(function(ve){return"<span>"+p(ve)+"</span>"}).join("")+"</span></li>"}).join(""))}function w(M,v){let k=window.AdminUtils&&window.AdminUtils.csvCell||function(W){let ee=String(W??"");return/[",\n]/.test(ee)?'"'+ee.replace(/"/g,'""')+'"':ee},U="\uFEFF"+v.map(function(W){return W.map(k).join(",")}).join(`
`),O=document.createElement("a");O.href=URL.createObjectURL(new Blob([U],{type:"text/csv;charset=utf-8"})),O.download=M,document.body.appendChild(O),O.click(),O.remove(),setTimeout(function(){URL.revokeObjectURL(O.href)},1e3)}function f(){let M=o.session||{},v=[["poll","question","key","option","votes","percent"]];(M.polls||[]).forEach(function(k,U){(k.questions||[]).forEach(function(O){(O.options||[]).forEach(function(W){let ee=O.total_votes?Math.round((W.count||0)*100/O.total_votes):0;v.push([U+1,O.text,W.key,W.text,W.count||0,ee])})})}),w((M.id||"session")+"-polls.csv",v)}function a(){let M=o.session||{},v=[["question","asked","upvotes","state","source"]];b().forEach(function(k){v.push([k.text,k.copies||1,k.votes||0,k.state||"",k.source||""])}),w((M.id||"session")+"-questions.csv",v)}function i(){n(),e(),d(),u(),c(),t();let M=document.querySelector("[data-sd-error]");M&&(M.hidden=!0)}function n(){let M=o.session,v=document.querySelector("[data-sd-session-header]");if(!v)return;v.hidden=!1;let k=document.querySelector("[data-sd-session-id]"),U=document.querySelector("[data-sd-meta-start]"),O=document.querySelector("[data-sd-meta-duration]"),W=document.querySelector("[data-sd-title]"),ee=M&&(M.session_id||M.id)||o.sessionId||"\u2014";k&&(k.textContent=M&&M.name||ee),U&&(U.textContent=C(M&&(M.started_at||M.start_time))),O&&(O.textContent=L(M&&(M.duration_s||M.duration))),W&&(W.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(ee).slice(-8)}))}function e(){let M=o.session;if(!M)return;let v=document.querySelector("[data-sd-kpis]");v&&(v.hidden=!1);let k=function(ee,ne,se){let me=document.querySelector(`[data-sd-stat="${ee}"]`);me&&(me.textContent=ne);let ve=document.querySelector(`[data-sd-stat-sub="${ee}"]`);ve&&(ve.textContent=se||"")};k("msg_count",E(M.msg_count)),k("viewer_count",E(M.viewer_count));let U=Array.isArray(o.density)?o.density:[];if(U.length){let ee=0,ne=0;U.forEach(function(ve,Le){ve>ee&&(ee=ve,ne=Le)});let se=Date.parse(M.started_at||M.start_time||0),me="";if(!Number.isNaN(se)){let ve=new Date(se+ne*6e4),Le=xe=>String(xe).padStart(2,"0");me=`${Le(ve.getHours())}:${Le(ve.getMinutes())}`}k("peak",E(ee),me)}else k("peak","\u2014","");let O=Number(M.blocked_count)||0;k("blocked",E(O));let W=document.querySelector("[data-sd-blocked-btn]");W&&(W.textContent=ServerI18n.t("sessionDetailStatBlocked")+(O?" "+O:""),W.disabled=O===0)}function u(){let M=document.querySelector("[data-sd-timeline-wrap]"),v=document.querySelector("[data-sd-timeline]"),k=document.querySelector("[data-sd-timeline-axis]"),U=document.querySelector("[data-sd-peak-label]");if(!M||!v||!k)return;let O=o.density;if(!O||O.length===0){M.hidden=!0;return}M.hidden=!1;let W=Math.max(1,...O),ee=0;O.forEach(function(xe,Ne){xe>O[ee]&&(ee=Ne)});let ne=O.map(function(xe,Ne){let X=Math.max(2,Math.round(xe/W*100));return`<div class="admin-sd-bar${Ne===ee?" is-peak":""}" style="height:${X}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:xe,minute:Ne+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:xe})}"></div>`}).join("");v.innerHTML=ne;let se=o.session,me=C(se&&(se.started_at||se.start_time)).slice(11,16)||"00:00",ve=C(se&&(se.ended_at||se.end_time)).slice(11,16)||"",Le=O.length>2?`+${Math.round(O.length/2)}min`:"";k.innerHTML=`
      <span class="admin-sd-axis-label">${p(me)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${p(Le)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${p(ve)}</span>
    `,U&&(U.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:O[ee],minute:ee}))}function r(){let M=(o.msgQuery||"").trim().toLowerCase();return o.records.filter(function(v){let k=(v.status||"shown")==="blocked";return o.msgFilter==="blocked"&&!k?!1:M?String(v.text||"").toLowerCase().indexOf(M)!==-1||String(v.nickname||"").toLowerCase().indexOf(M)!==-1:!0})}function c(){let M=document.querySelector("[data-sd-msgs-wrap]"),v=document.querySelector("[data-sd-msgs-list]");if(!M||!v)return;if(!o.records.length){M.hidden=!0;return}M.hidden=!1;let k=r().slice(0,300);if(!k.length){v.innerHTML='<div class="admin-sd-msgs-empty">'+p(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}v.innerHTML=k.map(function(U){let O=(U.status||"shown")==="blocked",W=I(U.fingerprint||U.fp||""),ee=A(U.timestamp||U.created_at),ne=String(U.nickname||"").trim();return`
        <div class="admin-sd-msg-row${O?" is-blocked":""}">
          <span class="admin-sd-msg-time">${p(ee)}</span>
          <span class="admin-sd-msg-dot" style="background:${W}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${p(U.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${p(ServerI18n.t("deliveryStatus_"+(U.status||"shown")))}
            ${U.delivery_reason?`<span class="admin-sd-msg-rule">${p(ServerI18n.t("deliveryReason_"+U.delivery_reason))}</span>`:""}
            ${O&&U.blockedBy?`<span class="admin-sd-msg-rule">${p(ServerI18n.t("sessionDetailBlockedBy",{rule:U.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${p(ne||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function t(){let M=o.annotations||[],v=_(),k=document.querySelector("[data-sd-ann-count]");k&&(k.textContent=M.length?`${M.length} ANNOTATIONS`:"");let U=document.querySelector("[data-sd-ann-head]");U&&(U.textContent=M.length?`ANNOTATIONS \xB7 ${M.length}`:"ANNOTATIONS");let O=document.querySelector("[data-sd-ann-layer]");O&&(!v||M.length===0?O.innerHTML="":O.innerHTML=M.map(function(ne){let se=F[ne.label]||F.note,me=Math.min(100,Math.max(0,ne.ts_ms/v*100)),ve=ne.id===o.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${se.shape}${ve?" is-active":""}"
              data-sd-ann-marker="${p(ne.id)}"
              style="left:${me.toFixed(2)}%;--ann-color:${se.color}"
              title="${p(se.label)} \xB7 ${$(ne.ts_ms)}"
              aria-label="${p(se.label)} at ${$(ne.ts_ms)}: ${p(ne.note||"")}">
              ${se.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${ve?`<span class="admin-sd-ann-tip"><span style="color:${se.color}">${se.icon}</span> ${p((ne.note||"").slice(0,40))}${(ne.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let W=document.querySelector("[data-sd-ann-legend]");W&&(W.innerHTML=Object.keys(F).map(function(ne){let se=F[ne],me=se.shape==="square"?"2px":se.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${se.color};border-radius:${me}"></span>
          <span class="admin-sd-ann-legend-label">${se.label}</span>
        </span>`}).join(""));let ee=document.querySelector("[data-sd-ann-list]");if(ee){if(M.length===0){ee.innerHTML="";let ne=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});ne.dataset.emptyKind="session-annotations",ee.appendChild(ne);return}ee.innerHTML=M.map(function(ne){let se=F[ne.label]||F.note,me=ne.id===o.activeAnnId,Le=(ne.note||"").length>80?(ne.note||"").slice(0,80)+"\u2026":ne.note||"";return`
        <div class="admin-sd-ann-row${me?" is-active":""}" data-sd-ann-row="${p(ne.id)}">
          <span class="admin-sd-ann-ts" style="color:${se.color}">${$(ne.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${se.color}">${se.icon} ${se.label}</span>
          <span class="admin-sd-ann-note">${p(Le)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${p(ne.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function s(M){if(!o.sessionId)return;let v=window.HudConfirm;if(!v){let se=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:$(M)}),"");se!=null&&se.trim()&&l(M,"note",se.trim());return}let U="highlight",O="",W=document.createElement("div");W.className="admin-sd-ann-modal-body",W.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${$(M)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(F).map(function(se){let me=F[se];return`
              <button type="button" class="admin-sd-ann-modal-lbl${se==="highlight"?" is-active":""}"
                data-ann-label="${se}" style="--ann-color:${me.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${me.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${me.label}</span>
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
      </div>`,W.addEventListener("click",function(se){let me=se.target.closest("[data-ann-label]");me&&(U=me.dataset.annLabel,W.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(ve){ve.classList.toggle("is-active",ve===me)}))});let ee=W.querySelector("[data-ann-modal-note]"),ne=W.querySelector("[data-ann-modal-counter]");ee.addEventListener("input",function(){O=ee.value,ne.textContent=`${O.length} / 280`}),setTimeout(function(){ee&&ee.focus()},50),v.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:W,width:460}).then(function(se){se&&l(M,U,ee.value.trim())})}async function l(M,v,k){if(o.sessionId)try{let U=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:o.sessionId,ts_ms:Math.max(0,Math.round(M)),label:v||"note",note:k||""})});if(!U.ok)throw new Error(`HTTP ${U.status}`);let O=await U.json();O.annotation&&(o.annotations.push(O.annotation),o.annotations.sort(function(W,ee){return W.ts_ms-ee.ts_ms}),o.activeAnnId=O.annotation.id,t(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(U){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:U.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function h(M){if(M)try{let v=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(M)}`,{method:"DELETE",credentials:"same-origin"});if(!v.ok)throw new Error(`HTTP ${v.status}`);o.annotations=o.annotations.filter(function(k){return k.id!==M}),o.activeAnnId===M&&(o.activeAnnId=null),t(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(v){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:v.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function q(M){let v=document.querySelector("[data-sd-timeline-inner]"),k=document.querySelector("[data-sd-ann-hover]");if(!v||!k)return;let U=v.getBoundingClientRect();if(!U.width)return;let O=M.clientX-U.left,W=Math.min(1,Math.max(0,O/U.width)),ee=_();if(!ee){k.hidden=!0;return}let ne=Math.round(W*ee);o.hoverTsMs=ne,k.hidden=!1,k.style.left=`${(W*100).toFixed(2)}%`,k.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:$(ne)})}function B(){let M=document.querySelector("[data-sd-ann-hover]");M&&(M.hidden=!0),o.hoverTsMs=null}function P(M){if(M.target.closest("[data-sd-ann-marker]"))return;let v=document.querySelector("[data-sd-timeline-inner]");if(!v)return;let k=v.getBoundingClientRect();if(!k.width)return;let U=M.clientX-k.left,O=Math.min(1,Math.max(0,U/k.width)),W=_();W&&s(Math.round(O*W))}async function K(){if(o.sessionId)try{let M=o.records.slice(0,500);if(!M.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let v=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:M,speedMultiplier:1})});if(v.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!v.ok)throw new Error("HTTP "+v.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function J(M,v){if(M==="export-polls")f();else if(M==="export-questions")a();else if(M==="back")window.location.hash="#/history/sessions";else if(M==="retry")o.sessionId&&g(o.sessionId);else if(M==="export"){if(!o.sessionId)return;window.location.hash="#/history/sessions?export="+encodeURIComponent(o.sessionId)}else if(M==="replay")K();else if(M==="add-annotation"){let k=_(),U=o.hoverTsMs!=null?o.hoverTsMs:Math.round(k/2);s(U)}}function re(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let v=T();if(!v){o.sessionId=null,x(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}o.sessionId=v,g(v)}function z(){let M=document.getElementById("settings-grid");if(!M)return;let v=document.getElementById(m);v||(M.insertAdjacentHTML("beforeend",y()),v=document.getElementById(m),t()),v&&v.dataset.sdBound!=="1"&&(v.dataset.sdBound="1",v.addEventListener("click",function(k){let U=k.target.closest("[data-sd-ann-del]");if(U){k.stopPropagation(),h(U.dataset.sdAnnDel);return}let O=k.target.closest("[data-sd-ann-marker]");if(O){k.stopPropagation(),o.activeAnnId=O.dataset.sdAnnMarker,t();let me=document.querySelector(`[data-sd-ann-row="${o.activeAnnId}"]`);me&&me.scrollIntoView&&me.scrollIntoView({block:"nearest",behavior:"smooth"});return}let W=k.target.closest("[data-sd-ann-row]");if(W){o.activeAnnId=W.dataset.sdAnnRow,t();return}if(k.target.closest("[data-sd-timeline-inner]")){P(k);return}let ne=k.target.closest("[data-sd-action]");if(ne){k.preventDefault(),J(ne.dataset.sdAction,ne);return}let se=k.target.closest("[data-sd-filter]");se&&(o.msgFilter=se.dataset.sdFilter,v.querySelectorAll("[data-sd-filter]").forEach(function(me){me.classList.toggle("is-active",me===se)}),c())}),v.addEventListener("input",function(k){let U=k.target.closest("[data-sd-search]");U&&(o.msgQuery=U.value||"",c())}),v.addEventListener("mousemove",function(k){k.target.closest("[data-sd-timeline-inner]")&&q(k)}),v.addEventListener("mouseleave",function(k){k.target.closest&&k.target.closest("[data-sd-timeline-inner]")&&B()},!0)),o.sessionId=T(),o.sessionId?g(o.sessionId):x(ServerI18n.t("sessionDetailErrNoSessionSelected")),S||(S=!0,window.addEventListener("hashchange",re))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&z()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let v=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(m)&&v.indexOf("/session-detail")!==-1&&z(),window.addEventListener("admin-route-changed",function(k){(k&&k.detail&&k.detail.route)==="session-detail"&&z()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&z()})})})()});var yn=Se(()=>{(function(){"use strict";let m="sec-search-overview";var p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},o=20,S={query:"",scope:"session",blockedOnly:!1,who:"",shown:o,results:[],url:"",total:0,loading:!1,searched:!1},F=0;function T(){return'<div id="'+m+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+p(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+p(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+p(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+p(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+p(ServerI18n.t("searchWhoAria"))+'"><option value="">'+p(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+p(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+p(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function C(a){if(!a)return 200;for(var i=0,n=0;n<Math.min(a.length,6);n++)i=i*31+a.charCodeAt(n)&65535;return i%360}function L(a,i){if(!i||!a)return p(a||"");var n=p(a),e=p(i);try{var u=new RegExp("("+e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return n.replace(u,'<mark class="admin-search-hit">$1</mark>')}catch{return n}}function H(a){if(!a)return"\u2014";try{var i=new Date(a);return i.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return a}}function E(){var a=S.results;return S.blockedOnly&&(a=a.filter(function(i){return(i.status||"shown")==="blocked"})),S.who&&(a=a.filter(function(i){return(i.nickname||"")===S.who})),a}function I(){var a=document.getElementById("admin-search-count");if(a){if(!S.searched||!S.query.trim()){a.textContent="";return}a.textContent=ServerI18n.t("searchResultCount",{n:E().length})}}function y(){var a=document.querySelector("[data-search-who]");if(a){var i=[];S.results.forEach(function(e){var u=(e.nickname||"").trim();u&&i.indexOf(u)===-1&&i.push(u)}),i.sort();var n=S.who;a.innerHTML='<option value="">'+p(ServerI18n.t("searchWhoAnyone"))+"</option>"+i.map(function(e){return'<option value="'+p(e)+'"'+(e===n?" selected":"")+">"+p(e)+"</option>"}).join("")}}function g(){var a=document.getElementById("admin-search-results"),i=document.getElementById("admin-search-empty-state"),n=document.getElementById("admin-search-export-btn");if(a){a.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(s){s.remove()});var e=function(s){i&&(i.style.display="block",i.textContent=s),n&&(n.hidden=!0)};if(S.loading)return e(ServerI18n.t("searchSearching"));if(!S.searched)return e(ServerI18n.t("searchPromptStart"));var u=E();if(u.length===0)return e(ServerI18n.t("searchNoMatch"));i&&(i.style.display="none"),n&&(n.hidden=!1);var r=Math.min(u.length,S.shown),c=document.createDocumentFragment();if(u.slice(0,r).forEach(function(s){var l=document.createElement("div");l.className="admin-search-row",l.innerHTML='<span class="admin-search-row__ts">'+p(H(s.timestamp))+'</span><span class="admin-search-row__text">'+L(s.text||"",S.query)+'</span><span class="admin-search-row__nick">'+p((s.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+p(ServerI18n.t("deliveryStatus_"+(s.status||"shown")))+(s.delivery_reason?"<br>"+p(ServerI18n.t("deliveryReason_"+s.delivery_reason)):"")+"</span></span>",c.appendChild(l)}),a.appendChild(c),u.length>r){var t=document.createElement("button");t.type="button",t.className="admin-search-more",t.dataset.searchMore="1",t.textContent=ServerI18n.t("searchMoreLeft",{n:u.length-r}),a.appendChild(t)}}}function R(){I(),y(),g()}async function _(){var a=S.query.trim();if(!a){S.loading=!1,S.searched=!1,S.results=[],S.total=0,R();return}S.loading=!0,R();try{var i="/admin/search?q="+encodeURIComponent(a);if(S.scope==="session"){var n=await $();n&&(i+="&since="+encodeURIComponent(n))}S.url=i;var e=Date.now(),u=await fetch(i,{credentials:"same-origin"}),r=Date.now()-e;if(!u.ok)throw new Error("HTTP "+u.status);var c=await u.json();S.results=Array.isArray(c.results)?c.results:[],S.total=typeof c.total=="number"?c.total:S.results.length,S.shown=o}catch(t){console.error("[admin-search] fetch error:",t),S.results=[],S.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:t.message||""}),!1)}finally{S.loading=!1,S.searched=!0,R()}}var A=null;async function $(){if(A!==null)return A;try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var i=await a.json();if(i.status==="live"&&i.started_at)return A=new Date(i.started_at*1e3).toISOString(),A}}catch{}return A="",""}function N(){clearTimeout(F),F=setTimeout(_,300)}function x(){if(!(!S.results.length||!S.url)){var a=document.createElement("a");a.href=S.url+"&format=csv",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}}function b(){var a=document.getElementById(m);if(a){var i=document.getElementById("admin-search-input");i&&(i.addEventListener("input",function(){S.query=i.value,N()}),i.addEventListener("keydown",function(e){e.key==="Enter"&&(clearTimeout(F),S.query=i.value,_())})),a.addEventListener("click",function(e){var u=e.target.closest("[data-search-scope]");if(u){S.scope=u.dataset.searchScope,a.querySelectorAll("[data-search-scope]").forEach(function(c){c.classList.toggle("is-active",c===u)}),S.query.trim()&&N();return}var r=e.target.closest("[data-search-blocked]");if(r){S.blockedOnly=!S.blockedOnly,r.classList.toggle("is-active",S.blockedOnly),S.shown=o,R();return}if(e.target.closest("[data-search-more]")){S.shown+=o,g();return}}),a.addEventListener("change",function(e){var u=e.target.closest("[data-search-who]");u&&(S.who=u.value||"",S.shown=o,R())});var n=document.getElementById("admin-search-export-btn");n&&n.addEventListener("click",x)}}function d(){var a=document.querySelector(".admin-dash-grid"),i=document.getElementById(m);if(!(!a||!i)){var n=a.dataset.activeLeaf||"live";i.style.display=n==="search"?"":"none"}}function w(){var a=document.getElementById("settings-grid");!a||document.getElementById(m)||(a.insertAdjacentHTML("beforeend",T()),b(),d())}function f(){if(window.DANMU_CONFIG?.session?.logged_in){var a=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&w(),d()});a.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("admin-panel-rendered",function(){w(),d()}),w()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})()});var bn=Se(()=>{(function(){"use strict";let m="sec-api-tokens-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})},o=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],S=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],F={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function T(s){if(!s)return"\u2014";try{let l=new Date(s);if(isNaN(l.getTime()))return String(s);let h=q=>String(q).padStart(2,"0");return`${l.getFullYear()}-${h(l.getMonth()+1)}-${h(l.getDate())}`}catch{return String(s)}}function C(s){if(!s)return null;try{let l=new Date(s);if(isNaN(l.getTime()))return null;let h=q=>String(q).padStart(2,"0");return`${l.getFullYear()}-${h(l.getMonth()+1)}-${h(l.getDate())} ${h(l.getHours())}:${h(l.getMinutes())}`}catch{return null}}function L(s){let l=Number(s);return isNaN(l)?"0":l.toLocaleString()}function H(s){if(!s||s.enabled===!1)return"inactive";if(!s.expires_at)return"active";try{let l=new Date(s.expires_at).getTime(),h=Date.now();if(l<h)return"expired";if(l-h<168*3600*1e3)return"expiring"}catch{}return"active"}function E(s){if(!s)return 1/0;try{return Math.floor((Date.now()-new Date(s).getTime())/864e5)}catch{return 1/0}}function I(s){return!s||!s.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':s.map(function(l){let h="admin-ui-pill admin-at-scope-badge";return l==="admin:*"?h+=" is-danger":l.startsWith("fire:")?h+=" is-warn":l.startsWith("read:stats")?h+=" is-cyan":h+=" is-success",`<span class="${h}">${p(l)}</span>`}).join(" ")}function y(s){let l="admin-ui-dot admin-at-dot";return s==="active"?l+=" is-success":s==="expiring"?l+=" is-warn":s==="expired"?l+=" is-danger":l+=" is-muted",`<span class="${l}" aria-hidden="true"></span>`}function g(){let s=o.map(function(h){let q=h.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",P=`admin-ui-pill admin-at-scope-badge is-${h.badge==="red"?"danger":h.badge==="amber"?"warn":h.badge==="green"?"success":h.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${h.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${h.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${p(h.id)}"
          >
          <span class="${P}">${p(h.badgeTxt)}</span>
          <span class="admin-at-scope-label">${p(ServerI18n.t(h.labelKey))}</span>
          ${q}
        </label>
      `}).join(""),l=S.map(function(h){let q=h.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${h.days!==null?String(h.days):"null"}" ${q} class="sr-only">
          <span>${p(ServerI18n.t(h.labelKey))}</span>
        </label>
      `}).join("");return`
      <details id="${m}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
                    ${s}
                  </div>
                </div>

                <!-- Expiry -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("uiExpiry")} \xB7 ${ServerI18n.t("apiTokensExpiryLabel")}</div>
                  <div class="admin-at-expiry-row" id="adminAtExpiryRow">
                    ${l}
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
    `}async function R(){N(!0);try{let s=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!s.ok)throw new Error(`HTTP ${s.status}`);let l=await s.json();F.tokens=l.tokens||l||[],b()}catch(s){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:s.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{N(!1)}}async function _(s){F.creating=!0,x(!0),i();try{let l=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!l.ok){let B=await l.json().catch(()=>({}));throw new Error(B.error||B.message||`HTTP ${l.status}`)}let h=await l.json(),q=h.token||h.raw_token||h.access_token||null;F.newTokenRaw=q,d(q),f(),await R(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(l){a(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:l.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:l.message||""}),!1)}finally{F.creating=!1,x(!1)}}async function A(s,l){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${p(l||s)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let q=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(s)}`,{method:"DELETE"});if(!q.ok){let B=await q.json().catch(()=>({}));throw new Error(B.error||B.message||`HTTP ${q.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await R()}catch(q){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:q.message||""}),!1)}}async function $(s,l){try{let h=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(s)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:l})});if(!h.ok){let q=await h.json().catch(()=>({}));throw new Error(q.error||q.message||`HTTP ${h.status}`)}window.showToast&&window.showToast(l?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await R()}catch(h){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:h.message||""}),!1)}}function N(s){let l=document.querySelector("[data-at-list-loading]");l&&(l.hidden=!s)}function x(s){let l=document.getElementById("adminAtSubmitBtn");l&&(l.disabled=s,l.textContent=s?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function b(){let s=F.tokens,l=document.querySelector("[data-at-empty]"),h=document.querySelector("[data-at-table-wrap]"),q=document.querySelector("[data-at-tbody]");if(!(!l||!h||!q)){if(!s||s.length===0){if(!l.firstElementChild&&window.AdminEmpty){let B=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});B.dataset.emptyKind="api-tokens",l.appendChild(B)}l.hidden=!1,h.hidden=!0;return}l.hidden=!0,h.hidden=!1,q.innerHTML=s.map(function(B){let P=H(B),K=y(P),J=B.scopes||B.scope||[],re=Array.isArray(J)?J:String(J).split(",").map(O=>O.trim()).filter(Boolean),M=E(B.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",v=P==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",k=P==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",U=B.last_used_at?`${C(B.last_used_at)||T(B.last_used_at)}<br><span class="admin-at-ip">${p(B.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${p(B.id||B.token_id||"")}">
          <td class="admin-at-td-label">
            ${K}
            <span class="admin-at-label-text">${p(B.label||B.name||"\u2014")}</span>
            ${M}${v}${k}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${p(B.prefix||B.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${I(re)}</div>
          </td>
          <td class="admin-at-td-used">${U}</td>
          <td class="admin-at-td-usage">${L(B.usage_count||B.use_count)}</td>
          <td class="admin-at-td-created">${T(B.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${p(B.id||B.token_id||"")}"
              data-token-enabled="${B.enabled===!1?"0":"1"}"
              title="${B.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${B.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${p(B.id||B.token_id||"")}"
              data-token-label="${p(B.label||B.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function d(s){let l=document.getElementById("adminAtSuccessBanner"),h=document.getElementById("adminAtTokenDisplay"),q=document.getElementById("adminAtCreateForm");l&&(l.hidden=!1),h&&s&&(h.value=s),q&&(q.style.opacity="0.5"),l&&l.scrollIntoView({behavior:"smooth",block:"nearest"})}function w(){let s=document.getElementById("adminAtSuccessBanner"),l=document.getElementById("adminAtCreateForm");s&&(s.hidden=!0),l&&(l.style.opacity=""),F.newTokenRaw=null}function f(){let s=document.getElementById("adminAtCreateForm");s&&s.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(q){q.classList.remove("is-active")});let l=document.querySelector("input[name='adminAtExpiry'][value='90']");if(l){l.checked=!0;let q=l.closest(".admin-at-expiry-btn");q&&q.classList.add("is-active")}let h=document.getElementById("adminAtAdminWarn");h&&(h.hidden=!0),i()}function a(s){let l=document.getElementById("adminAtFormError");l&&(l.hidden=!1,l.textContent=s)}function i(){let s=document.getElementById("adminAtFormError");s&&(s.hidden=!0,s.textContent="")}function n(){let s=document.getElementById("adminAtLabel"),l=s?s.value.trim():"",h=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(K){h.push(K.value)});let q=document.querySelector("input[name='adminAtExpiry']:checked"),B=q?q.value:"90",P=B==="null"?null:parseInt(B,10);return{label:l,scopes:h,expiry_days:P}}function e(s){return s.label?s.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!s.scopes||s.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function u(s){if(s.preventDefault(),F.creating)return;i();let l=n(),h=e(l);if(h){a(h);return}_(l)}function r(){let s=F.newTokenRaw;if(!s)return;let l=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(s,ServerI18n.t("apiTokensToastCopied")).then(function(h){!h||!l||(l.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){l.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function c(){let s=document.getElementById(m);if(!s)return;s.addEventListener("click",function(B){let P=B.target.closest("[data-at-action]");if(P){let J=P.dataset.atAction;if(J==="revoke"){let re=P.dataset.tokenId,z=P.dataset.tokenLabel;A(re,z)}else if(J==="toggle"){let re=P.dataset.tokenId,z=P.dataset.tokenEnabled==="1";$(re,!z)}else J==="copy-token"&&r();return}let K=B.target.closest(".admin-at-expiry-btn");K&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(J){J.classList.remove("is-active")}),K.classList.add("is-active"))});let l=document.getElementById("adminAtScope_admin__");l&&l.addEventListener("change",function(){let B=document.getElementById("adminAtAdminWarn");B&&(B.hidden=!l.checked)});let h=document.getElementById("adminAtCreateForm");h&&h.addEventListener("submit",u);let q=document.querySelector("input[name='adminAtExpiry'][value='90']");if(q){let B=q.closest(".admin-at-expiry-btn");B&&B.classList.add("is-active")}}function t(){let s=document.getElementById("settings-grid");if(!s||document.getElementById(m))return;s.insertAdjacentHTML("beforeend",g()),c();let l=document.getElementById(m);l.addEventListener("toggle",()=>{l.open&&R()})}document.addEventListener("admin-route-mount",({detail:s})=>{s.route==="system"&&s.leaf==="integrations"&&t()})})()});var wn=Se(()=>{(function(){"use strict";let m="sec-wcag-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(f){return String(f).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})};function o(f){let a=f.replace(/^#/,""),i=a.length===3?a.split("").map(function(n){return n+n}).join(""):a;return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}function S(f){return f<=.04045?f/12.92:Math.pow((f+.055)/1.055,2.4)}function F(f){let a=o(f);return .2126*S(a[0])+.7152*S(a[1])+.0722*S(a[2])}function T(f,a){let i=F(f),n=F(a),e=Math.max(i,n),u=Math.min(i,n);return(e+.05)/(u+.05)}function C(f){return f>=7?"AAA":f>=4.5?"AA":f>=3?"AA-large":"fail"}function L(f,a){let i=F(a),n=[],e=o(f);for(let u=.05;u<=.6&&n.length<3;u+=.05){let c="#"+e.map(function(s){return Math.min(1,s+u)}).map(function(s){return Math.round(s*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),t=T(c,a);t>=4.5&&n.push({hex:c,ratio:t})}return n}let H=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],E={fg:"#FB7185",bg:"#000000"},I="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function g(){let f=H.filter(function(n){return C(T(n.fg,n.bg))!=="fail"}).length,a=H.length-f,i=Math.round(f/H.length*100);return`
      <div id="${m}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${R("PASS AA+",f,ServerI18n.t("wcagStatPassLabel"))}
              ${R("BELOW AA",a,ServerI18n.t("wcagStatFailLabel"))}
              ${R("PAIRS",H.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${R("PASS RATE",i+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:i})}">
                <div class="admin-wcag-meter-fill" style="width:${i}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${I}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${H.map(function(n,e){return _(n,e)}).join("")}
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
      </div>`}function R(f,a,i){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${p(String(a))}</span>
        <span class="hud-stat-tile-label">${p(i)}</span>
      </div>`}function _(f,a){let i=T(f.fg,f.bg),n=C(i),e=y[n],u=ServerI18n.t(f.nameKey),r=e.labelKey?ServerI18n.t(e.labelKey):e.label,c=n==="fail"?ServerI18n.t("wcagWarnFail"):n==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${I}"
        data-wcag-pair-idx="${a}" role="button" tabindex="0"
        aria-label="${p(ServerI18n.t("wcagPairAriaLabel",{name:u,ratio:i.toFixed(2),level:r.slice(2)}))}">
        <span class="admin-wcag-pair-name">${p(u)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${p(f.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${p(f.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${p(f.fg)}">${p(f.fg)} / ${p(f.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${i.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${e.mod}">${r}</span>
        ${c?`<span class="admin-wcag-warn">\u26A0 ${c}</span>`:""}
      </div>`}function A(){let f=T(E.fg,E.bg),a=C(f),i=y[a],n=i.labelKey?ServerI18n.t(i.labelKey):i.label,e=L(E.fg,E.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${$(ServerI18n.t("wcagForegroundLabel"),E.fg,"fg")}
        ${$(ServerI18n.t("wcagBackgroundLabel"),E.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${p(E.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${p(E.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${p(E.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${p(E.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${f.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${n}</span>
      </div>

      <div class="admin-wcag-levels">
        ${N(ServerI18n.t("wcagCheckAANormal"),f>=4.5)}
        ${N(ServerI18n.t("wcagCheckAALarge"),f>=3)}
        ${N(ServerI18n.t("wcagCheckAAANormal"),f>=7)}
        ${N(ServerI18n.t("wcagCheckAAALarge"),f>=4.5)}
      </div>

      ${e.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${e.map(function(u){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${p(u.hex)}"
                title="${p(ServerI18n.t("wcagSuggApplyTitle",{ratio:u.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${p(E.bg)};color:${p(u.hex)}">${p(u.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${u.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function $(f,a,i){let n="wcag-tester-"+i;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${n}">${p(f)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${p(a)}"></span>
          <input type="text" id="${n}" class="admin-ui-input" data-wcag-tester-${i}
            aria-label="${p(ServerI18n.t("wcagHexAria",{label:f}))}"
            value="${p(a)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function N(f,a){return`<div class="admin-wcag-level ${a?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${a?"\u2713":"\u2717"}</span>
      <span>${p(f)}</span>
    </div>`}function x(){let f=document.getElementById(m);f&&(f.addEventListener("click",function(a){let i=a.target.closest("[data-wcag-pair-idx]");if(i){b(i);return}let n=a.target.closest("[data-wcag-sugg]");n&&(E.fg=n.dataset.wcagSugg,d())}),f.addEventListener("keydown",function(a){if(a.key!=="Enter"&&a.key!==" "&&a.key!=="Spacebar")return;let i=a.target.closest("[data-wcag-pair-idx]");i&&(a.preventDefault(),b(i))}),f.addEventListener("input",function(a){let i=a.target.closest("[data-wcag-tester-fg]"),n=a.target.closest("[data-wcag-tester-bg]");i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(E.fg=i.value.toUpperCase(),d()),n&&/^#[0-9A-Fa-f]{6}$/.test(n.value)&&(E.bg=n.value.toUpperCase(),d())}))}function b(f){let a=H[parseInt(f.dataset.wcagPairIdx,10)];a&&(E.fg=a.fg,E.bg=a.bg,d())}function d(){let f=document.querySelector("[data-wcag-tester]");f&&(f.innerHTML=A())}function w(){let f=document.getElementById("settings-grid");!f||document.getElementById(m)||(f.insertAdjacentHTML("beforeend",g()),x())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&w()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(m)&&w()})})()});var Sn=Se(()=>{(function(){"use strict";let m="danmu.onboarding.done",p="admin-onboarding-root",F=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],T=0,C=!1,L=null;window.AdminOnboarding={start:g,isDone:function(){try{return!!localStorage.getItem(m)}catch{return!1}},reset:function(){try{localStorage.removeItem(m)}catch{}}};let H=new Set(["live"]);function E(){if(C||window.AdminOnboarding.isDone()||!H.has(I()))return;let f=()=>!!document.querySelector(".admin-session-banner-live");f()||setTimeout(()=>{if(C||window.AdminOnboarding.isDone()||f()||!H.has(I())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let a=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(a).some(i=>i.getClientRects().length)||g()},1200)}function I(){let f=document.querySelector(".admin-dash-grid");return f&&f.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&g()}function g(){C||(L=document.activeElement,C=!0,T=0,N())}function R(f){if(!C)return;C=!1,document.body.removeEventListener("click",A),document.removeEventListener("keydown",$),window.removeEventListener("resize",x);let a=document.getElementById(p);if(a&&a.remove(),L?.isConnected&&L.focus({preventScroll:!0}),L=null,f)try{localStorage.setItem(m,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function _(){T<F.length-1?(T++,x()):R(!0)}function A(f){let a=f.target.closest("[data-ob-action]");a&&(f.stopPropagation(),a.dataset.obAction==="next"?_():a.dataset.obAction==="skip"&&R(!1))}function $(f){C&&f.key==="Escape"&&(f.preventDefault(),R(!1))}function N(){let f=document.getElementById(p);f&&f.remove();let a=document.createElement("div");a.id=p,a.className="admin-ob-root",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(a),document.body.addEventListener("click",A),document.addEventListener("keydown",$),window.addEventListener("resize",x),x()}function x(){let f=document.getElementById(p);if(!f)return;let a=F[T],i=F.length,n=d(a.target),e=window.innerWidth,u=window.innerHeight,r=Math.min(360,e-32),c="";n?c='<div class="admin-ob-spot" style="left:'+(n.left-8)+"px;top:"+(n.top-8)+"px;width:"+(n.width+16)+"px;height:"+(n.height+16)+'px;"></div>':c='<div class="admin-ob-scrim"></div>';let t=(e-r)/2,s=u/2-110,l="none";if(n){let J=n.left+n.width/2;a.side==="top"?(t=J-r/2,s=n.top-16,l="bottom"):a.side==="right"?(t=n.right+16+8,s=n.top,l="left"):(t=J-r/2,s=n.bottom+16+8,l="top"),t=Math.max(16,Math.min(e-r-16,t))}let h=F.map(function(J,re){return'<span class="admin-ob-progress-item'+(re===T?" is-current":"")+'">'+(re+1)+" "+w(ServerI18n.t(J.labelKey))+"</span>"+(re<i-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),q=f.contains(document.activeElement)?document.activeElement.dataset.obAction:null;f.innerHTML=c+'<div class="admin-ob-bubble" data-arrow="'+l+'" style="left:'+t+"px;top:"+s+'px"><div class="admin-ob-count">'+(T+1)+" / "+i+'</div><div class="admin-ob-title">'+w(ServerI18n.t(a.titleKey))+'</div><div class="admin-ob-body">'+w(ServerI18n.t(a.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+w(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+w(ServerI18n.t(T===i-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+h+"</div></div>";let B=f.querySelector(".admin-ob-bubble");if(!B)return;B.querySelector(q==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),B.scrollHeight>u-32&&(B.style.maxHeight=u-32+"px",B.style.overflowY="auto");let K=B.offsetHeight;if(!n){B.style.top=Math.max(16,(u-K)/2)+"px";return}if(a.side==="top")B.style.top=Math.max(16,Math.min(u-16-K,n.top-16-8-K))+"px";else if(s+K>u-16){let J=n.top-16-8-K;J>=16?(B.style.top=J+"px",B.setAttribute("data-arrow","bottom")):(B.style.top=Math.max(16,u-K-16)+"px",B.setAttribute("data-arrow","none"))}b(B,n)}function b(f,a){let i=f.getAttribute("data-arrow");if(i==="none")return;let n=f.getBoundingClientRect(),e=i==="top"||i==="bottom",u=e?a.left+a.width/2-n.left:a.top+a.height/2-n.top,r=e?n.width:n.height,c=Math.max(16,Math.min(r-32,u-8));f.style.setProperty("--ob-arrow",c+"px")}function d(f){if(!f)return null;let a=document.querySelector(f);if(!a)return null;let i=a.getBoundingClientRect();return i.width<8||i.height<8||i.bottom<0||i.top>window.innerHeight?null:i}function w(f){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(f):f==null?"":String(f).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){H.has(I())&&setTimeout(E,600)}),setTimeout(E,800))})})()});var xn=Se(()=>{var ms=ke(at()),ps=ke(it()),fs=ke(st()),vs=ke(ot()),gs=ke(rt()),hs=ke(lt()),ys=ke(dt()),bs=ke(ct()),ws=ke(ut()),Ss=ke(mt()),ks=ke(pt()),Is=ke(ft()),_s=ke(vt()),Ts=ke(gt()),Es=ke(ht()),$s=ke(yt()),xs=ke(bt()),Ls=ke(wt()),As=ke(St()),Cs=ke(kt()),Bs=ke(It()),Fs=ke(_t()),Ds=ke(Tt()),Ns=ke(Et()),Ms=ke($t()),Ps=ke(xt()),Rs=ke(Lt()),qs=ke(At()),Os=ke(Ct()),Hs=ke(Bt()),js=ke(Ft()),Us=ke(Dt()),Ks=ke(Nt()),Ws=ke(Mt()),Gs=ke(Pt()),zs=ke(Rt()),Vs=ke(qt()),Js=ke(Ot()),Ys=ke(Ht()),Qs=ke(jt()),Xs=ke(Ut()),Zs=ke(Kt()),eo=ke(Wt()),to=ke(Gt()),no=ke(zt()),ao=ke(Vt()),io=ke(Jt()),so=ke(Yt()),oo=ke(Qt()),ro=ke(Xt()),lo=ke(Zt()),co=ke(en()),uo=ke(tn()),mo=ke(nn()),po=ke(an()),fo=ke(sn()),vo=ke(on()),go=ke(rn()),ho=ke(ln()),yo=ke(dn()),bo=ke(cn()),wo=ke(un()),So=ke(mn()),ko=ke(pn()),Io=ke(fn()),_o=ke(vn()),To=ke(gn()),Eo=ke(hn()),$o=ke(yn()),xo=ke(bn()),Lo=ke(wn()),Ao=ke(Sn())});xn();})();
