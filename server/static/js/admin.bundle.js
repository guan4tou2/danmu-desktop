/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var nt=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var Se=(d,p)=>()=>{try{return p||d((p={exports:{}}).exports,p),p.exports}catch(o){throw p=0,o}};var $n=(d,p,o,w)=>{if(p&&typeof p=="object"||typeof p=="function")for(let M of _n(p))!En.call(d,M)&&M!==o&&nt(d,M,{get:()=>p[M],enumerable:!(w=In(p,M))||w.enumerable});return d};var ke=(d,p,o)=>(o=d!=null?kn(Tn(d)):{},$n(p||!d||!d.__esModule?nt(o,"default",{value:d,enumerable:!0}):o,d));var at=Se(()=>{(function(){"use strict";var d=4,p=2500,o=3e3,w=Object.create(null);function M(){return Date.now()}function T(_,x){return(x?"ok:":"err:")+_}function C(_,x){return"var("+_+", "+x+")"}function L(_){return _?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function j(_){for(var x=Array.prototype.slice.call(_.children);x.length>d;){var $=x.shift();$&&$.parentNode&&$.parentNode.removeChild($)}}function E(_,x){_.remaining=x,_.startedAt=M(),_.timer=setTimeout(function(){h(_)},x)}function I(_){_.timer&&(clearTimeout(_.timer),_.timer=null,_.remaining=Math.max(600,_.remaining-(M()-_.startedAt)))}function y(_){_.timer||!_.el.parentNode||E(_,_.remaining)}function h(_){clearTimeout(_.timer),_.timer=null,_.key&&w[_.key]===_&&delete w[_.key];var x=_.el;!x||!x.parentNode||(x.style.opacity="0",x.style.transform="translateX(8px)",setTimeout(function(){x.parentNode&&x.parentNode.removeChild(x)},180))}function q(_,x){var $=document.getElementById("toast-container");if($){x=x!==!1;var P=T(String(_),x),A=w[P];if(A&&A.el.parentNode&&M()-A.startedAt<p){A.count+=1,A.countEl&&(A.countEl.textContent="\xD7"+A.count,A.countEl.hidden=!1),I(A),y(A);return}var k=x?C("--color-ink-success","#639922"):C("--color-ink-error","#e24b4a"),m=C("--color-surface","#ffffff"),b=C("--color-text-primary","#1a1a1a"),u=C("--color-border-soft","rgba(0,0,0,.12)"),a=document.createElement("div");a.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+m,"color:"+b,"border:1px solid "+u,"border-left:3px solid "+k,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var i=document.createElement("span");i.style.cssText="display:inline-flex;color:"+k+";flex:0 0 auto",i.innerHTML=L(x);var n=document.createElement("span");n.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",n.textContent=_;var e=document.createElement("span");e.hidden=!0,e.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",a.appendChild(i),a.appendChild(n),a.appendChild(e),$.appendChild(a),j($),requestAnimationFrame(function(){a.style.opacity="1",a.style.transform="translateX(0)"});var c={key:P,el:a,countEl:e,count:1,timer:null,remaining:o,startedAt:M()};w[P]=c,E(c,o),a.addEventListener("mouseenter",function(){I(c)}),a.addEventListener("mouseleave",function(){y(c)}),a.addEventListener("focusin",function(){I(c)}),a.addEventListener("focusout",function(){y(c)})}}window.showToast=q})()});var it=Se(()=>{(function(){"use strict";var d="admin-details-open-state";function p(){try{return JSON.parse(localStorage.getItem(d))||{}}catch{return{}}}function o(a){try{localStorage.setItem(d,JSON.stringify(a))}catch{}}var w={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function M(a){return a==null?"":String(a).replace(/[&<>"']/g,function(i){return w[i]})}function T(){var a=document.querySelector("script[nonce]");return a&&a.nonce||""}function C(a,i){var n=T();return"<style"+(a?' id="'+M(a)+'"':"")+(n?' nonce="'+M(n)+'"':"")+">"+(i||"")+"</style>"}var L='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',j=[],E=null;function I(a){if(!a)return!1;for(var i=a,n=null;i&&i!==document.documentElement;n=i,i=i.parentElement)if(i.style&&i.style.display==="none"||i.tagName==="DETAILS"&&!i.open&&!(n&&n.tagName==="SUMMARY"))return!1;return!!(a.offsetParent||a.getClientRects().length)}function y(){var a=document.hidden;j.forEach(function(i){var n=typeof i.el=="function"?i.el():i.el,e=!a&&I(n);if(e&&!i.timer){if(i.immediate!==!1)try{i.tick()}catch{}i.timer=setInterval(i.tick,i.intervalMs)}else!e&&i.timer&&(clearInterval(i.timer),i.timer=0)})}function h(a){var i={el:a.el,intervalMs:a.intervalMs,tick:a.tick,immediate:a.immediate,timer:0};return j.push(i),E||(E=new MutationObserver(function(){y()}),E.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",y),document.addEventListener("visibilitychange",y),document.addEventListener("admin-panel-rendered",y)),y(),function(){i.timer&&clearInterval(i.timer);var e=j.indexOf(i);e!==-1&&j.splice(e,1)}}function q(a){let i=document.createElement("textarea");i.value=a,i.setAttribute("readonly",""),i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();let n=!1;try{n=!!document.execCommand("copy")}catch{n=!1}return document.body.removeChild(i),n}function _(a,i){let n=r=>window.ServerI18n?window.ServerI18n.t(r):r,e=r=>(window.showToast&&window.showToast(r?i||n("sohCopied"):n("sohCopyFailed"),r),r);if(!a)return Promise.resolve(e(!1));let c=navigator.clipboard;return c&&typeof c.writeText=="function"?c.writeText(a).then(()=>e(!0),()=>e(q(a))):Promise.resolve(e(q(a)))}let x=/^[=+\-@\t\r\n]/;function $(a){let i=a==null?"":String(a);return typeof a=="string"&&x.test(i)?"'"+i:i}function P(a){let i=$(a);return/[",\r\n]/.test(i)?'"'+i.replace(/"/g,'""')+'"':i}function A(a){let i=new Blob([JSON.stringify(a,null,2)],{type:"application/json;charset=utf-8"}),n=URL.createObjectURL(i),e=document.createElement("a");e.href=n,e.download="audit-"+new Date().toISOString().replace(/[:.]/g,"-")+".json",document.body.appendChild(e),e.click(),e.remove(),setTimeout(function(){URL.revokeObjectURL(n)},1e3)}function k(a,i){let n=window.ServerI18n?window.ServerI18n.t(a):a;return n&&n!==a?n:i}function m(a){let i=String(a&&a.source||"system"),n=String(a&&(a.action||a.kind)||"");return n?k("auditEvent_"+i+"_"+n,i+"."+n):b(i)}function b(a){let i=String(a||"system");return k("auditSrc_"+i,i)}function u(a){let i=window.ServerI18n?window.ServerI18n.t("uiListSep"):", ";return a.filter(function(n){return n!=null&&n!==""}).join(i)}window.AdminUtils={downloadAuditJson:A,joinList:u,auditEventLabel:m,auditSourceLabel:b,csvCell:P,csvSafeText:$,copyText:_,DETAILS_STATE_KEY:d,loadDetailsState:p,saveDetailsState:o,escapeHtml:M,cspNonce:T,styleTag:C,closeIcon:L,pollWhileVisible:h}})()});var st=Se(()=>{(function(d){"use strict";let p={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",section:"admin-backup-v2-page"},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function o(q){return Array.isArray(q.sections)?q.sections:q.section?[q.section]:[]}function w(q){return!!p[q]}function M(q){return p[q]||null}let T={moderation:{filters:"blacklist",fingerprints:"bans"}},C={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function L(q,_){if(!_)return null;let x=C[q]&&C[q][_];if(x)return{tab:null,section:x};let $=p[q];if(!$)return null;let P=$.tabs.find(A=>A.folds&&A.folds[_]);return P?{tab:P.slug,section:P.folds[_]}:null}function j(q,_){let x=p[q];if(!x)return null;let $=m=>x.tabs.some(b=>b.slug===m),P=L(q,_);if(P)return P.tab;let A=T[q]?.[_];if(A&&$(A))return A;if(_&&$(_))return _;let k=d.AdminRouter?.tabMemory?.get?.(q);return k&&$(k)?k:x.defaultTab}function E(q,_,x){let $=p[q];if(!$)return null;let P=document.createElement("div");return P.className="admin-tabs-strip",P.dataset.nav=q,P.setAttribute("role","tablist"),P.setAttribute("aria-label",ServerI18n.t("ariaTabsOf",{name:ServerI18n.t("adminRouteTitle_"+q)})),$.tabs.forEach(A=>{let k=document.createElement("button");k.type="button",k.className="admin-tabs-btn"+(A.slug===_?" is-active":""),k.dataset.nav=q,k.dataset.tab=A.slug,k.tabIndex=A.slug===_?0:-1,k.setAttribute("role","tab"),k.setAttribute("aria-selected",A.slug===_?"true":"false");let m=document.createElement("span");m.className="admin-tabs-btn-label",m.textContent=A.labelKey?ServerI18n.t(A.labelKey):A.label,k.appendChild(m);let b=document.createElement("span");b.className="admin-tabs-btn-count",b.dataset.tabCount=A.slug,b.textContent=I[q]&&I[q][A.slug]?I[q][A.slug]:"",k.appendChild(b),k.addEventListener("click",()=>{typeof x?.onSelect=="function"&&x.onSelect(A.slug)}),P.appendChild(k)}),P.addEventListener("keydown",A=>{let k=Array.from(P.querySelectorAll('[role="tab"]')),m=k.indexOf(A.target);if(m<0)return;let b={ArrowLeft:(m+k.length-1)%k.length,ArrowRight:(m+1)%k.length,Home:0,End:k.length-1}[A.key];Number.isInteger(b)&&(A.preventDefault(),k[b].click())}),P}let I={};function y(q,_,x){if(!p[q])return;I[q]=I[q]||{},I[q][_]=x==null?"":String(x);let $=document.querySelector('.admin-tabs-strip[data-nav="'+q+'"] [data-tab-count="'+_+'"]');$&&($.textContent=I[q][_])}function h(q,_,x){let $=p[q];!$||!x||$.tabs.forEach(P=>{let A=P.slug===_,k=new Map;o(P).forEach(m=>{let b=x.querySelector("#"+m);if(!b)return;b.style.display=A?"":"none";let u=k.get(b.parentElement);A&&P.folds&&u&&u.nextElementSibling!==b&&u.after(b),k.set(b.parentElement,b)})})}d.AdminTabs={hasTabsFor:w,getConfig:M,foldFor:L,resolveActiveTab:j,renderTabStrip:E,applyTabSectionVisibility:h,setTabCount:y}})(window)});var ot=Se(()=>{(function(){"use strict";let d={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},history:{title:"\u7D00\u9304",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=d;let p={_key:T=>"admin:tab:"+T,get(T){try{return sessionStorage.getItem(this._key(T))||null}catch{return null}},set(T,C){try{C?sessionStorage.setItem(this._key(T),C):sessionStorage.removeItem(this._key(T))}catch{}}};function o(T){let C=(T||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);return C?{nav:C[1],tab:C[2]||null}:null}function w(T,C){return C?"#/"+T+"/"+C:"#/"+T}function M(T,C){let L=d[T]?T:"live";L!==T&&(C=null);let j=window.AdminTabs,E=j?.hasTabsFor?.(L)?j.resolveActiveTab(L,C):null,I=j?.foldFor?j.foldFor(L,C):null;return{route:L,tab:E,fold:I?C:null,foldSection:I?I.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{tabMemory:p,parseHash:o,buildHash:w,resolveRoute:M,resolve(T){let C=o(T);return C?M(C.nav,C.tab):null}})})()});var rt=Se(()=>{(function(){"use strict";let d=window.ADMIN_ROUTES,p=window.AdminRouter.parseHash,o=window.AdminRouter.buildHash,w=window.AdminRouter.resolveRoute,M=null,T=null,C={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function L(){Object.values(C).forEach(E=>{let I=document.getElementById(E.containerId);I&&E.orderedIds.forEach(y=>{let h=document.getElementById(y);h&&h.parentElement!==I&&I.appendChild(h)})})}function j(){let E=document.querySelector(".admin-dash-grid");if(!E)return;let I="live",y=null;function h(r){return C.moderation.orderedIds.indexOf(r)!==-1?"moderation-grid":C.assets.orderedIds.indexOf(r)!==-1?"assets-grid":"settings-grid"}function q(){let r=E.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),f=E.querySelector("[data-route-note]"),t=E.querySelector("[data-route-action]"),s=t?Array.prototype.slice.call(t.children):[],l=G=>G.querySelector(".admin-ui-page-actions")||s.find(R=>R._adminHomeHead===G)||null,g=(G,R)=>{t&&(s.forEach(v=>{v!==G&&(v._adminHomeHead?v._adminHomeHead.appendChild(v):v.remove())}),G&&G.parentNode!==t&&(G._adminHomeHead=R,t.appendChild(G)))};if(!r){g(null,null);return}let F=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(I)),B=Array.prototype.slice.call(E.querySelectorAll(".admin-ui-page-head"));B.forEach(G=>G.classList.remove("is-merged-into-topbar"));let N=(d[I]?.title||"").trim().replace(/\s+/g," "),K=null,J=null,se=null;if(B.forEach(G=>{let R=G.querySelector(".admin-ui-page-title"),v=R&&R.textContent.trim().replace(/\s+/g," ");if(v&&(F||v===r||v===N)){if(G.offsetParent!==null){K===null&&(K=G.querySelector(".admin-ui-page-note")?.innerHTML||"");let U=l(G);U&&!J&&(J=U,se=G)}G.classList.add("is-merged-into-topbar")}}),g(J,se),f){let G=K||"";f.innerHTML!==G&&(f.innerHTML=G),f.toggleAttribute("hidden",!K)}}function _(){let r=d[I],f=new Set((r.sections||[]).map(h)),t=s=>Array.from(s.children).some(l=>getComputedStyle(l).display!=="none");E.querySelectorAll(".admin-route-sections").forEach(s=>{if(!f.has(s.id)){s.style.display="none";return}s.style.display="",s.style.display=t(s)?"":"none"})}let x=()=>{let r=d[I],f=new Set(r.sections);E.querySelectorAll('[id^="sec-"]').forEach(t=>{t.id&&(t.style.display=f.has(t.id)?"":"none")}),y&&window.AdminTabs?.hasTabsFor?.(I)&&window.AdminTabs.applyTabSectionVisibility(I,y,E),_(),q()},$=null,P=null;function A(){let r=P&&document.getElementById(P);!r||!r.getClientRects().length||(P=null,r.tagName==="DETAILS"&&(r.open=!0),r.scrollIntoView({block:"start"}))}function k(r){let f=window.location.hash||"",t=f.indexOf("?");if(t===-1)return"";let s=p(f);if(!s)return"";let l=w(s.nav,s.tab);return l.route===r.route&&(l.tab||null)===(r.tab||null)&&(l.fold||null)===(r.fold||null)?f.slice(t):""}let m=(r,f)=>{let t=w(r,f);I=t.route,E.dataset.activeRoute=I;let s=t.tab,l=(t.fold?o(I,t.fold):o(I,s))+k(t);if(window.location.hash!==l){try{history.replaceState(null,"",l)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let g=d[I];Array.from(E.querySelectorAll(".admin-dash-nav-row[data-route]")).forEach(G=>{let R=G.dataset.route===I;G.classList.toggle("is-active",R),G.setAttribute("aria-selected",R?"true":"false")});let B=E.querySelector("[data-route-title]");var N=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(G){return G},K="adminRouteTitle_"+I,J=N(K);B&&(B.textContent=J!==K?J:g.title);let se=I==="live";E.querySelectorAll('[data-route-view="dashboard"]').forEach(G=>{G.style.display=se?"":"none"}),y=s,s&&window.AdminRouter?.tabMemory?.set?.(I,s),E.dataset.activeLeaf=s||I,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:I,leaf:s}})),x(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:I,leaf:s}})),_(),q(),b(I,s),t.fold!==$&&($=t.fold,P=t.foldSection),A();try{history.replaceState(null,"",l)}catch{}};function b(r,f){let t=E.querySelector("[data-admin-tabs-host]");if(!t){let l=E.querySelector(".admin-dash-topbar");if(!l)return;t=document.createElement("div"),t.dataset.adminTabsHost="",l.insertAdjacentElement("afterend",t)}let s=t.contains(document.activeElement);if(t.innerHTML="",window.AdminTabs?.hasTabsFor?.(r)&&f){t.hidden=!1;let l=window.AdminTabs.renderTabStrip(r,f,{onSelect:g=>m(r,g)});if(l){t.appendChild(l);let g=l.querySelector('[aria-selected="true"]');if(g){s&&g.focus({preventScroll:!0});let F=g.getBoundingClientRect(),B=l.getBoundingClientRect();(F.right>B.right||F.left<B.left)&&(l.scrollLeft+=F.left-B.left-(B.width-F.width)/2)}}t.classList.remove("admin-tabs-host--accordion");return}t.classList.remove("admin-tabs-host--accordion"),t.hidden=!0}T&&window.removeEventListener("hashchange",T),T=()=>{if(!E.isConnected)return;let r=p(window.location.hash);r&&m(r.nav,r.tab)},window.addEventListener("hashchange",T),E.querySelectorAll("[data-route]").forEach(r=>{r.addEventListener("click",f=>{f.preventDefault(),m(r.dataset.route)})});let u=p(window.location.hash);m(u?.nav||"live",u?.tab||null),window._adminNavigateTo=()=>m(I,$||y);let a=!1,i=0,n=0;function e(){if(a)return;a=!0;let r=()=>{a&&(a=!1,i&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(i),clearTimeout(n),i=0,n=0,E.isConnected&&(x(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:I,leaf:y}})),A()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(i=requestAnimationFrame(r),n=setTimeout(r,100)):n=setTimeout(r,0)}let c=E.querySelector(".admin-dash-main");c&&typeof MutationObserver=="function"&&(M?.disconnect(),M=new MutationObserver(r=>{let f=r.some(({target:t})=>t.matches(".admin-route-sections"));f&&L(),(f||r.some(({target:t})=>t.closest(".admin-ui-page-head")||t.parentElement?.matches(".admin-route-sections")))&&e()}),M.observe(c,{childList:!0,subtree:!0}),e())}window.addEventListener("beforeunload",()=>{M&&(M.disconnect(),M=null)}),Object.assign(window.AdminRouter,{init:j,syncSectionLayout:L})})()});var lt=Se(()=>{(function(d,p){"use strict";let o="data-quick-action-host",w="admin-quick-action-bar";function M(E){if(E?.host instanceof HTMLElement)return E.host;let I=p.querySelector(".admin-dash-main");if(!I)return p.body;let y=I.querySelector(`[${o}]`);if(!y){y=p.createElement("div"),y.setAttribute(o,"");let h=I.querySelector(".admin-dash-topbar"),_=I.querySelector("[data-admin-tabs-host]")||h;_&&_.parentNode?_.insertAdjacentElement("afterend",y):I.prepend(y)}return y}function T(E,I){typeof d.showToast=="function"&&d.showToast(E,I!==!1)}function C({label:E,undoLabel:I,onUndo:y,windowMs:h}){let q=M(),_=q.querySelector("."+w);_&&_.remove();let x=p.createElement("div");x.className=w,x.setAttribute("role","status"),x.setAttribute("aria-live","polite");let $=p.createElement("span");$.className=w+"-text",$.textContent="\u2713 "+E,x.appendChild($);let P=p.createElement("button");P.type="button",P.className=w+"-undo",P.textContent="\u21B6 "+(I||ServerI18n.t("qaUndoLabel")),x.appendChild(P);let A=()=>{x.classList.add("is-leaving"),setTimeout(()=>x.remove(),200)},k=setTimeout(A,h||5e3);return P.addEventListener("click",async()=>{clearTimeout(k),P.disabled=!0,P.textContent=ServerI18n.t("qaUndoing");try{await y(),T(ServerI18n.t("qaUndone"),!0)}catch(m){T(ServerI18n.t("qaUndoFailed",{msg:m?.message||String(m)}),!1)}finally{A()}}),q.appendChild(x),requestAnimationFrame(()=>x.classList.add("is-entering")),x}function L(E){if(!E||typeof E!="object")return;let I=E.label||ServerI18n.t("qaDone");E.toast!==!1&&T(I,!0),E.undo&&typeof E.undo.run=="function"&&C({label:I,undoLabel:E.undo.label,onUndo:E.undo.run,windowMs:E.undo.window})}function j(){p.querySelectorAll("."+w).forEach(E=>E.remove())}d.AdminQuickAction={fire:L,dismissAll:j}})(window,document)});var dt=Se(()=>{(function(){"use strict";let d="admin-hud-modal-root",p=null,o=null,w='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function M(){let j=document.getElementById(d);return j?Array.prototype.slice.call(j.querySelectorAll(w)).filter(E=>E.offsetParent!==null||E===document.activeElement):[]}function T(j){let E=document.getElementById(d);if(E&&E.remove(),p&&(p(j),p=null),document.removeEventListener("keydown",C),o&&typeof o.focus=="function")try{o.focus()}catch{}o=null}function C(j){if(j.key==="Escape"){j.preventDefault(),T(!1);return}if(j.key==="Tab"){let E=M();if(!E.length){j.preventDefault();return}let I=E[0],y=E[E.length-1],h=document.activeElement;j.shiftKey?(h===I||!E.includes(h))&&(j.preventDefault(),y.focus()):(h===y||!E.includes(h))&&(j.preventDefault(),I.focus())}}function L(j){return new Promise(E=>{p&&T(!1),p=E,o=document.activeElement;let{icon:I="\u26A0",title:y=ServerI18n.t("hudConfirmTitle"),subtitle:h="",severity:q="warn",body:_="",titleText:x,bodyText:$,confirmLabel:P=ServerI18n.t("hudConfirmLabel"),cancelLabel:A=ServerI18n.t("cancel"),width:k=480,defaultFocus:m}=j||{},b=document.createElement("div");b.id=d,b.className=`admin-hud-modal admin-hud-modal--${q}`,b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-labelledby","admin-hud-modal-title");let u=h?`<div class="admin-hud-modal__subtitle">${h}</div>`:"",a=typeof _=="string"?_:"",i=typeof _!="string"&&_&&_.nodeType;if(b.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${k}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${I}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${y}</div>
              ${u}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${a}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${A}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${P}</button>
          </div>
        </div>`,x!=null){let e=b.querySelector(".admin-hud-modal__title");e&&(e.textContent=String(x))}if($!=null){let e=b.querySelector("[data-modal-body]");e&&(e.textContent=String($))}if(i){let e=b.querySelector("[data-modal-body]");e.innerHTML="",e.appendChild(_)}b.addEventListener("click",function(e){let c=e.target.closest("[data-modal-action]");c&&(e.stopPropagation(),T(c.dataset.modalAction==="confirm"))}),document.body.appendChild(b),document.addEventListener("keydown",C);let n=m==="cancel"||m==="confirm"?m:q==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{b.querySelector(`.admin-hud-modal__btn--${n}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:L}})()});var ct=Se(()=>{(function(){"use strict";var d=8,p=30;function o($,P){return window.ServerI18n?window.ServerI18n.t($,P):$}function w($,P){return $?$.length>P?$.slice(0,P)+"\u2026":$:""}function M($){return o($==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function T($,P){return $==="keyword"?w(P,p):P.slice(0,d)}async function C($,P,A){if(!P)return{ok:!1,error:"empty-value"};try{var k={type:$==="keyword"?"keyword":"fingerprint",value:P};A&&(k.reason=A);var m=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});return m.ok?{ok:!0}:{ok:!1,error:"HTTP "+m.status}}catch(b){return{ok:!1,error:b&&b.message||"network"}}}async function L($,P,A){if(!$)return{ok:!1,error:"empty-fingerprint"};var k=parseInt(P||0,10)||0;try{var m=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:$,duration_s:k,reason:A||"",kind:"ban"})});return m.ok?{ok:!0}:{ok:!1,error:"HTTP "+m.status}}catch(b){return{ok:!1,error:b&&b.message||"network"}}}async function j($){if(!$)return{ok:!1,error:"empty-message-id"};try{var P=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:$})});return P.ok?{ok:!0}:{ok:!1,error:"HTTP "+P.status}}catch(A){return{ok:!1,error:A&&A.message||"network"}}}function E($,P){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:o("lfBlockTitle"),subtitle:o("cfmSubBlockFuture"),severity:"danger",bodyText:o("blockConfirm").replace("{label}",M($)).replace("{display}",T($,P)),confirmLabel:o("lfBlockTitle")}):(window.showToast&&window.showToast(o("blockFailed"),!1),Promise.resolve(!1))}function I($,P,A){window.showToast&&window.showToast($?o(P,A||{}):o("blockFailed"),!!$)}async function y($,P){if(!$||(P=P||{},!P.skipConfirm&&!await E("keyword",$)))return!1;var A=await C("keyword",$);return I(A.ok,"blockFallback",{label:M("keyword"),display:T("keyword",$)}),A.ok}async function h($,P){if(!$||(P=P||{},!P.skipConfirm&&!await E("fingerprint",$)))return!1;var A=await C("fingerprint",$,P.reason);return I(A.ok,"blockFallback",{label:M("fingerprint"),display:T("fingerprint",$)}),A.ok}function q($){var P=window.AdminUtils&&window.AdminUtils.escapeHtml;return P?P($):String($??"").replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}async function _($){$=$||{};var P=$.fp;if(!P||P==="\u2014")return null;if(!window.HudConfirm)return window.showToast&&window.showToast(o("blockFailed"),!1),null;for(var A=$.nick||o("msgDrawerAnonymous"),k=0,m=0;m<P.length;m++)k=k*31+P.charCodeAt(m)&65535;k=k%360;var b=document.createElement("div");b.innerHTML='<div class="admin-bancfm-target"><span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 '+k+')">'+q(A.slice(0,2).toUpperCase())+'</span><div class="admin-bancfm-meta"><div class="nick">@'+q(A)+'</div><div class="fp">fp:'+q(P.slice(0,12))+"</div>"+($.meta?'<div class="ip">'+q($.meta)+"</div>":"")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+q(o("msgDrawerBanDurationLabel"))+'</div><div class="admin-bancfm-duration" role="radiogroup" aria-label="'+q(o("msgDrawerBanDurationLabel"))+'">'+[["3600","msgDrawerDurationHour1"],["86400","msgDrawerDurationHour24"],["604800","msgDrawerDurationDay7"],["0","msgDrawerPermanent"]].filter(function(n){return!$.permanentOnly||n[0]==="0"}).map(function(n){var e=n[0]==="0";return'<span class="admin-bancfm-dchip'+(e?" is-active":"")+'" role="radio" aria-checked="'+e+'" tabindex="0" data-ban-duration="'+n[0]+'">'+q(o(n[1]))+"</span>"}).join("")+'</div></div><div class="admin-bancfm-section"><div class="admin-bancfm-sec-label">'+q(o("msgDrawerReasonLabel"))+'</div><input type="text" class="admin-bancfm-reason" data-ban-reason placeholder="'+q(o("msgDrawerReasonPlaceholder"))+'" maxlength="200" /></div><div class="admin-bancfm-warn">'+q(o("msgDrawerBanWarn"))+"</div>";function u(n){b.querySelectorAll(".admin-bancfm-dchip").forEach(function(e){e.classList.remove("is-active"),e.setAttribute("aria-checked","false")}),n.classList.add("is-active"),n.setAttribute("aria-checked","true")}b.addEventListener("click",function(n){var e=n.target.closest("[data-ban-duration]");e&&u(e)}),b.addEventListener("keydown",function(n){if(!(n.key!=="Enter"&&n.key!==" ")){var e=n.target.closest("[data-ban-duration]");e&&(n.preventDefault(),u(e))}});var a=await window.HudConfirm.open({icon:"\u2298",title:o("msgDrawerBanConfirmTitle"),subtitle:o("cfmSubBanConfirm"),severity:"danger",body:b,confirmLabel:o("msgDrawerConfirmBan"),cancelLabel:o("cancel"),width:480});if(!a)return null;var i=b.querySelector(".admin-bancfm-dchip.is-active");return{seconds:i&&parseInt(i.dataset.banDuration||"0",10)||0,label:i?i.textContent.trim():o("msgDrawerPermanent"),reason:((b.querySelector("[data-ban-reason]")||{}).value||"").trim()}}function x($,P){return P.seconds>0?L($,P.seconds,P.reason):C("fingerprint",$,P.reason)}window.AdminModeration={chooseFingerprintBan:_,applyFingerprintBan:x,callBlock:C,banFingerprint:L,recall:j,blockKeyword:y,blockFingerprint:h}})()});var ut=Se(()=>{(function(){"use strict";function p(L){let j=document.createElement("div");return j.className="admin-skel-slow",j.hidden=!0,j.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",L.appendChild(j),setTimeout(function(){j.isConnected&&(j.hidden=!1)},3e3),L}function o(L,j){let E=document.createElement("div");if(E.className="admin-skel "+(L||""),j)for(let I in j)E.style[I]=j[I];return E}function w({rows:L=8}={}){let j=document.createElement("div");j.className="admin-skel-card admin-skel-list";let E=document.createElement("div");E.className="admin-skel-list__head",[60,80,140,200,80].forEach(I=>{E.appendChild(o("admin-skel-bar",{width:I+"px",height:"10px"}))}),j.appendChild(E);for(let I=0;I<L;I++){let y=document.createElement("div");y.className="admin-skel-list__row",y.appendChild(o("admin-skel-circle",{width:"24px",height:"24px"}));let h=document.createElement("div");h.className="admin-skel-list__col",h.appendChild(o("admin-skel-bar",{width:50+I*13%40+"%",height:"10px"})),h.appendChild(o("admin-skel-bar",{width:30+I*7%30+"%",height:"8px"})),y.appendChild(h),y.appendChild(o("admin-skel-bar",{width:"60px",height:"10px"})),j.appendChild(y)}return p(j)}function M({cols:L=4}={}){let j=document.createElement("div");j.className="admin-skel-stats",j.style.gridTemplateColumns=`repeat(${L}, 1fr)`;for(let E=0;E<L;E++){let I=document.createElement("div");I.className="admin-skel-card admin-skel-tile",I.appendChild(o("admin-skel-bar",{width:"60px",height:"8px"})),I.appendChild(o("admin-skel-bar",{width:"80px",height:"28px"})),I.appendChild(o("admin-skel-bar",{width:"100%",height:"18px"})),I.appendChild(o("admin-skel-bar",{width:"90px",height:"8px"})),j.appendChild(I)}return p(j)}function T(){let L=document.createElement("div");L.className="admin-skel-card admin-skel-chart";let j=document.createElement("div");j.className="admin-skel-chart__head",j.appendChild(o("admin-skel-bar",{width:"120px",height:"10px"}));let E=document.createElement("span");E.style.flex="1",j.appendChild(E),j.appendChild(o("admin-skel-bar",{width:"80px",height:"10px"})),L.appendChild(j);let I=document.createElement("div");I.className="admin-skel-chart__body";let y=document.createElement("div");y.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>y.appendChild(o("admin-skel-bar",{width:"24px",height:"6px"}))),I.appendChild(y);let h=document.createElement("div");return h.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(_=>h.appendChild(o("admin-skel-bar admin-skel-chart__bar",{height:_+"%"}))),I.appendChild(h),L.appendChild(I),p(L)}function C(L,j){let E={listRows:w,statsTiles:M,chart:T}[L];return E?E(j||{}).outerHTML:""}window.AdminSkeletons={listRows:w,statsTiles:M,chart:T,html:C}})()});var mt=Se(()=>{(function(){"use strict";let d={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},p={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:d.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:d.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:d.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:d.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:d.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:d.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:d.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:d.cyan}};function o(M){let{icon:T="\xB7",title:C="",desc:L="",accent:j=d.cyan,ctaAccent:E,actionLabel:I,action:y,extra:h}=M||{},q=document.createElement("div");q.className="admin-empty",q.dataset.empty="1",q.style.setProperty("--admin-empty-accent",j),E&&q.style.setProperty("--admin-empty-cta",E);let _=document.createElement("div");if(_.className="admin-empty__icon",_.textContent=T,q.appendChild(_),C){let x=document.createElement("div");x.className="admin-empty__title",x.textContent=C,q.appendChild(x)}if(L){let x=document.createElement("div");x.className="admin-empty__desc",x.textContent=L,q.appendChild(x)}if(I){let x=document.createElement("button");x.type="button",x.className="admin-empty__btn",x.textContent=I,typeof y=="function"&&x.addEventListener("click",y),q.appendChild(x)}if(h){let x=document.createElement("div");x.className="admin-empty__extra",typeof h=="string"?x.innerHTML=h:x.appendChild(h),q.appendChild(x)}return q}function w(M){let T=p[M];if(!T)return o({title:ServerI18n.t("emptyNoData"),desc:""});let C=Object.assign({},T,{title:T.titleKey?ServerI18n.t(T.titleKey):T.title,desc:T.descKey?ServerI18n.t(T.descKey):T.desc,actionLabel:T.actionLabelKey?ServerI18n.t(T.actionLabelKey):T.actionLabel});return o(C)}window.AdminEmpty={render:w,renderCustom:o,PRESETS:p}})()});var pt=Se(()=>{(function(){"use strict";var d=8;function p(C){return C?String(C).slice(0,d):""}function o(C){if(!C||typeof C!="object")return{nickname:"",fp:"",ip:""};var L=C.fingerprint||C.fp||C.hash||"",j=C.clientIp||C.client_ip||C.ip||"",E=C.nickname||C.nick||"";return{nickname:String(E||""),fp:String(L||""),ip:String(j||"")}}function w(C){if(!C||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var L=new TextEncoder().encode(String(C));return window.crypto.subtle.digest("SHA-256",L).then(function(j){var E=Array.from(new Uint8Array(j));return E.map(function(I){return I.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function M(C){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var L=document.getElementById("sec-fingerprints");if(L&&!L.open&&(L.open=!0),L)try{L.scrollIntoView({behavior:"smooth",block:"start"})}catch{}w(C).then(function(j){if(j)var E=0,I=setInterval(function(){E+=1;var y=document.querySelector('[data-fp-hash="'+j+'"]');if(y){clearInterval(I),y.classList.add("admin-identity-flash"),setTimeout(function(){y.classList.remove("admin-identity-flash")},2e3);try{y.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else E>12&&clearInterval(I)},250)})}function T(C){C=C||{};var L=C.nickname||"",j=C.fp||"",E=C.ip||"",I=!!C.compact,y=typeof C.onNicknameClick=="function"?C.onNicknameClick:null,h=typeof C.onFpClick=="function"?C.onFpClick:M,q=document.createElement("span");q.className="admin-identity-row";var _;if(y?(_=document.createElement("button"),_.type="button",_.className="admin-identity-nick is-clickable",_.addEventListener("click",function(m){m.stopPropagation(),y(L)})):(_=document.createElement("span"),_.className="admin-identity-nick"),L)_.textContent="@"+L;else{var x="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var $=ServerI18n.t("anonymousPlaceholder");$&&$!=="anonymousPlaceholder"&&(x=$)}}catch{}_.textContent="@"+x,_.classList.add("is-guest")}if(L&&(_.title=L),q.appendChild(_),j){var P;if(h?(P=document.createElement("button"),P.type="button",P.className="admin-identity-fp is-clickable",P.addEventListener("click",function(m){m.stopPropagation(),h(j)})):(P=document.createElement("span"),P.className="admin-identity-fp"),j==="new"){var A=document.createElement("span");A.className="admin-identity-dot",P.appendChild(A),P.appendChild(document.createTextNode("fp:new"))}else P.textContent="fp:"+p(j);P.title=j,q.appendChild(P)}if(E&&!I){var k=document.createElement("span");k.className="admin-identity-ip",k.textContent=E,k.title=E,q.appendChild(k)}return q}window.AdminIdentity={render:T,parse:o,focusFingerprint:M,hashFp:w,FP_DISPLAY_LEN:d}})()});var ft=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;function p(l,g){return window.csrfFetch(l,g)}function o(l,g){return window.showToast(l,g)}let w="default",M=[],T={},C=null,L=!1,j="sec-themes";function E(){let l=g=>d(ServerI18n.t(g));return`
      <div id="${j}" class="admin-style-themes lg:col-span-2">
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
              <span class="theme-pack-sample-nick">${d(x)}</span>${d(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function I(){if(document.getElementById(j))return!1;let l=document.getElementById("settings-grid");return l?(l.insertAdjacentHTML("beforeend",E()),!0):!1}function y(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:w}}))}function h(){let l=document.getElementById("themesList");l&&window.AdminSkeletons&&(l.innerHTML="",l.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function q(l){l&&L||h();try{let g=await p("/admin/themes");if(!g.ok)return!1;let F=await g.json();return w=F.active||"default",M=F.themes||[],T=F.overrides||{},C=F.style_defaults||null,L=!0,b(M,w),i(),y(),!0}catch(g){return console.warn("[Themes] Failed to fetch themes:",g),!1}}async function _(l){let g;try{g=await p("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:l})})}catch{return{ok:!1,error:""}}return g.ok?(w=l,await q(!0)||(C=null,b(M,l),i(),y()),{ok:!0,error:""}):{ok:!1,error:(await g.json().catch(()=>({}))).error||""}}var x="guest";function $(l,g){var F=String(l||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(F)?F:g}function P(l){var g=String(l||"").trim(),F=g.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return F&&(g="#"+F[1]+F[1]+F[2]+F[2]+F[3]+F[3]),/^[0-9a-fA-F]{6}$/.test(g)&&(g="#"+g),/^#[0-9a-fA-F]{6}$/.test(g)?g.toLowerCase():null}function A(l){var g=T[l.name]||{},F=C&&C.Color&&C.Color.global;return P(g.color)||P(F)||"#ffffff"}function k(l){var g=l.styles||{},F=A(l),B=["color:"+F];if(g.textStroke){var N=Math.max(0,Math.min(6,Number(g.strokeWidth)||0));B.push("-webkit-text-stroke:"+N+"px "+$(g.strokeColor,"#000000")),B.push("paint-order:stroke fill")}if(g.textShadow){var K=Math.max(0,Math.min(40,Number(g.shadowBlur)||0));B.push("text-shadow:0 0 "+K+"px "+F)}var J=(T[l.name]||{}).font_family||C&&C.FontFamily&&C.FontFamily.global;return J&&/^[\w\s-]{1,40}$/.test(J)&&B.push("font-family:'"+J+"', var(--font-sans)"),l.font&&Number(l.font.weight)&&B.push("font-weight:"+Math.max(100,Math.min(900,Number(l.font.weight)))),B.join(";")}function m(l){var g=l.bg&&l.bg.gradient;return g&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(g).trim())?"background:"+String(g).trim():""}function b(l,g){let F=document.getElementById("themesList");if(F){if(F.innerHTML="",l.length===0){F.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}l.forEach(B=>{let N=B.name===g,K=d(ServerI18n.t("theme_"+B.name)!=="theme_"+B.name?ServerI18n.t("theme_"+B.name):B.label||B.name),J=document.createElement("div");J.className=`theme-pack-card${N?" is-active":""}`,J.innerHTML=`
        <div class="theme-pack-name">${K}</div>
        <div class="theme-pack-sample" style="${d(m(B))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${d(k(B))}">
            <span class="theme-pack-sample-nick">${d(x)}</span>
            ${d(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${B.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${d(B.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${N?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${d(B.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,F.appendChild(J)}),F.querySelectorAll(".theme-delete-btn").forEach(B=>{B.addEventListener("click",async()=>{let N=B.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let J=await p("/admin/themes/"+encodeURIComponent(N),{method:"DELETE"});if(!J.ok)throw new Error("HTTP "+J.status);o(ServerI18n.t("themeDeleted"),!0),q()}catch{o(ServerI18n.t("themesDeleteFailed"),!1)}})}),F.querySelectorAll(".theme-activate-btn").forEach(B=>{B.addEventListener("click",async()=>{let N=await _(B.dataset.theme);N.ok?o(ServerI18n.t("themeActivated"),!0):o(N.error||ServerI18n.t("setThemeFailed"),!1)})})}}function u(){return M.find(l=>l.name===w)||null}function a(l,g){let F=T[w]||{};if(F[l])return F[l];let B=g&&g.styles||{};return l==="stroke"?B.textStroke?Number(B.strokeWidth)>=3?"thick":"thin":"none":B.textShadow?Number(B.shadowBlur)>=10?"strong":"soft":"none"}function i(){let l=document.getElementById("themeDetail"),g=document.getElementById("themeDetailLabel");if(!l||!g)return;let F=u();if(!F)return;let B=ServerI18n.t("theme_"+F.name)!=="theme_"+F.name?ServerI18n.t("theme_"+F.name):F.label||F.name;g.textContent=ServerI18n.t("themeDetailGroup",{name:B});let N=T[w]||{},K=l.querySelector('[data-theme-ov="color"]');K&&(K.value=P(N.color)||A(F));let J=l.querySelector('[data-theme-ov-clear="color"]');J&&(J.hidden=!N.color),e(),c(F)}var n=[];function e(){let l=document.getElementById("themeOvFont");if(!l)return;let F=(T[w]||{}).font_family||"";l.innerHTML=`<option value="">${d(ServerI18n.t("themeDetailFontInherit"))}</option>`+n.map(B=>{let N=String(B.name||B);return`<option value="${d(N)}"${N===F?" selected":""}>${d(N)}</option>`}).join("")}function c(l){let g=document.querySelector("[data-theme-preview-line]");g&&g.setAttribute("style",k(l))}async function r(l){try{let g=await p("/admin/themes/"+encodeURIComponent(w)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)});if(!g.ok)throw new Error("HTTP "+g.status);o(ServerI18n.t("themeDetailSaved"),!0),await q(!0)}catch{o(ServerI18n.t("themeDetailSaveFailed"),!1)}}function f(){let l=document.getElementById("themeDetail");l&&(l.addEventListener("change",g=>{let F=g.target.closest("[data-theme-ov]");F&&r({[F.getAttribute("data-theme-ov")]:F.value})}),l.addEventListener("click",g=>{let F=g.target.closest("[data-theme-ov-clear]");F&&r({[F.getAttribute("data-theme-ov-clear")]:""})}))}function t(){let l=document.getElementById("themeNewBtn");l&&l.addEventListener("click",async()=>{let g=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!g||!g.trim()))try{let F=await p("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:g.trim(),base:w})});if(!F.ok)throw new Error("HTTP "+F.status);o(ServerI18n.t("themeCreated"),!0),q()}catch{o(ServerI18n.t("themesNewFailed"),!1)}})}function s(){let l=I();if(q(),!l)return;f(),t();let g=document.getElementById("themeReloadBtn");g&&g.addEventListener("click",async()=>{try{(await p("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(o(ServerI18n.t("themesReloaded")),q()):o(ServerI18n.t("themesReloadFailed"),!1)}catch{o(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:s,setFontOptions(l){n=l,e()},segOf(l){let g=u();return L&&g?a(l,g):null},activeStyles(){let l=u();return l&&l.styles||{}},styleDefaults(){return C},activate:_,refresh(){return q(!0)},setSeg(l,g){return l!=="stroke"&&l!=="shadow"?Promise.resolve():r({[l]:g})}}})()});var vt=Se(()=>{(function(){"use strict";function d(v,S){return window.csrfFetch(v,S)}function p(v,S){return window.showToast(v,S)}var o=window.ServerI18n;function w(v,S){return window.AdminUtils.styleTag(v,S)}let M=null;function T(){let v=document.getElementById("effectEditModal");return v?Array.from(v.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(S=>!S.hasAttribute("disabled")&&S.getAttribute("aria-hidden")!=="true"):[]}function C(v){let S=document.getElementById("effectEditModal");if(!S||S.classList.contains("hidden"))return;if(v.key==="Escape"){v.preventDefault(),L();return}if(v.key!=="Tab")return;let U=T();if(U.length===0){v.preventDefault();return}let O=U[0],W=U[U.length-1],Z=document.activeElement;v.shiftKey&&Z===O?(v.preventDefault(),W.focus()):!v.shiftKey&&Z===W&&(v.preventDefault(),O.focus())}function L(){let v=document.getElementById("effectEditModal");v&&(v.classList.add("hidden"),v.classList.remove("flex"),v.removeEventListener("keydown",C),M&&(M.focus(),M=null))}let j={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(v){return!!j[v]}};let E=new Map,I=new Map;function y(v){if(!v||!v.styleId||!v.keyframes)return;let S="dme-user-"+v.styleId;if(document.getElementById(S))return;let U=document.createElement("style");U.id=S,U.textContent=v.keyframes,document.head.appendChild(U)}async function h(v){if(E.has(v))return E.get(v);if(I.has(v))return I.get(v);let S=(async()=>{try{let U=await d(`/admin/effects/${encodeURIComponent(v)}/content`);if(!U.ok)throw new Error("content fetch failed");let O=await U.json(),W=O&&O.content||"";if(!W)throw new Error("empty content");let Z=await d("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:{}})});if(!Z.ok)throw new Error("preview failed");let ne=await Z.json();if(!ne||!ne.animation)throw new Error("no animation");return y(ne),E.set(v,ne),ne}catch{return E.set(v,"failed"),null}finally{I.delete(v)}})();return I.set(v,S),S}function q(v,S){let U=v.querySelector(".effect-demo-text");if(!U)return;U.style.animation=S.animation||"",S.animationComposition&&(U.style.animationComposition=S.animationComposition),U.style.animationPlayState="paused";let O=x();O&&O.observe(v)}let _=null;function x(){return _||(typeof IntersectionObserver>"u"?null:(_=new IntersectionObserver(v=>{v.forEach(S=>{let U=S.target.querySelector(".effect-demo-text");U&&(U.style.animationPlayState=S.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),_))}let $=null;function P(v){let S=document.getElementById("effectPreviewParams");if(!S)return{};let U;try{let W=v.split(`
`),Z=!1,ne=0,re=null,me=0,ge={};for(let Le of W){let xe=Le.trimStart(),Me=Le.length-xe.length;if(xe.startsWith("params:")){Z=!0,ne=Me;continue}if(!Z||xe===""||xe.startsWith("#"))continue;if(Me<=ne&&!xe.startsWith("params:")){Z=!1;continue}let X=xe.match(/^([a-zA-Z0-9_]+):\s*$/);if(X&&Me===ne+2){re=X[1],me=Me,ge[re]={};continue}if(re&&Me>me){let ie=xe.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(ie){let ce=ie[1],de=ie[2].trim();if((de.startsWith('"')&&de.endsWith('"')||de.startsWith("'")&&de.endsWith("'"))&&(de=de.slice(1,-1)),ce!=="options"){let ve=Number(de);ge[re][ce]=isNaN(ve)?de:ve}}if(xe.startsWith("- value:")){ge[re].options||(ge[re].options=[]);let ce=xe.match(/^- value:\s*(.+)$/);if(ce){let de=ce[1].trim();(de.startsWith('"')&&de.endsWith('"')||de.startsWith("'")&&de.endsWith("'"))&&(de=de.slice(1,-1)),ge[re].options.push({value:de,label:de})}}if(xe.startsWith("label:")&&ge[re].options&&ge[re].options.length>0){let ce=xe.match(/^label:\s*(.+)$/);if(ce){let de=ce[1].trim();(de.startsWith('"')&&de.endsWith('"')||de.startsWith("'")&&de.endsWith("'"))&&(de=de.slice(1,-1)),ge[re].options[ge[re].options.length-1].label=de}}}}U=ge}catch{U={}}S.innerHTML="";let O={};for(let[W,Z]of Object.entries(U||{})){let ne=Z.type||"float",re=document.createElement("div");re.className="flex flex-col gap-0.5";let me=document.createElement("label");if(me.className="font-mono",me.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",me.textContent=`${W} (${ne})`,re.appendChild(me),ne==="select"&&Array.isArray(Z.options)){let ge=document.createElement("select");ge.className="admin-ui-select",ge.style.cssText="font-size:13px;padding:4px 8px",ge.dataset.paramKey=W;for(let Le of Z.options){let xe=document.createElement("option");xe.value=Le.value,xe.textContent=Le.label||Le.value,Le.value===String(Z.default)&&(xe.selected=!0),ge.appendChild(xe)}O[W]=String(Z.default||Z.options[0]&&Z.options[0].value||""),ge.addEventListener("change",()=>{m()}),re.appendChild(ge)}else{let ge=Z.min!=null?Z.min:0,Le=Z.max!=null?Z.max:10,xe=Z.step!=null?Z.step:ne==="int"?1:.1,Me=Z.default!=null?Z.default:ge,X=document.createElement("div");X.className="flex items-center gap-2";let ie=document.createElement("input");ie.type="range",ie.min=ge,ie.max=Le,ie.step=xe,ie.value=Me,ie.dataset.paramKey=W,ie.className="flex-1",ie.style.accentColor="var(--color-primary)";let ce=document.createElement("span");ce.className="font-mono",ce.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",ce.textContent=String(Me),ie.addEventListener("input",()=>{ce.textContent=ie.value,m()}),X.appendChild(ie),X.appendChild(ce),re.appendChild(X),O[W]=Me}S.appendChild(re)}return O}function A(){let v=document.getElementById("effectPreviewParams");if(!v)return{};let S={};return v.querySelectorAll("[data-param-key]").forEach(U=>{S[U.dataset.paramKey]=U.type==="range"?Number(U.value):U.value}),S}async function k(){let v=document.getElementById("effectEditModalTextarea"),S=document.getElementById("effectPreviewText"),U=document.getElementById("effectPreviewStyle"),O=document.getElementById("effectPreviewError");if(!v||!S||!U)return;let W=v.value;if(!W||W===o.t("effectLoadContent")||W===o.t("effectsNetworkError"))return;let Z=A();O?.classList.add("hidden");try{let ne=await d("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:W,params:Z})}),re=await ne.json().catch(()=>({}));ne.ok?(U.textContent=re.keyframes||"",S.style.animation=re.animation||"none",S.style.animationComposition=re.animationComposition||""):(S.style.animation="none",U.textContent="",O&&(O.textContent=re.error||o.t("previewFailed"),O.classList.remove("hidden")))}catch{S.style.animation="none",U.textContent="",O&&(O.textContent=o.t("effectsNetworkError"),O.classList.remove("hidden"))}}function m(){clearTimeout($),$=setTimeout(()=>k(),500)}async function b(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                ${w("effectPreviewStyle","")}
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",L),document.getElementById("effectEditModalCancel").addEventListener("click",L),document.getElementById("effectEditModal").addEventListener("click",W=>{W.target===W.currentTarget&&L()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let W=document.getElementById("effectEditModalTextarea");W&&(P(W.value),m())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{k()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let W=document.getElementById("effectEditModal"),Z=document.getElementById("effectEditModalTextarea"),ne=document.getElementById("effectEditModalSave"),re=W?.dataset.effectName;if(!(!re||!Z)){ne.disabled=!0;try{let me=await d("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:re,content:Z.value})}),ge=await me.json().catch(()=>({}));me.ok?(p(ge.message||o.t("effectSaveFallback"),!0),L(),await i()):p(ge.error||o.t("saveFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}finally{ne.disabled=!1}}})),await i(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let W=document.getElementById("effectReloadBtn");W&&(W.disabled=!0);try{let Z=await d("/admin/effects/reload",{method:"POST"}),ne=await Z.json().catch(()=>({}));Z.ok?(p(ne.message||o.t("effectsReloadFallback")),await i()):p(ne.error||o.t("reloadFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}finally{W&&(W.disabled=!1)}});async function v(W){if(!W)return;let Z=new FormData;Z.append("effectfile",W);try{let ne=await d("/admin/effects/upload",{method:"POST",body:Z}),re=await ne.json().catch(()=>({}));ne.ok?(p(re.message||o.t("effectUploadFallback")),await i()):p(re.error||o.t("uploadFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}}let S=document.getElementById("effectUploadInput"),U=S&&!S.dataset.uploadWired;U&&(S.dataset.uploadWired="1"),(U?S:null)?.addEventListener("change",async W=>{await v(W.target.files?.[0]),W.target.value=""});let O=document.getElementById("sec-effects-mgmt");if(O){let W=0,Z=ge=>{ge.preventDefault(),W++,O.classList.add("is-drag")},ne=ge=>{ge.preventDefault()},re=ge=>{ge.preventDefault(),W=Math.max(0,W-1),W===0&&O.classList.remove("is-drag")},me=async ge=>{ge.preventDefault(),W=0,O.classList.remove("is-drag");let Le=ge.dataTransfer?.files?.[0];if(Le){if(!/\.dme$/i.test(Le.name)){p(o.t("fxToastBadExt"),!1);return}await v(Le)}};O.addEventListener("dragenter",Z),O.addEventListener("dragover",ne),O.addEventListener("dragleave",re),O.addEventListener("drop",me)}}function u(v){let S=(v||"").toLowerCase();return S.startsWith("glow")||S.includes("neon")?"GLOW":S.startsWith("shake")?"SHAKE":S.startsWith("wave")||S.startsWith("spin")||S.startsWith("bounce")||S.startsWith("zoom")||S.startsWith("fire")||S.includes("motion")?"MOTION":S.startsWith("rainbow")||S.startsWith("blink")||S.includes("color")?"COLOR":S.startsWith("type")||S.includes("text")?"TEXT":"MISC"}let a={all:[],filter:"ALL",selected:null};async function i(){let v=document.getElementById("effectsList");if(v)try{let S=await d("/admin/effects");if(!S.ok){v.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+o.t("effectsLoadFailed")+"</span>";return}let U=await S.json();a.all=U.effects||[],n(),c()}catch{v.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+o.t("effectsNetworkError")+"</span>"}}function n(){let v=document.getElementById("effectsFilterRow");if(!v)return;let S={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};a.all.forEach(ne=>{S[u(ne.name)]+=1});let U=a.all.length,O=[["ALL",o.t("fxChipAll"),U],["GLOW",o.t("fxCatGlow"),S.GLOW],["MOTION",o.t("fxCatMotion"),S.MOTION],["COLOR",o.t("fxCatColor"),S.COLOR],["SHAKE",o.t("fxCatShake"),S.SHAKE],["TEXT",o.t("fxCatText"),S.TEXT]];S.MISC>0&&O.push(["MISC",o.t("fxCatMisc"),S.MISC]);let W=O.map(([ne,re,me])=>`<span class="hud-filter-chip ${a.filter===ne?"is-active":""}" data-effect-filter="${ne}">${re} ${me}</span>`).join(""),Z=v.querySelector("[data-toolbar-spacer]");Z?(v.querySelectorAll("[data-effect-filter]").forEach(ne=>ne.remove()),Z.insertAdjacentHTML("beforebegin",W)):v.innerHTML=W,v.querySelectorAll("[data-effect-filter]").forEach(ne=>{ne.addEventListener("click",()=>{a.filter=ne.dataset.effectFilter,n(),c()})})}function e(v){let S=(ne,re)=>{let me=document.querySelector(ne);me&&(me.textContent=re==null?"\u2014":String(re))},U=v.length,O=v.filter(ne=>ne.enabled!==!1).length,W=new Set(v.map(ne=>u(ne.name))),Z=v.filter(ne=>!j[ne.name]).length;S("[data-eflib-total]",U),S("[data-eflib-active]",O),S("[data-eflib-cats]",W.size),S("[data-eflib-user]",Z)}function c(){let v=document.getElementById("effectsList");if(!v)return;let S=a.all;e(S);let U=a.filter==="ALL"?S:S.filter(O=>u(O.name)===a.filter);if(!U.length){v.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(S.length?o.t("fxNoFilterMatch"):o.t("noEffectsLoaded"))+"</span>";return}_&&_.disconnect(),v.innerHTML="",U.forEach(O=>{let W=u(O.name),Z=W==="GLOW"?"is-glow":W==="COLOR"?"is-color":W==="TEXT"?"is-text":"",ne=j[O.name]||"",re=!!ne,me=document.createElement("div");me.className="hud-effect-card"+(a.selected===O.name?" is-selected":""),me.dataset.effectName=O.name,me.title=[O.description,o.t("fxFileTitle",{name:O.filename})].filter(Boolean).join(`
`);var ge="effect_"+O.name;let Le=o.t(ge)!==ge?o.t(ge):O.label||O.name,xe=o.t(re?"fxAuthorBuiltin":"fxAuthorUser"),Me=ne?`animation:${ne};animation-play-state:paused;`:"";if(me.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${Z}"><span class="effect-demo-text" style="${Me}">ABC</span></div>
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
      `,v.appendChild(me),ne){let de=x();de&&de.observe(me)}else{let de=E.get(O.name);de&&de!=="failed"?(y(de),q(me,de)):de!=="failed"&&h(O.name).then(ve=>{if(!ve)return;let pe=v.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(O.name)}"]`);pe&&q(pe,ve)})}me.addEventListener("click",de=>{de.target.closest("[data-role]")||F(O)});let X=me.querySelector('[data-role="fire"]');X.addEventListener("click",async()=>{if(!X.disabled){X.disabled=!0;try{let de=await d("/admin/effects/"+encodeURIComponent(O.name)+"/fire",{method:"POST"}),ve=await de.json();if(!de.ok||!ve.fired)throw new Error(ve.error||o.t("updateFailed"));p(o.t("effectBroadcastSent"),!0)}catch(de){p(de.message||o.t("effectsNetworkError"),!1)}finally{X.disabled=!1}}});let ie=me.querySelector('[data-role="edit"]'),ce=me.querySelector('[data-role="delete"]');ie.addEventListener("click",async()=>{let de=document.getElementById("effectEditModal"),ve=document.getElementById("effectEditModalTitle"),pe=document.getElementById("effectEditModalFile"),we=document.getElementById("effectEditModalTextarea"),Ce=document.getElementById("effectEditModalSave");if(!de)return;M=document.activeElement instanceof HTMLElement?document.activeElement:null,ve.textContent=O.label||O.name,pe.textContent=O.filename,we.value=o.t("effectLoadContent"),we.disabled=!0,Ce.disabled=!0,de.dataset.effectName=O.name,de.classList.remove("hidden"),de.classList.add("flex"),de.addEventListener("keydown",C),we.focus();let Be=document.getElementById("effectPreviewText"),ee=document.getElementById("effectPreviewStyle"),te=document.getElementById("effectPreviewError"),ue=document.getElementById("effectPreviewParams");Be&&(Be.style.animation="none"),ee&&(ee.textContent=""),te&&te.classList.add("hidden"),ue&&(ue.innerHTML="");try{let le=await d(`/admin/effects/${encodeURIComponent(O.name)}/content`),Ee=await le.json().catch(()=>({}));le.ok?(we.value=Ee.content||"",we.disabled=!1,Ce.disabled=!1,we.focus(),P(we.value),k()):(we.value=Ee.error||o.t("effectLoadContentFailed"),p(Ee.error||o.t("effectLoadContentFailed"),!1))}catch{we.value=o.t("effectsNetworkError"),p(o.t("effectsNetworkError"),!1)}}),ce.addEventListener("click",async()=>{let de=O.label||O.name;if(await window.HudConfirm?.open({icon:"\u2297",title:o.t("fxDeleteTitle"),subtitle:o.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${o.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${de}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${o.t("fxDeleteWarn")}
                </div>`,confirmLabel:o.t("fxDeleteConfirm"),cancelLabel:o.t("cancel"),width:400}))try{let pe=await d("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:O.name})}),we=await pe.json().catch(()=>({}));pe.ok?(p(we.message||o.t("effectDeleteFallback"),!0),await i()):p(we.error||o.t("deleteFailed"),!1)}catch{p(o.t("effectsNetworkError"),!1)}})})}function r(v){return String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function f(v){let S={name:"",label:"",description:"",params:[]};if(!v)return S;let U=v.split(`
`),O="top",W=null;for(let Z of U){let ne=Z.replace(/\r$/,""),re=ne.trimStart();if(!re||re.startsWith("#"))continue;let me=ne.length-re.length;if(me===0){if(O="top",W&&(S.params.push(W),W=null),re==="params:"){O="params";continue}let ge=re.match(/^([a-z_]+):\s*(.+)$/);ge&&(ge[1]==="name"?S.name=ge[2].trim():ge[1]==="label"?S.label=ge[2].trim():ge[1]==="description"&&(S.description=ge[2].trim()));continue}if(!(O!=="params"&&O!=="param-fields"&&O!=="options")){if(me===2&&(O==="params"||O==="param-fields"||O==="options")){W&&(S.params.push(W),W=null);let ge=re.match(/^(\w+):$/);ge&&(W={key:ge[1]},O="param-fields");continue}if(me===4&&O==="param-fields"&&W){let ge=re.match(/^(\w+):\s*(.*)$/);if(ge){let Le=ge[1],xe=ge[2].trim();Le==="label"?W.label=xe:Le==="type"?W.type=xe:Le==="default"?W.default=xe:Le==="min"?W.min=parseFloat(xe):Le==="max"?W.max=parseFloat(xe):Le==="step"?W.step=parseFloat(xe):Le==="options"&&(W.options=[],O="options")}continue}if(O==="options"&&W&&me>=6){let ge=re.match(/^-\s*value:\s*(.+)$/);ge&&(W.options||(W.options=[]),W.options.push({value:ge[1].trim(),label:ge[1].trim()}));let Le=re.match(/^label:\s*(.+)$/);Le&&W.options&&W.options.length>0&&(W.options[W.options.length-1].label=Le[1].trim())}}}return W&&S.params.push(W),S}function t(v,S){let U=v.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),O=U?U[1]:"",W=v.match(/^animation:\s*["']?(.+?)["']?\s*$/m),Z=W?W[1].trim():"";for(let ne of S.params){let re=ne.default!==void 0?ne.default:"",me=new RegExp(`\\{${ne.key}\\}`,"g");O=O.replace(me,re),Z=Z.replace(me,re)}return{keyframes:O,animation:Z}}function s(v,S){if(v==="COLOR"){let U=S.find(O=>O.key==="duration");if(U&&U.default){let O=parseFloat(U.default);if(O<.25)return"crimson";if(O<.33)return"amber"}}if(v==="MOTION"){let U=S.find(O=>O.key==="height");if(U&&U.default){let O=parseFloat(U.default);if(O>30)return"crimson";if(O>24)return"amber"}}return"lime"}function l(v,S){return v==="COLOR"?S==="crimson"?o.t("fxHintFlashBlock"):S==="amber"?o.t("fxHintFlashWarn"):o.t("fxHintFlashOk"):S==="crimson"?o.t("fxHintAmpBlock"):S==="amber"?o.t("fxHintAmpWarn"):o.t("fxHintAmpOk")}function g(v,S){let U=f(S),{keyframes:O,animation:W}=t(S,U),Z=u(v.name),ne=U.params.filter(pe=>pe.type!=="select"),re=U.params.filter(pe=>pe.type==="select"),me=s(Z,U.params),ge=me==="crimson"?"BLOCK":me==="amber"?"WARN":"OK",Le=l(Z,me),xe="fx-anim-"+v.name.replace(/[^a-z0-9]/gi,"-"),Me=O&&W?w(xe,O):"",X=W?`animation:${W};animation-play-state:running;`:"",ie=ne.map(pe=>{let we=parseFloat(pe.default)||0,Ce=pe.min??0,Be=pe.max??100,ee=Math.max(0,Math.min(100,(we-Ce)/(Be-Ce)*100)),te=(pe.label||"").match(/\(([^)]+)\)$/),ue=te?te[1]:"",le=pe.label||pe.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${r(le)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${we}<span style="color:var(--color-text-muted);margin-left:2px">${r(ue)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${ee}%"></div>
          <div class="fx-slider-knob" style="left:${ee}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${Ce}${r(ue)}</span><span>${Be}${r(ue)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${o.t("fxNoNumericParams")}</span>`,ce=re.map(pe=>{let we=pe.options||[],Ce=String(pe.default||""),Be=we.map(ee=>`<span class="fx-radio-btn${ee.value===Ce||ee.label===Ce?" is-active":""}">${r(ee.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${r(pe.label||pe.key)}</div>
        <div class="fx-radio-group">${Be||"<span>\u2014</span>"}</div>
      </div>`}).join(""),de=["dark","light","photo"].map(pe=>{let we=pe==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${pe}">
        <span class="fx-preview-bg-label">${pe.toUpperCase()}</span>
        <span class="fx-preview-text" style="${X}color:${we}">ABC</span>
      </div>`}).join(""),ve=`${Me}<div class="fx-param-body">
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
        <div class="fx-preview-3">${de}</div>
      </div>
      <div class="fx-warn-box${me!=="lime"?" is-"+me:""}">
        <span class="fx-warn-chip${me!=="lime"?" is-"+me:""}">${ge}</span>
        <span class="fx-warn-text">${r(Le)}</span>
      </div>
    </div>`,ve}async function F(v){a.selected=v.name;let S=document.getElementById("effectsInspector"),U=document.getElementById("effectsInspectorTitle"),O=document.getElementById("effectsInspectorKicker"),W=document.getElementById("effectsInspectorBody");if(S){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),U&&(U.textContent=v.label||v.name),O&&(O.textContent="LOADING"),W&&(W.className="hud-inspector-body",W.textContent="# "+o.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(Z=>{Z.classList.toggle("is-selected",Z.dataset.effectName===v.name)});try{let Z=await d(`/admin/effects/${encodeURIComponent(v.name)}/content`),ne=await Z.json().catch(()=>({}));if(Z.ok){let re=ne.content||"";W&&(W.className="hud-inspector-body has-param-panel",W.innerHTML=g(v,re)),O&&(O.textContent=u(v.name))}else W&&(W.className="hud-inspector-body",W.textContent="# "+(ne.error||o.t("effectLoadContentFailed"))),O&&(O.textContent="ERROR")}catch{W&&(W.className="hud-inspector-body",W.textContent="# "+o.t("effectsNetworkError")),O&&(O.textContent="NETWORK")}}}function B(){let v=document.getElementById("effectsInspectorReload"),S=document.getElementById("effectsInspectorEdit");v?.addEventListener("click",async()=>{if(!a.selected){p(o.t("fxSelectFirst"),!1);return}let U=a.all.find(O=>O.name===a.selected);U&&await F(U)}),S?.addEventListener("click",()=>{if(!a.selected){p(o.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(a.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",B())}).observe(document.body,{childList:!0,subtree:!0});function K(v){let S=U=>o.t(U);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${S("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${v}">${S(v?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${v}" aria-label="${S("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${v?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function J(){let v=S=>o.t(S);return`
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
                <li>${v("fxStackSameType")}</li>
                <li>${v("fxStackCrossType")}</li>
                <li>${v("fxStackViewerPick")}</li>
                <li>${v("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`}function se(v,S){v.checked=S,v.setAttribute("aria-checked",String(S));let U=document.querySelector("#sec-effects .admin-master-toggle__state");U&&(U.dataset.on=String(S),U.textContent=o.t(S?"effectsEnabledMsg":"effectsDisabledMsg"))}document.addEventListener("admin-undo-applied",async({detail:v})=>{let S=document.getElementById("toggle-Effects");if(!(!S||!v||v.area!=="style"))try{let U=await(await fetch("/get_settings",{credentials:"same-origin"})).json();Array.isArray(U.Effects)&&se(S,U.Effects[0]!==!1)}catch{}});function G(v){let S=document.getElementById("toggle-Effects");S&&S.addEventListener("change",async()=>{let U=S.checked,O=o.t("settingsUpdated");try{let W=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:U})}),Z=await W.json().catch(()=>({}));if(!W.ok){se(S,!U),window.showToast(Z.error||o.t("updateFailed"),!1);return}v&&(Array.isArray(v.Effects)||(v.Effects=[!1,"","",""]),v.Effects[0]=U),se(S,U),window.showToast(O,!0)}catch(W){console.error("Effects toggle failed:",W),se(S,!U),window.showToast(o.t("updateFailed"),!1)}})}function R(v,S){if(!v)return;let U=S&&S.Effects?S.Effects[0]!==!1:!0;v.insertAdjacentHTML("beforeend",K(U)),v.insertAdjacentHTML("beforeend",J()),G(S)}window.AdminEffects={init:b,renderPage:R}})()});var gt=Se(()=>{(function(){"use strict";var d={};window.DanmuEvents={on:function(p,o){d[p]||(d[p]=[]),d[p].push(o)},off:function(p,o){d[p]=(d[p]||[]).filter(function(w){return w!==o})},emit:function(p,o){(d[p]||[]).forEach(function(w){w(o)})}}})()});var ht=Se(()=>{(function(){"use strict";let d="sec-events",p="/admin/audit?limit=200",w=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})},M={events:[],filterSev:"all",filterCat:"all",timer:0};function T(A){let k=(A.source||A.kind||"").toLowerCase(),m=(A.action||"").toLowerCase();return k.includes("plugin")||m.includes("plugin")?"plugin":k.includes("webhook")||m.includes("webhook")?"webhook":k.includes("rate")||m.includes("rate")||m.includes("limit")?"rate":k.includes("filter")||m.includes("filter")?"filter":k.includes("overlay")||m.includes("overlay")||k==="broadcast"?"overlay":k.includes("backup")||m.includes("backup")?"backup":k.includes("msg")||k==="messaging"?"msg":k.includes("ws")||k==="websocket"?"ws":"system"}let C=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,L=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function j(A){let k=(A.action||A.kind||"").toLowerCase();return A.severity?A.severity:C.test(k)?"error":L.test(k)?"warn":"info"}function E(A){return window.AdminUtils.auditEventLabel(A)}function I(A){if(!A)return"\u2014";let k=new Date(A*1e3),m=b=>String(b).padStart(2,"0");return`${m(k.getHours())}:${m(k.getMinutes())}:${m(k.getSeconds())}`}function y(A){if(A.message)return A.message;let k=A.meta||{},m=[];if(k.from&&k.to)m.push(`${k.from} \u2192 ${k.to}`);else if(k.text_preview)m.push(`"${k.text_preview.slice(0,60)}"`);else if(Object.keys(k).length){let b=Object.keys(k).slice(0,3);for(let u of b)m.push(`${u}=${JSON.stringify(k[u]).slice(0,30)}`)}return m.length?m.join("\uFF0C"):window.AdminUtils.auditSourceLabel(A.source)}function h(){return`
      <div id="${d}" class="admin-ev-v4 hud-page-stack lg:col-span-2" style="display:none">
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
      </div>`}function q(){let A=document.querySelector("[data-ev-rows]");if(!A)return;let k=M.events,m=k.filter(a=>!(M.filterSev!=="all"&&j(a)!==M.filterSev||M.filterCat!=="all"&&T(a)!==M.filterCat));m.length===0?(A.innerHTML="",window.AdminEmpty?A.appendChild(window.AdminEmpty.render("events")):A.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):A.innerHTML=m.map(a=>{let i=j(a);return`
          <div class="admin-ev-v4__row" data-sev="${i}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${w(I(a.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${i}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${i}">${w(E(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${w(a.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${w(y(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let b={all:k.length,info:0,warn:0,error:0};for(let a of k)b[j(a)]+=1;Object.keys(b).forEach(a=>{let i=document.querySelector(`[data-ev-cnt="${a}"]`);i&&(i.textContent=String(b[a]))});let u=document.querySelector("[data-ev-total]");u&&(u.textContent=`${m.length} / ${k.length}`)}async function _(){try{let A=await fetch(p,{credentials:"same-origin"});if(!A.ok)return;let k=await A.json();M.events=Array.isArray(k.events)?k.events:[],q()}catch{}}function x(){let A=document.getElementById(d);A&&A.addEventListener("click",k=>{let m=k.target.closest("[data-ev-sev]");if(m){A.querySelectorAll("[data-ev-sev]").forEach(a=>a.classList.toggle("is-active",a===m)),M.filterSev=m.dataset.evSev,q();return}let b=k.target.closest("[data-ev-cat]");if(b){A.querySelectorAll("[data-ev-cat]").forEach(a=>a.classList.toggle("is-active",a===b)),M.filterCat=b.dataset.evCat,q();return}let u=k.target.closest("[data-ev-action]");u&&u.dataset.evAction==="refresh"&&_()})}function $(){let A=document.querySelector(".admin-dash-grid"),k=document.getElementById(d);if(!k)return;let b=(A?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";k.style.display=b?"":"none",b?(_(),M.timer||(M.timer=setInterval(_,15e3))):M.timer&&(clearInterval(M.timer),M.timer=0)}function P(){let A=document.getElementById("settings-grid");!A||document.getElementById(d)||(A.insertAdjacentHTML("beforeend",h()),x(),$())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(d)&&P(),$()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",$),document.addEventListener("admin-panel-rendered",()=>{P(),$()}),P()})})()});var yt=Se(()=>{(function(){"use strict";let d="sec-modqueue",p="/admin/modqueue/list",M=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},T=new Set,C={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},L={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},j={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function E(i){let n=0,e=String(i||"");for(let c=0;c<e.length;c++)n=n*31+e.charCodeAt(c)&65535;return n%360}function I(i){let n=i.created_at_ms??i.created_at*1e3;if(!Number.isFinite(n))return null;let e=(Date.now()-n)/1e3,c=Math.max(0,C.autoRejectSec-e);return Math.ceil(c)}function y(i,n){let e=(i.severity||"low").toLowerCase(),c=L[e]||L.low,r=E(i.fp),f=String(i.fp||"\u2014").slice(0,8),t=i.nick||i.nickname||ServerI18n.t("audienceAnonymous"),s=(t||"?").slice(0,2).toUpperCase(),l=n==="pending"?I(i):null,g=n==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${M(i.id||"")}">${M(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${M(i.id||"")}">${M(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",F=n==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${M(window.AdminUtils.joinList([ServerI18n.t("modqueueStampApproved"),i.resolved_by||"admin",i.resolved_ago]))}
        </div>`:n==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${i.auto_rejected?M(window.AdminUtils.joinList([ServerI18n.t("modqueueStampAutoRejected"),ServerI18n.t("modqueueAutoRejectTimeout",{n:C.autoRejectSec})])):M(window.AdminUtils.joinList([ServerI18n.t("modqueueStampRejected"),i.resolved_by||"admin",i.resolved_ago]))}
        </div>`:"",B=n==="pending"&&l!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${l}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${M(i.id||"")}" data-mq-sev="${M(e)}" style="--mq-sev:${c}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${r})">${M(s)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${M(t)}</div>
            ${i.fp?`<div class="admin-mq-card__fp">fp:${M(f)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${M(i.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${M(i.content||i.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${c}">${M(ServerI18n.t(j[e]||j.low))}</span>
          <span class="admin-mq-card__rule">${M(ServerI18n.t("modqueueRuleLabel"))}: ${M(i.rule||i.matched_rule||"?")}</span>
          ${B}
        </div>
        ${g}
        ${F}
      </div>`}function h(i,n,e){if(!i)return;let c=JSON.stringify([document.documentElement.lang,C.autoRejectSec,n]);i._snapshot!==c&&(i._snapshot=c,i.innerHTML=n.map(r=>y(r,e)).join(""))}function q(){let i=document.querySelector("[data-mq-col-pending]");i&&C.pending.forEach((n,e)=>{let c=i.children[e]?.querySelector("[data-mq-seconds]");if(c){let r=I(n)+"s";c.textContent!==r&&(c.textContent=r)}})}function _(){let i=document.getElementById(d);if(!i)return;i.querySelectorAll("[data-mq-bulk]").forEach(e=>{e.disabled=!0}),i.querySelector(".admin-mq__body").hidden=!0;let n=i.querySelector("[data-mq-empty]");n&&window.AdminEmpty&&(n.hidden||!n.childElementCount)&&(n.hidden=!1,n.innerHTML="",n.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/history/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function x(){let i=document.getElementById(d);if(!i)return;let n=C.pending.length+C.approved.length+C.rejected.length,e=i.querySelector("[data-mq-status]"),c=C.readFailed?C.lastUpdated?ServerI18n.t("mqReadStale",{time:C.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(C.lastUpdated?"mqQueueHealthy":"loading");if(e.textContent!==c&&(e.textContent=c),e.classList.toggle("is-stale",C.readFailed),n===0&&(C.readFailed||!C.lastUpdated)){C.lastUpdated||i.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(s=>{s.textContent!=="\u2014"&&(s.textContent="\u2014")}),i.querySelector("[data-mq-empty]").hidden=!0,i.querySelector(".admin-mq__body").hidden=!0,i.querySelectorAll("[data-mq-bulk]").forEach(s=>{s.disabled=!0});return}i.querySelector(".admin-mq__body").hidden=!1;let r=i.querySelector("[data-mq-empty]");r&&n&&(r.hidden=!0),h(i.querySelector("[data-mq-col-pending]"),C.pending,"pending"),h(i.querySelector("[data-mq-col-approved]"),C.approved,"approved"),h(i.querySelector("[data-mq-col-rejected]"),C.rejected,"rejected");let f=(s,l)=>{i.querySelectorAll(s).forEach(g=>{g.textContent=String(l)})};f("[data-mq-cnt-pending]",C.pending.length),f("[data-mq-cnt-approved]",C.approved.length),f("[data-mq-cnt-rejected]",C.rejected.length);let t=C.readFailed||C.pending.length===0;f("[data-mq-autoreject]",C.autoRejectSec+"s"),i.querySelectorAll("[data-mq-action]").forEach(s=>{s.disabled=C.readFailed||T.has(s.dataset.mqId)}),i.querySelectorAll("[data-mq-bulk]").forEach(s=>{s.disabled=t}),f("[data-mq-throughput]",C.stats.throughput.toFixed?C.stats.throughput.toFixed(1):C.stats.throughput),f("[data-mq-avg-review]",C.stats.avg_review_sec.toFixed?C.stats.avg_review_sec.toFixed(1):C.stats.avg_review_sec),f("[data-mq-auto-rate]",Math.round(C.stats.auto_reject_pct||0)+"%"),n===0&&_()}let $=0,P=0;async function A(){let i=++$;try{let n=await fetch(p,{credentials:"same-origin"});if(!n.ok)throw new Error("HTTP "+n.status);let e=await n.json();if(![e.pending,e.approved,e.rejected].every(Array.isArray))throw new Error("Invalid queue");if(i<P)return;C.version=e.control_version,C.pending=e.pending,C.approved=e.approved,C.rejected=e.rejected,C.lastUpdated=new Date,C.readFailed=!1,Object.assign(C.stats,e.stats),typeof e.auto_reject_sec=="number"&&(C.autoRejectSec=e.auto_reject_sec)}catch{if(i<P)return;C.readFailed=!0}P=i,!C.readFailed&&C.timer&&window.AdminLiveFeed?.updatePending?.(C.pending.length),x()}async function k(i,n,e){if(window.csrfFetch)try{let c=await window.csrfFetch("/admin/modqueue/"+n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i,...e||{}})});if(c.ok){let r=(e?.action||n)==="approve",f=n==="bulk"?ServerI18n.t(r?"mqBulkApproved":"mqBulkRejected",{n:(await c.json()).applied}):ServerI18n.t(r?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(f,!0),A()}else{if(c.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),A();let r=await c.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:r.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function m(){return`
      <div id="${d}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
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
      </div>`}function b(){let i=document.getElementById(d);i&&i.addEventListener("click",async n=>{let e=n.target.closest("[data-mq-action]");if(e){let r=e.dataset.mqId,f=e.dataset.mqAction;if(C.readFailed||T.has(r))return;T.add(r),e.parentNode.querySelectorAll("button").forEach(t=>{t.disabled=!0});try{await k(r,f)}finally{T.delete(r),i.querySelectorAll("[data-mq-action]").forEach(t=>{t.dataset.mqId===r&&(t.disabled=C.readFailed)})}return}let c=n.target.closest("[data-mq-bulk]");if(c){let r=C.version??null,f=c.dataset.mqBulk,t=f==="approve-low";if(!await window.HudConfirm?.open({icon:t?"\u2713":"\u2298",title:t?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:t?"warn":"danger",body:t?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:t?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||C.readFailed)return;let l=f.startsWith("approve")?"approve":"reject",g=f.endsWith("low")?"low":"high";k(null,"bulk",{action:l,severity:g,expected_version:r})}})}function u(){let i=document.querySelector(".admin-dash-grid"),n=document.getElementById(d);if(!n)return;let e=(location.hash||"").replace("#/","").split("/"),c=i?.dataset.activeRoute||e[0]||"",r=i?.dataset.activeLeaf||e[1]||"",f=c==="modqueue"||c==="moderation"&&(r==="queue"||r===""||r==="moderation");n.style.display=f?"":"none",f&&!document.hidden?(C.timer||(A(),C.timer=setInterval(A,4e3)),C.countdownTimer||(C.countdownTimer=setInterval(q,1e3))):(C.timer&&(clearInterval(C.timer),C.timer=0),C.countdownTimer&&(clearInterval(C.countdownTimer),C.countdownTimer=0))}function a(){let i=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!i||document.getElementById(d)||(i.insertAdjacentHTML("beforeend",m()),b(),x(),u())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(d)&&a(),u()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",u),document.addEventListener("visibilitychange",u),document.addEventListener("admin-panel-rendered",()=>{a(),u()}),a()})})()});var bt=Se(()=>{(function(){"use strict";let d="sec-modbans-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function($){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[$]})},o=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],w={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},M={fingerprint:"FP",ip:"IP",nick:"NICK"};async function T(){try{let x=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!x.ok)return;let $=await x.json();j(Array.isArray($.bans)?$.bans:[])}catch{}}function C(x){if(!x||x<=0)return"\u2014";let $=Math.floor(x/86400),P=Math.floor(x%86400/3600),A=Math.floor(x%3600/60);return $>0?`${$}d ${P}h`:P>0?`${P}h ${A}m`:`${A}m`}function L(x){let $=x.target_kind;return $==="fingerprint"?`fp:${(x.target||"").slice(0,8)}`:$==="nick"?`@${x.target}`:x.target||"\u2014"}function j(x){let $=document.querySelector("[data-modbans-list]");if(!$)return;let P=document.querySelector("[data-modbans-count]");if(P&&(P.textContent=String(x.length)),x.length===0){$.innerHTML="";let A=window.AdminEmpty.render("blacklist");A.dataset.emptyKind="modbans",$.appendChild(A);return}$.innerHTML=x.map(function(A){let k=A.status==="expired",m=A.status==="permanent",b="admin-modbans-chip is-"+A.status,u=m?ServerI18n.t("modbansPermanent"):k?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:C(A.remaining_s)}),a=encodeURIComponent(A.target_kind)+"|"+encodeURIComponent(A.target);return`
        <div class="admin-modbans-row ${k?"is-expired":""}">
          <span class="admin-modbans-target">${p(L(A))}</span>
          <span class="admin-modbans-kind">${p(M[A.target_kind]||A.target_kind)}</span>
          <span class="admin-modbans-reason">${p(A.reason||"\u2014")}</span>
          <span class="${b}">
            ${A.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${p(u)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${a}"
            ${k?"disabled":""}
            title="${k?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${k?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function E(x){let $=x||{},P=$.kind||"ban",A=window.HudConfirm,k=!$.target,m=$.target_kind||"fingerprint",b=$.target||"";return new Promise(function(u){if(!A){u(!1);return}let a=86400,i=!1,n=12,e="hour",c=document.createElement("div");c.className="admin-modbans-modal-body",c.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${p(w[m]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${p(M[m]||"?")} ${p((P||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${p(b?L({target_kind:m,target:b}):"\u2014")}</div>
          </div>
        </div>
        ${k?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(O){return`<button type="button" class="admin-modbans-modal-preset${O===m?" is-active":""}"
                data-modbans-target-kind="${O}">${p(w[O])} ${p(M[O])}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let r=c.querySelector("[data-modbans-custom-row]"),f=c.querySelector("[data-modbans-custom-input]"),t=c.querySelector("[data-modbans-custom-seconds]"),s=c.querySelector("[data-modbans-when]"),l=c.querySelector("[data-modbans-custom]"),g=c.querySelector("[data-modbans-target]"),F=c.querySelector("[data-modbans-target-icon]"),B=c.querySelector("[data-modbans-target-label]"),N=c.querySelector("[data-modbans-target-val]"),K=function(){F.textContent=w[m]||"?",B.textContent=`${M[m]||"?"} ${(P||"ban").toUpperCase()}`,N.textContent=b?L({target_kind:m,target:b}):"\u2014"},J=function(){return Math.max(1,parseInt(f.value,10)||1)*(e==="day"?86400:3600)},se=function(){if(a===0){s.textContent=ServerI18n.t("modbansWhenPermanent"),s.classList.remove("is-custom");return}let O=new Date(Date.now()+a*1e3),W=ne=>String(ne).padStart(2,"0"),Z=`${O.getFullYear()}-${W(O.getMonth()+1)}-${W(O.getDate())} ${W(O.getHours())}:${W(O.getMinutes())}`;i?(s.textContent=ServerI18n.t("modbansWhenCustom",{n,unit:ServerI18n.t(e==="day"?"modbansDay":"modbansHour"),stamp:Z}),s.classList.add("is-custom")):(s.textContent=ServerI18n.t("modbansWhenPreset",{dur:C(a),stamp:Z}),s.classList.remove("is-custom"))},G=function(){let O=J();t.textContent=`= ${O.toLocaleString()}s`,i&&(n=Math.max(1,parseInt(f.value,10)||1),a=O,se())},R=c.querySelector("[data-modbans-presets]"),v=function(){i=!0,r.hidden=!1,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(O){O.classList.toggle("is-active",O===l)}),G()},S=function(O){i=!1,r.hidden=!0,R.querySelectorAll(".admin-modbans-modal-preset").forEach(function(W){W.classList.toggle("is-active",W===O)})};K(),se(),G(),c.addEventListener("click",function(O){let W=O.target.closest("[data-modbans-target-kind]");if(W){m=W.dataset.modbansTargetKind,W.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(re){re.classList.toggle("is-active",re===W)}),K();return}if(O.target.closest("[data-modbans-custom]")){v();return}let Z=O.target.closest("[data-modbans-custom-unit]");if(Z){e=Z.dataset.modbansCustomUnit||"hour",c.querySelectorAll("[data-modbans-custom-unit]").forEach(function(re){re.classList.toggle("is-active",re===Z)}),G();return}let ne=O.target.closest("[data-modbans-duration]");ne&&(a=parseInt(ne.dataset.modbansDuration,10)||0,S(ne),se())}),f.addEventListener("input",G),g&&g.addEventListener("input",function(){b=g.value.trim(),K()});let U=c.querySelector("[data-modbans-reason]");A.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:c,width:480}).then(function(O){if(!O){u(!1);return}if(!b){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),u(!1);return}a===0?A.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${p(L({target_kind:m,target:b}))}</b>`})}).then(function(W){if(!W){u(!1);return}I(m,b,a,U.value.trim(),P).then(u)}):I(m,b,a,U.value.trim(),P).then(u)})})}async function I(x,$,P,A,k){try{let m=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:x,target:$,duration_s:P,reason:A||"",kind:k||"ban"})});if(!m.ok)throw new Error(`HTTP ${m.status}`);return window.showToast&&window.showToast(P===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:C(P)}),!0),T(),!0}catch(m){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:m.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function y(x){let $=(x||"").split("|");if($.length!==2)return;let P=decodeURIComponent($[0]),A=decodeURIComponent($[1]);try{let k=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:P,target:A})});if(!k.ok)throw new Error(`HTTP ${k.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),T()}catch(k){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:k.message||ServerI18n.t("modbansUnknownError")}),!1)}}function h(){return`
      <div id="${d}" style="display:none" class="admin-modbans-page hud-page-stack lg:col-span-2">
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
      </div>`}function q(){let x=document.getElementById(d);if(!x||x.dataset.modbansBound==="1")return;x.dataset.modbansBound="1",x.addEventListener("click",function(P){if(P.target.closest("[data-modbans-add]")){E({kind:"ban"});return}let A=P.target.closest("[data-modbans-unban]");A&&!A.disabled&&y(A.dataset.modbansUnban)});let $=x.querySelector("[data-modbans-list]");$&&window.AdminSkeletons&&!$.children.length&&$.appendChild(window.AdminSkeletons.listRows({rows:4}))}function _(){let x=document.getElementById("settings-grid");!x||document.getElementById(d)||(x.insertAdjacentHTML("beforeend",h()),q())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",_),_(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(d),intervalMs:3e4,tick:T}))}),window.ModBans={openPicker:E,refreshList:T,formatTarget:L,formatRemaining:C}})()});var wt=Se(()=>{(function(){"use strict";let d="admin-mobile-nav-root",p=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],o=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],w=!1;function M(){return`
      <nav id="${d}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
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
      </nav>`}function T(){let y=(location.hash||"").replace(/^#\//,"").split(/[/?]/)[0]||"";return p.some(h=>h.id===y)?y:o.some(h=>h.route===y)?"more":""}function C(){let y=document.getElementById(d);if(!y)return;let h=T();y.querySelectorAll("[data-mn-tab]").forEach(q=>{q.classList.toggle("is-active",q.dataset.mnTab===h),q.dataset.mnTab!=="more"&&q.setAttribute("aria-current",q.dataset.mnTab===h?"page":"false")})}function L(y){let h=document.getElementById(d);if(!h)return;w=y,h.dataset.overflow=y?"open":"closed",h.querySelector("[data-mn-overflow]").hidden=!y,h.querySelector("[data-mn-backdrop]").hidden=!y;let q=h.querySelector("[data-mn-tab='more']");q?.classList.toggle("is-active",y),q?.setAttribute("aria-expanded",y?"true":"false")}function j(y){if(y.target.closest("[data-mn-backdrop]")){L(!1);return}if(y.target.closest("[data-mn-logout]")){L(!1);let _=document.getElementById("logoutButton");_&&_.click();return}let h=y.target.closest("[data-mn-tab]");if(h){if(h.dataset.mnTab==="more"){L(!w);return}if(L(!1),h.dataset.mnRoute){let x=h.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(x?"moderation/queue":h.dataset.mnRoute)}return}let q=y.target.closest("[data-mn-route]");q&&q.classList.contains("admin-mobile-nav__o-row")&&(L(!1),location.hash="#/"+q.dataset.mnRoute)}function E(){let y=0;function h(){let q=document.activeElement,_=q&&!q.readOnly&&(q.isContentEditable||q.tagName==="TEXTAREA"||q.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(q.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!_)}document.addEventListener("focusin",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(h)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(y),y=requestAnimationFrame(()=>setTimeout(h,50))})}function I(){document.getElementById(d)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",M()),document.addEventListener("click",j),window.addEventListener("hashchange",()=>{L(!1),C()}),C(),E())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",I):I()})()});var St=Se(()=>{(function(){"use strict";var d="admin-session-expired-root",p=!1,o=null;function w(j,E){try{var I=window.ServerI18n&&ServerI18n.t(j);return I&&I!==j?I:E}catch{return E}}function M(){var j=document.getElementById(d);if(j&&j.remove(),document.body.classList.remove("is-session-expired"),p=!1,o&&o.focus)try{o.focus()}catch{}o=null}function T(j){if(j.key==="Tab"){var E=document.getElementById(d);if(E){var I=E.querySelectorAll("input, button");if(I.length){var y=I[0],h=I[I.length-1];j.shiftKey&&document.activeElement===y?(j.preventDefault(),h.focus()):!j.shiftKey&&document.activeElement===h&&(j.preventDefault(),y.focus())}}}}function C(){if(!(p||document.getElementById(d))){p=!0,o=document.activeElement,document.body.classList.add("is-session-expired");var j=document.createElement("div");j.id=d,j.className="admin-sx",j.setAttribute("role","alertdialog"),j.setAttribute("aria-modal","true"),j.setAttribute("aria-labelledby","admin-sx-title"),j.setAttribute("aria-describedby","admin-sx-body"),j.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+w("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+w("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+w("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+w("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+w("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+w("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(j),document.addEventListener("keydown",T,!0);var E=j.querySelector("#admin-sx-password");setTimeout(function(){try{E.focus()}catch{}},30),j.querySelector("[data-sx-form]").addEventListener("submit",function(I){I.preventDefault(),L(j,E)})}}function L(j,E){var I=j.querySelector("[data-sx-error]"),y=j.querySelector(".admin-sx__submit");I.hidden=!0,y.disabled=!0;var h=new URLSearchParams;h.set("password",E.value),j.querySelector("#admin-sx-remember").checked&&h.set("remember","1");var q=window.__adminRawFetch||window.fetch;q.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:h.toString()}).then(function(_){return _.json().then(function(x){return{status:_.status,data:x}},function(){return{status:_.status,data:{}}})}).then(function(_){if(y.disabled=!1,_.status===200&&_.data&&_.data.ok){var x=document.querySelector('meta[name="csrf-token"]');x&&_.data.csrf_token&&(x.content=_.data.csrf_token),document.removeEventListener("keydown",T,!0),M(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(w("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}_.status===429?I.textContent=w("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):I.textContent=w("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),I.hidden=!1,E.select()}).catch(function(){y.disabled=!1,I.textContent=w("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),I.hidden=!1})}window.AdminSessionExpired={open:C,close:M,isOpen:function(){return p}}})()});var kt=Se(()=>{(function(){"use strict";let d="admin-reconnect-banner",M=0,T=0,C="ok",L=0,j=5e3,E=!1,I=0;function y(u){if(C!==u){if(C=u,u==="ok"||u==="dismissed"){q(),u==="ok"&&(M=0,T=0,j=5e3);return}h()}}function h(){let u=document.getElementById(d);u||(u=document.createElement("div"),u.id=d,u.className="admin-rcb",u.setAttribute("role","status"),u.setAttribute("aria-live","polite"),document.body.insertBefore(u,document.body.firstChild)),u.dataset.state=C;let a=C==="exhausted",i=a?"admin-rcb--crimson":"admin-rcb--amber";u.className=`admin-rcb ${i}`,u.innerHTML=a?x():_(),u.querySelector("[data-rcb-action='retry']")?.addEventListener("click",P),u.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>y("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",a),I||(I=setInterval($,250))}function q(){let u=document.getElementById(d);u&&u.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),I&&(clearInterval(I),I=0)}function _(){let u=Math.max(0,(L-Date.now())/1e3),a=j/1e3,i=Math.min(100,(a-u)/a*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:T})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${i}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function $(){if(C!=="reconnecting")return;let u=document.getElementById(d);if(!u)return;let a=Math.max(0,(L-Date.now())/1e3),i=j/1e3,n=Math.min(100,(i-a)/i*100),e=u.querySelector(".admin-rcb__progress-fill");e&&(e.style.width=n+"%")}function P(){T=0,M=0,j=5e3,y("reconnecting"),A()}async function A(){try{let u=await fetch("/admin/bootstrap",{credentials:"same-origin"});u.ok?k():u.status===401||u.status===403?y("ok"):m()}catch{m()}}function k(){y("ok")}function m(){if(M+=1,T+=1,T>=10){y("exhausted");return}M>=3&&(j=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,T-1))),L=Date.now()+j,y("reconnecting"),setTimeout(A,j))}function b(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let u=window.csrfFetch,a=window.fetch;window.__adminRawFetch=a,document.addEventListener("admin:session-restored",()=>{E=!1,k()});async function i(n){try{let e=await n;return e&&e.ok?C!=="ok"&&C!=="dismissed"&&k():e&&e.status===401&&!E?(E=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):e&&e.status>=500&&m(),e}catch(e){throw m(),e}}typeof u=="function"&&(window.csrfFetch=function(){return i(u.apply(this,arguments))}),window.fetch=function(n,e){let c=typeof n=="string"?n:n&&n.url||"",r=a.call(this,n,e);return c.startsWith("/admin/")||c.indexOf("//")===-1&&c.startsWith("admin/")?i(r):r}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",b):b()})()});var It=Se(()=>{(function(){"use strict";let d="admin-help-drawer-root",p={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},o=[{termKey:"helpDrawerGlossaryDesktopTerm",defKey:"helpDrawerGlossaryDesktopDef"},{termKey:"helpDrawerGlossarySessionTerm",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{termKey:"helpDrawerGlossaryFingerprintTerm",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],w=[{labelKey:"helpDrawerResRepo",url:"https://github.com/guan4tou2/danmu-desktop"},{labelKey:"helpDrawerResIssues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{labelKey:"helpDrawerResChangelog",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{labelKey:"helpDrawerResPluginSdk",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function M(_){return _==null?"":String(_).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})}function T(){let _=(location.hash||"").replace("#/","").split("/")[0]||"";return p[_]?_:"_default"}function C(){return`
      <div id="${d}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function L(){let _=p[T()],x=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",$=_.titleKey?ServerI18n.t(_.titleKey):_.title,P=_.tipKeys.map(b=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${M(typeof b=="string"?ServerI18n.t(b):b.literal)}</span>
      </div>`).join(""),A=_.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${M(ServerI18n.t(_.fieldTipKey))}</span>
      </div>`:"",k=o.map(b=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${M(b.termKey?ServerI18n.t(b.termKey):b.term)}</div>
        <div class="admin-help__glossary-def">${M(ServerI18n.t(b.defKey))}</div>
      </div>`).join(""),m=w.map(b=>`
      <a class="admin-help__resource" href="${M(b.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${M(b.labelKey?ServerI18n.t(b.labelKey):b.label)}</span>
        <span class="admin-help__resource-url">${M(b.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${M($)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${P}</div>
          ${A}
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
        Danmu Fire ${x?"v"+M(x):""}${ServerI18n.t("uiListSep")}${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function j(){let _=document.getElementById(d);_||(document.body.insertAdjacentHTML("beforeend",C()),_=document.getElementById(d),_.addEventListener("click",x=>{if(x.target.closest("[data-help-close]")){E();return}x.target.closest("[data-help-shortcuts]")&&(E(),window.AdminShortcuts&&window.AdminShortcuts.open())})),_.querySelector("[data-help-body]").innerHTML=L(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",y)}function E(){let _=document.getElementById(d);_&&_.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",y)}function I(){document.getElementById(d)?E():j()}function y(_){_.key==="Escape"&&(_.preventDefault(),E())}function h(_){let x=_.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable)||_.key==="F1"&&(_.preventDefault(),I())}function q(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",h)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",q):q(),window.AdminHelp={open:j,close:E,toggle:I}})()});var _t=Se(()=>{(function(){"use strict";var d="admin-shortcuts-root",p=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function o(m,b){try{var u=window.ServerI18n&&ServerI18n.t(m);return u&&u!==m?u:b}catch{return b}}function w(m,b){window.showToast&&window.showToast(m,b!==!1)}function M(m,b){return(window.csrfFetch||window.fetch)(m,b||{})}function T(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function C(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function L(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function j(){var m="idle";try{var b=await fetch("/admin/poll/status",{credentials:"same-origin"});b.ok&&(m=(await b.json()).state||"idle")}catch{}if(m==="idle"){location.hash="#/polls",w(o("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var u=m==="active";try{var a=await M(u?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!a.ok)throw new Error("HTTP "+a.status);w(o(u?"ksToastPollEnded":"ksToastPollStarted",u?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{w(o("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function E(m){return p?m.metaKey:m.ctrlKey}var I=p?"\u2318":"Ctrl",y=[{group:"global",keys:[I,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(m){return E(m)&&(m.key==="k"||m.key==="K")},run:T},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(m){return m.key==="?"&&!E(m)&&!m.altKey||m.key==="/"&&E(m)},run:function(){P()}},{group:"global",keys:[I,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(m){return E(m)&&m.shiftKey&&(m.key==="d"||m.key==="D")},run:C},{group:"global",keys:[I,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(m){return E(m)&&m.shiftKey&&m.key==="Backspace"},run:L},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(m){return!E(m)&&"jkJK".indexOf(m.key)>=0},run:function(m){window.AdminLiveFeed.moveFocus(m.key==="j"||m.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(m){return!E(m)&&(m.key==="b"||m.key==="B")},run:function(m){window.AdminLiveFeed.blockFocused(m.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(m){return!E(m)&&m.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(m){return!E(m)&&(m.key==="p"||m.key==="P")},run:j}];function h(m){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(m):m==null?"":String(m).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})}function q(m){return y.filter(function(b){return b.group===m}).map(function(b){var u=b.keys.map(function(a){return a==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+h(a)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+h(o(b.labelKey,b.fallback))+'</span><span class="admin-ks__keys">'+u+"</span></div>"}).join("")}function _(){var m=document.getElementById(d);m&&m.remove(),document.removeEventListener("keydown",x,!0)}function x(m){(m.key==="Escape"||m.key==="?")&&(m.preventDefault(),_())}function $(){if(!document.getElementById(d)){var m=document.createElement("div");m.id=d,m.className="admin-ks",m.setAttribute("role","dialog"),m.setAttribute("aria-modal","true"),m.setAttribute("aria-labelledby","admin-ks-title"),m.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+h(o("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+h(o("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+q("global")+'</div><div class="admin-ks__group-label">'+h(o("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+q("feed")+'</div><p class="admin-ks__note">'+h(o("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+h(o("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(m),m.addEventListener("click",function(u){u.target.closest("[data-ks-close]")&&_()}),document.addEventListener("keydown",x,!0);var b=m.querySelector(".admin-ks__close");b&&setTimeout(function(){try{b.focus()}catch{}},30)}}function P(){document.getElementById(d)?_():$()}function A(m){if(!m)return!1;if(m.isContentEditable)return!0;var b=(m.tagName||"").toLowerCase();return b==="input"||b==="textarea"||b==="select"}function k(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(m){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var b=A(document.activeElement),u=0;u<y.length;u++){var a=y[u];if(a.group==="feed"){if(b||!k())continue}else if(b&&!E(m))continue;if(a.match(m)){m.preventDefault(),a.run(m);return}}}),window.AdminShortcuts={open:$,close:_,toggle:P,list:function(){return y.slice()}}})()});var Tt=Se(()=>{(function(){"use strict";let d="theme-mode",p="admin-theme-mode",o="admin-theme-toggle";(function(){try{if(localStorage.getItem(d)!=null)return;let h=localStorage.getItem(p);(h==="light"||h==="dark"||h==="auto")&&(localStorage.setItem(d,h),localStorage.removeItem(p))}catch{}})();function M(){try{let y=localStorage.getItem(d);if(y==="light"||y==="dark"||y==="auto")return y}catch{}return"auto"}function T(y){try{localStorage.setItem(d,y)}catch{}}function C(y){let h=document.documentElement;y==="auto"?h.removeAttribute("data-theme"):h.setAttribute("data-theme",y),j(y)}function L(y){return y==="light"||y==="dark"?y:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function j(y){let h=document.getElementById(o);if(!h)return;let q=L(y);h.dataset.mode=y,h.dataset.effective=q,h.textContent=y==="auto"?"\u25D0":q==="light"?"\u2600":"\u263E",h.title=y==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:q==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):y==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function E(){let y=M(),h=y==="auto"?"light":y==="light"?"dark":"auto";T(h),C(h)}function I(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let y=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,h=document.getElementById(o);if(h){y&&h.classList.contains("admin-theme-toggle--floating")&&y.parentNode&&!y.parentNode.contains(h)&&(h.classList.remove("admin-theme-toggle--floating"),y.parentNode.insertBefore(h,y));return}let q=document.createElement("button");q.id=o,q.type="button",q.className="admin-theme-toggle",q.addEventListener("click",E),y&&y.parentNode?y.parentNode.insertBefore(q,y):(q.classList.add("admin-theme-toggle--floating"),document.body.appendChild(q)),j(M())}if(C(M()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{M()==="auto"&&j("auto")})}catch{}window.addEventListener("storage",y=>{y.key===d&&C(M())}),window.AdminThemeSwitcher={getMode:M,setMode:function(y){y!=="auto"&&y!=="light"&&y!=="dark"||(T(y),C(y),j(y),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:y}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{I(),new MutationObserver(I).observe(document.body,{childList:!0,subtree:!0})}):(I(),new MutationObserver(I).observe(document.body,{childList:!0,subtree:!0}))})()});var Et=Se(()=>{(function(){"use strict";var d={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},p=[];window.DanmuStore={get:function(o){return d[o]},set:function(o,w){d[o]=w,p.forEach(function(M){M(o,w)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+o,w)},subscribe:function(o){p.push(o)},getAll:function(){return Object.assign({},d)}}})()});var $t=Se(()=>{(function(){"use strict";let d=window.DANMU_CONFIG||{},p=Number(d.loginLimit)>0?Number(d.loginLimit):5,o=Number(d.loginWindow)>0?Number(d.loginWindow):300,w=0;function M(){return window.__adminCtx||{}}function T(){let j=M();return typeof j.getSettings=="function"?j.getSettings()||{}:{}}function C(){let j=M().appContainer||document.getElementById("app-container");if(!j)return;let E=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";j.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${E?ServerI18n.t("uiListSep")+"v"+E:""}
            </span>
          </div>
        </div>
      </div>
    `;let I=j.querySelector("[data-login-reveal]");I&&I.addEventListener("click",()=>{let _=document.getElementById("password");if(!_)return;let x=_.type==="text";_.type=x?"password":"text",I.textContent=ServerI18n.t(x?"adminLoginReveal":"adminLoginHide");try{_.focus()}catch{}});let y=document.getElementById("loginForm"),h=document.getElementById("password"),q=document.getElementById("loginAttemptsHint");if(y){try{let _=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(_)&&_>0){w=_;let x=Math.max(0,p-w);if(q&&w>0&&x>0){q.hidden=!1;let $=document.getElementById("password");$&&$.classList.add("is-error"),q.textContent=ServerI18n.t("loginAttemptsRemaining",{n:x,min:Math.max(1,Math.ceil(o/60))})}}}catch{}y.addEventListener("submit",async _=>{if(_.preventDefault(),!h)return;let x=new URLSearchParams;x.set("password",h.value),document.getElementById("admin-login-remember")?.checked&&x.set("remember","1");try{let $=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:x.toString(),redirect:"manual"});if($.status===429){let P=$.headers.get("Retry-After"),A=parseInt(P,10),k=Number.isFinite(A)&&A>0?A:o;L(k);return}w+=1;try{sessionStorage.setItem("admin_login_attempts",String(w))}catch{}window.location.reload()}catch($){console.error("Login submit failed:",$),q&&(q.hidden=!1,q.textContent=ServerI18n.t("networkError"))}})}}function L(j){let E=document.getElementById("adminLoginCard");if(!E)return;E.classList.add("admin-lockout-card"),E.innerHTML=`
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
    `;let I=document.getElementById("lockoutCountdown"),y=j,h=_=>{let x=Math.floor(_/60),$=_%60;return`${String(x).padStart(2,"0")}:${String($).padStart(2,"0")}`};I&&(I.textContent=h(y));let q=setInterval(()=>{y-=1,I&&(I.textContent=h(Math.max(0,y))),y<=0&&(clearInterval(q),w=0,C(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:C,renderLockout:L}})()});var xt=Se(()=>{(function(){"use strict";function d(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function p(N){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(N):String(N??"").replace(/[&<>"']/g,K=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[K])}async function o(){let N=document.querySelector('[data-kpi="peak"]');if(!(!N||N.dataset.loaded)){N.dataset.loaded="1";try{let K=d();await K.prime();let J=K.get("history_stats"),[se,G]=await Promise.all([J?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!G.ok){delete N.dataset.loaded;return}let R=J||(se&&se.ok?await se.json():null);if(!R){delete N.dataset.loaded;return}let S=((await G.json()).distribution||[]).reduce((W,Z)=>Z.count>(W?.count||-1)?Z:W,null),U=S?S.count:0;N.querySelector("[data-kpi-value]").textContent=U.toLocaleString();let O=document.querySelector('[data-kpi="unique-fp"]');if(O){let W=new Set;(R.records||[]).forEach(Z=>{let ne=Z.fingerprint||Z.fp||Z.user_fingerprint;ne&&W.add(ne)}),O.querySelector("[data-kpi-value]").textContent=W.size.toLocaleString()}}catch{delete N.dataset.loaded}}}let w=null,M=null,T=0;function C(){return++T}function L(N){return N===T}function j(){let N=w?_(w):"\u2014";for(let K of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))K.textContent!==N&&(K.textContent=N)}function E(N){let K=!!(N&&N.status==="live"&&N.started_at),J=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(J){let se=K&&typeof N.message_count=="number"?N.message_count.toLocaleString():"\u2014";J.textContent!==se&&(J.textContent=se)}w=K?N.started_at:null,j(),K&&!document.hidden&&!M?M=setInterval(j,1e3):!K&&M&&(clearInterval(M),M=null)}function I(N,K){let J=document.querySelector(N);if(J){if(typeof K!="number"||K<=0){J.hidden=!0;return}J.hidden=!1,J.textContent=K>999?"999+":String(K)}}async function y(){try{let N=d();await N.prime();let K=N.get("blacklist"),J=N.get("history_stats"),se=N.get("effects");I("[data-count-blacklist]",Array.isArray(K)?K.length:0),I("[data-count-messages]",J?.stats?.last_24h||0),I("[data-count-effects]",Array.isArray(se?.effects)?se.effects.length:0)}catch{}}let h=null,q=null;function _(N){let K=Math.max(0,Math.floor(Date.now()/1e3-N)),J=Math.floor(K/3600),se=Math.floor(K%3600/60),G=K%60;return J>0?`${J}:${String(se).padStart(2,"0")}:${String(G).padStart(2,"0")}`:`${String(se).padStart(2,"0")}:${String(G).padStart(2,"0")}`}function x(N){let K=document.getElementById("admin-session-banner"),J=document.getElementById("sec-live-feed");if(J&&J.classList.toggle("is-idle-collapsed",!(N&&N.status==="live")),K&&K.classList.toggle("is-hero",!(N&&N.status==="live")),!K)return;let se=N&&N.status==="live",G=h;h=N,!(!se&&K.querySelector("[data-sess-name]"))&&(se&&G?.status==="live"&&G.id===N.id&&G.started_at===N.started_at&&G.name===N.name&&G.viewer_end_behavior===N.viewer_end_behavior&&K.querySelector("[data-sess-timer]")||(se?(K.hidden=!1,K.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${p(N.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
        </div>`),K.dataset.bound||(K.dataset.bound="1",K.addEventListener("click",$),K.addEventListener("keydown",R=>{R.key!=="Enter"||R.isComposing||R.keyCode===229||!R.target.matches("[data-sess-name]")||(R.preventDefault(),K.querySelector('[data-sess-action="open"]')?.click())}))))}async function $(N){let K=N.target.closest("[data-sess-action]");if(!K)return;let J=K.dataset.sessAction;if(J==="open"){let se=document.querySelector("[data-sess-name]"),G=(se?se.value:"").trim();if(!G){se&&se.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}K.disabled=!0;try{let R=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:G})}),v=await R.json();if(!R.ok){window.showToast&&window.showToast(v.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:G}),!0),C(),x(v.session),e(),E(Object.assign({message_count:0},v.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{K.disabled=!1}}else if(J==="close"){let se=h?.id,G=K.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",R=(U,O)=>`<option value="${U}"${U===G?" selected":""}>${O}</option>`,v=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),S=document.getElementById("sessCloseBehavior");if(!await v)return;K.disabled=!0;try{let U=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:se,viewer_end_behavior:S?.value})}),O=await U.json();if(!U.ok){window.showToast&&window.showToast(O.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),C(),x({status:"idle",viewer_end_behavior:O.archived&&O.archived.viewer_end_behavior||"continue"}),E(null),e()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{K.disabled=!1}}}async function P(){try{let N=C(),K=await fetch("/admin/session/current",{credentials:"same-origin"});if(!K.ok)return;let J=await K.json();if(!L(N))return;x(J),E(J)}catch{}}function A(){q||(P(),q=setInterval(P,1e4))}function k(){C(),clearInterval(q),clearInterval(M),q=M=null}let m=null,b=null,u=0;function a(){let N=document.querySelector("[data-overlay-pill]"),K=b;if(!N||!K)return;let J=K.live&&K.count>0;N.classList.toggle("is-on",!!J),N.classList.toggle("is-off",!J);let se=N.querySelector("[data-overlay-pill-state]");if(se){let G=K.live==null?"uiDisplayUnavailable":K.live?K.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",R=ServerI18n.t(G);se.dataset.i18n=G,se.textContent!==R&&(se.textContent=R)}}async function i(){document.querySelector("[data-overlay-pill]")&&await s(!1)}function n(){a();let N=document.querySelector("[data-cockpit-overlay]"),K=window.AdminOverlayControl,J=b;if(!N||!K||!J)return;N.classList.toggle("is-on",J.live&&J.count>0);let se=(S,U)=>{S.textContent!==U&&(S.textContent=U)},G=N.querySelector("[data-cockpit-status]");G&&se(G,K.statusText(J.live,J.count));let R=N.querySelector("[data-cockpit-lost]");R&&(R.hidden=!J.lost,J.lost&&se(R.querySelector("[data-cockpit-lost-text]"),ServerI18n.t("stageLost",{n:J.lost})));let v=N.querySelector('[data-cockpit-action="toggle"]');v&&(v.disabled=J.live==null,v.dataset.i18n=v.disabled?"uiDisplayRetrying":K.toggleKey(J.live),se(v,ServerI18n.t(v.dataset.i18n)),v.dataset.next=v.disabled?"":J.live?"standby":"live")}async function e(){let N=document.querySelector("[data-cockpit-overlay]");!N||N.offsetParent===null||await s()}let c=0,r=35e3;function f(){Date.now()-c<r||e()}let t=0;async function s(N=!0){let K=u,J=++t,se=null,G;try{let v=await fetch("/overlay_status",{credentials:"same-origin"});if(v.ok){let S=await v.json();Number.isInteger(S.overlay_count)&&S.overlay_count>=0&&(se=S.overlay_count),G=S.mode}}catch{}if(N&&G!=="live"&&G!=="standby")try{let v=await fetch("/admin/broadcast/status",{credentials:"same-origin"});v.ok&&(G=(await v.json()).mode)}catch{}if(K!==u||J!==t)return;let R=G==="live"||G==="standby";b={live:R?G==="live":b?.live??null,count:R?se:se??b?.count??null,lost:b?.lost??0},n()}document.addEventListener("admin-overlay-state",N=>{c=Date.now();let K=N&&N.detail||{};K.session&&K.session.id!==h?.id&&(C(),x(K.session),P()),u+=1,b={live:K.live??null,count:K.count===void 0?b?.count??null:K.count,lost:K.lost===void 0||K.lost===null?b?.lost??0:K.lost},n()});let l=null;function g(N){if(N!==l&&(l=N,k(),clearInterval(m),m=null,!!N)){if(N!=="live"){N!=="overlay"&&i();return}F(),o(),document.getElementById("admin-session-banner")&&A(),e(),m=setInterval(f,5e3)}}document.addEventListener("admin-panel-rendered",()=>g(null)),document.addEventListener("admin-route-applied",N=>{g(document.hidden?null:N.detail.route),N.detail.route==="live"&&n()}),document.addEventListener("visibilitychange",()=>{let N=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;g(document.hidden?null:N)});function F(){let N=document.querySelector("[data-cockpit-overlay]");if(!N||N.dataset.bound)return;N.dataset.bound="1",N.addEventListener("click",async se=>{let G=se.target.closest("[data-cockpit-action]");if(!G)return;let R=G.dataset.cockpitAction;if(R==="clear"){window.AdminOverlayControl?.clearScreen();return}R==="toggle"&&(await window.AdminOverlayControl?.setDisplay(G.dataset.next==="live"),e())});let K=N.parentElement&&N.parentElement.querySelector('[data-cockpit-action="idle-qr"]');K&&K.addEventListener("click",B);let J=N.parentElement&&N.parentElement.querySelector('[data-cockpit-action="poll"]');J&&J.addEventListener("click",()=>{location.hash="#/polls"})}async function B(){let N;try{let G=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!G.ok)throw new Error("HTTP "+G.status);N=await G.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let K=document.createElement("div"),J=document.createElement("div");if(J.className="admin-soh-qr",J.innerHTML=N.svg,K.appendChild(J),N.source==="unavailable"){let G=document.createElement("p");G.className="admin-soh-urlwarn",G.textContent=N.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:N.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),K.appendChild(G)}await window.HudConfirm?.open({icon:"\u25A6",titleText:N.url,body:K,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(N.url)}window.AdminDashboard={refreshSidebarBadges:y,refreshSessionBanner:P,startSessionPolling:A,stopSessionPolling:k,refreshCockpitOverlay:e,renderCockpitOverlay:n}})()});var Lt=Se(()=>{(function(){"use strict";let d="sec-viewer-config-defaults",p="sec-overlay-layout",o="sec-viewer-config-limits",w=["sec-themes",d,"sec-viewer-theme",o],M=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(H){return String(H).replace(/[&<>"']/g,function(Y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Y]})},C=window.DANMU_CONFIG?.settingRanges||{},L=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([H,Y])=>{let Q=C[H]||{};return[H,{...Y,min:Number.isFinite(Number(Q.min))?Number(Q.min):Y.min,max:Number.isFinite(Number(Q.max))?Number(Q.max):Y.max}]})),j=[16,20,32,44,64],E=window.DANMU_CONFIG?.defaultColorPalette||[],I=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],y={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function h(H,Y){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Q=window.ServerI18n.t(H,Y);if(Q&&Q!==H)return Q}return H}let q={};function _(H){if(q[H]!=null)return q[H];let Y=L[H];return Y?Y.step:1}function x(H,Y){q[H]=Number(Y)||_(H)}let $={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},P=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],A=["Color","FontFamily","Layout"];function k(H){return A.indexOf(H)!==-1}function m(H){let Y=$.options&&$.options[H],Q=Y&&Y[1];return Array.isArray(Q)?Q.slice():[]}function b(H){return H==="Color"?E.map(Y=>Y.replace(/^#/,"").toUpperCase()):H==="Layout"?I.map(Y=>Y.value):H==="FontFamily"?($.fonts&&$.fonts.length?$.fonts:["NotoSansTC","Inter"]).map(Q=>typeof Q=="string"?Q:Q.name||Q.family||"").filter(Boolean):[]}function u(H,Y){return H==="Color"?String(Y||"").replace(/^#/,"").toUpperCase():String(Y||"")}function a(){return`
      <div id="${d}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${T(h("displayColParam"))}</span>
              <span>${T(h("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${T(h("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):T(h("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${T(h("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${T(h("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${T(h("displayPreviewSample2"))}</span>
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
                \u21BA ${T(h("displayDeployRevert"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${T(h("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${T(h("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${T(h("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${T(h("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${T(h("viExtensions"))}</span>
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
      </div>`}function i(){return`
      <details id="${p}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${T(h("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${T(h("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(h("dlMaxTracks"))}
                <span class="sub">${T(h("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(h("dlAvoidOverlap"))}
                <span class="sub">${T(h("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${T(h("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(h("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(h("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${T(h("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(h("dlSafeArea"))}
                <span class="sub">${T(h("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${T(h("dlStrokeMode"))}
                <span class="sub">${T(h("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${T(h("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${T(h("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${T(h("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${T(h("dlDimPollVotes"))}
                <span class="sub">${T(h("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${T(h("dlPollVoteOpacity"))}
                <span class="sub">${T(h("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let n=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:H=>`${Math.round(H)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:H=>`${H}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:H=>`${(+H).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:H=>`#${String(H||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:H=>H||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:H=>e(H)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function e(H){let Y=I.find(Q=>Q.value===H);return Y?h(Y.labelKey):H||"\u2014"}function c(H){let Y=window.AdminThemes;return Y&&typeof Y.segOf=="function"?Y.segOf(H):null}function r(H){let Y=$.options||{};if(H.kind==="theme")return!1;if(H.kind==="effects")return!Y.Effects||Y.Effects[0]!==!1;let Q=Y[H.key];return!!(Q&&Q[0]!==!1)}function f(H){let Y=window.AdminThemes,Q=Y&&typeof Y.styleDefaults=="function"?Y.styleDefaults():null;return Q&&Q[H]||null}function t(H){let Y=f(H);return Y&&Y.source==="theme"?Y.value:($.options&&$.options[H]||[])[3]}function s(H){if(H.key!=="Color"&&H.key!=="FontFamily")return"";let Y=f(H.key);return Y?Y.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${T(h("styleFromTheme"))}</span>`:Y.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${T(String(Y.theme_value||""))}">${T(h("styleThemeValueUnused"))}</span>`:"":""}function l(H){let Y=r(H),Q=g(H);return(Q?`<div class="admin-dsp2-value-badge ${Y?"is-on":""}" data-value-badge>${T(Q)}</div>`:"")+s(H)}function g(H){if(H.key==="Color"||H.key==="FontFamily")return H.fmt(t(H.key));if(H.kind==="theme"){let oe=c(H.key),he=y[H.key].find(ye=>ye.value===oe);return he?h(he.labelKey):"\u2014"}if(H.kind==="effects")return"";let Q=($.options&&$.options[H.key]||[])[3];return H.fmt?H.fmt(Q):Q!=null?String(Q):"\u2014"}function F(H,Y){let Q=Y[3],oe=L[H.key],he=r(H);if(H.kind==="slider"){let ye=oe,be=Q!=null?Number(Q):ye.min,Ie=isFinite(be)?be:ye.min,De=(Ie-ye.min)/Math.max(1e-6,ye.max-ye.min)*100,Ae=T(h(H.labelKey));return`
        <div class="admin-dsp2-track" data-track="${H.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${H.key}" data-num-index="3"
            aria-label="${Ae}"
            min="${ye.min}" max="${ye.max}" step="${_(H.key)}" value="${T(String(Ie))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${De.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${De.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${H.key}" aria-label="${Ae}"
              min="${ye.min}" max="${ye.max}" step="${_(H.key)}" value="${T(String(Ie))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${ye.min}${ye.unit}</span><span>${ye.max}${ye.unit}</span>
            </div>
          </div>
        </div>`}if(H.kind==="size"){let ye=Number(Q);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${j.map(be=>{let Ie=ye===be;return`<button type="button" class="admin-dsp2-fchip ${Ie?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${be}" aria-pressed="${Ie}">${be}</button>`}).join("")}
        </div>`}if(H.kind==="color"){let ye="#"+String(Q||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${R().map(be=>{let Ie=be.slice(1),De=be.toUpperCase()===ye;return`<button type="button" class="admin-dsp2-swatch ${De?"is-active":""}"
              data-chip-key="Color" data-chip-value="${Ie}"
              style="background:${be}" aria-label="${be}" aria-pressed="${De}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${T(h("specificColor"))}">
            <span class="sr-only">${T(h("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${T(ye)}" />
          </label>
        </div>
      `}if(H.key==="FontFamily"){let ye=($.fonts&&$.fonts.length?$.fonts:["NotoSansTC","Inter"]).map(_e=>{let Pe=typeof _e=="string"?_e:_e.name||_e.family||"",Oe=typeof _e=="string"?_e:_e.label||_e.name||_e.family||"";return{value:Pe,label:Oe}}).filter(_e=>_e.value),be=String(Q||""),Ie=he&&!!$.allowlistEdit.FontFamily,De=Ie?$.allowlistEdit.FontFamily:new Set(m("FontFamily").map(_e=>u("FontFamily",_e))),Ae=!Ie&&De.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${ye.map(_e=>{let Pe=_e.value===be,Oe=Ie?De.has(_e.value):Ae||De.has(_e.value),He=["admin-dsp2-tchip",Pe?"is-active":"",Ie?"is-editing":"",he&&!Oe?"is-blocked":""].filter(Boolean).join(" "),Ge=Ie?`data-allow-key="FontFamily" data-allow-value="${T(_e.value)}"`:`data-chip-key="FontFamily" data-chip-value="${T(_e.value)}"`;return`<button type="button" class="${He}" ${Ge}
              aria-pressed="${Ie?Oe?"true":"false":Pe?"true":"false"}">
              ${Ie?`<span class="admin-dsp2-allow-mark">${Oe?"\u2713 ":""}</span>`:""}${T(_e.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${T(h("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${B(H)}
      `}if(H.key==="Layout"){let ye=String(Q||"scroll"),be=he&&!!$.allowlistEdit.Layout,Ie=be?$.allowlistEdit.Layout:new Set(m("Layout").map(Ae=>u("Layout",Ae))),De=!be&&Ie.size===0;return`
        <div class="admin-dsp2-tiles">
          ${I.map(Ae=>{let _e=Ae.value===ye,Pe=be?Ie.has(Ae.value):De||Ie.has(Ae.value),Oe=["admin-dsp2-tile",_e?"is-active":"",be?"is-editing":"",he&&!Pe?"is-blocked":""].filter(Boolean).join(" "),He=be?`data-allow-key="Layout" data-allow-value="${Ae.value}"`:`data-chip-key="Layout" data-chip-value="${Ae.value}"`;return`<button type="button" class="${Oe}" ${He}
              aria-pressed="${be?Pe?"true":"false":_e?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${Ae.icon}</span>
              <span class="admin-dsp2-tile-label">${h(Ae.labelKey)}</span>
              ${be?`<span class="admin-dsp2-allow-mark">${Pe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${B(H)}
      `}if(H.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${T(h("adminNavEffects"))} \u203A</a>`;if(H.kind==="theme"){let ye=c(H.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${H.key}" role="group"
              aria-label="${T(h(H.labelKey))}">
          ${y[H.key].map(be=>{let Ie=be.value===ye;return`<button type="button" data-theme-opt="${be.value}" class="${Ie?"is-active":""}"
              aria-pressed="${Ie?"true":"false"}">${T(h(be.labelKey))}</button>`}).join("")}
        </span>`}return""}function B(H){if(!k(H.key)||!r(H))return"";let Y=!!$.allowlistEdit[H.key],Q=m(H.key),oe=b(H.key).length||0,he=Q.length>0?h("displayAllowSummaryPartial",{n:Q.length,total:oe,label:N(H.key)}):h("displayAllowSummaryAll",{total:oe});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${H.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${H.key}">${T(he)}</span>
        ${Y?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${H.key}">${T(h("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${H.key}">${T(h("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${H.key}">${T(h("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${H.key}">${T(h("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function N(H){return h(H==="Color"?"displayLabelColor":H==="FontFamily"?"displayLabelFontFamily":H==="Layout"?"displayLabelLayout":"displayLabelOption")}function K(H,Y){if(H.kind!=="slider"&&H.kind!=="size"||!r(H))return"";let Q=L[H.key],oe=Y[1]!=null?Y[1]:Q.min,he=Y[2]!=null?Y[2]:Q.max,ye=_(H.key),be=(Ie,De,Ae,_e)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${T(h(Ie))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${H.key}" data-num-index="${De}" ${_e}
              value="${T(String(Ae))}" />
            ${Q.unit?`<span>${Q.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${be("displayMinAudience",1,oe,`min="${Q.min}" max="${Q.max}" step="${ye}"`)}
        ${be("displayMaxAudience",2,he,`min="${Q.min}" max="${Q.max}" step="${ye}"`)}
        ${H.kind==="size"?`<p class="admin-dsp2-band-note">${T(h("displaySizeBandNote"))}</p>`:be("mlStep","step",ye,'min="0.1" step="0.1"')}
      </div>`}function J(H){let Y=r(H),Q=T(window.AdminUtils.joinList([h(H.labelKey),h("displayColAudience")])),oe=T(h(Y?"displayCustomizable":"displayLocked")),he=H.fixed?`disabled aria-disabled="true" data-fixed-toggle="${H.key}"`:`data-toggle-key="${H.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${Y?"is-on":""}" ${he}
        aria-pressed="${Y?"true":"false"}" aria-label="${Q}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${oe}</span>
      </button>`}function se(H){let Y=$.options&&$.options[H.key]||[!1,"","",""],Q=r(H),oe=H.kind==="color"&&Q?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Q?"is-on":"is-off"} ${H.fixed?"is-fixed":""}" data-row-key="${H.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${T(h(H.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${l(H)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${F(H,Y)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${K(H,Y)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${J(H)}</div>
      </div>${oe}`}function G(){let H=document.getElementById("dsp2-rows");if(H){if(!$.options){H.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):T(h("loading"))}`;return}H.innerHTML=n.map(se).join(""),O(),ne()}}function R(){let H=m("Color");return[...new Set((H.length?H:E).map(Y=>"#"+String(Y).replace(/^#/,"").toUpperCase()).filter(Y=>/^#[0-9A-F]{6}$/.test(Y)))]}function v(H){let Y=H.slice(1).match(/.{2}/g).map(Q=>{let oe=parseInt(Q,16)/255;return oe<=.04045?oe/12.92:((oe+.055)/1.055)**2.4});return Y[0]*.2126+Y[1]*.7152+Y[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function S(H,Y="error"){$.paletteNotice={message:H,type:Y};let Q=document.querySelector("[data-palette-feedback]");Q&&(Q.textContent=H,Q.classList.toggle("is-error",Y==="error"))}function U(H,Y=!0){let Q=document.querySelector("[data-admin-color-palette]"),oe=Q?.querySelector("[data-palette-preview-text]");!oe||!/^#[0-9A-F]{6}$/i.test(H)||($.palettePreview=H.toUpperCase(),oe.style.color=H,Q.querySelector("[data-palette-preview-code]").textContent=H.toUpperCase(),Q.querySelectorAll("[data-palette-preview]").forEach(he=>{let ye=he.dataset.palettePreview===H.toUpperCase();he.setAttribute("aria-pressed",String(ye)),he.closest(".admin-color-palette-chip").classList.toggle("is-previewing",ye)}),Y&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(oe.getAnimations().forEach(he=>he.cancel()),oe.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function O(){let H=document.querySelector("[data-admin-color-palette]");if(!H||!$.options)return;let Y=R(),Q=($.options.ViewerColorPicker||[!0])[0]!==!1,oe=$.paletteBusy?"disabled":"",he=$.palettePreview||Y[0],ye=T($.paletteDraft),be=$.paletteNotice;H.setAttribute("aria-busy",String($.paletteBusy)),H.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${T(h("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${T(h("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${Y.length}</strong><span>${T(h("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${Y.map((Ie,De)=>`<div class="admin-color-palette-chip" style="--palette-color:${Ie};--palette-ink:${v(Ie)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${Ie}"
                aria-label="${T(h("viewerPalettePreviewColor",{color:Ie}))}" aria-pressed="${Ie===he}" ${oe}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(De+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${Ie}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${Ie}" ${Y.length<=1?"disabled":oe}
                aria-label="${T(h("viewerPaletteRemove",{color:Ie}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${T(h("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${T(h("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test($.paletteDraft)?ye:"#38bdf8"}" data-palette-picker ${oe} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${ye}"
                ${$.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${oe} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${Y.length>=64?"disabled":oe}>
                <span aria-hidden="true">\uFF0B</span> ${T(h("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${T(h(Y.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${be?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${be?T(be.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${T(h("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${T(h("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${he}</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${T(h("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${T(h("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${T(h("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Q?"checked":""} ${oe} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${T(h("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,U(he,!1)}async function W(H,Y){if($.paletteBusy)return;let Q=document.querySelector("[data-admin-color-palette]");$.paletteBusy=!0,Q.setAttribute("aria-busy","true"),Q.querySelector("[data-palette-sync-status]").textContent=h("viewerPaletteSaving"),Q.querySelectorAll("input, button").forEach(ye=>{ye.disabled=!0});let oe=await xe("Color",H);$.paletteBusy=!1,$.paletteNotice={type:oe?"success":"error",message:h(oe?"viewerPaletteSaved":"updateFailed")},oe&&Y&&($.palettePreview=Y),O(),(Y&&oe?Q.querySelector(`[data-palette-preview="${Y}"]`):Q.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function Z(H,Y){let Q=$.options&&$.options[H];return Q&&Q[3]!=null?Q[3]:Y}function ne(){let H=document.querySelector("[data-preview-stage]"),Y=document.querySelector("[data-preview-pill='1']"),Q=document.querySelector("[data-preview-pill='2']"),oe=document.querySelector("[data-preview-foot-l]"),he=document.querySelector("[data-preview-foot-r]");if(!H||!Y||!Q||!$.options)return;let ye=Number(Z("FontSize",32)),be=Number(Z("Opacity",92)),Ie=Number(Z("Speed",1)),De="#"+String(t("Color")||Z("Color","7DD3FC")).replace(/^#/,""),Ae=String(t("FontFamily")||Z("FontFamily","NotoSansTC")),_e=String(Z("Layout","scroll")),Pe=Math.min(ye,36),Oe=Math.max(0,Math.min(100,be))/100,He=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=He.textStroke?Math.max(0,Math.min(6,Number(He.strokeWidth)||0)):0,Xe=/^#[0-9a-fA-F]{3,8}$/.test(String(He.strokeColor||""))?He.strokeColor:"#000000",tt=He.textShadow?Math.max(0,Math.min(40,Number(He.shadowBlur)||0)):0;Y.style.fontSize=Pe+"px",Y.style.color=De,Y.style.opacity=Oe.toFixed(2),Y.style.fontFamily=Ae+", system-ui, sans-serif",Y.style.webkitTextStroke=Ge?`${Ge}px ${Xe}`:"",Y.style.paintOrder=Ge?"stroke fill":"",Y.style.textShadow=tt?`0 0 ${tt}px ${De}`:"none",Q.style.fontSize=(Pe*.78).toFixed(0)+"px",Q.style.opacity=(Oe*.9).toFixed(2),Q.style.fontFamily=Ae+", system-ui, sans-serif",H.dataset.layout=_e,oe&&(oe.textContent=window.AdminUtils.joinList([e(_e),ye+"px",(+Ie).toFixed(1)+"\xD7"])),he&&(he.textContent=h("displayOpacitySuffix",{n:Math.round(be)}))}let re=["Color","ViewerColorPicker","FontFamily"];function me(H){re.includes(H)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function ge(H,Y){try{let Q=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:H,enabled:!!Y})});if(!Q.ok)throw new Error("toggle "+Q.status);Array.isArray($.options[H])||($.options[H]=[!1,"","",""]),$.options[H][0]=!!Y,Y||delete $.allowlistEdit[H],G(),me(H),H==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${H}"]`)?.focus({preventScroll:!0});let oe=n.find(ye=>ye.key===H),he=H==="ViewerColorPicker"?h("viewerPaletteAllowPicker"):oe?h(oe.labelKey):H;window.showToast&&window.showToast(`${he} ${h("settingsUpdated")}`,!0)}catch(Q){console.warn("[admin-display] toggle failed:",Q),window.showToast&&window.showToast(h("updateFailed"),!1),await X(),G()}}async function Le(H,Y,Q){try{let oe=Q;if(H==="Color"){let ye=String(oe).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(ye)){window.showToast&&window.showToast(h("colorFormatError"),!1);return}oe=ye.toUpperCase()}else if(H==="Opacity"||H==="FontSize"||H==="Speed"){oe=H==="Speed"?parseFloat(oe):parseInt(oe,10);let ye=L[H];if(Number.isNaN(oe)||ye&&(oe<ye.min||oe>ye.max)){window.showToast&&window.showToast(`${H} ${ye.min}\u2013${ye.max}`,!1);return}}let he=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:H,value:oe,index:Y})});if(!he.ok)throw new Error("update "+he.status);Array.isArray($.options[H])||($.options[H]=[!1,"","",""]),$.options[H][Y]=oe,Me(H),ne(),me(H)}catch(oe){console.warn("[admin-display] update failed:",oe),window.showToast&&window.showToast(h("updateFailed"),!1)}}async function xe(H,Y){try{let Q=await window.csrfFetch(`/admin/options/${encodeURIComponent(H)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:Y})});if(!Q.ok)throw new Error("allowlist "+Q.status);let oe=await Q.json().catch(()=>({}));oe&&Array.isArray(oe.option)?$.options[H]=oe.option:Array.isArray($.options[H])&&($.options[H][1]=Y.slice()),Me(H),ne(),me(H);let he=b(H).length||0,ye=H==="Color"?h("settingsUpdated"):Y.length>0?h("displayAllowlistToastPartial",{key:H,n:Y.length,total:he}):h("displayAllowlistToastAll",{key:H});return H!=="Color"&&window.showToast&&window.showToast(ye,!0),!0}catch(Q){return console.warn("[admin-display] allowlist failed:",Q),H!=="Color"&&window.showToast&&window.showToast(h("updateFailed"),!1),!1}}function Me(H){let Y=document.querySelector(`#${d} [data-row-key="${H}"]`);if(!Y||!$.options)return;let Q=n.find(be=>be.key===H);if(!Q)return;let oe=$.options[H]||[!1,"","",""],he=oe[3],ye=Y.querySelector("[data-row-badges]");if(ye&&(ye.innerHTML=l(Q)),k(H)||Q.kind==="theme"){let be=Y.querySelector("[data-picker-host]");be&&(be.innerHTML=F(Q,oe));return}if(H==="FontSize"){Y.querySelectorAll(`[data-chip-key="${H}"]`).forEach(Ie=>{let De=String(Ie.getAttribute("data-chip-value"))===String(he??"");Ie.classList.toggle("is-active",De),Ie.setAttribute("aria-pressed",De?"true":"false")});let be=Y.querySelector("[data-band-host]");be&&!be.contains(document.activeElement)&&(be.innerHTML=K(Q,oe))}if(Q.kind==="slider"){let be=L[H],Ie=Number(he??be.min),De=(Ie-be.min)/Math.max(1e-6,be.max-be.min)*100,Ae=Y.querySelector(".admin-dsp2-slider-fill"),_e=Y.querySelector(".admin-dsp2-slider-thumb");Ae&&(Ae.style.width=De.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${De.toFixed(2)}% - 8px)`);let Pe=Y.querySelector(".admin-dsp2-range");Pe&&document.activeElement!==Pe&&(Pe.value=String(Ie));let Oe=Y.querySelector(".admin-dsp2-num");Oe&&document.activeElement!==Oe&&(Oe.value=String(Ie));let He=Y.querySelector("[data-band-host]");He&&!He.contains(document.activeElement)&&(He.innerHTML=K(Q,oe))}}async function X(){try{let H=await fetch("/get_settings",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);$.options=await H.json()}catch(H){console.warn("[admin-display] /get_settings failed:",H),$.options=$.options||{}}}async function ie(){try{let H=await fetch("/fonts",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);let Y=await H.json();$.fonts=Array.isArray(Y)?Y:Y.fonts||[],window.AdminThemes?.setFontOptions?.($.fonts)}catch{$.fonts=["NotoSansTC","Inter"]}}let ce=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],de=["Color","FontFamily","Layout"];function ve(){let H=window.DANMU_CONFIG?.settingDefaults||{},Y=window.DANMU_CONFIG?.settingRanges||{},Q=[];for(let oe of ce){let he=H[oe];if(!Array.isArray(he)||he.length<4)return null;if(Q.push({url:"/admin/Set",body:{key:oe,enabled:!!he[0]}}),de.includes(oe)){if(he[3]!==""&&he[3]!=null){let ye=oe==="Color"?String(he[3]).replace(/^#/,"").toUpperCase():he[3];Q.push({url:"/admin/update",body:{type:oe,value:ye,index:3}})}}else{let ye=Y[oe];if(!ye)return null;let be=Ie=>Math.min(ye.max,Math.max(ye.min,Number(Ie)));Q.push({url:"/admin/update",body:{type:oe,value:ye.min,index:1}}),Q.push({url:"/admin/update",body:{type:oe,value:ye.max,index:2}}),Q.push({url:"/admin/update",body:{type:oe,value:be(he[3]),index:3}})}}return Q}async function pe(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:h("displayRevertConfirmTitle"),subtitle:h("cfmSubRevertDefaults"),severity:"danger",body:h("displayRevertConfirm"),confirmLabel:h("displayDeployRevert")}))return;let Y=!1;try{let Q=ve();if(!Q)throw new Error("server defaults unavailable");for(let oe of Q){let he=await window.csrfFetch(oe.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(oe.body)});if(!he||!he.ok)throw new Error(`${oe.url} ${he?he.status:"?"}`)}}catch(Q){Y=!0,console.warn("[admin-display] revert failed:",Q)}await X(),G(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(h(Y?"updateFailed":"displayRevertDone"),!Y)}function we(H){H.addEventListener("click",Y=>{let Q=Y.target.closest("[data-palette-preview]");if(Q){U(Q.dataset.palettePreview);return}let oe=Y.target.closest("[data-palette-remove]");if(oe){let Ae=R();if(Ae.length>1){let _e=Ae.filter(Pe=>Pe!==oe.dataset.paletteRemove);W(_e,_e.includes($.palettePreview)?$.palettePreview:_e[0])}return}if(Y.target.closest("[data-palette-add]")){let Ae=H.querySelector("[data-palette-hex]"),_e=String(Ae.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(_e)){$.paletteInvalid=!0,Ae.setAttribute("aria-invalid","true"),S(h("colorFormatError"));return}let Pe=R();if(Pe.includes("#"+_e)){S(h("viewerPaletteDuplicate"));return}Pe.length<64&&W([...Pe,"#"+_e],"#"+_e);return}let he=Y.target.closest("[data-toggle-key]");if(he){let Ae=he.getAttribute("data-toggle-key"),_e=!!($.options[Ae]||[])[0];ge(Ae,!_e);return}let ye=Y.target.closest("[data-theme-opt]");if(ye){let Ae=ye.closest("[data-theme-seg]");Ae&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(Ae.getAttribute("data-theme-seg"),ye.getAttribute("data-theme-opt"));return}let be=Y.target.closest("[data-allow-action]");if(be){let Ae=be.getAttribute("data-allow-action"),_e=be.getAttribute("data-allow-key");if(!_e)return;if(Ae==="edit"){let Pe=m(_e).map(Oe=>u(_e,Oe));$.allowlistEdit[_e]=new Set(Pe.length?Pe:b(_e)),Me(_e);return}if(Ae==="cancel"){delete $.allowlistEdit[_e],Me(_e);return}if(Ae==="clear"){delete $.allowlistEdit[_e],xe(_e,[]);return}if(Ae==="apply"){let Pe=$.allowlistEdit[_e]||new Set,Oe=b(_e),He=Array.from(Pe),Ge=Oe.length>0&&He.length===Oe.length&&Oe.every(Xe=>Pe.has(Xe));delete $.allowlistEdit[_e],xe(_e,Ge?[]:He);return}}let Ie=Y.target.closest("[data-allow-key][data-allow-value]");if(Ie){let Ae=Ie.getAttribute("data-allow-key"),_e=$.allowlistEdit[Ae];if(_e){let Pe=u(Ae,Ie.getAttribute("data-allow-value"));_e.has(Pe)?_e.delete(Pe):_e.add(Pe),Me(Ae)}return}let De=Y.target.closest("[data-chip-key]");if(De){let Ae=De.getAttribute("data-chip-key"),_e=De.getAttribute("data-chip-value");H.querySelectorAll(`[data-chip-key="${Ae}"]`).forEach(Pe=>Pe.classList.remove("is-active")),De.classList.add("is-active"),Le(Ae,3,_e);return}if(Y.target.closest("#dsp2-revert")){pe();return}}),H.addEventListener("keydown",Y=>{Y.key==="Enter"&&Y.target.matches("[data-palette-hex]")&&!Y.isComposing&&(Y.preventDefault(),H.querySelector("[data-palette-add]")?.click())}),H.addEventListener("change",Y=>{let Q=Y.target;if(!Q)return;if(Q.matches("[data-viewer-color-picker]")){Q.disabled=!0,ge("ViewerColorPicker",Q.checked);return}if(Q.closest("[data-vi-toggle]")){Te({enabled:Q.checked});return}if(Q.closest("[data-vi-ext]")){let Ie=Array.from(H.querySelectorAll("[data-vi-ext]")).filter(De=>De.checked).map(De=>De.getAttribute("data-vi-ext"));Te({extensions:Ie});return}if(Q.id==="viewer-images-hosts"){Te({hosts:Q.value.split(/[\s,]+/).filter(Boolean)});return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){Le(Q.getAttribute("data-range-key"),3,Q.value);return}let oe=Q.getAttribute("data-num-key");if(!oe)return;let he=Q.getAttribute("data-num-index");if(he==="step"){x(oe,Q.value);let Ie=Q.closest("[data-row-key]"),De=n.find(_e=>_e.key===oe),Ae=Ie&&Ie.querySelector("[data-band-host]");Ae&&De&&(Ae.innerHTML=K(De,$.options[oe]||[])),Me(oe);return}let ye=parseInt(he,10);if(Number.isNaN(ye))return;let be=Q.value;oe==="Color"&&(be=String(be).replace(/^#/,"").toUpperCase()),Le(oe,ye,be)}),H.addEventListener("input",Y=>{let Q=Y.target;if(Q){if(Q.matches("[data-palette-picker]")){$.paletteDraft=Q.value.toUpperCase(),$.paletteInvalid=!1;let oe=H.querySelector("[data-palette-hex]");oe.value=$.paletteDraft,oe.removeAttribute("aria-invalid"),S("","success"),U($.paletteDraft);return}if(Q.matches("[data-palette-hex]")){$.paletteDraft=Q.value,$.paletteInvalid=!1;let oe=Q.value.replace(/^#/,"");Q.removeAttribute("aria-invalid"),S("","success"),/^[0-9a-fA-F]{6}$/.test(oe)&&(H.querySelector("[data-palette-picker]").value="#"+oe,U("#"+oe));return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){let oe=Q.getAttribute("data-range-key"),he=L[oe],ye=Number(Q.value),be=(ye-he.min)/Math.max(1e-6,he.max-he.min)*100,Ie=Q.closest("[data-row-key]");if(Ie){let De=Ie.querySelector(".admin-dsp2-slider-fill"),Ae=Ie.querySelector(".admin-dsp2-slider-thumb");De&&(De.style.width=be.toFixed(2)+"%"),Ae&&(Ae.style.left=`calc(${be.toFixed(2)}% - 8px)`);let _e=Ie.querySelector(".admin-dsp2-num");_e&&(_e.value=String(ye))}Array.isArray($.options[oe])&&($.options[oe][3]=ye),ne();return}if(Q.classList&&Q.classList.contains("admin-dsp2-num")){let oe=Q.getAttribute("data-num-key"),he=parseInt(Q.getAttribute("data-num-index"),10);if(Number.isNaN(he)||!Array.isArray($.options[oe]))return;$.options[oe][he]=Q.type==="number"?Number(Q.value):Q.value,ne()}}})}function Ce(H){H.addEventListener("click",Y=>{let Q=Y.target.closest("[data-dl-step]");if(Q){let he=Q.closest("[data-dl-stepper]");if(!he)return;let ye=he.getAttribute("data-dl-stepper"),be=Number(je[ye]??0);Fe(ye,be+Number(Q.getAttribute("data-dl-step")));return}let oe=Y.target.closest("[data-dl-opt]");if(oe){let he=oe.closest("[data-dl-seg]");if(!he)return;let ye=he.getAttribute("data-dl-seg"),be=oe.getAttribute("data-dl-opt");Fe(ye,["safe_area","poll_vote_opacity"].indexOf(ye)!==-1?Number(be):be)}}),H.addEventListener("change",Y=>{let Q=Y.target.closest("[data-dl-toggle]");if(Q){Fe(Q.getAttribute("data-dl-toggle"),Q.checked);return}let oe=Y.target.closest("[data-dl-range]");oe&&Fe(oe.getAttribute("data-dl-range"),Number(oe.value))}),H.addEventListener("input",Y=>{let Q=Y.target.closest("[data-dl-range]");if(!Q)return;let oe=Q.getAttribute("data-dl-range"),he=H.querySelector(`[data-dl-value="${oe}"]`);he&&(he.textContent=Q.value+"%")})}let Be=null,ee=null,te={},ue=0,le="",Ee=H=>(H&&H.hosts||[]).join(`
`);function $e(){return Object.assign({},Be||{},ee||{},te)}function D(){let H=document.getElementById(d);if(!H||!Be)return;let Y=$e(),Q=H.querySelector("[data-vi-toggle]");Q&&(Q.checked=!!Y.enabled),z(H,!!Y.enabled);let oe=H.querySelector("#viewer-images-hosts"),he=ee&&"hosts"in ee||"hosts"in te;oe&&!he&&document.activeElement!==oe&&oe.value===le&&(oe.value=Ee(Be),le=oe.value);let ye=Y.extensions||[];H.querySelectorAll("[data-vi-ext]").forEach(be=>{be.checked=ye.indexOf(be.getAttribute("data-vi-ext"))!==-1})}function z(H,Y){H.querySelectorAll("[data-vi-row]").forEach(Q=>{Q.style.display=Y?"":"none"})}async function V(H){try{let Y=await H(),Q=null;try{Q=await Y.json()}catch{Q=null}return{ok:!!(Y.ok&&Q),body:Q}}catch(Y){return console.warn("[admin-display] viewer-images request failed:",Y),{ok:!1,body:null}}}async function ae(){let H=ue,Y=await V(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Q=!ee&&!Object.keys(te).length;Y.ok&&Q&&H===ue&&(Be=Y.body,D())}function fe(H){let Y=H&&H.code;return Y==="invalid_host"?h("viErrInvalidHost",{host:String(H.detail||"")}):Y==="too_many_hosts"?h("viErrTooManyHosts",{max:H.max}):h("updateFailed")}function Te(H){ue+=1;let Y=document.getElementById("viewer-images-hosts");if("hosts"in H&&Y&&(le=Y.value),"enabled"in H){let Q=document.getElementById(d);Q&&z(Q,!!H.enabled)}Object.assign(te,H),ee||Ne()}async function Ne(){if(ee||!Object.keys(te).length)return;let H=te;te={},ee=H;let Y=await V(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)}));if(ee=null,Y.ok){Be=Y.body,D(),Ne();return}let Q=te;te={},window.showToast&&window.showToast(fe(Y.body),!1),("hosts"in H||"hosts"in Q)&&(le=null),D(),ae()}let je={};function Re(){let H=document.getElementById(p);H&&Object.entries(je).forEach(([Y,Q])=>{let oe=H.querySelector(`[data-dl-value="${Y}"]`);oe&&(oe.textContent=Y==="max_tracks"?Number(Q)===0?h("dlMaxTracksAuto"):String(Q):String(Q)+"%");let he=H.querySelector(`[data-dl-range="${Y}"]`);he&&document.activeElement!==he&&(he.value=String(Q));let ye=H.querySelector(`[data-dl-toggle="${Y}"]`);ye&&(ye.checked=!!Q);let be=H.querySelector(`[data-dl-seg="${Y}"]`);be&&be.querySelectorAll("[data-dl-opt]").forEach(Ie=>{let De=Ie.getAttribute("data-dl-opt")===String(Q);Ie.classList.toggle("is-active",De),Ie.setAttribute("aria-pressed",De?"true":"false")})})}async function qe(){try{let H=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);je=await H.json(),Re()}catch(H){let Y=document.getElementById(p);Y&&delete Y.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",H)}}async function Fe(H,Y){let Q=je[H];je[H]=Y,Re();try{let oe=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[H]:Y})});if(!oe.ok)throw new Error("display-layer "+oe.status);je=await oe.json(),Re()}catch(oe){je[H]=Q,Re(),console.warn("[admin-display] display-layer update failed:",oe),window.showToast&&window.showToast(h("updateFailed"),!1)}}let Ue=!1;async function Ke(){let H=document.getElementById("sec-viewer-config-limits");if(!H||Ue)return;Ue=!0;let Y=(Q,oe)=>{let he=H.querySelector(Q);he&&(he.textContent=oe==null?"\u2014":String(oe))};try{let Q=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Q.ok)return;let oe=await Q.json(),he=oe.rate_limits&&oe.rate_limits.fire||{},ye=oe.rate_limits&&oe.rate_limits.totals||{},be=Math.max(1,(oe.server_time||0)-(oe.server_started_at||0)),Ie=(he.hits||0)/be;Y("[data-vc-avg-rate]",Ie.toFixed(2)+"/s"),Y("[data-vc-throttled]",he.violations||0),Y("[data-vc-blocked]",ye.locked_sources||0)}catch{}finally{Ue=!1}}function Je(){M.forEach(H=>{let Y=document.getElementById(H);Y&&Y.setAttribute("data-admin-ui-replaced","1")})}function ze(){let H=null;w.forEach(Y=>{let Q=document.getElementById(Y);Q&&(H&&H.parentElement===Q.parentElement&&H.nextElementSibling!==Q&&H.after(Q),H=Q)})}let Ve=null;function We(){let H=window.ServerI18n&&window.ServerI18n.currentLang;if(!H||H===Ve)return;let Y=Ve===null;if(Ve=H,Y)return;let Q=document.createElement("div"),oe=document.getElementById(d);oe&&(Q.innerHTML=a(),oe.replaceChildren(...Q.firstElementChild.childNodes),G(),le="",D());let he=document.getElementById(p);if(he){let ye=he.open;Q.innerHTML=i(),he.replaceChildren(...Q.firstElementChild.childNodes),he.open=ye,Re()}}function Qe(){if(document.getElementById(o))return;let H=document.getElementById("settings-grid");if(!H)return;function Y(oe,he,ye,be,Ie,De){let Ae=De?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+oe+'</div></div><div class="admin-vc-limit-row__value" style="color:'+Ae+'">'+ye+'<span class="admin-vc-limit-row__unit">'+(be||"")+"</span></div>"+(Ie?'<div class="admin-vc-limit-row__hint">'+Ie+"</div>":"")+"</div>"}let Q=document.createElement("details");Q.id=o,Q.className="admin-dsp2-fold lg:col-span-2",Q.innerHTML='<summary class="admin-ui-page-title">'+T(h("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+Y(T(h("displayMsgLenLabel")),"","<span data-vc-msg-len>100</span>",T(h("displayMsgLenUnit")),T(h("displayMsgLenHint")))+Y(T(h("displayNickLenLabel")),"","<span data-vc-nick-len>12</span>",T(h("displayNickLenUnit")),T(h("displayNickLenHint")))+Y(T(h("displayDedupLabel")),"",T(h("displayDedupValue")),"",T(h("displayDedupHint")))+Y(T(h("displayProfanityLabel")),"",T(h("displayProfanityDefaultValue")),"",T(h("displayProfanityHint")))+'</div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+T(h("displayStatSinceStart"))+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(h("displayStatAvgRate"))+'</span><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(h("displayStatThrottled"))+'</span><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-label">'+T(h("displayStatLockedNow"))+'</span><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/history/audit" class="admin-vc-limit-status__detail">'+T(h("displayAuditLogLink"))+"</a></div></div>",H.appendChild(Q),ze()}let Ye=!1;function Ze(H){let Y=document.getElementById("settings-grid");if(!Y)return;let Q=H==="viewer"&&!Ye;if(Ye=H==="viewer",!(!Ye&&H!=="overlay")){if(We(),document.getElementById(p)||(Y.insertAdjacentHTML("beforeend",i()),Ce(document.getElementById(p))),H==="overlay"){let oe=document.getElementById(p);oe.dataset.loaded||(oe.dataset.loaded="1",qe());return}!Q&&document.getElementById(d)||(document.getElementById(d)||(Y.insertAdjacentHTML("beforeend",a()),we(document.getElementById(d)),Qe(),Je(),ae()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),ze(),Ke(),Promise.all([X(),ie()]).then(G))}}function et(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:Y})=>Ze(Y.route)),document.addEventListener("admin-undo-applied",({detail:Y})=>{let Q=Y&&Y.area;Q==="style"?Promise.all([X(),ie()]).then(G):Q==="viewer-images"?ae():Q==="display-layer"&&qe()}),document.addEventListener("admin-themes-changed",()=>{Me("stroke"),Me("shadow"),Me("Color"),Me("FontFamily"),ne()});let H=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&Ze(H?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",et):et()})()});var At=Se(()=>{(function(){"use strict";let d=window.AdminUtils.escapeHtml;function p(){return`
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
                                         aria-label="${d(ServerI18n.t("adminSearchHint"))}"
                                         title="${d(ServerI18n.t("adminSearchHint"))} \u2318K">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/></svg>
                                    </button>
                                    <!-- \u8A2D\u8A08\u7A3F 15 \xB7 HD1\uFF1A\u8AAA\u660E\u62BD\u5C5C\u7531\u300C?\u300D\u6309\u9215\u958B\u3002
                                         \u5728\u9019\u4E4B\u524D\u62BD\u5C5C\u53EA\u6709\u9375\u76E4\uFF08F1\uFF09\u80FD\u958B\uFF0C\u7B49\u65BC\u5C0D\u6ED1\u9F20\u4F7F\u7528\u8005
                                         \u4E0D\u5B58\u5728\u3002\u9375\u76E4\u7684 ? \u5DF2\u6539\u6210\u53EB\u300C\u5FEB\u901F\u9375\u4E00\u89BD\u300D\uFF08KS1\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${d(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${d(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4M12 17h.01"/></svg>
                                    </button>
                                    <!-- \u8AA0\u5BE6\u7684\u72C0\u614B\u71C8\uFF0B\u6377\u5F91\uFF1A\u5B83\u662F\u5C0E\u822A\uFF08\u524D\u5F80\u986F\u793A\u5C64\u9801\uFF09\uFF0C
                                         \u4E0D\u662F\u958B\u95DC\u3002 -->
                                    <button class="admin-dash-broadcast" type="button" aria-live="polite"
                                        title="${d(ServerI18n.t("adminRouteTitle_overlay"))}" data-i18n-title="adminRouteTitle_overlay" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        <span data-i18n="adminRouteTitle_overlay">${d(ServerI18n.t("adminRouteTitle_overlay"))}</span> <span data-overlay-pill-state>\u2014</span>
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
                                                data-i18n="loading">${d(ServerI18n.t("loading"))}</button>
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
                `}window.AdminShell={html:p}})()});var Ct=Se(()=>{document.addEventListener("DOMContentLoaded",()=>{function d(){let k=document.querySelector('meta[name="csrf-token"]');return k&&k.content||""}let o=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function w(k,m={}){let b={credentials:"same-origin",...m},u=new Headers(m.headers||{});return u.set("X-CSRF-Token",d()),b.headers=u,fetch(k,b)}window.csrfFetch=w;let M=5e3,T={at:0,data:null,promise:null};function C(){return T.data&&Date.now()-T.at<M}function L(){return C()?Promise.resolve(T.data):(T.promise||(T.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(k=>k.ok?k.json():null).then(k=>(k&&(T.data=k,T.at=Date.now()),T.promise=null,k)).catch(()=>(T.promise=null,null))),T.promise)}function j(k){if(!C())return null;let m=T.data[k];return m&&typeof m=="object"&&"_error"in m?null:m}window.__danmuAdminBootstrap={prime:L,get:j},L();let E={};var I=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:L,bootstrapSection:j};async function y(){try{let k=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("get_settings "+k.status);E=await k.json()}catch(k){console.error("Get settings failed:",k),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let h=document.getElementById("app-container"),q=(k,m=500)=>"requestIdleCallback"in window?window.requestIdleCallback(k,{timeout:m}):setTimeout(k,m);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=h,window.__adminCtx.getSettings=()=>E;function _(){h&&(h.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${I(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function x(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():_()}function $(){h.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),E),P(),q(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function P(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let k=document.querySelector("[data-open-help]");k&&k.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let m=document.querySelector("[data-open-palette]");if(m){let u=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};m.addEventListener("click",u),m.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),u())})}let b=document.getElementById("logoutButton");b&&b.addEventListener("click",async()=>{try{let u=await w("/logout",{method:"POST"});u.redirected&&(window.location.href=u.url),showToast(ServerI18n.t("logoutSuccess"))}catch(u){console.error("Logout Failed:",u),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function A(){if(o.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await y(),$()}else x();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}A()},{once:!0})});var Bt=Se(()=>{(function(){"use strict";let w=n=>n.ok?n.json():Promise.reject(new Error("HTTP "+n.status)),M=n=>fetch(n,{credentials:"same-origin"}).then(w),T=[{id:"style",labelKey:"undoAreaStyle",match:(n,e)=>n==="POST"&&(e==="/admin/Set"||e==="/admin/update"||/^\/admin\/options\/[^/]+\/allowlist$/.test(e)),snapshot:()=>M("/get_settings"),changedKeys:(n,e)=>Object.keys(n).filter(c=>JSON.stringify(n[c])!==JSON.stringify(e[c])),restore:(n,e,c)=>{let r={};return(c||Object.keys(n)).forEach(f=>{f in n&&(r[f]=n[f])}),e("/admin/settings/restore","POST",r)},remount:!0},{id:"viewer-images",labelKey:"undoAreaViewerImages",match:(n,e)=>n==="PATCH"&&e==="/admin/viewer-images",snapshot:()=>M("/admin/viewer-images").then(n=>({enabled:n.enabled,hosts:n.hosts,extensions:n.extensions})),restore:(n,e)=>e("/admin/viewer-images","PATCH",n)},{id:"display-layer",labelKey:"undoAreaDisplayLayer",match:(n,e)=>n==="PATCH"&&e==="/admin/display-layer",snapshot:()=>M("/admin/display-layer"),restore:(n,e)=>e("/admin/display-layer","PATCH",n)},{id:"theme",labelKey:"undoAreaTheme",match:(n,e)=>n==="POST"&&e==="/admin/themes/active",snapshot:()=>M("/admin/themes").then(n=>({name:n.active})),restore:(n,e)=>e("/admin/themes/active","POST",n),after:()=>window.AdminThemes?.refresh?.()},{id:"plugin-settings",labelKey:"undoAreaPluginSettings",match:(n,e)=>n==="POST"&&/^\/admin\/plugins\/[^/]+\/settings$/.test(e),snapshot:n=>M(n).then(e=>({url:n,values:e.values})),scope:n=>n.url,changedKeys:(n,e)=>Object.keys(n.values||{}).filter(c=>JSON.stringify(n.values[c])!==JSON.stringify((e.values||{})[c])),restore:(n,e)=>e(n.url,"POST",{values:n.values})}],C=[],L=!1,j=Promise.resolve(),E=null,I=null,y=0;function h(n){try{return new URL(n,window.location.origin).pathname}catch{return""}}function q(n,e){let c=String(n||"GET").toUpperCase(),r=h(e);return T.find(f=>f.match(c,r))||null}function _(n,e,c,r){return!!n&&n.domain.id===e&&(n.scope||"")===(r||"")&&c-n.at<2e3}function x(n,e,c){let r=Date.now(),f=C[C.length-1],t=n.scope?n.scope(e):"";_(f,n.id,r,t)?(f.at=r,f.keys&&c?c.forEach(s=>{f.keys.includes(s)||f.keys.push(s)}):f.keys=null):(C.push({domain:n,snapshot:e,keys:c,scope:t,at:r}),C.length>20&&C.shift()),k(ServerI18n.t("undoChanged",{area:ServerI18n.t(n.labelKey)}))}function $(n,e,c){return E(n,{method:e,headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}).then(r=>{if(!r.ok){let f=new Error("HTTP "+r.status);throw f.status=r.status,f}return r})}function P(n){if(document.dispatchEvent(new CustomEvent("admin-undo-applied",{detail:{area:n.id}})),n.remount){let e=document.querySelector(".admin-dash-grid"),c=e?.dataset.activeRoute;c&&document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:c,leaf:e.dataset.activeLeaf||null}}))}n.after?.()}async function A(){if(L)return!1;let n=C.pop();if(!n)return window.showToast?.(ServerI18n.t("undoNothing"),!0),!1;let e=ServerI18n.t(n.domain.labelKey);L=!0;let c=j.then(()=>n.domain.restore(n.snapshot,$,n.keys));j=c.catch(()=>{});try{return await c,P(n.domain),m(),window.showToast?.(ServerI18n.t("undoDone",{area:e}),!0),!0}catch(r){return r&&r.status>=400&&r.status<500||C.push(n),window.showToast?.(ServerI18n.t("undoFailed",{area:e}),!1),!1}finally{L=!1}}function k(n){if(!I){I=document.createElement("div"),I.className="admin-undo-bar",I.setAttribute("role","status"),I.setAttribute("aria-live","polite"),I.innerHTML='<span class="admin-undo-bar-text"></span><button type="button" class="admin-undo-bar-btn"></button>',I.querySelector("button").addEventListener("click",()=>A());let c=()=>clearTimeout(y),r=()=>{clearTimeout(y),y=setTimeout(m,6e3)};I.addEventListener("mouseenter",c),I.addEventListener("focusin",c),I.addEventListener("mouseleave",r),I.addEventListener("focusout",r),document.body.appendChild(I)}I.querySelector(".admin-undo-bar-text").textContent=n;let e=I.querySelector("button");e.textContent=ServerI18n.t("undoAction"),e.setAttribute("aria-keyshortcuts","Meta+Z Control+Z"),I.hidden=!1,clearTimeout(y),y=setTimeout(m,6e3)}function m(){clearTimeout(y),I&&(I.hidden=!0)}function b(n){if(!n)return!1;if(n.isContentEditable)return!0;let e=n.tagName;return e==="TEXTAREA"||e==="SELECT"?!0:e!=="INPUT"?!1:!["checkbox","radio","button","submit","range","color"].includes(n.type)}function u(){return[...document.querySelectorAll('.admin-hud-modal[role="dialog"], [role="dialog"][aria-modal="true"]')].some(n=>n.getClientRects().length>0)}function a(n){n.key!=="z"&&n.key!=="Z"||!(n.metaKey||n.ctrlKey)||n.shiftKey||n.altKey||b(n.target)||u()||(n.preventDefault(),A())}function i(){E||typeof window.csrfFetch!="function"||(E=window.csrfFetch,window.csrfFetch=function(n,e){let c=q(e&&e.method,n);if(!c)return E.apply(this,arguments);let r=this,f=arguments,t=j.then(async()=>{let s=null;try{s=await c.snapshot(n)}catch{}let l=await E.apply(r,f);if(l&&l.ok&&s){let g=null;if(c.changedKeys)try{g=c.changedKeys(s,await c.snapshot(n))}catch{g=null}(!g||g.length)&&x(c,s,g)}return l});return j=t.catch(()=>{}),t},document.addEventListener("keydown",a))}window.AdminUndo={undo:A,domainFor:q,shouldCoalesce:_,size:()=>C.length},document.readyState==="complete"?i():(document.addEventListener("DOMContentLoaded",i),window.addEventListener("load",i))})()});var Ft=Se(()=>{(function(){"use strict";var d=null,p=null;function o(I){return window.csrfFetch("/admin/poll/"+I,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:p})})}async function w(){var I=(document.getElementById("pollQuestion")?.value||"").trim(),y=document.querySelectorAll(".poll-option-input"),h=Array.from(y).map(function(x){return x.value.trim()}).filter(Boolean);if(!I){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(h.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var q=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:I,options:h})}),_=await q.json();if(!q.ok){window.showToast(_.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),j(_),C()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function M(){try{var I=await o("end"),y=await I.json();if(!I.ok){window.showToast(y.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),j(y),d&&(clearInterval(d),d=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function T(){try{var I=await o("reset"),y=await I.json();if(!I.ok){window.showToast(y.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),j(y),d&&(clearInterval(d),d=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function C(){d&&(clearInterval(d),d=null);var I=async function(){try{var y=await fetch("/admin/poll/status",{credentials:"same-origin"});if(y.ok){var h=await y.json(),q=document.getElementById("sec-polls");h.active&&q&&q.dispatchEvent(new CustomEvent("admin-poll-active",{detail:h})),q?.dataset.pollView==="builder"&&j(h),(h.state!=="active"||q?.dataset.pollView==="live")&&d&&(clearInterval(d),d=null)}}catch{}};I(),d=setInterval(I,2e3)}function L(){var I=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var y=document.querySelector('#sec-polls [data-poll-action="add"]');y&&y.click()},extra:`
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
      </div>`});return I.dataset.emptyKind="poll",I}function j(I){p=I?.poll_id??null;var y=document.getElementById("pollStatusDisplay");if(y){if(y.textContent="",!I||I.state==="idle"){y.appendChild(L());return}var h=I.total_votes||0,q=Math.max(1,...I.options.map(function(m){return m.count})),_=document.createElement("div");_.className="admin-poll-status-card";var x=document.createElement("div");x.className="admin-poll-status-header";var $=document.createElement("span");$.className="admin-poll-status-dot"+(I.state==="active"?" is-active":" is-ended"),x.appendChild($);var P=document.createElement("span");P.className="admin-poll-status-question",P.textContent=I.question||"",x.appendChild(P);var A=document.createElement("span");A.className="admin-poll-status-state",A.textContent=I.state,x.appendChild(A),_.appendChild(x),I.options.forEach(function(m){var b=document.createElement("div");b.className="admin-poll-status-row";var u=document.createElement("div");u.className="admin-poll-status-label";var a=document.createElement("span"),i=document.createElement("b");i.textContent=m.key+".",a.appendChild(i),a.appendChild(document.createTextNode(" "+m.text));var n=document.createElement("span");n.textContent=m.count+" ("+m.percentage+"%)",u.appendChild(a),u.appendChild(n);var e=document.createElement("div");e.className="admin-poll-status-bar";var c=document.createElement("div");c.className="admin-poll-status-bar-fill",c.style.width=m.count/q*100+"%",e.appendChild(c),b.appendChild(u),b.appendChild(e),_.appendChild(b)});var k=document.createElement("div");k.className="admin-poll-status-footer",k.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",h),_.appendChild(k),y.appendChild(_)}}function E(){var I=document.getElementById("sec-polls");if(I&&I.dataset.pollLegacyBound!=="1"){I.dataset.pollLegacyBound="1";var y=document.getElementById("pollCreateBtn");y&&y.addEventListener("click",w);var h=document.getElementById("pollEndBtn");h&&h.addEventListener("click",M);var q=document.getElementById("pollResetBtn");q&&q.addEventListener("click",T);var _=document.getElementById("pollAddOptionBtn");_&&_.addEventListener("click",function(){var P=document.getElementById("pollOptionsContainer");if(P){var A=P.querySelectorAll(".poll-option-input").length;if(A>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var k=document.createElement("input");k.type="text",k.className="poll-option-input admin-ui-input",k.placeholder=String.fromCharCode(65+A)+". Option "+(A+1),k.maxLength=100,P.appendChild(k)}});var x=document.getElementById("pollRemoveOptionBtn");x&&x.addEventListener("click",function(){var P=document.getElementById("pollOptionsContainer");if(P){var A=P.querySelectorAll(".poll-option-input");if(A.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}A[A.length-1].remove()}});var $=I;$&&($.addEventListener("toggle",function(){$.open&&C()}),C()),window.addEventListener("beforeunload",function(){d&&(clearInterval(d),d=null)})}}document.addEventListener("admin-poll-ready",E),document.addEventListener("admin-panel-rendered",function(){E()}),document.addEventListener("DOMContentLoaded",function(){E()}),window.addEventListener("hashchange",function(){var I=window.location.hash||"";I.indexOf("/polls")!==-1&&E()})})()});var Dt=Se(()=>{(function(){"use strict";let d="admin-replay-bar";function p(){let w=document.getElementById(d);return w||(document.body?(w=document.createElement("div"),w.id=d,w.className="admin-replay-bar",w.hidden=!0,w.setAttribute("role","status"),w.setAttribute("aria-live","polite"),w.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(w,document.body.firstChild),w):null)}function o(w){let M=p();M&&(M.hidden=!w)}window.AdminReplayBar={ensure:p,setActive:o},document.addEventListener("admin-panel-rendered",p)})()});var Mt=Se(()=>{(function(){"use strict";let d=null;function p(h){window.AdminReplayBar&&window.AdminReplayBar.ensure();let q=document.getElementById("replayPauseBtn"),_=document.getElementById("replayResumeBtn"),x=document.getElementById("replayStopBtn"),$=document.getElementById("replayProgress"),P=(m,b)=>{m&&m.classList.toggle("hidden",!b)},A=h==="playing",k=h==="paused";P(q,A),P(_,k),P(x,A||k),P($,A||k),!A&&!k&&$&&($.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(A||k)}function o(){d&&clearInterval(d),d=setInterval(async()=>{try{let h=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!h.ok)return;let q=await h.json(),_=document.getElementById("replayProgress");_&&(_.textContent=ServerI18n.t("replayingProgress").replace("{sent}",q.sent).replace("{total}",q.total)),p(q.state),q.state==="stopped"&&(clearInterval(d),d=null)}catch{}},500)}async function w(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),p("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function M(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),p("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function T(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),p("stopped"),d&&(clearInterval(d),d=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let C=null,L=null,j=0,E=null;function I(){[["replayPauseBtn",w],["replayResumeBtn",M],["replayStopBtn",T]].forEach(function([q,_]){let x=document.getElementById(q);x&&!x.dataset.replayCtrlsBound&&(x.addEventListener("click",_),x.dataset.replayCtrlsBound="1")})}async function y(){try{let h=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!h.ok)return;let q=await h.json();(q.state==="playing"||q.state==="paused")&&(p(q.state),o())}catch{}}window.AdminReplayControls={notifyStarted:function(){p("playing"),o()}},document.addEventListener("admin-panel-rendered",function(){I(),y()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(I,800)})})()});var Nt=Se(()=>{(function(){"use strict";let d="sec-ratelimit",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(y){return String(y).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},o=(y,h)=>ServerI18n.t(y,h),w=(y,h)=>{typeof showToast=="function"&&showToast(y,h)},M={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},T={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},C=[10,30,60,300,3600];function L(y){return y>=3600&&y%3600===0?o("rlHours",{n:y/3600}):y>60&&y%60===0?o("rlMinutes",{n:y/60}):o("rlSeconds",{n:y})}function j(y){let h=M[y];return`
            <div class="admin-ratelimit-form" data-rl-form="${y}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${o("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${h.targets.map(q=>`<option value="${q}">${p(o(T[q]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${o(h.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${o("rlPer")}</span>
                  <select data-rl-window>
                    ${C.map(q=>`<option value="${q}">${p(L(q))}</option>`).join("")}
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
      <div id="${d}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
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
            <span class="hud-stat-tile-label">${o("ratelimitLoginLabel")}${ServerI18n.t("uiListSep")}${o("ratelimitLockedHint")}</span>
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
      </div>`}function I(y){let h={},q={},_=!1,x=0,$=Array.from(y.querySelectorAll("[data-rl-form]")),P=v=>({target:v.querySelector("[data-rl-target]"),limit:v.querySelector("[data-rl-limit]"),window:v.querySelector("[data-rl-window]"),current:v.querySelector("[data-rl-current]"),barWrap:v.querySelector("[data-rl-bar-wrap]"),bar:v.querySelector("[data-rl-bar]"),spark:v.querySelector("[data-rl-spark]")}),A=v=>o(T[v]||v);function k(v){let S=P(v);S.window.disabled=S.limit.value.trim()!==""&&Number(S.limit.value)===0}function m(v){let S=P(v),U=h[S.target.value];if(U){if(S.limit.min=U.min,S.limit.max=U.max,S.limit.value=U.limit,S.window.querySelectorAll("option[data-rl-custom]").forEach(O=>O.remove()),!S.window.querySelector(`option[value="${U.window}"]`)){let O=document.createElement("option");O.value=String(U.window),O.textContent=L(U.window),O.dataset.rlCustom="1",S.window.appendChild(O)}S.window.value=String(U.window),k(v)}}function b(v){let S=P(v),U=q[S.target.value],O=U&&U.hits||0,W=U&&U.violations||0;S.current.textContent=U?o("ratelimitHitsViolations",{hits:O.toLocaleString(),viol:W.toLocaleString()}):"\u2014",S.barWrap.hidden=O+W===0,S.bar.style.width=O+W===0?"0":(W/(O+W)*100).toFixed(1)+"%",u(S.spark,U&&(U.bucket_history||U.history))}function u(v,S){if(!v)return;let U=96,O=24,W=Array.isArray(S)&&S.length?S.slice(-24):new Array(24).fill(0),Z=Math.max(1,...W),ne=U/Math.max(1,W.length-1),re=W.map((ge,Le)=>`${(Le*ne).toFixed(1)},${(O-2-ge/Z*(O-4)).toFixed(1)}`).join(" "),me=v.querySelector("polyline");me&&me.setAttribute("points",re)}async function a(){let v=x;try{let S=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!S.ok)return;let U=await S.json();if(v!==x){await a();return}h=U&&U.scopes||{},$.forEach(m)}catch{}}let i=!1;async function n(){if(i)return;i=!0;let v=null;try{let Z=await fetch("/admin/metrics",{credentials:"same-origin"});Z.ok&&(v=await Z.json())}catch{}finally{i=!1}let S=v&&v.rate_limits;if(q=S||{},$.forEach(b),!v)return;r(),c(v.recent_violations);let U=y.querySelector("[data-rl-sum-viol]"),O=y.querySelector("[data-rl-sum-viol-rate]"),W=y.querySelector("[data-rl-sum-locked]");if(S&&S.totals){let Z=S.totals.hits||0,ne=S.totals.violations||0;U&&(U.textContent=ne.toLocaleString()),O&&(O.textContent=Z+ne>0?o("ratelimitBlockRateValue",{rate:(ne/(Z+ne)*100).toFixed(1)}):"\u2014"),W&&(W.textContent=o("ratelimitLockedSources",{n:(S.totals.locked_sources||0).toLocaleString()}))}else U&&(U.textContent="\u2014"),O&&(O.textContent="\u2014"),W&&(W.textContent="\u2014")}async function e(){try{let v=window.AdminBootstrap;v&&typeof v.primeBootstrap=="function"&&await v.primeBootstrap();let S=v&&v.bootstrapSection?v.bootstrapSection("history_stats"):null,U=v&&v.bootstrapSection?v.bootstrapSection("blacklist"):null,[O,W]=await Promise.all([S?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),U?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),Z=S||(O&&O.ok?await O.json():null);if(Z){let re=y.querySelector("[data-rl-sum-hits]"),me=y.querySelector("[data-rl-sum-hits-delta]");re&&(re.textContent=(Z.stats&&Z.stats.last_24h||0).toLocaleString()),me&&(me.textContent=o("ratelimitSumTotal",{n:(Z.stats&&Z.stats.total||0).toLocaleString()}))}let ne=U||(W&&W.ok?await W.json():null);if(ne){let re=Array.isArray(ne)?ne:ne.entries||ne.keywords||[],me=y.querySelector("[data-rl-sum-black]");me&&(me.textContent=re.length?o("ratelimitCountUnit",{n:re.length}):"0")}}catch{}}function c(v){let S=y.querySelector("[data-rl-vbody]"),U=y.querySelector("[data-rl-vcount]");if(!S)return;let O=Array.isArray(v)?v:[];if(U&&(U.textContent=O.length?String(O.length):""),O.length===0){S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${o("ratelimitNoViolationsYet")}</div>`;return}let W=ne=>String(ne).padStart(2,"0"),Z=ne=>{let re=new Date(ne*1e3);return`${W(re.getHours())}:${W(re.getMinutes())}:${W(re.getSeconds())}`};S.innerHTML=O.slice(0,30).map(ne=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${Z(ne.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${p(A(ne.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${p(ne.ip||"")}</span>
        </div>
      `).join("")}function r(){let v=y.querySelector("[data-rl-suggestions]");if(v&&(v.innerHTML=Object.keys(T).map(S=>{let U=q[S],O=U&&U.suggestion;if(!O)return"";let W=o("ratelimitSuggestDetail",{p95:Number(O.p95_per_second||0).toFixed(2),limit:U.limit||"\u2014",window:U.window||"\u2014",suggLimit:O.suggested_limit,suggWindow:O.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${S}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${p(A(S))}</span>
              <span class="admin-ratelimit-suggest-detail">${p(W)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${S}" data-rl-suggest-limit="${Number(O.suggested_limit)}" data-rl-suggest-window="${Number(O.suggested_window)}">${o("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),v.children.length&&!_)){_=!0;let S=v.closest("details");S&&(S.open=!0)}}async function f(v,S,U,O){v.disabled=!0;try{let W=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:S,limit:U,window:O})});if(W.ok){let ne=await W.json();return x+=1,h[S]=Object.assign({},h[S],{limit:ne.limit,window:ne.window,saved:!0}),ne.persisted===!1?w(o("rlNotPersisted"),!1):w(o("ratelimitPaceSavedToast"),!0),!0}let Z=await W.clone().json().catch(()=>({}));w(o("ratelimitApplyFailedToast",{msg:Z&&Z.error||`HTTP ${W.status}`}),!1)}catch{w(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{v.disabled=!1}return!1}let t={cooldown:y.querySelector("[data-rl-cooldown]"),max:y.querySelector("[data-rl-onscreen-max]"),mode:y.querySelector("[data-rl-onscreen-mode]")};async function s(){try{let v=await fetch("/get_settings",{credentials:"same-origin"});if(v.ok){let S=(await v.json()).ViewerFireCooldownSec;t.cooldown&&Array.isArray(S)&&(t.cooldown.value=S[1])}}catch{}try{let v=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(v.ok){let S=await v.json();t.max&&(t.max.value=S.max_onscreen_danmu),t.mode&&(t.mode.value=S.overflow_mode),l()}}catch{}}function l(){!t.max||!t.mode||(t.mode.disabled=Number(t.max.value)===0)}t.max&&t.max.addEventListener("input",l);async function g(v,S,U){v.disabled=!0;try{let O=await window.csrfFetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(U)});if(O.ok)w(o("ratelimitPaceSavedToast"),!0);else{let W=await O.clone().json().catch(()=>({}));w(o("ratelimitApplyFailedToast",{msg:W&&W.error||`HTTP ${O.status}`}),!1)}}catch{w(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{v.disabled=!1}}y.addEventListener("click",async v=>{let S=v.target.closest("[data-rl-action]");if(!S)return;let U=S.dataset.rlAction;if(U==="save"){let O=S.closest("[data-rl-form]"),W=P(O),Z=W.limit.value.trim(),ne=Number(Z),re=parseInt(W.window.value,10);if(Z===""||!Number.isInteger(ne)||ne<0||!Number.isFinite(re)){w(o("ratelimitInvalidInputToast"),!1);return}let me=h[W.target.value];if(me&&(ne<me.min||ne>me.max)){w(o("rlOutOfRange",{min:me.min,max:me.max}),!1);return}await f(S,W.target.value,ne,re)&&(m(O),n());return}if(U==="apply-suggest"){let O=S.dataset.rlApply,W=parseInt(S.dataset.rlSuggestLimit,10),Z=parseInt(S.dataset.rlSuggestWindow,10);if(!O||!Number.isFinite(W)||!Number.isFinite(Z))return;let ne=h[O];if(ne&&(W<ne.min||W>ne.max)){w(o("rlOutOfRange",{min:ne.min,max:ne.max}),!1);return}await f(S,O,W,Z)&&($.forEach(re=>{P(re).target.value===O&&m(re)}),n());return}if(U==="save-cooldown"){let O=parseFloat(t.cooldown&&t.cooldown.value);if(!Number.isFinite(O)||O<0||O>10){w(o("ratelimitInvalidInputToast"),!1);return}await g(S,"/admin/update",{type:"ViewerFireCooldownSec",value:O,index:1});return}if(U==="save-onscreen"){let O=t.max?t.max.value.trim():"",W=Number(O);if(O===""||!Number.isInteger(W)||W<0||W>200){w(o("ratelimitInvalidInputToast"),!1);return}await g(S,"/admin/api/onscreen-limits",{max_onscreen_danmu:W,overflow_mode:t.mode&&t.mode.value==="queue"?"queue":"drop"});return}if(U==="reset"){S.disabled=!0;try{let O=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(O.ok){let W=await O.json();x+=1,h=W&&W.scopes||h,$.forEach(m),n(),W&&W.persisted===!1?w(o("rlNotPersisted"),!1):w(o("ratelimitResetDoneToast"),!0)}else w(o("ratelimitApplyFailedToast",{msg:`HTTP ${O.status}`}),!1)}catch{w(o("ratelimitApplyFailedToast",{msg:o("ratelimitNetworkError")}),!1)}finally{S.disabled=!1}}}),y.addEventListener("change",v=>{let S=v.target.closest&&v.target.closest("[data-rl-form]");!S||!v.target.matches("[data-rl-target]")||(m(S),b(S),n())}),y.addEventListener("input",v=>{let S=v.target.closest&&v.target.closest("[data-rl-form]");S&&v.target.matches("[data-rl-limit]")&&k(S)});let F=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,B={allowlist:[],denylist:[]},N={input:y.querySelector("[data-rl-ip-input]"),select:y.querySelector("[data-rl-ip-select]"),addBtn:y.querySelector("[data-rl-ip-add]"),summary:y.querySelector("[data-rl-ip-summary]"),error:y.querySelector("[data-rl-ip-error]"),allowCount:y.querySelector("[data-rl-ip-allow-count]"),denyCount:y.querySelector("[data-rl-ip-deny-count]"),allowBody:y.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:y.querySelector('[data-rl-ip-body="denylist"]')};function K(v){if(N.error){if(!v){N.error.hidden=!0,N.error.textContent="";return}N.error.hidden=!1,N.error.textContent=v}}function J(v){let S=v==="allowlist"?N.allowBody:N.denyBody,U=v==="allowlist"?N.allowCount:N.denyCount;if(!S||!U)return;let O=Array.isArray(B[v])?B[v]:[];if(U.textContent=String(O.length),O.length===0){let W=ServerI18n.t(v==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");S.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:W})}</div>`;return}S.innerHTML=O.map(W=>{let Z=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:p(W)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${p(W)}">
          <span class="admin-ratelimit-ip-chip-cidr">${p(W)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${p(W)}" data-rl-ip-remove-kind="${v}" title="${Z}" aria-label="${Z}">\xD7</button>
        </div>
      `}).join("")}function se(){if(J("allowlist"),J("denylist"),N.summary){let v=(B.allowlist||[]).length,S=(B.denylist||[]).length;N.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:v,deny:S})}}async function G(){try{let v=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!v.ok){N.summary&&(N.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:v.status}));return}let S=await v.json();S&&typeof S=="object"&&(B={allowlist:Array.isArray(S.allowlist)?S.allowlist:[],denylist:Array.isArray(S.denylist)?S.denylist:[]},se())}catch{N.summary&&(N.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function R(v,{toastLabel:S}={}){try{let U=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)});if(U.ok){let Z=await U.json();return B={allowlist:Array.isArray(Z.allowlist)?Z.allowlist:[],denylist:Array.isArray(Z.denylist)?Z.denylist:[]},se(),K(""),S&&typeof showToast=="function"&&showToast(S,!0),!0}let O=await U.json().catch(()=>({})),W=O&&O.error||`HTTP ${U.status}`;return K(W),!1}catch{return K(ServerI18n.t("ratelimitNetworkError")),!1}}N.addBtn&&N.addBtn.addEventListener("click",async()=>{if(!N.input||!N.select)return;let v=(N.input.value||"").trim();if(!v){K(ServerI18n.t("ratelimitIpRequiredError"));return}if(!F.test(v)){K(ServerI18n.t("ratelimitIpFormatError"));return}let S=N.select.value==="denylist"?"denylist":"allowlist",U=Array.from(new Set([...B[S]||[],v]));await R({[S]:U},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(S==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:v})})&&(N.input.value="")}),N.input&&(N.input.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),N.addBtn&&N.addBtn.click())}),N.input.addEventListener("input",()=>{N.error&&!N.error.hidden&&K("")})),y.addEventListener("click",async v=>{let S=v.target.closest("[data-rl-ip-remove]");if(!S)return;let U=S.dataset.rlIpRemove,O=S.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",W=(B[O]||[]).filter(Z=>Z!==U);await R({[O]:W},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(O==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:U})})}),G(),a(),s(),document.addEventListener("admin-undo-applied",({detail:v})=>{v&&v.area==="style"&&document.body.contains(y)&&s()}),n(),e()}document.addEventListener("admin-panel-rendered",()=>{let y=document.getElementById("settings-grid");y&&!document.getElementById(d)&&y.insertAdjacentHTML("beforeend",E())}),document.addEventListener("admin-route-applied",({detail:y})=>{if(y.route!=="moderation"||y.leaf!=="ratelimit")return;let h=document.getElementById(d);!h||h.dataset.bound||(h.dataset.bound="1",I(h))})})()});var Pt=Se(()=>{(function(){"use strict";let d="sec-viewer-theme",p="danmu.viewerTheme.v1",o=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function w(){return`
      <!-- 2026-11-14 \u5F48\u5E55\u6A23\u5F0F\u5408\u4E00\uFF1A\u89C0\u773E\u9801\u5916\u89C0\u8B8A\u6210\u5F48\u5E55\u6A23\u5F0F\u9801\u88E1\u9810\u8A2D\u6536\u5408\u7684\u4E00\u584A
           \uFF08\u5C11\u7528\uFF1B#/viewer/page \u6703\u5C55\u958B\u5B83\uFF09\u3002summary \u5C31\u662F\u6A19\u984C\u3002 -->
      <details id="${d}" class="admin-vt-page admin-dsp2-fold lg:col-span-2">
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
                <option value="Zen Kaku Gothic New">Zen Kaku${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeFontDescDefault")}</option>
                <option value="Noto Sans TC">Noto Sans TC${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeFontDescNotoTC")}</option>
                <option value="Chakra Petch">Chakra Petch${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeFontDescChakra")}</option>
                <option value="Bebas Neue">Bebas Neue${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeFontDescBebas")}</option>
                <option value="IBM Plex Mono">IBM Plex Mono${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeFontDescMono")}</option>
                <option value="system-ui">System UI${ServerI18n.t("uiListSep")}${ServerI18n.t("viewerThemeFontDescSystem")}</option>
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
      </details>`}let M=/^#[0-9a-f]{6}$/i,T=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function C(I){return String(I??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y])}function L(I){let y={};return!I||typeof I!="object"||(["bg","primary","hero"].forEach(h=>{typeof I[h]=="string"&&M.test(I[h])&&(y[h]=I[h])}),(I.mode==="dark"||I.mode==="light")&&(y.mode=I.mode),typeof I.font=="string"&&/^[\w .-]{1,64}$/.test(I.font)&&(y.font=I.font),(I.logo===null||typeof I.logo=="string"&&T.test(I.logo))&&(y.logo=I.logo)),y}function j(I){let y={...o[0],logo:null};try{let g=localStorage.getItem(p);g&&(y={...y,...L(JSON.parse(g))})}catch{}let h=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,q=!1,_="default";function x(){try{localStorage.setItem(p,JSON.stringify(y))}catch{}}function $(g){let F=/^#?([0-9a-f]{6})$/i.exec(g);if(!F)return[0,0,0];let B=parseInt(F[1],16);return[B>>16&255,B>>8&255,B&255]}function P([g,F,B]){let N=[g,F,B].map(K=>(K/=255,K<=.03928?K/12.92:Math.pow((K+.055)/1.055,2.4)));return .2126*N[0]+.7152*N[1]+.0722*N[2]}function A(g,F){let B=P($(g)),N=P($(F)),[K,J]=B>N?[B,N]:[N,B];return(K+.05)/(J+.05)}function k(g){return g>=7?{label:"AAA",cls:"is-good"}:g>=4.5?{label:"AA",cls:"is-ok"}:g>=3?{label:ServerI18n.t("vtGradeAaLarge"),cls:"is-meh"}:{label:ServerI18n.t("vtGradeFail"),cls:"is-fail"}}function m(){let g=I.querySelector("[data-vt-presets]");g.innerHTML="",o.forEach(F=>{let B=document.createElement("button");B.type="button",B.className="admin-vt-preset"+(_===F.id?" is-active":""),B.innerHTML=`
          <div class="swatch" style="background:${F.bg}">
            <span style="background:${F.primary}"></span>
            <span style="background:${F.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(F.nameKey)}</div>
          <div class="mode">${ServerI18n.t(F.mode==="dark"?"lbDark":"lbLight")}</div>
        `,B.addEventListener("click",()=>{y={...y,...F},_=F.id,x(),l()}),g.appendChild(B)})}function b(){I.querySelectorAll("[data-vt-mode-btn]").forEach(g=>{g.classList.toggle("is-active",y.mode===g.dataset.vtModeBtn)})}function u(){let g=I.querySelector("[data-vt-colors]"),F=y.mode==="dark"?"#F8FAFC":"#0F172A",B=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:F,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:y.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];g.innerHTML=B.map(N=>{let K=A(y[N.key],N.vs),J=k(K),se=C(y[N.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${se}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${N.label}</span>
                <span class="grade ${J.cls}">${J.label} ${K.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${se}" data-vt-color="${N.key}" />
                <input type="text" value="${se}" data-vt-hex="${N.key}" spellcheck="false" />
                <span class="vs">${ServerI18n.t("vtVs",{name:N.vsLbl})}</span>
              </div>
            </div>
          </div>`}).join("")}function a(){let g=I.querySelector("[data-vt-logo-preview]"),F=I.querySelector(".hint-empty"),B=I.querySelector("[data-vt-logo-actions]");I.querySelector("[data-vt-logo-publish]").hidden=!y.logo,I.querySelector("[data-vt-logo-input]").disabled=q,B.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(y.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),B.querySelectorAll("button").forEach(N=>{N.disabled=q}),y.logo||h?(g.src=y.logo||h,g.hidden=!1,F.style.display="none",B.hidden=!1):(g.hidden=!0,F.style.display="",B.hidden=!0)}function i(){let g=I.querySelector("[data-vt-font]");g.value=y.font;let F=I.querySelector("[data-vt-font-specimen]");F.style.fontFamily=y.font}function n(){let g=y.mode==="dark"?"#F8FAFC":"#0F172A",F=N=>ServerI18n.t("vtContrastPair",{a:ServerI18n.t(N),b:ServerI18n.t("viewerThemeColorLabelBg")}),B=[{lbl:F("viewerThemeColorLabelText"),ratio:A(g,y.bg)},{lbl:F("viewerThemeColorLabelPrimary"),ratio:A(y.primary,y.bg)},{lbl:F("viewerThemeColorLabelHero"),ratio:A(y.hero,y.bg)}];I.querySelector("[data-vt-contrast]").innerHTML=B.map(N=>{let K=k(N.ratio);return`<span class="vt-contrast-chip ${K.cls}">${ServerI18n.t("vtContrastChip",{pair:N.lbl,grade:`${K.label} ${N.ratio.toFixed(1)}`})}</span>`}).join("")}function e(){let g=I.querySelector("[data-vt-stage]"),F=y.mode==="dark"?"#F8FAFC":"#0F172A";g.style.setProperty("--vt-bg",y.bg),g.style.setProperty("--vt-primary",y.primary),g.style.setProperty("--vt-hero",y.hero),g.style.setProperty("--vt-fg",F),g.style.fontFamily=y.font;let B=I.querySelector("[data-vt-preview-logo]");if(y.logo||h){let N=document.createElement("img");N.src=y.logo||h,N.style.maxHeight="40px",B.replaceChildren(N)}else B.textContent="Danmu Fire"}let c=window.__adminCtx?.getSettings?.(),r=c?.ViewerThemeMode?.[1]||"auto",f=c?.ViewerLangMode?.[1]||"auto";document.addEventListener("admin-undo-applied",async({detail:g})=>{if(!(!g||g.area!=="style"||!document.body.contains(I)))try{let F=await(await fetch("/get_settings",{credentials:"same-origin"})).json();r=F?.ViewerThemeMode?.[1]||"auto",f=F?.ViewerLangMode?.[1]||"auto",t()}catch{}});function t(){I.querySelectorAll("[data-vt-theme-btn]").forEach(g=>{g.classList.toggle("is-active",g.dataset.vtThemeBtn===r)}),I.querySelectorAll("[data-vt-lang-btn]").forEach(g=>{g.classList.toggle("is-active",g.dataset.vtLangBtn===f)})}async function s(g,F){if(window.csrfFetch)try{let B=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:g,value:F,index:1})});if(!B.ok)throw new Error(B.status);window.showToast&&window.showToast(`${g} = ${F}`,!0)}catch(B){console.warn("[admin-viewer-theme] force-mode update failed:",B),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:g}),!1)}}function l(){m(),b(),u(),a(),i(),n(),e(),t()}I.addEventListener("input",g=>{if(g.target.matches("[data-vt-color]")){let F=g.target.dataset.vtColor;M.test(g.target.value)&&(y[F]=g.target.value,_="custom",x(),l())}else if(g.target.matches("[data-vt-hex]")){let F=g.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(g.target.value)&&(y[F]=g.target.value,_="custom",x(),l())}else g.target.matches("[data-vt-font]")&&(y.font=g.target.value,x(),l())}),I.addEventListener("change",g=>{if(g.target.matches("[data-vt-logo-input]")){let F=g.target.files&&g.target.files[0];if(!F)return;if(F.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let B=new FileReader;B.onload=()=>{g.target.files?.[0]===F&&(y.logo=String(B.result||""),x(),l())},B.readAsDataURL(F)}}),I.addEventListener("click",async g=>{let F=g.target.closest("[data-vt-mode-btn]");if(F){y.mode=F.dataset.vtModeBtn,_="custom",x(),l();return}let B=g.target.closest("[data-vt-theme-btn]");if(B){r=B.dataset.vtThemeBtn,t(),s("ViewerThemeMode",r);return}let N=g.target.closest("[data-vt-lang-btn]");if(N){f=N.dataset.vtLangBtn,t(),s("ViewerLangMode",f);return}let K=g.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(K){if(q)return;let G=K.hasAttribute("data-vt-logo-publish");if(!G&&y.logo){y.logo=null,I.querySelector("[data-vt-logo-input]").value="",x(),l();return}q=!0,a();try{let R={method:G?"POST":"DELETE"};if(G){let[U,O]=y.logo.split(","),W=U.slice(5,U.indexOf(";")),Z=Uint8Array.from(atob(O),ne=>ne.charCodeAt(0));R.body=new FormData,R.body.append("logo",new Blob([Z],{type:W}),"logo")}let v=await window.csrfFetch("/admin/logo",R),S=await v.json();if(!v.ok)throw new Error(S.error||ServerI18n.t("updateFailed"));h=G?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=G,y.logo=null,I.querySelector("[data-vt-logo-input]").value="",x(),window.showToast(ServerI18n.t(G?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(R){window.showToast(R.message||ServerI18n.t("updateFailed"),!1)}finally{q=!1,l()}return}let J=g.target.closest("[data-vt-device-btn]");if(J){I.querySelectorAll("[data-vt-device-btn]").forEach(G=>G.classList.toggle("is-active",G===J)),I.querySelector("[data-vt-frame]").dataset.device=J.dataset.vtDeviceBtn;return}let se=g.target.closest("[data-vt-action]");se&&se.dataset.vtAction==="reset"&&(y={...o[0],logo:null},_="default",x(),l())}),l()}document.addEventListener("click",function(I){let y=I.target.closest("[data-vt-jump]");if(!y)return;let h=y.dataset.vtJump;if(h){I.preventDefault();try{location.hash="#/"+h}catch{}}});function E(){let I=document.getElementById("settings-grid");if(!I||document.getElementById(d))return;I.insertAdjacentHTML("beforeend",w());let y=document.getElementById(d);y&&j(y)}document.addEventListener("admin-route-mount",({detail:I})=>{I.route==="viewer"&&E()})})()});var Rt=Se(()=>{(function(){"use strict";let d="sec-system-overview";function p(){return`
      <div id="${d}" class="admin-soh-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`}function o(E){let I=Math.floor(E/86400),y=Math.floor(E%86400/3600),h=Math.floor(E%3600/60);return I>0?`${I}d ${String(y).padStart(2,"0")}h ${String(h).padStart(2,"0")}m`:y>0?`${y}h ${String(h).padStart(2,"0")}m`:`${h}m ${String(E%60).padStart(2,"0")}s`}function w(E,I,y){let h=document.querySelector(`[data-m="${E}"]`);if(!h)return;let q=h.querySelector("[data-m-v]");q&&(q.textContent=I);let _=h.querySelector("[data-m-sub]");_&&(_.textContent=y||"")}function M(E){let I=document.querySelector("[data-soh-banner-dot]"),y=document.querySelector("[data-soh-banner-title]"),h=document.querySelector("[data-soh-chip]"),_=!(E.queue_size!=null&&E.queue_capacity!=null&&E.queue_size>=E.queue_capacity);h&&h.classList.toggle("is-warn",!_),I&&I.classList.toggle("is-warn",!_),y&&(y.textContent=_?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function T(){(async()=>{try{let y=await window.csrfFetch("/admin/metrics");if(!y.ok)return;let h=await y.json(),q=m=>Array.isArray(m)&&m.length?m[m.length-1]:null,_=h.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-h.server_started_at)):0;w("uptime",_>0?o(_):"\u2014","");let x=null;try{let m=await fetch("/admin/audience/stats",{credentials:"same-origin"});m.ok&&(x=(await m.json()).total_live)}catch{}let $=h.ws_clients??0;w("conn",String($+(x||0)),x==null?ServerI18n.t("sohConnOverlaysOnly",{n:$}):ServerI18n.t("sohConnBreakdown",{overlays:$,viewers:x}));let P=q(h.mem_series||[]),A=h.mem_total_mb?(h.mem_total_mb/1024).toFixed(0):null;w("ram",P!=null?`${Number(P).toFixed(0)}%`:"\u2014",A?ServerI18n.t("sohMemorySub",{total:A}):"");let k=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";w("ver",`v${k}`,ServerI18n.t("sohVersionSub")),M(h)}catch{}})();let E=document.getElementById(d);if(!E)return;let I=()=>{let y=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";E.querySelectorAll("[data-soh-mode]").forEach(h=>{let q=h.dataset.sohMode===y;h.classList.toggle("is-active",q),h.setAttribute("aria-pressed",q?"true":"false")})};I(),document.addEventListener("admin:theme-mode",I),E.addEventListener("click",function(y){let h=y.target.closest("[data-soh-mode]");if(h){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(h.dataset.sohMode),I();return}let q=y.target.closest("[data-soh-action]");if(!(!q||q.disabled)){if(q.dataset.sohAction==="copy-url"){let _=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(_);return}if(q.dataset.sohAction==="show-qr"){let _=E.querySelector("[data-soh-qr]");if(!_)return;if(!_.hidden){_.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(x=>x.ok?x.json():Promise.reject(x)).then(x=>{C(E,x),_.innerHTML=x.svg,_.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),L(E)}function C(E,I){let y=E.querySelector("#sysoPublicUrl"),h=E.querySelector("[data-soh-urlwarn]");y&&I&&I.url&&(y.textContent=I.url),h&&(h.hidden=!(I&&I.source==="unavailable"),h.textContent=I&&I.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:I.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function L(E){fetch("/admin/qr/public",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{I&&C(E,I)}).catch(()=>{})}function j(){let E=document.getElementById("settings-grid");!E||document.getElementById(d)||(E.insertAdjacentHTML("beforeend",p()),window.ServerI18n.bindLanguageSelector(),T())}document.addEventListener("admin-route-applied",({detail:E})=>{E.route==="system"&&E.leaf==="overview"&&j()})})()});var qt=Se(()=>{(function(){"use strict";let d="sec-polls",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(T){return String(T).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})};function o(){return`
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
  `}function w(){let T=document.getElementById("sec-polls");if(!T)return;let C=T.querySelector("[data-poll-queue]"),L=T.querySelector("[data-poll-editor]"),j=T.querySelector("[data-poll-view-builder]"),E=T.querySelector("[data-poll-view-live]"),I=T.querySelector("[data-poll-view-results]"),y="danmu.adminPollQueue.v2";function h(){return"q_"+Math.random().toString(36).slice(2,8)}function q(){return"o_"+Math.random().toString(36).slice(2,6)}function _(X){return{id:q(),label:""}}function x(){return{id:h(),text:"",timer:90,image_url:"",server_q_id:"",options:[_("A"),_("B")]}}let $=null,P="builder",A=null,k=0,m=!1,b="danmu.poll.autoAdvance";function u(X){m=X;try{X?sessionStorage.setItem(b,t.pollId):sessionStorage.removeItem(b)}catch{}}let a=!1,i=null,n=[];try{let X=localStorage.getItem(y);if(X){let ie=JSON.parse(X);Array.isArray(ie)?n=ie:ie&&Array.isArray(ie.queue)&&(n=ie.queue)}}catch{}(!Array.isArray(n)||n.length===0)&&(n=[x()]),n.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let e=n[0].id,c="manual",r=null,f=null,t={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function s(){try{localStorage.setItem(y,JSON.stringify({queue:n,activeId:e,mode:c}))}catch{}}function l(X){return n.find(ie=>ie.id===X)}function g(X,ie){let ce=l(X);ce&&Object.assign(ce,ie)}function F(X,ie,ce){let de=X.slice(),[ve]=de.splice(ie,1);return de.splice(ce,0,ve),de}function B(){C.innerHTML="",n.forEach((X,ie)=>{let ce=document.createElement("div");ce.className="admin-poll-qrow",X.id===e&&ce.classList.add("is-active");let de=t.active&&t.currentIndex===ie;de&&ce.classList.add("is-running"),ce.dataset.qid=X.id,ce.draggable=!0;let ve=!!X.image_url;ce.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${ie+1}</span>
            <div class="info">
              <div class="text">${p(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})}${ServerI18n.t("uiListSep")}${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"}${ServerI18n.t("uiListSep")}${ve?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${de?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===e?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,C.appendChild(ce)})}function N(){let X=l(e)||n[0];if(!X){L.innerHTML="";return}let ie=n.indexOf(X);L.innerHTML=`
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
        `}function K(){$&&$.active?P="live":A?P="results":P="builder",T.dataset.pollView=P;let X=T.querySelector("#pollStatusDisplay");X&&(X.hidden=P!=="builder"),j.hidden=P!=="builder",E.hidden=P!=="live",I.hidden=P!=="results",B(),N(),ne(),P==="live"?S():P==="results"&&O(),P==="live"?J():se()}function J(){i||(i=setInterval(()=>{P!=="live"||!$||!$.active||U()},1e3))}function se(){i&&(clearInterval(i),i=null)}function G(X,ie){if(!X||!X.time_limit_seconds)return null;if(!ie)return X.time_limit_seconds;let ce=Date.now()/1e3-ie;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,ce)))}function R(X){if(X==null)return"\u221E";let ie=String(Math.floor(X/60)).padStart(2,"0"),ce=String(X%60).padStart(2,"0");return`${ie}:${ce}`}function v(X,ie){return X==null?ServerI18n.t("pollBuilderNoTimeLimit"):ie>0&&X===0?ServerI18n.t("pollBuilderTimeUp"):R(X)}function S(){if(!$||!$.questions||$.questions.length===0){E.innerHTML="";return}let X=$.current_index>=0?$.current_index:0,ie=$.questions.length,ce=$.questions[X],de=G(ce,$.question_started_at??$.started_at),ve=ce.time_limit_seconds||0,pe=ve>0&&de!=null?Math.max(0,Math.min(1,de/ve)):1,we=ve>0&&de!=null&&de<=Math.max(5,ve*.15),Ce=ce.options.reduce((D,z)=>D+(z.count||0),0),Be=[...ce.options].sort((D,z)=>(z.count||0)-(D.count||0)),ee=Be[0]?Be[0].count:0,te=$.questions[X+1],ue=110,le=ue/2-6,Ee=2*Math.PI*le,$e=Ee*pe;E.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} #${p(($.poll_id||"").slice(-6))}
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
                    <div class="mmss ${we?"is-low":""}" data-live-mmss>${p(v(de,ve))}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${p(ce.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${Be.map(D=>{let z=Ce>0?D.count/Ce*100:0,V=(D.count||0)>0&&D.count===ee;return`
                    <div class="admin-polls-live-bar ${V?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${p(D.key)}</span>
                        <span class="lbl">${p(D.text||"")}</span>
                        ${V?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${z.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:D.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${z.toFixed(1)}%"></div></div>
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
                  ${$.questions.map((D,z)=>{let V=z<X?"done":z===X?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${V}">
                        <span class="idx">${V==="done"?"\u2713":z+1}</span>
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
                  <button type="button" role="switch" aria-checked="${m}"
                    class="admin-polls-live-toggle ${m?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function U(){if(!$||!$.active)return;let X=$.current_index>=0?$.current_index:0,ie=$.questions[X];if(!ie)return;let ce=G(ie,$.question_started_at??$.started_at),de=ie.time_limit_seconds||0,ve=E.querySelector("[data-live-mmss]"),pe=E.querySelector("[data-live-ring]");if(ve&&(ve.textContent=v(ce,de),ve.classList.toggle("is-low",de>0&&ce!=null&&ce<=Math.max(5,de*.15))),pe&&de>0&&ce!=null){let we=+pe.getAttribute("r"),Ce=2*Math.PI*we,Be=Math.max(0,Math.min(1,ce/de));pe.setAttribute("stroke-dasharray",`${Ce*Be} ${Ce}`);let ee=ce<=Math.max(5,de*.15);pe.setAttribute("stroke",ee?"var(--hud-crimson)":"var(--color-primary)")}m&&de>0&&ce===0&&(X>=$.questions.length-1?xe():Le())}function O(){let X=A;if(!X||!X.questions||X.questions.length===0){I.innerHTML="";return}let ie=X.questions.length,ce=Math.max(0,Math.min(k,ie-1)),de=X.questions[ce],ve=de.options.reduce(($e,D)=>$e+(D.count||0),0),pe=[...de.options].sort(($e,D)=>(D.count||0)-($e.count||0)),we=pe[0]||{key:"-",text:"\u2014",count:0},Ce=pe.filter($e=>$e.count>0&&$e.count===we.count),Be=pe[1],ee=ve>0?we.count/ve*100:0,te=Be?Math.max(0,we.count-Be.count):we.count,ue=X.started_at||0,le=X.ended_at||Date.now()/1e3,Ee=Math.max(0,Math.round(le-ue));I.innerHTML=`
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
                  <span>Q${ce+1}/${ie}${ServerI18n.t("uiListSep")}${ServerI18n.t("pollBuilderResultsMetaLine",{dur:R(Ee),n:ve})}</span>
                </div>
                <div class="text">${p(de.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ce.length===1?`<div class="badge">${p(we.key)}</div>
                <div class="info">
                  <div class="lbl">${p(we.text||"\u2014")}</div>
                  <div class="sub">${p(window.AdminUtils.joinList([ServerI18n.t("pollBuilderVoteCount",{n:we.count}),ee.toFixed(1)+"%",Be?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:te}):""]))}</div>
                </div>
                <div class="pct">${ee.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ce.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ce.length?`<div class="sub">${p(window.AdminUtils.joinList(Ce.map($e=>$e.key)))}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")}${ServerI18n.t("uiListSep")}${ServerI18n.t("pollBuilderVoteCount",{n:ve})}</span>
                </div>
                ${pe.map($e=>{let D=ve>0?$e.count/ve*100:0,z=Ce.includes($e),V=pe.findIndex(ae=>ae.count===$e.count)+1;return`
                    <div class="admin-polls-results-bar ${z?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${ve?"#"+V:"\u2014"}</span>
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
                  <span class="big">${ve}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:de.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${de.time_limit_seconds?R(de.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${R(Ee)}</span></div>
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
        `}function W(X){let ie=[["question_index","question","option_key","option_text","count","percentage"]];return X.questions.forEach((ce,de)=>{let ve=ce.options.reduce((pe,we)=>pe+(we.count||0),0);ce.options.forEach(pe=>{let we=ve>0?(pe.count/ve*100).toFixed(1):"0";ie.push([de+1,ce.text,pe.key,pe.text,pe.count,we])})}),ie.map(ce=>ce.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function Z(X,ie,ce){let de=new Blob([ce],{type:ie}),ve=document.createElement("a");ve.href=URL.createObjectURL(de),ve.download=X,document.body.appendChild(ve),ve.click(),setTimeout(()=>{URL.revokeObjectURL(ve.href),ve.remove()},0)}T.addEventListener("click",X=>{let ie=X.target.closest("[data-live-action]");if(ie){let pe=ie.dataset.liveAction;pe==="advance"?Le():pe==="end"?xe():pe==="pause"&&(u(!1),S());return}let ce=X.target.closest("[data-live-toggle]");if(ce){u(!m),ce.classList.toggle("is-on",m),ce.setAttribute("aria-checked",String(m));return}let de=X.target.closest("[data-results-tab]");if(de){k=+de.dataset.resultsTab||0,O(),I.querySelector(`[data-results-tab="${k}"]`)?.focus({preventScroll:!0});return}let ve=X.target.closest("[data-results-action]");if(ve){let pe=ve.dataset.resultsAction,we=A;if(!we)return;if(pe==="copy"){let Ce=we.questions.map((Be,ee)=>{let te=Be.options.reduce((le,Ee)=>le+(Ee.count||0),0),ue=Be.options.map(le=>{let Ee=te>0?(le.count/te*100).toFixed(1):"0.0";return`  ${le.key}. ${le.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:le.count})} (${Ee}%)`});return`Q${ee+1}: ${Be.text}
${ue.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ce,ServerI18n.t("pollBuilderToastResultsCopied"))}else pe==="csv"?Z(`poll_${(we.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",W(we)):pe==="json"?Z(`poll_${(we.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(we,null,2)):pe==="reset"&&(A=null,k=0,K());return}}),C.addEventListener("dragstart",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&(r=ie.dataset.qid,ie.classList.add("is-dragging"))}),C.addEventListener("dragend",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&ie.classList.remove("is-dragging"),r=null,C.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over"))}),C.addEventListener("dragover",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-qrow");!ie||!r||ie.dataset.qid===r||(C.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over")),ie.classList.add("is-drag-over"))}),C.addEventListener("drop",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-qrow");if(!ie||!r)return;let ce=n.findIndex(ve=>ve.id===r),de=n.findIndex(ve=>ve.id===ie.dataset.qid);ce<0||de<0||ce===de||(n=F(n,ce,de),s(),K())}),C.addEventListener("click",X=>{let ie=X.target.closest(".admin-poll-qrow");ie&&(e=ie.dataset.qid,s(),K())}),L.addEventListener("input",X=>{let ie=l(e);if(ie){if(X.target.matches("[data-ed-text]")){ie.text=X.target.value,s(),B();return}if(X.target.matches("[data-ed-opt-text]")){let ce=X.target.dataset.edOptText,de=ie.options.find(ve=>ve.id===ce);de&&(de.label=X.target.value,s(),B())}}}),L.addEventListener("change",X=>{let ie=l(e);ie&&X.target.matches("[data-ed-timer]")&&(ie.timer=+X.target.value,s(),B())}),L.addEventListener("click",async X=>{let ie=l(e);if(!ie)return;let ce=X.target.closest("[data-ed-opt-remove]");if(ce){let ve=ce.dataset.edOptRemove;ie.options.length>2&&(ie.options=ie.options.filter(pe=>pe.id!==ve),s(),N(),B());return}if(X.target.closest("[data-ed-opt-add]")){ie.options.length<6&&(ie.options.push(_()),s(),N(),B());return}let de=X.target.closest("[data-ed-action]");if(de)if(de.dataset.edAction==="remove-q"){if(n.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=n.findIndex(we=>we.id===e);n=n.filter(we=>we.id!==e),e=n[Math.min(pe,n.length-1)].id,s(),K()}}else if(de.dataset.edAction==="upload-q-image"){let ve=L.querySelector("[data-ed-q-image-input]");ve&&ve.click()}else de.dataset.edAction==="remove-q-image"&&(ie.image_url="",s(),N(),B())}),L.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let ie=X.target.files&&X.target.files[0];if(!ie)return;let ce=l(e);if(!ce)return;if(!t.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!ce.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(ie.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let de=new FormData;de.append("file",ie);try{let ve=await csrfFetch(`/admin/poll/${encodeURIComponent(t.pollId)}/upload-image/${encodeURIComponent(ce.server_q_id)}`,{method:"POST",body:de}),pe=await ve.json().catch(()=>({}));if(!ve.ok)throw new Error(pe.error||"upload failed");ce.image_url=pe.image_url,s(),N(),B(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(ve){showToast&&showToast(String(ve.message||ve),!1)}finally{X.target.value=""}}),L.addEventListener("dragstart",X=>{let ie=X.target.closest(".admin-poll-opt");ie&&(f=ie.dataset.oid,ie.classList.add("is-dragging"))}),L.addEventListener("dragend",X=>{L.querySelectorAll(".is-dragging, .is-drag-over").forEach(ie=>ie.classList.remove("is-dragging","is-drag-over")),f=null}),L.addEventListener("dragover",X=>{let ie=X.target.closest(".admin-poll-opt");!ie||!f||ie.dataset.oid===f||(X.preventDefault(),L.querySelectorAll(".is-drag-over").forEach(ce=>ce.classList.remove("is-drag-over")),ie.classList.add("is-drag-over"))}),L.addEventListener("drop",X=>{X.preventDefault();let ie=X.target.closest(".admin-poll-opt"),ce=l(e);if(!ie||!f||!ce)return;let de=ce.options.findIndex(pe=>pe.id===f),ve=ce.options.findIndex(pe=>pe.id===ie.dataset.oid);de<0||ve<0||de===ve||(ce.options=F(ce.options,de,ve),s(),N())}),T.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let pe=x();n.push(pe),e=pe.id,s(),K();return}let ce=X.target.closest("[data-poll-template]");if(ce){let pe=x(),we=ce.dataset.pollTemplate,Ce=["A","B","C","D","E"],Be=ee=>ee.map((te,ue)=>{let le=_(Ce[ue]);return le.label=te,le});we==="yesno"?(pe.text="",pe.options=Be([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):we==="stars"?(pe.timer=60,pe.options=Be(["1","2","3","4","5"])):we==="four"&&(pe.options=Be(["","","",""])),n.push(pe),e=pe.id,s(),K();return}let de=X.target.closest("[data-poll-mode]");de&&(c=de.dataset.pollMode,T.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===de)),s());let ve=X.target.closest("[data-poll-session-action]");if(ve){let pe=ve.dataset.pollSessionAction;pe==="start"?ge():pe==="advance"?Le():pe==="end"&&xe()}});function ne(){let X=T.querySelector("[data-poll-session]");if(!X)return;let ie=X.querySelector("[data-poll-session-status]"),ce=X.querySelector("[data-poll-session-action='start']"),de=X.querySelector("[data-poll-session-action='advance']"),ve=X.querySelector("[data-poll-session-action='end']");if(!t.pollId||!t.active){ie.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,ce.hidden=!1,de.hidden=!0,ve.hidden=!0;return}let pe=$?.questions.length??n.length,we=t.currentIndex+1,Ce=t.currentIndex>=pe-1;ie.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${we} / ${pe}</span>`,ce.hidden=!0,de.hidden=Ce,ve.hidden=!1}function re(X,ie){t.pollId=X.poll_id,t.active=!0,t.currentIndex=X.current_index,$=X,A=null,u(ie),K(),Me()}T.addEventListener("admin-poll-active",({detail:X})=>{if(a||t.active||A||!X.poll_id||!X.questions?.[X.current_index])return;let ie=!1;try{ie=sessionStorage.getItem(b)===X.poll_id}catch{}re(X,ie)});function me(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:t.pollId})})}async function ge(){if(!a){a=!0;try{let X=n.map((we,Ce)=>{let Be=(we.text||"").trim(),ee=we.options.map(te=>(te.label||"").trim()).filter(Boolean);if(!Be)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ce+1}));if(ee.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ce+1}));return{text:Be,options:ee,time_limit_seconds:we.timer&&we.timer>0?we.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let ie=(()=>{let we=n.map(Ce=>Number(Ce.timer)||0).filter(Ce=>Ce>0);return we.length?Math.round(we.reduce((Ce,Be)=>Ce+Be,0)/we.length):null})(),ce=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:c||"manual",default_duration_s:ie})}),de=await ce.json().catch(()=>({}));if(!ce.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrCreateFailed"));t.pollId=de.poll_id,(de.questions||[]).forEach((we,Ce)=>{n[Ce]&&(n[Ce].server_q_id=we.id)}),s();let ve=await me("start"),pe=await ve.json().catch(()=>({}));if(!ve.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));re(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{a=!1}}}async function Le(){if(!a){a=!0;try{let X=await me("advance"),ie=await X.json().catch(()=>({}));if(!X.ok)throw new Error(ie.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));t.currentIndex=ie.current_index,t.active=!!ie.active,$=ie,K(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:t.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{a=!1}}}async function xe(){if(!a){a=!0;try{let X=await me("end"),ie=await X.json();if(!X.ok)throw new Error(ie.error||ServerI18n.t("pollBuilderErrEndFailed"));ie.questions&&(A=ie,k=Math.max(0,ie.current_index??0)),u(!1),t.active=!1,t.pollId="",t.currentIndex=-1,$=null,t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),K(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{a=!1}}}function Me(){t.statusTimer&&clearInterval(t.statusTimer),t.statusTimer=setInterval(async()=>{if(t.pollId)try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let ie=await X.json();if(!t.active||a)return;if(ie.state==="idle"){clearInterval(t.statusTimer),t.statusTimer=null,u(!1),t.active=!1,t.pollId="",t.currentIndex=-1,$=null,K();return}if(ie.poll_id!==t.pollId||ie.current_index<t.currentIndex)return;t.active=!!ie.active,t.currentIndex=ie.current_index??-1;let ce=$,de=!!ce?.active;if($=ie,ie.active||(u(!1),clearInterval(t.statusTimer),t.statusTimer=null,de&&ie.questions&&!A&&(A=ie,k=ie.current_index>=0?ie.current_index:0),$=null),P==="live"&&ie.active){if(ce?.current_index===ie.current_index&&ce?.total_votes===ie.total_votes)return;let ve=E.contains(document.activeElement)?document.activeElement:null;S(),ve?.dataset.liveToggle&&E.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),ve?.dataset.liveAction&&E.querySelector(`[data-live-action="${ve.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else K()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),se()}),K(),document.dispatchEvent(new Event("admin-poll-ready"))}function M(){let T=document.getElementById("settings-grid");!T||document.getElementById(d)||(T.insertAdjacentHTML("beforeend",o()),document.getElementById(d)&&w())}document.addEventListener("admin-panel-rendered",M),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(d)&&M()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),M()})})()});var Ot=Se(()=>{(function(){"use strict";let w="sec-live-feed",M={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},T=[],C=[],L=!1,j="",E="all",I=0,y=0,h=null,q=null,_=null;function x(D){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(D):String(D??"").replace(/[&<>"']/g,function(z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]})}function $(D,z){return D?D.length>z?D.slice(0,z)+"\u2026":D:""}function P(D){let z=new Date(D),V=ae=>String(ae).padStart(2,"0");return`${V(z.getHours())}:${V(z.getMinutes())}:${V(z.getSeconds())}`}function A(D){if(!j)return!0;let z=j.toLowerCase(),V=D.data;return V.text&&V.text.toLowerCase().includes(z)||V.nickname&&V.nickname.toLowerCase().includes(z)||V.fingerprint&&V.fingerprint.toLowerCase().includes(z)||V.layout&&V.layout.toLowerCase().includes(z)}function k(D){return E==="muted"?!!D.muted:!0}function m(){E="all",document.querySelectorAll(".admin-live-feed-tab").forEach(D=>D.classList.toggle("is-active",D.dataset.tab==="all"))}function b(){j="",_&&(_.value=""),m()}function u(D,z){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ae;return D==="paused"?ae=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:z||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):D==="no-result"?ae=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:z||ServerI18n.t("lfNoMatchDesc")}):ae=window.AdminEmpty.render("messages"),ae.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ae.setAttribute("data-empty-kind","live-feed"),ae}let V=document.createElement("div");return V.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",V.setAttribute("data-empty-kind","live-feed"),V.innerHTML=`<div class="admin-proto-placeholder-title">${x(D)}</div><div class="admin-proto-placeholder-body">${x(z||"")}</div>`,V}function a(D){let z=D.data,V=document.createElement("div");V.className="admin-live-feed-row"+(D.muted?" is-muted":""),V.dataset.id=D.id,V.tabIndex=-1;let ae=document.createElement("span");ae.className="admin-live-feed-time",ae.textContent=P(D.ts),V.appendChild(ae);let fe=[M[z.integration]];z.layout&&z.layout.toLowerCase()!=="scroll"&&fe.push(z.layout);let Te=window.AdminUtils.joinList(fe);if(Te){let Fe=document.createElement("span");Fe.className="admin-ui-chip admin-live-feed-tag",Fe.textContent=Te,V.appendChild(Fe)}let Ne=document.createElement("span");Ne.className="admin-live-feed-text",Ne.textContent=$(z.text||"",80),Ne.title=z.text||"",V.appendChild(Ne);let je=document.createElement("span");je.className="admin-live-feed-identity",window.AdminIdentity&&je.appendChild(AdminIdentity.render({nickname:z.nickname||"",fp:"",onNicknameClick:function(Fe){!Fe||!_||(_.value=Fe,_.dispatchEvent(new Event("input",{bubbles:!0})),_.focus())}})),V.appendChild(je);let Re=document.createElement("span");if(Re.className="admin-live-feed-actions is-hover-reveal",z.message_id){let Fe=document.createElement("button");Fe.type="button",Fe.className="admin-ui-chip admin-live-feed-action",Fe.textContent=ServerI18n.t("lfRecallBtn"),Fe.title=ServerI18n.t("lfRecallTitle"),Fe.addEventListener("click",Ue=>{Ue.stopPropagation(),n(D)}),Re.appendChild(Fe)}let qe=document.createElement("button");if(qe.type="button",qe.className="admin-ui-chip is-danger admin-live-feed-action",qe.textContent=ServerI18n.t("blockKeywordBtn"),qe.title=ServerI18n.t("blockKeywordTitle"),qe.addEventListener("click",Fe=>{Fe.stopPropagation(),e("keyword",z.text,D.id)}),Re.appendChild(qe),z.fingerprint){let Fe=document.createElement("button");Fe.type="button",Fe.className="admin-ui-chip is-warn admin-live-feed-action",Fe.textContent=ServerI18n.t("blockFpBtn"),Fe.title=ServerI18n.t("blockFpTitle").replace("{fp}",z.fingerprint),Fe.addEventListener("click",Ue=>{Ue.stopPropagation(),e("fingerprint",z.fingerprint,D.id)}),Re.appendChild(Fe)}return V.appendChild(Re),V.classList.add("is-clickable"),V.addEventListener("click",Fe=>{Fe.target.closest(".admin-live-feed-actions")||i(D)}),V.addEventListener("keydown",Fe=>{Fe.key!=="Enter"||Fe.target.closest("button")||(Fe.preventDefault(),i(D))}),V}function i(D){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(D)}async function n(D){let z=D&&D.data&&D.data.message_id;if(!z)return;let V=await window.AdminModeration.recall(z);if(!V.ok){console.error("[LiveFeed] Recall failed:",V.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}D.recalled=!0;let ae=c(D.id);ae&&ae.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function e(D,z,V){if(!(!z||!await(D==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,z))){if(V){let Te=T.find(Ne=>Ne.id===V);Te&&(Te.muted=!0)}else T.forEach(Te=>{D==="keyword"&&Te.data.text===z&&(Te.muted=!0),D==="fingerprint"&&Te.data.fingerprint===z&&(Te.muted=!0)});t()}}function c(D){if(!h||!D)return null;let z=h.children;for(let V=0;V<z.length;V++)if(z[V].dataset&&z[V].dataset.id===D)return z[V];return null}function r(){let D=document.activeElement,z=D&&D.closest?D.closest(".admin-live-feed-row"):null;return z?z.dataset.id:null}function f(D){if(!D)return;let z=c(D);z&&document.activeElement!==z&&z.focus({preventScroll:!0})}function t(){if(!h)return;let D=r(),z=document.createDocumentFragment(),V=T.filter(ae=>A(ae)&&k(ae));for(let ae=V.length-1;ae>=0;ae--)z.appendChild(a(V[ae]));if(h.textContent="",z.childNodes.length===0){let ae=L?u("paused"):T.length===0?u("empty"):u("no-result");h.appendChild(ae)}else h.appendChild(z);g(),f(D)}function s(D){if(!h||!A(D)||!k(D))return null;let z=h.querySelector("[data-empty-kind='live-feed']");z&&z.remove();let V=h.scrollTop<=8,ae=a(D);if(V)h.insertBefore(ae,h.firstChild);else{let fe=h.scrollHeight;h.insertBefore(ae,h.firstChild),h.scrollTop+=h.scrollHeight-fe,y+=1}return ae}function l(){let D=T.length-200;if(D<=0)return;T.splice(0,D).forEach(V=>{let ae=c(V.id);ae&&ae.remove()})}function g(){K(),J(),B()}function F(D,z){let V={ts:typeof z=="number"&&z>0?z*1e3:Date.now(),data:D,id:D&&D.message_id?"m"+D.message_id:"e"+ ++I};if(D&&D.status==="blocked"&&(V.muted=!0),L){C.push(V),J(),B();return}T.push(V),s(V),l(),g()}function B(){let D=document.querySelector("[data-lf-jump]"),z=document.querySelector("[data-lf-jump-n]");if(!D||!z)return;let V=C.length,ae=V>0?V:y;ae>0?(D.hidden=!1,z.textContent=String(ae)):D.hidden=!0}function N(){L&&se(),y=0,h&&(h.scrollTop=0),B()}function K(){let D=document.querySelector("[data-lf-state]");D&&(D.className=L?"ui-status is-warning":"ui-status is-success",D.textContent=L?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function J(){let D=document.getElementById(w)||document,z=(V,ae)=>{let fe=D.querySelector(V);fe&&(fe.textContent=String(ae))};z("[data-cnt-all]",T.length),z("[data-cnt-mut]",T.filter(V=>V.muted).length)}function se(){if(L=!L,h&&h.setAttribute("aria-live",L?"off":"polite"),q&&(q.textContent=L?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),q.classList.toggle("is-primary",L),q.classList.toggle("is-ghost",!L)),L)J(),B();else{for(let D of C)T.push(D);C=[],T.length>200&&T.splice(0,T.length-200),y=0,t()}}function G(){let D=document.getElementById("settings-grid");if(!D)return!1;let z=`
      <div id="${w}" class="admin-live-feed-page admin-lf-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`;return D.insertAdjacentHTML("beforeend",z),!0}let R=!1,v=null,S=0,U=1500,O=15e3,W=null,Z=!1,ne=3e4,re=null,me=!1,ge=0;function Le(){return!!(re&&window.EventSource&&re.readyState===window.EventSource.OPEN)}function xe(){Le()&&Date.now()-ge<ne||Me()}async function Me(){if(Z){me=!0;return}Z=!0,ge=Date.now();try{let D=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(S),{credentials:"same-origin"});if(!D.ok)return;let z=await D.json();if(Array.isArray(z.entries)){for(let V of z.entries)if(!(!V||!V.data)){if(typeof V.seq=="number"){if(V.seq<=S)continue;S=V.seq}F(V.data,V.ts)}}typeof z.next_since=="number"&&z.next_since>S&&(S=z.next_since)}catch{}finally{Z=!1,me&&(me=!1,Me())}}function X(){let D=W&&!document.hidden&&window.EventSource;D&&!re?(re=new EventSource("/admin/live-feed/events"),re.onmessage=z=>{let V=Number(z.data);(!Number.isFinite(V)||V>S)&&Me()}):!D&&re&&(re.close(),re=null)}function ie(){let D=document.getElementById("admin-mobile-nav-root");return D&&getComputedStyle(D).display!=="none"}let ce=null,de=!1;function ve(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function pe(D){let z=document.querySelector("[data-mn-badge='pending']");z&&(z.textContent!==String(D)&&(z.textContent=String(D)),z.toggleAttribute("hidden",D===0));let V=document.getElementById(w);if(!V)return;let ae=V.querySelector("[data-cnt-q]");ae&&ae.textContent!==String(D)&&(ae.textContent=String(D));let fe=V.querySelector("[data-lf-pending-link]");fe&&fe.classList.toggle("has-pending",D>0)}async function we(){if(!(de||ve()||document.hidden||!(W||ie()))){de=!0;try{let D=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!D.ok)return;let z=await D.json(),V=Array.isArray(z.pending)?z.pending.length:0;ve()||pe(V)}catch{}finally{de=!1}}}function Ce(){if(R)return;R=!0;function D(){clearInterval(v),clearInterval(ce),X()}function z(){clearInterval(ce),!(document.hidden||!(W||ie()))&&(we(),ce=setInterval(we,W?5e3:8e3))}function V(fe=!1){D(),!document.hidden&&((W||fe)&&Me(),X(),v=setInterval(xe,W?U:O),z())}function ae(fe){if(W===fe)return;let Te=W===null;W=fe,V(Te)}document.addEventListener("admin-route-applied",({detail:fe})=>{ae(fe.route==="live")}),queueMicrotask(()=>{W===null&&ae(!0)}),document.addEventListener("visibilitychange",()=>V()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",z),window.addEventListener("beforeunload",D)}function Be(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(w)&&G()&&(ee(),t())}function ee(){h=document.getElementById("liveFeedList"),q=document.getElementById("liveFeedPauseBtn"),_=document.getElementById("liveFeedSearch");let D=document.getElementById("liveFeedClearBtn"),z=document.querySelectorAll(".admin-live-feed-tab");q&&q.addEventListener("click",se),D&&D.addEventListener("click",()=>{T=[],C=[],y=0,t()});let V=document.querySelector("[data-lf-jump-btn]");if(V&&V.addEventListener("click",N),h&&h.addEventListener("scroll",()=>{h.scrollTop<=8&&y>0&&(y=0,B())},{passive:!0}),z.forEach(ae=>{ae.addEventListener("click",()=>{z.forEach(fe=>fe.classList.remove("is-active")),ae.classList.add("is-active"),E=ae.dataset.tab||"all",t()})}),_){let ae=null;_.addEventListener("input",()=>{clearTimeout(ae),ae=setTimeout(()=>{j=_.value.trim(),t()},200)})}Ce()}function te(D){if(!("ontouchstart"in window))return;let z=0,V=0,ae=0,fe=null,Te=null,Ne=!1;function je(Re){if(Re.querySelector(".admin-live-feed-row__swipe-actions"))return;let qe=Re.dataset.id,Fe=T.find(Je=>Je.id===qe),Ue=!!(Fe&&Fe.data&&Fe.data.message_id),Ke=document.createElement("div");Ke.className="admin-live-feed-row__swipe-actions",Ke.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Ue?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Ke.addEventListener("click",function(Je){let ze=Je.target.closest("[data-swipe-act]");if(!ze||ze.disabled)return;let Ve=Re.dataset.id,We=T.find(Ye=>Ye.id===Ve);if(!We||!We.data)return;let Qe=ze.dataset.swipeAct;Qe==="ban"?We.data.fingerprint&&e("fingerprint",We.data.fingerprint,Ve):Qe==="recall"&&n(We),Re.classList.remove("is-swiped")}),Re.appendChild(Ke)}D.addEventListener("touchstart",function(Re){let qe=Re.target.closest(".admin-live-feed-row");qe&&(Re.target.closest(".admin-live-feed-row__swipe-actions")||(fe=qe,Ne=!1,z=Re.touches[0].clientX,V=Re.touches[0].clientY,ae=0))},{passive:!0}),D.addEventListener("touchmove",function(Re){if(!fe||Ne)return;let qe=Re.touches[0],Fe=qe.clientX-z,Ue=qe.clientY-V;if(Math.abs(Ue)>Math.abs(Fe)&&Math.abs(Ue)>12){Ne=!0;return}if(ae=Fe,Fe<-10){je(fe),Te=fe,fe.classList.add("is-swiping");let Ke=Math.max(-180,Fe);fe.style.transform=`translateX(${Ke}px)`}else Fe>10&&fe.classList.contains("is-swiped")&&(fe.style.transform="")},{passive:!0}),D.addEventListener("touchend",function(){fe&&(fe.classList.remove("is-swiping"),fe.style.transform="",ae<=-60?fe.classList.add("is-swiped"):fe.classList.remove("is-swiped"),fe=null,Te=null,ae=0)},{passive:!0})}function ue(){return h?Array.from(h.querySelectorAll(".admin-live-feed-row")):[]}function le(){let D=ue(),z=document.activeElement;for(let V of D)if(V===z||V.contains(z))return V;return null}function Ee(D){let z=ue();if(!z.length)return!1;let V=le(),ae=V?z.indexOf(V)+D:D>0?0:z.length-1;return ae=Math.max(0,Math.min(z.length-1,ae)),z[ae].focus(),z[ae].scrollIntoView({block:"nearest"}),!0}function $e(D){let z=le();if(!z)return!1;let V=T.find(fe=>fe.id===z.dataset.id);if(!V)return!1;let ae=D==="keyword"?V.data.text:V.data.fingerprint;return ae?(e(D,ae,V.id),!0):!1}window.AdminLiveFeed={updatePending:pe,getEntries:function(){return T.slice()},isVisible:function(){return!!(h&&h.offsetParent!==null)},isPaused:function(){return L},moveFocus:Ee,blockFocused:$e,togglePause:function(){se()}},document.addEventListener("admin-panel-rendered",Be),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Be):Be()})()});var jt=Se(()=>{(function(){"use strict";let d=a=>window.AdminUtils.escapeHtml(String(a??"")),p=(a,i)=>ServerI18n.t(a,i);function o(a,i){if(a==null)return"";if(typeof a=="string")return a;if(typeof a!="object")return"";if(a[i])return a[i];if(a.en)return a.en;let n=Object.keys(a).find(e=>typeof a[e]=="string"&&a[e]);return n?a[n]:""}function w(){return window.ServerI18n&&ServerI18n.currentLang||"en"}function M(a){return"/admin/plugins/"+encodeURIComponent(a)+"/settings"}function T(a){let i=/^#?([0-9a-fA-F]{6})$/.exec(String(a||""));return i?"#"+i[1].toLowerCase():"#ffffff"}function C(a,i){return a+"-f-"+i}function L(a,i,n,e){let c=`id="${d(n)}" name="${d(a.key)}" data-ps-key="${d(a.key)}" aria-describedby="${d(e)}"`;switch(a.type){case"textarea":return`<textarea ${c} class="admin-ui-input admin-ps-textarea" rows="3" maxlength="${a.max_length}">${d(i)}</textarea>`;case"number":{let r=[a.min!=null?`min="${a.min}"`:"",a.max!=null?`max="${a.max}"`:"",`step="${a.step!=null?a.step:a.integer?1:"any"}"`].join(" ");return`<input ${c} type="number" class="admin-ui-input admin-ps-number" value="${d(i)}" ${r} />`}case"bool":return`<input ${c} type="checkbox" class="admin-ui-checkbox admin-ps-check" ${i?"checked":""} />`;case"select":return`<select ${c} class="admin-ui-select">${a.options.map(r=>`<option value="${d(r.value)}" ${r.value===i?"selected":""}>${d(o(r.label,w()))}</option>`).join("")}</select>`;case"color":return`<input ${c} type="color" class="admin-ps-color" value="${T(i)}" />`;default:return`<input ${c} type="text" class="admin-ui-input" maxlength="${a.max_length}" value="${d(i)}" />`}}function j(a,i,n){let e=C(n,a.key),c=e+"-err",r=e+"-help",f=d(o(a.label,w())||a.key),t=o(a.help,w());return`
      <div class="admin-ps-field${a.type==="bool"?" is-bool":""}" data-ps-field="${d(a.key)}">
        <label class="admin-ps-label" for="${d(e)}">${f}</label>
        <div class="admin-ps-control">${L(a,i,e,t?r+" "+c:c)}</div>
        ${t?`<p class="admin-ps-help" id="${d(r)}">${d(t)}</p>`:""}
        <p class="admin-ps-err" id="${d(c)}" aria-live="polite"></p>
      </div>`}function E(a,i,n){let e=(i.schema||[]).map(c=>j(c,(i.values||{})[c.key],n)).join("");return`
      <form class="admin-ps-form" data-ps-plugin="${d(a)}" novalidate>
        ${e}
        <div class="admin-ps-actions">
          <button type="submit" class="admin-ui-action is-primary">${d(p("pluginsSettingsSave"))}</button>
          <button type="button" class="admin-ui-action" data-ps-reset>${d(p("pluginsSettingsReset"))}</button>
          <span class="admin-ps-status" data-ps-status role="status"></span>
        </div>
      </form>`}function I(a,i){let n={};return i.forEach(e=>{let c=h(a,e.key);c&&(e.type==="bool"?n[e.key]=!!c.checked:e.type==="number"?n[e.key]=c.value.trim()===""?null:Number(c.value):e.type==="color"?n[e.key]=String(c.value||"").replace(/^#/,"").toUpperCase():n[e.key]=c.value)}),n}function y(a,i){switch(i){case"too_long":return p("pluginsSettingErrTooLong",{n:a?a.max_length:""});case"min":return p("pluginsSettingErrMin",{n:a?a.min:""});case"max":return p("pluginsSettingErrMax",{n:a?a.max:""});case"integer":return p("pluginsSettingErrInteger");case"option":return p("pluginsSettingErrOption");case"color":return p("pluginsSettingErrColor");case"control_chars":return p("pluginsSettingErrControl");default:return p("pluginsSettingErrType")}}function h(a,i){return[...a.querySelectorAll("[data-ps-key]")].find(n=>n.dataset.psKey===i)||null}function q(a,i){let n=[...a.querySelectorAll("[data-ps-field]")].find(e=>e.dataset.psField===i);return n?n.querySelector(".admin-ps-err"):null}function _(a){a.querySelectorAll(".admin-ps-err").forEach(i=>{i.textContent=""}),a.querySelectorAll("[aria-invalid]").forEach(i=>i.removeAttribute("aria-invalid"))}function x(a,i,n){let e=a.querySelector("[data-ps-status]");e&&(e.textContent=i,e.classList.toggle("is-error",n===!1))}async function $(a,i){let n=await window.csrfFetch(M(a),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}),e=await n.json().catch(()=>({}));return{ok:n.ok,status:n.status,data:e}}function P(a,i,n){let e=a.querySelector("form"),c=n.schema||[],r=t=>e.querySelectorAll("button").forEach(s=>{s.disabled=t});async function f(t){_(e),x(e,"",null),r(!0);try{let s=await $(i,t);if(s.ok){await A(a,i,t.reset?p("pluginsSettingsResetDone"):p("pluginsSettingsSaved"),t.reset?"[data-ps-reset]":'button[type="submit"]');return}if(s.data&&s.data.code==="invalid_setting"&&s.data.field){let l=c.find(B=>B.key===s.data.field),g=h(e,s.data.field),F=q(e,s.data.field);F&&(F.textContent=y(l,s.data.reason)),g&&(g.setAttribute("aria-invalid","true"),g.focus()),x(e,p("pluginsSettingsFixField"),!1)}else s.status===404?x(e,p("pluginsSettingsGone"),!1):x(e,p("pluginsSettingsSaveFailed"),!1)}catch{x(e,p("pluginsSettingsSaveFailed"),!1)}finally{r(!1)}}e.addEventListener("submit",t=>{t.preventDefault(),f({values:I(e,c)})}),e.querySelector("[data-ps-reset]").addEventListener("click",()=>f({reset:!0}))}async function A(a,i,n,e){let c=a.id||"ps";try{let r=await fetch(M(i),{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);let f=await r.json();a.innerHTML=E(i,f,c),P(a,i,f);let t=a.querySelector("form");if(e){let s=t.querySelector(e);s&&s.focus()}n&&setTimeout(()=>x(t,n,!0),50)}catch{a.innerHTML=`<p class="admin-ps-loadfail" role="alert">${d(p("pluginsSettingsLoadFailed"))}</p>`}}function k(a){let i=document.getElementById(a.getAttribute("aria-controls"));if(!i)return;let n=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",n?"false":"true"),i.hidden=n,n||(i.innerHTML=`<p class="admin-ps-loading">${d(p("pluginsSettingsLoading"))}</p>`,A(i,a.dataset.pluginName))}document.addEventListener("admin-undo-applied",a=>{!a.detail||a.detail.area!=="plugin-settings"||document.querySelectorAll(".admin-plugins-settings:not([hidden])").forEach(i=>{let n=i.dataset.pluginName;n&&A(i,n)})});function m(a){return"plugin-settings-"+Array.from(String(a)).map(i=>i.codePointAt(0).toString(16)).join("-")}function b(a){return[...a.querySelectorAll(".admin-plugins-settings:not([hidden])")].map(i=>i.dataset.pluginName)}function u(a,i){(i||[]).forEach(n=>{let e=[...a.querySelectorAll(".admin-plugins-settings-btn")].find(c=>c.dataset.pluginName===n);e&&e.getAttribute("aria-expanded")!=="true"&&k(e)})}window.AdminPluginSettings={pickText:o,readForm:I,errorText:y,renderField:j,settingsUrl:M,toggle:k,toColorInput:T,panelId:m,openPanels:b,reopen:u}})()});var Ht=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var d=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="system"||i.leaf!=="integrations")return;let n=document.getElementById("settings-grid");n&&!document.getElementById("sec-plugins")&&p(n)});function p(i){let n=`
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
      `;i.insertAdjacentHTML("beforeend",n);let e=document.querySelector("[data-console-filters]");e&&e.addEventListener("click",r=>{let f=r.target.closest("[data-console-filter]");f&&(e.querySelectorAll("[data-console-filter]").forEach(t=>t.classList.toggle("is-active",t===f)),M=f.dataset.consoleFilter,E())}),document.getElementById("pluginsReloadBtn").addEventListener("click",a);let c=document.getElementById("sec-plugins");c.addEventListener("toggle",()=>{c.open&&h()}),y()}let o=0,w=0,M="all",T=[],C=80;function L(i){let n=(i||"INFO").toUpperCase();return n==="ERROR"?"is-error":n==="WARN"?"is-warn":n==="DEBUG"?"is-debug":"is-info"}function j(i){let n=new Date(i*1e3),e=c=>String(c).padStart(2,"0");return`${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}function E(){let i=document.getElementById("pluginsConsoleBody");if(!i)return;let n=M==="all"?T:T.filter(e=>(e.level||"INFO").toUpperCase()===M);if(n.length===0){let e=M==="all"?ServerI18n.t("pluginsConsoleEmptyAll"):ServerI18n.t("pluginsConsoleEmptyLevel",{level:M});i.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${e}</span>
          </div>`;return}i.innerHTML=n.map(e=>{let c=j(e.ts),r=(e.msg||"").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s]),f=(e.plugin||"\u2014").replace(/[<>&"]/g,s=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[s]),t=(e.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${c}</span>
          <span class="lv ${L(e.level)}">${t}</span>
          <span class="plg">${f}</span>
          <span class="msg">${r}</span>
        </div>`}).join("")}async function I(){try{let i=await fetch(`/admin/plugins/console?since=${o}`,{credentials:"same-origin"});if(!i.ok)return;let n=await i.json();if(!Array.isArray(n.events)||n.events.length===0)return;for(T.unshift(...n.events);T.length>C;)T.pop();o=n.latest_seq||o,E()}catch{}}function y(){w||(w=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:I}))}async function h(){let i=document.getElementById("pluginsList");if(i)try{let n=await csrfFetch("/admin/plugins/list");if(!n.ok)throw new Error(`HTTP ${n.status}`);let e=await n.json(),c=e.plugins||[];if(q(e.upload_allowed!==!1),c.length===0){i.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",_([]);return}let r=window.AdminPluginSettings.openPanels(i);i.innerHTML=c.map(x).join(""),b(i),window.AdminPluginSettings.reopen(i,r),_(c)}catch(n){console.error("Failed to load plugins:",n),i.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function q(i){let n=document.getElementById("pluginsUploadBtn");n&&(n.disabled=!i,n.toggleAttribute("data-upload-disabled",!i),n.textContent=ServerI18n.t(i?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),i?n.removeAttribute("title"):n.title="ALLOW_PLUGIN_UPLOAD")}function _(i){let n=i.length,e=i.filter(s=>s.enabled).length,c=n-e,r=i.map(s=>s.priority).filter(s=>typeof s=="number"),f=r.length?Math.round(r.reduce((s,l)=>s+l,0)/r.length):null,t=(s,l)=>{document.querySelectorAll(`[data-plugins-stat="${s}"]`).forEach(g=>{g.textContent=l})};t("loaded",n),t("running",e),t("paused",c),t("priority",f??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(s=>{s.textContent=n})}function x(i){let{name:n,version:e,description:c,priority:r,enabled:f,is_user:t,file:s,has_settings:l}=i,g=window.AdminPluginSettings.panelId(n),F=l?`<button type="button" class="admin-ui-action admin-plugins-settings-btn"
            data-plugin-name="${d(n)}" aria-expanded="false" aria-controls="${d(g)}">${ServerI18n.t("pluginsSettingsBtn")}</button>`:"",B=l?`<div class="admin-plugins-settings" id="${d(g)}" data-plugin-name="${d(n)}" hidden></div>`:"",N=`plugin-toggle-${n}`,K=A(r),J=m(r),se=P(i),G=t&&s?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${d(s)}"
            data-plugin-name="${d(n)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${d(n)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${d(n)}">
          <span class="admin-plugins-dot ${f?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${d(n)}</div>
            ${c?`<div class="desc">${d(c)}</div>`:""}
            ${F}
          </div>
          <span class="admin-plugins-ver">${e?"v"+d(e):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${K}">${window.AdminUtils.joinList([r!=null?String(r):"\u2014",J])}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${k(se)}">${se}</span>
          <div class="admin-plugins-toggle-cell">
            ${G}
            <label class="admin-plugins-switch" for="${N}">
              <input type="checkbox" id="${N}" role="switch"
                aria-checked="${!!f}" aria-label="Toggle plugin ${d(n)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${d(n)}"
                ${f?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
        ${B}
      `}async function $(i,n){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:i}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:n}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let c=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:n})}),r=await c.json().catch(()=>({}));if(!c.ok){showToast(r.error||ServerI18n.t("pluginsToastRemoveFailed",{status:c.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:i}),!0),await h()}catch(c){showToast(ServerI18n.t("pluginsToastNetError",{msg:c.message||""}),!1)}}function P(i){let n=i.file||i.path||i.source||"";if(typeof n=="string"){if(n.endsWith(".py"))return"PY";if(n.endsWith(".js"))return"JS"}return(i.language||"PY").toUpperCase()}function A(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function k(i){return i==="JS"?"is-cyan":i==="PY"?"is-warn":"is-muted"}function m(i){return i==null?"":i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL"}function b(i){i.querySelectorAll(".plugin-toggle").forEach(n=>{n.addEventListener("change",async function(){let e=this.dataset.pluginName,c=this.checked;await u(e,c,this)})}),i.querySelectorAll(".admin-plugins-settings-btn").forEach(n=>{n.addEventListener("click",function(){window.AdminPluginSettings.toggle(this)})}),i.querySelectorAll(".plugin-uninstall").forEach(n=>{n.addEventListener("click",function(){$(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function u(i,n,e){let c=n?"/admin/plugins/enable":"/admin/plugins/disable";try{let r=await csrfFetch(c,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})});if(!r.ok){let f=await r.json().catch(()=>({}));throw new Error(f.error||`HTTP ${r.status}`)}showToast(n?ServerI18n.t("pluginEnabled").replace("{name}",i):ServerI18n.t("pluginDisabled").replace("{name}",i),!0)}catch(r){console.error(`Failed to ${n?"enable":"disable"} plugin:`,r),showToast(r.message||ServerI18n.t("operationFailed"),!1),e&&(e.checked=!n)}}async function a(){let i=document.getElementById("pluginsReloadBtn");i&&(i.disabled=!0);try{let n=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!n.ok){let e=await n.json().catch(()=>({}));throw new Error(e.error||`HTTP ${n.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await h()}catch(n){console.error("Failed to reload plugins:",n),showToast(n.message||ServerI18n.t("reloadFailed"),!1)}finally{i&&(i.disabled=!1)}}})})()});var Ut=Se(()=>{(function(){"use strict";let d=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},p={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},o=null,w=null;function M(){return o||(o=document.createElement("div"),o.className="admin-pu-backdrop",o.hidden=!0,o.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(o),o.addEventListener("click",a=>{(a.target.matches("[data-pu-close]")||a.target===o)&&u()}),o)}function T(a){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((n,e)=>{let c=e+1,r=c<a,t=r?"is-done":c===a?"is-active":"";return(e>0?`<span class="admin-pu-step-line ${r?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${t}">
          <span class="circle">${r?"\u2713":c}</span>
          <span class="label">${n}</span>
        </div>`}).join("")}function C(a,i){w.step=a;let n=o.querySelector("[data-pu-steps]");n&&(n.innerHTML=T(a));let e=o.querySelector("[data-pu-body]");e&&(e.innerHTML=i)}function L(a){let i=a==="error-type"?ServerI18n.t("pluginsUploadErrorType"):a==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):a==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):a==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),n=(a||"").startsWith("error")?"\u2715":a==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(a||"").startsWith("error")?"is-error":a==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${n}</div>
          <div class="admin-pu-dropzone-msg">${d(i)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function j(){let a=o.querySelector("[data-pu-dropzone]"),i=o.querySelector("[data-pu-file]"),n=o.querySelector("[data-pu-browse]");n&&n.addEventListener("click",()=>i&&i.click()),i&&i.addEventListener("change",()=>{i.files&&i.files[0]&&E(i.files[0])}),a&&(a.addEventListener("click",()=>i&&i.click()),a.addEventListener("dragover",e=>{e.preventDefault(),a.classList.add("is-over")}),a.addEventListener("dragleave",()=>a.classList.remove("is-over")),a.addEventListener("drop",e=>{e.preventDefault(),a.classList.remove("is-over");let c=e.dataTransfer&&e.dataTransfer.files;if(!(!c||c.length===0)){if(c.length>1){C(1,L("error-multi")),j();return}E(c[0])}}))}function E(a){if(!a.name.match(/\.py$/i)){C(1,L("error-type")),j();return}if(a.size>256*1024){C(1,L("error-size")),j();return}w.file=a,C(2,I(a.name)),y(a)}function I(a){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${d(a)}</div>
      </div>`}async function y(a){try{let i=new FormData;i.append("file",a);let n=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:i}),e=await n.json().catch(()=>({}));if(!n.ok&&!e.validation){window.showToast?.(e.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:n.status}),!1),C(1,L()),j();return}w.manifest=e.manifest||{},w.validation=e.validation||{},w.filename=e.filename||a.name,h(w)}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),C(1,L()),j()}}function h(a){let i=a.manifest||{},n=a.validation||{},e="";if(!n.syntax_ok)e=q(n.syntax_err,a);else if(Object.keys(i).length===0)e=_(a);else{let c=(n.deps||[]).some(r=>r.status==="missing");e=P(i,n,a,c)}C(2,`<div class="admin-pu-step2">${e}</div>`),A()}function q(a,i){let n=a&&a.line?a.line:"?",e=a&&a.msg?a.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>${ServerI18n.t("pluginsUploadSyntaxLine",{n})}</span>
        </div>
        <pre class="admin-pu-syntax-body">${d(`>>> ${i.filename}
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
      </footer>`}function x(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function $(a){if(a==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let i=x(a),n=a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${i}">${window.AdminUtils.joinList([a,n])}</span>`}function P(a,i,n,e){let c=a.name||n.filename.replace(/\.(py|js)$/i,""),r=a.version?`v${d(a.version)}`:"\u2014",f=a.author?`@${d(a.author.replace(/^@/,""))}`:"\u2014",t=a.description||ServerI18n.t("pluginsUploadNoDescription"),s="PY",l="is-warn",g=Array.isArray(a.permissions)?a.permissions:[],F=Object.keys(p).map(se=>{let G=g.includes(se);return`
        <div class="admin-pu-perm-row ${G?"is-req":"is-not"}">
          <span class="dot">${G?"\u25CF":"\u25CB"}</span>
          <span class="key">${d(se)}</span>
          <span class="label">${d(ServerI18n.t(p[se]))}</span>
        </div>`}).join(""),B=i.deps||[],N=B.map(se=>{let G=se.status==="ok"?"is-ok":se.status==="warn"?"is-warn":"is-err",R=se.status==="ok"?"\u2713":se.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${G}">
          <span class="dot">${R}</span>
          <span class="name">${d(se.name)}</span>
          <span class="note">${d(se.note||"")}</span>
        </div>`}).join(""),K=i.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${d(c)}</span>`})}
      </div>`:"",J=B.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${N}</div>
      </section>`;return`
      ${K}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${d(c)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${r}</span>
          <span class="author">${f}</span>
          <span class="admin-ui-pill admin-pu-pill ${l}" style="margin-left:auto">${s}</span>
        </div>
        <div class="admin-pu-manifest-desc">${d(t)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${$(a.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${F}</div>
        </section>
        ${J}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${e?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${e?"disabled":""} data-pu-confirm>${e?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function A(){let a=o.querySelector("[data-pu-back]");a&&a.addEventListener("click",()=>{w.file=null,w.manifest=null,w.validation=null,C(1,L()),j()});let i=o.querySelector("[data-pu-confirm]");i&&i.addEventListener("click",()=>k());let n=o.querySelector("[data-pu-no-manifest-ack]");n&&i&&n.addEventListener("change",()=>{i.disabled=!n.checked})}function k(){let a=w.manifest||{},i=a.name||(w.filename||"").replace(/\.(py|js)$/i,""),n=a.version?`v${d(a.version)}`:"\u2014",e=Array.isArray(a.permissions)?a.permissions:[],c=e.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:e.map(t=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${d(t)}</span></div>`).join("");C(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${d(i)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${n}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${c}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${d(w.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:a.priority!=null?a.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let r=o.querySelector("[data-pu-install]");r&&r.addEventListener("click",m);let f=o.querySelector("[data-pu-back]");f&&f.addEventListener("click",()=>h(w))}async function m(){C(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let a=new FormData;a.append("file",w.file);let i=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:a}),n=await i.json().catch(()=>({}));if(!i.ok){window.showToast?.(n.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:i.status}),!1),h(w);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:n.name||w.filename}),!0),u();let e=document.getElementById("pluginsReloadBtn");e&&e.click()}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),h(w)}}function b(){M(),w={step:1,file:null,manifest:null,validation:null,filename:null},C(1,L()),j(),o.hidden=!1,document.body.classList.add("admin-pu-open")}function u(){o&&(o.hidden=!0,document.body.classList.remove("admin-pu-open"),w=null)}window.AdminPluginUpload={open:b,close:u},document.addEventListener("click",a=>{let i=a.target.closest("#pluginsUploadBtn");i&&!i.disabled&&(a.preventDefault(),b())})})()});var Kt=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;function p(r){var f=Math.max(0,Math.min(10,Number(r)||0));if(f===0)return ServerI18n.t("whBackoffNone");for(var t=[],s=0;s<f;s++)t.push(String(Math.pow(2,s)));return ServerI18n.t("whBackoffValue",{list:t.join(ServerI18n.t("whListSep"))})}let o="sec-webhooks",w=12e3,M=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function T(r,f){return r?r.length>f?r.slice(0,f)+"\u2026":r:""}function C(r){if(!r)return"\u2014";try{let f=new Date(r),t=Math.max(0,(Date.now()-f.getTime())/1e3);return t<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(t)}):t<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(t/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(t/86400)})}catch{return"\u2014"}}function L(r){if(!r)return"\u2014";try{return new URL(r).hostname}catch{return T(r,30)}}function j(r){return r==="active"?"is-success":r==="degraded"?"is-warn":"is-muted"}let E={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:M,eventCatalogLoaded:!1};function I(){let r=document.getElementById("settings-grid");!r||document.getElementById(o)||(r.insertAdjacentHTML("beforeend",`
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
                <span class="admin-ui-monolabel">${ServerI18n.t("webhooksDeliveryLogLabel")}${ServerI18n.t("uiListSep")}${ServerI18n.t("webhooksLogLiveLabel")}</span>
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
    `),y())}function y(){let r=document.getElementById(o);if(!r)return;let f=document.getElementById("wh-register-form");f&&f.addEventListener("submit",async s=>{s.preventDefault();let l=document.getElementById("wh-url").value.trim();if(!l)return;let g=Array.from(f.querySelectorAll('input[name="wh-event"]:checked')).map(K=>K.value);if(g.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let F=document.getElementById("wh-format").value,B=document.getElementById("wh-secret").value.trim(),N={url:l,events:g,format:F};B&&(N.secret=B);try{let K=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)}),J=await K.json();K.ok&&J.hook_id?(showToast(ServerI18n.t("webhookRegistered")),f.reset(),P(),f.hidden=!0,await h()):showToast(J.error||ServerI18n.t("registrationFailed"),!1)}catch(K){console.error("Webhook register error:",K),showToast(ServerI18n.t("registrationFailed"),!1)}});async function t(s){let l=r.querySelector("[data-wh-try-result]"),g=document.getElementById("wh-url").value.trim(),F=Array.from(f.querySelectorAll('input[name="wh-event"]:checked')).map(K=>K.value);if(!g){document.getElementById("wh-url").focus();return}if(F.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let B={url:g,events:F,format:document.getElementById("wh-format").value},N=document.getElementById("wh-secret").value.trim();N&&(B.secret=N),s.disabled=!0,l.hidden=!1,l.dataset.state="pending",l.textContent=ServerI18n.t("webhooksTrySending");try{let K=await csrfFetch("/admin/webhooks/try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(B)}),J=await K.json().catch(()=>({}));if(K.ok&&J.ok)l.dataset.state="ok",l.textContent=ServerI18n.t("webhooksTryOk",{status:J.status});else{l.dataset.state="fail";let se=J.error==="Validation failed"?ServerI18n.t("webhooksTryInvalid"):J.error||"";l.textContent=ServerI18n.t("webhooksTryFail",{reason:se})}}catch(K){l.dataset.state="fail",l.textContent=ServerI18n.t("webhooksTryFail",{reason:String(K&&K.message||K)})}finally{s.disabled=!1}}r.addEventListener("click",s=>{if(s.target.closest("[data-wh-action='show-add']")){f&&(f.hidden=!1);return}if(s.target.closest("[data-wh-action='hide-add']")){f&&(f.hidden=!0);return}let F=s.target.closest("[data-wh-action='try']");if(F){t(F);return}let B=s.target.closest("[data-wh-log-filter]");if(B){E.deliveryFilter=B.dataset.whLogFilter,r.querySelectorAll("[data-wh-log-filter]").forEach(S=>{S.classList.toggle("is-active",S.dataset.whLogFilter===E.deliveryFilter)}),u();return}let N=s.target.closest("[data-wh-action='test']");if(N){s.stopPropagation(),n(N.dataset.whHookId);return}let K=s.target.closest("[data-wh-action='settings']");if(K){s.stopPropagation(),a(K.dataset.whHookId);return}if(s.target.closest("[data-wh-action='close-detail']")){E.selectedHookId=null,i(),m();return}let se=s.target.closest("[data-wh-action='detail-ping']");if(se){n(se.dataset.whHookId);return}let G=s.target.closest("[data-wh-action='detail-toggle']");if(G){e(G.dataset.whHookId,G.dataset.whNextEnabled==="1");return}let R=s.target.closest("[data-wh-action='detail-delete']");if(R){c(R.dataset.whHookId);return}let v=s.target.closest("[data-wh-hook-row]");if(v&&!s.target.closest("button")){a(v.dataset.whHookId);return}}),E.stopPoll||(E.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(o)},intervalMs:w,tick:h}))}async function h(){await x(),await Promise.all([q(),_()]),A(),m(),u(),i()}async function q(){try{let f=await(await csrfFetch("/admin/webhooks/list")).json();E.hooks=Array.isArray(f.webhooks)?f.webhooks:[]}catch{E.hooks=[]}}async function _(){try{let r=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!r.ok)return;let f=await r.json();E.deliveries=Array.isArray(f.deliveries)?f.deliveries:[],E.stats=f.stats||null}catch{}}async function x(){if(!E.eventCatalogLoaded)try{let r=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(r.ok){let f=await r.json(),t=Array.isArray(f.events)?f.events:[];t.length&&(E.eventCatalog=t)}}catch{}finally{E.eventCatalogLoaded=!0,P()}}function $(r){let f=r&&r.slug?String(r.slug):"";if(r&&r.labelKey){let F=ServerI18n.t(r.labelKey);return{slug:f,label:F?F+ServerI18n.t("uiListSep")+f:f,title:F}}let t=r&&r.zh?String(r.zh):"",s=r&&r.en?String(r.en):"",l=window.ServerI18n&&ServerI18n.currentLang||"zh",g=(r&&r[l]?String(r[l]):"")||s||t;return{slug:f,label:g?g+ServerI18n.t("uiListSep")+f:f,title:g}}function P(){let r=document.querySelector("[data-wh-register-events]");r&&(r.innerHTML=E.eventCatalog.map(function(f){let t=$(f);if(!t.slug)return"";let s=t.slug==="on_danmu"?" checked":"";return'<label title="'+d(t.title)+'"><input type="checkbox" name="wh-event" value="'+d(t.slug)+'"'+s+" /> "+d(t.label)+"</label>"}).join(""))}function A(){let r=document.querySelector("[data-wh-stats]");if(!r)return;let f=E.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};r.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${f.endpoints_enabled} / ${f.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${f.deliveries_24h.toLocaleString?f.deliveries_24h.toLocaleString():f.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${f.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${f.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:k()})}</div>
        <div class="v" style="color:${f.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${f.dropped_24h}</div>
      </div>`}function k(){return E.hooks.length&&E.hooks[0].retry_count||3}function m(){let r=document.getElementById("wh-list"),f=document.querySelector("[data-wh-count]");if(r){if(f&&(f.textContent=String(E.hooks.length)),E.hooks.length===0){r.innerHTML="";let t=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let s=document.getElementById("wh-register-form");s&&(s.hidden=!1),document.getElementById("wh-url")?.focus()}});t.dataset.emptyKind="webhooks",r.appendChild(t);return}r.innerHTML=E.hooks.map(b).join("")}}function b(r){let f=d(r.id||""),t=Number(r.success_count)||0,s=Number(r.fail_count)||0,l=t+s,g=l>0?Math.round(t/l*1e3)/10:100,F=r.enabled!==!1,B=Number(r.last_status)||null,N=F?B&&B>=400||r.last_error?"degraded":"active":"paused",K=N==="active"?"var(--hud-lime)":N==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",J=N==="active"?"ACTIVE":N==="degraded"?"DEGRADED":"PAUSED",se=E.selectedHookId===r.id?" is-selected":"",G=j(N),R=(r.events||[]).map(function(S){return'<span class="admin-ui-pill admin-wh-evt-chip">'+d(S)+"</span>"}).join(""),v=r.last_error?'<div class="admin-wh-card-warn">\u26A0 '+d(T(r.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${se}" data-wh-hook-row data-wh-hook-id="${f}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${K};box-shadow:${F?"0 0 6px "+K:"none"}"></span>
          <span class="name">${d(L(r.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${G}">${J}</span>
          <span class="last">${d(ServerI18n.t("webhooksLastDelivery",{when:C(r.last_delivery_at)}))}</span>
        </div>
        <div class="admin-wh-card-url">${d(r.url)}</div>
        <div class="admin-wh-card-events">${R}</div>
        ${v}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${g}%;background:${K}"></div></div>
            <span class="pct" style="color:${K}">${g}%</span>
          </div>
          <span class="counter ok">\u2713 ${t.toLocaleString()}</span>
          <span class="counter ${s>0?"fail":"fail-zero"}">\u2717 ${s}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${f}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${f}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function u(){let r=document.getElementById("wh-log-list");if(!r)return;let f=E.deliveries.filter(function(t){return E.deliveryFilter==="all"?!0:E.deliveryFilter==="failed"?!t.ok:E.deliveryFilter==="2xx"?t.code&&t.code>=200&&t.code<300:E.deliveryFilter==="5xx"?t.code&&t.code>=500:!0});if(f.length===0){r.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}r.innerHTML=f.map(function(t){let s=t.ts?new Date(t.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",l=t.code?String(t.code):"\u2014",g=t.ok?"var(--hud-lime)":"var(--hud-crimson)",F=t.duration_ms?t.duration_ms>=1e3?(t.duration_ms/1e3).toFixed(1)+"s":t.duration_ms+"ms":"\u2014",B=t.ok?"var(--color-text-strong)":"var(--hud-amber)",N=d(L(t.hook_url||"")),K=(t.retries||0)===0?"\u2014":"\xD7"+t.retries,J=(t.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${t.dropped?" is-dropped":""}">
          <span class="time">${d(s)}</span>
          <span class="code" style="color:${g};border-color:${g}55;background:${g}15;">${l}</span>
          <span class="dur" style="color:${B}">${d(F)}</span>
          <span class="ep">${N}</span>
          <span class="evt">${d(t.event||"")}</span>
          <span class="retry" style="color:${J}">${K}</span>
        </div>`}).join("")}function a(r){E.selectedHookId=r,m(),i()}function i(){let r=document.querySelector("[data-wh-detail]");if(!r)return;let f=E.hooks.find(function(N){return N.id===E.selectedHookId});if(!f){r.hidden=!0,r.innerHTML="";return}r.hidden=!1;let t=f.enabled!==!1,s=Number(f.last_status)||null,l=t?s&&s>=400||f.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",g=new Set(f.events||[]),F=E.eventCatalog.map(function(N){let K=$(N),J=g.has(K.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(J?"is-active is-on":"")+'" title="'+d(K.title)+'"><span aria-hidden="true">'+(J?"\u2713":"\u25CB")+"</span><span>"+d(K.label)+"</span></label>"}).join(""),B={event:f.events&&f.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:f.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};r.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+l+";box-shadow:0 0 6px "+l+'"></span><span class="name">'+d(L(f.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+F+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">'+ServerI18n.t("whMaxRetries")+'</span><span class="v">'+(f.retry_count!=null?f.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whBackoff")+'</span><span class="v">'+p(f.retry_count!=null?f.retry_count:3)+'</span></div><div><span class="k">'+ServerI18n.t("whTimeout")+'</span><span class="v">'+ServerI18n.t("whTimeoutValue",{n:10})+'</span></div><div><span class="k">'+ServerI18n.t("whHmacSign")+'</span><span class="v" style="color: var(--color-ink-success)">'+(f.secret?"SHA-256, X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+d(JSON.stringify(B,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+d(f.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+d(f.id)+'" data-wh-next-enabled="'+(t?"0":"1")+'">'+(t?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+d(f.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function n(r){if(r)try{let f=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r})}),t=await f.json();f.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(t.error||ServerI18n.t("testFailed"),!1),setTimeout(h,1500)}catch(f){console.error("Webhook test error:",f),showToast(ServerI18n.t("testFailed"),!1)}}async function e(r,f){if(r)try{let t=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r,enabled:f})}),s=await t.json();if(!t.ok){showToast(s.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let l=E.hooks.find(function(g){return g.id===r});l&&(l.enabled=s.enabled),showToast(s.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),A(),m(),i()}catch(t){console.error("Webhook toggle error:",t),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function c(r){if(!(!r||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let t=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:r})}),s=await t.json();t.ok?(showToast(ServerI18n.t("webhookDeleted")),E.selectedHookId===r&&(E.selectedHookId=null),h()):showToast(s.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("Webhook delete error:",t),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="system"&&r.leaf==="integrations"&&I()})})()});var Wt=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;let p="sec-sounds",o=null,w=[],M=[];async function T(){try{let m=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!m.ok)throw new Error(await m.text());let b=await m.json();w=b.sounds||[],M=b.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",w.length||"")}catch(m){console.error("Failed to fetch sounds:",m),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),w=[],M=[]}}async function C(m,b){let u=new FormData;u.append("file",m),u.append("name",b);let a=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:u}),i=await a.json();if(!a.ok)throw new Error(i.error||"Upload failed");return i}async function L(m){let b=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:m})}),u=await b.json();if(!b.ok)throw new Error(u.error||"Delete failed");return u}async function j(m){let b=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)}),u=await b.json();if(!b.ok)throw new Error(u.error||"Failed to add rule");return u}async function E(m){let b=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:m})}),u=await b.json();if(!b.ok)throw new Error(u.error||"Failed to delete rule");return u}function I(){let m=document.getElementById("soundsList");if(m){if(w.length===0){m.innerHTML="";var b=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});b.dataset.emptyKind="sounds",b.style.gridColumn="1 / -1",m.appendChild(b);return}m.innerHTML=w.map(function(a){var i=d(a.name),n=Math.round((a.volume!=null?a.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+d(a.name)+'"><div class="name" title="'+i+'">'+i+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+d(a.name)+'" min="0" max="100" step="1" value="'+n+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+d(a.name)+'" style="min-width:32px;text-align:right">'+n+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+d(a.name)+'">'+d(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+d(a.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),m.querySelectorAll(".sound-play-btn").forEach(function(a){a.addEventListener("click",function(){var i=a.dataset.name,n=w.find(function(e){return e.name===i});n&&(o&&(o.pause(),o=null),o=new Audio(n.url),o.volume=.5,o.play().catch(function(e){console.warn("Audio preview failed:",e)}))})}),m.querySelectorAll(".sound-delete-btn").forEach(function(a){a.addEventListener("click",async function(){var i=a.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await L(i),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",i),!0),await T(),I(),h()}catch(e){window.showToast(e.message,!1)}})});var u={};m.querySelectorAll(".sound-volume-slider").forEach(function(a){var i=a.dataset.name,n=m.querySelector('.sound-volume-label[data-name="'+CSS.escape(i)+'"]');a.addEventListener("input",function(){n&&(n.textContent=a.value+"%"),clearTimeout(u[i]),u[i]=setTimeout(function(){y(i,Number(a.value)/100)},300)}),a.addEventListener("change",function(){clearTimeout(u[i]),y(i,Number(a.value)/100)})})}}async function y(m,b){try{var u=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(m)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:b})}),a=await u.json();if(!u.ok){window.showToast(a.error||"Volume update failed",!1);return}var i=w.find(function(n){return n.name===m});i&&(i.volume=b),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(b*100)}),!0)}catch(n){console.warn("[admin-sounds] volume save failed:",n),window.showToast("Network error",!1)}}function h(){let m=document.getElementById("ruleSoundName");if(!m)return;let b=m.value;if(m.innerHTML="",w.length===0){let u=document.createElement("option");u.value="",u.textContent=ServerI18n.t("noSoundsAvailable"),u.disabled=!0,m.appendChild(u);return}w.forEach(u=>{let a=document.createElement("option");a.value=u.name,a.textContent=u.name,m.appendChild(a)}),b&&[...m.options].some(u=>u.value===b)&&(m.value=b)}function q(){let m=document.getElementById("rulesList");if(m){if(M.length===0){m.innerHTML="";var b=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});b.dataset.emptyKind="sound-rules",m.appendChild(b);return}m.innerHTML=M.map(function(u){var a=u.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):u.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",u.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",u.trigger_value),i=Math.round((u.volume!=null?u.volume:1)*100),n=ServerI18n.t("soundDetailLine").replace("{sound}",u.sound_name).replace("{vol}",i).replace("{cd}",u.cooldown!=null?u.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+d(String(u.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+d(a)+'</div><div class="admin-sounds-rule-detail">'+d(n)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+d(String(u.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),m.querySelectorAll(".sound-rule-del-btn").forEach(function(u){u.addEventListener("click",async function(){try{await E(u.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await T(),q()}catch(a){window.showToast(a.message,!1)}})})}}function _(){let m=document.getElementById("soundUploadBtn");m&&m.addEventListener("click",async()=>{let b=document.getElementById("soundFileInput"),u=document.getElementById("soundNameInput"),a=b.files[0];if(!a){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let i=u.value.trim();if(!i){window.showToast(ServerI18n.t("enterSoundName"),!1);return}m.disabled=!0,m.textContent=ServerI18n.t("uploadingStatus");try{await C(a,i),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",i),!0),b.value="",u.value="",await T(),I(),h()}catch(n){window.showToast(n.message,!1)}finally{m.disabled=!1,m.textContent=ServerI18n.t("soundsUploadIdle")}})}function x(){let m=document.getElementById("addRuleBtn");m&&m.addEventListener("click",async()=>{let b=document.getElementById("ruleTriggerType").value,u=document.getElementById("ruleTriggerValue").value.trim(),a=document.getElementById("ruleSoundName").value,i=document.getElementById("ruleVolume"),n=document.getElementById("ruleCooldown");if(b!=="all"&&!u){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!a){window.showToast(ServerI18n.t("selectSound"),!1);return}let e=parseInt(i.value,10)/100,c=parseInt(n.value,10)||0,r={trigger_type:b,trigger_value:b==="all"?"":u,sound_name:a,volume:Math.max(0,Math.min(1,e)),cooldown:Math.max(0,c)};m.disabled=!0;try{await j(r),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await T(),q()}catch(f){window.showToast(f.message,!1)}finally{m.disabled=!1}})}function $(){let m=document.getElementById("ruleTriggerType"),b=document.getElementById("ruleTriggerValue");if(!m||!b)return;function u(){m.value==="all"?(b.disabled=!0,b.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),b.value=""):m.value==="keyword"?(b.disabled=!1,b.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):m.value==="effect"&&(b.disabled=!1,b.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}m.addEventListener("change",u),u()}function P(){let m=document.getElementById("ruleVolume"),b=document.getElementById("ruleVolumeLabel");!m||!b||m.addEventListener("input",()=>{b.textContent=m.value+"%"})}function A(){return`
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
                  <input type="text" id="soundNameInput" placeholder="${d(ServerI18n.t("soundNamePlaceholder"))}" maxlength="100" class="admin-ui-input" />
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
                    <option value="keyword">${d(ServerI18n.t("triggerTypeKeyword"))}</option>
                    <option value="effect">${d(ServerI18n.t("triggerTypeEffect"))}</option>
                    <option value="all">${d(ServerI18n.t("triggerTypeAll"))}</option>
                  </select>
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerValue")}</span>
                  <input type="text" id="ruleTriggerValue" placeholder="${d(ServerI18n.t("triggerValueKeywordPlaceholder"))}" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field admin-sounds-form-full">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlSound")}</span>
                  <select id="ruleSoundName" class="admin-ui-select">
                    <option value="" disabled>${d(ServerI18n.t("soundLoading"))}</option>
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
    `}async function k(){let m=document.getElementById("assets-grid");if(!(!m||document.getElementById(p))){if(m.insertAdjacentHTML("beforeend",A()),window.AdminSkeletons){let b=document.getElementById("soundsList");b&&(b.innerHTML="",b.appendChild(window.AdminSkeletons.listRows({rows:3})));let u=document.getElementById("rulesList");u&&(u.innerHTML="",u.appendChild(window.AdminSkeletons.listRows({rows:3})))}await T(),I(),h(),q(),_(),x(),$(),P()}}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="assets"&&k()})})()});var Gt=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;let p=/^[a-zA-Z0-9_]{1,32}$/,o=".png,.gif,.webp",w="sec-emojis",M=[];function T(){return`
      <div id="${w}" class="admin-emojis-page admin-em-v4 hud-page-stack lg:col-span-2" data-tpl="B">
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
    `}function C(A){let k=":"+A.name+":",m=Number(A.used)||0,b=m>0?ServerI18n.t("emojisUsedCount",{n:m}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+E(A.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+E(A.url)+'" alt="'+E(k)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+d(k)+'</div><div class="admin-em-v4__tile-meta">'+d(b)+'</div><span class="admin-em-v4__tile-dot" aria-label="'+ServerI18n.t("enabled")+'"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+E(k)+'" title="'+E(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+E(A.name)+'" title="'+E(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function L(A){let k=document.querySelector("[data-em-quota-label]"),m=document.querySelector("[data-em-quota-fill]");if(!k||!m)return;let b=A.length,u=100;k.textContent=ServerI18n.t("emojisQuotaUsed",{n:b,max:u}),m.style.width=Math.min(100,b/u*100)+"%"}function j(A){let k=document.querySelector("[data-em-preview-body]");if(!k)return;if(!A||A.length===0){k.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let b=A.slice(0,3).map(u=>`<span class="admin-em-v4__preview-pair"><code>:${d(u.name)}:</code> \u2192 <img src="${E(u.url)}" alt=":${E(u.name)}:" /></span>`);k.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:window.AdminUtils.joinList(b)})}function E(A){return d(A)}function I(A){var k=document.getElementById("emojiGrid"),m=document.getElementById("emojiCount");k&&(!A||A.length===0?(window.AdminEmpty?(k.innerHTML="",k.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var b=document.getElementById("emojiFileInput");b&&b.click()}}))):k.innerHTML='<div class="admin-emojis-empty">'+d(ServerI18n.t("noEmojisUploaded"))+"</div>",m&&(m.textContent="0")):(k.innerHTML=A.map(C).join(""),m&&(m.textContent=String(A.length))),L(M),j(M))}function y(){var A=document.getElementById("emojiGrid");if(A)if(window.AdminSkeletons){A.innerHTML="";for(var k=0;k<8;k++){var m=document.createElement("div");m.className="admin-em-v4__tile admin-em-v4__tile--skel";var b=document.createElement("div");b.className="admin-em-v4__tile-thumb";var u=document.createElement("div");u.className="admin-skel",u.style.width="100%",u.style.height="100%",b.appendChild(u),m.appendChild(b);var a=document.createElement("div");a.className="admin-skel admin-skel-bar",a.style.width="60%",a.style.height="8px",a.style.margin="6px auto",m.appendChild(a),A.appendChild(m)}}else A.innerHTML='<div class="admin-emojis-empty">'+d(ServerI18n.t("loadingEmojis"))+"</div>"}async function h(){try{var A=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!A.ok)throw new Error("HTTP "+A.status);var k=await A.json();M=k.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",M.length||""),q()}catch(b){console.error("[admin-emojis] fetch failed:",b);var m=document.getElementById("emojiGrid");m&&(m.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+d(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function q(){var A=document.getElementById("emojiSearchInput"),k=(A&&A.value||"").trim().toLowerCase(),m=k?M.filter(function(b){return(b.name||"").toLowerCase().includes(k)}):M;I(m)}async function _(){var A=document.getElementById("emojiNameInput"),k=document.getElementById("emojiFileInput"),m=document.getElementById("emojiUploadBtn");if(!(!A||!k||!m)){var b=A.value.trim(),u=k.files&&k.files[0];if(!b){showToast(ServerI18n.t("emojiNameRequired"),!1),A.focus();return}if(!p.test(b)){showToast(ServerI18n.t("emojiNameInvalid"),!1),A.focus();return}if(!u){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var a=u.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(a)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}m.disabled=!0,m.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("name",b),i.append("emojifile",u);var n=await csrfFetch("/admin/emojis/upload",{method:"POST",body:i}),e=await n.json();n.ok?(showToast(e.message||ServerI18n.t("emojiUploadFallback")),A.value="",k.value="",await h()):showToast(e.error||ServerI18n.t("uploadFailed"),!1)}catch(c){console.error("[admin-emojis] upload error:",c),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{m.disabled=!1,m.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function x(A){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",A),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var m=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:A})}),b=await m.json();m.ok?(showToast(b.message||ServerI18n.t("emojiDeleteFallback")),await h()):showToast(b.error||ServerI18n.t("deleteFailed"),!1)}catch(u){console.error("[admin-emojis] delete error:",u),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function $(A){return window.AdminUtils.copyText(A,ServerI18n.t("copiedLabel").replace("{label}",A))}function P(){var A=document.getElementById("assets-grid");if(!(!A||document.getElementById(w))){A.insertAdjacentHTML("beforeend",T());var k=document.getElementById("emojiUploadBtn");k&&k.addEventListener("click",_);var m=document.getElementById("emojiNameInput");m&&m.addEventListener("keydown",function(n){n.key==="Enter"&&(n.preventDefault(),_())});var b=document.getElementById("emojiSearchInput");b&&b.addEventListener("input",q);var u=document.getElementById("emojiGrid");u&&u.addEventListener("click",function(n){var e=n.target.closest(".emoji-copy-btn");if(e){$(e.dataset.label);return}var c=n.target.closest(".emoji-delete-btn");c&&x(c.dataset.name)});var a=document.querySelector("[data-em-dropzone]"),i=document.getElementById("emojiFileInput");a&&i&&(["dragenter","dragover"].forEach(function(n){a.addEventListener(n,function(e){e.preventDefault(),a.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(n){a.addEventListener(n,function(e){e.preventDefault(),a.classList.remove("is-dragover")})}),a.addEventListener("drop",function(n){var e=n.dataTransfer&&n.dataTransfer.files&&n.dataTransfer.files[0];if(e){var c=new DataTransfer;c.items.add(e),i.files=c.files;var r=document.getElementById("emojiNameInput");if(r&&!r.value){var f=e.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");r.value=f.slice(0,32),r.focus()}a.classList.add("is-dropping"),setTimeout(function(){a.classList.remove("is-dropping")},1200)}})),y(),h()}}document.addEventListener("admin-route-mount",({detail:A})=>{A.route==="assets"&&P()})})()});var zt=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml,p="sec-stickers",o=["png","gif","webp"],w=".gif,.png,.webp",M="__all__",T=[],C=[],L=M;function j(b){return d(b)}function E(){var b=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,u=b?`
          <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("stickersAddLabel")}</div>
          <div class="admin-stickers-upload">
            <label class="admin-stickers-field">
              <span class="admin-ui-monolabel">${ServerI18n.t("stickersFileHint")}</span>
              <input
                type="file"
                id="stickerFileInput"
                accept="${w}"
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
            ${b?`<div class="admin-ui-card">${u}</div>`:""}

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
                ${window.AdminSkeletons?window.AdminSkeletons.html("statsTiles",{cols:4}):d(ServerI18n.t("loadingStickers"))}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}function I(b){return b===M?T.length:T.filter(function(u){return u.pack_id===b}).length}function y(){var b=document.getElementById("stickerPackList");if(b){var u='<button type="button" class="admin-stickers-pack'+(L===M?" is-active":"")+'" data-pack="'+M+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+I(M)+"</span></button>";C.forEach(function(a){var i=a.enabled?"is-success":"is-muted",n="admin-stickers-pack"+(a.id===L?" is-active":""),e=a.id==="default",c=e?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+j(a.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+j(a.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+j(a.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+j(a.id)+'" title="'+(a.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(a.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+j(a.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";u+='<div class="'+n+'" data-pack="'+j(a.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+j(a.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+i+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+d(a.name)+'</span><span class="admin-stickers-pack-count">'+I(a.id)+"</span></button>"+c+"</div>"}),b.innerHTML=u}}function h(b){var u=":"+b.name+":";return'<div class="admin-stickers-tile"><img src="'+j(b.url)+'" alt="'+j(u)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+j(u)+'">'+d(u)+"</span>"+(C.length>1?"<label>"+d(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+j(b.name)+'">'+C.map(a=>'<option value="'+j(a.id)+'"'+(a.id===b.pack_id?" selected":"")+">"+d(a.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+j(u)+'" title="'+j(ServerI18n.t("copyToClipboard"))+'">'+d(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+j(b.name)+'" title="'+j(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function q(){var b=document.getElementById("stickerGrid"),u=document.getElementById("stickerCount");if(b){var a=document.getElementById("stickerSearchInput"),i=(a&&a.value||"").trim().toLowerCase(),n=T.filter(function(c){return!(L!==M&&c.pack_id!==L||i&&!(c.name||"").toLowerCase().includes(i))});if(n.length===0){b.innerHTML="";var e=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});e.dataset.emptyKind="stickers",e.style.gridColumn="1 / -1",b.appendChild(e),u&&(u.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}b.innerHTML=n.map(h).join(""),u&&(u.textContent=ServerI18n.t("stickersItemCount",{n:n.length}))}}async function _(){var b=document.getElementById("stickerGrid");if(b)try{var[u,a]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!u.ok)throw new Error("HTTP "+u.status);T=(await u.json()).stickers||[],C=a.ok?(await a.json()).packs||[]:[],L!==M&&!C.some(function(i){return i.id===L})&&(L=M),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",C.length?ServerI18n.t("tabCountPacks",{n:C.length}):""),y(),q()}catch(i){console.error("[admin-stickers] fetch failed:",i),b.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+d(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function x(b,u){if(b==="select"){L=u,y(),q();return}if(b==="rename"){var a=C.find(function(B){return B.id===u}),i=prompt(ServerI18n.t("stickersPackNamePrompt"),a?a.name:"");if(!i)return;try{var n=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})}),e=await n.json();n.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await _()):window.showToast(e.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(b==="toggle"){try{var c=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u)+"/toggle",{method:"POST"});c.ok&&await _()}catch{}return}if(b==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var r=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(u),{method:"DELETE"}),f=await r.json();r.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),L===u&&(L=M),await _()):window.showToast(f.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(b==="up"||b==="down"){var t=C.slice().sort(function(B,N){return(B.order||0)-(N.order||0)}),s=t.findIndex(function(B){return B.id===u});if(s<0)return;var l=b==="up"?s-1:s+1;if(l<0||l>=t.length)return;var g=t[s],F=t[l];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(g.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:F.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(F.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:g.order||0})})]),await _()}catch{}}}async function $(){var b=prompt(ServerI18n.t("stickersNewPackPrompt"));if(b)try{var u=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:b})}),a=await u.json();u.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),L=a.pack&&a.pack.id?a.pack.id:L,await _()):window.showToast(a.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function P(){var b=document.getElementById("stickerFileInput"),u=document.getElementById("stickerUploadBtn");if(!(!b||!u)){var a=b.files&&b.files[0];if(!a){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var i=a.name.split(".").pop().toLowerCase();if(o.indexOf(i)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}u.disabled=!0;var n=u.textContent;u.textContent=ServerI18n.t("uploadingStatus");try{var e=new FormData;e.append("file",a),L&&L!==M&&e.append("pack_id",L);var c=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:e}),r=await c.json();c.ok?(window.showToast(r.message||ServerI18n.t("stickerUploadFallback")),b.value="",await _()):window.showToast(r.error||ServerI18n.t("uploadFailed"),!1)}catch(f){console.error("[admin-stickers] upload error:",f),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{u.disabled=!1,u.textContent=n}}}async function A(b){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",b),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var a=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(b),{method:"DELETE"}),i=await a.json();a.ok?(window.showToast(i.message||ServerI18n.t("stickerDeleteFallback")),await _()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(n){console.error("[admin-stickers] delete error:",n),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function k(b){return window.AdminUtils.copyText(b,ServerI18n.t("copiedLabel").replace("{label}",b))}function m(){var b=document.getElementById("assets-grid");if(!(!b||document.getElementById(p))){b.insertAdjacentHTML("beforeend",E());var u=document.getElementById("stickerUploadBtn");u&&u.addEventListener("click",P);var a=document.getElementById("stickerPackAddBtn");a&&a.addEventListener("click",$);var i=document.getElementById("stickerSearchInput");i&&i.addEventListener("input",q);var n=document.getElementById("stickerPackList");n&&n.addEventListener("click",function(c){var r=c.target.closest("[data-pack-action]");if(!r){var f=c.target.closest("[data-pack]");f&&x("select",f.dataset.pack);return}var t=r.dataset.packAction,s=r.dataset.packId;t==="select"&&!s&&(s=r.closest("[data-pack]")&&r.closest("[data-pack]").dataset.pack),x(t,s)});var e=document.getElementById("stickerGrid");e&&(e.addEventListener("change",async c=>{let r=c.target.closest("[data-move-sticker]");if(!r||r.disabled)return;r.disabled=!0;let f=r.dataset.moveSticker;try{let t=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(f)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:r.value})});if(!t.ok)throw new Error((await t.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await _()}catch(t){r.value=T.find(s=>s.name===f)?.pack_id||"default",window.showToast(t.message||ServerI18n.t("updateFailed"),!1)}finally{r.disabled=!1}}),e.addEventListener("click",function(c){var r=c.target.closest(".sticker-copy-btn");if(r){k(r.dataset.label);return}var f=c.target.closest(".sticker-delete-btn");f&&A(f.dataset.name)})),_()}}document.addEventListener("admin-route-mount",({detail:b})=>{b.route==="assets"&&m()})})()});var Vt=Se(()=>{(function(){"use strict";let d="sec-extensions-overview",p=window.AdminUtils.escapeHtml,o=15e3,w=[{id:"slido",nameKey:"extSlidoName",version:"\u2014",descKey:"extSlidoDesc",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasLiveStatus:!0},{id:"obs",nameKey:"extObsName",descKey:"extObsDesc",sourceMatch:"obs",install:{steps:[{kind:"download",labelKey:"extObsStepDownload",href:"/static/extensions/danmu_obs_hotkeys.py"},{kind:"text",labelKey:"extObsStepAdd"},{kind:"config",labelKey:"extObsStepConfig",showOrigin:!0},{kind:"text",labelKey:"extObsStepHotkeys"}]}},{id:"discord",nameKey:"extDiscordName",descKey:"extDiscordDesc",sourceMatch:"discord",install:{steps:[{kind:"download",labelKey:"extDiscordStepDownload",href:"/static/extensions/danmu_discord_bridge.py"},{kind:"text",labelKey:"extDiscordStepBot"},{kind:"command",labelKey:"extDiscordStepRun",command:M},{kind:"text",labelKey:"extDiscordStepApprove"}]}},{id:"link",nameKey:"extLinkName",descKey:"extLinkDesc",hasLinkBuilder:!0}];function M(e){return`pip install "discord.py>=2.3"
DISCORD_BOT_TOKEN=\u2026 DANMU_FIRE_TOKEN=\u2026 python danmu_discord_bridge.py --server `+e+" --channel CHANNEL_ID"}let T={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null,joinUrl:null},C=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function L(e){let c=e&&!e.stale?e.report:null;if(!c&&e&&e.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!c)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(c.state==="error"){let r=C.includes(c.error)?c.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+r)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:c.sent||0,queued:c.queued||0,held:c.held||0,blocked:c.blocked||0,skipped:c.late_skipped||0})}}function j(){return`
      <div id="${d}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${y()}
          ${w.map(h).join("")}
        </div>
      </div>`}function E(e){let c=p(ServerI18n.t(e.labelKey));if(e.kind==="download"&&e.href)return`<li><a class="admin-ext-step-link" href="${p(e.href)}" download>${c}</a></li>`;if(e.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${c}</a></li>`;if(e.kind==="command")return`<li>${c}<pre class="admin-ext-step-code admin-ext-step-cmd">${p(e.command(window.location.origin))}</pre></li>`;let r=e.showOrigin?` <code class="admin-ext-step-code">${p(window.location.origin)}</code>`:"";return`<li>${c}${r}</li>`}function I(){return`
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
      </article>`}function h(e){let c=e.install?`<div class="admin-ext-install">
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
        ${c}
        ${e.hasLinkBuilder?I():""}
      </article>`}function q(e,c,r){let f=new URL(e||window.location.origin+"/"),t=String(c||"").trim().slice(0,12);t&&f.searchParams.set("nick",t);let s=String(r||"").replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(s)&&f.searchParams.set("color",s.toLowerCase()),f.toString()}function _(){let e=document.querySelector("[data-ext-link]");if(!e)return;let c=e.querySelector("[data-ext-link-use-color]"),r=e.querySelector("[data-ext-link-color]");r.disabled=!c.checked;let f=T.joinUrl,t=q(f&&f.url,e.querySelector("[data-ext-link-nick]").value,c.checked?r.value:"");e.querySelector("[data-ext-link-url]").textContent=t;let s=e.querySelector("[data-ext-link-warn]"),l=f&&f.source==="unavailable";s.hidden=!l,l&&(s.textContent=f.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:f.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}async function x(){try{let e=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!e.ok)return;let c=await e.json();T.joinUrl={url:c.url,source:c.source,blocked_host:c.blocked_host}}catch{}_()}async function $(){try{let e=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!e.ok)return;T.fireToken=await e.json(),u()}catch{}}async function P(){try{let e=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!e.ok)return;let c=await e.json();T.sources=Array.isArray(c.sources)?c.sources:[],a()}catch{}}async function A(){try{let e=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!e.ok)return;T.slidoStatus=await e.json(),i()}catch{}}function k(){P(),A()}async function m(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let c=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!c.ok)throw new Error("HTTP "+c.status);let r=await c.json();T.fireToken={enabled:r.enabled,prefix:r.prefix,has_token:!0,rotated_at:r.rotated_at},T.plainToken=r.token,u(),window.AdminUtils.copyText(r.token,ServerI18n.t("extToastTokenGenerated"))}catch(c){console.warn("[ext] regen failed:",c),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function b(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let c=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!c.ok)throw new Error("HTTP "+c.status);T.fireToken=await c.json(),T.plainToken=null,u(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(c){console.warn("[ext] revoke failed:",c),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function u(){let e=document.querySelector("[data-fire-token-display]"),c=document.querySelector('[data-fire-token-action="copy"]'),r=document.querySelector('[data-fire-token-action="regen"]'),f=document.querySelector('[data-fire-token-action="revoke"]');if(!e)return;let t=T.fireToken;T.plainToken?(e.textContent=T.plainToken,e.classList.add("is-plain")):t&&t.has_token?(e.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:t.prefix||""}),e.classList.remove("is-plain")):(e.textContent=ServerI18n.t("extTokenNotSetHint"),e.classList.remove("is-plain")),c&&(c.disabled=!T.plainToken),r&&(r.textContent=t&&t.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),f&&(f.disabled=!(t&&t.has_token))}function a(){let e=new Set(T.sources.map(c=>c.source));document.querySelectorAll(".admin-ext-card").forEach(c=>{let r=w.find(s=>s.id===c.dataset.ext);if(!r)return;let f=c.querySelector("[data-ext-dot]");if(!f)return;let t=r.sourceMatch&&e.has(r.sourceMatch);f.classList.toggle("is-live",!!t),f.classList.toggle("is-cold",!t)})}function i(){let e=document.querySelector("[data-slido-status]");if(!e)return;let c=L(T.slidoStatus);e.textContent!==c.text&&(e.textContent=c.text),e.classList.toggle("is-live",c.tone==="is-live"),e.classList.toggle("is-error",c.tone==="is-error");let r=T.slidoStatus&&T.slidoStatus.extension,f=e.closest(".admin-ext-card"),t=f&&f.querySelector("[data-ext-download-step]"),s=f&&f.querySelector("[data-ext-download]"),l=f&&f.querySelector("[data-ext-version]");r&&r.download_url&&r.version?(s&&s.getAttribute("href")!==r.download_url&&s.setAttribute("href",r.download_url),t&&t.hidden&&(t.hidden=!1),l&&l.textContent!=="v"+r.version&&(l.textContent="v"+r.version)):t&&!t.hidden&&(t.hidden=!0)}function n(){let e=document.getElementById("settings-grid");if(!e||document.getElementById(d))return;e.insertAdjacentHTML("beforeend",j());let c=document.getElementById(d);c&&c.addEventListener("click",f=>{let t=f.target.closest("[data-fire-token-action]");if(!t)return;let s=t.dataset.fireTokenAction;s==="regen"?m():s==="revoke"?b():s==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))});let r=c&&c.querySelector("[data-ext-link]");r&&(r.addEventListener("input",_),r.addEventListener("change",_),r.querySelector("[data-ext-link-copy]").addEventListener("click",()=>{let f=r.querySelector("[data-ext-link-url]").textContent;window.AdminUtils.copyText(f,ServerI18n.t("extLinkCopied"))}),_(),x()),$(),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(d)},intervalMs:o,tick:k}))}window.AdminExtensions={slidoStatusView:L,buildViewerLink:q},document.addEventListener("admin-route-mount",({detail:e})=>{e.route==="system"&&e.leaf==="integrations"&&n()})})()});var Jt=Se(()=>{(function(){"use strict";let d="sec-firetoken-overview",p=window.AdminUtils.escapeHtml,o=15e3,w={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function M(){return`
      <div id="${d}" class="admin-ft-page hud-page-stack lg:col-span-2">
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
                  <div class="name">Fire Token${ServerI18n.t("uiListSep")}${ServerI18n.t("firetokenSharedSecretLabel")}</div>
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
    `}async function T(){await Promise.all([C(),L(),j()])}async function C(){try{let k=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!k.ok)return;w.token=await k.json(),q()}catch{}}async function L(){try{let k=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!k.ok)return;let m=await k.json();w.usage24h=Array.isArray(m.usage_24h)?m.usage_24h:[],w.ceilingPerMin=Number(m.ceiling_per_min)||0;let b=document.querySelector("[data-ft-ceiling]");b&&(b.textContent=w.ceilingPerMin>0?ServerI18n.t("uiListSep")+ServerI18n.t("firetokenCeilingPerMin",{n:w.ceilingPerMin}):""),w.ips=Array.isArray(m.ips)?m.ips:[],x(),$(),_()}catch{}}async function j(){try{let k=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!k.ok)return;let m=await k.json();w.audit=Array.isArray(m.events)?m.events:[],P()}catch{}}async function E(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let m=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!m.ok)throw new Error("HTTP "+m.status);let b=await m.json();w.token={enabled:b.enabled,prefix:b.prefix,has_token:!0,rotated_at:b.rotated_at,created_at:b.created_at||b.rotated_at},w.plainToken=b.token,q(),window.AdminUtils.copyText(b.token,ServerI18n.t("firetokenToastGenerated")),j()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function I(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let m=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!m.ok)throw new Error("HTTP "+m.status);w.token=await m.json(),w.plainToken=null,q(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),j()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function y(k){if(!k)return"\u2014";let m=Date.now()/1e3-k;return m<60?ServerI18n.t("firetokenJustNow"):m<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(m/60)}):m<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(m/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(m/86400)})}function h(k){if(!k)return"\u2014";try{return new Date(k*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function q(){let k=w.token,m=document.querySelector("[data-ft-token-display]"),b=document.querySelector("[data-ft-status]"),u=document.querySelector('[data-ft-action="copy"]'),a=document.querySelector('[data-ft-action="regen"]'),i=document.querySelector('[data-ft-action="revoke"]'),n=document.querySelector('[data-ft-stat="created"]'),e=document.querySelector('[data-ft-stat="rotated"]'),c=document.getElementById("adminFtCurl");if(m&&(w.plainToken?(m.textContent=w.plainToken,m.classList.add("is-plain")):k&&k.has_token?(m.textContent=(k.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",m.classList.remove("is-plain")):(m.textContent=ServerI18n.t("firetokenNotSetHint"),m.classList.remove("is-plain")),b&&(k&&k.enabled&&k.has_token?(b.textContent=ServerI18n.t("firetokenStatusHealthy"),b.className="admin-ft-status is-good"):k&&k.has_token?(b.textContent=ServerI18n.t("firetokenStatusDisabled"),b.className="admin-ft-status is-warn"):(b.textContent=ServerI18n.t("firetokenStatusUnset"),b.className="admin-ft-status is-muted")),u&&(u.disabled=!w.plainToken),i&&(i.disabled=!(k&&k.has_token)),a&&(a.textContent=k&&k.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),n&&(n.textContent=k?h(k.created_at):"\u2014"),e&&(e.textContent=k?y(k.rotated_at):"\u2014"),c)){let r=w.plainToken?w.plainToken:k&&k.prefix?k.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";c.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${r}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function _(){let k=w.usage24h.map(n=>Number(n)||0),m=k.reduce((n,e)=>n+e,0),b=k.length?Math.max(...k):0,u=document.querySelector('[data-ft-stat="hits"]'),a=document.querySelector('[data-ft-stat="peak"]'),i=document.querySelector("[data-ft-peak-meta]");u&&(u.textContent=m.toLocaleString()),a&&(a.textContent=b.toLocaleString()),i&&(i.textContent=ServerI18n.t("firetokenPeakMeta",{peak:b.toLocaleString()}))}function x(){let k=document.getElementById("adminFtChart24h");if(!k)return;let m=w.usage24h.map(i=>Number(i)||0);if(!m.length){k.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let b=Math.max(...m),u=(w.ceilingPerMin||0)*60,a=b>0?Math.min(100,u/Math.max(b,u)*100):100;k.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${m.map((i,n)=>{let e=b>0?Math.max(2,i/b*100):2;return`<div class="bar ${b>0&&i===b?"is-peak":""}" style="height:${e}%" title="${n.toString().padStart(2,"0")}:00 \u2014 ${i}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(i=>`<span>${String(i).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function $(){let k=document.getElementById("adminFtIps"),m=document.querySelector("[data-ft-ip-count]");if(!k)return;let b=w.ips||[];if(m&&(m.textContent=b.length?`${b.length} IP`:"\u2014"),!b.length){k.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let u=b[0]?.ip;k.innerHTML=b.map((a,i)=>{let n=i===0,e=a.source==="web"&&(a.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${n?"is-top":""}">
          <span class="ip">${p(a.ip||"?")}</span>
          ${n?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${e?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${p(a.source||"\u2014")}</span>
          <span class="cnt">${a.count||0} hits</span>
          <span class="when">${y(a.last_seen)}</span>
        </div>`}).join("")}function P(){let k=document.getElementById("adminFtAudit");if(!k)return;let m=w.audit||[];if(!m.length){k.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let b={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},u={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};k.innerHTML=m.map(a=>{let i=u[a.kind]||"is-info",n=b[a.kind]||a.kind,e=a.meta||{},c=e.prefix?ServerI18n.t("uiListSep")+p(e.prefix):e.enabled!=null?ServerI18n.t("uiListSep")+ServerI18n.t(e.enabled?"uiOn":"uiOff"):"";return`
        <div class="admin-ft-audit-row ${i}">
          <span class="ts">${h(a.ts)}</span>
          <span class="kind">${p(n)}</span>
          <span class="detail">${c}</span>
        </div>`}).join("")}function A(){let k=document.getElementById("settings-grid");if(!k||document.getElementById(d))return;k.insertAdjacentHTML("beforeend",M());let m=document.getElementById(d);m&&m.addEventListener("click",b=>{let u=b.target.closest("[data-ft-action]");if(!u)return;let a=u.dataset.ftAction;a==="regen"?E():a==="revoke"?I():a==="copy"&&w.plainToken&&window.AdminUtils.copyText(w.plainToken,ServerI18n.t("firetokenToastCopied"))}),w.stopPoll||(w.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(d),intervalMs:o,tick:T}))}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="system"&&k.leaf==="firetoken"&&A()})})()});var Yt=Se(()=>{(function(){"use strict";let d="sec-about-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(P){return String(P).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},o="Danmu Fire",w="https://github.com/guan4tou2/danmu-desktop",M=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],T="danmu.about.lastUpdateCheck",C={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function L(){return`
      <div id="${d}" style="display:none" class="admin-about-page hud-page-stack lg:col-span-2">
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
              <a class="admin-about-changelog-more" href="${w}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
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
                  <span class="n">${p(P.n)}</span>
                  <span class="v">${p(P.v)}</span>
                  <span class="l">${p(P.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function j(P){if(!P||P<0)return"\u2014";let A=Math.floor(P/86400),k=Math.floor(P%86400/3600),m=Math.floor(P%3600/60);return A>0?`${A}d ${k}h`:k>0?`${k}h ${m}m`:`${m}m`}function E(){let P=document.querySelector("[data-about-tag]"),A=document.querySelector("[data-about-build]"),k=document.querySelector("[data-about-uptime]"),m=document.querySelector("[data-about-update]"),b=document.querySelector("[data-about-checked]"),u=document.querySelector("[data-about-env]"),a=document.querySelector("[data-about-ws-path]");if(P&&(P.textContent=`v${C.appVersion}`),A){let i=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",n="aboutEnv_"+i,e=ServerI18n.t(n);A.textContent=ServerI18n.t("aboutBuildLine",{env:e!==n?e:i}),u&&(u.textContent=e!==n?e:i)}if(k){let i=C.serverStartedAt?C.serverTime-C.serverStartedAt:0;k.textContent=j(i)}if(m&&(C.isLatest===!0?m.textContent=ServerI18n.t("aboutIsLatestYes"):C.isLatest===!1?m.textContent=ServerI18n.t("aboutHasNewVersion",{v:C.latestVersion||""}):m.textContent="\u2014",m.style.color=C.isLatest===!0?"var(--hud-lime)":C.isLatest===!1?"var(--hud-amber)":""),b&&(b.textContent=C.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:I(C.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),a){let i=window.DANMU_CONFIG||{};a.textContent=i.wsPath||"/ws"}}function I(P){let A=Number(P)||0;if(!A)return"\u2014";let k=String(A).length>12?A:A*1e3,m=(Date.now()-k)/1e3;return m<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(m)}):m<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(m/60)}):m<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(m/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(m/86400)})}function y(P,A){let k=a=>String(a||"").replace(/^v/i,"").split("-")[0].split(".").map(function(i){return parseInt(i,10)||0}),m=k(P),b=k(A),u=Math.max(m.length,b.length);for(let a=0;a<u;a++){let i=m[a]||0,n=b[a]||0;if(i>n)return!0;if(i<n)return!1}return!1}async function h({silent:P}={}){P||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let A=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!A.ok)throw new Error("HTTP "+A.status);let m=((await A.json()).tag_name||"").replace(/^v/i,"");C.latestVersion=m,C.lastCheckedAt=Date.now(),C.isLatest=!y(m,C.appVersion);try{localStorage.setItem(T,JSON.stringify({ts:C.lastCheckedAt,latest:m,isLatest:C.isLatest}))}catch{}E(),P||window.showToast&&window.showToast(C.isLatest?ServerI18n.t("aboutToastLatest",{v:C.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:m}),!0)}catch(A){P||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:A.message||""}),!1)}}function q(){try{let P=localStorage.getItem(T);if(!P)return;let A=JSON.parse(P);C.latestVersion=A.latest,C.lastCheckedAt=Number(A.ts)||0,C.isLatest=!!A.isLatest}catch{}}async function _(){try{let P=await fetch("/admin/metrics",{credentials:"same-origin"});if(!P.ok)return;let A=await P.json();C.serverStartedAt=Number(A.server_started_at)||0,C.serverTime=Number(A.server_time)||Date.now()/1e3,E()}catch{}}function x(){let P=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",A=C.serverStartedAt?C.serverTime-C.serverStartedAt:0,k=(navigator.userAgent||"").slice(0,200),m=[`${o} v${C.appVersion}`,`Channel: ${P}`,`Uptime: ${j(A)}`,`User-Agent: ${k}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(m,ServerI18n.t("aboutToastCopied"))}function $(){let P=document.getElementById("settings-grid");if(!P||document.getElementById(d))return;P.insertAdjacentHTML("beforeend",L()),C.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",q(),E();let A=document.getElementById(d);A&&A.addEventListener("click",function(k){let m=k.target.closest("[data-about-action]");if(!m)return;let b=m.dataset.aboutAction;b==="copy"?x():b==="check-update"?h({silent:!1}):b==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():b==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",$),$(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(d),intervalMs:3e4,tick:_}))})})()});var Qt=Se(()=>{(function(){"use strict";let d="admin-setup-wizard-root",p="danmu.setupWizard.completed",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(f){return String(f).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},w=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],M=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function T(f){return f?f.label?f.label:f.labelKey?ServerI18n.t(f.labelKey):f.name||f.id||"\u2014":"\u2014"}function C(f){return f?f.descriptionKey?ServerI18n.t(f.descriptionKey):f.description||"":""}let L={open:!1,step:0,themes:M.slice(),activeTheme:M[0].name,selectedTheme:M[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function j(){L.publicUrl||(L.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(f=>f.ok?f.json():null).then(f=>{if(!f||!f.url)return;let t=f.url+"/",s="";f.source==="unavailable"&&(s=f.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:f.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(t===L.publicUrl&&s===L.publicUrlWarning)&&(L.publicUrl=t,L.publicUrlWarning=s,L.open&&_())}).catch(()=>{})}function E(){let f=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";f==="setup"&&!L.open?y():f!=="setup"&&L.open&&h({silent:!0})}let I;function y(){L.open||(I=document.activeElement),L.open=!0,L.step=0,j(),document.body.dataset.setupWizardOpen="1",document.getElementById(d)||(document.body.insertAdjacentHTML("beforeend",q()),u()),i(),$(),_(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function h(f){let t=f&&f.silent;L.open=!1,document.body.dataset.setupWizardOpen="";let s=document.getElementById(d);if(s&&s.remove(),I?.isConnected&&I.focus({preventScroll:!0}),I=null,!t&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function q(){return`
      <div id="${d}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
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
            ${w.map(function(f,t){return`
                <div class="admin-setup-step" data-step-index="${t}">
                  <span class="bullet">${t+1}</span>
                  <span class="lbl">${o(ServerI18n.t(f.labelKey))}</span>
                </div>
                ${t<w.length-1?'<span class="admin-setup-step-sep"></span>':""}
              `}).join("")}
          </div>

          <div class="admin-setup-content" data-setup-content></div>

          <footer class="admin-setup-foot" data-setup-foot>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="close">${ServerI18n.t("setupWizardSkip")}</button>
            <span class="admin-setup-foot-meta" data-setup-meta>${ServerI18n.t("setupWizardStepMeta",{current:1,total:w.length})}</span>
            <span class="admin-setup-foot-spacer"></span>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="prev" disabled>${ServerI18n.t("setupWizardBack")}</button>
            <button type="button" class="admin-ui-action is-primary admin-setup-foot-action" data-setup-action="next">${ServerI18n.t("setupWizardNext")}</button>
          </footer>
        </div>
      </div>`}function _(){let f=document.getElementById(d);if(!f)return;f.querySelectorAll(".admin-setup-step").forEach(function(K,J){K.classList.toggle("is-done",J<L.step),K.classList.toggle("is-active",J===L.step),J===L.step?K.setAttribute("aria-current","step"):K.removeAttribute("aria-current")}),f.querySelectorAll(".admin-setup-step-sep").forEach(function(K,J){K.classList.toggle("is-done",J<L.step)});let t=f.querySelector("[data-setup-meta]");t&&(t.textContent=ServerI18n.t("setupWizardStepMeta",{current:L.step+1,total:w.length}));let s=f.querySelector('[data-setup-action="prev"]');s&&(s.disabled=L.step===0);let l=f.querySelector('[data-setup-action="next"]');if(l){let K=w[L.step].id;l.textContent=ServerI18n.t("setupWizardNext")}let g=f.querySelector("[data-setup-foot]");g&&(g.hidden=w[L.step].id==="done");let F=f.querySelector("[data-setup-content]");if(!F)return;let B=w[L.step].id,N=F.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");B==="server"?F.innerHTML=x():B==="moderation"?F.innerHTML=P():B==="theme"?F.innerHTML=m():F.innerHTML=b(),a(B),N&&F.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),B==="done"&&F.querySelector("[data-setup-complete-cta]")?.focus()}function x(){let f=L.readiness,t=f?Number(f.overlay_count)||0:null,s=t!==null&&t>0,g=[{ok:!L.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:L.publicUrlWarning||L.publicUrl},{ok:s,unknown:t===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:s?ServerI18n.t("setupWizardReadyDisplayOk",{n:t}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(L.activeTheme||L.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:T(L.themes.filter(function(F){return(F.name||F.id)===(L.selectedTheme||L.activeTheme)})[0]||L.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(F){let B=F.unknown?"is-unknown":F.ok?"is-done":"is-pending",N=F.unknown?"?":F.ok?"\u2713":"!",K='<span class="admin-setup-ready-title">'+o(F.title)+'</span><span class="admin-setup-ready-value">'+o(F.value||"")+"</span>",J=F.goto?'<a class="admin-setup-ready-go" href="'+F.goto+'" data-setup-goto="'+F.goto+'">'+o(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+B+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+N+"</span>"+K+J+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${o(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${o(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${g}</div>
      </div>`}async function $(){try{let f=await fetch("/overlay_status",{credentials:"same-origin"});if(!f.ok)throw new Error("HTTP "+f.status);let t=await f.json();L.readiness={overlay_count:Number(t.overlay_count)||0,mode:t.mode||""}}catch{L.readiness=null}L.open&&w[L.step].id==="server"&&_()}function P(){let f=L.moderationRules.map(function(t){return`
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
        <div class="admin-setup-mod-list">${f}</div>
      </div>`}let A=["default","neon","retro","cinema"];function k(){let f={};return(L.themes||[]).forEach(function(t){f[t.name||t.id]=t}),A.map(function(t){let s=M.filter(function(g){return g.name===t})[0],l=f[t];return s?{name:t,label:l&&l.label,labelKey:s.labelKey,descriptionKey:s.descriptionKey,colors:s.colors}:l}).filter(Boolean)}function m(){let f=k();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${f.map(function(t){let s=t.name||t.id||"",l=(L.selectedTheme||L.activeTheme)===s,g=(t.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${l?" is-selected":""}" aria-pressed="${l}" data-setup-theme="${o(s)}">
                ${l?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${g.map(function(F,B){let N=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${o(F)};font-size:${10+B*2}px;text-shadow:0 0 6px ${o(F)}66;">${N[B]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${o(T(t))}</div>
                <div class="admin-setup-theme-sub">${o(C(t))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function b(){let f=(function(){for(let t=0;t<L.themes.length;t+=1){let s=L.themes[t];if((s.name||s.id)===(L.selectedTheme||L.activeTheme))return T(s)}return L.selectedTheme||L.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${o(L.publicUrlWarning||L.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${o(f)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${o(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${o(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function u(){let f=document.getElementById(d);f&&(f.addEventListener("keydown",function(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),h();return}if(t.key!=="Tab")return;let s=[...f.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(F=>F.getClientRects().length&&F.tabIndex>=0),l=s[0],g=s[s.length-1];(t.shiftKey&&t.target===l||!t.shiftKey&&t.target===g)&&(t.preventDefault(),(t.shiftKey?g:l).focus())}),f.addEventListener("click",function(t){if(t.target===f){h();return}let s=t.target.closest("[data-setup-action]");if(s){if(s.dataset.setupAction==="close"){h();return}if(s.dataset.setupAction==="prev"&&L.step>0){L.step-=1,_();return}s.dataset.setupAction==="next"&&e()}}))}function a(f){let t=document.getElementById(d);if(t){if(f==="moderation"||f==="done"||f==="server"){if(t.querySelectorAll("[data-setup-goto]").forEach(function(s){s.addEventListener("click",function(){h();let l=s.dataset.setupGoto;l&&(window.location.hash=l)})}),f==="done"){let s=t.querySelector("[data-setup-complete-cta]");s&&s.addEventListener("click",c)}return}if(f==="theme"){t.querySelectorAll("[data-setup-theme]").forEach(function(s){s.addEventListener("click",function(){L.selectedTheme=s.dataset.setupTheme||L.selectedTheme,_()})});return}}}async function i(){try{let f=await fetch("/admin/themes",{credentials:"same-origin"});if(!f.ok)return;let t=await f.json(),s=Array.isArray(t.themes)?t.themes:[];if(!s.length)return;L.themes=s.map(function(l){return{name:l.name||l.id||"",label:l.label||l.display_name||l.name||"",description:l.description||"",colors:l.preview_colors||l.colors||l.palette||M[0].colors}}),L.activeTheme=t.active||L.themes[0]&&L.themes[0].name||L.activeTheme,L.selectedTheme||(L.selectedTheme=L.activeTheme),L.open&&w[L.step].id==="theme"&&_()}catch{}}async function n(){if(!L.selectedTheme||L.selectedTheme===L.activeTheme)return!0;try{let f=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:L.selectedTheme})});if(!f.ok)throw new Error("HTTP "+f.status);return L.activeTheme=L.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function e(){if(!(w[L.step].id==="theme"&&!await n())){if(L.step<w.length-1){L.step+=1,_();return}c()}}function c(){try{localStorage.setItem(p,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),h()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}y()},close:function(){h()},isCompleted:function(){try{return!!localStorage.getItem(p)}catch{return!1}},__setCapabilityForTest:function(){}};function r(){window.addEventListener("hashchange",E),E()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&r()})})()});var Xt=Se(()=>{(function(){"use strict";let d="sec-poll-deepdive-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(_){return String(_).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},o=null;function w(){return`
      <div id="${d}" style="display:none" class="admin-pdd-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title" data-pdd-title>${ServerI18n.t("adminRouteTitle_poll-deepdive")}</h2>
          <!-- \u8FD4\u56DE\u9023\u7D50\u5728\u5361\u7247\u9801\u9996\uFF08\u2039 \u6295\u7968\uFF0C\u8A2D\u8A08\u7A3F 08 \xB7 P1\uFF09\u2014\u2014\u9019\u88E1\u518D\u653E\u4E00\u500B
               \u300C\u2190 \u56DE\u6295\u7968\u5217\u8868\u300D\u662F\u540C\u4E00\u4EF6\u4E8B\u8AAA\u5169\u6B21\u3002 -->
          <p class="admin-ui-page-note" data-pdd-note>${ServerI18n.t("pollDeepdivePageNote")}</p>
        </div>

        <div class="admin-pdd-grid" data-pdd-grid>
          <div class="admin-pdd-loading">${ServerI18n.t("pollDeepdiveLoadingText")}</div>
        </div>
      </div>`}function M(_){if(_.innerHTML="",!window.AdminEmpty){_.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let x=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});x.classList.add("lg:col-span-2"),x.dataset.emptyKind="poll-deepdive",_.appendChild(x)}let T=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function C(_){return _?new Date(_*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function L(_){if(!_||_.length<2)return"";let x=Math.max.apply(null,_.map(function(m){return m.n}).concat([1])),$=100,P=32,A=$/(_.length-1),k=_.map(function(m,b){let u=(b*A).toFixed(2),a=(P-m.n/x*(P-2)-1).toFixed(2);return u+","+a});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+$+" "+P+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+k.join(" ")+'" /></svg>'}function j(_){let x=_.state||(_.active?"active":"ended"),$=_.question||"\u2014",P=Array.isArray(_.options)?_.options:[],A=function(f){return Number(f.votes!=null?f.votes:f.count)||0},k=P.reduce(function(f,t){return f+A(t)},0),m=x==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:C(_.ended_at)}),b=(function(){let f=Number(_.started_at)||0;if(!f)return"\u2014";let t=x==="active"?Date.now()/1e3:Number(_.ended_at)||f,s=Math.max(0,Math.floor(t-f));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")})(),u=Number(window._lastOverlayCount)||0,a=u>0?Math.round(k/u*100)+"%":"\u2014",i=u>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:k,audience:u}):ServerI18n.t("pollDeepdiveParticipationUnknown"),n=(function(){let f=Array.isArray(_.questions)?_.questions:[],t=0;for(let s of f)t+=Number(s.duplicate_attempts)||0;return f.length||(t=Number(_.duplicate_attempts)||0),t})(),e=P.map(function(f,t){let s=A(f),l=k>0?s/k*100:0,g=T[t%T.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${p(f.label||f.text||f.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:t+1}))}</span>
            <span class="votes">${s}${ServerI18n.t("uiListSep")}${l.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${l.toFixed(2)}%;background:${g}"></div>
          </div>
        </div>`}).join(""),c=Array.isArray(_.vote_timeline)?_.vote_timeline:[],r=c.length>=2?L(c):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${p($)}</div>
          <div class="admin-pdd-state">${p(m)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${k}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${a}</div><div class="sub">${p(i)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${p(b)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${n}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${P.length?e:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${r}</div>
        </article>
      </div>`}function E(){let _=document.querySelector("[data-pdd-grid]");if(_){if(!o||!o.poll_id){M(_);return}_.innerHTML=j(o)}}async function I(){try{let _=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!_.ok)return;o=await _.json(),E()}catch{}}function y(){if(!o||!Array.isArray(o.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let _=[["option_label","votes","percentage"]],x=o.options.reduce(function(m,b){return m+(Number(b.votes!=null?b.votes:b.count)||0)},0);o.options.forEach(function(m,b){let u=Number(m.votes!=null?m.votes:m.count)||0,a=x>0?(u/x*100).toFixed(2):"0.00";_.push([m.label||"option_"+(b+1),u,a])});let $=_.map(function(m){return m.map(window.AdminUtils.csvCell).join(",")}).join(`
`),P=new Blob([$],{type:"text/csv;charset=utf-8"}),A=URL.createObjectURL(P),k=document.createElement("a");k.href=A,k.download="poll-"+(o.poll_id||"current")+".csv",document.body.appendChild(k),k.click(),document.body.removeChild(k),setTimeout(function(){URL.revokeObjectURL(A)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function h(){try{let _=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!_.ok)throw new Error("HTTP "+_.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function q(){let _=document.getElementById("settings-grid");if(!_||document.getElementById(d))return;_.insertAdjacentHTML("beforeend",w());let x=document.getElementById(d);x&&x.addEventListener("click",function($){let P=$.target.closest("[data-pdd-action]");P&&(P.dataset.pddAction==="export-csv"?y():P.dataset.pddAction==="push"&&h())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",q),q(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(d),intervalMs:5e3,tick:I}))})})()});var Zt=Se(()=>{(function(){"use strict";let d="admin-message-drawer-root",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},w={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},M=null;function T(i){let n=i.detail&&i.detail.entry;n&&(w.open||(M=document.activeElement),w.entry=n,C(),n.data&&n.data.fingerprint&&I(n.data.fingerprint),y(n))}function C(){w.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(d)||(document.body.insertAdjacentHTML("beforeend",h()),q()),_();let i=document.querySelector("#"+d+" .admin-msgd-v4__close")||document.querySelector("#"+d+" button");if(i)try{i.focus({preventScroll:!0})}catch{}}function L(){w.open=!1,document.body.dataset.messageDrawerOpen="";let i=document.getElementById(d);if(i&&i.remove(),M&&typeof M.focus=="function"&&document.contains(M))try{M.focus({preventScroll:!0})}catch{}M=null}function j(i){if(!w.open)return;if(i.key==="Escape"){L();return}let n=document.activeElement,e=n?(n.tagName||"").toLowerCase():"";if(!(n&&(n.isContentEditable||e==="input"||e==="textarea"||e==="select"))){if(i.key==="ArrowLeft"||i.key==="k"){E(-1),i.preventDefault();return}if(i.key==="ArrowRight"||i.key==="j"){E(1),i.preventDefault();return}}}function E(i){if(!w.entry)return;let n=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(n=window.AdminLiveFeed.getEntries()),!n.length)return;let e=n.findIndex(function(f){return f.id===w.entry.id});if(e<0)return;let c=e+-i;if(c<0||c>=n.length){window.showToast&&window.showToast(i<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let r=n[c];w.entry=r,w.fingerprintRecord=null,y(r),_(),r.data&&r.data.fingerprint&&I(r.data.fingerprint)}async function I(i){try{let n=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!n.ok)return;let e=await n.json(),r=(Array.isArray(e.records)?e.records:[]).find(function(f){return f.fingerprint===i});w.fingerprintRecord=r||null,_()}catch{}}function y(i){let n=i.data&&i.data.fingerprint;if(!n){w.sameFpEntries=[];return}let e=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(e=window.AdminLiveFeed.getEntries()),w.sameFpEntries=e.filter(function(c){return(c.data&&c.data.fingerprint||c.fingerprint||"")===n}).slice(0,8)}function h(){return`
      <div id="${d}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function q(){let i=document.getElementById(d);i&&i.addEventListener("click",function(n){let e=n.target.closest("[data-msgd-action]");if(!e)return;n.stopPropagation();let c=e.dataset.msgdAction;c==="close"?L():c==="ban-fp"?k():c==="ban-fp-quick"?A():c==="recall-msg"?b():c==="blacklist-kw"?u():c==="reply"?a():c==="prev"?E(-1):c==="next"&&E(1)})}function _(){let i=document.getElementById(d);if(!i)return;let n=i.querySelector("[data-msgd-body]");n&&(n.innerHTML=x())}function x(){let i=w.entry;if(!i)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let n=i.data||{},e=n.fingerprint||"\u2014",c=e==="\u2014"?"\u2014":e.slice(0,8),r=e==="\u2014"?"\u2014":e.slice(0,12),f=i.ts?$(i.ts):"\u2014",t=n.nickname||ServerI18n.t("msgDrawerAnonymous"),s=w.fingerprintRecord||{},l=Number(s.message_count)||0,g=Number(s.violation_count)||0,F=w.sameFpEntries||[],B=F.length?Math.round(F.reduce((K,J)=>K+((J.data||J).text||"").length,0)/F.length):(n.text||"").length,N=0;for(let K=0;K<e.length;K++)N=N*31+e.charCodeAt(K)&65535;return N=N%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${N})">${o((t||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${o(t)}</div>
          <div class="admin-msgd-v4__fp">fp:${o(r)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${o(f)}</span>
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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${l||F.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${B}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${g>0?"warn":"good"}">${g}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP ${o(n.ip||"\u2014")}<br/>
          UA ${o(n.user_agent||n.ua||"\u2014")}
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
    `}function $(i){try{let n=new Date(i),e=String(n.getHours()).padStart(2,"0"),c=String(n.getMinutes()).padStart(2,"0"),r=String(n.getSeconds()).padStart(2,"0");return e+":"+c+":"+r}catch{return"\u2014"}}function P(i){let n;if(typeof i=="number")n=i*1e3;else if(typeof i=="string")n=new Date(i).getTime();else return"\u2014";if(!n)return"\u2014";let e=(Date.now()-n)/1e3;return e<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(e)}):e<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(e/60)}):e<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(e/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(e/86400)})}async function A(i,n,e){let c=w.entry&&w.entry.data&&w.entry.data.fingerprint;if(!c)return;let r=parseInt(n||0,10)||0,f=await window.AdminModeration.applyFingerprintBan(c,{seconds:r,reason:i});if(!f.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:f.error||""}),!1);return}let t=e||(r>0?ServerI18n.t("msgDrawerSecondsLabel",{n:r}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:c.slice(0,8),label:t}),!0),L()}async function k(){let i=w.entry&&w.entry.data||{},n=i.fingerprint||"\u2014";if(n==="\u2014")return;let e=await window.AdminModeration.chooseFingerprintBan({fp:n,nick:i.nickname||ServerI18n.t("msgDrawerAnonymous"),meta:window.AdminUtils.joinList(["IP "+(i.ip||"\u2014"),i.user_agent||i.ua||"\u2014"])});if(e)return A(e.reason,e.seconds,e.label)}function m(){}async function b(){let i=w.entry,n=i&&i.data&&i.data.message_id;if(!n)return;if(!(await window.AdminModeration.recall(n)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),L()}async function u(){let i=w.entry&&w.entry.data&&w.entry.data.text;if(!i)return;await window.AdminModeration.blockKeyword(i)&&L()}async function a(){let i=document.querySelector("[data-msgd-reply]"),n=i?i.value.trim():"";if(n)try{let e=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:n})});if(!e.ok)throw new Error("HTTP "+e.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),i&&(i.value="")}catch(e){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:e.message||""}),!1)}}window.AdminMessageDrawer={open:function(i){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:i}}))},close:L},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",T),document.addEventListener("keydown",j))})})()});var en=Se(()=>{(function(){"use strict";let d="danmu.notifications.read",p="danmu.notifications.archived",o=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},w={items:[],refreshTimer:0};function M(t){try{let s=localStorage.getItem(t);if(!s)return new Set;let l=JSON.parse(s);return new Set(Array.isArray(l)?l:[])}catch{return new Set}}function T(t,s){try{localStorage.setItem(t,JSON.stringify(Array.from(s)))}catch{}}function C(t){let s=M(d);s.add(t),T(d,s)}async function L(){let t=[j().catch(function(){return[]}),y().catch(function(){return[]}),h().catch(function(){return[]}),_().catch(function(){return[]})],l=(await Promise.all(t)).flat();l.sort(function(g,F){return(F.ts||0)-(g.ts||0)}),w.items=l,k(),u()&&m()}async function j(){let t=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!t.ok)return[];let s=await t.json();return(Array.isArray(s.events)?s.events:[]).map(function(g,F){let B=(Number(g.ts)||0)*1e3,N="tok-"+(g.ts||F)+"-"+(g.kind||"x"),K=g.kind||"?",J="info",se=ServerI18n.t("notifTitleFireTokenEvent");if(K==="rotated")J="info",se=ServerI18n.t("notifTitleFireTokenRotated");else if(K==="revoked")J="warn",se=ServerI18n.t("notifTitleFireTokenRevoked");else if(K==="toggled"){let G=g.meta&&g.meta.enabled;J=G?"good":"warn",se=ServerI18n.t("notifTitleFireTokenToggled",{state:G?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:N,sev:J,src:"Fire Token",ts:B,title:se,desc:ServerI18n.t("notifDescEventType",{kind:window.AdminUtils.auditEventLabel({source:"fire_token",kind:K})}),raw:g}})}function E(t){let s=typeof t=="string"?t:JSON.stringify(t||""),l=5381;for(let g=0;g<s.length;g++)l=(l<<5)+l+s.charCodeAt(g)>>>0;return l.toString(36)}function I(t,s,l){return t+(s.id?String(s.id):l)}async function y(){let t=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!t.ok)return[];let s=await t.json();return(Array.isArray(s.events)?s.events:[]).map(function(g,F){let B=(Number(g.ts)||0)*1e3,N="flt-"+(g.ts||0)+"-"+(g.seq!=null?"s"+g.seq:(g.action||"x")+"-"+E([g.rule_id,g.text_excerpt])),K=g.action||"match";return{id:N,sev:K==="drop"?"warn":"info",src:"Moderation",ts:B,title:ServerI18n.t("notifTitleFilterHit",{action:K}),desc:ServerI18n.t("notifDescFilterHit",{rule:g.rule_id||"?",text:(g.text_excerpt||"").slice(0,60)}),raw:g}})}async function h(){let t=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!t.ok)return[];let s=await t.json();return(Array.isArray(s.events)?s.events:[]).map(function(g,F){let B=(Number(g.ts)||0)*1e3,N=String(g.kind||"?");return{id:I("wh-",g,(g.ts||0)+"-"+N+"-"+E([g.actor,g.meta])),sev:N==="unregister"?"warn":"info",src:"Webhooks",ts:B,title:window.AdminUtils.auditEventLabel(g),desc:ServerI18n.t("notifDescWebhookEvent",{actor:q(g.actor)}),raw:g}})}function q(t){let s=String(t||"system"),l="auditActor_"+s,g=ServerI18n.t(l);return g!==l?g:s}async function _(){let t=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!t.ok)return[];let s=await t.json(),l=Array.isArray(s.events)?s.events:[],g=new Set(["auth","broadcast","system","session","sessions"]);return l.filter(function(F){return g.has(String(F.source||""))?!(String(F.source)==="auth"&&(F.kind==="login"||F.kind==="logout")):!1}).map(function(F){let B=(Number(F.ts)||0)*1e3,N=String(F.kind||"?"),K=I("sys-",F,(F.ts||0)+"-"+(F.source||"x")+"-"+N+"-"+E([F.actor,F.meta])),J=N==="login_failed"?"warn":"info",se=F.source==="broadcast"&&N==="mode_changed"?F.meta?.to:null;return{id:K,sev:J,src:"System",ts:B,title:se==="live"?ServerI18n.t("uiDisplayEnabled"):se==="standby"?ServerI18n.t("uiDisplayOff"):window.AdminUtils.auditEventLabel(F),desc:ServerI18n.t("notifDescSystemEvent",{source:window.AdminUtils.auditSourceLabel(F.source),actor:q(F.actor)}),raw:F}})}let x="admin-notif-panel",$={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function P(t){let s=$[t];return s?ServerI18n.t(s.key):t}function A(){let t=M(d),s=M(p);return w.items.filter(l=>!t.has(l.id)&&!s.has(l.id))}function k(){let t=document.querySelector("[data-notif-badge]");if(!t)return;let s=A().length;t.textContent=s>99?"99+":String(s),t.hidden=s===0}function m(){let t=document.getElementById(x);if(!t)return;let s=t.contains(document.activeElement)?document.activeElement:null,l=A().slice(0,20),g=l.length?l.map(F=>{let B=$[F.src];return'<li class="admin-notif__item" data-sev="'+o(F.sev)+'"><div class="admin-notif__text">'+o(F.title)+'</div><div class="admin-notif__meta">'+o(window.AdminUtils.joinList([P(F.src),b(F.ts)]))+"</div>"+(B?'<button type="button" class="admin-notif__action" data-notif-go="'+o(B.hash)+'" data-notif-id="'+o(F.id)+'">'+o(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+o(ServerI18n.t("notifEmpty"))+"</li>";t.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+o(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+o(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+g+"</ul>",s&&(Array.from(t.querySelectorAll("[data-notif-id]")).find(B=>B.dataset.notifId===s.dataset.notifId)||t.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function b(t){if(!t)return"\u2014";let s=(Date.now()-t)/1e3;return s<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(s)}):s<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(s/60)}):s<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(s/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(s/86400)})}function u(){let t=document.getElementById(x);return!!t&&!t.hidden}function a(){let t=document.getElementById(x);t&&(m(),t.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),t.querySelector("[data-notif-readall]").focus({preventScroll:!0}),w.refreshTimer||(w.refreshTimer=setInterval(L,3e4)))}function i(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&a()}function n(){let t=document.getElementById(x),s=document.getElementById("admin-notif-bell");s?.setAttribute("aria-expanded","false"),t?.contains(document.activeElement)&&s?.focus({preventScroll:!0}),t&&(t.hidden=!0),w.refreshTimer&&(clearInterval(w.refreshTimer),w.refreshTimer=0)}function e(){u()?n():a()}function c(){let t=document.querySelector(".admin-dash-topbar-actions");if(!t||document.getElementById("admin-notif-bell"))return;let s=document.createElement("button");if(s.id="admin-notif-bell",s.type="button",s.className="admin-dash-search is-icon-only admin-notif-bell",s.setAttribute("aria-haspopup","dialog"),s.setAttribute("aria-controls",x),s.setAttribute("aria-expanded",String(u())),s.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),s.title=ServerI18n.t("adminRouteTitle_notifications"),s.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',t.insertBefore(s,t.firstChild),!document.getElementById(x)){let l=document.createElement("div");l.id=x,l.className="admin-notif",l.setAttribute("role","dialog"),l.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),l.hidden=!0,document.body.appendChild(l)}k(),i()}function r(){document.addEventListener("click",t=>{if(t.target.closest("#admin-notif-bell")){t.preventDefault(),e();return}let s=t.target.closest("[data-notif-go]");if(s){C(s.dataset.notifId),n(),location.hash=s.dataset.notifGo,k();return}if(t.target.closest("[data-notif-readall]")){A().forEach(l=>C(l.id)),m(),k();return}u()&&!t.target.closest("#"+x)&&n()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&u()&&n()}),window.addEventListener("hashchange",i),i()}function f(){c(),L()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(c).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),r(),f()})})()});var tn=Se(()=>{(function(){"use strict";let d="sec-audit-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(u){return String(u).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},o={events:[],filterActor:"all",filterSeverity:"all"};function w(){return`
      <div id="${d}" style="display:none" class="admin-audit-page hud-page-stack lg:col-span-2">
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
      </div>`}function M(u){if(!u)return"\u2014";try{let a=new Date(Number(u)*1e3),i=String(a.getHours()).padStart(2,"0"),n=String(a.getMinutes()).padStart(2,"0"),e=String(a.getSeconds()).padStart(2,"0");return`${i}:${n}:${e}`}catch{return"\u2014"}}function T(u){let a=String(u.action||u.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(a)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(a)?"warn":"info"}function C(u){return u==="danger"?"var(--hud-crimson, #f87171)":u==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function L(u){return o.filterActor==="all"||String(u.actor||"").toLowerCase()===o.filterActor}function j(u){return o.filterSeverity==="all"||T(u)===o.filterSeverity}function E(){return o.events.filter(function(u){return L(u)&&j(u)})}function I(u){let a=u&&u.meta&&typeof u.meta=="object"?u.meta:{};return a.target||a.keyword||a.fp||a.fingerprint||a.name||a.mode||a.session||a.hook_id||u.target||""}function y(u,a){let i=u!=null,n=a!=null;if(!i&&!n)return"";let e=i?p(JSON.stringify(u)):"",c=n?p(JSON.stringify(a)):"";return i?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${e}</span> \u2192 <span class="admin-audit-diff-a">${c}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${c}</span></span>`}function h(u){let a=u&&u.meta&&typeof u.meta=="object"?u.meta:{},i=[];u.detail&&i.push(`<span>${p(String(u.detail))}</span>`);let n=y(u.before,u.after);n&&i.push(n);let e=Object.assign({},a);return["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(r){delete e[r]}),Object.keys(e).length&&i.push(`<code class="admin-ui-code admin-audit-meta-extra">${p(JSON.stringify(e))}</code>`),i.length||i.push(`<span>${p(window.AdminUtils.auditSourceLabel(u.source))}</span>`),i.join(" ")}function q(u){let a="auditActor_"+u,i=ServerI18n.t(a);return i!==a?i:u}function _(u){return u==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":u==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function x(){let u=document.querySelector("[data-audit-rows]");if(!u)return;let a=E();if(!a.length){u.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}u.innerHTML=a.map(function(i){let n=T(i),e=C(n),c=String(i.actor||"system"),r=I(i);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${n}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${p(M(i.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${e};box-shadow:0 0 6px ${e}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${_(c)}">${p(q(c))}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${p(window.AdminUtils.auditEventLabel(i))}</span>
              ${r?`<span class="admin-ui-target admin-audit-target">\u2192 ${p(String(r))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${h(i)}</div>
          </div>
        </div>`}).join("")}function $(){let u=document.querySelector("[data-audit-summary]");if(!u)return;let a=E().length,i=o.filterActor==="all"?ServerI18n.t("auditAllRoles"):q(o.filterActor),n={info:"uiLevelInfo",warn:"uiLevelWarn",danger:"uiLevelDanger"},e=o.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):ServerI18n.t(n[o.filterSeverity]||"auditAllLevels");u.textContent=ServerI18n.t("auditSummaryLine",{n:a,actor:i,sev:e})}function P(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(u){u.classList.toggle("is-active",u.dataset.auditActorFilter===o.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(u){u.classList.toggle("is-active",u.dataset.auditSeverityFilter===o.filterSeverity)})}async function A(){try{let u=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!u.ok)return;let a=await u.json(),i=Array.isArray(a.events)?a.events.slice():[];i.sort(function(n,e){return Number(e.ts||0)-Number(n.ts||0)}),o.events=i,P(),x(),$()}catch{}}function k(){let u=E();if(!u.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}window.AdminUtils.downloadAuditJson(u),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:u.length}),!0)}function m(){let u=document.getElementById(d);u&&u.addEventListener("click",function(a){let i=a.target.closest("[data-audit-actor-filter]");if(i){o.filterActor=i.dataset.auditActorFilter||"all",P(),x(),$();return}let n=a.target.closest("[data-audit-severity-filter]");if(n){let e=n.dataset.auditSeverityFilter||"all";o.filterSeverity=o.filterSeverity===e?"all":e,P(),x(),$();return}if(a.target.closest("[data-audit-export]")){k();return}a.target.closest("[data-audit-refresh]")&&A()})}function b(){let u=document.getElementById("settings-grid");!u||document.getElementById(d)||(u.insertAdjacentHTML("beforeend",w()),m())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",b),b(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(d),intervalMs:3e4,tick:A}))})})()});var nn=Se(()=>{(function(){"use strict";let d="sec-audience-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(t){return String(t).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},o=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],w=20,M={records:[],filter:"all",shown:w,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function T(t){if(!t)return o[0];let s=0;for(let l=0;l<t.length;l++)s=s*31+t.charCodeAt(l)>>>0;return o[s%o.length]}function C(t){if(!t)return"\u2014";let s=typeof t=="number"?t*1e3:new Date(t).getTime();if(!s)return"\u2014";let l=Math.max(0,(Date.now()-s)/1e3);return l<60?Math.floor(l)+"s":l<3600?Math.floor(l/60)+"m":l<86400?Math.floor(l/3600)+"h":Math.floor(l/86400)+"d"}function L(t){return t==="blocked"||t==="high"?"is-danger":t==="mid"?"is-warn":"is-success"}function j(){return`
      <div id="${d}" style="display:none" class="admin-audience-page hud-page-stack lg:col-span-2">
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
      </div>`}function E(){let t=M.search.trim().toLowerCase(),s=M.records.slice();return t&&(s=s.filter(function(l){return String(l.nickname||"").toLowerCase().indexOf(t)!==-1||String(l.hash||"").toLowerCase().indexOf(t)!==-1})),s.sort(function(l,g){return M.sort==="last_seen"?(Number(g.last_seen)||0)-(Number(l.last_seen)||0):(Number(g.msgs)||0)-(Number(l.msgs)||0)}),M.filter==="all"?s:M.filter==="flagged"?s.filter(function(l){return l.state==="flagged"||l.state==="blocked"}):M.filter==="extension"?s.filter(function(l){return l.fingerprint&&(l.fingerprint.indexOf("slido")===0||l.fingerprint.indexOf("ext_")===0)}):s}function I(){let t=document.querySelector("[data-aud-stats]");if(!t)return;let s=M.records,l=s.length,g=s.filter(function(K){return K.state==="flagged"}).length,F=s.filter(function(K){return K.state==="blocked"}).length,B=s.reduce(function(K,J){return K+(Number(J.msgs)||0)},0),N=s.filter(function(K){let J=K.last_seen;if(!J)return!1;let se=typeof J=="number"?J*1e3:new Date(J).getTime();return(Date.now()-se)/1e3<300}).length;t.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${l}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${N}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${B}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${g}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${F}</div></div>`}function y(){let t=document.querySelector("[data-aud-filters]");if(!t)return;let s=M.records.length,l=M.records.filter(function(g){return g.state==="flagged"||g.state==="blocked"}).length;t.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:s})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${M.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:l})}</button>`}let h="__anon__";function q(t){let s=(t.nickname||"").trim();return!s||s==="\u533F\u540D"}function _(t){let s=t.hash||t.fingerprint||"";return s?s.length>9?s.slice(0,4)+"\u2026"+s.slice(-4):s:"\u2014"}function x(){let t=[],s=[];return E().forEach(function(l){q(l)?s.push(l):t.push(l)}),s.length&&t.push({_anonGroup:!0,_count:s.length,fingerprint:h,msgs:s.reduce(function(l,g){return l+(Number(g.msgs)||0)},0),blocked:s.reduce(function(l,g){return l+(Number(g.blocked)||0)},0),last_seen:Math.max.apply(null,s.map(function(l){return l.last_seen||0})),state:s.some(function(l){return l.state==="blocked"})?"blocked":"active"}),t}function $(){let t=document.querySelector("[data-aud-list]"),s=document.querySelector("[data-aud-summary]");if(!t)return;let l=x(),g=Math.min(l.length,M.shown);if(s&&(s.textContent=ServerI18n.t("audienceShownOfTotal",{n:g,total:l.length})),l.length===0){t.innerHTML="";let K=window.AdminEmpty.render("audience");K.dataset.emptyKind="audience",t.appendChild(K);return}let F=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,B=l.slice(0,g).map(function(K){let J=K.fingerprint||"\u2014",se=K.state==="blocked",G=K._anonGroup?ServerI18n.t("audienceAnonymous"):(K.nickname||"").trim(),R=K._anonGroup?"?":G.slice(0,1),v=T(J);return`
        <div class="admin-aud-row${M.selectedFp===J?" is-selected":""}" data-aud-row data-aud-fp="${p(J)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${v}">${p(R)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${p(G)}</span>
            ${K._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:K._count})}</span>`:""}
            ${se&&!K._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${K._anonGroup?"\u2014":p(_(K))}</span>
          <span class="col col-msgs">${Number(K.msgs)||0}</span>
          <span class="col col-blocked">${Number(K.blocked)||0}</span>
          <span class="col col-seen">${p(C(K.last_seen))}</span>
          <span class="col col-actions">
            ${K._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${p(J)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),N=l.length>g?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";t.innerHTML=F+B+N}function P(t){return t&&M.records.find(function(s){return s.fingerprint===t})||null}function A(t){if(!t)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let s=[],l=Number(t.msgs)||0,g=t.fingerprint||"";t.state==="blocked"&&s.push(ServerI18n.t("audienceRuleBlocked")),t.state==="flagged"&&s.push(ServerI18n.t("audienceRuleFlagged")),l>=25?s.push(ServerI18n.t("audienceRuleMsgOver",{n:l})):l>=15&&s.push(ServerI18n.t("audienceRuleMsgNear",{n:l}));let F=M.records.filter(function(J){return J.ip&&t.ip&&J.ip===t.ip}).length;F>=3&&s.push(ServerI18n.t("audienceRuleSameIp",{n:F})),(g.indexOf("slido")===0||g.indexOf("ext_")===0)&&s.push(ServerI18n.t("audienceRuleBridge")),(t.nickname==="\u533F\u540D"||!t.nickname)&&s.push(ServerI18n.t("audienceRuleNoNick"));let B="normal",N="var(--hud-lime)",K="NORMAL";return t.state==="blocked"?(B="blocked",N="var(--hud-crimson)",K="BLOCKED"):t.state==="flagged"||l>=25?(B="high",N="var(--hud-crimson)",K="HIGH RISK"):(l>=15||F>=3)&&(B="mid",N="var(--hud-amber)",K="MID"),{level:B,color:N,label:K,rules:s}}async function k(t){M.detailLoading=!0;try{let s=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!s.ok){M.detailMessages=[];return}let l=await s.json(),g=Array.isArray(l.records)?l.records:[],F=Date.now()-300*1e3;M.detailMessages=g.filter(function(B){return(B.fingerprint||"")!==t?!1:(B.timestamp?new Date(B.timestamp).getTime():0)>=F}).slice(0,8)}catch{M.detailMessages=[]}finally{M.detailLoading=!1}}function m(){let t=document.querySelector("[data-aud-detail]");if(!t)return;let s=M.selectedFp;if(!s){t.hidden=!0,t.innerHTML="";return}let l=P(s);if(!l){M.selectedFp=null,t.hidden=!0;return}t.hidden=!1;let g=A(l);t.dataset.riskLevel=g.level;let F=T(s),B=!l.nickname||l.nickname==="\u533F\u540D",N=B?ServerI18n.t("audienceAnonymous"):l.nickname,K=B?"?":N.slice(0,1),J="fp:"+(s||"").slice(0,8),se=g.rules.length?g.rules.map(function(R){return"<li>"+p(R)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",G="";M.detailLoading?G='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":M.detailMessages.length===0?G='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":G=M.detailMessages.map(function(R){let v=R.muted?"MASKED":R.banned?"BLOCKED":"SHOWN",S=R.muted?"var(--hud-amber)":R.banned?"var(--hud-crimson)":"var(--hud-lime)",U=R.timestamp?new Date(R.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+p(U)+'</span><span class="m">'+p(R.text||"")+'</span><span class="s" style="color:'+S+'">'+v+"</span></div>"}).join(""),t.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+L(g.level)+'">'+p(g.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+F+'">'+p(K)+'</span><div><div class="nick">'+p(N)+'</div><div class="fp">'+p(J)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+g.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:g.rules.length})+"</div><ul>"+se+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+G+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionBanFp")+"</button>"+(l.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+p(s)+'" data-aud-flagged="'+(l.is_flagged?"true":"false")+'">'+(l.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+p(s)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function b(t){M.selectedFp=t,M.detailMessages=[],m(),k(t).then(m)}async function u(){try{let t=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!t.ok)return;let s=await t.json();M.records=Array.isArray(s.entries)?s.entries:[],M.serverStats=s&&s.stats||null,I(),y(),$(),M.selectedFp&&m()}catch{}}async function a(t,s,l){if(t)try{let g=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:t,flagged:!!s,note:l||""})});if(!g.ok)throw new Error("HTTP "+g.status);window.showToast&&window.showToast(s?ServerI18n.t("audienceToastFlagged",{fp:t.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:t.slice(0,8)}),!0),u()}catch(g){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:g.message||""}),!1)}}async function i(t,s){if(!t||t==="\u2014")return;let l=s??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:t.slice(0,8)}),"")||"");if(l!==null)try{let g=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:t,reason:l})});if(!g.ok)throw new Error("HTTP "+g.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:t.slice(0,8)}),!0),u()}catch(g){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:g.message||""}),!1)}}async function n(t){if(!(!t||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+p(t.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let l=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:t})});if(!l.ok)throw new Error("HTTP "+l.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),u()}catch(l){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:l.message||""}),!1)}}async function e(t){if(!(!t||t==="\u2014"))try{let s=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let l=await s.json(),F=(Array.isArray(l.rules)?l.rules:[]).filter(function(J){return J&&J.type==="fingerprint"&&J.pattern===t}),B=P(t),N=0;if(B&&B.is_kicked||((await fetch("/admin/mod/bans/list",{credentials:"same-origin"}).then(function(G){return G.ok?G.json():{bans:[]}}).catch(function(){return{bans:[]}})).bans||[]).some(function(G){return G.target_kind==="fingerprint"&&G.target===t&&G.status==="active"})&&(await window.csrfFetch("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:t,reason:"marked safe"})}).catch(function(){return{ok:!1}})).ok&&(N=1),F.length===0&&!N){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let K=0;for(let J of F)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:J.rule_id||J.id})}).catch(function(){return{ok:!1}})).ok&&(K+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:K+N,fp:t.slice(0,8)}),!0),u()}catch(s){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:s.message||""}),!1)}}async function c(t){if(!t||t==="\u2014")return;let s=P(t),l=await window.AdminModeration.chooseFingerprintBan({fp:t,nick:s&&s.nickname?s.nickname:ServerI18n.t("audienceAnonymous"),permanentOnly:!!(s&&s.is_kicked)});if(!l)return;let g=await window.AdminModeration.applyFingerprintBan(t,l);if(!g.ok){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:g.error||""}),!1);return}window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:t.slice(0,8),label:l.label}),!0),u()}function r(){let t=document.getElementById(d);t&&(t.addEventListener("input",function(s){let l=s.target.closest("[data-aud-search]");l&&(M.search=l.value||"",M.shown=w,$())}),t.addEventListener("change",function(s){let l=s.target.closest("[data-aud-sort]");l&&(M.sort=l.value,$())}),t.addEventListener("click",function(s){let l=s.target.closest("[data-aud-filter]");if(l){M.filter=l.dataset.audFilter,M.shown=w,y(),$();return}let g=s.target.closest("[data-aud-action='ban']");if(g){s.stopPropagation(),c(g.dataset.audFp);return}if(s.target.closest("[data-aud-action='refresh']")){u();return}if(s.target.closest("[data-aud-action='more']")){M.shown+=w,$();return}if(s.target.closest("[data-aud-action='close-detail']")){M.selectedFp=null,m();return}let K=s.target.closest("[data-aud-action='detail-ban']");if(K){c(K.dataset.audFp);return}let J=s.target.closest("[data-aud-action='detail-safe']");if(J){e(J.dataset.audFp);return}let se=s.target.closest("[data-aud-action='flag']");if(se){s.stopPropagation(),a(se.dataset.audFp,se.dataset.audFlagged!=="true");return}let G=s.target.closest("[data-aud-action='kick']");if(G){s.stopPropagation(),i(G.dataset.audFp);return}let R=s.target.closest("[data-aud-action='unkick']");if(R){s.stopPropagation(),n(R.dataset.audFp);return}let v=s.target.closest("[data-aud-row]");if(!(v&&v.dataset.audFp===h)&&v&&!s.target.closest("button")){b(v.dataset.audFp);return}}))}function f(){let t=document.getElementById("settings-grid");!t||document.getElementById(d)||(t.insertAdjacentHTML("beforeend",j()),r())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",f),f(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(d),intervalMs:15e3,tick:u}))})})()});var an=Se(()=>{(function(){"use strict";let d=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],p={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},o=2500,w=0,M=0,T=null;function C(){if(T)return T;let y=document.createElement("div");return y.className="admin-konami-hud",y.setAttribute("aria-hidden","true"),y.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(y),T=y,y}function L(){if(w===0){T&&T.classList.remove("is-on");return}let y=C();y.classList.add("is-on");let h=y.querySelector(".admin-konami-hud-keys");h&&(h.innerHTML=d.map((_,x)=>`<span class="admin-konami-hud-key ${x<w?"is-filled":""}">${p[_]}</span>`).join(""));let q=y.querySelector(".admin-konami-hud-progress");if(q){let _=Math.round(w/d.length*100);q.style.width=_+"%"}}function j(y){w=0,M&&(clearTimeout(M),M=0),y||L()}function E(){M&&clearTimeout(M),M=setTimeout(()=>j(),o)}async function I(){try{let y=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(y){console.warn("[konami] trigger failed:",y&&y.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",y=>{let h=y.target;if(h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA"||h.isContentEditable))return;let q=d[w];if(!(y.key===q||q==="b"&&y.key.toLowerCase()==="b"||q==="a"&&y.key.toLowerCase()==="a")){w=y.key===d[0]?1:0,L(),w>0?E():M&&(clearTimeout(M),M=0);return}if(w++,L(),w>=d.length){j(!0),I();return}E()}),window.AdminKonami={trigger:I}})()});var sn=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;function p(e){return e==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:e==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:e==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function o(){let e=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,c=e?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${e?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${d(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${c}`:""}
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
                aria-label="${d(ServerI18n.t("uploadFont"))}"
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
    `}var w=null,M=[];function T(e,c){var r=document.getElementById("adminFontEmptyStateHost");if(!r)return;if((e||[]).some(s=>s.type==="uploaded")){r.innerHTML="";return}r.innerHTML="";var t=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:c?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var s=document.getElementById("adminFontFileInput");s&&s.click()},extra:ServerI18n.t("fontsSupportedFormats")+" "+window.AdminUtils.joinList(["WOFF2","WOFF","TTF","OTF"])});t.dataset.emptyKind="fonts",r.appendChild(t)}function C(e,c){let r=e.weight||"\u2014",f=e.sizeLabel||"\u2014",t=e.foundry==="System"||!e.foundry&&e.type==="system"?ServerI18n.t("fontsFoundrySystem"):e.foundry||(e.type==="default"?"Google / Noto":ServerI18n.t("fontsFoundryUploaded")),s=String(e.format||"").toUpperCase()==="SYS"?ServerI18n.t("fontsFoundrySystem"):e.format||"\u2014",l=e.status||e.type,g=`font-family: "${d(e.name)}", sans-serif;`,F=p(l),B=[];if(c){if(l!=="default"&&B.push(`<button class="admin-font-default-btn admin-ui-action" data-name="${d(e.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),l!=="default"){let N=l==="enabled"||l==="system",K=N?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");B.push(`<button class="admin-font-toggle-btn admin-ui-action" data-name="${d(e.name)}" data-enabled="${N?"true":"false"}">${K}</button>`)}e.type==="uploaded"&&(B.push(`<button class="admin-font-subset-btn admin-ui-action" data-name="${d(e.name)}" title="${d(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),B.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${d(e.name)}">${d(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${d(e.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${g}" class="truncate">${d(e.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(B.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${B.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${d(t)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${d(r)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${d(f)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${d(s)}</span><div style="text-align:right">${F}</div></div>`}let L=null,j={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function E(){if(L)return L;try{let e=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return e.ok?(L=(await e.json()).presets||{},L):{}}catch{return{}}}function I(e){return!e||!Number.isFinite(e)?"\u2014":e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/(1024*1024)).toFixed(2)+" MB"}async function y(e){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let c=await E();if(!Object.keys(c).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let r=new Set(["cjk_common","latin"]),f="",t=document.createElement("div");t.className="admin-font-subset-modal-body";let s=()=>{let F=Object.keys(c).map(N=>{let K=j[N]||{label:N,glyphs:"\u2014",estSize:"\u2014"},J=K.labelKey?ServerI18n.t(K.labelKey):K.label,se=r.has(N);return`
          <label class="admin-font-subset-chip${se?" is-active":""}" data-subset-preset="${N}">
            <span class="admin-font-subset-chip-check">${se?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${d(J)}</span>
            <span class="admin-font-subset-chip-range">${d(c[N])}</span>
            <span class="admin-font-subset-chip-meta">${d(window.AdminUtils.joinList([ServerI18n.t("fontsGlyphCount",{n:K.glyphs}),K.estSize]))}</span>
          </label>`}).join("");t.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${d(e)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")}${ServerI18n.t("uiListSep")}${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${F}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${d(f)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,t.querySelectorAll("[data-subset-preset]").forEach(N=>{N.addEventListener("click",K=>{K.preventDefault();let J=N.dataset.subsetPreset;r.has(J)?r.delete(J):r.add(J),s()})});let B=t.querySelector("[data-subset-custom]");B&&B.addEventListener("input",()=>{f=B.value})};if(s(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",defaultFocus:"cancel",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:t,width:540}))return;let g=[];if(r.forEach(F=>{c[F]&&g.push(c[F])}),f.trim()&&g.push(f.trim()),!g.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await h(e,g.join(","))}async function h(e,c){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:e}),!0);let r=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(e)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:c})}),f=await r.json().catch(()=>({}));if(r.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!r.ok){window.showToast?.(f.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:r.status}),!1);return}let t=f.saved_bytes||0,s=Math.round((f.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:e,before:I(f.original_size),after:I(f.new_size),pct:s}),!0),x()}catch(r){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:r.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function q(e){try{let c=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:e})});if(!c.ok)throw new Error("HTTP "+c.status);w=e,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:e}),!0),x()}catch(c){console.error("[admin-fonts] set default failed:",c),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function _(e,c){try{let r=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(e)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!c})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast(ServerI18n.t(c?"fontsToggleOffToast":"fontsToggleOnToast",{name:e}),!0),x()}catch(r){console.error("[admin-fonts] toggle failed:",r),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function x(){var e=document.getElementById("adminFontList");if(!e)return;let c=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var r=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!r.ok)throw new Error("HTTP "+r.status);var f=await r.json(),t=f.fonts||[];if(M=t,window.AdminTabs?.setTabCount?.("assets","fonts",t.length||""),T(t,c),t.length===0){e.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,m(t);return}e.innerHTML=t.map(s=>C(s,c)).join(""),m(t),b()}catch(s){console.error("[admin-fonts] fetch failed:",s),e.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,T([],c)}}async function $(e){try{let c=await e.slice(0,4).arrayBuffer(),r=new Uint8Array(c);return r[0]===0&&r[1]===1&&r[2]===0&&r[3]===0?"TTF":r[0]===79&&r[1]===84&&r[2]===84&&r[3]===79?"OTF":r[0]===119&&r[1]===79&&r[2]===70&&r[3]===50?"WOFF2":r[0]===116&&r[1]===114&&r[2]===117&&r[3]===101?"TTF":r[0]===116&&r[1]===116&&r[2]===99&&r[3]===102?"TTC":null}catch{return null}}function P(e,c){let r=document.getElementById("adminFontDropStatus");if(r){if(!e){r.textContent="",r.hidden=!0,r.classList.remove("is-good","is-bad");return}r.hidden=!1,r.textContent=e,r.classList.toggle("is-good",c==="good"),r.classList.toggle("is-bad",c==="bad")}}function A(e){let c=document.getElementById("adminFontUploadError");if(!c)return;if(!e){c.hidden=!0,c.innerHTML="";return}c.hidden=!1,c.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${d(e)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let r=c.querySelector("[data-font-error-retry]");r&&r.addEventListener("click",function(){let f=document.getElementById("adminFontFileInput");f&&f.click()})}async function k(e){if(!e)return;A("");let c=e.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(c)){window.showToast(ServerI18n.t("invalidFileType"),!1),P(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),A(ServerI18n.t("fontsExtNotSupportedFull"));return}if(e.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),P(ServerI18n.t("fontsFileTooLarge"),"bad"),A(ServerI18n.t("fontsFileTooLargeFull"));return}let r=await $(e);if(!r){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),P(ServerI18n.t("fontsMagicInvalid"),"bad"),A(ServerI18n.t("fontsMagicValidationFailed"));return}P(ServerI18n.t("fontsUploadValidated",{magic:r,size:(e.size/1024).toFixed(1)}),"good");try{var f=new FormData;f.append("fontfile",e);var t=await window.csrfFetch("/admin/upload_font",{method:"POST",body:f}),s=await t.json();t.ok?(window.showToast(s.message||ServerI18n.t("fontUploadFallback")),P(ServerI18n.t("fontsUploadedStatus",{filename:e.name}),"good"),A(""),await x()):(window.showToast(s.error||ServerI18n.t("uploadFailed"),!1),P(s.error||ServerI18n.t("uploadFailed"),"bad"),A(s.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(l){console.error("[admin-fonts] upload error:",l),window.showToast(ServerI18n.t("uploadNetworkError"),!1),P(ServerI18n.t("fontsNetworkErrorShort"),"bad"),A(ServerI18n.t("fontsNetworkDisconnected"))}}function m(e){let c=document.getElementById("fontsTotalSize");c&&(c.textContent=ServerI18n.t("fontsTotalCount",{n:e.length}))}function b(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(e=>{e.addEventListener("click",c=>{if(c.target.closest(".admin-font-delete-btn"))return;let r=e.dataset.font,f=document.getElementById("fontsPreviewFamily"),t=document.getElementById("fontsPreviewHeadline"),s=document.getElementById("fontsPreviewLatin"),l=document.getElementById("fontsPreviewCJK");f&&(f.textContent=r);let g=`"${r}", sans-serif`;t&&(t.style.fontFamily=g),s&&(s.style.fontFamily=g),l&&(l.style.fontFamily=g)})})}async function u(){var e=document.getElementById("adminFontFileInput");if(e){var c=e.files&&e.files[0];if(!c){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await k(c),e.value=""}}function a(){let e=document.getElementById("adminFontDrop"),c=document.getElementById("adminFontFileInput");!e||!c||(e.addEventListener("click",r=>{r.target!==c&&c.click()}),e.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),c.click())}),["dragenter","dragover"].forEach(r=>{e.addEventListener(r,f=>{f.preventDefault(),f.stopPropagation(),e.classList.add("is-drag")})}),["dragleave","drop"].forEach(r=>{e.addEventListener(r,f=>{f.preventDefault(),f.stopPropagation(),e.classList.remove("is-drag")})}),e.addEventListener("drop",async r=>{let f=r.dataTransfer&&r.dataTransfer.files;f&&f[0]&&await k(f[0])}))}async function i(e){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",e),confirmLabel:ServerI18n.t("deleteBtn")}))try{var r=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(e),{method:"DELETE"}),f=await r.json();r.ok?(window.showToast(f.message||ServerI18n.t("fontDeleteFallback")),await x()):window.showToast(f.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("[admin-fonts] delete error:",t),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function n(){var e=document.getElementById("assets-grid");if(!(!e||document.getElementById("sec-fonts"))){e.insertAdjacentHTML("beforeend",o());var c=document.getElementById("adminFontFileInput");c&&c.addEventListener("change",u),a();var r=document.getElementById("adminFontList");r&&r.addEventListener("click",function(f){var t=f.target.closest(".admin-font-delete-btn");if(t){f.stopPropagation(),i(t.dataset.name);return}var s=f.target.closest(".admin-font-default-btn");if(s){f.stopPropagation(),q(s.dataset.name);return}var l=f.target.closest(".admin-font-toggle-btn");if(l){f.stopPropagation();let F=l.dataset.enabled==="true";_(l.dataset.name,F);return}var g=f.target.closest(".admin-font-subset-btn");g&&(f.stopPropagation(),y(g.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(f=>f.ok?f.json():null).then(f=>{f&&Array.isArray(f.FontFamily)&&(w=f.FontFamily[3]||null)}).catch(()=>{}).finally(x)}}document.addEventListener("admin-route-mount",({detail:e})=>{e.route==="assets"&&n()}),document.addEventListener("admin-undo-applied",({detail:e})=>{!e||e.area!=="style"||!document.getElementById("sec-fonts")||fetch("/get_settings",{credentials:"same-origin"}).then(c=>c.ok?c.json():null).then(c=>{c&&Array.isArray(c.FontFamily)&&(w=c.FontFamily[3]||null)}).catch(()=>{}).finally(x)})})()});var on=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;let p="sec-scheduler",o=5e3,w=null;function M(u,a,i,n){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${u}">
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
      </div>`}function T(u){var a=u==="active"?"is-success":u==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+a+'" title="'+L(u)+'"></span>'}function C(u){let a=u.state==="paused",i=u.repeat_count===void 0?"\u2014":u.repeat_count===-1?"\u221E":String(u.repeat_count),n=u.repeat_count>0&&typeof u.remaining=="number"?String(u.repeat_count-u.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${L(u.id)}">
        ${T(u.state)}
        <div>
          <div class="admin-scheduler-job-title">#${d(u.id)}</div>
          <div class="admin-scheduler-job-meta">${d(ServerI18n.t("schedulerMessages"))} ${u.messages?u.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${u.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${d(n)}</span>
        <span class="admin-scheduler-job-val">${d(i)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-action scheduler-job-toggle ${a?"is-primary":"is-warn"}"
            data-job-id="${L(u.id)}" data-action="${a?"resume":"pause"}">
            ${d(ServerI18n.t(a?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-action is-danger scheduler-job-cancel"
            data-job-id="${L(u.id)}"
            title="${L(ServerI18n.t("cancelJobBtn"))}" aria-label="${L(ServerI18n.t("cancelJobBtn"))}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function L(u){return d(u)}function j(){let u=document.querySelectorAll("#schedulerMessages [data-msg-index]"),a=[];return u.forEach(function(i){let n=i.querySelector(".scheduler-msg-text").value.trim(),e=i.querySelector(".scheduler-msg-color").value,c=parseInt(i.querySelector(".scheduler-msg-size").value,10)||48;n&&a.push({text:n,color:e,size:c})}),a}function E(u,a,i){let n=document.getElementById("schedulerMessages");if(!n)return;let e=n.children.length;n.insertAdjacentHTML("beforeend",M(e,u||"",a||"#ffffff",i||48))}function I(u){let a=u.closest("[data-msg-index]");a&&a.remove();let i=document.getElementById("schedulerMessages");i&&i.querySelectorAll("[data-msg-index]").forEach(function(n,e){n.dataset.msgIndex=e})}async function y(){let u=j();if(u.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let a=parseInt(document.getElementById("schedulerInterval").value,10);if(!a||a<1||a>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let i=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(i)||i<-1||i>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let n=document.getElementById("schedulerCreateBtn");n&&(n.disabled=!0);try{let e=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:u,interval_sec:a,repeat_count:i})}),c=await e.json();e.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await A()):showToast(c.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(e){console.error("Scheduler create error:",e),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{n&&(n.disabled=!1)}}function h(u){return"msg"}function q(u){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[u]||"\u25C8"}function _(u){return u.next_run_at?new Date(u.next_run_at*1e3).getHours():new Date().getHours()}function x(u){if(u.next_run_at){let a=new Date(u.next_run_at*1e3);return String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}return"--:--"}function $(u){let a=u.id||"job",i=Array.isArray(u.messages)?u.messages.length:null;return i!=null?ServerI18n.t("schJobDesc",{id:a,n:i}):"#"+a}function P(u){let a=document.querySelector("[data-sch-timeline]");if(!a)return;let i=[],n=new Date().getHours();for(let c=0;c<24;c++){let r=c>=Math.max(0,n-1)&&c<=Math.min(23,n+2);i.push('<div class="admin-sch-timeline-hour'+(r?" is-peak":"")+'">'+String(c).padStart(2,"0")+"</div>")}let e=(u||[]).map(function(c){let r=h(c),f=q(r),t=c.state!=="paused";return'<div class="admin-sch-timeline-row'+(t?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+d(x(c))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+r+'">'+f+'</span><span class="admin-sch-evt-desc">'+d($(c))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(t?" is-on":"")+'">'+ServerI18n.t(t?"uiOn":"uiOff")+"</span></div></div>"}).join("");a.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+i.join("")+"</div></div>"+e}async function A(){let u=document.getElementById("schedulerJobsList"),a=document.getElementById("schedulerJobsCount");if(u)try{let i=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!i.ok){u.innerHTML='<div class="admin-emojis-empty">'+d(ServerI18n.t("loadJobsFailed"))+"</div>",a&&(a.textContent="\u2014");return}let n=await i.json();if(!Array.isArray(n.jobs)){u.innerHTML='<div class="admin-emojis-empty">'+d(ServerI18n.t("loadJobsFailed"))+"</div>",a&&(a.textContent="\u2014");return}a&&(a.textContent=ServerI18n.t("schItemCount",{n:n.jobs.length})),P(n.jobs);let e=document.querySelector("[data-sch-meta]");if(e){let c=new Date().toISOString().slice(0,10);e.textContent=ServerI18n.t("schTodayMeta",{date:c,n:n.jobs.length})}if(n.jobs.length===0){u.innerHTML="";let c=window.AdminEmpty.render("scheduler");c.dataset.emptyKind="scheduler",u.appendChild(c);return}u.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+d(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+d(ServerI18n.t("schColInterval"))+"</span><span>"+d(ServerI18n.t("schColSent"))+"</span><span>"+d(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+n.jobs.map(C).join("")}catch(i){console.error("Scheduler fetch error:",i),u.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+d(ServerI18n.t("loadJobsError"))+"</div>"}}async function k(u,a){try{let i=await csrfFetch("/admin/scheduler/"+encodeURIComponent(a),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:u})}),n=await i.json();i.ok?(showToast(a==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await A()):showToast(n.error||ServerI18n.t("actionFailed"),!1)}catch(i){console.error("Scheduler toggle error:",i),showToast(ServerI18n.t("actionFailed"),!1)}}async function m(u){try{let a=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:u})}),i=await a.json();a.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await A()):showToast(i.error||ServerI18n.t("cancelFailed"),!1)}catch(a){console.error("Scheduler cancel error:",a),showToast(ServerI18n.t("cancelFailed"),!1)}}function b(){let u=document.getElementById("settings-grid");if(!u||document.getElementById(p))return;u.insertAdjacentHTML("beforeend",`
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
              <button type="button" id="schedulerAddMsg" class="admin-ui-action admin-sch-add-msg">${d(ServerI18n.t("addMessageBtn"))}</button>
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
                <button type="button" id="schedulerCreateBtn" class="admin-ui-action is-primary admin-sch-create-btn">${d(ServerI18n.t("createBtn"))}</button>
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
            ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):d(ServerI18n.t("loadingJobs"))}
          </div>
        </div>
        </div>
      </details>
    `),E("","#ffffff",48);let a=document.getElementById("schedulerMessages");a&&a.addEventListener("click",function(c){let r=c.target.closest(".scheduler-remove-msg");r&&I(r)});let i=document.getElementById("schedulerAddMsg");i&&i.addEventListener("click",function(){E("","#ffffff",48)});let n=document.getElementById("schedulerCreateBtn");n&&n.addEventListener("click",y);let e=document.getElementById("schedulerJobsList");e&&e.addEventListener("click",function(c){let r=c.target.closest(".scheduler-job-toggle");if(r){k(r.dataset.jobId,r.dataset.action);return}let f=c.target.closest(".scheduler-job-cancel");f&&m(f.dataset.jobId)}),w||(w=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(p)},intervalMs:o,tick:A}),window.addEventListener("beforeunload",function(){w&&(w(),w=null)}))}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="system"&&u.leaf==="integrations"&&b()})})()});var rn=Se(()=>{(function(){"use strict";let d="admin-security-v2-page";var p=window.AdminUtils.escapeHtml;let o=null,w=!1,M=!1,T=0;function C(){let t=s=>ServerI18n.t(s);return`
        <div id="${d}" class="admin-security-page hud-page-stack lg:col-span-2" data-tpl="C">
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
      </div>`}function L(t){if(!t)return 0;let s=0;t.length>=8&&s++,t.length>=12&&s++;let l=(/[a-z]/.test(t)?1:0)+(/[A-Z]/.test(t)?1:0)+(/\d/.test(t)?1:0)+(/[^\w]/.test(t)?1:0);return l>=2&&s++,l>=3&&s++,Math.min(4,s)}function j(t){let s=document.getElementById("sec2-pw-meter"),l=document.getElementById("sec2-pw-label");if(!s||!l)return;let g=L(t),F=[0,25,50,75,100],B=["","is-bad","is-warn","is-warn","is-good"],N=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];s.style.width=F[g]+"%",s.className=B[g],l.textContent=N[g]}async function E(t){t.preventDefault();let s=document.getElementById("sec2-pw-current").value,l=document.getElementById("sec2-pw-new").value,g=document.getElementById("sec2-pw-confirm").value;if(!s||!l||!g){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(l.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(l!==g){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let F=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:s,new_password:l,confirm_password:g})}),B=await F.json().catch(()=>({}));F.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),j(""),B.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(B.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(F){console.error("Password change error:",F),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function I(){let t=++T,s=document.getElementById("sec2-wsa-status");M=!0,y(!0),s.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let l=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!l.ok)throw new Error(l.status);let g=await l.json();if(t!==T)return!1;o={require_token:!!g.require_token,token:g.token||""},document.getElementById("sec2-wsa-toggle").checked=!!g.require_token,document.getElementById("sec2-wsa-token").value=g.token||"",s.textContent=g.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),s.className="admin-ui-chip admin-sec-status-chip "+(g.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,_();let F=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=F?new Date(parseInt(F,10)).toLocaleString():"\u2014",!0}catch{return t!==T||(o=null,y(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,s.textContent=ServerI18n.t("security2LoadFailed"),s.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{t===T&&(M=!1,y(w||!o),w||_())}}function y(t){["toggle","token","save","rotate","copy","reveal"].forEach(s=>{document.getElementById("sec2-wsa-"+s).disabled=t}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",t)}function h(){return w||M||!o?!1:(w=!0,++T,y(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function q(){if(w=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,y(M||!o),o&&!M){let t=document.getElementById("sec2-wsa-status");t.textContent=ServerI18n.t(o.require_token?"security2StatusEnabled":"security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(o.require_token?"is-active":""),_()}}function _(){if(w||M||!o)return;document.getElementById("sec2-wsa-disabled-warning").hidden=o.require_token;let t=document.getElementById("sec2-wsa-toggle").checked!==o.require_token||document.getElementById("sec2-wsa-token").value.trim()!==o.token;document.getElementById("sec2-wsa-draft-hint").hidden=!t}function x(t){return String(t||"").split(/\n+/).map(s=>s.trim()).filter(Boolean)}function $(t){return String(t||"").split(",").map(s=>s.trim().toUpperCase()).filter(Boolean)}function P(t,s){let l=document.getElementById(t);l&&(l.textContent=s==null||s===""?"\u2014":String(s))}async function A(){try{let t=await fetch("/admin/security/settings",{credentials:"same-origin"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||t.status);let l=s.ip_allowlist||{},g=s.cors||{},F=s.tls||{},B=!!l.enabled,N=Array.isArray(l.entries)?l.entries:[],K=document.getElementById("sec2-ip-dot"),J=document.getElementById("sec2-ip-status-chip"),se=document.getElementById("sec2-ip-toggle"),G=document.getElementById("sec2-ip-entries");K&&(K.classList.toggle("is-lime",B),K.classList.toggle("is-amber",!B)),J&&(J.textContent=B?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),J.className="admin-ui-chip admin-sec-status-chip "+(B?"is-active":"is-warn")),se&&(se.checked=B),G&&(G.value=N.join(`
`)),P("sec2-ip-current",l.current_ip||"\u2014"),P("sec2-ip-status-line",B?ServerI18n.t("security2IpStatusEnabled",{n:N.length}):ServerI18n.t("security2IpStatusDisabled"));let R=Array.isArray(g.origins)?g.origins:["*"],v=Array.isArray(g.methods)?g.methods:[],S=document.getElementById("sec2-cors-origins"),U=document.getElementById("sec2-cors-credentials"),O=document.getElementById("sec2-cors-methods"),W=document.getElementById("sec2-cors-cred-dot");S&&(S.value=R.join(`
`)),U&&(U.checked=!!g.supports_credentials),O&&(O.value=v.join(", ")),W&&(W.classList.toggle("is-lime",!g.supports_credentials),W.classList.toggle("is-amber",!!g.supports_credentials)),P("sec2-cors-origins-line",R.join(", ")),P("sec2-cors-credentials-line",g.supports_credentials?"true":"false"),P("sec2-cors-methods-line",v.join(", "));let Z=F.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:F.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");P("sec2-hsts-status",Z)}catch(t){console.error("Security settings load error:",t);let s=document.getElementById("sec2-ip-status-chip");s&&(s.textContent=ServerI18n.t("security2LoadFailed"),s.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function k(t){let s={};if(t==="ip")s.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:x(document.getElementById("sec2-ip-entries")?.value||"")};else if(t==="cors"){let l=x(document.getElementById("sec2-cors-origins")?.value||"");s.cors={origins:l.length?l:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:$(document.getElementById("sec2-cors-methods")?.value||"")}}try{let l=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),g=await l.json().catch(()=>({}));if(!l.ok){window.showToast&&showToast(g.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await A()}catch(l){console.error("Security settings save error:",l),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function m(){if(w||M||!o)return;let t=document.getElementById("sec2-wsa-toggle").checked,s=document.getElementById("sec2-wsa-token").value.trim();if(t&&!s){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(h())try{let l=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:t,token:s})}),g=await l.json().catch(()=>({}));l.ok?await I()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(g.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{q()}}async function b(){if(!(w||M||!o||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",defaultFocus:"cancel",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&h())try{let s=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),l=await s.json().catch(()=>({}));if(s.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await I()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(l.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{q()}}function u(){let t=document.getElementById("sec2-wsa-token").value;if(!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(t,ServerI18n.t("security2ToastCopied"))}function a(){let t=document.getElementById("sec2-wsa-token");t.type=t.type==="password"?"text":"password";let s=t.type==="text",l=document.getElementById("sec2-wsa-reveal");l.setAttribute("aria-pressed",String(s)),l.textContent=ServerI18n.t(s?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),l.setAttribute("aria-label",l.textContent)}async function i(t){if(t==="reset-ws"&&(w||M||!o))return;let s={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:g=>ServerI18n.t("security2ToastApiTokensRevoked",{n:g.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[t];if(!(!s||!await window.HudConfirm?.open({icon:"\u26A0",title:s.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:s.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:s.severity||"warn",defaultFocus:"cancel",body:s.confirm,confirmLabel:s.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(t==="reset-ws"&&!h()))try{let g=await window.csrfFetch(s.url,{method:"POST"}),F=await g.json().catch(()=>({}));if(!g.ok){window.showToast&&showToast(F.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(t==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await I())return}window.showToast&&showToast(s.ok(F),!0)}catch(g){console.error("Security danger action error:",g),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{t==="reset-ws"&&q()}}function n(){let t=document.getElementById("sec2-session-self-line");if(t){let g=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),F=navigator.platform||navigator.userAgentData?.platform||"",B=g?g[0].split("/")[0]:"Browser";t.textContent=ServerI18n.t("security2SessionSelfLine",{browser:B,platform:F})}let s=document.getElementById("sec2-tls-dot"),l=document.getElementById("sec2-tls-status");if(s&&l){let g=location.protocol==="https:";s.classList.add(g?"is-lime":"is-crimson"),l.textContent=g?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function e(){let t=document.getElementById("sec2-pw-form");t&&t.addEventListener("submit",E);let s=document.getElementById("sec2-pw-new");s&&s.addEventListener("input",l=>j(l.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",m),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",b),document.getElementById("sec2-wsa-copy")?.addEventListener("click",u),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",a),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",_),document.getElementById("sec2-wsa-token")?.addEventListener("input",_),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>k("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>k("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(l=>{l.addEventListener("click",()=>{let g=document.querySelector(`[data-sec-disclosure="${l.dataset.secDisclose}"]`);g&&(g.hidden=!g.hidden,l.setAttribute("aria-expanded",g.hidden?"false":"true"),g.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(l=>{l.dataset.secBound!=="1"&&(l.dataset.secBound="1",l.addEventListener("click",()=>i(l.dataset.secDanger)))}),n(),I(),A()}function c(){let t=document.querySelector(".admin-dash-grid"),s=document.getElementById(d);if(!t||!s)return;let l=(t.dataset.activeLeaf||t.dataset.activeRoute)==="security";s.style.display=l?"":"none",!(!l||s.dataset.bound)&&(s.dataset.bound="1",e())}function r(){let t=document.getElementById("settings-grid");!t||document.getElementById(d)||(t.insertAdjacentHTML("beforeend",C()),c())}function f(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),document.addEventListener("admin-route-applied",c),r())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})()});var ln=Se(()=>{(function(){"use strict";let d="admin-backup-v2-page",o=(ee,te)=>ServerI18n.t(ee,te),w=ee=>window.AdminUtils.escapeHtml(ee),M=["full","settings","assets","records","audit"],T={full:"backupKindFull",settings:"backupKindSettings",assets:"backupKindAssets",records:"backupKindRecords",audit:"backupKindAudit"},C=[["live","historyV2RangeLive"],["1h","historyV2Range1h"],["24h","historyV2Range24h"],["today","sessionsBucketToday"],["yest","sessionsBucketYesterday"],["7d","historyV2Range7d"],["custom","historyV2RangeCustom"]],L=[["24h","historyV2Range24h"],["7d","historyV2Range7d"],["all","backupAuditRangeAll"]];function j(ee,te){return ee.map(([ue,le])=>`<option value="${ue}"${ue===te?" selected":""}>${w(o(le))}</option>`).join("")}function E(ee,te,ue){return`<label class="admin-ui-group-row" for="${ee}">
            <span class="lbl">${w(o(te))}${ue?`<span class="sub" id="${ue}"></span>`:""}</span>
            <span class="val"><input type="checkbox" class="admin-ui-checkbox" id="${ee}" /></span>
          </label>`}function I(){return`
      <div id="${d}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${w(o("backupPageTitle"))}</h2>
          <p class="admin-ui-page-note">${w(o("backupPageNote"))}</p>
        </div>

        <div class="admin-ui-group" data-zone="export">
          <label class="admin-ui-group-row" for="bk2-kind">
            <span class="lbl">${w(o("backupExportWhat"))}</span>
            <span class="val">
              <select id="bk2-kind" class="admin-ui-select">
                ${M.map(ee=>`<option value="${ee}">${w(o(T[ee]))}</option>`).join("")}
              </select>
            </span>
          </label>

          <div data-bk2-kind="full">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${w(o("backupPackContentList"))}
                <span class="sub" id="bk2-pack-summary">${w(o("backupCalculatingSize"))}</span>
              </span>
            </div>
            ${E("bk2-pack-include-credentials","backupIncludeCredentials")}
            ${E("bk2-pack-include-records","backupIncludeRecords","bk2-records-size")}
          </div>

          <div data-bk2-kind="settings" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${w(o("backupSettingsSnapshotDesc"))}</span>
            </div>
          </div>

          <div data-bk2-kind="assets" hidden>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${w(o("backupAssetContentList"))}
                <span class="sub" id="bk2-assets-summary">${w(o("backupCalculatingAssetSize"))}</span>
              </span>
            </div>
          </div>

          <div data-bk2-kind="records" hidden>
            <label class="admin-ui-group-row" for="bk2-rec-range">
              <span class="lbl">${w(o("backupRecordsRange"))}</span>
              <span class="val"><select id="bk2-rec-range" class="admin-ui-select">${j(C,"24h")}</select></span>
            </label>
            <div class="admin-ui-group-row" id="bk2-rec-custom" hidden>
              <span class="lbl">${w(o("historyV2RangeCustom"))}</span>
              <span class="val">
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-from" aria-label="${w(o("historyV2From"))}" />
                <input class="admin-ui-input" type="datetime-local" id="bk2-rec-until" aria-label="${w(o("historyV2Until"))}" />
              </span>
            </div>
            <label class="admin-ui-group-row" for="bk2-rec-format">
              <span class="lbl">${w(o("backupRecordsFormat"))}</span>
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
              <span class="lbl">${w(o("backupRecordsRange"))}
                <span class="sub">${w(o("backupAuditNote"))}</span>
              </span>
              <span class="val"><select id="bk2-audit-range" class="admin-ui-select">${j(L,"24h")}</select></span>
            </label>
          </div>

          <div class="admin-ui-group-row">
            <span class="lbl"><span class="sub" id="bk2-export-status" role="status" aria-live="polite"></span></span>
            <span class="val">
              <button type="button" id="bk2-download" class="admin-ui-action is-primary">${w(o("backupDownloadBtn"))}</button>
            </span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-restore-fold">
          <summary class="admin-ui-page-title">${w(o("backupGroupRestore"))}</summary>
          <div class="admin-ui-group" data-zone="restore">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${w(o("backupRestorePick"))}
                <span class="sub">${w(o("backupRestoreNote"))}</span>
              </span>
              <span class="val">
                <input id="bk2-restore-file" type="file" accept=".json,.tar.gz,.tgz,application/json,application/gzip,application/x-gzip" class="admin-ui-input" aria-label="${w(o("backupRestorePick"))}" />
                <button type="button" id="bk2-restore-dryrun" class="admin-ui-action">${w(o("backupDryRunBtn"))}</button>
                <button type="button" id="bk2-restore-apply" class="admin-ui-danger-btn" disabled title="${w(o("backupApplyDisabledTitle"))}">${w(o("backupApplyBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row"><pre id="bk2-restore-out" class="admin-backup-diff" hidden></pre></div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-backup-fold" id="bk2-danger-fold">
          <summary class="admin-ui-page-title">${w(o("backupGroupDanger"))}</summary>
          <div class="admin-ui-group is-danger" data-zone="danger">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${w(o("backupSecClearHistory"))}
                <span class="sub">${w(o("backupClearHistoryDesc"))}</span>
              </span>
              <span class="val">
                <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${w(o("backupClearBtn"))}</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${w(o("backupSecFactoryReset"))}
                <span class="sub">${w(o("backupFactoryResetDesc"))}</span>
              </span>
              <span class="val">
                <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" aria-label="${w(o("backupEnterResetToConfirm"))}" />
                <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${w(o("backupFactoryResetBtn"))}</button>
              </span>
            </div>
          </div>
        </details>
      </div>`}function y(ee,te){window.showToast&&window.showToast(ee,te)}function h(ee){let te=document.getElementById("bk2-export-status");te&&(te.textContent=ee||"")}function q(ee){let te=ee||0;return te<1024*1024?Math.max(1,Math.round(te/1024))+" KB":(te/(1024*1024)).toFixed(1)+" MB"}function _(ee,te){let ue=URL.createObjectURL(ee),le=document.createElement("a");le.href=ue,le.download=te,document.body.appendChild(le),le.click(),le.remove(),setTimeout(()=>URL.revokeObjectURL(ue),4e3)}function x(ee){window.location.href=ee}function $(){return new Date().toISOString().replace(/[:.]/g,"-")}function P(){return document.getElementById("bk2-kind")?.value||"full"}function A(ee){document.querySelectorAll(`#${d} [data-bk2-kind]`).forEach(te=>{te.hidden=te.dataset.bk2Kind!==ee}),h(""),ee==="records"&&t()}async function k(){let ee=document.getElementById("bk2-pack-summary"),te=document.getElementById("bk2-records-size");if(ee)try{let ue=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!ue.ok){ee.textContent=o("backupPreviewUnavailable");return}m=await ue.json(),b(),te&&(te.textContent=o("backupSizeOnly",{size:q((m.options||{}).records)}))}catch{ee.textContent=o("backupPreviewFailedNetwork")}}let m=null;function b(){let ee=document.getElementById("bk2-pack-summary");if(!ee||!m)return;let te=m,ue=!!document.getElementById("bk2-pack-include-records")?.checked,le=(te.total_bytes||0)+(ue&&(te.options||{}).records||0),Ee=o("backupPackSizeSummary",{count:te.file_count||0,size:q(le)});le>67108864&&(Ee+=" "+o("backupPackOverRestoreLimit")),ee.textContent=Ee}async function u(){let ee=document.getElementById("bk2-assets-summary");if(ee)try{let te=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!te.ok){ee.textContent=o("backupAssetPreviewUnavailable");return}let ue=await te.json();ee.textContent=o("backupPackSizeSummary",{count:ue.file_count||0,size:q(ue.total_bytes)})}catch{ee.textContent=o("backupAssetPreviewFailedNetwork")}}function a(){let ee=new URLSearchParams;document.getElementById("bk2-pack-include-credentials")?.checked&&ee.set("include_credentials","1"),document.getElementById("bk2-pack-include-records")?.checked&&ee.set("records","1");let te=ee.toString();x("/admin/backup/export"+(te?"?"+te:"")),h(o("backupDownloadingFullSnapshot"))}function i(){x("/admin/backup/assets/export"),h(o("backupDownloadingAssetPack"))}async function n(){try{let ee=await fetch("/get_settings",{credentials:"same-origin"});if(!ee.ok)throw new Error(String(ee.status));let te=await ee.json(),ue=["password","token","secret","hash"],le={};Object.keys(te||{}).forEach($e=>{ue.some(D=>$e.toLowerCase().includes(D))||(le[$e]=te[$e])});let Ee=JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:le},null,2);_(new Blob([Ee],{type:"application/json"}),"danmu-settings-"+$()+".json"),h(o("backupSettingsSnapshotDownloaded"))}catch{h(o("backupSnapshotFailed")),y(o("backupSnapshotFailed"),!1)}}function e(){let ee=document.getElementById("bk2-rec-range")?.value||"24h",te=new URLSearchParams({format:document.getElementById("bk2-rec-format")?.value||"csv",rawText:"1",polls:document.getElementById("bk2-rec-polls")?.checked?"1":"0",masked:document.getElementById("bk2-rec-blocked")?.checked?"1":"0",metadata:document.getElementById("bk2-rec-pii")?.checked?"1":"0"});if(ee==="live")return te.set("range","live"),te;let ue=new Date,le;if(ee==="custom"){if(le=new Date(document.getElementById("bk2-rec-from")?.value||""),ue=new Date(document.getElementById("bk2-rec-until")?.value||""),!(le<ue))throw new Error(o("historyV2InvalidRange"))}else if(ee==="today"||ee==="yest")le=new Date(ue.getFullYear(),ue.getMonth(),ue.getDate()),ee==="yest"&&(ue=new Date(le),le.setDate(le.getDate()-1));else{let Ee={"1h":1,"24h":24,"7d":168}[ee]||24;le=new Date(ue.getTime()-Ee*36e5)}return te.set("since",le.toISOString()),te.set("until",ue.toISOString()),te}async function c(ee){let te=await fetch("/admin/history/selection?"+ee,{credentials:"same-origin",cache:"no-store"});if(!te.ok){let ue=await te.json().catch(()=>({})),le=ue&&ue.error;throw new Error(le&&String(le).startsWith("historyV2")?o(le):"HTTP "+te.status)}return te}let r=0,f=null;function t(){let ee=++r;clearTimeout(f);let te=document.getElementById("bk2-rec-custom");te&&(te.hidden=document.getElementById("bk2-rec-range")?.value!=="custom"),h(""),f=setTimeout(async()=>{try{let ue=e();ue.set("preview","1");let le=await(await c(ue)).json();if(ee!==r)return;h(le.count?o("historyV2Coverage",{count:le.count,first:new Date(le.first).toLocaleString(ServerI18n.dateLocale?.()),last:new Date(le.last).toLocaleString(ServerI18n.dateLocale?.())}):o("historyV2NoMatchingRecords"))}catch(ue){ee===r&&h(ue.message)}},250)}async function s(){r++,clearTimeout(f);try{let ee=e(),te=await c(ee),ue=await te.blob(),le=Number(te.headers.get("X-Record-Count"))||0;_(ue,"danmu-history-"+$()+"."+ee.get("format")),h(o("historyV2ToastExported",{n:le}))}catch(ee){h(o("historyV2ToastExportFailed",{msg:ee.message})),y(o("historyV2ToastExportFailed",{msg:ee.message}),!1)}}async function l(){try{let ee=await fetch("/admin/audit?limit=500",{credentials:"same-origin"});if(!ee.ok)throw new Error("HTTP "+ee.status);let te=await ee.json(),ue=document.getElementById("bk2-audit-range")?.value||"24h",le={"24h":24,"7d":168}[ue],Ee=le?Date.now()/1e3-le*3600:-1/0,$e=(te.events||[]).filter(D=>Number(D.ts)>=Ee);if(!$e.length){h(o("auditNothingToExport"));return}window.AdminUtils.downloadAuditJson($e),h(o("auditToastExported",{n:$e.length}))}catch(ee){h(o("historyV2ToastExportFailed",{msg:ee.message}))}}function g(){let ee=P();ee==="full"?a():ee==="assets"?i():ee==="settings"?n():ee==="records"?s():ee==="audit"&&l()}function F(ee){return typeof ee.arrayBuffer=="function"?ee.arrayBuffer().then(te=>new Uint8Array(te)):new Promise((te,ue)=>{let le=new FileReader;le.onload=()=>te(new Uint8Array(le.result)),le.onerror=()=>ue(le.error),le.readAsArrayBuffer(ee)})}function B(ee){if(typeof TextDecoder=="function")return new TextDecoder().decode(ee);let te="";for(let ue=0;ue<ee.length;ue++)te+=String.fromCharCode(ee[ue]);try{return decodeURIComponent(escape(te))}catch{return te}}function N(ee){let te=[],ue=null,le=0,Ee=($e,D)=>{let z="";for(let V=$e;V<D&&ee[V];V++)z+=String.fromCharCode(ee[V]);return z};for(;le+512<=ee.length&&!ee.subarray(le,le+512).every(V=>V===0);){let $e=Ee(le+345,le+500),D=($e?$e+"/":"")+Ee(le,le+100),z=parseInt(Ee(le+124,le+136).trim()||"0",8)||0;if(te.push(D),D==="manifest.json")try{ue=JSON.parse(B(ee.subarray(le+512,le+512+z)))}catch{ue=null}le+=512+Math.ceil(z/512)*512}return{names:te,manifest:ue}}let K=["emojis/","stickers/","sounds/"];function J(ee){let{names:te,manifest:ue}=N(ee),le=ue&&ue.tool;if(le==="danmu-fire asset backup")return"assets";if(le==="danmu-fire backup")return"full";let Ee=te.filter($e=>$e!=="manifest.json");return Ee.length&&Ee.every($e=>K.some(D=>$e.startsWith(D)))?"assets":"full"}async function se(ee){let te=await F(ee.slice(0,2));if(te[0]===31&&te[1]===139){if(typeof DecompressionStream!="function"||typeof ee.stream!="function")return"full";try{let le=ee.stream().pipeThrough(new DecompressionStream("gzip")),Ee=new Uint8Array(await new Response(le).arrayBuffer());return J(Ee)}catch{return"full"}}if(!B(await F(ee.slice(0,64))).trimStart().startsWith("{"))return null;try{let le=JSON.parse(B(await F(ee)));if(!le||typeof le!="object"||Array.isArray(le))return null;if(le.settings&&typeof le.settings=="object"&&!Array.isArray(le.settings))return"settings";let Ee=Object.keys(le);return Ee.length&&Ee.every($e=>/^[A-Z]/.test($e))?"settings":null}catch{return null}}let G={file:null,kind:null,settings:null};function R(ee){let te=document.getElementById("bk2-restore-out");te&&(te.hidden=!1,te.textContent=Array.isArray(ee)?ee.join(`
`):String(ee))}function v(ee){let te=document.getElementById("bk2-restore-apply");te&&(te.disabled=!ee,te.title=o(ee?"backupApplyEnabledTitle":"backupApplyDisabledTitle"))}function S(){G.file=null,G.kind=null,G.settings=null,v(!1)}let U={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch",too_large:"backupSkipTooLarge",bad_content:"backupSkipBadContent"},O={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function W(ee){return!ee||!ee.length?[]:["",o("backupMergedHeader")].concat(ee.map(te=>{let ue=te&&O[te.code];return"  "+te.path+"\uFF1A"+(ue?o(ue):te.reason)}))}function Z(ee){return!ee||!ee.length?[]:["",o("backupOutSkipped",{n:ee.length})].concat(ee.map(te=>{let ue=te&&U[te.code];return"  "+te.path+"\uFF1A"+(ue?o(ue):te.reason)}))}function ne(ee){let te=ee&&ee.errors||[];return te.length?te.map(ue=>"  "+ue):[JSON.stringify(ee||{},null,2)]}async function re(){let ee=document.getElementById("bk2-restore-file"),te=ee&&ee.files&&ee.files[0];if(S(),!te){y(o("backupRestorePickFirst"),!1);return}let ue=await se(te);if(!ue){R(o("backupRestoreUnknown"));return}if(ue!=="settings"&&te.size>67108864){R(o("backupFileTooLarge"));return}let le=o("backupRestoreDetected",{kind:o(T[ue])});return ue==="settings"?me(te,le):Le(te,ue,le)}async function me(ee,te){try{let ue=JSON.parse(B(await F(ee))),le=ue.settings||ue;if(!le||typeof le!="object"||Array.isArray(le))throw new Error(o("backupSettingsMustBeObject"));let Ee=await fetch("/get_settings",{credentials:"same-origin"}),$e=Ee.ok?await Ee.json():{},D=[];Object.keys(le).forEach(z=>{let V=JSON.stringify($e[z]),ae=JSON.stringify(le[z]);V!==ae&&(V===void 0?D.push("+ "+z+": "+ae):D.push("~ "+z+": "+V+" \u2192 "+ae))}),R([te,o("backupSettingsRestoreNote"),""].concat(D.length?D:[o("backupNoDiff")])),G.kind="settings",G.settings=le,v(!0)}catch(ue){R([te,o("backupParseFailedDetail",{msg:ue&&ue.message?ue.message:String(ue)})])}}function ge(ee){return ee==="assets"?"/admin/backup/assets/import":"/admin/backup/import"}async function Le(ee,te,ue){let le=new FormData;le.append("file",ee);try{let Ee=await window.csrfFetch(ge(te)+"?dry_run=true",{method:"POST",body:le}),$e=await Ee.json().catch(()=>({}));if(!Ee.ok||!$e.ok){R([ue,o("backupDryRunFailed")].concat(ne($e)));return}let D=$e.manifest||{},z=[ue];te==="full"&&z.push(o("backupFullPackRestoreNote")),D.generated_at&&z.push(o("backupOutMadeAt",{when:new Date(D.generated_at*1e3).toLocaleString(ServerI18n.dateLocale?.())})),$e.credentials==="omitted"&&z.push(o("backupCredentialsKept")),$e.session_rules>0&&z.push(o("backupSessionRulesNote",{n:$e.session_rules})),z.push("",o("backupOutWillWrite",{n:($e.members||[]).length})),($e.members||[]).forEach(V=>z.push("  "+V.path+" ("+(V.size||0)+" B)")),z.push(...Z($e.skipped),...W($e.merged)),R(z),G.file=ee,G.kind=te,v(!0)}catch(Ee){R([ue,o("backupDryRunErrorDetail",{msg:Ee.message||""})])}}async function xe(){if(!G.kind){y(o("backupDryRunFirst"),!1);return}let ee=G.kind,te={settings:["backupApplySettingsConfirmTitle","cfmSubRestoreSettings","backupApplySettingsConfirmBody","backupApplyBtn"],full:["backupApplyFullPackConfirmTitle","cfmSubRestorePack","backupApplyFullPackConfirmBody","backupApplyPackConfirmLabel"],assets:["backupApplyAssetPackConfirmTitle","cfmSubRestoreAssets","backupApplyAssetPackConfirmBody","backupApplyAssetPackConfirmTitle"]}[ee];if(await window.HudConfirm?.open({icon:"\u26A0",title:o(te[0]),subtitle:o(te[1]),severity:"danger",body:o(te[2]),confirmLabel:o(te[3])}))return ee==="settings"?Me():X(ee)}async function Me(){try{let ee=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:G.settings})}),te=await ee.json().catch(()=>({}));if(!ee.ok){R([o("backupSettingsApplyFailed"),JSON.stringify(te.details||te,null,2)]),y(o("backupSettingsApplyFailed"),!1);return}R([o("backupApplyCompleteHeader"),o("backupOutSettingsApplied",{n:(te.applied||[]).length})]),S(),y(o("backupSettingsApplied"),!0)}catch(ee){R(o("backupApplyErrorDetail",{msg:ee&&ee.message?ee.message:String(ee)})),y(o("backupNetworkError"),!1)}}async function X(ee){let te=new FormData;te.append("file",G.file);try{let le=await(await window.csrfFetch(ge(ee),{method:"POST",body:te})).json().catch(()=>({})),Ee=[];if(le.ok?(Ee.push(o("backupApplyCompleteHeader"),o("backupOutApplied",{n:le.applied||0})),le.restart_required&&Ee.push(o("backupRestartRequired")),le.session_rules>0&&Ee.push(o("backupSessionRulesNote",{n:le.session_rules})),Ee.push(...Z(le.skipped),...W(le.merged))):(Ee.push(o("backupApplyFailedHeader")),le.restart_required&&Ee.push(o("backupRestartRequired")),Ee.push(...ne(le))),R(Ee),le.ok){let $e=ee==="assets"?"backupAssetPackApplied":le.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";y(o($e,{n:le.applied}),!0),S(),k(),u()}else y(o("backupApplyFailedHeader"),!1)}catch(ue){y(o("backupApplyErrorToast",{msg:ue.message||""}),!1)}}async function ie(){if(await window.HudConfirm?.open({icon:"\u2298",title:o("backupClearHistoryConfirmTitle"),subtitle:o("cfmSubClearHistory"),severity:"danger",body:o("backupClearHistoryConfirmBody"),confirmLabel:o("backupClearHistoryConfirmLabel")}))try{let te=await window.csrfFetch("/admin/history/clear",{method:"POST"});y(o(te.ok?"backupHistoryCleared":"backupClearFailed"),te.ok),te.ok&&k()}catch{y(o("backupNetworkError"),!1)}}function ce(){let ee=document.getElementById("bk2-factory-confirm"),te=document.getElementById("bk2-factory-reset");!ee||!te||(ee.addEventListener("input",()=>{let ue=ee.value.trim()==="reset";te.classList.toggle("is-ready",ue),te.disabled=!ue}),te.addEventListener("click",de))}async function de(){let ee=document.getElementById("bk2-factory-confirm"),te=document.getElementById("bk2-factory-reset");if((ee?.value||"").trim()!=="reset"){y(o("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:o("backupSecFactoryReset"),subtitle:o("cfmSubFactoryReset"),severity:"danger",body:o("backupFactoryResetConfirmBody"),confirmLabel:o("backupFactoryResetConfirmLabel")}))try{te&&(te.disabled=!0);let le=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),Ee=await le.json().catch(()=>({}));if(!le.ok||!Ee.ok){y(o("backupFactoryResetFailed"),!1),te&&(te.disabled=!1);return}ee&&(ee.value=""),te&&(te.classList.remove("is-ready"),te.disabled=!0),y(o("backupFactoryResetDone"),!0),k()}catch{te&&(te.disabled=!1),y(o("backupFactoryResetNetworkError"),!1)}}function ve(){let ee=document.getElementById(d);document.getElementById("bk2-kind")?.addEventListener("change",te=>A(te.target.value)),document.getElementById("bk2-download")?.addEventListener("click",g),ee?.querySelector('[data-bk2-kind="records"]')?.addEventListener("change",t),document.getElementById("bk2-pack-include-records")?.addEventListener("change",b),document.getElementById("bk2-restore-file")?.addEventListener("change",()=>{S();let te=document.getElementById("bk2-restore-out");te&&(te.hidden=!0)}),document.getElementById("bk2-restore-dryrun")?.addEventListener("click",re),document.getElementById("bk2-restore-apply")?.addEventListener("click",xe),document.getElementById("bk2-clear-history")?.addEventListener("click",ie),ce(),k(),u()}function pe(){let ee=/[?&]export=([a-z]+)/.exec(location.hash||""),te=document.getElementById("bk2-kind");!ee||!te||!M.includes(ee[1])||(te.value=ee[1],A(ee[1]))}function we(){let ee=document.querySelector(".admin-dash-grid"),te=document.getElementById(d);if(!ee||!te)return;let ue=(ee.dataset.activeLeaf||ee.dataset.activeRoute)==="backup";te.style.display=ue?"":"none",ue&&(te.dataset.bound||(te.dataset.bound="1",ve()),pe())}function Ce(){let ee=document.getElementById("settings-grid");!ee||document.getElementById(d)||(ee.insertAdjacentHTML("beforeend",I()),we())}function Be(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",Ce),document.addEventListener("admin-route-applied",we),Ce())}window.AdminBackup={readTar:N,kindFromTar:J,detectKind:se},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Be):Be()})()});var dn=Se(()=>{(function(){let d=o=>ServerI18n.t(o);function p(o,w,{act:M,order:T="votes",spotlight:C,liked:L=new Set,find:j="",unanswered:E=!1}){let I=C!==void 0,y=JSON.stringify([w,T,C,[...L],j,E,document.documentElement.lang]);if(o._snapshot===y)return;let h=o.contains(document.activeElement)&&document.activeElement.dataset.control;o._snapshot=y,o.replaceChildren();let q=w.filter(x=>I&&x.id===C||(!E||x.state!=="answered")&&(!j||x.text.toLowerCase().includes(j)));q.length||(o.textContent=w.length?ServerI18n.t("liveFeedNoMatches"):d("stageEmpty")),q.sort((x,$)=>I&&($.id===C)-(x.id===C)||$.pinned-x.pinned||(x.state==="answered")-($.state==="answered")||(T==="votes"?$.votes-x.votes:0)||$.created-x.created);for(let x of q){let m=function(b,u,a=!1){let i=document.createElement("button");i.type="button",i.dataset.control=x.id+u,i.textContent=b,i.disabled=a,i.onclick=()=>M(x.id,u,w),k.appendChild(i)};var _=m;let $=document.createElement("article"),P=document.createElement("strong");P.textContent=x.text;let A=document.createElement("small");I&&x.id===C&&($.className="is-projected"),A.textContent=[I&&x.id===C&&d("stageOnAir"),x.pinned&&d("stagePinned"),x.source==="slido"&&"Slido",x.state!=="open"&&d("stage"+x.state),x.copies>1&&"\xD7 "+x.copies].filter(Boolean).join(" \xB7 "),$.append(P,A);let k=document.createElement("div");k.className="stage-line",I?(k.append(d("stageLikes")+" "+x.votes),m(d(x.pinned?"stageUnpin":"stagePin"),"pin"),m(d(C===x.id?"stageHide":"stageProject"),"project"),x.state!=="answered"&&m(d("stageanswered"),"answered"),x.state!=="later"&&m(d("stagelater"),"later"),x.state!=="open"&&m(d("stageReopen"),"open"),w.length>1&&m(d("stageMerge"),"merge")):m(d(L.has(x.id)?"stageLiked":"stageLike")+" \xB7 "+x.votes,"vote",L.has(x.id)||x.state==="answered"),$.append(k),o.append($)}h&&Array.from(o.querySelectorAll("button")).find(x=>x.dataset.control===h)?.focus({preventScroll:!0})}window.StageBoard={render:p}})()});var cn=Se(()=>{(function(){let d=T=>ServerI18n.t(T),p=(T,C,L=!1)=>`<button type="button" data-stage="${T}" class="admin-ui-action${L?" is-danger":""}">${d("stage"+C)}</button>`,o=(T,C)=>`<details><summary><span>${d("stage"+T)}</span><small data-summary="${T}"></small></summary>${C}</details>`;function w(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${p("discard","Discard")}${p("stop","Stop",!0)}
      </div>
      ${o("Rehearsal",`<p data-practice-note>${d("stagePracticeNote")}</p>
        <div class="stage-line">${p("rehearse","Begin")}${p("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${d("stageSample")}" maxlength="120" value="${d("stageSample")}">
          <div class="stage-line">
            <label>${d("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${d("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${d("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${d("stageEffect")}</label>
            ${p("sample","SendTest")}
          </div>
        </div>`)}
      ${o("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${d("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${d("stageMode")}"><option value="scroll">${d("stageFollow")}</option>
            <option value="local">${d("stageLocal")}</option><option value="top_fixed">${d("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${p("notice","SendNow")}
        </div>`)}
      ${o("Board",`<label><input type="checkbox" data-stage="questions"> ${d("stageCollect")}</label>
        <p>${d("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${d("stageFind")}" placeholder="${d("stageFind")}">
            <select data-sort aria-label="${d("stageSort")}"><option value="votes">${d("stageLikes")}</option><option value="recent">${d("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${d("stageUnanswered")}</label>
          </div>
          <p class="stage-board-full" data-board-full role="status" hidden></p>
          <div class="stage-list"></div>
        </div>`)}
      ${o("Density",`<label><input type="checkbox" data-auto> ${d("stageAdaptive")}</label>
        <p>${d("stageDensityNote")}</p>
        <div class="stage-line"><label>${d("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${p("density","Apply")}</div>`)}
    </div>`}function M(T,C){let L=k=>T.querySelector(k),j=L("[data-notice]"),E=L('[data-stage="notice"]'),I=T.closest(".admin-broadcast-page").querySelector("[data-pressure]"),y,h=!1;function q(){L("[data-length]").textContent=j.value.length+" / 500",E.disabled=h||!y||y.stopped||y.stage.rehearsing||!j.value.trim()}j.addEventListener("input",q),q();async function _(k,m="control"){try{let b=await window.csrfFetch("/admin/broadcast/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});if(b.status===409)return window.showToast?.(d("stageChanged"),!1),C();if(!b.ok)throw new Error;m==="send"?(j.value.trim()===k.text&&(j.value=""),window.showToast?.(d("stageSent"),!0)):k.action==="density"&&window.showToast?.(d("stageDone"),!0)}catch{window.showToast?.(d("stageFailed"),!1)}await C()}async function x(k,m,b){let u=y?.control_version??null,a;if(m==="merge"){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",d("stageMergeInto")),b.filter(n=>n.id!==k).forEach(n=>i.add(new Option(n.text,n.id))),!await window.HudConfirm.open({title:d("stageMergeInto"),body:i,confirmLabel:d("stageMerge"),defaultFocus:"cancel"}))return;a=i.value}return _({action:"question",id:k,operation:m,target:a,expected_version:u})}T.addEventListener("click",async k=>{let m=k.target.closest("[data-stage]");if(!m||!y)return;let b=m.dataset.stage,u=y?.control_version??null;if((b==="stop"||b==="discard")&&!await window.HudConfirm.open({titleText:m.textContent,severity:"danger",bodyText:d(b==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:m.textContent}))return;let a={action:b,expected_version:u};if(b==="notice"){let i=j.value.trim();if(!i||h)return;let n=L("[data-kind]").value;h=!0,q();try{await _({text:i,expected_version:u,layout:n==="local"?"scroll":n,localOnly:n==="local"},"send")}finally{h=!1,q()}return}b==="sample"&&Object.assign(a,{count:Number(L("[data-count]").value),size:Number(L("[data-size]").value),text:L("[data-sample-text]").value||d("stageSample"),color:L("[data-color]").value,effect:L("[data-effect]").checked}),b==="questions"&&(a.enabled=m.checked),b==="density"&&Object.assign(a,{enabled:L("[data-auto]").checked,seconds:Number(L("[data-age]").value)}),m.disabled=!0;try{await _(a)}finally{m.disabled=!1,y&&A(y)}});function $(){if(!y)return;let k=y.stage;window.StageBoard.render(L(".stage-list"),k.questions,{act:x,order:L("[data-sort]").value,spotlight:k.spotlight,find:L("[data-find]").value.trim().toLowerCase(),unanswered:L("[data-unanswered]").checked})}L("[data-sort]").onchange=$,L("[data-find]").oninput=$,L("[data-unanswered]").onchange=$;let P;function A(k){if(!k?.stage)return;y=k;let m=k.stage,b=m.pending,u=k.queue_size+b.count;I.textContent=[k.stopped?d("stageStopped"):m.rehearsing?d("stageRehearsal"):"",m.confirmed!=null?d("stageConfirmed")+" "+m.confirmed+" / "+k.overlay_count:"",d("stageWaiting")+" "+u,b.count>(b.expiring||0)?d("stageEstimate")+" "+b.seconds+" s":"",b.expiring?d("stageExpiring")+" "+b.expiring:"",d("stageActive")+" "+b.active+" / "+(b.cap||"\u221E")].filter(Boolean).join(ServerI18n.t("uiListSep"));let a=I.closest(".admin-broadcast-page")?.querySelector("[data-bc-lost]");a&&(a.hidden=!b.lost,b.lost&&(a.querySelector("[data-bc-lost-text]").textContent=ServerI18n.t("stageLost",{n:b.lost}))),L('[data-stage="discard"]').disabled=!u,L('[data-stage="stop"]').disabled=!!k.stopped,L('[data-stage="rehearse"]').hidden=m.rehearsing,L('[data-stage="rehearse"]').disabled=!!k.stopped||!k.overlay_count||k.session?.status==="live",L('[data-stage="finish"]').hidden=!m.rehearsing,L("[data-samples]").hidden=!m.rehearsing,q();let i=k.stopped?d("stageStopped"):k.session?.status==="live"?d("stageLiveNote"):k.overlay_count?"":ServerI18n.t("uiDisplayNoClients");L("[data-practice-note]").textContent=!m.rehearsing&&i||d("stagePracticeNote");let n=k.stopped?d("stageStopped"):m.rehearsing?d("stageRehearsal"):k.mode==="standby"?d("stageStandbyNotice"):"";L("[data-notice-note]").hidden=!n,L("[data-notice-note]").textContent=n,L('[data-summary="Board"]').textContent=m.questions_enabled?(m.spotlight?d("stageOnAir")+ServerI18n.t("uiListSep"):"")+m.questions.length:ServerI18n.t("notifStateDisabled"),L('[data-summary="Density"]').textContent=m.adaptive?m.max_age+" s":ServerI18n.t("notifStateDisabled"),L('[data-stage="questions"]').checked=m.questions_enabled,L("[data-questions]").hidden=!m.questions_enabled;let e=L("[data-board-full]");if(e){let c=Number(m.questions_dropped)||0,r=(m.questions||[]).length>=(m.questions_max||200);e.hidden=!(m.questions_enabled&&c>0&&r),e.hidden||(e.textContent=ServerI18n.t("stageBoardFull",{max:m.questions_max||200,n:c}))}P!==String(m.adaptive)+m.max_age&&(L("[data-auto]").checked=m.adaptive,L("[data-age]").value=m.max_age,P=String(m.adaptive)+m.max_age),$()}return A}window.AdminStage={template:w,bind:M}})()});var un=Se(()=>{(function(){"use strict";let d="admin-broadcast-v2-page",p="/admin/broadcast/status",o="/admin/broadcast/toggle",w={mode:null},M=0,T=null,C,L,j;async function E(){let t=++M;try{let s=await fetch(p,{credentials:"same-origin"});if(!s.ok)return!1;let l=await s.json();return t!==M||!["live","standby"].includes(l.mode)?!1:(T=l.session||null,w=l,C?.(l),Number.isInteger(l.overlay_count)&&l.overlay_count>=0?j=l.overlay_count:I(t),y(),n(),!0)}catch{return!1}}async function I(t){let s=null;try{let l=await fetch("/overlay_status",{credentials:"same-origin"});if(l.ok){let g=(await l.json()).overlay_count;Number.isInteger(g)&&g>=0&&(s=g)}}catch{}t===M&&(j=s,y(),n())}function y(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:T,live:w.mode==null?null:w.mode==="live",count:j,lost:w.stage?.pending?.lost??null}}))}async function h(t,s){try{let l=await window.csrfFetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:t,...s})});if(!l.ok){if(l.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let g=await l.json().catch(()=>({}));throw new Error(g&&g.error?g.error:`HTTP ${l.status}`)}return w={...w,...await l.json(),stopped:!1},C?.(w),M+=1,y(),!0}catch(l){return console.warn("[admin-broadcast] toggle failed:",l),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:l&&l.message||""}),!1),!1}}function q(t,s){let l=t==null?"uiDisplayUnknown":t?s>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",g=s==null?ServerI18n.t("uiDisplayCountUnknown"):s===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:s});return window.AdminUtils.joinList([ServerI18n.t(l),g])}function _(t){return t?"broadcastBigPause":"broadcastBigResume"}async function x(t){let s=t?"standby":"live";if(!await E()||w.mode!==s||w.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let l={expected:s,expected_version:w.control_version},g=!!w.stopped,F=w.queue_size+(w.stage?.pending?.count||0);if(t&&(F||w.stopped)){let N=document.createElement("select");if(N.className="admin-ui-select",N.setAttribute("aria-label",ServerI18n.t("stageWaiting")),N.add(new Option(window.AdminUtils.joinList([ServerI18n.t("stageKeep"),F]),"play")),N.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:F?N:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;l.discard=N.value==="discard",l.resume=g}let B=await h(t?"live":"standby",l);return B||await E(),B&&window.showToast&&window.showToast(ServerI18n.t(t?"broadcastToastResumed":"broadcastToastPaused"),!0),n(),B}async function $(){return await E()?x(w.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function P(){if(!w.control_version&&!await E()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let t=w.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let l=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:t})});if(l.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await E();return}l.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:l.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:x,toggleDisplay:$,clearScreen:P,statusText:q,toggleKey:_};function A(){let t=s=>ServerI18n.t(s);return`
      <div id="${d}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="unknown">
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
      </div>`}let k=0,m=!1,b=0,u=3e4;function a(){L&&window.EventSource&&L.readyState===window.EventSource.OPEN&&Date.now()-b<u||i()}async function i(){if(!m){m=!0,b=Date.now();try{!await E()&&w.mode==null&&(j=null,n())}finally{m=!1}}}function n(){let t=document.getElementById(d);if(!t)return;let s=w.mode==null?null:w.mode==="live",l=s&&j>0?"live":s===!1?"standby":"unavailable",g=(G,R)=>{G&&G.textContent!==R&&(G.textContent=R)};t.dataset.bcState=l;let F=t.querySelector("[data-bc-statedot]");F&&(F.dataset.state=l);let B=t.querySelector("[data-bc-statelabel]");B&&(g(B,q(s,j)),B.dataset.state=l);let N=t.querySelector("[data-bc-big]");N&&(N.disabled=s==null||!!w.stage?.rehearsing,N.dataset.i18n=N.disabled?j===void 0?"loading":"uiDisplayRetrying":_(s),w.stage?.rehearsing&&(N.dataset.i18n="stageRehearsal"),w.stopped&&(N.dataset.i18n="stageResume"),g(N,ServerI18n.t(N.dataset.i18n)));let K=T||{},J=!!(K.id||K.name),se=t.querySelector("[data-bc-session-ctx]");se&&(se.hidden=!J),J&&g(t.querySelector("[data-bc-session-id]"),String(K.name||K.id))}function e(){let t=document.getElementById(d);t&&(C=window.AdminStage?.bind(t.querySelector("#stage-tools"),E),t.querySelector("[data-bc-big]")?.addEventListener("click",()=>x(w.mode!=="live")),t.querySelector("[data-bc-clear]")?.addEventListener("click",P))}function c(){let t=document.getElementById(d),s=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,l=s==="overlay"||s==="broadcast";if(!document.hidden&&t&&(l||s==="live")?!L&&window.EventSource&&(L=new EventSource("/admin/broadcast/events"),L.onmessage=i):L&&(L.close(),L=null),t&&(t.style.display=l?"":"none"),!l&&s!=="live"||!t||document.hidden){clearInterval(k),k=0;return}n(),!k&&(i(),k=setInterval(a,5e3))}function r(){let t=document.getElementById("settings-grid");!t||document.getElementById(d)||(t.insertAdjacentHTML("afterbegin",A()),e(),c())}function f(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",r),document.addEventListener("admin-route-applied",c),document.addEventListener("visibilitychange",c),r())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})()});var mn=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;function p(D,z){return window.ServerI18n?window.ServerI18n.t(D,z):D}let o=["keyword","regex","rate_limit","fingerprint"],w={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},M=["block","replace","allow","review"],T={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},C={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},L={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},j=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function E(D){switch(D.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:D.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:D.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:D.action||"block"}}}function I(D,z){return D==="keyword"?z==="block"?"word":"keyword":D==="regex"?z==="replace"?"replace":"regex":D}function y(D){return D==="permanent"||D==="session"?{lifetime:D}:D==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(D,10)}}function h(D){let z=new Date(D*1e3),V=Te=>String(Te).padStart(2,"0"),ae=`${V(z.getHours())}:${V(z.getMinutes())}`,fe=new Date;return z.toDateString()===fe.toDateString()?ae:`${z.getMonth()+1}/${z.getDate()} ${ae}`}function q(D){return D.lifetime==="session"?p("blkLifeSession"):D.lifetime==="timed"&&D.expires_at?p("blkLifeUntil",{time:h(D.expires_at)}):p("msgDrawerPermanent")}function _(D){return D.type==="rate_limit"?p("blkRateSummary",{n:D.max_count||5,s:D.window_sec||60}):D.type==="replace"?`${D.pattern}  \u2192  ${D.replacement||""}`:D.pattern}let x=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function $(D,z){return z.find(V=>V.type==="regex"&&V.pattern===D.pattern&&V.action===D.action)}let P=[],A="all",k=null,m=!1,b=new Set,u=0,a=0,i=!0;function n(D,z,V){return D.map(ae=>`<option value="${d(ae)}"${ae===V?" selected":""}>${d(z(ae))}</option>`).join("")}function e(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${d(p("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${d(p("modAddWordPlaceholder"))}" aria-label="${d(p("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${d(p("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${d(p("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${d(p("blkMatchLabel"))}">
              ${n(o,D=>p(w[D]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${d(p("blkActionLabel"))}">
              ${n(M,D=>p(T[D]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${d(p("blkLifetimeLabel"))}">
              ${j.map(D=>`<option value="${D.value}">${d(p(D.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${d(p("fltColReplacement"))}" aria-label="${d(p("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${d(p("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${d(p("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
          <p id="blockRulePreview" class="admin-block-preview" aria-live="polite"></p>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${x.map(D=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${D.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${d(p(D.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(o).map(D=>`
              <button type="button" class="seg-item${D==="all"?" is-active":""}" data-scope="${D}">
                ${d(p(D==="all"?"fltChipAll":w[D]))}
                <span class="admin-block-scope-count" data-scope-count="${D}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${d(p("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${d(p("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${d(window.AdminUtils.joinList([p("uiColPriority"),p("fltPriorityTail")]))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${d(p("sampleText"))}" aria-label="${d(p("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${d(p("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${d(p("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function c(D){let z=E(D),V=d(D.id);return`
      <div class="hud-rule-row admin-block-row${D.enabled?"":" is-off"}" data-rule-id="${V}" data-rule-type="${d(D.type)}"
        style="${D.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${d(_(D))}</span>
        <span class="admin-block-row__meta">
          <span>${d(p(w[z.match]))}</span>
          <span class="admin-block-row__action" data-action="${d(z.action)}">${d(p(T[z.action]||"fltActBlock"))}</span>
          <span>${d(q(D))}</span>
          ${D.timeouts?`<span class="admin-block-row__warn" title="${d(p("blkTimedOutHint"))}">${d(p("blkTimedOut",{n:D.timeouts}))}</span>`:""}
        </span>
        <label class="admin-block-row__toggle" title="${d(D.enabled?p("enabled"):p("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${V}" ${D.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${D.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${V}">${d(p("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${V}" title="${d(p("deleteRule"))}" aria-label="${d(p("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function r(){let D=document.getElementById("blockRuleList");if(!D)return;let z={all:P.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};P.forEach(Te=>{z[E(Te).match]+=1}),Object.keys(z).forEach(Te=>{let Ne=document.querySelector(`[data-scope-count="${Te}"]`);Ne&&(Ne.textContent=String(z[Te]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",P.length||"");let V=P.filter(Te=>Te.lifetime==="session").length,ae=document.getElementById("blockRuleClearSession");ae&&(ae.hidden=V===0);let fe=A==="all"?P:P.filter(Te=>E(Te).match===A);D.innerHTML=fe.map(c).join(""),f(fe.length===0),t()}function f(D){let z=document.querySelector("[data-block-list-group]"),V=document.querySelector("[data-block-empty]");if(!(!z||!V)&&(z.hidden=D,V.hidden=!D,V.innerHTML="",!!D))if(window.AdminEmpty){let ae=window.AdminEmpty.renderCustom({icon:"\u2298",title:p("blkEmpty"),accent:"var(--color-ink-error)"});ae.dataset.emptyKind="filters",V.appendChild(ae)}else V.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${d(p("blkEmpty"))}</div>`}function t(){x.forEach(D=>{let z=document.querySelector(`[data-flt-quick-id="${D.id}"]`);if(!z)return;let V=$(D,P),ae=!!V&&V.enabled!==!1;z.classList.toggle("is-active",ae),z.setAttribute("aria-pressed",ae?"true":"false")})}let s=0,l=new Map;async function g(){let D=++s;try{let z=await window.csrfFetch("/admin/filters/list");if(!z.ok)throw new Error("HTTP "+z.status);let V=await z.json();if(D!==s)return;P=Array.isArray(V.rules)?V.rules:[],l.forEach((ae,fe)=>{D>=ae&&l.delete(fe)}),i=V.session_live!==!1}catch(z){if(D!==s)return;console.error("Failed to fetch block rules:",z),window.showToast(p("fetchFiltersFailed"),!1)}r(),F()}function F(){let D=B("blockRuleLifetime");if(!D)return;let z=D.querySelector('option[value="session"]'),V=i||!!(k&&k.lifetime==="session");z&&(z.hidden=!V,z.disabled=!V),!V&&D.value==="session"&&(D.value="permanent")}function B(D){return document.getElementById(D)}function N(){let D=B("blockRuleMatch").value,z=B("blockRuleAction"),V=C[D];Array.from(z.options).forEach(ae=>{ae.disabled=V.indexOf(ae.value)===-1}),V.indexOf(z.value)===-1&&(z.value=V[0]),z.disabled=V.length===1,B("blockRuleInput").placeholder=p(L[D]),B("blockRuleReplacement").hidden=z.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(ae=>{ae.hidden=D!=="rate_limit"})}function K(){let D=B("blockRuleMatch").value,z=B("blockRuleAction").value,V=B("blockRuleInput").value||"",ae={type:I(D,z),pattern:D==="regex"?V:V.trim(),action:z,priority:parseInt(B("blockRulePriority").value,10)||0};return k&&k.type===ae.type&&(ae.type==="fingerprint"||ae.type==="rate_limit")&&(ae.action=k.action||z),ae.type==="replace"&&(ae.replacement=B("blockRuleReplacement").value||""),ae.type==="rate_limit"&&(ae.max_count=parseInt(B("blockRuleMaxCount").value,10)||5,ae.window_sec=parseFloat(B("blockRuleWindowSec").value)||60),Object.assign(ae,y(B("blockRuleLifetime").value))}function J(D,z){let V=D&&D.code;return p(V==="duplicate"?"blkErrDuplicate":V==="invalid_regex"?"blkErrRegex":V==="invalid_replacement"?"blkErrReplacement":V==="unsafe_regex"?"blkErrUnsafe":V==="regex_timeout"?"blkErrTimeout":V==="no_session"?"blkErrNoSession":V==="save_failed"?"blkErrNotSaved":V==="conflict"?"blkErrConflict":V==="regex_busy"?"blkErrBusy":z)}let se=0,G=0;function R(){let D=B("blockRulePreview");D&&(D.textContent="",D.dataset.state="")}function v(){clearTimeout(se),se=setTimeout(S,500)}async function S(){let D=B("blockRulePreview");if(!D)return;let z=B("blockRuleMatch").value,V=K();if(!V.pattern||z==="rate_limit"||z==="fingerprint"){R();return}let ae=++G;try{let fe=await window.csrfFetch("/admin/filters/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:V})}),Te=await fe.json().catch(()=>({}));if(ae!==G)return;fe.ok?Te.timed_out?(D.dataset.state="fail",D.textContent=p("blkPreviewTimedOut")):Te.checked?(D.dataset.state=Te.matched?"hit":"",D.textContent=p("blkPreviewResult",{checked:Te.checked,matched:Te.matched})+(Te.samples&&Te.samples[0]?" "+p("blkPreviewExample",{text:Te.samples[0]}):"")):(D.dataset.state="",D.textContent=p("blkPreviewNoMessages")):(D.dataset.state="fail",D.textContent=J(Te,"testError"))}catch{ae===G&&R()}}function U(){u+=1,clearTimeout(se),G+=1,R(),k=null,B("blockRuleInput").value="",B("blockRuleReplacement").value="",B("blockRuleMatch").value="keyword",B("blockRuleAction").value="block";let D=B("blockRuleLifetime"),z=D.querySelector('option[value="keep"]');z&&z.remove(),D.value="permanent",B("blockRulePriority").value="0",B("blockRuleSubmit").textContent=p("modAddWordBtn"),B("blockRuleCancel").hidden=!0,N(),F()}function O(D){u+=1,k=D;let z=E(D);B("blockRuleMatch").value=z.match,N(),B("blockRuleAction").value=z.action,B("blockRuleInput").value=D.pattern||"",B("blockRuleReplacement").value=D.replacement||"",B("blockRuleMaxCount").value=String(D.max_count||5),B("blockRuleWindowSec").value=String(D.window_sec||60),B("blockRulePriority").value=String(D.priority||0);let V=B("blockRuleLifetime"),ae=V.querySelector('option[value="keep"]');if(ae&&ae.remove(),D.lifetime==="timed"&&D.expires_at){let fe=document.createElement("option");fe.value="keep",fe.textContent=q(D),V.insertBefore(fe,V.firstChild),V.value="keep"}else V.value=D.lifetime==="session"?"session":"permanent";N(),F(),B("blockRuleSubmit").textContent=p("blkSave"),B("blockRuleCancel").hidden=!1,B("blockRuleInput").focus()}async function W(){if(m)return;let D=K();if(!D.pattern&&D.type!=="rate_limit"){window.showToast(p("patternRequired"),!1),B("blockRuleInput").focus();return}let z=k,V=u,ae=()=>V===u,fe=z?"/admin/filters/update":"/admin/filters/add",Te=z?{rule_id:z.id,updates:D}:D,Ne=B("blockRuleSubmit"),je=++a;m=!0,z&&b.add(z.id),Ne&&(Ne.disabled=!0);try{let Re=await window.csrfFetch(fe,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Te)}),qe=await Re.json().catch(()=>({}));if(z&&Re.status===404){ae()&&U(),await g(),window.showToast(p("blkErrGone"),!1);return}if(!Re.ok){window.showToast(J(qe,z?"updateRuleFailed":"addRuleFailed"),!1);return}ae()&&U(),z&&l.set(z.id,s+1),await g(),z?window.showToast(p("blkUpdated"),!0):window.AdminQuickAction&&qe.rule_id?window.AdminQuickAction.fire({label:p("blkAdded",{pattern:D.pattern||_(D)}),undo:{label:p("histUndo"),run:async()=>{if(!await Z(qe.rule_id))throw new Error("remove failed")}}}):window.showToast(p("ruleAdded"),!0)}catch(Re){console.error("Save block rule error:",Re),window.showToast(p(z?"updateRuleFailed":"addRuleFailed"),!1)}finally{z&&b.delete(z.id),je===a&&(m=!1),Ne&&(Ne.disabled=!1)}}async function Z(D){let z=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:D})});return z.ok&&await g(),z.ok}async function ne(D){let z=P.find(ae=>ae.id===D);if(await window.HudConfirm?.open({icon:"\u2298",title:p("filtersDeleteTitle"),severity:"danger",bodyText:z?_(z):"",confirmLabel:p("filtersDeleteConfirm")}))try{await Z(D)?(k&&k.id===D&&U(),window.showToast(p("ruleDeleted"),!0)):window.showToast(p("deleteRuleFailed"),!1)}catch(ae){console.error("Delete block rule error:",ae),window.showToast(p("deleteRuleFailed"),!1)}}let re={};async function me(D,z){try{let V=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:D,updates:{enabled:z}})}),ae=await V.json().catch(()=>({}));if(!V.ok)return window.showToast(J(ae,"updateRuleFailed"),!1),!1;let fe=P.find(Te=>Te.id===D);return fe&&(fe.enabled=z),t(),!0}catch(V){return console.error("Toggle block rule error:",V),window.showToast(p("updateRuleFailed"),!1),!1}}function ge(D,z){let V=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(Te=>Te.dataset.ruleId===D);if(!V)return;let ae=V.querySelector(".filter-toggle-cb");ae&&(ae.checked=z);let fe=V.querySelector(".admin-filter-toggle-dot");fe&&(fe.classList.toggle("is-on",z),fe.classList.toggle("is-off",!z)),V.classList.toggle("is-off",!z),V.style.opacity=z?"":"0.45"}async function Le(D,z){let V=re[D]||(re[D]={want:z,busy:!1});if(V.want=z,V.busy)return null;V.busy=!0;try{let ae;do if(ae=V.want,!await me(D,ae))return await g(),!1;while(V.want!==ae);return ge(D,ae),!0}finally{delete re[D]}}async function xe(){let D=P.filter(V=>V.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:p("blkClearSessionTitle"),severity:"danger",bodyText:p("blkClearSessionBody",{n:D}),confirmLabel:p("blkClearSession")}))try{let V=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),ae=await V.json().catch(()=>({}));if(!V.ok)throw new Error("HTTP "+V.status);window.showToast(p("blkClearedSession",{n:ae.removed||0}),!0),await g()}catch(V){console.error("Clear session rules error:",V),window.showToast(p("deleteRuleFailed"),!1)}}async function Me(D){let z=x.find(fe=>fe.id===D);if(!z)return;let V=p(z.key),ae=$(z,P);if(ae&&ae.enabled===!1){await Le(ae.id,!0)&&(window.showToast(p("filtersToastEnabled",{label:V}),!0),await g());return}if(ae){let fe=await Z(ae.id).catch(()=>!1);window.showToast(fe?p("filtersToastDisabled",{label:V}):p("filtersToastDisableFailed"),fe);return}try{let fe=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:z.pattern,action:z.action,priority:50,lifetime:i?"session":"permanent"})});if(!fe.ok){let Te=await fe.json().catch(()=>({}));window.showToast(p("filtersToastEnableFailed",{msg:J(Te,"addRuleFailed")}),!1);return}window.showToast(p("filtersToastEnabled",{label:V}),!0),await g()}catch{window.showToast(p("filtersToastEnableFailed",{msg:""}),!1)}}async function X(){let D=B("filterTestText"),z=B("filterTestResult"),V=(D.value||"").trim();if(!V){window.showToast(p("sampleTextRequired"),!1),D.focus();return}let ae=K();if(!ae.pattern&&ae.type!=="rate_limit"){window.showToast(p("patternRequired"),!1),B("blockRuleInput").focus();return}z.textContent=p("testing");try{let fe=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:ae,text:V})}),Te=await fe.json().catch(()=>({}));if(!fe.ok){z.textContent=J(Te,"testError");return}let Ne={block:p("blocked"),replace:p("replaced"),allow:p("allowed"),review:p("fltActReview")}[Te.action]||p("noMatch");z.dataset.verdict=Te.action||"pass",z.textContent=Te.action==="replace"?`${Ne} \u2192 ${Te.text||""}`:Ne}catch(fe){console.error("Test block rule error:",fe),z.textContent=p("testError")}}let ie=6,ce=[],de=0,ve=null,pe=null;function we(D){let z=new Date(D*1e3),V=ae=>String(ae).padStart(2,"0");return`${V(z.getHours())}:${V(z.getMinutes())}:${V(z.getSeconds())}`}let Ce={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function Be(){let D=B("filterLiveLog");if(D){if(ce.length===0){D.innerHTML=`<div class="admin-block-empty">${d(p("fltNoEvents"))}</div>`;return}D.innerHTML=ce.map(z=>{let V=String(z.action||"").toUpperCase(),ae=Ce[V]?p(Ce[V]):V,fe=String(z.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${d(V)}">
        <span class="admin-filter-log-row__time">${d(we(z.ts))}</span>
        <span class="admin-filter-log-row__action">${d(ae)}</span>
        <span class="admin-filter-log-row__text">\u300C${d(z.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${d(p("blkLogRule",{pattern:z.pattern||""}))}${fe?d(ServerI18n.t("uiListSep")+fe):""}</span></span>
      </div>`}).join("")}}async function ee(){try{let D=await fetch("/admin/session/current",{credentials:"same-origin"});if(!D.ok)return;let z=(await D.json()).status==="live";if(z===i)return;i=z,F(),g()}catch{}}async function te(){try{let D=await fetch(`/admin/filters/events?since=${de}`,{credentials:"same-origin"});if(!D.ok)return;let z=await D.json();if(!Array.isArray(z.events)||z.events.length===0)return;for(ce.unshift(...z.events);ce.length>ie;)ce.pop();de=z.latest_seq||de,Be()}catch{}}function ue(D){B("blockRuleMatch").addEventListener("change",N),B("blockRuleAction").addEventListener("change",N),B("blockRuleMatch").addEventListener("change",v),B("blockRuleAction").addEventListener("change",v),B("blockRuleInput").addEventListener("input",v),B("blockRuleSubmit").addEventListener("click",W),B("blockRuleCancel").addEventListener("click",U),B("blockRuleInput").addEventListener("keydown",ae=>{ae.key==="Enter"&&!ae.isComposing&&(ae.preventDefault(),W())}),B("filterTestBtn").addEventListener("click",X),B("filterTestText").addEventListener("keydown",ae=>{ae.key==="Enter"&&!ae.isComposing&&(ae.preventDefault(),X())}),B("blockRuleClearSession").addEventListener("click",xe),D.querySelector("[data-flt-quick]").addEventListener("click",ae=>{let fe=ae.target.closest("[data-flt-quick-id]");fe&&Me(fe.dataset.fltQuickId)});let z=B("blockRuleScope");z.addEventListener("click",ae=>{let fe=ae.target.closest("[data-scope]");fe&&(A=fe.dataset.scope,z.querySelectorAll("[data-scope]").forEach(Te=>Te.classList.toggle("is-active",Te===fe)),r())});let V=B("blockRuleList");V.addEventListener("change",ae=>{let fe=ae.target.closest(".filter-toggle-cb");if(!fe)return;Le(fe.dataset.ruleId,fe.checked);let Te=fe.closest(".admin-block-row"),Ne=Te?.querySelector(".admin-filter-toggle-dot");Ne&&(Ne.classList.toggle("is-on",fe.checked),Ne.classList.toggle("is-off",!fe.checked)),Te&&(Te.style.opacity=fe.checked?"":"0.45")}),V.addEventListener("click",ae=>{let fe=ae.target.closest(".filter-delete-btn");if(fe)return ne(fe.dataset.ruleId);let Te=ae.target.closest(".block-rule-edit");if(Te){let Ne=P.find(je=>je.id===Te.dataset.ruleId);Ne&&l.has(Ne.id)&&!b.has(Ne.id)?g():Ne&&!b.has(Ne.id)&&O(Ne)}}),ve&&ve(),ve=window.AdminUtils.pollWhileVisible({el:()=>B("filterLiveLog"),intervalMs:4e3,tick:te}),pe&&pe(),pe=window.AdminUtils.pollWhileVisible({el:()=>B("sec-blacklist"),intervalMs:1e4,tick:ee})}function le(){let D=document.getElementById("settings-grid");if(!D)return;k=null,A="all",m=!1,a+=1,u+=1,D.insertAdjacentHTML("beforeend",e());let z=document.getElementById("sec-blacklist");ue(z),N(),Be(),g()}let Ee=!1;document.addEventListener("admin-route-applied",D=>{let z=!!(D.detail&&D.detail.route==="moderation"&&D.detail.leaf==="blacklist");z&&!Ee&&document.getElementById("blockRuleList")&&g(),Ee=z});function $e(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let D=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{D()&&le()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),D()&&le()}window.AdminBlockRules={viewOf:E,typeFor:I,lifetimePayload:y,ACTIONS_FOR_MATCH:C,QUICK:x,refresh:g},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$e):$e()})()});var pn=Se(()=>{(function(){"use strict";var d=window.AdminUtils.escapeHtml;function p(){return`
      <div id="sec-fingerprints" style="display:none" class="admin-fp-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${d(ServerI18n.t("fingerprintsTitle"))}</h2>
          <p class="admin-ui-page-note">${d(ServerI18n.t("fingerprintsDesc"))}</p>
        </div>

        <div class="admin-fp-toolbar">
          <span id="adminFingerprintCount" class="admin-fp-count">\u2014</span>
          <span style="flex:1"></span>
          <button id="adminFingerprintRefreshBtn" class="admin-ui-action admin-fp-toolbar-action" type="button">${d(ServerI18n.t("refreshBtn"))}</button>
          <button id="adminFingerprintResetBtn" class="admin-ui-action is-danger admin-fp-toolbar-action" type="button">${d(ServerI18n.t("fingerprintResetBtn"))}</button>
        </div>

        <div class="admin-fp-card" id="adminFingerprintTableWrap">
          <div class="admin-fp-loading">${d(ServerI18n.t("loadingFingerprints"))}</div>
        </div>
      </div>
    `}function o(j){var E=ServerI18n.t("fingerprintState_"+j),I="";return j==="blocked"?I=" is-crimson":j==="flagged"?I=" is-amber":j==="active"?I=" is-cyan":I=" is-mute",'<span class="admin-fp-state'+I+'">'+d(E)+"</span>"}function w(j){if(!j)return"\u2014";try{var E=new Date(j*1e3);return E.toLocaleTimeString()}catch{return String(j)}}function M(j){var E=document.getElementById("adminFingerprintTableWrap");if(E){if(!j||j.length===0){E.innerHTML="";var I=window.AdminEmpty.render("audience");I.dataset.emptyKind="fingerprints",E.appendChild(I);return}var y='<div class="admin-fp-row admin-fp-row--head"><span>'+d(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+d(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+d(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+d(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+d(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+d(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+d(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+d(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",h=j.map(function(q){var _=q.blocked|0,x=q.hash||"",$=x.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+d(x)+'"><span class="admin-fp-hash admin-identity-fp" title="'+d(x)+'">fp:'+d($)+'</span><span class="admin-fp-ip admin-identity-ip">'+d(q.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+d(q.ua||"")+'">'+d(q.ua||"\u2014")+'</span><span class="admin-fp-num">'+(q.msgs|0)+'</span><span class="admin-fp-num">'+(q.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(_>0?"is-crimson":"is-mute")+'">'+_+"</span><span>"+o(q.state||"active")+'</span><span class="admin-fp-ts">'+d(w(q.last_seen))+"</span></div>"}).join("");E.innerHTML=y+h}}async function T(){var j=document.getElementById("adminFingerprintCount");try{var E=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!E.ok)throw new Error("HTTP "+E.status);var I=await E.json(),y=I.records||[];if(M(y),j){var h=I.count||y.length,q=I.flagged!=null?I.flagged:y.filter(function(x){return x.state==="flagged"||x.state==="blocked"}).length;j.textContent=ServerI18n.t("fpCountSummary",{unique:h,flagged:q})}}catch(x){console.error("[admin-fingerprints] fetch failed:",x);var _=document.getElementById("adminFingerprintTableWrap");_&&(_.innerHTML='<span class="hud-pill is-danger">'+d(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function C(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var E=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(E.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await T();else{var I=await E.json().catch(function(){return{}});window.showToast(I.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(y){console.error("[admin-fingerprints] reset error:",y),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function L(){var j=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!j||document.getElementById("sec-fingerprints"))){j.insertAdjacentHTML("beforeend",p());var E=document.getElementById("adminFingerprintRefreshBtn");E&&E.addEventListener("click",T);var I=document.getElementById("adminFingerprintResetBtn");I&&I.addEventListener("click",C)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",L),L(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:T}))})})()});var fn=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var d=window.AdminUtils.escapeHtml;let p=(e,c)=>{let r=window.ServerI18n?.t?.(e);return r&&r!==e?r:c||e};document.addEventListener("admin-route-mount",({detail:e})=>{if(e.route!=="widgets"||document.getElementById("sec-widgets"))return;let c=document.getElementById("assets-grid");c&&o(c)});function o(e){let c=document.createElement("div");c.id="sec-widgets",c.className="admin-widgets-page hud-page-stack lg:col-span-2";let r=location.origin+"/overlay";c.dataset.tpl="B",c.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${d(p("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${d(p("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${d(p("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${d(p("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${d(p("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${d(p("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${d(p("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${d(p("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${d(p("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${d(p("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${d(p("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${d(r)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${d(p("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${d(p("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,e.appendChild(c);let f=document.getElementById("widget-add"),t=c.querySelector("[data-ow-addmenu]");f.addEventListener("click",s=>{s.stopPropagation(),t.hidden=!t.hidden}),t.addEventListener("click",s=>{let l=s.target.closest("[data-ow-add]")?.dataset.owAdd;l&&(t.hidden=!0,T(l))}),document.addEventListener("click",s=>{!t.hidden&&!s.target.closest(".admin-ui-page-actions")&&(t.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",E),c.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let s=c.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(s,ServerI18n.t("widgetsToastUrlCopied"))}),M()}async function w(e,c="GET",r=null){let f={method:c,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(r){let s=document.querySelector('meta[name="csrf-token"]');s&&(f.headers["X-CSRF-Token"]=s.content),f.body=JSON.stringify(r)}return(await fetch("/admin/widgets/"+e,f)).json()}async function M(){try{let e=await w("list");y(e.widgets||[])}catch(e){console.error("[admin-widgets] Load failed:",e)}}async function T(e){let c={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await w("create","POST",{type:e,config:c[e]||{}}),M()}catch(r){console.error("[admin-widgets] Create failed:",r)}}async function C(e){let c=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:c,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await w("delete","POST",{id:e}),M()}catch(f){console.error("[admin-widgets] Delete failed:",f)}}async function L(e,c){try{await w("update","POST",{id:e,config:c}),M()}catch(r){console.error("[admin-widgets] Update failed:",r)}}async function j(e,c,r){try{await w("score","POST",{id:e,team_index:c,delta:r}),M()}catch(f){console.error("[admin-widgets] Score update failed:",f)}}async function E(){let e=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:e,confirmLabel:ServerI18n.t("clearAll")}))try{await w("clear","POST",{}),M()}catch(r){console.error("[admin-widgets] Clear failed:",r)}}let I=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function y(e){let c=document.getElementById("widgets-list");if(c){if(c.innerHTML="",m(e),e.length===0){let r=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});r.dataset.emptyKind="widgets",c.appendChild(r);return}e.forEach(r=>{c.appendChild($(r))})}}let h={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function q(e){return p("widgetPos_"+String(e||"top-left").replace("-","_"),e||"")}function _(e){let c=e.config||{},r="";e.type==="scoreboard"?r=(c.teams||[]).map(t=>`${t.name} ${t.score}`).join(ServerI18n.t("uiListSep")):e.type==="ticker"?(r=(c.messages||[])[0]||"",r&&(r=`\u300C${r}\u300D`)):e.type==="label"&&(r=c.text?`\u300C${c.text}\u300D`:"");let f=q(e.position);return window.AdminUtils.joinList([r,f])}function x(e){return e==="scoreboard"?p("widgetScoreboard"):e==="ticker"?p("widgetTicker"):e==="label"?p("widgetLabel"):e}function $(e){let c=document.createElement("div");c.className="admin-widget-card",e.visible!==!1&&c.classList.add("is-on");let r=document.createElement("button");r.type="button",r.className="admin-widget-summary",r.setAttribute("aria-expanded","false"),r.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+d(h[e.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+d(x(e.type))+'</span><span class="admin-widget-summary-text">'+d(_(e))+"</span>"+(e.visible===!1?'<span class="admin-widget-summary-off">'+d(p("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',c.appendChild(r);let f=document.createElement("div");f.className="admin-widget-card-body",f.hidden=!0,r.addEventListener("click",()=>{f.hidden=!f.hidden,r.setAttribute("aria-expanded",f.hidden?"false":"true"),c.classList.toggle("is-open",!f.hidden)});let t=n(p("widgetPosition"),I,e.position,F=>L(e.id,{position:F}));f.appendChild(t),e.type==="scoreboard"?b(f,e):e.type==="ticker"?u(f,e):e.type==="label"&&a(f,e);let s=document.createElement("div");s.className="admin-widget-card-actions";let l=document.createElement("button");l.type="button",l.className="admin-ui-action admin-widget-card-action",l.textContent=e.visible?p("widgetHide"):p("widgetShow"),l.addEventListener("click",()=>L(e.id,{visible:!e.visible})),s.appendChild(l);let g=document.createElement("button");return g.type="button",g.className="admin-ui-action is-danger admin-widget-card-action",g.textContent=p("remove"),g.addEventListener("click",()=>C(e.id)),s.appendChild(g),f.appendChild(s),c.appendChild(f),c}let P={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function A(e,c){let r="top-left",f=1/0;for(let[t,[s,l]]of Object.entries(P)){let g=e-s/2,F=c-l/2,B=g*g+F*F;B<f&&(f=B,r=t)}return r}function k(e){let c=e.config||{};return e.type==="scoreboard"?(c.teams||[]).map(r=>`${r.name} ${r.score}`).join("  ")||p("widgetScoreboard"):e.type==="ticker"?(c.messages||[])[0]||p("widgetTicker"):e.type==="label"?c.text||p("widgetLabel"):e.type}function m(e){let c=document.querySelector("[data-ow-stage]");if(c){if(c.innerHTML="",!e.length){c.innerHTML='<span class="admin-ow-stage-empty">'+d(p("widgetsStageEmpty"))+"</span>";return}e.forEach(r=>{let f=document.createElement("div");f.className="admin-ow-box is-"+(r.position||"top-left"),r.visible===!1&&f.classList.add("is-off"),f.dataset.owBox=r.id,f.draggable=!0,f.textContent=k(r),f.title=x(r.type),f.addEventListener("dragend",t=>{let s=c.getBoundingClientRect();if(!s.width||!s.height)return;let l=(t.clientX-s.left)/s.width,g=(t.clientY-s.top)/s.height;if(l<0||l>1||g<0||g>1)return;let F=A(l,g);F!==r.position&&L(r.id,{position:F})}),c.appendChild(f)})}}function b(e,c){let r=c.config||{},f=i(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",r.title||"",t=>L(c.id,{title:t}));e.appendChild(f),(r.teams||[]).forEach((t,s)=>{let l=document.createElement("div");l.className="admin-widget-team";let g=document.createElement("input");g.type="color",g.value=t.color||"#38bdf8",g.className="admin-widget-team-color",g.addEventListener("change",()=>{let J=[...r.teams];J[s]={...J[s],color:g.value},L(c.id,{teams:J})}),l.appendChild(g);let F=document.createElement("input");F.type="text",F.value=t.name,F.className="admin-widget-input",F.addEventListener("change",()=>{let J=[...r.teams];J[s]={...J[s],name:F.value},L(c.id,{teams:J})}),l.appendChild(F);let B=document.createElement("span");B.className="admin-widget-team-score",B.textContent=t.score,l.appendChild(B);let N=document.createElement("button");N.type="button",N.className="admin-widget-step",N.textContent="\u2212",N.addEventListener("click",()=>j(c.id,s,-1)),l.appendChild(N);let K=document.createElement("button");K.type="button",K.className="admin-widget-step",K.textContent="+",K.addEventListener("click",()=>j(c.id,s,1)),l.appendChild(K),e.appendChild(l)})}function u(e,c){let r=c.config||{},f=document.createElement("div");f.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=window.ServerI18n?.t?.("speed")||"SPEED",f.appendChild(t);let s=document.createElement("input");s.type="range",s.min="10",s.max="200",s.value=r.speed||60,s.style.flex="1",s.addEventListener("change",()=>{L(c.id,{speed:parseInt(s.value)})}),f.appendChild(s);let l=document.createElement("span");l.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",l.textContent=s.value,s.addEventListener("input",()=>{l.textContent=s.value}),f.appendChild(l),e.appendChild(f);let g=document.createElement("div");g.className="admin-widget-row",g.style.alignItems="flex-start";let F=document.createElement("span");F.className="lbl",F.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",g.appendChild(F);let B=document.createElement("textarea");B.className="admin-widget-textarea",B.value=(r.messages||[]).join(`
`),B.rows=3,B.placeholder=ServerI18n.t("widgetTickerPlaceholder"),B.addEventListener("change",()=>{let N=B.value.split(`
`).filter(K=>K.trim());L(c.id,{messages:N})}),g.appendChild(B),e.appendChild(g)}function a(e,c){let r=c.config||{};e.appendChild(i(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",r.text||"",f=>L(c.id,{text:f}))),e.appendChild(i(window.ServerI18n?.t?.("size")||"SIZE",String(r.fontSize||24),f=>L(c.id,{fontSize:parseInt(f)||24}),"number"))}function i(e,c,r,f="text"){let t=document.createElement("div");t.className="admin-widget-row";let s=document.createElement("span");s.className="lbl",s.textContent=e,t.appendChild(s);let l=document.createElement("input");return l.type=f,l.value=c,l.className="admin-widget-input",l.addEventListener("change",()=>r(l.value)),t.appendChild(l),t}function n(e,c,r,f){let t=document.createElement("div");t.className="admin-widget-row";let s=document.createElement("span");s.className="lbl",s.textContent=e,t.appendChild(s);let l=document.createElement("select");return l.className="admin-widget-select",c.forEach(g=>{let F=document.createElement("option");F.value=g,F.textContent=g,g===r&&(F.selected=!0),l.appendChild(F)}),l.addEventListener("change",()=>f(l.value)),t.appendChild(l),t}})})()});var vn=Se(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let d=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function p(){let G=window.ADMIN_ROUTES||{},R={};return d.forEach(v=>{let S=G[v];S&&S.title&&(R[v]={title:S.title})}),R}let o=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation/ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"assets/fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"moderation/bans",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],w=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function M(){let G=document.querySelector('meta[name="csrf-token"]');return G&&G.content||""}function T(G,R){if(typeof window.csrfFetch=="function")return window.csrfFetch(G,R);let v=Object.assign({credentials:"same-origin"},R||{}),S=new Headers(R&&R.headers||{});return S.set("X-CSRF-Token",M()),v.headers=S,fetch(G,v)}function C(G,R){typeof window.showToast=="function"&&window.showToast(G,R!==!1)}let L=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>T("/effects/reload",{method:"POST"}).then(G=>C(G.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),G.ok)).catch(()=>C(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>T("/admin/poll/reset",{method:"POST"}).then(G=>C(G.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),G.ok)).catch(()=>C(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"export-backup",labelKey:"cmdkActionExportBackup",subKey:"adminNavBackup",action:()=>{location.hash="#/system/backup?export=full"}},{id:"export-records",labelKey:"cmdkActionExportRecords",subKey:"adminNavBackup",action:()=>{location.hash="#/system/backup?export=records"}},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavBackup",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return T("/admin/history/clear",{method:"POST"}).then(R=>C(R.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),R.ok)).catch(()=>C(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],j=null,E=null,I=null,y="",h=[],q=[],_=0,x=null,$=null,P=null,A=15e3;function k(G){return String(G??"").replace(/[&<>"']/g,R=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[R])}function m(G,R){if(!R)return 0;let v=String(G||"").toLowerCase(),S=R.toLowerCase(),U=0,O=0,W=0,Z=0;for(;U<v.length&&O<S.length;)v[U]===S[O]?(O++,Z++,W+=2+Z):Z=0,U++;return O<S.length?-1:(v.startsWith(S)&&(W+=10),W)}function b(){let G=document.createElement("div");G.className="admin-cmdk",G.setAttribute("hidden",""),G.setAttribute("aria-hidden","true"),G.innerHTML=`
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
    `,document.body.appendChild(G),j=G,E=G.querySelector(".admin-cmdk-input"),I=G.querySelector(".admin-cmdk-list"),G.addEventListener("click",R=>{R.target.matches("[data-cmdk-close]")&&J()}),E.addEventListener("input",R=>{y=R.target.value,B()}),E.addEventListener("keydown",u),I.addEventListener("click",R=>{let v=R.target.closest("[data-cmdk-idx]");v&&(_=parseInt(v.dataset.cmdkIdx,10)||0,i())})}function u(G){if(G.key==="Escape"){G.preventDefault(),J();return}if(G.key==="ArrowDown"){G.preventDefault(),a(1);return}if(G.key==="ArrowUp"){G.preventDefault(),a(-1);return}if(G.key==="Enter"){G.preventDefault(),i();return}}function a(G){if(!h.length)return;_=(_+G+h.length)%h.length,N();let R=I.querySelector(`[data-cmdk-idx="${_}"]`);R&&R.scrollIntoView({block:"nearest"})}function i(){let G=h[_];if(G){if(G.type==="route")window.location.hash="#/"+G.route,J();else if(G.type==="setting")window.location.hash="#/"+G.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let R=document.getElementById(G.section);R&&(R.scrollIntoView({behavior:"smooth",block:"start"}),R.tagName==="DETAILS"&&!R.open&&(R.open=!0))},80),J();else if(G.type==="message")window.location.hash="#/live",J();else if(G.type==="user")window.location.hash="#/moderation/bans",setTimeout(()=>{let R=document.getElementById("sec-fingerprints");R&&R.scrollIntoView({behavior:"smooth",block:"start"})},80),J();else if(G.type==="theme"){let R=window.AdminThemes;(R&&R.activate?R.activate(G.id):Promise.resolve({ok:!1})).then(v=>{v.ok?(C(ServerI18n.t("cmdkThemeApplied",{name:G.label}),!0),P=null):C(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>C(ServerI18n.t("cmdkThemeApplyFailed"),!1)),J()}else if(G.type==="action"){try{let R=G.action&&G.action();R&&typeof R.then=="function"&&R.catch(()=>{})}catch{}J()}}}let n={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function e(G){return Object.entries(p()).map(([R,v])=>{let S=Math.max(m(v.title,G),m(R,G)),U=n[R];return{type:"route",route:R,label:v.title,sub:U?ServerI18n.t(U):"",score:S}}).filter(R=>R.score>=0)}function c(G){let R=p()[G];if(!R)return"";let v="adminRouteTitle_"+G,S=ServerI18n.t(v);return S!==v?S:R.title}function r(G){return o.map(R=>{let v=R.labelKey?ServerI18n.t(R.labelKey):R.label;return{type:"setting",route:R.route,tab:R.tab,section:R.section,label:c(R.route.split("/")[0])?`${c(R.route.split("/")[0])} \u203A ${v}`:v,sub:"",score:m(v,G)}}).filter(R=>R.score>=0)}function f(G){return x?(x.records||[]).map(v=>{let S=v.text||v.message||"",U=v.nickname||v.user||"guest",O=(v.timestamp||"").slice(11,19)||"\u2014",W=(v.fingerprint||v.fp||"").slice(0,8);return{type:"message",label:window.AdminUtils.joinList([S,"@"+U]),sub:window.AdminUtils.joinList([O,W]),score:Math.max(m(S,G),m(U,G))}}).filter(v=>v.score>=0):[]}function t(G){if(!P)return[];let R=P.records||[],v=P.active||"";return R.map(S=>{let U=S.label||S.display_name||S.name||"",O=S.description||ServerI18n.t("cmdkThemeDefaultDesc"),W=S.name===v;return{type:"theme",id:S.name,label:W?ServerI18n.t("cmdkThemeActive",{name:U}):U,sub:O,score:Math.max(m(U,G),m(S.name||"",G),m(O,G))}}).filter(S=>S.score>=0)}function s(G){return L.map(R=>{let v=ServerI18n.t(R.labelKey),S=R.subKey?ServerI18n.t(R.subKey):R.sub;return{type:"action",id:R.id,label:v,sub:S,action:R.action,score:Math.max(m(v,G),m(R.id,G),m(S,G))}}).filter(R=>R.score>=0)}function l(G){return $?($.records||[]).map(v=>{let S=v.fingerprint||v.fp||v.id||"",U=v.ip||v.last_ip||"",O=v.nickname||"";return{type:"user",label:window.AdminUtils.joinList([O?"@"+O:"",S.slice(0,12)+"\u2026"]),sub:U||ServerI18n.t("cmdkIpUnknown"),score:Math.max(m(S,G),m(U,G),m(O,G))}}).filter(v=>v.score>=0):[]}async function g(){let G=Date.now(),R=[];(!x||G-x.at>A)&&R.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(v=>v.ok?v.json():null).then(v=>{x={at:G,records:v&&v.records||[]}}).catch(()=>{x={at:G,records:[]}})),(!$||G-$.at>A)&&R.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(v=>v.ok?v.json():null).then(v=>{$={at:G,records:v&&v.records||[]}}).catch(()=>{$={at:G,records:[]}})),(!P||G-P.at>A)&&R.push(fetch("/admin/themes",{credentials:"same-origin"}).then(v=>v.ok?v.json():null).then(v=>{P={at:G,records:v&&v.themes||[],active:v&&v.active||""}}).catch(()=>{P={at:G,records:[],active:""}})),R.length&&await Promise.all(R)}let F={actions:5,pages:5,messages:4};async function B(){await g();let G=y.trim(),R={action:s(G),route:e(G),setting:r(G),theme:t(G),message:f(G),user:l(G)};h=[],q=[],w.forEach(v=>{let S=v.types.reduce((U,O)=>U.concat(R[O]||[]),[]).sort((U,O)=>O.score-U.score).slice(0,F[v.id]||5);S.length&&(q.push({id:v.id,labelKey:v.labelKey,from:h.length,count:S.length}),h=h.concat(S))}),_=0,N()}function N(){if(!h.length){I.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let G=[];q.forEach(R=>{G.push(`<li class="admin-cmdk-group" role="presentation">${k(ServerI18n.t(R.labelKey))}</li>`);for(let v=R.from;v<R.from+R.count;v++){let S=h[v],U=v===_;G.push(`
        <li class="admin-cmdk-row ${U?"is-active":""}"
            data-cmdk-idx="${v}" role="option" aria-selected="${U}">
          <span class="admin-cmdk-label">${k(S.label)}</span>
          <span class="admin-cmdk-sub">${k(S.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${U?"\u21B5":""}</span>
        </li>`)}}),I.innerHTML=G.join("")}function K(){j||b(),j.removeAttribute("hidden"),j.setAttribute("aria-hidden","false"),j.classList.add("is-open"),y="",E.value="",B(),setTimeout(()=>E.focus(),20)}function J(){j&&(j.setAttribute("hidden",""),j.setAttribute("aria-hidden","true"),j.classList.remove("is-open"))}function se(){return!!(j&&!j.hasAttribute("hidden"))}window.AdminCommandPalette={open:K,close:J,isOpen:se,toggle:()=>se()?J():K()}})()});var gn=Se(()=>{(function(){"use strict";let d="sec-sessions-overview";var p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},o={sessions:[],total:0,exportId:null,exportExtra:null,exportFormat:"csv",exportPii:!1,loading:!0};function w(n){if(n=Number(n)||0,n<=0)return"\u2014";var e=Math.floor(n/3600),c=Math.floor(n%3600/60),r=n%60;return e>0?e+"h "+c+"m":c>0?c+"m":r+"s"}function M(n){if(!n)return"\u2014";try{var e=typeof n=="number"?new Date(n<1e12?n*1e3:n):new Date(n);return e.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(n)}}function T(){return'<div id="'+d+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function C(){return'<div class="admin-sessions-th"><span>'+p(ServerI18n.t("sessionsColSession"))+"</span><span>"+p(ServerI18n.t("sessionsColMessages"))+"</span><span>"+p(ServerI18n.t("sessionsColViewers"))+"</span><span>"+p(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function L(n){return n.name||ServerI18n.t("sessionsFallbackName",{id:(n.id||"").slice(0,12)})}function j(){var n=document.getElementById("admin-sessions-table-body");if(n){if(o.loading){window.AdminSkeletons?(n.innerHTML="",n.appendChild(window.AdminSkeletons.listRows({rows:5}))):n.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!o.sessions.length){n.innerHTML="";var e=window.AdminEmpty.render("sessions");e.dataset.emptyKind="sessions",n.appendChild(e);return}var c=o.sessions.map(function(r){var f=p(r.id||"");return'<div class="admin-sessions-tr'+(r.is_live?" is-live":"")+'" data-session-id="'+f+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(r.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+p(L(r))+'<span class="admin-sessions-td-sub">'+p(M(r.started_at))+'</span></span><span class="admin-sessions-td-num">'+_(r.msg_count)+'</span><span class="admin-sessions-td-num">'+_(r.viewer_count)+'</span><span class="admin-sessions-td-num">'+p(w(r.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+f+'">'+p(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");n.innerHTML=C()+c}}var E=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function I(){var n=document.querySelector("[data-sessions-export]");if(n){if(!o.exportId){n.hidden=!0,n.innerHTML="";return}var e=o.sessions.find(function(r){return r.id===o.exportId})||(o.exportExtra&&o.exportExtra.id===o.exportId?o.exportExtra:null);if(!e){o.exportId=null,n.hidden=!0,n.innerHTML="";return}var c=E.map(function(r){return'<button type="button" class="admin-sx-export__seg'+(r.id===o.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+r.id+'" aria-pressed="'+(r.id===o.exportFormat?"true":"false")+'">'+p(ServerI18n.t(r.labelKey))+"</button>"}).join("");n.hidden=!1,n.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+p(ServerI18n.t("sessionsExportTitle",{name:L(e)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+p(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+c+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(o.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+p(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+p(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+p(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+p(ServerI18n.t("sessionsDownloadBtn",{fmt:o.exportFormat.toUpperCase()}))+"</button></div>"}}function y(){if(o.exportId){var n="/admin/sessions/"+encodeURIComponent(o.exportId)+"/export?format="+encodeURIComponent(o.exportFormat)+"&include_pii="+(o.exportPii?"1":"0"),e=document.createElement("a");e.href=n,e.rel="noopener",document.body.appendChild(e),e.click(),e.remove()}}async function h(){var n=o.exportId;if(n)try{var e=await fetch("/admin/sessions/"+encodeURIComponent(n)+"/export?format=json",{credentials:"same-origin"});if(!e.ok)throw new Error("HTTP "+e.status);var c=await e.json(),r=(c.records||[]).slice(0,500);if(!r.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var f=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:r,speedMultiplier:1})});if(f.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function q(){j(),I()}function _(n){return n==null||n===""||!isFinite(Number(n))?"\u2014":Number(n).toLocaleString()}function x(n){return n==null||n===""?NaN:typeof n=="number"?n*1e3:Date.parse(n)}function $(n){var e=Date.now(),c=n.filter(function(r){return r._explicit&&r.msg_count!=null}).map(function(r){var f=x(r.started_at),t=r.ended_at==null?e:x(r.ended_at);return[f,isNaN(t)?e:t]}).filter(function(r){return!isNaN(r[0])});return n.filter(function(r){if(r._explicit)return!0;var f=x(r.started_at),t=x(r.ended_at);return isNaN(f)?!0:(isNaN(t)&&(t=f),!c.some(function(s){return f<=s[1]&&t>=s[0]}))})}async function P(){o.loading=!0,j();try{var[n,e]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),c=[],r=[];if(n.ok){var f=await n.json();c=Array.isArray(f.sessions)?f.sessions:[],c.forEach(function(N){N._explicit=!0})}if(e.ok){var t=await e.json();r=Array.isArray(t.sessions)?t.sessions:[]}var s=c.slice(),l=new Set(c.map(function(N){return N.id}));r.forEach(function(N){l.has(N.id)||s.push(N)}),s.sort(function(N,K){return(x(K.started_at)||0)-(x(N.started_at)||0)});try{var g=await fetch("/admin/session/current",{credentials:"same-origin"});if(g.ok){var F=await g.json();if(F.status==="live"){var B=Object.assign({},F,{id:F.id,ended_at:null,is_live:!0,msg_count:F.message_count,viewer_count:F.viewer_count,duration_s:F.started_at?Math.max(0,Math.floor(Date.now()/1e3-Number(F.started_at))):null,_explicit:!0});s.unshift(B)}}}catch{}s=$(s),o.sessions=s,o.total=s.length}catch(N){console.error("[admin-sessions] fetch error:",N),o.sessions=[],o.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:N.message||""}),!1)}finally{o.loading=!1,q(),m()}}function A(n){n&&(window.location.hash="#/session-detail?id="+encodeURIComponent(n))}function k(n){o.exportId=n,I();var e=document.querySelector("[data-sessions-export]");e&&e.scrollIntoView({block:"nearest"})}function m(){var n=/[?&]export=([^&]+)/.exec(window.location.hash||"");if(n){var e=decodeURIComponent(n[1]);if(o.sessions.some(function(c){return c.id===e})){k(e);return}fetch("/admin/session/archive/"+encodeURIComponent(e),{credentials:"same-origin"}).then(function(c){return c.ok?c.json():null}).then(function(c){var r=c&&c.session;if(!r||r.id!==e){window.showToast&&window.showToast(ServerI18n.t("sessionsExportNotFound"),!1);return}o.exportExtra=r,k(e)}).catch(function(){window.showToast&&window.showToast(ServerI18n.t("sessionsExportNotFound"),!1)})}}function b(){var n=document.getElementById(d);n&&(n.addEventListener("click",function(e){var c=e.target.closest("[data-sessions-export-open]");if(c){e.stopPropagation(),k(c.dataset.sessionsExportOpen);return}if(e.target.closest("[data-sessions-export-close]")){o.exportId=null,I();return}var r=e.target.closest("[data-sessions-export-fmt]");if(r){o.exportFormat=r.dataset.sessionsExportFmt,I();return}if(e.target.closest("[data-sessions-replay]")){h();return}if(e.target.closest("[data-sessions-download]")){y();return}var f=e.target.closest(".admin-sessions-tr");f&&A(f.dataset.sessionId||null)}),n.addEventListener("change",function(e){var c=e.target.closest("[data-sessions-export-pii]");c&&(o.exportPii=!!c.checked)}),n.addEventListener("keydown",function(e){if(!(e.key!=="Enter"&&e.key!==" ")){var c=e.target.closest(".admin-sessions-tr");c&&(e.preventDefault(),A(c.dataset.sessionId||null))}}))}function u(){let n=document.getElementById(d);if(!n)return;let e=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";n.style.display=e?"":"none",e&&!n.dataset.active&&P(),n.dataset.active=e?"1":""}function a(){let n=document.getElementById("settings-grid");!n||document.getElementById(d)||(n.insertAdjacentHTML("beforeend",T()),b(),u())}function i(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",a),document.addEventListener("admin-route-applied",u),a())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})()});var hn=Se(()=>{(function(){"use strict";let d="sec-session-detail-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(R){return String(R).replace(/[&<>"']/g,function(v){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[v]})},o={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},w=!1,M={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function T(){let R=window.location.hash||"",v=R.indexOf("?");if(v===-1)return null;let S=R.slice(v+1);return new URLSearchParams(S).get("id")||null}function C(R){if(!R)return"\u2014";try{let v=new Date(typeof R=="number"&&R<1e12?R*1e3:R);if(isNaN(v.getTime()))return String(R);let S=U=>String(U).padStart(2,"0");return`${v.getFullYear()}-${S(v.getMonth()+1)}-${S(v.getDate())} ${S(v.getHours())}:${S(v.getMinutes())}:${S(v.getSeconds())}`}catch{return String(R)}}function L(R){if(!R||R<0)return"\u2014";let v=Math.round(Number(R)),S=Math.floor(v/3600),U=Math.floor(v%3600/60),O=v%60;return S>0?`${S}h ${U}m ${O}s`:U>0?`${U}m ${O}s`:`${O}s`}function j(R,v){if(!R||!v)return"";try{let S=Math.max(0,Math.round((new Date(R)-new Date(v))/1e3)),U=Math.floor(S/60),O=S%60;return`+${String(U).padStart(2,"0")}:${String(O).padStart(2,"0")}`}catch{return""}}function E(R){let v=Number(R);return isNaN(v)?"\u2014":v.toLocaleString()}function I(R){if(!R)return"#64748b";let v=0;for(let U=0;U<R.length;U++)v=v*31+R.charCodeAt(U)>>>0;return`hsl(${v%360}, 60%, 60%)`}function y(){return`
      <div id="${d}" class="admin-sd-page hud-page-stack lg:col-span-2">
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
    `}async function h(R){if(!R){A(ServerI18n.t("sessionDetailErrMissingId"));return}P(!0);try{let v=await fetch(`/admin/sessions/${encodeURIComponent(R)}`,{credentials:"same-origin"});if(v.status===404&&(v=await fetch(`/admin/session/archive/${encodeURIComponent(R)}`,{credentials:"same-origin"})),!v.ok)throw new Error(`HTTP ${v.status}`);let S=await v.json();o.session=S.session||null,o.records=S.records||[],o.density=S.density||[],P(!1),i(),q()}catch(v){P(!1),A(ServerI18n.t("sessionDetailErrLoadFailed",{msg:v.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function q(){if(o.sessionId)try{let R=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(o.sessionId)}`,{credentials:"same-origin"});if(!R.ok)return;let v=await R.json();o.annotations=Array.isArray(v.annotations)?v.annotations:[],t()}catch{}}function _(){let R=o.session;if(!R)return 0;if(R.duration_s)return Math.round(R.duration_s*1e3);if(R.duration)return Math.round(R.duration*1e3);let v=R.started_at||R.start_time,S=R.ended_at||R.end_time;if(v&&S)try{return Math.max(0,new Date(S)-new Date(v))}catch{return 0}return o.density&&o.density.length?o.density.length*60*1e3:0}function x(R){let v=Date.parse(R||0);if(Number.isNaN(v))return"\u2014";let S=new Date(v),U=O=>String(O).padStart(2,"0");return`${U(S.getHours())}:${U(S.getMinutes())}:${U(S.getSeconds())}`}function $(R){let v=Math.floor(R/1e3),S=Math.floor(v/3600),U=Math.floor(v%3600/60),O=v%60,W=Z=>String(Z).padStart(2,"0");return S>0?`${W(S)}:${W(U)}:${W(O)}`:`${W(U)}:${W(O)}`}function P(R){o.loading=R;let v=document.querySelector("[data-sd-loading]"),S=document.querySelector("[data-sd-error]");v&&(v.hidden=!R),S&&R&&(S.hidden=!0);let U=document.querySelector("[data-sd-timeline-wrap]");if(U&&window.AdminSkeletons){let O=U.querySelector("[data-sd-timeline-skel]");R?(U.hidden=!1,O||(O=window.AdminSkeletons.chart(),O.setAttribute("data-sd-timeline-skel","1"),U.appendChild(O))):O&&O.remove()}}function A(R){o.error=R;let v=document.querySelector("[data-sd-error]"),S=document.querySelector("[data-sd-error-msg]");v&&(v.hidden=!1),S&&(S.textContent=R),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(U){let O=document.querySelector(`[${U}]`);O&&(O.hidden=!0)})}function k(){return(o.session&&Array.isArray(o.session.questions)?o.session.questions.slice():[]).sort(function(v,S){return(S.votes||0)+(S.copies||0)-((v.votes||0)+(v.copies||0))})}function m(){let R=o.session||{},v=Array.isArray(R.polls)?R.polls:[],S=document.querySelector("[data-sd-polls]"),U=document.querySelector("[data-sd-polls-list]");S&&U&&(S.hidden=v.length===0,U.innerHTML=v.map(function(re){return(re.questions||[]).map(function(me){let ge=me.total_votes||0,Le=Math.max.apply(null,(me.options||[]).map(function(xe){return xe.count||0}).concat([0]));return'<div class="admin-sd-poll"><div class="admin-sd-poll-q">'+p(me.text||"")+'<span class="admin-sd-poll-total">'+p(ServerI18n.t("sessionDetailPollVotes",{n:ge}))+"</span></div>"+(me.options||[]).map(function(xe){let Me=ge?Math.round((xe.count||0)*100/ge):0;return'<div class="admin-sd-poll-opt'+(ge&&(xe.count||0)===Le?" is-lead":"")+'"><span class="admin-sd-poll-key">'+p(xe.key||"")+'</span><span class="admin-sd-poll-text">'+p(xe.text||"")+'</span><span class="admin-sd-poll-bar" aria-hidden="true"><span style="width:'+Me+'%"></span></span><span class="admin-sd-poll-num">'+(xe.count||0)+'<span class="admin-sd-poll-pct">'+Me+"%</span></span></div>"}).join("")+"</div>"}).join("")}).join(""));let O=k(),W=document.querySelector("[data-sd-questions]"),Z=document.querySelector("[data-sd-questions-list]"),ne=document.querySelector("[data-sd-questions-title]");W&&Z&&(W.hidden=O.length===0,ne&&(ne.textContent=ServerI18n.t("sessionDetailQuestionsTitle",{n:O.length})),Z.innerHTML=O.map(function(re){let me=[ServerI18n.t("sessionDetailQuestionAsked",{n:re.copies||1})];return re.votes&&me.push(ServerI18n.t("sessionDetailQuestionVotes",{n:re.votes})),re.state==="answered"&&me.push(ServerI18n.t("sessionDetailQuestionAnswered")),'<li class="admin-sd-qa'+(re.state==="answered"?" is-answered":"")+'"><span class="admin-sd-qa-text">'+p(re.text||"")+'</span><span class="admin-sd-qa-meta">'+me.map(function(ge){return"<span>"+p(ge)+"</span>"}).join("")+"</span></li>"}).join(""))}function b(R,v){let S=window.AdminUtils&&window.AdminUtils.csvCell||function(W){let Z=String(W??"");return/[",\n]/.test(Z)?'"'+Z.replace(/"/g,'""')+'"':Z},U="\uFEFF"+v.map(function(W){return W.map(S).join(",")}).join(`
`),O=document.createElement("a");O.href=URL.createObjectURL(new Blob([U],{type:"text/csv;charset=utf-8"})),O.download=R,document.body.appendChild(O),O.click(),O.remove(),setTimeout(function(){URL.revokeObjectURL(O.href)},1e3)}function u(){let R=o.session||{},v=[["poll","question","key","option","votes","percent"]];(R.polls||[]).forEach(function(S,U){(S.questions||[]).forEach(function(O){(O.options||[]).forEach(function(W){let Z=O.total_votes?Math.round((W.count||0)*100/O.total_votes):0;v.push([U+1,O.text,W.key,W.text,W.count||0,Z])})})}),b((R.id||"session")+"-polls.csv",v)}function a(){let R=o.session||{},v=[["question","asked","upvotes","state","source"]];k().forEach(function(S){v.push([S.text,S.copies||1,S.votes||0,S.state||"",S.source||""])}),b((R.id||"session")+"-questions.csv",v)}function i(){n(),e(),m(),c(),f(),t();let R=document.querySelector("[data-sd-error]");R&&(R.hidden=!0)}function n(){let R=o.session,v=document.querySelector("[data-sd-session-header]");if(!v)return;v.hidden=!1;let S=document.querySelector("[data-sd-session-id]"),U=document.querySelector("[data-sd-meta-start]"),O=document.querySelector("[data-sd-meta-duration]"),W=document.querySelector("[data-sd-title]"),Z=R&&(R.session_id||R.id)||o.sessionId||"\u2014";S&&(S.textContent=R&&R.name||Z),U&&(U.textContent=C(R&&(R.started_at||R.start_time))),O&&(O.textContent=L(R&&(R.duration_s||R.duration))),W&&(W.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(Z).slice(-8)}))}function e(){let R=o.session;if(!R)return;let v=document.querySelector("[data-sd-kpis]");v&&(v.hidden=!1);let S=function(Z,ne,re){let me=document.querySelector(`[data-sd-stat="${Z}"]`);me&&(me.textContent=ne);let ge=document.querySelector(`[data-sd-stat-sub="${Z}"]`);ge&&(ge.textContent=re||"")};S("msg_count",E(R.msg_count)),S("viewer_count",E(R.viewer_count));let U=Array.isArray(o.density)?o.density:[];if(U.length){let Z=0,ne=0;U.forEach(function(ge,Le){ge>Z&&(Z=ge,ne=Le)});let re=Date.parse(R.started_at||R.start_time||0),me="";if(!Number.isNaN(re)){let ge=new Date(re+ne*6e4),Le=xe=>String(xe).padStart(2,"0");me=`${Le(ge.getHours())}:${Le(ge.getMinutes())}`}S("peak",E(Z),me)}else S("peak","\u2014","");let O=Number(R.blocked_count)||0;S("blocked",E(O));let W=document.querySelector("[data-sd-blocked-btn]");W&&(W.textContent=ServerI18n.t("sessionDetailStatBlocked")+(O?" "+O:""),W.disabled=O===0)}function c(){let R=document.querySelector("[data-sd-timeline-wrap]"),v=document.querySelector("[data-sd-timeline]"),S=document.querySelector("[data-sd-timeline-axis]"),U=document.querySelector("[data-sd-peak-label]");if(!R||!v||!S)return;let O=o.density;if(!O||O.length===0){R.hidden=!0;return}R.hidden=!1;let W=Math.max(1,...O),Z=0;O.forEach(function(xe,Me){xe>O[Z]&&(Z=Me)});let ne=O.map(function(xe,Me){let X=Math.max(2,Math.round(xe/W*100));return`<div class="admin-sd-bar${Me===Z?" is-peak":""}" style="height:${X}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:xe,minute:Me+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:xe})}"></div>`}).join("");v.innerHTML=ne;let re=o.session,me=C(re&&(re.started_at||re.start_time)).slice(11,16)||"00:00",ge=C(re&&(re.ended_at||re.end_time)).slice(11,16)||"",Le=O.length>2?`+${Math.round(O.length/2)}min`:"";S.innerHTML=`
      <span class="admin-sd-axis-label">${p(me)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${p(Le)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${p(ge)}</span>
    `,U&&(U.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:O[Z],minute:Z}))}function r(){let R=(o.msgQuery||"").trim().toLowerCase();return o.records.filter(function(v){let S=(v.status||"shown")==="blocked";return o.msgFilter==="blocked"&&!S?!1:R?String(v.text||"").toLowerCase().indexOf(R)!==-1||String(v.nickname||"").toLowerCase().indexOf(R)!==-1:!0})}function f(){let R=document.querySelector("[data-sd-msgs-wrap]"),v=document.querySelector("[data-sd-msgs-list]");if(!R||!v)return;if(!o.records.length){R.hidden=!0;return}R.hidden=!1;let S=r().slice(0,300);if(!S.length){v.innerHTML='<div class="admin-sd-msgs-empty">'+p(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}v.innerHTML=S.map(function(U){let O=(U.status||"shown")==="blocked",W=I(U.fingerprint||U.fp||""),Z=x(U.timestamp||U.created_at),ne=String(U.nickname||"").trim();return`
        <div class="admin-sd-msg-row${O?" is-blocked":""}">
          <span class="admin-sd-msg-time">${p(Z)}</span>
          <span class="admin-sd-msg-dot" style="background:${W}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${p(U.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${p(ServerI18n.t("deliveryStatus_"+(U.status||"shown")))}
            ${U.delivery_reason?`<span class="admin-sd-msg-rule">${p(ServerI18n.t("deliveryReason_"+U.delivery_reason))}</span>`:""}
            ${O&&U.blockedBy?`<span class="admin-sd-msg-rule">${p(ServerI18n.t("sessionDetailBlockedBy",{rule:U.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${p(ne||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function t(){let R=o.annotations||[],v=_(),S=document.querySelector("[data-sd-ann-count]");S&&(S.textContent=R.length?ServerI18n.t("sessionDetailAnnCount",{n:R.length}):"");let U=document.querySelector("[data-sd-ann-layer]");U&&(!v||R.length===0?U.innerHTML="":U.innerHTML=R.map(function(Z){let ne=M[Z.label]||M.note,re=Math.min(100,Math.max(0,Z.ts_ms/v*100)),me=Z.id===o.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${ne.shape}${me?" is-active":""}"
              data-sd-ann-marker="${p(Z.id)}"
              style="left:${re.toFixed(2)}%;--ann-color:${ne.color}"
              title="${p(window.AdminUtils.joinList([ne.label,$(Z.ts_ms)]))}"
              aria-label="${p(ne.label)} at ${$(Z.ts_ms)}: ${p(Z.note||"")}">
              ${ne.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${me?`<span class="admin-sd-ann-tip"><span style="color:${ne.color}">${ne.icon}</span> ${p((Z.note||"").slice(0,40))}${(Z.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let O=document.querySelector("[data-sd-ann-legend]");O&&(O.innerHTML=Object.keys(M).map(function(Z){let ne=M[Z],re=ne.shape==="square"?"2px":ne.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${ne.color};border-radius:${re}"></span>
          <span class="admin-sd-ann-legend-label">${ne.label}</span>
        </span>`}).join(""));let W=document.querySelector("[data-sd-ann-list]");if(W){if(R.length===0){W.innerHTML="";let Z=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});Z.dataset.emptyKind="session-annotations",W.appendChild(Z);return}W.innerHTML=R.map(function(Z){let ne=M[Z.label]||M.note,re=Z.id===o.activeAnnId,ge=(Z.note||"").length>80?(Z.note||"").slice(0,80)+"\u2026":Z.note||"";return`
        <div class="admin-sd-ann-row${re?" is-active":""}" data-sd-ann-row="${p(Z.id)}">
          <span class="admin-sd-ann-ts" style="color:${ne.color}">${$(Z.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${ne.color}">${ne.icon} ${ne.label}</span>
          <span class="admin-sd-ann-note">${p(ge)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${p(Z.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function s(R){if(!o.sessionId)return;let v=window.HudConfirm;if(!v){let re=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:$(R)}),"");re!=null&&re.trim()&&l(R,"note",re.trim());return}let U="highlight",O="",W=document.createElement("div");W.className="admin-sd-ann-modal-body",W.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${$(R)}</div>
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
        <div class="admin-ui-monolabel">${ServerI18n.t("uiNote")}${ServerI18n.t("uiListSep")}${ServerI18n.t("sessionDetailSecNote")}</div>
        <textarea class="admin-sd-ann-modal-note" data-ann-modal-note
          placeholder="${ServerI18n.t("sessionDetailNotePlaceholder")}" maxlength="280"></textarea>
        <div class="admin-sd-ann-modal-counter" data-ann-modal-counter>0 / 280</div>
      </div>`,W.addEventListener("click",function(re){let me=re.target.closest("[data-ann-label]");me&&(U=me.dataset.annLabel,W.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(ge){ge.classList.toggle("is-active",ge===me)}))});let Z=W.querySelector("[data-ann-modal-note]"),ne=W.querySelector("[data-ann-modal-counter]");Z.addEventListener("input",function(){O=Z.value,ne.textContent=`${O.length} / 280`}),setTimeout(function(){Z&&Z.focus()},50),v.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:W,width:460}).then(function(re){re&&l(R,U,Z.value.trim())})}async function l(R,v,S){if(o.sessionId)try{let U=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:o.sessionId,ts_ms:Math.max(0,Math.round(R)),label:v||"note",note:S||""})});if(!U.ok)throw new Error(`HTTP ${U.status}`);let O=await U.json();O.annotation&&(o.annotations.push(O.annotation),o.annotations.sort(function(W,Z){return W.ts_ms-Z.ts_ms}),o.activeAnnId=O.annotation.id,t(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(U){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:U.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function g(R){if(R)try{let v=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(R)}`,{method:"DELETE",credentials:"same-origin"});if(!v.ok)throw new Error(`HTTP ${v.status}`);o.annotations=o.annotations.filter(function(S){return S.id!==R}),o.activeAnnId===R&&(o.activeAnnId=null),t(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(v){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:v.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function F(R){let v=document.querySelector("[data-sd-timeline-inner]"),S=document.querySelector("[data-sd-ann-hover]");if(!v||!S)return;let U=v.getBoundingClientRect();if(!U.width)return;let O=R.clientX-U.left,W=Math.min(1,Math.max(0,O/U.width)),Z=_();if(!Z){S.hidden=!0;return}let ne=Math.round(W*Z);o.hoverTsMs=ne,S.hidden=!1,S.style.left=`${(W*100).toFixed(2)}%`,S.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:$(ne)})}function B(){let R=document.querySelector("[data-sd-ann-hover]");R&&(R.hidden=!0),o.hoverTsMs=null}function N(R){if(R.target.closest("[data-sd-ann-marker]"))return;let v=document.querySelector("[data-sd-timeline-inner]");if(!v)return;let S=v.getBoundingClientRect();if(!S.width)return;let U=R.clientX-S.left,O=Math.min(1,Math.max(0,U/S.width)),W=_();W&&s(Math.round(O*W))}async function K(){if(o.sessionId)try{let R=o.records.slice(0,500);if(!R.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let v=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:R,speedMultiplier:1})});if(v.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!v.ok)throw new Error("HTTP "+v.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function J(R,v){if(R==="export-polls")u();else if(R==="export-questions")a();else if(R==="back")window.location.hash="#/history/sessions";else if(R==="retry")o.sessionId&&h(o.sessionId);else if(R==="export"){if(!o.sessionId)return;window.location.hash="#/history/sessions?export="+encodeURIComponent(o.sessionId)}else if(R==="replay")K();else if(R==="add-annotation"){let S=_(),U=o.hoverTsMs!=null?o.hoverTsMs:Math.round(S/2);s(U)}}function se(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let v=T();if(!v){o.sessionId=null,A(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}o.sessionId=v,h(v)}function G(){let R=document.getElementById("settings-grid");if(!R)return;let v=document.getElementById(d);v||(R.insertAdjacentHTML("beforeend",y()),v=document.getElementById(d),t()),v&&v.dataset.sdBound!=="1"&&(v.dataset.sdBound="1",v.addEventListener("click",function(S){let U=S.target.closest("[data-sd-ann-del]");if(U){S.stopPropagation(),g(U.dataset.sdAnnDel);return}let O=S.target.closest("[data-sd-ann-marker]");if(O){S.stopPropagation(),o.activeAnnId=O.dataset.sdAnnMarker,t();let me=document.querySelector(`[data-sd-ann-row="${o.activeAnnId}"]`);me&&me.scrollIntoView&&me.scrollIntoView({block:"nearest",behavior:"smooth"});return}let W=S.target.closest("[data-sd-ann-row]");if(W){o.activeAnnId=W.dataset.sdAnnRow,t();return}if(S.target.closest("[data-sd-timeline-inner]")){N(S);return}let ne=S.target.closest("[data-sd-action]");if(ne){S.preventDefault(),J(ne.dataset.sdAction,ne);return}let re=S.target.closest("[data-sd-filter]");re&&(o.msgFilter=re.dataset.sdFilter,v.querySelectorAll("[data-sd-filter]").forEach(function(me){me.classList.toggle("is-active",me===re)}),f())}),v.addEventListener("input",function(S){let U=S.target.closest("[data-sd-search]");U&&(o.msgQuery=U.value||"",f())}),v.addEventListener("mousemove",function(S){S.target.closest("[data-sd-timeline-inner]")&&F(S)}),v.addEventListener("mouseleave",function(S){S.target.closest&&S.target.closest("[data-sd-timeline-inner]")&&B()},!0)),o.sessionId=T(),o.sessionId?h(o.sessionId):A(ServerI18n.t("sessionDetailErrNoSessionSelected")),w||(w=!0,window.addEventListener("hashchange",se))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(d)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&G()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let v=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(d)&&v.indexOf("/session-detail")!==-1&&G(),window.addEventListener("admin-route-changed",function(S){(S&&S.detail&&S.detail.route)==="session-detail"&&G()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&G()})})})()});var yn=Se(()=>{(function(){"use strict";let d="sec-search-overview";var p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},o=20,w={query:"",scope:"session",blockedOnly:!1,who:"",shown:o,results:[],url:"",total:0,loading:!1,searched:!1},M=0;function T(){return'<div id="'+d+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+p(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+p(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+p(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+p(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+p(ServerI18n.t("searchWhoAria"))+'"><option value="">'+p(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+p(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+p(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function C(a){if(!a)return 200;for(var i=0,n=0;n<Math.min(a.length,6);n++)i=i*31+a.charCodeAt(n)&65535;return i%360}function L(a,i){if(!i||!a)return p(a||"");var n=p(a),e=p(i);try{var c=new RegExp("("+e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return n.replace(c,'<mark class="admin-search-hit">$1</mark>')}catch{return n}}function j(a){if(!a)return"\u2014";try{var i=new Date(a);return i.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return a}}function E(){var a=w.results;return w.blockedOnly&&(a=a.filter(function(i){return(i.status||"shown")==="blocked"})),w.who&&(a=a.filter(function(i){return(i.nickname||"")===w.who})),a}function I(){var a=document.getElementById("admin-search-count");if(a){if(!w.searched||!w.query.trim()){a.textContent="";return}a.textContent=ServerI18n.t("searchResultCount",{n:E().length})}}function y(){var a=document.querySelector("[data-search-who]");if(a){var i=[];w.results.forEach(function(e){var c=(e.nickname||"").trim();c&&i.indexOf(c)===-1&&i.push(c)}),i.sort();var n=w.who;a.innerHTML='<option value="">'+p(ServerI18n.t("searchWhoAnyone"))+"</option>"+i.map(function(e){return'<option value="'+p(e)+'"'+(e===n?" selected":"")+">"+p(e)+"</option>"}).join("")}}function h(){var a=document.getElementById("admin-search-results"),i=document.getElementById("admin-search-empty-state"),n=document.getElementById("admin-search-export-btn");if(a){a.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(s){s.remove()});var e=function(s){i&&(i.style.display="block",i.textContent=s),n&&(n.hidden=!0)};if(w.loading)return e(ServerI18n.t("searchSearching"));if(!w.searched)return e(ServerI18n.t("searchPromptStart"));var c=E();if(c.length===0)return e(ServerI18n.t("searchNoMatch"));i&&(i.style.display="none"),n&&(n.hidden=!1);var r=Math.min(c.length,w.shown),f=document.createDocumentFragment();if(c.slice(0,r).forEach(function(s){var l=document.createElement("div");l.className="admin-search-row",l.innerHTML='<span class="admin-search-row__ts">'+p(j(s.timestamp))+'</span><span class="admin-search-row__text">'+L(s.text||"",w.query)+'</span><span class="admin-search-row__nick">'+p((s.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+p(ServerI18n.t("deliveryStatus_"+(s.status||"shown")))+(s.delivery_reason?"<br>"+p(ServerI18n.t("deliveryReason_"+s.delivery_reason)):"")+"</span></span>",f.appendChild(l)}),a.appendChild(f),c.length>r){var t=document.createElement("button");t.type="button",t.className="admin-search-more",t.dataset.searchMore="1",t.textContent=ServerI18n.t("searchMoreLeft",{n:c.length-r}),a.appendChild(t)}}}function q(){I(),y(),h()}async function _(){var a=w.query.trim();if(!a){w.loading=!1,w.searched=!1,w.results=[],w.total=0,q();return}w.loading=!0,q();try{var i="/admin/search?q="+encodeURIComponent(a);if(w.scope==="session"){var n=await $();n&&(i+="&since="+encodeURIComponent(n))}w.url=i;var e=Date.now(),c=await fetch(i,{credentials:"same-origin"}),r=Date.now()-e;if(!c.ok)throw new Error("HTTP "+c.status);var f=await c.json();w.results=Array.isArray(f.results)?f.results:[],w.total=typeof f.total=="number"?f.total:w.results.length,w.shown=o}catch(t){console.error("[admin-search] fetch error:",t),w.results=[],w.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:t.message||""}),!1)}finally{w.loading=!1,w.searched=!0,q()}}var x=null;async function $(){if(x!==null)return x;try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var i=await a.json();if(i.status==="live"&&i.started_at)return x=new Date(i.started_at*1e3).toISOString(),x}}catch{}return x="",""}function P(){clearTimeout(M),M=setTimeout(_,300)}function A(){if(!(!w.results.length||!w.url)){var a=document.createElement("a");a.href=w.url+"&format=csv",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}}function k(){var a=document.getElementById(d);if(a){var i=document.getElementById("admin-search-input");i&&(i.addEventListener("input",function(){w.query=i.value,P()}),i.addEventListener("keydown",function(e){e.key==="Enter"&&(clearTimeout(M),w.query=i.value,_())})),a.addEventListener("click",function(e){var c=e.target.closest("[data-search-scope]");if(c){w.scope=c.dataset.searchScope,a.querySelectorAll("[data-search-scope]").forEach(function(f){f.classList.toggle("is-active",f===c)}),w.query.trim()&&P();return}var r=e.target.closest("[data-search-blocked]");if(r){w.blockedOnly=!w.blockedOnly,r.classList.toggle("is-active",w.blockedOnly),w.shown=o,q();return}if(e.target.closest("[data-search-more]")){w.shown+=o,h();return}}),a.addEventListener("change",function(e){var c=e.target.closest("[data-search-who]");c&&(w.who=c.value||"",w.shown=o,q())});var n=document.getElementById("admin-search-export-btn");n&&n.addEventListener("click",A)}}function m(){var a=document.querySelector(".admin-dash-grid"),i=document.getElementById(d);if(!(!a||!i)){var n=a.dataset.activeLeaf||"live";i.style.display=n==="search"?"":"none"}}function b(){var a=document.getElementById("settings-grid");!a||document.getElementById(d)||(a.insertAdjacentHTML("beforeend",T()),k(),m())}function u(){if(window.DANMU_CONFIG?.session?.logged_in){var a=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(d)&&b(),m()});a.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",m),document.addEventListener("admin-panel-rendered",function(){b(),m()}),b()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})()});var bn=Se(()=>{(function(){"use strict";let d="sec-api-tokens-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(l){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[l]})},o=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],w=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],M={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function T(s){if(!s)return"\u2014";try{let l=new Date(s);if(isNaN(l.getTime()))return String(s);let g=F=>String(F).padStart(2,"0");return`${l.getFullYear()}-${g(l.getMonth()+1)}-${g(l.getDate())}`}catch{return String(s)}}function C(s){if(!s)return null;try{let l=new Date(s);if(isNaN(l.getTime()))return null;let g=F=>String(F).padStart(2,"0");return`${l.getFullYear()}-${g(l.getMonth()+1)}-${g(l.getDate())} ${g(l.getHours())}:${g(l.getMinutes())}`}catch{return null}}function L(s){let l=Number(s);return isNaN(l)?"0":l.toLocaleString()}function j(s){if(!s||s.enabled===!1)return"inactive";if(!s.expires_at)return"active";try{let l=new Date(s.expires_at).getTime(),g=Date.now();if(l<g)return"expired";if(l-g<168*3600*1e3)return"expiring"}catch{}return"active"}function E(s){if(!s)return 1/0;try{return Math.floor((Date.now()-new Date(s).getTime())/864e5)}catch{return 1/0}}function I(s){return!s||!s.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':s.map(function(l){let g="admin-ui-pill admin-at-scope-badge";return l==="admin:*"?g+=" is-danger":l.startsWith("fire:")?g+=" is-warn":l.startsWith("read:stats")?g+=" is-cyan":g+=" is-success",`<span class="${g}">${p(l)}</span>`}).join(" ")}function y(s){let l="admin-ui-dot admin-at-dot";return s==="active"?l+=" is-success":s==="expiring"?l+=" is-warn":s==="expired"?l+=" is-danger":l+=" is-muted",`<span class="${l}" aria-hidden="true"></span>`}function h(){let s=o.map(function(g){let F=g.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",N=`admin-ui-pill admin-at-scope-badge is-${g.badge==="red"?"danger":g.badge==="amber"?"warn":g.badge==="green"?"success":g.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${g.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${g.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${p(g.id)}"
          >
          <span class="${N}">${p(g.badgeTxt)}</span>
          <span class="admin-at-scope-label">${p(ServerI18n.t(g.labelKey))}</span>
          ${F}
        </label>
      `}).join(""),l=w.map(function(g){let F=g.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${g.days!==null?String(g.days):"null"}" ${F} class="sr-only">
          <span>${p(ServerI18n.t(g.labelKey))}</span>
        </label>
      `}).join("");return`
      <details id="${d}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
                    ${s}
                  </div>
                </div>

                <!-- Expiry -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("apiTokensExpiryLabel")}</div>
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
    `}async function q(){P(!0);try{let s=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!s.ok)throw new Error(`HTTP ${s.status}`);let l=await s.json();M.tokens=l.tokens||l||[],k()}catch(s){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:s.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{P(!1)}}async function _(s){M.creating=!0,A(!0),i();try{let l=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!l.ok){let B=await l.json().catch(()=>({}));throw new Error(B.error||B.message||`HTTP ${l.status}`)}let g=await l.json(),F=g.token||g.raw_token||g.access_token||null;M.newTokenRaw=F,m(F),u(),await q(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(l){a(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:l.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:l.message||""}),!1)}finally{M.creating=!1,A(!1)}}async function x(s,l){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${p(l||s)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let F=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(s)}`,{method:"DELETE"});if(!F.ok){let B=await F.json().catch(()=>({}));throw new Error(B.error||B.message||`HTTP ${F.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await q()}catch(F){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:F.message||""}),!1)}}async function $(s,l){try{let g=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(s)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:l})});if(!g.ok){let F=await g.json().catch(()=>({}));throw new Error(F.error||F.message||`HTTP ${g.status}`)}window.showToast&&window.showToast(l?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await q()}catch(g){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:g.message||""}),!1)}}function P(s){let l=document.querySelector("[data-at-list-loading]");l&&(l.hidden=!s)}function A(s){let l=document.getElementById("adminAtSubmitBtn");l&&(l.disabled=s,l.textContent=s?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function k(){let s=M.tokens,l=document.querySelector("[data-at-empty]"),g=document.querySelector("[data-at-table-wrap]"),F=document.querySelector("[data-at-tbody]");if(!(!l||!g||!F)){if(!s||s.length===0){if(!l.firstElementChild&&window.AdminEmpty){let B=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});B.dataset.emptyKind="api-tokens",l.appendChild(B)}l.hidden=!1,g.hidden=!0;return}l.hidden=!0,g.hidden=!1,F.innerHTML=s.map(function(B){let N=j(B),K=y(N),J=B.scopes||B.scope||[],se=Array.isArray(J)?J:String(J).split(",").map(O=>O.trim()).filter(Boolean),R=E(B.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",v=N==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",S=N==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",U=B.last_used_at?`${C(B.last_used_at)||T(B.last_used_at)}<br><span class="admin-at-ip">${p(B.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${p(B.id||B.token_id||"")}">
          <td class="admin-at-td-label">
            ${K}
            <span class="admin-at-label-text">${p(B.label||B.name||"\u2014")}</span>
            ${R}${v}${S}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${p(B.prefix||B.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${I(se)}</div>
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
      `}).join("")}}function m(s){let l=document.getElementById("adminAtSuccessBanner"),g=document.getElementById("adminAtTokenDisplay"),F=document.getElementById("adminAtCreateForm");l&&(l.hidden=!1),g&&s&&(g.value=s),F&&(F.style.opacity="0.5"),l&&l.scrollIntoView({behavior:"smooth",block:"nearest"})}function b(){let s=document.getElementById("adminAtSuccessBanner"),l=document.getElementById("adminAtCreateForm");s&&(s.hidden=!0),l&&(l.style.opacity=""),M.newTokenRaw=null}function u(){let s=document.getElementById("adminAtCreateForm");s&&s.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(F){F.classList.remove("is-active")});let l=document.querySelector("input[name='adminAtExpiry'][value='90']");if(l){l.checked=!0;let F=l.closest(".admin-at-expiry-btn");F&&F.classList.add("is-active")}let g=document.getElementById("adminAtAdminWarn");g&&(g.hidden=!0),i()}function a(s){let l=document.getElementById("adminAtFormError");l&&(l.hidden=!1,l.textContent=s)}function i(){let s=document.getElementById("adminAtFormError");s&&(s.hidden=!0,s.textContent="")}function n(){let s=document.getElementById("adminAtLabel"),l=s?s.value.trim():"",g=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(K){g.push(K.value)});let F=document.querySelector("input[name='adminAtExpiry']:checked"),B=F?F.value:"90",N=B==="null"?null:parseInt(B,10);return{label:l,scopes:g,expiry_days:N}}function e(s){return s.label?s.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!s.scopes||s.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function c(s){if(s.preventDefault(),M.creating)return;i();let l=n(),g=e(l);if(g){a(g);return}_(l)}function r(){let s=M.newTokenRaw;if(!s)return;let l=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(s,ServerI18n.t("apiTokensToastCopied")).then(function(g){!g||!l||(l.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){l.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function f(){let s=document.getElementById(d);if(!s)return;s.addEventListener("click",function(B){let N=B.target.closest("[data-at-action]");if(N){let J=N.dataset.atAction;if(J==="revoke"){let se=N.dataset.tokenId,G=N.dataset.tokenLabel;x(se,G)}else if(J==="toggle"){let se=N.dataset.tokenId,G=N.dataset.tokenEnabled==="1";$(se,!G)}else J==="copy-token"&&r();return}let K=B.target.closest(".admin-at-expiry-btn");K&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(J){J.classList.remove("is-active")}),K.classList.add("is-active"))});let l=document.getElementById("adminAtScope_admin__");l&&l.addEventListener("change",function(){let B=document.getElementById("adminAtAdminWarn");B&&(B.hidden=!l.checked)});let g=document.getElementById("adminAtCreateForm");g&&g.addEventListener("submit",c);let F=document.querySelector("input[name='adminAtExpiry'][value='90']");if(F){let B=F.closest(".admin-at-expiry-btn");B&&B.classList.add("is-active")}}function t(){let s=document.getElementById("settings-grid");if(!s||document.getElementById(d))return;s.insertAdjacentHTML("beforeend",h()),f();let l=document.getElementById(d);l.addEventListener("toggle",()=>{l.open&&q()})}document.addEventListener("admin-route-mount",({detail:s})=>{s.route==="system"&&s.leaf==="integrations"&&t()})})()});var wn=Se(()=>{(function(){"use strict";let d="sec-wcag-overview",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(u){return String(u).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})};function o(u){let a=u.replace(/^#/,""),i=a.length===3?a.split("").map(function(n){return n+n}).join(""):a;return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}function w(u){return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)}function M(u){let a=o(u);return .2126*w(a[0])+.7152*w(a[1])+.0722*w(a[2])}function T(u,a){let i=M(u),n=M(a),e=Math.max(i,n),c=Math.min(i,n);return(e+.05)/(c+.05)}function C(u){return u>=7?"AAA":u>=4.5?"AA":u>=3?"AA-large":"fail"}function L(u,a){let i=M(a),n=[],e=o(u);for(let c=.05;c<=.6&&n.length<3;c+=.05){let f="#"+e.map(function(s){return Math.min(1,s+c)}).map(function(s){return Math.round(s*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),t=T(f,a);t>=4.5&&n.push({hex:f,ratio:t})}return n}let j=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],E={fg:"#FB7185",bg:"#000000"},I="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",y={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function h(){let u=j.filter(function(n){return C(T(n.fg,n.bg))!=="fail"}).length,a=j.length-u,i=Math.round(u/j.length*100);return`
      <div id="${d}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${q("PASS AA+",u,ServerI18n.t("wcagStatPassLabel"))}
              ${q("BELOW AA",a,ServerI18n.t("wcagStatFailLabel"))}
              ${q("PAIRS",j.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${q("PASS RATE",i+"%",ServerI18n.t("wcagStatRateLabel"))}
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
              ${j.map(function(n,e){return _(n,e)}).join("")}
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
      </div>`}function q(u,a,i){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${p(String(a))}</span>
        <span class="hud-stat-tile-label">${p(i)}</span>
      </div>`}function _(u,a){let i=T(u.fg,u.bg),n=C(i),e=y[n],c=ServerI18n.t(u.nameKey),r=e.labelKey?ServerI18n.t(e.labelKey):e.label,f=n==="fail"?ServerI18n.t("wcagWarnFail"):n==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${I}"
        data-wcag-pair-idx="${a}" role="button" tabindex="0"
        aria-label="${p(ServerI18n.t("wcagPairAriaLabel",{name:c,ratio:i.toFixed(2),level:r.slice(2)}))}">
        <span class="admin-wcag-pair-name">${p(c)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${p(u.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${p(u.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${p(u.fg)}">${p(u.fg)} / ${p(u.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${i.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${e.mod}">${r}</span>
        ${f?`<span class="admin-wcag-warn">\u26A0 ${f}</span>`:""}
      </div>`}function x(){let u=T(E.fg,E.bg),a=C(u),i=y[a],n=i.labelKey?ServerI18n.t(i.labelKey):i.label,e=L(E.fg,E.bg);return`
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
          <span class="hud-stat-tile-value">${u.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${n}</span>
      </div>

      <div class="admin-wcag-levels">
        ${P(ServerI18n.t("wcagCheckAANormal"),u>=4.5)}
        ${P(ServerI18n.t("wcagCheckAALarge"),u>=3)}
        ${P(ServerI18n.t("wcagCheckAAANormal"),u>=7)}
        ${P(ServerI18n.t("wcagCheckAAALarge"),u>=4.5)}
      </div>

      ${e.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${e.map(function(c){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${p(c.hex)}"
                title="${p(ServerI18n.t("wcagSuggApplyTitle",{ratio:c.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${p(E.bg)};color:${p(c.hex)}">${p(c.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${c.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function $(u,a,i){let n="wcag-tester-"+i;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${n}">${p(u)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${p(a)}"></span>
          <input type="text" id="${n}" class="admin-ui-input" data-wcag-tester-${i}
            aria-label="${p(ServerI18n.t("wcagHexAria",{label:u}))}"
            value="${p(a)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function P(u,a){return`<div class="admin-wcag-level ${a?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${a?"\u2713":"\u2717"}</span>
      <span>${p(u)}</span>
    </div>`}function A(){let u=document.getElementById(d);u&&(u.addEventListener("click",function(a){let i=a.target.closest("[data-wcag-pair-idx]");if(i){k(i);return}let n=a.target.closest("[data-wcag-sugg]");n&&(E.fg=n.dataset.wcagSugg,m())}),u.addEventListener("keydown",function(a){if(a.key!=="Enter"&&a.key!==" "&&a.key!=="Spacebar")return;let i=a.target.closest("[data-wcag-pair-idx]");i&&(a.preventDefault(),k(i))}),u.addEventListener("input",function(a){let i=a.target.closest("[data-wcag-tester-fg]"),n=a.target.closest("[data-wcag-tester-bg]");i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(E.fg=i.value.toUpperCase(),m()),n&&/^#[0-9A-Fa-f]{6}$/.test(n.value)&&(E.bg=n.value.toUpperCase(),m())}))}function k(u){let a=j[parseInt(u.dataset.wcagPairIdx,10)];a&&(E.fg=a.fg,E.bg=a.bg,m())}function m(){let u=document.querySelector("[data-wcag-tester]");u&&(u.innerHTML=x())}function b(){let u=document.getElementById("settings-grid");!u||document.getElementById(d)||(u.insertAdjacentHTML("beforeend",h()),A())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(d)&&b()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(d)&&b()})})()});var Sn=Se(()=>{(function(){"use strict";let d="danmu.onboarding.done",p="admin-onboarding-root",M=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],T=0,C=!1,L=null;window.AdminOnboarding={start:h,isDone:function(){try{return!!localStorage.getItem(d)}catch{return!1}},reset:function(){try{localStorage.removeItem(d)}catch{}}};let j=new Set(["live"]);function E(){if(C||window.AdminOnboarding.isDone()||!j.has(I()))return;let u=()=>!!document.querySelector(".admin-session-banner-live");u()||setTimeout(()=>{if(C||window.AdminOnboarding.isDone()||u()||!j.has(I())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let a=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(a).some(i=>i.getClientRects().length)||h()},1200)}function I(){let u=document.querySelector(".admin-dash-grid");return u&&u.dataset.activeRoute||"live"}function y(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&h()}function h(){C||(L=document.activeElement,C=!0,T=0,P())}function q(u){if(!C)return;C=!1,document.body.removeEventListener("click",x),document.removeEventListener("keydown",$),window.removeEventListener("resize",A);let a=document.getElementById(p);if(a&&a.remove(),L?.isConnected&&L.focus({preventScroll:!0}),L=null,u)try{localStorage.setItem(d,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function _(){T<M.length-1?(T++,A()):q(!0)}function x(u){let a=u.target.closest("[data-ob-action]");a&&(u.stopPropagation(),a.dataset.obAction==="next"?_():a.dataset.obAction==="skip"&&q(!1))}function $(u){C&&u.key==="Escape"&&(u.preventDefault(),q(!1))}function P(){let u=document.getElementById(p);u&&u.remove();let a=document.createElement("div");a.id=p,a.className="admin-ob-root",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(a),document.body.addEventListener("click",x),document.addEventListener("keydown",$),window.addEventListener("resize",A),A()}function A(){let u=document.getElementById(p);if(!u)return;let a=M[T],i=M.length,n=m(a.target),e=window.innerWidth,c=window.innerHeight,r=Math.min(360,e-32),f="";n?f='<div class="admin-ob-spot" style="left:'+(n.left-8)+"px;top:"+(n.top-8)+"px;width:"+(n.width+16)+"px;height:"+(n.height+16)+'px;"></div>':f='<div class="admin-ob-scrim"></div>';let t=(e-r)/2,s=c/2-110,l="none";if(n){let J=n.left+n.width/2;a.side==="top"?(t=J-r/2,s=n.top-16,l="bottom"):a.side==="right"?(t=n.right+16+8,s=n.top,l="left"):(t=J-r/2,s=n.bottom+16+8,l="top"),t=Math.max(16,Math.min(e-r-16,t))}let g=M.map(function(J,se){return'<span class="admin-ob-progress-item'+(se===T?" is-current":"")+'">'+(se+1)+" "+b(ServerI18n.t(J.labelKey))+"</span>"}).join(""),F=u.contains(document.activeElement)?document.activeElement.dataset.obAction:null;u.innerHTML=f+'<div class="admin-ob-bubble" data-arrow="'+l+'" style="left:'+t+"px;top:"+s+'px"><div class="admin-ob-count">'+(T+1)+" / "+i+'</div><div class="admin-ob-title">'+b(ServerI18n.t(a.titleKey))+'</div><div class="admin-ob-body">'+b(ServerI18n.t(a.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+b(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+b(ServerI18n.t(T===i-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+g+"</div></div>";let B=u.querySelector(".admin-ob-bubble");if(!B)return;B.querySelector(F==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),B.scrollHeight>c-32&&(B.style.maxHeight=c-32+"px",B.style.overflowY="auto");let K=B.offsetHeight;if(!n){B.style.top=Math.max(16,(c-K)/2)+"px";return}if(a.side==="top")B.style.top=Math.max(16,Math.min(c-16-K,n.top-16-8-K))+"px";else if(s+K>c-16){let J=n.top-16-8-K;J>=16?(B.style.top=J+"px",B.setAttribute("data-arrow","bottom")):(B.style.top=Math.max(16,c-K-16)+"px",B.setAttribute("data-arrow","none"))}k(B,n)}function k(u,a){let i=u.getAttribute("data-arrow");if(i==="none")return;let n=u.getBoundingClientRect(),e=i==="top"||i==="bottom",c=e?a.left+a.width/2-n.left:a.top+a.height/2-n.top,r=e?n.width:n.height,f=Math.max(16,Math.min(r-32,c-8));u.style.setProperty("--ob-arrow",f+"px")}function m(u){if(!u)return null;let a=document.querySelector(u);if(!a)return null;let i=a.getBoundingClientRect();return i.width<8||i.height<8||i.bottom<0||i.top>window.innerHeight?null:i}function b(u){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(u):u==null?"":String(u).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",y),y(),window.addEventListener("hashchange",function(){j.has(I())&&setTimeout(E,600)}),setTimeout(E,800))})})()});var xn=Se(()=>{var ms=ke(at()),ps=ke(it()),fs=ke(st()),vs=ke(ot()),gs=ke(rt()),hs=ke(lt()),ys=ke(dt()),bs=ke(ct()),ws=ke(ut()),Ss=ke(mt()),ks=ke(pt()),Is=ke(ft()),_s=ke(vt()),Ts=ke(gt()),Es=ke(ht()),$s=ke(yt()),xs=ke(bt()),Ls=ke(wt()),As=ke(St()),Cs=ke(kt()),Bs=ke(It()),Fs=ke(_t()),Ds=ke(Tt()),Ms=ke(Et()),Ns=ke($t()),Ps=ke(xt()),Rs=ke(Lt()),qs=ke(At()),Os=ke(Ct()),js=ke(Bt()),Hs=ke(Ft()),Us=ke(Dt()),Ks=ke(Mt()),Ws=ke(Nt()),Gs=ke(Pt()),zs=ke(Rt()),Vs=ke(qt()),Js=ke(Ot()),Ys=ke(jt()),Qs=ke(Ht()),Xs=ke(Ut()),Zs=ke(Kt()),eo=ke(Wt()),to=ke(Gt()),no=ke(zt()),ao=ke(Vt()),io=ke(Jt()),so=ke(Yt()),oo=ke(Qt()),ro=ke(Xt()),lo=ke(Zt()),co=ke(en()),uo=ke(tn()),mo=ke(nn()),po=ke(an()),fo=ke(sn()),vo=ke(on()),go=ke(rn()),ho=ke(ln()),yo=ke(dn()),bo=ke(cn()),wo=ke(un()),So=ke(mn()),ko=ke(pn()),Io=ke(fn()),_o=ke(vn()),To=ke(gn()),Eo=ke(hn()),$o=ke(yn()),xo=ke(bn()),Lo=ke(wn()),Ao=ke(Sn())});xn();})();
