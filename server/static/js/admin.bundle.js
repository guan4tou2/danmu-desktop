/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var yn=Object.create;var at=Object.defineProperty;var Sn=Object.getOwnPropertyDescriptor;var kn=Object.getOwnPropertyNames;var In=Object.getPrototypeOf,Tn=Object.prototype.hasOwnProperty;var we=(v,f)=>()=>{try{return f||v((f={exports:{}}).exports,f),f.exports}catch(l){throw f=0,l}};var _n=(v,f,l,L)=>{if(f&&typeof f=="object"||typeof f=="function")for(let F of kn(f))!Tn.call(v,F)&&F!==l&&at(v,F,{get:()=>f[F],enumerable:!(L=Sn(f,F))||L.enumerable});return v};var ye=(v,f,l)=>(l=v!=null?yn(In(v)):{},_n(f||!v||!v.__esModule?at(l,"default",{value:v,enumerable:!0}):l,v));var it=we(()=>{(function(){"use strict";var v=4,f=2500,l=3e3,L=Object.create(null);function F(){return Date.now()}function x(A,T){return(T?"ok:":"err:")+A}function W(A,T){return"var("+A+", "+T+")"}function R(A){return A?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function N(A){for(var T=Array.prototype.slice.call(A.children);T.length>v;){var I=T.shift();I&&I.parentNode&&I.parentNode.removeChild(I)}}function M(A,T){A.remaining=T,A.startedAt=F(),A.timer=setTimeout(function(){w(A)},T)}function B(A){A.timer&&(clearTimeout(A.timer),A.timer=null,A.remaining=Math.max(600,A.remaining-(F()-A.startedAt)))}function C(A){A.timer||!A.el.parentNode||M(A,A.remaining)}function w(A){clearTimeout(A.timer),A.timer=null,A.key&&L[A.key]===A&&delete L[A.key];var T=A.el;!T||!T.parentNode||(T.style.opacity="0",T.style.transform="translateX(8px)",setTimeout(function(){T.parentNode&&T.parentNode.removeChild(T)},180))}function P(A,T){var I=document.getElementById("toast-container");if(I){T=T!==!1;var H=x(String(A),T),S=L[H];if(S&&S.el.parentNode&&F()-S.startedAt<f){S.count+=1,S.countEl&&(S.countEl.textContent="\xD7"+S.count,S.countEl.hidden=!1),B(S),C(S);return}var g=T?W("--color-ink-success","#639922"):W("--color-ink-error","#e24b4a"),h=W("--color-surface","#ffffff"),u=W("--color-text-primary","#1a1a1a"),s=W("--color-border-soft","rgba(0,0,0,.12)"),e=document.createElement("div");e.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+h,"color:"+u,"border:1px solid "+s,"border-left:3px solid "+g,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var d=document.createElement("span");d.style.cssText="display:inline-flex;color:"+g+";flex:0 0 auto",d.innerHTML=R(T);var m=document.createElement("span");m.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",m.textContent=A;var b=document.createElement("span");b.hidden=!0,b.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",e.appendChild(d),e.appendChild(m),e.appendChild(b),I.appendChild(e),N(I),requestAnimationFrame(function(){e.style.opacity="1",e.style.transform="translateX(0)"});var p={key:H,el:e,countEl:b,count:1,timer:null,remaining:l,startedAt:F()};L[H]=p,M(p,l),e.addEventListener("mouseenter",function(){B(p)}),e.addEventListener("mouseleave",function(){C(p)}),e.addEventListener("focusin",function(){B(p)}),e.addEventListener("focusout",function(){C(p)})}}window.showToast=P})()});var st=we(()=>{(function(){"use strict";var v="admin-details-open-state";function f(){try{return JSON.parse(localStorage.getItem(v))||{}}catch{return{}}}function l(S){try{localStorage.setItem(v,JSON.stringify(S))}catch{}}var L={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function F(S){return S==null?"":String(S).replace(/[&<>"']/g,function(g){return L[g]})}function x(){var S=document.querySelector("script[nonce]");return S&&S.nonce||""}function W(S,g){var h=x();return"<style"+(S?' id="'+F(S)+'"':"")+(h?' nonce="'+F(h)+'"':"")+">"+(g||"")+"</style>"}var R='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',N=[],M=null;function B(S){if(!S)return!1;for(var g=S,h=null;g&&g!==document.documentElement;h=g,g=g.parentElement)if(g.style&&g.style.display==="none"||g.tagName==="DETAILS"&&!g.open&&!(h&&h.tagName==="SUMMARY"))return!1;return!!(S.offsetParent||S.getClientRects().length)}function C(){var S=document.hidden;N.forEach(function(g){var h=typeof g.el=="function"?g.el():g.el,u=!S&&B(h);if(u&&!g.timer){if(g.immediate!==!1)try{g.tick()}catch{}g.timer=setInterval(g.tick,g.intervalMs)}else!u&&g.timer&&(clearInterval(g.timer),g.timer=0)})}function w(S){var g={el:S.el,intervalMs:S.intervalMs,tick:S.tick,immediate:S.immediate,timer:0};return N.push(g),M||(M=new MutationObserver(function(){C()}),M.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",C),document.addEventListener("visibilitychange",C),document.addEventListener("admin-panel-rendered",C)),C(),function(){g.timer&&clearInterval(g.timer);var u=N.indexOf(g);u!==-1&&N.splice(u,1)}}function P(S){let g=document.createElement("textarea");g.value=S,g.setAttribute("readonly",""),g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select();let h=!1;try{h=!!document.execCommand("copy")}catch{h=!1}return document.body.removeChild(g),h}function A(S,g){let h=e=>window.ServerI18n?window.ServerI18n.t(e):e,u=e=>(window.showToast&&window.showToast(e?g||h("sohCopied"):h("sohCopyFailed"),e),e);if(!S)return Promise.resolve(u(!1));let s=navigator.clipboard;return s&&typeof s.writeText=="function"?s.writeText(S).then(()=>u(!0),()=>u(P(S))):Promise.resolve(u(P(S)))}let T=/^[=+\-@\t\r\n]/;function I(S){let g=S==null?"":String(S);return typeof S=="string"&&T.test(g)?"'"+g:g}function H(S){let g=I(S);return/[",\r\n]/.test(g)?'"'+g.replace(/"/g,'""')+'"':g}window.AdminUtils={csvCell:H,csvSafeText:I,copyText:A,DETAILS_STATE_KEY:v,loadDetailsState:f,saveDetailsState:l,escapeHtml:F,cspNonce:x,styleTag:W,closeIcon:R,pollWhileVisible:w}})()});var ot=we(()=>{(function(){"use strict";function v(f,l,L,F){let x=f.querySelector("[data-route-breadcrumb]");if(!x)return;let W=Array.from(f.querySelectorAll(".admin-dash-nav-row[data-route]")),R=W.find(I=>I.dataset.route===l)||W.find(I=>I.dataset.route===L);if(!R){x.replaceChildren(),x.hidden=!0;return}let N="",M=R.previousElementSibling;for(;M;){if(M.classList.contains("admin-dash-nav-label")){N=(M.querySelector("[data-i18n]")||M).textContent.trim();break}M=M.previousElementSibling}let C=(R.querySelector("[data-i18n]")||R.querySelector("span:nth-child(2)")||R).textContent.trim(),w=F?f.querySelector("[data-admin-tabs-host] .is-active, [data-admin-tabs-host] [aria-selected='true']"):null,P=w?(w.querySelector(".admin-tabs-btn-label")||w).textContent.trim():"",A=[N===C?"":N,C,P].filter(Boolean),T=document.createDocumentFragment();A.forEach((I,H)=>{if(H){let h=document.createElement("span");h.className="admin-dash-breadcrumb-sep",h.setAttribute("aria-hidden","true"),h.textContent="\u203A",T.appendChild(h)}let S=document.createElement("span"),g=H===A.length-1;S.className="admin-dash-breadcrumb-item"+(g?" is-current":""),g&&S.setAttribute("aria-current","page"),S.textContent=I,T.appendChild(S)}),x.replaceChildren(T),x.hidden=A.length===0}window.AdminBreadcrumb={render:v}})()});var rt=we(()=>{(function(v){"use strict";let f={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function l(P){return Array.isArray(P.sections)?P.sections:P.section?[P.section]:[]}function L(P){return!!f[P]}function F(P){return f[P]||null}let x={moderation:{filters:"blacklist",fingerprints:"bans"}},W={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function R(P,A){if(!A)return null;let T=W[P]&&W[P][A];if(T)return{tab:null,section:T};let I=f[P];if(!I)return null;let H=I.tabs.find(S=>S.folds&&S.folds[A]);return H?{tab:H.slug,section:H.folds[A]}:null}function N(P,A){let T=f[P];if(!T)return null;let I=h=>T.tabs.some(u=>u.slug===h),H=R(P,A);if(H)return H.tab;let S=x[P]?.[A];if(S&&I(S))return S;if(A&&I(A))return A;let g=v.AdminRouter?.tabMemory?.get?.(P);return g&&I(g)?g:T.defaultTab}function M(P,A,T){let I=f[P];if(!I)return null;let H=document.createElement("div");return H.className="admin-tabs-strip",H.dataset.nav=P,H.setAttribute("role","tablist"),H.setAttribute("aria-label",P+" tabs"),I.tabs.forEach(S=>{let g=document.createElement("button");g.type="button",g.className="admin-tabs-btn"+(S.slug===A?" is-active":""),g.dataset.nav=P,g.dataset.tab=S.slug,g.setAttribute("role","tab"),g.setAttribute("aria-selected",S.slug===A?"true":"false");let h=document.createElement("span");h.className="admin-tabs-btn-label",h.textContent=S.labelKey?ServerI18n.t(S.labelKey):S.label,g.appendChild(h);let u=document.createElement("span");u.className="admin-tabs-btn-count",u.dataset.tabCount=S.slug,u.textContent=B[P]&&B[P][S.slug]?B[P][S.slug]:"",g.appendChild(u),g.addEventListener("click",()=>{typeof T?.onSelect=="function"&&T.onSelect(S.slug)}),H.appendChild(g)}),H}let B={};function C(P,A,T){if(!f[P])return;B[P]=B[P]||{},B[P][A]=T==null?"":String(T);let I=document.querySelector('.admin-tabs-strip[data-nav="'+P+'"] [data-tab-count="'+A+'"]');I&&(I.textContent=B[P][A])}function w(P,A,T){let I=f[P];!I||!T||I.tabs.forEach(H=>{let S=H.slug===A,g=new Map;l(H).forEach(h=>{let u=T.querySelector("#"+h);if(!u)return;u.style.display=S?"":"none";let s=g.get(u.parentElement);S&&H.folds&&s&&s.nextElementSibling!==u&&s.after(u),g.set(u.parentElement,u)})})}v.AdminTabs={hasTabsFor:L,getConfig:F,foldFor:R,resolveActiveTab:N,renderTabStrip:M,applyTabSectionVisibility:w,setTabCount:C}})(window)});var lt=we(()=>{(function(v,f){"use strict";let l="data-quick-action-host",L="admin-quick-action-bar";function F(M){if(M?.host instanceof HTMLElement)return M.host;let B=f.querySelector(".admin-dash-main");if(!B)return f.body;let C=B.querySelector(`[${l}]`);if(!C){C=f.createElement("div"),C.setAttribute(l,"");let w=B.querySelector(".admin-dash-topbar"),A=B.querySelector("[data-admin-tabs-host]")||w;A&&A.parentNode?A.insertAdjacentElement("afterend",C):B.prepend(C)}return C}function x(M,B){typeof v.showToast=="function"&&v.showToast(M,B!==!1)}function W({label:M,undoLabel:B,onUndo:C,windowMs:w}){let P=F(),A=P.querySelector("."+L);A&&A.remove();let T=f.createElement("div");T.className=L,T.setAttribute("role","status"),T.setAttribute("aria-live","polite");let I=f.createElement("span");I.className=L+"-text",I.textContent="\u2713 "+M,T.appendChild(I);let H=f.createElement("button");H.type="button",H.className=L+"-undo",H.textContent="\u21B6 "+(B||ServerI18n.t("qaUndoLabel")),T.appendChild(H);let S=()=>{T.classList.add("is-leaving"),setTimeout(()=>T.remove(),200)},g=setTimeout(S,w||5e3);return H.addEventListener("click",async()=>{clearTimeout(g),H.disabled=!0,H.textContent=ServerI18n.t("qaUndoing");try{await C(),x(ServerI18n.t("qaUndone"),!0)}catch(h){x(ServerI18n.t("qaUndoFailed",{msg:h?.message||String(h)}),!1)}finally{S()}}),P.appendChild(T),requestAnimationFrame(()=>T.classList.add("is-entering")),T}function R(M){if(!M||typeof M!="object")return;let B=M.label||ServerI18n.t("qaDone");M.toast!==!1&&x(B,!0),M.undo&&typeof M.undo.run=="function"&&W({label:B,undoLabel:M.undo.label,onUndo:M.undo.run,windowMs:M.undo.window})}function N(){f.querySelectorAll("."+L).forEach(M=>M.remove())}v.AdminQuickAction={fire:R,dismissAll:N}})(window,document)});var dt=we(()=>{(function(){"use strict";let v="admin-hud-modal-root",f=null,l=null,L='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function F(){let N=document.getElementById(v);return N?Array.prototype.slice.call(N.querySelectorAll(L)).filter(M=>M.offsetParent!==null||M===document.activeElement):[]}function x(N){let M=document.getElementById(v);if(M&&M.remove(),f&&(f(N),f=null),document.removeEventListener("keydown",W),l&&typeof l.focus=="function")try{l.focus()}catch{}l=null}function W(N){if(N.key==="Escape"){N.preventDefault(),x(!1);return}if(N.key==="Tab"){let M=F();if(!M.length){N.preventDefault();return}let B=M[0],C=M[M.length-1],w=document.activeElement;N.shiftKey?(w===B||!M.includes(w))&&(N.preventDefault(),C.focus()):(w===C||!M.includes(w))&&(N.preventDefault(),B.focus())}}function R(N){return new Promise(M=>{f&&x(!1),f=M,l=document.activeElement;let{icon:B="\u26A0",title:C=ServerI18n.t("hudConfirmTitle"),subtitle:w="",severity:P="warn",body:A="",titleText:T,bodyText:I,confirmLabel:H=ServerI18n.t("hudConfirmLabel"),cancelLabel:S=ServerI18n.t("cancel"),width:g=480}=N||{},h=document.createElement("div");h.id=v,h.className=`admin-hud-modal admin-hud-modal--${P}`,h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.setAttribute("aria-labelledby","admin-hud-modal-title");let u=w?`<div class="admin-hud-modal__subtitle">${w}</div>`:"",s=typeof A=="string"?A:"",e=typeof A!="string"&&A&&A.nodeType;if(h.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${g}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${B}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${C}</div>
              ${u}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${s}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${S}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${H}</button>
          </div>
        </div>`,T!=null){let m=h.querySelector(".admin-hud-modal__title");m&&(m.textContent=String(T))}if(I!=null){let m=h.querySelector("[data-modal-body]");m&&(m.textContent=String(I))}if(e){let m=h.querySelector("[data-modal-body]");m.innerHTML="",m.appendChild(A)}h.addEventListener("click",function(m){let b=m.target.closest("[data-modal-action]");b&&(m.stopPropagation(),x(b.dataset.modalAction==="confirm"))}),document.body.appendChild(h),document.addEventListener("keydown",W);let d=P==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{h.querySelector(`.admin-hud-modal__btn--${d}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:R}})()});var ct=we(()=>{(function(){"use strict";var v=8,f=30;function l(P,A){return window.ServerI18n?window.ServerI18n.t(P,A):P}function L(P,A){return P?P.length>A?P.slice(0,A)+"\u2026":P:""}function F(P){return l(P==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function x(P,A){return P==="keyword"?L(A,f):A.slice(0,v)}async function W(P,A,T){if(!A)return{ok:!1,error:"empty-value"};try{var I={type:P==="keyword"?"keyword":"fingerprint",value:A};T&&(I.reason=T);var H=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)});return H.ok?{ok:!0}:{ok:!1,error:"HTTP "+H.status}}catch(S){return{ok:!1,error:S&&S.message||"network"}}}async function R(P,A,T){if(!P)return{ok:!1,error:"empty-fingerprint"};var I=parseInt(A||0,10)||0;try{var H=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:P,duration_s:I,reason:T||"",kind:"ban"})});return H.ok?{ok:!0}:{ok:!1,error:"HTTP "+H.status}}catch(S){return{ok:!1,error:S&&S.message||"network"}}}async function N(P){if(!P)return{ok:!1,error:"empty-message-id"};try{var A=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:P})});return A.ok?{ok:!0}:{ok:!1,error:"HTTP "+A.status}}catch(T){return{ok:!1,error:T&&T.message||"network"}}}function M(P,A){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:l("lfBlockTitle"),subtitle:l("cfmSubBlockFuture"),severity:"danger",bodyText:l("blockConfirm").replace("{label}",F(P)).replace("{display}",x(P,A)),confirmLabel:l("lfBlockTitle")}):(window.showToast&&window.showToast(l("blockFailed"),!1),Promise.resolve(!1))}function B(P,A,T){window.showToast&&window.showToast(P?l(A,T||{}):l("blockFailed"),!!P)}async function C(P,A){if(!P||(A=A||{},!A.skipConfirm&&!await M("keyword",P)))return!1;var T=await W("keyword",P);return B(T.ok,"blockFallback",{label:F("keyword"),display:x("keyword",P)}),T.ok}async function w(P,A){if(!P||(A=A||{},!A.skipConfirm&&!await M("fingerprint",P)))return!1;var T=await W("fingerprint",P,A.reason);return B(T.ok,"blockFallback",{label:F("fingerprint"),display:x("fingerprint",P)}),T.ok}window.AdminModeration={callBlock:W,banFingerprint:R,recall:N,blockKeyword:C,blockFingerprint:w}})()});var ut=we(()=>{(function(){"use strict";function f(R){let N=document.createElement("div");return N.className="admin-skel-slow",N.hidden=!0,N.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",R.appendChild(N),setTimeout(function(){N.isConnected&&(N.hidden=!1)},3e3),R}function l(R,N){let M=document.createElement("div");if(M.className="admin-skel "+(R||""),N)for(let B in N)M.style[B]=N[B];return M}function L({rows:R=8}={}){let N=document.createElement("div");N.className="admin-skel-card admin-skel-list";let M=document.createElement("div");M.className="admin-skel-list__head",[60,80,140,200,80].forEach(B=>{M.appendChild(l("admin-skel-bar",{width:B+"px",height:"10px"}))}),N.appendChild(M);for(let B=0;B<R;B++){let C=document.createElement("div");C.className="admin-skel-list__row",C.appendChild(l("admin-skel-circle",{width:"24px",height:"24px"}));let w=document.createElement("div");w.className="admin-skel-list__col",w.appendChild(l("admin-skel-bar",{width:50+B*13%40+"%",height:"10px"})),w.appendChild(l("admin-skel-bar",{width:30+B*7%30+"%",height:"8px"})),C.appendChild(w),C.appendChild(l("admin-skel-bar",{width:"60px",height:"10px"})),N.appendChild(C)}return f(N)}function F({cols:R=4}={}){let N=document.createElement("div");N.className="admin-skel-stats",N.style.gridTemplateColumns=`repeat(${R}, 1fr)`;for(let M=0;M<R;M++){let B=document.createElement("div");B.className="admin-skel-card admin-skel-tile",B.appendChild(l("admin-skel-bar",{width:"60px",height:"8px"})),B.appendChild(l("admin-skel-bar",{width:"80px",height:"28px"})),B.appendChild(l("admin-skel-bar",{width:"100%",height:"18px"})),B.appendChild(l("admin-skel-bar",{width:"90px",height:"8px"})),N.appendChild(B)}return f(N)}function x(){let R=document.createElement("div");R.className="admin-skel-card admin-skel-chart";let N=document.createElement("div");N.className="admin-skel-chart__head",N.appendChild(l("admin-skel-bar",{width:"120px",height:"10px"}));let M=document.createElement("span");M.style.flex="1",N.appendChild(M),N.appendChild(l("admin-skel-bar",{width:"80px",height:"10px"})),R.appendChild(N);let B=document.createElement("div");B.className="admin-skel-chart__body";let C=document.createElement("div");C.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>C.appendChild(l("admin-skel-bar",{width:"24px",height:"6px"}))),B.appendChild(C);let w=document.createElement("div");return w.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(A=>w.appendChild(l("admin-skel-bar admin-skel-chart__bar",{height:A+"%"}))),B.appendChild(w),R.appendChild(B),f(R)}function W(R,N){let M={listRows:L,statsTiles:F,chart:x}[R];return M?M(N||{}).outerHTML:""}window.AdminSkeletons={listRows:L,statsTiles:F,chart:x,html:W}})()});var mt=we(()=>{(function(){"use strict";let v={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},f={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:v.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:v.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:v.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:v.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:v.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:v.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:v.amber},scheduler:{icon:"\u23F0",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:v.cyan}};function l(F){let{icon:x="\xB7",title:W="",desc:R="",accent:N=v.cyan,ctaAccent:M,actionLabel:B,action:C,extra:w}=F||{},P=document.createElement("div");P.className="admin-empty",P.dataset.empty="1",P.style.setProperty("--admin-empty-accent",N),M&&P.style.setProperty("--admin-empty-cta",M);let A=document.createElement("div");if(A.className="admin-empty__icon",A.textContent=x,P.appendChild(A),W){let T=document.createElement("div");T.className="admin-empty__title",T.textContent=W,P.appendChild(T)}if(R){let T=document.createElement("div");T.className="admin-empty__desc",T.textContent=R,P.appendChild(T)}if(B){let T=document.createElement("button");T.type="button",T.className="admin-empty__btn",T.textContent=B,typeof C=="function"&&T.addEventListener("click",C),P.appendChild(T)}if(w){let T=document.createElement("div");T.className="admin-empty__extra",typeof w=="string"?T.innerHTML=w:T.appendChild(w),P.appendChild(T)}return P}function L(F){let x=f[F];if(!x)return l({title:ServerI18n.t("emptyNoData"),desc:""});let W=Object.assign({},x,{title:x.titleKey?ServerI18n.t(x.titleKey):x.title,desc:x.descKey?ServerI18n.t(x.descKey):x.desc,actionLabel:x.actionLabelKey?ServerI18n.t(x.actionLabelKey):x.actionLabel});return l(W)}window.AdminEmpty={render:L,renderCustom:l,PRESETS:f}})()});var pt=we(()=>{(function(){"use strict";var v=8;function f(W){return W?String(W).slice(0,v):""}function l(W){if(!W||typeof W!="object")return{nickname:"",fp:"",ip:""};var R=W.fingerprint||W.fp||W.hash||"",N=W.clientIp||W.client_ip||W.ip||"",M=W.nickname||W.nick||"";return{nickname:String(M||""),fp:String(R||""),ip:String(N||"")}}function L(W){if(!W||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var R=new TextEncoder().encode(String(W));return window.crypto.subtle.digest("SHA-256",R).then(function(N){var M=Array.from(new Uint8Array(N));return M.map(function(B){return B.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function F(W){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var R=document.getElementById("sec-fingerprints");if(R&&!R.open&&(R.open=!0),R)try{R.scrollIntoView({behavior:"smooth",block:"start"})}catch{}L(W).then(function(N){if(N)var M=0,B=setInterval(function(){M+=1;var C=document.querySelector('[data-fp-hash="'+N+'"]');if(C){clearInterval(B),C.classList.add("admin-identity-flash"),setTimeout(function(){C.classList.remove("admin-identity-flash")},2e3);try{C.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else M>12&&clearInterval(B)},250)})}function x(W){W=W||{};var R=W.nickname||"",N=W.fp||"",M=W.ip||"",B=!!W.compact,C=typeof W.onNicknameClick=="function"?W.onNicknameClick:null,w=typeof W.onFpClick=="function"?W.onFpClick:F,P=document.createElement("span");P.className="admin-identity-row";var A;if(C?(A=document.createElement("button"),A.type="button",A.className="admin-identity-nick is-clickable",A.addEventListener("click",function(h){h.stopPropagation(),C(R)})):(A=document.createElement("span"),A.className="admin-identity-nick"),R)A.textContent="@"+R;else{var T="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var I=ServerI18n.t("anonymousPlaceholder");I&&I!=="anonymousPlaceholder"&&(T=I)}}catch{}A.textContent="@"+T,A.classList.add("is-guest")}if(R&&(A.title=R),P.appendChild(A),N){var H;if(w?(H=document.createElement("button"),H.type="button",H.className="admin-identity-fp is-clickable",H.addEventListener("click",function(h){h.stopPropagation(),w(N)})):(H=document.createElement("span"),H.className="admin-identity-fp"),N==="new"){var S=document.createElement("span");S.className="admin-identity-dot",H.appendChild(S),H.appendChild(document.createTextNode("fp:new"))}else H.textContent="fp:"+f(N);H.title=N,P.appendChild(H)}if(M&&!B){var g=document.createElement("span");g.className="admin-identity-ip",g.textContent=M,g.title=M,P.appendChild(g)}return P}window.AdminIdentity={render:x,parse:l,focusFingerprint:F,hashFp:L,FP_DISPLAY_LEN:v}})()});var ft=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;function f(t,r){return window.csrfFetch(t,r)}function l(t,r){return window.showToast(t,r)}let L="default",F=[],x={},W=null,R=!1,N="sec-themes";function M(){let t=r=>v(ServerI18n.t(r));return`
      <div id="${N}" class="admin-style-themes lg:col-span-2">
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
              <span class="theme-pack-sample-nick">${v(T)}</span>${v(I)}
            </span>
          </div>
        </details>
      </div>`}function B(){if(document.getElementById(N))return!1;let t=document.getElementById("settings-grid");return t?(t.insertAdjacentHTML("beforeend",M()),!0):!1}function C(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:L}}))}function w(){let t=document.getElementById("themesList");t&&window.AdminSkeletons&&(t.innerHTML="",t.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function P(t){t&&R||w();try{let r=await f("/admin/themes");if(!r.ok)return!1;let y=await r.json();return L=y.active||"default",F=y.themes||[],x=y.overrides||{},W=y.style_defaults||null,R=!0,s(F,L),m(),C(),!0}catch(r){return console.warn("[Themes] Failed to fetch themes:",r),!1}}async function A(t){let r;try{r=await f("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t})})}catch{return{ok:!1,error:""}}return r.ok?(L=t,await P(!0)||(W=null,s(F,t),m(),C()),{ok:!0,error:""}):{ok:!1,error:(await r.json().catch(()=>({}))).error||""}}var T="\u5C0F\u660E",I="\u8B1B\u5F97\u597D\uFF01+1";function H(t,r){var y=String(t||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(y)?y:r}function S(t){var r=String(t||"").trim(),y=r.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return y&&(r="#"+y[1]+y[1]+y[2]+y[2]+y[3]+y[3]),/^[0-9a-fA-F]{6}$/.test(r)&&(r="#"+r),/^#[0-9a-fA-F]{6}$/.test(r)?r.toLowerCase():null}function g(t){var r=x[t.name]||{},y=W&&W.Color&&W.Color.global;return S(r.color)||S(y)||"#ffffff"}function h(t){var r=t.styles||{},y=g(t),_=["color:"+y];if(r.textStroke){var k=Math.max(0,Math.min(6,Number(r.strokeWidth)||0));_.push("-webkit-text-stroke:"+k+"px "+H(r.strokeColor,"#000000")),_.push("paint-order:stroke fill")}if(r.textShadow){var D=Math.max(0,Math.min(40,Number(r.shadowBlur)||0));_.push("text-shadow:0 0 "+D+"px "+y)}var G=(x[t.name]||{}).font_family||W&&W.FontFamily&&W.FontFamily.global;return G&&/^[\w\s-]{1,40}$/.test(G)&&_.push("font-family:'"+G+"', var(--font-sans)"),t.font&&Number(t.font.weight)&&_.push("font-weight:"+Math.max(100,Math.min(900,Number(t.font.weight)))),_.join(";")}function u(t){var r=t.bg&&t.bg.gradient;return r&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(r).trim())?"background:"+String(r).trim():""}function s(t,r){let y=document.getElementById("themesList");if(y){if(y.innerHTML="",t.length===0){y.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}t.forEach(_=>{let k=_.name===r,D=v(ServerI18n.t("theme_"+_.name)!=="theme_"+_.name?ServerI18n.t("theme_"+_.name):_.label||_.name),G=document.createElement("div");G.className=`theme-pack-card${k?" is-active":""}`,G.innerHTML=`
        <div class="theme-pack-name">${D}</div>
        <div class="theme-pack-sample" style="${v(u(_))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${v(h(_))}">
            <span class="theme-pack-sample-nick">${v(T)}</span>
            ${v(I)}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${_.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${v(_.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${k?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${v(_.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,y.appendChild(G)}),y.querySelectorAll(".theme-delete-btn").forEach(_=>{_.addEventListener("click",async()=>{let k=_.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let G=await f("/admin/themes/"+encodeURIComponent(k),{method:"DELETE"});if(!G.ok)throw new Error("HTTP "+G.status);l(ServerI18n.t("themeDeleted"),!0),P()}catch{l(ServerI18n.t("themesDeleteFailed"),!1)}})}),y.querySelectorAll(".theme-activate-btn").forEach(_=>{_.addEventListener("click",async()=>{let k=await A(_.dataset.theme);k.ok?l(ServerI18n.t("themeActivated"),!0):l(k.error||ServerI18n.t("setThemeFailed"),!1)})})}}function e(){return F.find(t=>t.name===L)||null}function d(t,r){let y=x[L]||{};if(y[t])return y[t];let _=r&&r.styles||{};return t==="stroke"?_.textStroke?Number(_.strokeWidth)>=3?"thick":"thin":"none":_.textShadow?Number(_.shadowBlur)>=10?"strong":"soft":"none"}function m(){let t=document.getElementById("themeDetail"),r=document.getElementById("themeDetailLabel");if(!t||!r)return;let y=e();if(!y)return;let _=ServerI18n.t("theme_"+y.name)!=="theme_"+y.name?ServerI18n.t("theme_"+y.name):y.label||y.name;r.textContent=ServerI18n.t("themeDetailGroup",{name:_});let k=x[L]||{},D=t.querySelector('[data-theme-ov="color"]');D&&(D.value=S(k.color)||g(y));let G=t.querySelector('[data-theme-ov-clear="color"]');G&&(G.hidden=!k.color),p(y),o(y)}var b=null;async function p(t){let r=document.getElementById("themeOvFont");if(!r)return;if(!b)try{let k=await fetch("/fonts",{credentials:"same-origin"});b=k.ok?(await k.json()).fonts||[]:[]}catch{b=[]}let _=(x[L]||{}).font_family||"";r.innerHTML=`<option value="">${v(ServerI18n.t("themeDetailFontInherit"))}</option>`+b.map(k=>{let D=String(k.name||k);return`<option value="${v(D)}"${D===_?" selected":""}>${v(D)}</option>`}).join("")}function o(t){let r=document.querySelector("[data-theme-preview-line]");r&&r.setAttribute("style",h(t))}async function i(t){try{let r=await f("/admin/themes/"+encodeURIComponent(L)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!r.ok)throw new Error("HTTP "+r.status);l(ServerI18n.t("themeDetailSaved"),!0),await P(!0)}catch{l(ServerI18n.t("themeDetailSaveFailed"),!1)}}function c(){let t=document.getElementById("themeDetail");t&&(t.addEventListener("change",r=>{let y=r.target.closest("[data-theme-ov]");y&&i({[y.getAttribute("data-theme-ov")]:y.value})}),t.addEventListener("click",r=>{let y=r.target.closest("[data-theme-ov-clear]");y&&i({[y.getAttribute("data-theme-ov-clear")]:""})}))}function n(){let t=document.getElementById("themeNewBtn");t&&t.addEventListener("click",async()=>{let r=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!r||!r.trim()))try{let y=await f("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:r.trim(),base:L})});if(!y.ok)throw new Error("HTTP "+y.status);l(ServerI18n.t("themeCreated"),!0),P()}catch{l(ServerI18n.t("themesNewFailed"),!1)}})}function a(){let t=B();if(P(),!t)return;c(),n();let r=document.getElementById("themeReloadBtn");r&&r.addEventListener("click",async()=>{try{(await f("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(l(ServerI18n.t("themesReloaded")),P()):l(ServerI18n.t("themesReloadFailed"),!1)}catch{l(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:a,segOf(t){let r=e();return R&&r?d(t,r):null},activeStyles(){let t=e();return t&&t.styles||{}},styleDefaults(){return W},activate:A,refresh(){return P(!0)},setSeg(t,r){return t!=="stroke"&&t!=="shadow"?Promise.resolve():i({[t]:r})}}})()});var vt=we(()=>{(function(){"use strict";function v(k,D){return window.csrfFetch(k,D)}function f(k,D){return window.showToast(k,D)}var l=window.ServerI18n;function L(k,D){return window.AdminUtils.styleTag(k,D)}let F=null;function x(){let k=document.getElementById("effectEditModal");return k?Array.from(k.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(D=>!D.hasAttribute("disabled")&&D.getAttribute("aria-hidden")!=="true"):[]}function W(k){let D=document.getElementById("effectEditModal");if(!D||D.classList.contains("hidden"))return;if(k.key==="Escape"){k.preventDefault(),R();return}if(k.key!=="Tab")return;let G=x();if(G.length===0){k.preventDefault();return}let z=G[0],E=G[G.length-1],O=document.activeElement;k.shiftKey&&O===z?(k.preventDefault(),E.focus()):!k.shiftKey&&O===E&&(k.preventDefault(),z.focus())}function R(){let k=document.getElementById("effectEditModal");k&&(k.classList.add("hidden"),k.classList.remove("flex"),k.removeEventListener("keydown",W),F&&(F.focus(),F=null))}let N={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(k){return!!N[k]}};let M=new Map,B=new Map;function C(k){if(!k||!k.styleId||!k.keyframes)return;let D="dme-user-"+k.styleId;if(document.getElementById(D))return;let G=document.createElement("style");G.id=D,G.textContent=k.keyframes,document.head.appendChild(G)}async function w(k){if(M.has(k))return M.get(k);if(B.has(k))return B.get(k);let D=(async()=>{try{let G=await v(`/admin/effects/${encodeURIComponent(k)}/content`);if(!G.ok)throw new Error("content fetch failed");let z=await G.json(),E=z&&z.content||"";if(!E)throw new Error("empty content");let O=await v("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:E,params:{}})});if(!O.ok)throw new Error("preview failed");let $=await O.json();if(!$||!$.animation)throw new Error("no animation");return C($),M.set(k,$),$}catch{return M.set(k,"failed"),null}finally{B.delete(k)}})();return B.set(k,D),D}function P(k,D){let G=k.querySelector(".effect-demo-text");if(!G)return;G.style.animation=D.animation||"",D.animationComposition&&(G.style.animationComposition=D.animationComposition),G.style.animationPlayState="paused";let z=T();z&&z.observe(k)}let A=null;function T(){return A||(typeof IntersectionObserver>"u"?null:(A=new IntersectionObserver(k=>{k.forEach(D=>{let G=D.target.querySelector(".effect-demo-text");G&&(G.style.animationPlayState=D.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),A))}let I=null;function H(k){let D=document.getElementById("effectPreviewParams");if(!D)return{};let G;try{let E=k.split(`
`),O=!1,$=0,q=null,Y=0,V={};for(let U of E){let te=U.trimStart(),K=U.length-te.length;if(te.startsWith("params:")){O=!0,$=K;continue}if(!O||te===""||te.startsWith("#"))continue;if(K<=$&&!te.startsWith("params:")){O=!1;continue}let Q=te.match(/^([a-zA-Z0-9_]+):\s*$/);if(Q&&K===$+2){q=Q[1],Y=K,V[q]={};continue}if(q&&K>Y){let ae=te.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(ae){let de=ae[1],se=ae[2].trim();if((se.startsWith('"')&&se.endsWith('"')||se.startsWith("'")&&se.endsWith("'"))&&(se=se.slice(1,-1)),de!=="options"){let le=Number(se);V[q][de]=isNaN(le)?se:le}}if(te.startsWith("- value:")){V[q].options||(V[q].options=[]);let de=te.match(/^- value:\s*(.+)$/);if(de){let se=de[1].trim();(se.startsWith('"')&&se.endsWith('"')||se.startsWith("'")&&se.endsWith("'"))&&(se=se.slice(1,-1)),V[q].options.push({value:se,label:se})}}if(te.startsWith("label:")&&V[q].options&&V[q].options.length>0){let de=te.match(/^label:\s*(.+)$/);if(de){let se=de[1].trim();(se.startsWith('"')&&se.endsWith('"')||se.startsWith("'")&&se.endsWith("'"))&&(se=se.slice(1,-1)),V[q].options[V[q].options.length-1].label=se}}}}G=V}catch{G={}}D.innerHTML="";let z={};for(let[E,O]of Object.entries(G||{})){let $=O.type||"float",q=document.createElement("div");q.className="flex flex-col gap-0.5";let Y=document.createElement("label");if(Y.className="font-mono",Y.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",Y.textContent=`${E} (${$})`,q.appendChild(Y),$==="select"&&Array.isArray(O.options)){let V=document.createElement("select");V.className="admin-ui-select",V.style.cssText="font-size:13px;padding:4px 8px",V.dataset.paramKey=E;for(let U of O.options){let te=document.createElement("option");te.value=U.value,te.textContent=U.label||U.value,U.value===String(O.default)&&(te.selected=!0),V.appendChild(te)}z[E]=String(O.default||O.options[0]&&O.options[0].value||""),V.addEventListener("change",()=>{h()}),q.appendChild(V)}else{let V=O.min!=null?O.min:0,U=O.max!=null?O.max:10,te=O.step!=null?O.step:$==="int"?1:.1,K=O.default!=null?O.default:V,Q=document.createElement("div");Q.className="flex items-center gap-2";let ae=document.createElement("input");ae.type="range",ae.min=V,ae.max=U,ae.step=te,ae.value=K,ae.dataset.paramKey=E,ae.className="flex-1",ae.style.accentColor="var(--color-primary)";let de=document.createElement("span");de.className="font-mono",de.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",de.textContent=String(K),ae.addEventListener("input",()=>{de.textContent=ae.value,h()}),Q.appendChild(ae),Q.appendChild(de),q.appendChild(Q),z[E]=K}D.appendChild(q)}return z}function S(){let k=document.getElementById("effectPreviewParams");if(!k)return{};let D={};return k.querySelectorAll("[data-param-key]").forEach(G=>{D[G.dataset.paramKey]=G.type==="range"?Number(G.value):G.value}),D}async function g(){let k=document.getElementById("effectEditModalTextarea"),D=document.getElementById("effectPreviewText"),G=document.getElementById("effectPreviewStyle"),z=document.getElementById("effectPreviewError");if(!k||!D||!G)return;let E=k.value;if(!E||E===l.t("effectLoadContent")||E===l.t("effectsNetworkError"))return;let O=S();z?.classList.add("hidden");try{let $=await v("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:E,params:O})}),q=await $.json().catch(()=>({}));$.ok?(G.textContent=q.keyframes||"",D.style.animation=q.animation||"none",D.style.animationComposition=q.animationComposition||""):(D.style.animation="none",G.textContent="",z&&(z.textContent=q.error||l.t("previewFailed"),z.classList.remove("hidden")))}catch{D.style.animation="none",G.textContent="",z&&(z.textContent=l.t("effectsNetworkError"),z.classList.remove("hidden"))}}function h(){clearTimeout(I),I=setTimeout(()=>g(),500)}async function u(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                  <p class="text-xs font-semibold m-0" style="color:var(--color-text-muted)">${l.t("livePreviewLabel")}</p>
                  <button id="effectPreviewRefreshBtn" class="admin-ui-action admin-fx-preview-refresh">${l.t("refresh")}</button>
                </div>
                <div id="effectPreviewBox" style="background:var(--color-bg-elevated);padding:20px;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:80px;">
                  <span id="effectPreviewText" style="font-size:34px;color:var(--color-text-strong);display:inline-block;">${l.t("previewText")}</span>
                </div>
                ${L("effectPreviewStyle","")}
                <div id="effectPreviewParams" class="flex flex-col gap-2"></div>
                <p id="effectPreviewError" class="text-xs m-0 hidden" style="color: var(--color-ink-error)"></p>
              </div>
            </div>
            <div class="flex justify-end gap-2 px-5 py-3 shrink-0" style="border-top:1px solid var(--admin-line)">
              <button id="effectEditModalCancel" class="admin-ui-action admin-fx-modal-action">${l.t("cancel")}</button>
              <button id="effectEditModalSave" class="admin-ui-action is-primary admin-fx-modal-action">${l.t("saveChanges")}</button>
            </div>
          </div>
        </div>
      `),document.getElementById("effectEditModalClose").addEventListener("click",R),document.getElementById("effectEditModalCancel").addEventListener("click",R),document.getElementById("effectEditModal").addEventListener("click",E=>{E.target===E.currentTarget&&R()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let E=document.getElementById("effectEditModalTextarea");E&&(H(E.value),h())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{g()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let E=document.getElementById("effectEditModal"),O=document.getElementById("effectEditModalTextarea"),$=document.getElementById("effectEditModalSave"),q=E?.dataset.effectName;if(!(!q||!O)){$.disabled=!0;try{let Y=await v("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:q,content:O.value})}),V=await Y.json().catch(()=>({}));Y.ok?(f(V.message||l.t("effectSaveFallback"),!0),R(),await d()):f(V.error||l.t("saveFailed"),!1)}catch{f(l.t("effectsNetworkError"),!1)}finally{$.disabled=!1}}})),await d(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let E=document.getElementById("effectReloadBtn");E&&(E.disabled=!0);try{let O=await v("/admin/effects/reload",{method:"POST"}),$=await O.json().catch(()=>({}));O.ok?(f($.message||l.t("effectsReloadFallback")),await d()):f($.error||l.t("reloadFailed"),!1)}catch{f(l.t("effectsNetworkError"),!1)}finally{E&&(E.disabled=!1)}});async function k(E){if(!E)return;let O=new FormData;O.append("effectfile",E);try{let $=await v("/admin/effects/upload",{method:"POST",body:O}),q=await $.json().catch(()=>({}));$.ok?(f(q.message||l.t("effectUploadFallback")),await d()):f(q.error||l.t("uploadFailed"),!1)}catch{f(l.t("effectsNetworkError"),!1)}}let D=document.getElementById("effectUploadInput"),G=D&&!D.dataset.uploadWired;G&&(D.dataset.uploadWired="1"),(G?D:null)?.addEventListener("change",async E=>{await k(E.target.files?.[0]),E.target.value=""});let z=document.getElementById("sec-effects-mgmt");if(z){let E=0,O=V=>{V.preventDefault(),E++,z.classList.add("is-drag")},$=V=>{V.preventDefault()},q=V=>{V.preventDefault(),E=Math.max(0,E-1),E===0&&z.classList.remove("is-drag")},Y=async V=>{V.preventDefault(),E=0,z.classList.remove("is-drag");let U=V.dataTransfer?.files?.[0];if(U){if(!/\.(dme|dme\.zip)$/i.test(U.name)){f(l.t("fxToastBadExt"),!1);return}await k(U)}};z.addEventListener("dragenter",O),z.addEventListener("dragover",$),z.addEventListener("dragleave",q),z.addEventListener("drop",Y)}}function s(k){let D=(k||"").toLowerCase();return D.startsWith("glow")||D.includes("neon")?"GLOW":D.startsWith("shake")?"SHAKE":D.startsWith("wave")||D.startsWith("spin")||D.startsWith("bounce")||D.startsWith("zoom")||D.startsWith("fire")||D.includes("motion")?"MOTION":D.startsWith("rainbow")||D.startsWith("blink")||D.includes("color")?"COLOR":D.startsWith("type")||D.includes("text")?"TEXT":"MISC"}let e={all:[],filter:"ALL",selected:null};async function d(){let k=document.getElementById("effectsList");if(k)try{let D=await v("/admin/effects");if(!D.ok){k.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+l.t("effectsLoadFailed")+"</span>";return}let G=await D.json();e.all=G.effects||[],m(),p()}catch{k.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+l.t("effectsNetworkError")+"</span>"}}function m(){let k=document.getElementById("effectsFilterRow");if(!k)return;let D={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};e.all.forEach($=>{D[s($.name)]+=1});let G=e.all.length,z=[["ALL",l.t("fxChipAll"),G],["GLOW",l.t("fxCatGlow"),D.GLOW],["MOTION",l.t("fxCatMotion"),D.MOTION],["COLOR",l.t("fxCatColor"),D.COLOR],["SHAKE",l.t("fxCatShake"),D.SHAKE],["TEXT",l.t("fxCatText"),D.TEXT]];D.MISC>0&&z.push(["MISC",l.t("fxCatMisc"),D.MISC]);let E=z.map(([$,q,Y])=>`<span class="hud-filter-chip ${e.filter===$?"is-active":""}" data-effect-filter="${$}">${q} ${Y}</span>`).join(""),O=k.querySelector("[data-toolbar-spacer]");O?(k.querySelectorAll("[data-effect-filter]").forEach($=>$.remove()),O.insertAdjacentHTML("beforebegin",E)):k.innerHTML=E,k.querySelectorAll("[data-effect-filter]").forEach($=>{$.addEventListener("click",()=>{e.filter=$.dataset.effectFilter,m(),p()})})}function b(k){let D=($,q)=>{let Y=document.querySelector($);Y&&(Y.textContent=q==null?"\u2014":String(q))},G=k.length,z=k.filter($=>$.enabled!==!1).length,E=new Set(k.map($=>s($.name))),O=k.filter($=>!N[$.name]).length;D("[data-eflib-total]",G),D("[data-eflib-active]",z),D("[data-eflib-cats]",E.size),D("[data-eflib-user]",O)}function p(){let k=document.getElementById("effectsList");if(!k)return;let D=e.all;b(D);let G=e.filter==="ALL"?D:D.filter(z=>s(z.name)===e.filter);if(!G.length){k.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(D.length?l.t("fxNoFilterMatch"):l.t("noEffectsLoaded"))+"</span>";return}A&&A.disconnect(),k.innerHTML="",G.forEach(z=>{let E=s(z.name),O=E==="GLOW"?"is-glow":E==="COLOR"?"is-color":E==="TEXT"?"is-text":"",$=N[z.name]||"",q=!!$,Y=document.createElement("div");Y.className="hud-effect-card"+(e.selected===z.name?" is-selected":""),Y.dataset.effectName=z.name,Y.title=[z.description,`file: ${z.filename}`].filter(Boolean).join(`
`);var V="effect_"+z.name;let U=l.t(V)!==V?l.t(V):z.label||z.name,te=q?"built-in":"user",K=$?`animation:${$};animation-play-state:paused;`:"";if(Y.innerHTML=`
        <div class="hud-effect-card-head">
          <span class="admin-v3-card-kicker" style="margin:0;color:var(--color-text-muted)">${o(l.t("fxCat"+E.charAt(0)+E.slice(1).toLowerCase())||E)}</span>
          <!-- v8\uFF08\u8A2D\u8A08\u7A3F 07 \xB7 R5\uFF09\uFF1A\u6A94\u540D\u4E0D\u518D\u5370\u5728\u5361\u9762\u3002\u300C.dme\u300D\u662F\u5BE6\u4F5C\u7D30\u7BC0\uFF0C
               \u4F9D\u898F\u683C\u53EA\u5728\u532F\u5165\u6642\u51FA\u73FE\uFF1B\u6A94\u540D\u4ECD\u7559\u5728 card.title \u7684 tooltip \u88E1\uFF0C
               \u9700\u8981\u5C0D\u7167\u6A94\u6848\u7684\u4EBA\u67E5\u5F97\u5230\u3002 -->
        </div>
        <div class="hud-effect-card-preview effect-card-preview ${O}"><span class="effect-demo-text" style="${K}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${o(U)}</div>
          <div class="hud-effect-card-meta">${o(te)} \xB7 ${o(z.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="hud-effect-chip" data-role="fire">${l.t("effectBroadcastNow")}</button>
          <button type="button" class="hud-effect-chip" data-role="edit">${l.t("lbEdit")}</button>
          <button type="button" class="hud-effect-chip is-danger" data-role="delete" style="margin-left:auto">${l.t("lbDelete")}</button>
        </div>
      `,k.appendChild(Y),$){let se=T();se&&se.observe(Y)}else{let se=M.get(z.name);se&&se!=="failed"?(C(se),P(Y,se)):se!=="failed"&&w(z.name).then(le=>{if(!le)return;let ce=k.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(z.name)}"]`);ce&&P(ce,le)})}Y.addEventListener("click",se=>{se.target.closest("[data-role]")||r(z)});let Q=Y.querySelector('[data-role="fire"]');Q.addEventListener("click",async()=>{if(!Q.disabled){Q.disabled=!0;try{let se=await v("/admin/effects/"+encodeURIComponent(z.name)+"/fire",{method:"POST"}),le=await se.json();if(!se.ok||!le.fired)throw new Error(le.error||l.t("updateFailed"));f(l.t("effectBroadcastSent"),!0)}catch(se){f(se.message||l.t("effectsNetworkError"),!1)}finally{Q.disabled=!1}}});let ae=Y.querySelector('[data-role="edit"]'),de=Y.querySelector('[data-role="delete"]');ae.addEventListener("click",async()=>{let se=document.getElementById("effectEditModal"),le=document.getElementById("effectEditModalTitle"),ce=document.getElementById("effectEditModalFile"),ve=document.getElementById("effectEditModalTextarea"),_e=document.getElementById("effectEditModalSave");if(!se)return;F=document.activeElement instanceof HTMLElement?document.activeElement:null,le.textContent=z.label||z.name,ce.textContent=z.filename,ve.value=l.t("effectLoadContent"),ve.disabled=!0,_e.disabled=!0,se.dataset.effectName=z.name,se.classList.remove("hidden"),se.classList.add("flex"),se.addEventListener("keydown",W),ve.focus();let Ae=document.getElementById("effectPreviewText"),Fe=document.getElementById("effectPreviewStyle"),Le=document.getElementById("effectPreviewError"),xe=document.getElementById("effectPreviewParams");Ae&&(Ae.style.animation="none"),Fe&&(Fe.textContent=""),Le&&Le.classList.add("hidden"),xe&&(xe.innerHTML="");try{let ne=await v(`/admin/effects/${encodeURIComponent(z.name)}/content`),oe=await ne.json().catch(()=>({}));ne.ok?(ve.value=oe.content||"",ve.disabled=!1,_e.disabled=!1,ve.focus(),H(ve.value),g()):(ve.value=oe.error||l.t("effectLoadContentFailed"),f(oe.error||l.t("effectLoadContentFailed"),!1))}catch{ve.value=l.t("effectsNetworkError"),f(l.t("effectsNetworkError"),!1)}}),de.addEventListener("click",async()=>{let se=z.label||z.name;if(await window.HudConfirm?.open({icon:"\u2297",title:l.t("fxDeleteTitle"),subtitle:l.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${l.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${se}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${l.t("fxDeleteWarn")}
                </div>`,confirmLabel:l.t("fxDeleteConfirm"),cancelLabel:l.t("cancel"),width:400}))try{let ce=await v("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:z.name})}),ve=await ce.json().catch(()=>({}));ce.ok?(f(ve.message||l.t("effectDeleteFallback"),!0),await d()):f(ve.error||l.t("deleteFailed"),!1)}catch{f(l.t("effectsNetworkError"),!1)}})})}function o(k){return String(k??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function i(k){let D={name:"",label:"",description:"",params:[]};if(!k)return D;let G=k.split(`
`),z="top",E=null;for(let O of G){let $=O.replace(/\r$/,""),q=$.trimStart();if(!q||q.startsWith("#"))continue;let Y=$.length-q.length;if(Y===0){if(z="top",E&&(D.params.push(E),E=null),q==="params:"){z="params";continue}let V=q.match(/^([a-z_]+):\s*(.+)$/);V&&(V[1]==="name"?D.name=V[2].trim():V[1]==="label"?D.label=V[2].trim():V[1]==="description"&&(D.description=V[2].trim()));continue}if(!(z!=="params"&&z!=="param-fields"&&z!=="options")){if(Y===2&&(z==="params"||z==="param-fields"||z==="options")){E&&(D.params.push(E),E=null);let V=q.match(/^(\w+):$/);V&&(E={key:V[1]},z="param-fields");continue}if(Y===4&&z==="param-fields"&&E){let V=q.match(/^(\w+):\s*(.*)$/);if(V){let U=V[1],te=V[2].trim();U==="label"?E.label=te:U==="type"?E.type=te:U==="default"?E.default=te:U==="min"?E.min=parseFloat(te):U==="max"?E.max=parseFloat(te):U==="step"?E.step=parseFloat(te):U==="options"&&(E.options=[],z="options")}continue}if(z==="options"&&E&&Y>=6){let V=q.match(/^-\s*value:\s*(.+)$/);V&&(E.options||(E.options=[]),E.options.push({value:V[1].trim(),label:V[1].trim()}));let U=q.match(/^label:\s*(.+)$/);U&&E.options&&E.options.length>0&&(E.options[E.options.length-1].label=U[1].trim())}}}return E&&D.params.push(E),D}function c(k,D){let G=k.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),z=G?G[1]:"",E=k.match(/^animation:\s*["']?(.+?)["']?\s*$/m),O=E?E[1].trim():"";for(let $ of D.params){let q=$.default!==void 0?$.default:"",Y=new RegExp(`\\{${$.key}\\}`,"g");z=z.replace(Y,q),O=O.replace(Y,q)}return{keyframes:z,animation:O}}function n(k,D){if(k==="COLOR"){let G=D.find(z=>z.key==="duration");if(G&&G.default){let z=parseFloat(G.default);if(z<.25)return"crimson";if(z<.33)return"amber"}}if(k==="MOTION"){let G=D.find(z=>z.key==="height");if(G&&G.default){let z=parseFloat(G.default);if(z>30)return"crimson";if(z>24)return"amber"}}return"lime"}function a(k,D){return k==="COLOR"?D==="crimson"?l.t("fxHintFlashBlock"):D==="amber"?l.t("fxHintFlashWarn"):l.t("fxHintFlashOk"):D==="crimson"?l.t("fxHintAmpBlock"):D==="amber"?l.t("fxHintAmpWarn"):l.t("fxHintAmpOk")}function t(k,D){let G=i(D),{keyframes:z,animation:E}=c(D,G),O=s(k.name),$=G.params.filter(ce=>ce.type!=="select"),q=G.params.filter(ce=>ce.type==="select"),Y=n(O,G.params),V=Y==="crimson"?"BLOCK":Y==="amber"?"WARN":"OK",U=a(O,Y),te="fx-anim-"+k.name.replace(/[^a-z0-9]/gi,"-"),K=z&&E?L(te,z):"",Q=E?`animation:${E};animation-play-state:running;`:"",ae=$.map(ce=>{let ve=parseFloat(ce.default)||0,_e=ce.min??0,Ae=ce.max??100,Fe=Math.max(0,Math.min(100,(ve-_e)/(Ae-_e)*100)),Le=(ce.label||"").match(/\(([^)]+)\)$/),xe=Le?Le[1]:"",ne=ce.label||ce.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${o(ne)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${ve}<span style="color:var(--color-text-muted);margin-left:2px">${o(xe)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${Fe}%"></div>
          <div class="fx-slider-knob" style="left:${Fe}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${_e}${o(xe)}</span><span>${Ae}${o(xe)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${l.t("fxNoNumericParams")}</span>`,de=q.map(ce=>{let ve=ce.options||[],_e=String(ce.default||""),Ae=ve.map(Fe=>`<span class="fx-radio-btn${Fe.value===_e||Fe.label===_e?" is-active":""}">${o(Fe.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${o(ce.label||ce.key)}</div>
        <div class="fx-radio-group">${Ae||"<span>\u2014</span>"}</div>
      </div>`}).join(""),se=["dark","light","photo"].map(ce=>{let ve=ce==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ce}">
        <span class="fx-preview-bg-label">${ce.toUpperCase()}</span>
        <span class="fx-preview-text" style="${Q}color:${ve}">ABC</span>
      </div>`}).join(""),le=`${K}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${l.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${ae}</div>
      </div>`;return de&&(le+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${l.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${de}</div>
      </div>`),le+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${l.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${se}</div>
      </div>
      <div class="fx-warn-box${Y!=="lime"?" is-"+Y:""}">
        <span class="fx-warn-chip${Y!=="lime"?" is-"+Y:""}">${V}</span>
        <span class="fx-warn-text">${o(U)}</span>
      </div>
    </div>`,le}async function r(k){e.selected=k.name;let D=document.getElementById("effectsInspector"),G=document.getElementById("effectsInspectorTitle"),z=document.getElementById("effectsInspectorKicker"),E=document.getElementById("effectsInspectorBody");if(D){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),G&&(G.textContent=k.label||k.name),z&&(z.textContent="LOADING"),E&&(E.className="hud-inspector-body",E.textContent="# "+l.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(O=>{O.classList.toggle("is-selected",O.dataset.effectName===k.name)});try{let O=await v(`/admin/effects/${encodeURIComponent(k.name)}/content`),$=await O.json().catch(()=>({}));if(O.ok){let q=$.content||"";E&&(E.className="hud-inspector-body has-param-panel",E.innerHTML=t(k,q)),z&&(z.textContent=s(k.name))}else E&&(E.className="hud-inspector-body",E.textContent="# "+($.error||l.t("effectLoadContentFailed"))),z&&(z.textContent="ERROR")}catch{E&&(E.className="hud-inspector-body",E.textContent="# "+l.t("effectsNetworkError")),z&&(z.textContent="NETWORK")}}}function y(){let k=document.getElementById("effectsInspectorReload"),D=document.getElementById("effectsInspectorEdit");k?.addEventListener("click",async()=>{if(!e.selected){f(l.t("fxSelectFirst"),!1);return}let G=e.all.find(z=>z.name===e.selected);G&&await r(G)}),D?.addEventListener("click",()=>{if(!e.selected){f(l.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(e.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",y())}).observe(document.body,{childList:!0,subtree:!0}),window.AdminEffects={init:u}})()});var ht=we(()=>{(function(){"use strict";var v={};window.DanmuEvents={on:function(f,l){v[f]||(v[f]=[]),v[f].push(l)},off:function(f,l){v[f]=(v[f]||[]).filter(function(L){return L!==l})},emit:function(f,l){(v[f]||[]).forEach(function(L){L(l)})}}})()});var gt=we(()=>{(function(){"use strict";let v="sec-events",f="/admin/audit?limit=200",L=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},F={events:[],filterSev:"all",filterCat:"all",timer:0};function x(S){let g=(S.source||S.kind||"").toLowerCase(),h=(S.action||"").toLowerCase();return g.includes("plugin")||h.includes("plugin")?"plugin":g.includes("webhook")||h.includes("webhook")?"webhook":g.includes("rate")||h.includes("rate")||h.includes("limit")?"rate":g.includes("filter")||h.includes("filter")?"filter":g.includes("overlay")||h.includes("overlay")||g==="broadcast"?"overlay":g.includes("backup")||h.includes("backup")?"backup":g.includes("msg")||g==="messaging"?"msg":g.includes("ws")||g==="websocket"?"ws":"system"}let W=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,R=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function N(S){let g=(S.action||S.kind||"").toLowerCase();return S.severity?S.severity:W.test(g)?"error":R.test(g)?"warn":"info"}function M(S){let g=S.source||"system",h=S.action||S.kind||"";return h?`${g.toUpperCase()}_${h.toUpperCase()}`:g.toUpperCase()}function B(S){if(!S)return"\u2014";let g=new Date(S*1e3),h=u=>String(u).padStart(2,"0");return`${h(g.getHours())}:${h(g.getMinutes())}:${h(g.getSeconds())}`}function C(S){if(S.message)return S.message;let g=S.meta||{},h=[];if(g.from&&g.to)h.push(`${g.from} \u2192 ${g.to}`);else if(g.text_preview)h.push(`"${g.text_preview.slice(0,60)}"`);else if(Object.keys(g).length){let u=Object.keys(g).slice(0,3);for(let s of u)h.push(`${s}=${JSON.stringify(g[s]).slice(0,30)}`)}return h.length?h.join(" \xB7 "):`${S.source||"system"}.${S.action||S.kind||"?"}`}function w(){return`
      <div id="${v}" class="admin-ev-v4 hud-page-stack lg:col-span-2" style="display:none">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("evPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("evPageNote")}</p>
        </div>

        <!-- vs audit explainer -->
        <div class="admin-ev-v4__explain">
          ${ServerI18n.t("evInfoLine",{link:`<a href="#/audit">${ServerI18n.t("evAuditLinkText")}</a>`})}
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
      </div>`}function P(){let S=document.querySelector("[data-ev-rows]");if(!S)return;let g=F.events,h=g.filter(e=>!(F.filterSev!=="all"&&N(e)!==F.filterSev||F.filterCat!=="all"&&x(e)!==F.filterCat));h.length===0?(S.innerHTML="",window.AdminEmpty?S.appendChild(window.AdminEmpty.render("events")):S.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):S.innerHTML=h.map(e=>{let d=N(e);return`
          <div class="admin-ev-v4__row" data-sev="${d}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${L(B(e.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${d}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${d}">${L(M(e))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${L(e.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${L(C(e))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let u={all:g.length,info:0,warn:0,error:0};for(let e of g)u[N(e)]+=1;Object.keys(u).forEach(e=>{let d=document.querySelector(`[data-ev-cnt="${e}"]`);d&&(d.textContent=String(u[e]))});let s=document.querySelector("[data-ev-total]");s&&(s.textContent=`${h.length} / ${g.length}`)}async function A(){try{let S=await fetch(f,{credentials:"same-origin"});if(!S.ok)return;let g=await S.json();F.events=Array.isArray(g.events)?g.events:[],P()}catch{}}function T(){let S=document.getElementById(v);S&&S.addEventListener("click",g=>{let h=g.target.closest("[data-ev-sev]");if(h){S.querySelectorAll("[data-ev-sev]").forEach(e=>e.classList.toggle("is-active",e===h)),F.filterSev=h.dataset.evSev,P();return}let u=g.target.closest("[data-ev-cat]");if(u){S.querySelectorAll("[data-ev-cat]").forEach(e=>e.classList.toggle("is-active",e===u)),F.filterCat=u.dataset.evCat,P();return}let s=g.target.closest("[data-ev-action]");if(s){if(s.dataset.evAction==="refresh")A();else if(s.dataset.evAction==="export"){let e=new Blob([JSON.stringify(F.events,null,2)],{type:"application/json"}),d=URL.createObjectURL(e),m=document.createElement("a");m.href=d,m.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(m),m.click(),m.remove(),URL.revokeObjectURL(d),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function I(){let S=document.querySelector(".admin-dash-grid"),g=document.getElementById(v);if(!g)return;let u=(S?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";g.style.display=u?"":"none",u?(A(),F.timer||(F.timer=setInterval(A,15e3))):F.timer&&(clearInterval(F.timer),F.timer=0)}function H(){let S=document.getElementById("settings-grid");!S||document.getElementById(v)||(S.insertAdjacentHTML("beforeend",w()),T(),I())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&H(),I()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",I),document.addEventListener("admin-panel-rendered",()=>{H(),I()}),H()})})()});var bt=we(()=>{(function(){"use strict";let v="sec-modqueue",f="/admin/modqueue/list",F=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},x={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},W={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},R={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function N(s){let e=0,d=String(s||"");for(let m=0;m<d.length;m++)e=e*31+d.charCodeAt(m)&65535;return e%360}function M(s){let e=s.created_at_ms??s.created_at*1e3;if(!Number.isFinite(e))return null;let d=(Date.now()-e)/1e3,m=Math.max(0,x.autoRejectSec-d);return Math.ceil(m)}function B(s,e){let d=(s.severity||"low").toLowerCase(),m=W[d]||W.low,b=N(s.fp),p=String(s.fp||"\u2014").slice(0,8),o=s.nick||s.nickname||ServerI18n.t("audienceAnonymous"),i=(o||"?").slice(0,2).toUpperCase(),c=e==="pending"?M(s):null,n=e==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${F(s.id||"")}">${F(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${F(s.id||"")}">${F(ServerI18n.t("modqueueRejectBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--more" data-mq-action="more" data-mq-id="${F(s.id||"")}" aria-label="More">\u22EF</button>
      </div>`:"",a=e==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${F(ServerI18n.t("modqueueStampApproved"))} \xB7 ${F(s.resolved_by||"admin")} \xB7 ${F(s.resolved_ago||"")}
        </div>`:e==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${s.auto_rejected?`${F(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${F(ServerI18n.t("modqueueAutoRejectTimeout",{n:x.autoRejectSec}))}`:`${F(ServerI18n.t("modqueueStampRejected"))} \xB7 ${F(s.resolved_by||"admin")} \xB7 ${F(s.resolved_ago||"")}`}
        </div>`:"",t=e==="pending"&&c!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span>${c}s
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${F(s.id||"")}" data-mq-sev="${F(d)}" style="--mq-sev:${m}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${b})">${F(i)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${F(o)}</div>
            <div class="admin-mq-card__fp">fp:${F(p)}</div>
          </div>
          <div class="admin-mq-card__time">${F(s.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${F(s.content||s.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${m}">${F(ServerI18n.t(R[d]||R.low))}</span>
          <span class="admin-mq-card__rule">${F(ServerI18n.t("modqueueRuleLabel"))}: ${F(s.rule||s.matched_rule||"?")}</span>
          ${t}
        </div>
        ${n}
        ${a}
      </div>`}function C(s,e,d){s&&(s.innerHTML=e.map(m=>B(m,d)).join(""))}function w(){let s=document.getElementById(v);if(!s)return;s.querySelectorAll("[data-mq-bulk]").forEach(d=>{d.disabled=!0}),s.querySelector(".admin-mq__body").hidden=!0;let e=s.querySelector("[data-mq-empty]");e&&window.AdminEmpty&&(e.hidden=!1,e.innerHTML="",e.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function P(){let s=document.getElementById(v);if(!s)return;let e=x.pending.length+x.approved.length+x.rejected.length,d=s.querySelector("[data-mq-status]"),m=x.readFailed?x.lastUpdated?ServerI18n.t("mqReadStale",{time:x.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(x.lastUpdated?"mqQueueHealthy":"loading");if(d.textContent!==m&&(d.textContent=m),d.classList.toggle("is-stale",x.readFailed),e===0&&(x.readFailed||!x.lastUpdated)){x.lastUpdated||s.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(n=>{n.textContent!=="\u2014"&&(n.textContent="\u2014")}),s.querySelector("[data-mq-empty]").hidden=!0,s.querySelector(".admin-mq__body").hidden=!0,s.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0});return}s.querySelector(".admin-mq__body").hidden=!1;let b=s.querySelector("[data-mq-empty]");b&&(b.hidden=!0),C(s.querySelector("[data-mq-col-pending]"),x.pending,"pending"),C(s.querySelector("[data-mq-col-approved]"),x.approved,"approved"),C(s.querySelector("[data-mq-col-rejected]"),x.rejected,"rejected");let p=(n,a)=>{s.querySelectorAll(n).forEach(t=>{t.textContent=String(a)})};p("[data-mq-cnt-pending]",x.pending.length),p("[data-mq-cnt-approved]",x.approved.length),p("[data-mq-cnt-rejected]",x.rejected.length);let o=x.readFailed||x.pending.length===0;x.readFailed&&s.querySelectorAll("[data-mq-action]").forEach(n=>{n.disabled=!0}),s.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=o});let i=x.pending[0],c=s.querySelector("[data-mq-oldest]");if(c){let n=i?M(i):null;c.textContent=n!=null?`oldest: ${n}s`:""}p("[data-mq-throughput]",x.stats.throughput.toFixed?x.stats.throughput.toFixed(1):x.stats.throughput),p("[data-mq-avg-review]",x.stats.avg_review_sec.toFixed?x.stats.avg_review_sec.toFixed(1):x.stats.avg_review_sec),p("[data-mq-auto-rate]",Math.round(x.stats.auto_reject_pct||0)+"%"),e===0&&w()}let A=0,T=0;async function I(){let s=++A;try{let e=await fetch(f,{credentials:"same-origin"});if(!e.ok)throw new Error("HTTP "+e.status);let d=await e.json();if(![d.pending,d.approved,d.rejected].every(Array.isArray))throw new Error("Invalid queue");if(s<T)return;x.pending=d.pending,x.approved=d.approved,x.rejected=d.rejected,x.lastUpdated=new Date,x.readFailed=!1,Object.assign(x.stats,d.stats),typeof d.auto_reject_sec=="number"&&(x.autoRejectSec=d.auto_reject_sec)}catch{if(s<T)return;x.readFailed=!0}T=s,P()}async function H(s,e,d){if(window.csrfFetch)try{let m=await window.csrfFetch("/admin/modqueue/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:s,...d||{}})});if(m.ok){let b=(d?.action||e)==="approve",p=e==="bulk"?ServerI18n.t(b?"mqBulkApproved":"mqBulkRejected",{n:(await m.json()).applied}):ServerI18n.t(b?"modqueueToastApproved":"modqueueToastRejected");window.showToast?.(p,!0),I()}else{let b=await m.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:b.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function S(){return`
      <div id="${v}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
        <!-- 2026-07-30 \u4F7F\u7528\u8005\u6307\u793A\uFF1A\u79FB\u9664\u5340\u584A page-head\u2014\u2014\u5206\u9801\u5217\u5DF2\u9078\u4E2D\u300C\u5BE9\u6838
             \u4F47\u5217\u300D\u3001\u9EB5\u5305\u5C51\u4E5F\u5BEB\u4E86\uFF0C\u9019\u689D\u6A19\u984C\u7D14\u91CD\u8907\u3002\u8AAA\u660E\u7531\u4E0B\u65B9 admin-mq__hint
             \u627F\u63A5\u3002\u540C\u7406\u9069\u7528\u5176\u4ED6\u5BE9\u6838\u5206\u9801\uFF08BANS/BLACKLIST\u2026\uFF09\uFF0C\u672C\u6B21\u5148\u52D5\u4F47\u5217\u3002 -->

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

        <!-- Integration hint -->
        <div class="admin-mq__hint">
          ${ServerI18n.t("modqueueHintLine")}
        </div>

        <!-- Swimlane body -->
        <div class="admin-mq__body">
          <div class="admin-mq__col">
            <div class="admin-mq__col-head admin-mq__col-head--pending">
              <span class="admin-mq__col-dot" style="background:var(--color-warning, #fbbf24)"></span>
              <span class="admin-mq__col-title">${ServerI18n.t("mqStatePending")}</span>
              <span class="admin-mq__col-count" data-mq-cnt-pending>0</span>
              <span class="admin-mq__col-badge" data-mq-oldest></span>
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
      </div>`}function g(){let s=document.getElementById(v);s&&s.addEventListener("click",async e=>{let d=e.target.closest("[data-mq-action]");if(d){let b=d.dataset.mqId,p=d.dataset.mqAction;(p==="approve"||p==="reject")&&H(b,p);return}let m=e.target.closest("[data-mq-bulk]");if(m){let b=m.dataset.mqBulk,p=b==="approve-low";if(!await window.HudConfirm?.open({icon:p?"\u2713":"\u2298",title:p?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:p?"warn":"danger",body:p?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:p?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||x.readFailed)return;let i=b.startsWith("approve")?"approve":"reject",c=b.endsWith("low")?"low":"high";H(null,"bulk",{action:i,severity:c})}})}function h(){let s=document.querySelector(".admin-dash-grid"),e=document.getElementById(v);if(!e)return;let d=(location.hash||"").replace("#/","").split("/"),m=s?.dataset.activeRoute||d[0]||"",b=s?.dataset.activeLeaf||d[1]||"",p=m==="modqueue"||m==="moderation"&&(b==="queue"||b===""||b==="moderation");e.style.display=p?"":"none",p?(x.timer||(I(),x.timer=setInterval(I,4e3)),x.countdownTimer||(x.countdownTimer=setInterval(P,1e3))):(x.timer&&(clearInterval(x.timer),x.timer=0),x.countdownTimer&&(clearInterval(x.countdownTimer),x.countdownTimer=0))}function u(){let s=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!s||document.getElementById(v)||(s.insertAdjacentHTML("beforeend",S()),g(),P(),h())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(v)&&u(),h()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",h),document.addEventListener("admin-panel-rendered",()=>{u(),h()}),u()})})()});var wt=we(()=>{(function(){"use strict";let v="sec-modbans-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(I){return String(I).replace(/[&<>"']/g,function(H){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[H]})},l=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],L={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},F={fingerprint:"FP",ip:"IP",nick:"NICK"},x={rows:[],refreshTimer:0};async function W(){try{let I=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!I.ok)return;let H=await I.json();x.rows=Array.isArray(H.bans)?H.bans:[],M()}catch{}}function R(I){if(!I||I<=0)return"\u2014";let H=Math.floor(I/86400),S=Math.floor(I%86400/3600),g=Math.floor(I%3600/60);return H>0?`${H}d ${S}h`:S>0?`${S}h ${g}m`:`${g}m`}function N(I){let H=I.target_kind;return H==="fingerprint"?`fp:${(I.target||"").slice(0,8)}`:H==="nick"?`@${I.target}`:I.target||"\u2014"}function M(){let I=document.querySelector("[data-modbans-list]");if(!I)return;let H=x.rows||[],S=document.querySelector("[data-modbans-count]");if(S&&(S.textContent=String(H.length)),H.length===0){I.innerHTML="";let g=window.AdminEmpty.render("blacklist");g.dataset.emptyKind="modbans",I.appendChild(g);return}I.innerHTML=H.map(function(g){let h=g.status==="expired",u=g.status==="permanent",s="admin-modbans-chip is-"+g.status,e=u?ServerI18n.t("modbansPermanent"):h?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:R(g.remaining_s)}),d=encodeURIComponent(g.target_kind)+"|"+encodeURIComponent(g.target);return`
        <div class="admin-modbans-row ${h?"is-expired":""}">
          <span class="admin-modbans-target">${f(N(g))}</span>
          <span class="admin-modbans-kind">${f(F[g.target_kind]||g.target_kind)}</span>
          <span class="admin-modbans-reason">${f(g.reason||"\u2014")}</span>
          <span class="${s}">
            ${g.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${f(e)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${d}"
            ${h?"disabled":""}
            title="${h?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${h?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function B(I){let H=I||{},S=H.kind||"ban",g=window.HudConfirm,h=!H.target,u=H.target_kind||"fingerprint",s=H.target||"";return new Promise(function(e){if(!g){e(!1);return}let d=86400,m=!1,b=12,p="hour",o=document.createElement("div");o.className="admin-modbans-modal-body",o.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${f(L[u]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${f(F[u]||"?")} ${f((S||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${f(s?N({target_kind:u,target:s}):"\u2014")}</div>
          </div>
        </div>
        ${h?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(V){return`<button type="button" class="admin-modbans-modal-preset${V===u?" is-active":""}"
                data-modbans-target-kind="${V}">${f(L[V])} ${f(F[V])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${l.map(function(V){return`<button type="button" class="${"admin-modbans-modal-preset"+(V.defaultPick?" is-active":"")+(V.permanent?" is-permanent":"")}" data-modbans-duration="${V.val}">${V.labelKey?ServerI18n.t(V.labelKey):V.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let i=o.querySelector("[data-modbans-custom-row]"),c=o.querySelector("[data-modbans-custom-input]"),n=o.querySelector("[data-modbans-custom-seconds]"),a=o.querySelector("[data-modbans-when]"),t=o.querySelector("[data-modbans-custom]"),r=o.querySelector("[data-modbans-target]"),y=o.querySelector("[data-modbans-target-icon]"),_=o.querySelector("[data-modbans-target-label]"),k=o.querySelector("[data-modbans-target-val]"),D=function(){y.textContent=L[u]||"?",_.textContent=`${F[u]||"?"} ${(S||"ban").toUpperCase()}`,k.textContent=s?N({target_kind:u,target:s}):"\u2014"},G=function(){return Math.max(1,parseInt(c.value,10)||1)*(p==="day"?86400:3600)},z=function(){if(d===0){a.textContent=ServerI18n.t("modbansWhenPermanent"),a.classList.remove("is-custom");return}let V=new Date(Date.now()+d*1e3),U=K=>String(K).padStart(2,"0"),te=`${V.getFullYear()}-${U(V.getMonth()+1)}-${U(V.getDate())} ${U(V.getHours())}:${U(V.getMinutes())}`;m?(a.textContent=ServerI18n.t("modbansWhenCustom",{n:b,unit:ServerI18n.t(p==="day"?"modbansDay":"modbansHour"),stamp:te}),a.classList.add("is-custom")):(a.textContent=ServerI18n.t("modbansWhenPreset",{dur:R(d),stamp:te}),a.classList.remove("is-custom"))},E=function(){let V=G();n.textContent=`= ${V.toLocaleString()}s`,m&&(b=Math.max(1,parseInt(c.value,10)||1),d=V,z())},O=o.querySelector("[data-modbans-presets]"),$=function(){m=!0,i.hidden=!1,O.querySelectorAll(".admin-modbans-modal-preset").forEach(function(V){V.classList.toggle("is-active",V===t)}),E()},q=function(V){m=!1,i.hidden=!0,O.querySelectorAll(".admin-modbans-modal-preset").forEach(function(U){U.classList.toggle("is-active",U===V)})};D(),z(),E(),o.addEventListener("click",function(V){let U=V.target.closest("[data-modbans-target-kind]");if(U){u=U.dataset.modbansTargetKind,U.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(Q){Q.classList.toggle("is-active",Q===U)}),D();return}if(V.target.closest("[data-modbans-custom]")){$();return}let te=V.target.closest("[data-modbans-custom-unit]");if(te){p=te.dataset.modbansCustomUnit||"hour",o.querySelectorAll("[data-modbans-custom-unit]").forEach(function(Q){Q.classList.toggle("is-active",Q===te)}),E();return}let K=V.target.closest("[data-modbans-duration]");K&&(d=parseInt(K.dataset.modbansDuration,10)||0,q(K),z())}),c.addEventListener("input",E),r&&r.addEventListener("input",function(){s=r.value.trim(),D()});let Y=o.querySelector("[data-modbans-reason]");g.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:o,width:480}).then(function(V){if(!V){e(!1);return}if(!s){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),e(!1);return}d===0?g.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${f(N({target_kind:u,target:s}))}</b>`})}).then(function(U){if(!U){e(!1);return}C(u,s,d,Y.value.trim(),S).then(e)}):C(u,s,d,Y.value.trim(),S).then(e)})})}async function C(I,H,S,g,h){try{let u=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:I,target:H,duration_s:S,reason:g||"",kind:h||"ban"})});if(!u.ok)throw new Error(`HTTP ${u.status}`);return window.showToast&&window.showToast(S===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:R(S)}),!0),W(),!0}catch(u){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:u.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function w(I){let H=(I||"").split("|");if(H.length!==2)return;let S=decodeURIComponent(H[0]),g=decodeURIComponent(H[1]);try{let h=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:S,target:g})});if(!h.ok)throw new Error(`HTTP ${h.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),W()}catch(h){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:h.message||ServerI18n.t("modbansUnknownError")}),!1)}}function P(){return`
      <div id="${v}" class="admin-modbans-page hud-page-stack lg:col-span-2">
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
      </div>`}function A(){let I=document.getElementById(v);if(!I||I.dataset.modbansBound==="1")return;I.dataset.modbansBound="1",I.addEventListener("click",function(S){if(S.target.closest("[data-modbans-add]")){B({kind:"ban"});return}let g=S.target.closest("[data-modbans-unban]");g&&!g.disabled&&w(g.dataset.modbansUnban)});let H=I.querySelector("[data-modbans-list]");H&&window.AdminSkeletons&&!H.children.length&&H.appendChild(window.AdminSkeletons.listRows({rows:4}))}function T(){let I=document.getElementById("settings-grid");!I||document.getElementById(v)||(I.insertAdjacentHTML("beforeend",P()),A(),W(),x.refreshTimer||(x.refreshTimer=setInterval(W,3e4)))}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&T()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&T()}),window.ModBans={openPicker:B,refreshList:W,formatTarget:N,formatRemaining:R}})()});var yt=we(()=>{(function(){"use strict";let v="admin-mobile-nav-root",f=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],l=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],L={dashboard:"live",messages:"live",broadcast:"overlay","viewer-config":"viewer",display:"viewer",themes:"viewer",appearance:"viewer",security:"system",backup:"system",integrations:"system",extensions:"system",firetoken:"system",webhooks:"system",plugins:"system","api-tokens":"system",scheduler:"system",automation:"system",modqueue:"moderation",modbans:"moderation",fingerprints:"moderation",ratelimit:"moderation",audit:"history",replay:"history",fonts:"assets"},F=!1,x=0;function W(){return`
      <nav id="${v}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${l.map(T=>`
            <button type="button" class="admin-mobile-nav__o-row" data-mn-route="${T.route}">
              <span class="admin-mobile-nav__o-icon">${T.icon}</span>
              <span class="admin-mobile-nav__o-txt">
                <span class="admin-mobile-nav__o-label">${T.labelKey?ServerI18n.t(T.labelKey):T.label}</span>
                <span class="admin-mobile-nav__o-desc">${T.descKey?ServerI18n.t(T.descKey):T.desc||""}</span>
              </span>
              <span class="admin-mobile-nav__o-chev">\u203A</span>
            </button>`).join("")}
          <!-- 2026-08-19\uFF1A\u767B\u51FA\u4F9D\u8A2D\u8A08\u7A3F 03 \u79FB\u5230\u5074\u6B04\u5DE6\u4E0B\u5E33\u865F\u5217\uFF0C\u4F46\u624B\u6A5F\u7684\u5074\u6B04
               \u6574\u500B display:none\uFF08\u6539\u7528\u5E95\u90E8\u5C0E\u89BD\uFF09\uFF0C\u767B\u51FA\u56E0\u6B64\u8B8A\u6210\u6478\u4E0D\u5230\u3002
               \u6536\u5728\u300C\u66F4\u591A\u300D\u62BD\u5C5C\u6700\u5E95\u2014\u2014\u4F4E\u983B\u52D5\u4F5C\u672C\u4F86\u5C31\u8A72\u5728\u9019\u4E00\u5C64\u3002 -->
          <button type="button" class="admin-mobile-nav__o-row admin-mobile-nav__o-logout" data-mn-logout>
            <span class="admin-mobile-nav__o-icon">\u23FB</span>
            <span class="admin-mobile-nav__o-txt">
              <span class="admin-mobile-nav__o-label">${ServerI18n.t("logout")}</span>
            </span>
          </button>
        </div>
        <div class="admin-mobile-nav__bar">
          ${f.map(T=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${T.id}" data-mn-route="${T.route||""}" ${T.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${T.icon}</span>
              <span class="admin-mobile-nav__label">${T.labelKey?ServerI18n.t(T.labelKey):T.label}</span>
              ${T.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${T.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function R(){let T=(location.hash||"").replace(/^#\//,"").split("/")[0]||"",I=L[T]||T;return f.some(H=>H.id===I)?I:l.some(H=>H.route===I)?"more":""}function N(){let T=document.getElementById(v);if(!T)return;let I=R();T.querySelectorAll("[data-mn-tab]").forEach(H=>{H.classList.toggle("is-active",H.dataset.mnTab===I),H.dataset.mnTab!=="more"&&H.setAttribute("aria-current",H.dataset.mnTab===I?"page":"false")})}function M(T){let I=document.getElementById(v);if(!I)return;F=T,I.dataset.overflow=T?"open":"closed",I.querySelector("[data-mn-overflow]").hidden=!T,I.querySelector("[data-mn-backdrop]").hidden=!T;let H=I.querySelector("[data-mn-tab='more']");H?.classList.toggle("is-active",T),H?.setAttribute("aria-expanded",T?"true":"false")}function B(T){if(T.target.closest("[data-mn-backdrop]")){M(!1);return}if(T.target.closest("[data-mn-logout]")){M(!1);let S=document.getElementById("logoutButton");S&&S.click();return}let I=T.target.closest("[data-mn-tab]");if(I){if(I.dataset.mnTab==="more"){M(!F);return}M(!1),I.dataset.mnRoute&&(location.hash="#/"+I.dataset.mnRoute);return}let H=T.target.closest("[data-mn-route]");H&&H.classList.contains("admin-mobile-nav__o-row")&&(M(!1),location.hash="#/"+H.dataset.mnRoute)}function C(){if(document.hidden)return!1;let T=document.getElementById(v);return!!T&&window.getComputedStyle(T).display!=="none"}async function w(){if(C())try{let T=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!T.ok)return;let I=await T.json(),H=Array.isArray(I.pending)?I.pending.length:0;x=H;let S=document.querySelector("[data-mn-badge='pending']");if(!S)return;S.textContent=String(H),S.hidden=!(H>0)}catch{}}function P(){if(window.matchMedia?.("(min-width: 769px)").matches)return;let T=0;function I(){let H=document.activeElement,S=H&&(H.tagName==="INPUT"||H.tagName==="TEXTAREA"||H.isContentEditable);document.body.classList.toggle("admin-mobile-nav--hidden",!!S)}document.addEventListener("focusin",()=>{cancelAnimationFrame(T),T=requestAnimationFrame(I)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(T),T=requestAnimationFrame(()=>setTimeout(I,50))})}function A(){document.getElementById(v)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",W()),document.addEventListener("click",B),window.addEventListener("hashchange",()=>{M(!1),N()}),N(),w(),setInterval(w,8e3),document.addEventListener("visibilitychange",w),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",w),P())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",A):A()})()});var St=we(()=>{(function(){"use strict";var v="admin-session-expired-root",f=!1,l=null;function L(N,M){try{var B=window.ServerI18n&&ServerI18n.t(N);return B&&B!==N?B:M}catch{return M}}function F(){var N=document.getElementById(v);if(N&&N.remove(),document.body.classList.remove("is-session-expired"),f=!1,l&&l.focus)try{l.focus()}catch{}l=null}function x(N){if(N.key==="Tab"){var M=document.getElementById(v);if(M){var B=M.querySelectorAll("input, button");if(B.length){var C=B[0],w=B[B.length-1];N.shiftKey&&document.activeElement===C?(N.preventDefault(),w.focus()):!N.shiftKey&&document.activeElement===w&&(N.preventDefault(),C.focus())}}}}function W(){if(!(f||document.getElementById(v))){f=!0,l=document.activeElement,document.body.classList.add("is-session-expired");var N=document.createElement("div");N.id=v,N.className="admin-sx",N.setAttribute("role","alertdialog"),N.setAttribute("aria-modal","true"),N.setAttribute("aria-labelledby","admin-sx-title"),N.setAttribute("aria-describedby","admin-sx-body"),N.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+L("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+L("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+L("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+L("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+L("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+L("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(N),document.addEventListener("keydown",x,!0);var M=N.querySelector("#admin-sx-password");setTimeout(function(){try{M.focus()}catch{}},30),N.querySelector("[data-sx-form]").addEventListener("submit",function(B){B.preventDefault(),R(N,M)})}}function R(N,M){var B=N.querySelector("[data-sx-error]"),C=N.querySelector(".admin-sx__submit");B.hidden=!0,C.disabled=!0;var w=new URLSearchParams;w.set("password",M.value),N.querySelector("#admin-sx-remember").checked&&w.set("remember","1");var P=window.__adminRawFetch||window.fetch;P.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:w.toString()}).then(function(A){return A.json().then(function(T){return{status:A.status,data:T}},function(){return{status:A.status,data:{}}})}).then(function(A){if(C.disabled=!1,A.status===200&&A.data&&A.data.ok){var T=document.querySelector('meta[name="csrf-token"]');T&&A.data.csrf_token&&(T.content=A.data.csrf_token),document.removeEventListener("keydown",x,!0),F(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(L("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}A.status===429?B.textContent=L("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):B.textContent=L("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),B.hidden=!1,M.select()}).catch(function(){C.disabled=!1,B.textContent=L("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),B.hidden=!1})}window.AdminSessionExpired={open:W,close:F,isOpen:function(){return f}}})()});var kt=we(()=>{(function(){"use strict";let v="admin-reconnect-banner",F=0,x=0,W="ok",R=0,N=5e3,M=!1,B=0;function C(s){if(W!==s){if(W=s,s==="ok"||s==="dismissed"){P(),s==="ok"&&(F=0,x=0,N=5e3);return}w()}}function w(){let s=document.getElementById(v);s||(s=document.createElement("div"),s.id=v,s.className="admin-rcb",s.setAttribute("role","status"),s.setAttribute("aria-live","polite"),document.body.insertBefore(s,document.body.firstChild)),s.dataset.state=W;let e=W==="exhausted",d=e?"admin-rcb--crimson":"admin-rcb--amber";s.className=`admin-rcb ${d}`,s.innerHTML=e?T():A(),s.querySelector("[data-rcb-action='retry']")?.addEventListener("click",H),s.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>C("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",e),B||(B=setInterval(I,250))}function P(){let s=document.getElementById(v);s&&s.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),B&&(clearInterval(B),B=0)}function A(){let s=Math.max(0,(R-Date.now())/1e3),e=N/1e3,d=Math.min(100,(e-s)/e*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:x})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${d}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function T(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function I(){if(W!=="reconnecting")return;let s=document.getElementById(v);if(!s)return;let e=Math.max(0,(R-Date.now())/1e3),d=N/1e3,m=Math.min(100,(d-e)/d*100),b=s.querySelector(".admin-rcb__progress-fill");b&&(b.style.width=m+"%")}function H(){x=0,F=0,N=5e3,C("reconnecting"),S()}async function S(){try{let s=await fetch("/admin/bootstrap",{credentials:"same-origin"});s.ok?g():s.status===401||s.status===403?C("ok"):h()}catch{h()}}function g(){C("ok")}function h(){if(F+=1,x+=1,x>=10){C("exhausted");return}F>=3&&(N=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,x-1))),R=Date.now()+N,C("reconnecting"),setTimeout(S,N))}function u(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let s=window.csrfFetch,e=window.fetch;window.__adminRawFetch=e,document.addEventListener("admin:session-restored",()=>{M=!1,g()});async function d(m){try{let b=await m;return b&&b.ok?W!=="ok"&&W!=="dismissed"&&g():b&&b.status===401&&!M?(M=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):b&&b.status>=500&&h(),b}catch(b){throw h(),b}}typeof s=="function"&&(window.csrfFetch=function(){return d(s.apply(this,arguments))}),window.fetch=function(m,b){let p=typeof m=="string"?m:m&&m.url||"",o=e.call(this,m,b);return p.startsWith("/admin/")||p.indexOf("//")===-1&&p.startsWith("admin/")?d(o):o}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})()});var It=we(()=>{(function(){"use strict";let v="admin-help-drawer-root",f={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},l=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],L=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function F(A){return A==null?"":String(A).replace(/[&<>"']/g,function(T){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[T]})}function x(){let A=(location.hash||"").replace("#/","").split("/")[0]||"";return f[A]?A:"_default"}function W(){return`
      <div id="${v}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function R(){let A=f[x()],T=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",I=A.titleKey?ServerI18n.t(A.titleKey):A.title,H=A.tipKeys.map(u=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${F(typeof u=="string"?ServerI18n.t(u):u.literal)}</span>
      </div>`).join(""),S=A.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${F(ServerI18n.t(A.fieldTipKey))}</span>
      </div>`:"",g=l.map(u=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${F(u.term)}</div>
        <div class="admin-help__glossary-def">${F(ServerI18n.t(u.defKey))}</div>
      </div>`).join(""),h=L.map(u=>`
      <a class="admin-help__resource" href="${F(u.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${F(u.label)}</span>
        <span class="admin-help__resource-url">${F(u.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${F(I)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${H}</div>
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
          <div class="admin-help__glossary">${g}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${h}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${T?"v"+F(T):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function N(){let A=document.getElementById(v);A||(document.body.insertAdjacentHTML("beforeend",W()),A=document.getElementById(v),A.addEventListener("click",T=>{if(T.target.closest("[data-help-close]")){M();return}T.target.closest("[data-help-shortcuts]")&&(M(),window.AdminShortcuts&&window.AdminShortcuts.open())})),A.querySelector("[data-help-body]").innerHTML=R(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",C)}function M(){let A=document.getElementById(v);A&&A.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",C)}function B(){document.getElementById(v)?M():N()}function C(A){A.key==="Escape"&&(A.preventDefault(),M())}function w(A){let T=A.target;T&&(T.tagName==="INPUT"||T.tagName==="TEXTAREA"||T.isContentEditable)||A.key==="F1"&&(A.preventDefault(),B())}function P(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",w)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),window.AdminHelp={open:N,close:M,toggle:B}})()});var Tt=we(()=>{(function(){"use strict";var v="admin-shortcuts-root",f=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function l(h,u){try{var s=window.ServerI18n&&ServerI18n.t(h);return s&&s!==h?s:u}catch{return u}}function L(h,u){window.showToast&&window.showToast(h,u!==!1)}function F(h,u){return(window.csrfFetch||window.fetch)(h,u||{})}function x(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function W(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function R(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function N(){var h="idle";try{var u=await fetch("/admin/poll/status",{credentials:"same-origin"});u.ok&&(h=(await u.json()).state||"idle")}catch{}if(h==="idle"){location.hash="#/polls",L(l("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var s=h==="active";try{var e=await F(s?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!e.ok)throw new Error("HTTP "+e.status);L(l(s?"ksToastPollEnded":"ksToastPollStarted",s?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{L(l("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function M(h){return f?h.metaKey:h.ctrlKey}var B=f?"\u2318":"Ctrl",C=[{group:"global",keys:[B,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(h){return M(h)&&(h.key==="k"||h.key==="K")},run:x},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(h){return h.key==="?"&&!M(h)&&!h.altKey||h.key==="/"&&M(h)},run:function(){H()}},{group:"global",keys:[B,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(h){return M(h)&&h.shiftKey&&(h.key==="d"||h.key==="D")},run:W},{group:"global",keys:[B,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(h){return M(h)&&h.shiftKey&&h.key==="Backspace"},run:R},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(h){return!M(h)&&"jkJK".indexOf(h.key)>=0},run:function(h){window.AdminLiveFeed.moveFocus(h.key==="j"||h.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(h){return!M(h)&&(h.key==="b"||h.key==="B")},run:function(h){window.AdminLiveFeed.blockFocused(h.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(h){return!M(h)&&h.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(h){return!M(h)&&(h.key==="p"||h.key==="P")},run:N}];function w(h){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(h):h==null?"":String(h).replace(/[&<>"']/g,function(u){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[u]})}function P(h){return C.filter(function(u){return u.group===h}).map(function(u){var s=u.keys.map(function(e){return e==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+w(e)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+w(l(u.labelKey,u.fallback))+'</span><span class="admin-ks__keys">'+s+"</span></div>"}).join("")}function A(){var h=document.getElementById(v);h&&h.remove(),document.removeEventListener("keydown",T,!0)}function T(h){(h.key==="Escape"||h.key==="?")&&(h.preventDefault(),A())}function I(){if(!document.getElementById(v)){var h=document.createElement("div");h.id=v,h.className="admin-ks",h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.setAttribute("aria-labelledby","admin-ks-title"),h.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+w(l("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+w(l("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+P("global")+'</div><div class="admin-ks__group-label">'+w(l("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+P("feed")+'</div><p class="admin-ks__note">'+w(l("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+w(l("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(h),h.addEventListener("click",function(s){s.target.closest("[data-ks-close]")&&A()}),document.addEventListener("keydown",T,!0);var u=h.querySelector(".admin-ks__close");u&&setTimeout(function(){try{u.focus()}catch{}},30)}}function H(){document.getElementById(v)?A():I()}function S(h){if(!h)return!1;if(h.isContentEditable)return!0;var u=(h.tagName||"").toLowerCase();return u==="input"||u==="textarea"||u==="select"}function g(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(h){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var u=S(document.activeElement),s=0;s<C.length;s++){var e=C[s];if(e.group==="feed"){if(u||!g())continue}else if(u&&!M(h))continue;if(e.match(h)){h.preventDefault(),e.run(h);return}}}),window.AdminShortcuts={open:I,close:A,toggle:H,list:function(){return C.slice()}}})()});var _t=we(()=>{(function(){"use strict";let v="theme-mode",f="admin-theme-mode",l="admin-theme-toggle";(function(){try{if(localStorage.getItem(v)!=null)return;let w=localStorage.getItem(f);(w==="light"||w==="dark"||w==="auto")&&(localStorage.setItem(v,w),localStorage.removeItem(f))}catch{}})();function F(){try{let C=localStorage.getItem(v);if(C==="light"||C==="dark"||C==="auto")return C}catch{}return"auto"}function x(C){try{localStorage.setItem(v,C)}catch{}}function W(C){let w=document.documentElement;C==="auto"?w.removeAttribute("data-theme"):w.setAttribute("data-theme",C),N(C)}function R(C){return C==="light"||C==="dark"?C:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function N(C){let w=document.getElementById(l);if(!w)return;let P=R(C);w.dataset.mode=C,w.dataset.effective=P,w.textContent=C==="auto"?"\u25D0":P==="light"?"\u2600":"\u263E",w.title=C==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:P==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):C==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function M(){let C=F(),w=C==="auto"?"light":C==="light"?"dark":"auto";x(w),W(w)}function B(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let C=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,w=document.getElementById(l);if(w){C&&w.classList.contains("admin-theme-toggle--floating")&&C.parentNode&&!C.parentNode.contains(w)&&(w.classList.remove("admin-theme-toggle--floating"),C.parentNode.insertBefore(w,C));return}let P=document.createElement("button");P.id=l,P.type="button",P.className="admin-theme-toggle",P.addEventListener("click",M),C&&C.parentNode?C.parentNode.insertBefore(P,C):(P.classList.add("admin-theme-toggle--floating"),document.body.appendChild(P)),N(F())}if(W(F()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{F()==="auto"&&N("auto")})}catch{}window.addEventListener("storage",C=>{C.key===v&&W(F())}),window.AdminThemeSwitcher={getMode:F,setMode:function(C){C!=="auto"&&C!=="light"&&C!=="dark"||(x(C),W(C),N(C),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:C}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{B(),new MutationObserver(B).observe(document.body,{childList:!0,subtree:!0})}):(B(),new MutationObserver(B).observe(document.body,{childList:!0,subtree:!0}))})()});var Et=we(()=>{(function(){"use strict";var v={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},f=[];window.DanmuStore={get:function(l){return v[l]},set:function(l,L){v[l]=L,f.forEach(function(F){F(l,L)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+l,L)},subscribe:function(l){f.push(l)},getAll:function(){return Object.assign({},v)}}})()});var $t=we(()=>{(function(){"use strict";let v=window.DANMU_CONFIG||{},f=Number(v.loginLimit)>0?Number(v.loginLimit):5,l=Number(v.loginWindow)>0?Number(v.loginWindow):300,L=0;function F(){return window.__adminCtx||{}}function x(){let M=F();return typeof M.getSettings=="function"?M.getSettings()||{}:{}}function W(){let M=x();if(M&&typeof M.OpsContact<"u"){let B=M.OpsContact;if(Array.isArray(B))return B[3]||B[0]||null;if(typeof B=="string")return B}return null}function R(){let M=F().appContainer||document.getElementById("app-container");if(!M)return;let B=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";M.innerHTML=`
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
    `;let C=M.querySelector("[data-login-reveal]");C&&C.addEventListener("click",()=>{let T=document.getElementById("password");if(!T)return;let I=T.type==="text";T.type=I?"password":"text",C.textContent=ServerI18n.t(I?"adminLoginReveal":"adminLoginHide");try{T.focus()}catch{}});let w=document.getElementById("loginForm"),P=document.getElementById("password"),A=document.getElementById("loginAttemptsHint");if(w){try{let T=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(T)&&T>0){L=T;let I=Math.max(0,f-L);if(A&&L>0&&I>0){A.hidden=!1;let H=document.getElementById("password");H&&H.classList.add("is-error"),A.textContent=ServerI18n.t("loginAttemptsRemaining",{n:I,min:Math.max(1,Math.ceil(l/60))})}}}catch{}w.addEventListener("submit",async T=>{if(T.preventDefault(),!P)return;let I=new URLSearchParams;I.set("password",P.value),document.getElementById("admin-login-remember")?.checked&&I.set("remember","1");try{let H=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:I.toString(),redirect:"manual"});if(H.status===429){let S=H.headers.get("Retry-After"),g=parseInt(S,10),h=Number.isFinite(g)&&g>0?g:l;N(h);return}L+=1;try{sessionStorage.setItem("admin_login_attempts",String(L))}catch{}window.location.reload()}catch(H){console.error("Login submit failed:",H),A&&(A.hidden=!1,A.textContent=ServerI18n.t("networkError"))}})}}function N(M){let B=document.getElementById("adminLoginCard");if(!B)return;let C=W(),w=C?`<a class="admin-lockout-contact" href="${C}" target="_blank" rel="noopener noreferrer">${ServerI18n.t("lockoutContactAdmin")}</a>`:"";B.classList.add("admin-lockout-card"),B.innerHTML=`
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
    `;let P=document.getElementById("lockoutCountdown"),A=M,T=H=>{let S=Math.floor(H/60),g=H%60;return`${String(S).padStart(2,"0")}:${String(g).padStart(2,"0")}`};P&&(P.textContent=T(A));let I=setInterval(()=>{A-=1,P&&(P.textContent=T(Math.max(0,A))),A<=0&&(clearInterval(I),L=0,R(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:R,renderLockout:N}})()});var Lt=we(()=>{(function(){"use strict";function v(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function f(E){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(E):String(E??"").replace(/[&<>"']/g,O=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[O])}async function l(){try{let E=v();await E.prime();let O=E.get("history_stats"),$=W(),[q,Y,V]=await Promise.all([O?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"}),fetch("/admin/session/current",{credentials:"same-origin"}).catch(()=>null)]);if(!Y.ok)return;let U=O||(q&&q.ok?await q.json():null);if(!U)return;let K=((await Y.json()).distribution||[]).reduce((ce,ve)=>ve.count>(ce?.count||-1)?ve:ce,null),Q=K?K.count:0,ae=K?(K.hour||"").slice(-5):"\u2014",de=document.querySelector('[data-kpi="peak"]');de&&(de.querySelector("[data-kpi-value]").textContent=Q.toLocaleString());let se=document.querySelector('[data-kpi="unique-fp"]');if(se){let ce=new Set;(U.records||[]).forEach(ve=>{let _e=ve.fingerprint||ve.fp||ve.user_fingerprint;_e&&ce.add(_e)}),se.querySelector("[data-kpi-value]").textContent=ce.size.toLocaleString()}let le=V&&V.ok?await V.json():null;R($)&&M(le)}catch{}}let L=null,F=null,x=0;function W(){return++x}function R(E){return E===x}function N(){let E=document.querySelector('[data-kpi="session"] [data-kpi-value]');if(!E)return;let O=L?u(L):"\u2014";E.textContent!==O&&(E.textContent=O)}function M(E){let O=!!(E&&E.status==="live"&&E.started_at),$=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if($){let q=O&&typeof E.message_count=="number"?E.message_count.toLocaleString():"\u2014";$.textContent!==q&&($.textContent=q)}L=O?E.started_at:null,N(),O&&!F?F=setInterval(N,1e3):!O&&F&&(clearInterval(F),F=null)}function B(E,O){let $=document.querySelector(E);if($){if(typeof O!="number"||O<=0){$.hidden=!0;return}$.hidden=!1,$.textContent=O>999?"999+":String(O)}}async function C(){try{let E=v();await E.prime();let O=E.get("blacklist"),$=E.get("widgets"),q=E.get("history_stats"),Y=E.get("effects");B("[data-count-blacklist]",Array.isArray(O)?O.length:0),B("[data-count-widgets]",Array.isArray($?.widgets)?$.widgets.length:0),B("[data-count-messages]",q?.stats?.last_24h||0),B("[data-count-effects]",Array.isArray(Y?.effects)?Y.effects.length:0);try{let V=await fetch("/admin/plugins/list",{credentials:"same-origin"});if(V.ok){let U=await V.json();B("[data-count-plugins]",Array.isArray(U?.plugins)?U.plugins.length:0)}}catch{}}catch{}}async function w(){C(),P(),G()}async function P(){let E=document.querySelector("[data-dash-poll-body]"),O=document.querySelector("[data-dash-poll-timer]");if(E)try{let $=v();await $.prime();let Y=$.get("metrics");if(!Y){let Q=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Q.ok)return;Y=await Q.json()}let V=Y.poll_state;if(!V||!V.active||!Array.isArray(V.options)||V.options.length===0){E.innerHTML=`<div class="admin-dash-empty">${ServerI18n.t("dashNoPollHint")}</div>`,O&&(O.textContent="");return}let U=V.options.reduce((Q,ae)=>Q+(ae.votes||0),0),te=["A","B","C","D","E","F"],K=0;if(V.options.forEach((Q,ae)=>{(Q.votes||0)>(V.options[K].votes||0)&&(K=ae)}),E.innerHTML=`<div class="admin-dash-poll-question" style="font-size:13px;margin-bottom:8px">${f(V.question||ServerI18n.t("dashPollRunning"))}</div>`+V.options.map((Q,ae)=>{let de=U?Math.round(Q.votes/U*100):0;return`
            <div class="admin-dash-poll-opt ${ae===K&&U>0?"is-winner":""}">
              <div class="row">
                <span class="tag">${te[ae]||String(ae+1)}</span>
                <span class="label">${f(Q.label||"")}</span>
                <span class="pct">${de}%</span>
                <span class="votes">${ServerI18n.t("dashVotesUnit",{n:Q.votes||0})}</span>
              </div>
              <div class="bar"><span style="width:${de}%"></span></div>
            </div>`}).join("")+`<div class="admin-dash-empty" style="padding:6px 4px;margin-top:4px;font-size:11px">${ServerI18n.t("dashPollTotalLine",{n:U})}</div>`,O){let Q=V.remaining_seconds;O.textContent=typeof Q=="number"&&Q>0?ServerI18n.t("dashPollRemaining",{mm:Math.floor(Q/60),ss:String(Q%60).padStart(2,"0")}):"\u25CF LIVE"}}catch{}}function A(E){let O=E.visible!==!1,$=E.config&&E.config.title||E.type||"widget",q=(E.type||"widget").toUpperCase(),Y=(E.position||"\u2014").toUpperCase(),V=O?"var(--color-success, #86efac)":"var(--color-warning, #fbbf24)",U=E.created_at&&O?Math.max(0,Math.floor(Date.now()/1e3-E.created_at)):null,te=U!=null?(()=>{let K=Math.floor(U/86400),Q=Math.floor(U%86400/3600),ae=Math.floor(U%3600/60),de=U%60;return K>0?`UPTIME \xB7 ${K}d ${String(Q).padStart(2,"0")}h`:Q>0?`UPTIME \xB7 ${Q}:${String(ae).padStart(2,"0")}:${String(de).padStart(2,"0")}`:`UPTIME \xB7 ${ae}:${String(de).padStart(2,"0")}`})():`STATUS \xB7 ${O?"RUNNING":"PAUSED"}`;return`
      <div class="admin-dash-widget-tile" data-widget-id="${f(E.id)}">
        <div class="admin-dash-widget-tile-head">
          <span class="dot" style="background:${V}"></span>
          <span class="kind">${f(q)}</span>
          <span class="cat">${f(Y)}</span>
        </div>
        <div class="title">${f($)}</div>
        <div class="uptime">${te}</div>
        <div class="actions">
          <button type="button" class="admin-ui-chip admin-dash-widget-action${O?" is-active":""}" data-widget-action="toggle" data-running="${O?"1":"0"}">${O?"PAUSE":"RUN"}</button>
          <button type="button" class="admin-ui-chip admin-dash-widget-action" data-widget-action="config">${ServerI18n.t("uiConfig")}</button>
        </div>
      </div>`}async function T(E,O){try{let $=await window.csrfFetch("/admin/widgets/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({widget_id:E,config:{visible:!O}})});if(!$.ok)throw new Error("HTTP "+$.status);H()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastWidgetFailed"),!1)}}function I(E){E.dataset.bound!=="1"&&(E.dataset.bound="1",E.addEventListener("click",O=>{let $=O.target.closest(".admin-dash-widget-tile");if(!$)return;let q=O.target.dataset.widgetAction,Y=$.dataset.widgetId;if(!(!q||!Y)){if(q==="toggle")T(Y,O.target.dataset.running==="1");else if(q==="config"){let V=document.querySelector('[data-route="widgets"]');V&&V.click()}}}))}async function H(){let E=document.querySelector("[data-dash-widgets]");if(E)try{let O=v();await O.prime();let $=O.get("widgets");if(!$){let Y=await fetch("/admin/widgets/list",{credentials:"same-origin"});if(!Y.ok){E.innerHTML=`<div class="admin-dash-empty">${ServerI18n.t("dashNoWidgets")}</div>`;return}$=await Y.json()}let q=($.widgets||$.items||[]).slice(0,4);if(q.length===0){E.innerHTML=`<div class="admin-dash-empty">${ServerI18n.t("dashNoWidgetsEnabled")}</div>`;return}E.innerHTML='<div class="admin-dash-widget-grid">'+q.map(A).join("")+"</div>",I(E)}catch{E.innerHTML=`<div class="admin-dash-empty">${ServerI18n.t("dashNoWidgets")}</div>`}}let S=null,g=null,h=null;function u(E){let O=Math.max(0,Math.floor(Date.now()/1e3-E)),$=Math.floor(O/3600),q=Math.floor(O%3600/60),Y=O%60;return $>0?`${$}:${String(q).padStart(2,"0")}:${String(Y).padStart(2,"0")}`:`${String(q).padStart(2,"0")}:${String(Y).padStart(2,"0")}`}function s(E){let O=document.getElementById("admin-session-banner"),$=document.getElementById("sec-live-feed");if($&&$.classList.toggle("is-idle-collapsed",!(E&&E.status==="live")),O&&O.classList.toggle("is-hero",!(E&&E.status==="live")),!O)return;if(S=E,!(E&&E.status==="live"))O.hidden=!1,O.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`;else{let Y=E.started_at||Date.now()/1e3;O.hidden=!1,O.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${f(E.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
          <div class="admin-session-live-actions" data-current-behavior="${E.viewer_end_behavior||"continue"}">
            <a class="admin-ui-action admin-session-display-link" href="#/overlay" title="${ServerI18n.t("dashSessDisplayLinkTitle")}">${ServerI18n.t("dashSessDisplayLink")}</a>
            <button type="button" class="admin-ui-action is-danger admin-session-end-btn" data-sess-action="close">${ServerI18n.t("dashSessEndBtn")}</button>
          </div>
        </div>`,e(Y)}O.dataset.bound||(O.dataset.bound="1",O.addEventListener("click",m))}function e(E){h&&clearInterval(h);let O=()=>{let $=document.querySelector("[data-sess-timer]");$&&($.textContent=u(E))};O(),h=setInterval(O,1e3)}function d(){h&&(clearInterval(h),h=null)}async function m(E){let O=E.target.closest("[data-sess-action]");if(!O)return;let $=O.dataset.sessAction;if($==="open"){let q=document.querySelector("[data-sess-name]"),Y=(q?q.value:"").trim();if(!Y){q&&q.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}O.disabled=!0;try{let V=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:Y})}),U=await V.json();if(!V.ok){window.showToast&&window.showToast(U.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:Y}),!0),W(),s(U.session),M(Object.assign({message_count:0},U.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{O.disabled=!1}}else if($==="close"){let q=O.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",Y=(te,K)=>`<option value="${te}"${te===q?" selected":""}>${K}</option>`;if(!await window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${Y("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${Y("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${Y("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}))return;O.disabled=!0;let U=document.getElementById("sessCloseBehavior")?.value;if(U&&U!==q)try{await window.csrfFetch("/admin/session/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({viewer_end_behavior:U})})}catch{}try{let te=await window.csrfFetch("/admin/session/close",{method:"POST"}),K=await te.json();if(!te.ok){window.showToast&&window.showToast(K.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),d(),W(),s({status:"idle",viewer_end_behavior:K.archived&&K.archived.viewer_end_behavior||"continue"}),M(null)}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{O.disabled=!1}}}async function b(){try{let E=W(),O=await fetch("/admin/session/current",{credentials:"same-origin"});if(!O.ok)return;let $=await O.json();if(!R(E))return;s($),M($)}catch{}}function p(){b(),g&&clearInterval(g),g=setInterval(b,1e4)}function o(){g&&(clearInterval(g),g=null),d()}let i=null,c=null,n=0;function a(){let E=document.querySelector("[data-overlay-pill]"),O=c;if(!E||!O)return;E.classList.toggle("is-on",!!O.live),E.classList.toggle("is-off",!O.live);let $=E.querySelector("[data-overlay-pill-state]");if($){let q=O.live?"statusOn":"statePaused",Y=ServerI18n.t(q);$.dataset.i18n=q,$.textContent!==Y&&($.textContent=Y)}}async function t(){if(!document.querySelector("[data-overlay-pill]"))return;let E=n;try{let O=await fetch("/admin/broadcast/status",{credentials:"same-origin"});if(!O.ok)return;let $=(await O.json()).mode==="live";if(E!==n)return;c={live:$,count:c?c.count:0},a()}catch{}}function r(){a();let E=document.querySelector("[data-cockpit-overlay]"),O=window.AdminOverlayControl,$=c;if(!E||!O||!$)return;E.classList.toggle("is-on",$.live);let q=(U,te)=>{U.textContent!==te&&(U.textContent=te)},Y=E.querySelector("[data-cockpit-status]");Y&&q(Y,O.statusText($.live,$.count));let V=E.querySelector('[data-cockpit-action="toggle"]');V&&(V.dataset.i18n=O.toggleKey($.live),q(V,ServerI18n.t(V.dataset.i18n)),V.dataset.next=$.live?"standby":"live")}async function y(){let E=document.querySelector("[data-cockpit-overlay]");if(!E||E.offsetParent===null)return;let O=n,$=null,q=null;try{let U=await fetch("/overlay_status",{credentials:"same-origin"});U.ok&&($=(await U.json()).overlay_count||0)}catch{}try{let U=await fetch("/admin/broadcast/status",{credentials:"same-origin"});U.ok&&(q=(await U.json()).mode==="live")}catch{}let Y=c;if(!Y&&q===null)return;c={live:q!==null&&O===n?q:Y?Y.live:q,count:$!==null?$:Y?Y.count:0},r()}document.addEventListener("admin-overlay-state",E=>{let O=E&&E.detail||{};n+=1,c={live:!!O.live,count:typeof O.count=="number"?O.count:c?c.count:0},r()});let _=null;document.addEventListener("admin-route-applied",E=>{let O=E&&E.detail&&E.detail.route,$=O!==_;if(_=O,O!=="live"&&O!=="dashboard"){$&&O!=="overlay"&&t();return}r(),$&&y()});function k(){let E=document.querySelector("[data-cockpit-overlay]");if(!E||E.dataset.bound)return;E.dataset.bound="1",E.addEventListener("click",async q=>{let Y=q.target.closest("[data-cockpit-action]");if(!Y)return;let V=Y.dataset.cockpitAction;if(V==="clear"){window.AdminOverlayControl?.clearScreen();return}V==="toggle"&&(await window.AdminOverlayControl?.setDisplay(Y.dataset.next==="live"),y())});let O=E.parentElement&&E.parentElement.querySelector('[data-cockpit-action="idle-qr"]');O&&O.addEventListener("click",D);let $=E.parentElement&&E.parentElement.querySelector('[data-cockpit-action="poll"]');$&&$.addEventListener("click",()=>{location.hash="#/polls"})}async function D(){let E;try{let Y=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!Y.ok)throw new Error("HTTP "+Y.status);E=await Y.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let O=document.createElement("div"),$=document.createElement("div");if($.className="admin-soh-qr",$.innerHTML=E.svg,O.appendChild($),E.source==="unavailable"){let Y=document.createElement("p");Y.className="admin-soh-urlwarn",Y.textContent=E.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:E.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),O.appendChild(Y)}await window.HudConfirm?.open({icon:"\u25A6",titleText:E.url,body:O,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(E.url)}function G(){k(),y(),i&&clearInterval(i),i=setInterval(y,5e3)}function z(){i&&(clearInterval(i),i=null)}window.AdminDashboard={refreshKpi:l,refreshSummary:w,refreshSidebarBadges:C,populatePoll:P,populateWidgets:H,refreshSessionBanner:b,startSessionPolling:p,stopSessionPolling:o,refreshCockpitOverlay:y,renderCockpitOverlay:r,startCockpitPolling:G,stopCockpitPolling:z}})()});var xt=we(()=>{(function(){"use strict";let v="sec-viewer-config-defaults",f="sec-overlay-layout",l="sec-viewer-config-limits",L=["sec-themes",v,"sec-viewer-theme",l],F=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],x=window.AdminUtils&&window.AdminUtils.escapeHtml||function(j){return String(j).replace(/[&<>"']/g,function(Z){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Z]})},W=window.DANMU_CONFIG?.settingRanges||{},R=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([j,Z])=>{let ee=W[j]||{};return[j,{...Z,min:Number.isFinite(Number(ee.min))?Number(ee.min):Z.min,max:Number.isFinite(Number(ee.max))?Number(ee.max):Z.max}]})),N=[14,20,32,44,64],M=window.DANMU_CONFIG?.defaultColorPalette||[],B=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],C={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function w(j,Z){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let ee=window.ServerI18n.t(j,Z);if(ee&&ee!==j)return ee}return j}let P={};function A(j){if(P[j]!=null)return P[j];let Z=R[j];return Z?Z.step:1}function T(j,Z){P[j]=Number(Z)||A(j)}let I={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},H=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],S=["Color","FontFamily","Layout"];function g(j){return S.indexOf(j)!==-1}function h(j){let Z=I.options&&I.options[j],ee=Z&&Z[1];return Array.isArray(ee)?ee.slice():[]}function u(j){return j==="Color"?M.map(Z=>Z.replace(/^#/,"").toUpperCase()):j==="Layout"?B.map(Z=>Z.value):j==="FontFamily"?(I.fonts&&I.fonts.length?I.fonts:["NotoSansTC","Inter"]).map(ee=>typeof ee=="string"?ee:ee.name||ee.family||"").filter(Boolean):[]}function s(j,Z){return j==="Color"?String(Z||"").replace(/^#/,"").toUpperCase():String(Z||"")}function e(){return`
      <div id="${v}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${x(w("displayColParam"))}</span>
              <span>${x(w("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${x(w("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):x(w("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${x(w("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest#1284</span>
                  <span data-preview-text>${x(w("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@annie</span>
                  <span>${x(w("displayPreviewSample2"))}</span>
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
                \u21BA ${x(w("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${x(w("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${x(w("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${x(w("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${x(w("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${x(w("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${x(w("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${H.map(j=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${j.value}" />
                  <span>${j.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function d(){return`
      <details id="${f}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${x(w("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${x(w("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(w("dlMaxTracks"))}
                <span class="sub">${x(w("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(w("dlAvoidOverlap"))}
                <span class="sub">${x(w("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${x(w("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(w("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(w("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${x(w("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(w("dlSafeArea"))}
                <span class="sub">${x(w("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${x(w("dlStrokeMode"))}
                <span class="sub">${x(w("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${x(w("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${x(w("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${x(w("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${x(w("dlDimPollVotes"))}
                <span class="sub">${x(w("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${x(w("dlPollVoteOpacity"))}
                <span class="sub">${x(w("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let m=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:j=>`${Math.round(j)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:j=>`${j}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:j=>`${(+j).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:j=>`#${String(j||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:j=>j||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:j=>b(j)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function b(j){let Z=B.find(ee=>ee.value===j);return Z?w(Z.labelKey):j||"\u2014"}function p(j){let Z=window.AdminThemes;return Z&&typeof Z.segOf=="function"?Z.segOf(j):null}function o(j){let Z=I.options||{};if(j.kind==="theme")return!1;if(j.kind==="effects")return!Z.Effects||Z.Effects[0]!==!1;let ee=Z[j.key];return!!(ee&&ee[0]!==!1)}function i(j){let Z=window.AdminThemes,ee=Z&&typeof Z.styleDefaults=="function"?Z.styleDefaults():null;return ee&&ee[j]||null}function c(j){let Z=i(j);return Z&&Z.source==="theme"?Z.value:(I.options&&I.options[j]||[])[3]}function n(j){if(j.key!=="Color"&&j.key!=="FontFamily")return"";let Z=i(j.key);return Z?Z.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${x(w("styleFromTheme"))}</span>`:Z.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${x(String(Z.theme_value||""))}">${x(w("styleThemeValueUnused"))}</span>`:"":""}function a(j){let Z=o(j),ee=t(j);return(ee?`<div class="admin-dsp2-value-badge ${Z?"is-on":""}" data-value-badge>${x(ee)}</div>`:"")+n(j)}function t(j){if(j.key==="Color"||j.key==="FontFamily")return j.fmt(c(j.key));if(j.kind==="theme"){let re=p(j.key),me=C[j.key].find(pe=>pe.value===re);return me?w(me.labelKey):"\u2014"}if(j.kind==="effects")return"";let ee=(I.options&&I.options[j.key]||[])[3];return j.fmt?j.fmt(ee):ee!=null?String(ee):"\u2014"}function r(j,Z){let ee=Z[3],re=R[j.key],me=o(j);if(j.kind==="slider"){let pe=re,fe=ee!=null?Number(ee):pe.min,he=isFinite(fe)?fe:pe.min,Ce=(he-pe.min)/Math.max(1e-6,pe.max-pe.min)*100,Ee=x(w(j.labelKey));return`
        <div class="admin-dsp2-track" data-track="${j.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${j.key}" data-num-index="3"
            aria-label="${Ee}"
            min="${pe.min}" max="${pe.max}" step="${A(j.key)}" value="${x(String(he))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ce.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ce.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${j.key}" aria-label="${Ee}"
              min="${pe.min}" max="${pe.max}" step="${A(j.key)}" value="${x(String(he))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${pe.min}${pe.unit}</span><span>${pe.max}${pe.unit}</span>
            </div>
          </div>
        </div>`}if(j.kind==="size"){let pe=Number(ee);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${N.map(fe=>{let he=pe===fe;return`<button type="button" class="admin-dsp2-fchip ${he?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${fe}" aria-pressed="${he}">${fe}</button>`}).join("")}
        </div>`}if(j.kind==="color"){let pe="#"+String(ee||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${E().map(fe=>{let he=fe.slice(1),Ce=fe.toUpperCase()===pe;return`<button type="button" class="admin-dsp2-swatch ${Ce?"is-active":""}"
              data-chip-key="Color" data-chip-value="${he}"
              style="background:${fe}" aria-label="${fe}" aria-pressed="${Ce}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${x(w("specificColor"))}">
            <span class="sr-only">${x(w("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${x(pe)}" />
          </label>
        </div>
      `}if(j.key==="FontFamily"){let pe=(I.fonts&&I.fonts.length?I.fonts:["NotoSansTC","Inter"]).map(be=>{let De=typeof be=="string"?be:be.name||be.family||"",Re=typeof be=="string"?be:be.label||be.name||be.family||"";return{value:De,label:Re}}).filter(be=>be.value),fe=String(ee||""),he=me&&!!I.allowlistEdit.FontFamily,Ce=he?I.allowlistEdit.FontFamily:new Set(h("FontFamily").map(be=>s("FontFamily",be))),Ee=!he&&Ce.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${pe.map(be=>{let De=be.value===fe,Re=he?Ce.has(be.value):Ee||Ce.has(be.value),qe=["admin-dsp2-tchip",De?"is-active":"",he?"is-editing":"",me&&!Re?"is-blocked":""].filter(Boolean).join(" "),ze=he?`data-allow-key="FontFamily" data-allow-value="${x(be.value)}"`:`data-chip-key="FontFamily" data-chip-value="${x(be.value)}"`;return`<button type="button" class="${qe}" ${ze}
              aria-pressed="${he?Re?"true":"false":De?"true":"false"}">
              ${he?`<span class="admin-dsp2-allow-mark">${Re?"\u2713 ":""}</span>`:""}${x(be.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${x(w("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${y(j)}
      `}if(j.key==="Layout"){let pe=String(ee||"scroll"),fe=me&&!!I.allowlistEdit.Layout,he=fe?I.allowlistEdit.Layout:new Set(h("Layout").map(Ee=>s("Layout",Ee))),Ce=!fe&&he.size===0;return`
        <div class="admin-dsp2-tiles">
          ${B.map(Ee=>{let be=Ee.value===pe,De=fe?he.has(Ee.value):Ce||he.has(Ee.value),Re=["admin-dsp2-tile",be?"is-active":"",fe?"is-editing":"",me&&!De?"is-blocked":""].filter(Boolean).join(" "),qe=fe?`data-allow-key="Layout" data-allow-value="${Ee.value}"`:`data-chip-key="Layout" data-chip-value="${Ee.value}"`;return`<button type="button" class="${Re}" ${qe}
              aria-pressed="${fe?De?"true":"false":be?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${Ee.icon}</span>
              <span class="admin-dsp2-tile-label">${w(Ee.labelKey)}</span>
              ${fe?`<span class="admin-dsp2-allow-mark">${De?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${y(j)}
      `}if(j.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${x(w("adminNavEffects"))} \u203A</a>`;if(j.kind==="theme"){let pe=p(j.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${j.key}" role="group"
              aria-label="${x(w(j.labelKey))}">
          ${C[j.key].map(fe=>{let he=fe.value===pe;return`<button type="button" data-theme-opt="${fe.value}" class="${he?"is-active":""}"
              aria-pressed="${he?"true":"false"}">${x(w(fe.labelKey))}</button>`}).join("")}
        </span>`}return""}function y(j){if(!g(j.key)||!o(j))return"";let Z=!!I.allowlistEdit[j.key],ee=h(j.key),re=u(j.key).length||0,me=ee.length>0?w("displayAllowSummaryPartial",{n:ee.length,total:re,label:_(j.key)}):w("displayAllowSummaryAll",{total:re});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${j.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${j.key}">${x(me)}</span>
        ${Z?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${j.key}">${x(w("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${j.key}">${x(w("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${j.key}">${x(w("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${j.key}">${x(w("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function _(j){return w(j==="Color"?"displayLabelColor":j==="FontFamily"?"displayLabelFontFamily":j==="Layout"?"displayLabelLayout":"displayLabelOption")}function k(j,Z){if(j.kind!=="slider"&&j.kind!=="size"||!o(j))return"";let ee=R[j.key],re=Z[1]!=null?Z[1]:ee.min,me=Z[2]!=null?Z[2]:ee.max,pe=A(j.key),fe=(he,Ce,Ee,be)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${x(w(he))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${j.key}" data-num-index="${Ce}" ${be}
              value="${x(String(Ee))}" />
            ${ee.unit?`<span>${ee.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${fe("displayMinAudience",1,re,`min="${ee.min}" max="${ee.max}" step="${pe}"`)}
        ${fe("displayMaxAudience",2,me,`min="${ee.min}" max="${ee.max}" step="${pe}"`)}
        ${fe("mlStep","step",pe,'min="0.1" step="0.1"')}
      </div>`}function D(j){let Z=o(j),ee=x(w(j.labelKey)+" \xB7 "+w("displayColAudience")),re=x(w(Z?"displayCustomizable":"displayLocked")),me=j.fixed?`disabled aria-disabled="true" data-fixed-toggle="${j.key}"`:`data-toggle-key="${j.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${Z?"is-on":""}" ${me}
        aria-pressed="${Z?"true":"false"}" aria-label="${ee}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${re}</span>
      </button>`}function G(j){let Z=I.options&&I.options[j.key]||[!1,"","",""],ee=o(j),re=j.kind==="color"&&ee?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${ee?"is-on":"is-off"} ${j.fixed?"is-fixed":""}" data-row-key="${j.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${x(w(j.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${a(j)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${r(j,Z)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${k(j,Z)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${D(j)}</div>
      </div>${re}`}function z(){let j=document.getElementById("dsp2-rows");if(j){if(!I.options){j.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):x(w("loading"))}`;return}j.innerHTML=m.map(G).join(""),Y(),te()}}function E(){let j=h("Color");return[...new Set((j.length?j:M).map(Z=>"#"+String(Z).replace(/^#/,"").toUpperCase()).filter(Z=>/^#[0-9A-F]{6}$/.test(Z)))]}function O(j){let Z=j.slice(1).match(/.{2}/g).map(ee=>{let re=parseInt(ee,16)/255;return re<=.04045?re/12.92:((re+.055)/1.055)**2.4});return Z[0]*.2126+Z[1]*.7152+Z[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function $(j,Z="error"){I.paletteNotice={message:j,type:Z};let ee=document.querySelector("[data-palette-feedback]");ee&&(ee.textContent=j,ee.classList.toggle("is-error",Z==="error"))}function q(j,Z=!0){let ee=document.querySelector("[data-admin-color-palette]"),re=ee?.querySelector("[data-palette-preview-text]");!re||!/^#[0-9A-F]{6}$/i.test(j)||(I.palettePreview=j.toUpperCase(),re.style.color=j,ee.querySelector("[data-palette-preview-code]").textContent=j.toUpperCase(),ee.querySelectorAll("[data-palette-preview]").forEach(me=>{let pe=me.dataset.palettePreview===j.toUpperCase();me.setAttribute("aria-pressed",String(pe)),me.closest(".admin-color-palette-chip").classList.toggle("is-previewing",pe)}),Z&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(re.getAnimations().forEach(me=>me.cancel()),re.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function Y(){let j=document.querySelector("[data-admin-color-palette]");if(!j||!I.options)return;let Z=E(),ee=(I.options.ViewerColorPicker||[!0])[0]!==!1,re=I.paletteBusy?"disabled":"",me=I.palettePreview||Z[0],pe=x(I.paletteDraft),fe=I.paletteNotice;j.setAttribute("aria-busy",String(I.paletteBusy)),j.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <!-- 2026-10-29\uFF1Akey \u5F9E viewerPaletteEyebrow \u6539\u540D\u70BA viewerPaletteLabel\u3002
               \u6587\u6848\u6C92\u8B8A\uFF1B\u8A2D\u8A08\u5951\u7D04\u7981\u7684\u662F *Eyebrow / *Kicker \u9019\u7A2E\u547D\u540D\uFF08\u90A3\u4EE3\u8868
               \u300C\u4E2D\u6587\u6A19\u7C64\u65C1\u908A\u518D\u64FA\u4E00\u884C\u5927\u5BEB\u82F1\u6587\u300D\u7684\u820A\u7248\u578B\uFF09\u3002\u9019\u88E1\u7684 eyebrow \u662F
               \u4F7F\u7528\u8005\u8A9E\u8A00\u7684\u5C0F\u6A19\uFF0C\u8207\u4E0B\u65B9\u6A19\u984C\u4E0D\u91CD\u8907\u3002 -->
          <span class="admin-color-palette-eyebrow">${x(w("viewerPaletteLabel"))}</span>
          <h3 class="admin-color-palette-title">${x(w("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${x(w("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${Z.length}</strong><span>${x(w("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${Z.map((he,Ce)=>`<div class="admin-color-palette-chip" style="--palette-color:${he};--palette-ink:${O(he)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${he}"
                aria-label="${x(w("viewerPalettePreviewColor",{color:he}))}" aria-pressed="${he===me}" ${re}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ce+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${he}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${he}" ${Z.length<=1?"disabled":re}
                aria-label="${x(w("viewerPaletteRemove",{color:he}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${x(w("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${x(w("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(I.paletteDraft)?pe:"#38bdf8"}" data-palette-picker ${re} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${pe}"
                ${I.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${re} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${Z.length>=64?"disabled":re}>
                <span aria-hidden="true">\uFF0B</span> ${x(w("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${x(w(Z.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${fe?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${fe?x(fe.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${x(w("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${x(w("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${me}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${x(w("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${x(w("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${x(w("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${ee?"checked":""} ${re} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${x(w("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,q(me,!1)}async function V(j,Z){if(I.paletteBusy)return;let ee=document.querySelector("[data-admin-color-palette]");I.paletteBusy=!0,ee.setAttribute("aria-busy","true"),ee.querySelector("[data-palette-sync-status]").textContent=w("viewerPaletteSaving"),ee.querySelectorAll("input, button").forEach(pe=>{pe.disabled=!0});let re=await se("Color",j);I.paletteBusy=!1,I.paletteNotice={type:re?"success":"error",message:w(re?"viewerPaletteSaved":"updateFailed")},re&&Z&&(I.palettePreview=Z),Y(),(Z&&re?ee.querySelector(`[data-palette-preview="${Z}"]`):ee.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function U(j,Z){let ee=I.options&&I.options[j];return ee&&ee[3]!=null?ee[3]:Z}function te(){let j=document.querySelector("[data-preview-stage]"),Z=document.querySelector("[data-preview-pill='1']"),ee=document.querySelector("[data-preview-pill='2']"),re=document.querySelector("[data-preview-foot-l]"),me=document.querySelector("[data-preview-foot-r]");if(!j||!Z||!ee||!I.options)return;let pe=Number(U("FontSize",32)),fe=Number(U("Opacity",92)),he=Number(U("Speed",1)),Ce="#"+String(c("Color")||U("Color","7DD3FC")).replace(/^#/,""),Ee=String(c("FontFamily")||U("FontFamily","NotoSansTC")),be=String(U("Layout","scroll")),De=Math.min(pe,36),Re=Math.max(0,Math.min(100,fe))/100,qe=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},ze=qe.textStroke?Math.max(0,Math.min(6,Number(qe.strokeWidth)||0)):0,et=/^#[0-9a-fA-F]{3,8}$/.test(String(qe.strokeColor||""))?qe.strokeColor:"#000000",nt=qe.textShadow?Math.max(0,Math.min(40,Number(qe.shadowBlur)||0)):0;Z.style.fontSize=De+"px",Z.style.color=Ce,Z.style.opacity=Re.toFixed(2),Z.style.fontFamily=Ee+", system-ui, sans-serif",Z.style.webkitTextStroke=ze?`${ze}px ${et}`:"",Z.style.paintOrder=ze?"stroke fill":"",Z.style.textShadow=nt?`0 0 ${nt}px ${Ce}`:"none",ee.style.fontSize=(De*.78).toFixed(0)+"px",ee.style.opacity=(Re*.9).toFixed(2),ee.style.fontFamily=Ee+", system-ui, sans-serif",j.dataset.layout=be,re&&(re.textContent=`${b(be)} \xB7 ${pe}px \xB7 ${(+he).toFixed(1)}\xD7`),me&&(me.textContent=w("displayOpacitySuffix",{n:Math.round(fe)}))}let K=["Color","ViewerColorPicker","FontFamily"];function Q(j){K.includes(j)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function ae(j,Z){try{let ee=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:j,enabled:!!Z})});if(!ee.ok)throw new Error("toggle "+ee.status);Array.isArray(I.options[j])||(I.options[j]=[!1,"","",""]),I.options[j][0]=!!Z,Z||delete I.allowlistEdit[j],z(),Q(j),j==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${j}"]`)?.focus({preventScroll:!0});let re=m.find(pe=>pe.key===j),me=j==="ViewerColorPicker"?w("viewerPaletteAllowPicker"):re?w(re.labelKey):j;window.showToast&&window.showToast(`${me} ${w("settingsUpdated")}`,!0)}catch(ee){console.warn("[admin-display] toggle failed:",ee),window.showToast&&window.showToast(w("updateFailed"),!1),await ce(),z()}}async function de(j,Z,ee){try{let re=ee;if(j==="Color"){let pe=String(re).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(pe)){window.showToast&&window.showToast(w("colorFormatError"),!1);return}re=pe.toUpperCase()}else if(j==="Opacity"||j==="FontSize"||j==="Speed"){re=j==="Speed"?parseFloat(re):parseInt(re,10);let pe=R[j];if(Number.isNaN(re)||pe&&(re<pe.min||re>pe.max)){window.showToast&&window.showToast(`${j} ${pe.min}\u2013${pe.max}`,!1);return}}let me=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:j,value:re,index:Z})});if(!me.ok)throw new Error("update "+me.status);Array.isArray(I.options[j])||(I.options[j]=[!1,"","",""]),I.options[j][Z]=re,le(j),te(),Q(j)}catch(re){console.warn("[admin-display] update failed:",re),window.showToast&&window.showToast(w("updateFailed"),!1)}}async function se(j,Z){try{let ee=await window.csrfFetch(`/admin/options/${encodeURIComponent(j)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:Z})});if(!ee.ok)throw new Error("allowlist "+ee.status);let re=await ee.json().catch(()=>({}));re&&Array.isArray(re.option)?I.options[j]=re.option:Array.isArray(I.options[j])&&(I.options[j][1]=Z.slice()),le(j),te(),Q(j);let me=u(j).length||0,pe=j==="Color"?w("settingsUpdated"):Z.length>0?w("displayAllowlistToastPartial",{key:j,n:Z.length,total:me}):w("displayAllowlistToastAll",{key:j});return j!=="Color"&&window.showToast&&window.showToast(pe,!0),!0}catch(ee){return console.warn("[admin-display] allowlist failed:",ee),j!=="Color"&&window.showToast&&window.showToast(w("updateFailed"),!1),!1}}function le(j){let Z=document.querySelector(`#${v} [data-row-key="${j}"]`);if(!Z||!I.options)return;let ee=m.find(fe=>fe.key===j);if(!ee)return;let re=I.options[j]||[!1,"","",""],me=re[3],pe=Z.querySelector("[data-row-badges]");if(pe&&(pe.innerHTML=a(ee)),g(j)||ee.kind==="theme"){let fe=Z.querySelector("[data-picker-host]");fe&&(fe.innerHTML=r(ee,re));return}if(j==="FontSize"){Z.querySelectorAll(`[data-chip-key="${j}"]`).forEach(he=>{let Ce=String(he.getAttribute("data-chip-value"))===String(me??"");he.classList.toggle("is-active",Ce),he.setAttribute("aria-pressed",Ce?"true":"false")});let fe=Z.querySelector("[data-band-host]");fe&&!fe.contains(document.activeElement)&&(fe.innerHTML=k(ee,re))}if(ee.kind==="slider"){let fe=R[j],he=Number(me??fe.min),Ce=(he-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,Ee=Z.querySelector(".admin-dsp2-slider-fill"),be=Z.querySelector(".admin-dsp2-slider-thumb");Ee&&(Ee.style.width=Ce.toFixed(2)+"%"),be&&(be.style.left=`calc(${Ce.toFixed(2)}% - 8px)`);let De=Z.querySelector(".admin-dsp2-range");De&&document.activeElement!==De&&(De.value=String(he));let Re=Z.querySelector(".admin-dsp2-num");Re&&document.activeElement!==Re&&(Re.value=String(he));let qe=Z.querySelector("[data-band-host]");qe&&!qe.contains(document.activeElement)&&(qe.innerHTML=k(ee,re))}}async function ce(){try{let j=await fetch("/get_settings",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);I.options=await j.json()}catch(j){console.warn("[admin-display] /get_settings failed:",j),I.options=I.options||{}}}async function ve(){try{let j=await fetch("/fonts",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);let Z=await j.json();I.fonts=Array.isArray(Z)?Z:Z.fonts||[]}catch{I.fonts=["NotoSansTC","Inter"]}}function _e(){if(!I.options){window.showToast&&window.showToast(w("loading"),!1);return}let j={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:I.options},Z=new Blob([JSON.stringify(j,null,2)],{type:"application/json"}),ee=URL.createObjectURL(Z),re=document.createElement("a");re.href=ee,re.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(re),re.click(),document.body.removeChild(re),URL.revokeObjectURL(ee),window.showToast&&window.showToast(w("displayExportDone"),!0)}let Ae=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],Fe=["Color","FontFamily","Layout"];function Le(){let j=window.DANMU_CONFIG?.settingDefaults||{},Z=window.DANMU_CONFIG?.settingRanges||{},ee=[];for(let re of Ae){let me=j[re];if(!Array.isArray(me)||me.length<4)return null;if(ee.push({url:"/admin/Set",body:{key:re,enabled:!!me[0]}}),Fe.includes(re)){if(me[3]!==""&&me[3]!=null){let pe=re==="Color"?String(me[3]).replace(/^#/,"").toUpperCase():me[3];ee.push({url:"/admin/update",body:{type:re,value:pe,index:3}})}}else{let pe=Z[re];if(!pe)return null;let fe=he=>Math.min(pe.max,Math.max(pe.min,Number(he)));ee.push({url:"/admin/update",body:{type:re,value:pe.min,index:1}}),ee.push({url:"/admin/update",body:{type:re,value:pe.max,index:2}}),ee.push({url:"/admin/update",body:{type:re,value:fe(me[3]),index:3}})}}return ee}async function xe(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:w("displayRevertConfirmTitle"),subtitle:w("cfmSubRevertDefaults"),severity:"danger",body:w("displayRevertConfirm"),confirmLabel:w("displayDeployRevert")}))return;let Z=!1;try{let ee=Le();if(!ee)throw new Error("server defaults unavailable");for(let re of ee){let me=await window.csrfFetch(re.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(re.body)});if(!me||!me.ok)throw new Error(`${re.url} ${me?me.status:"?"}`)}}catch(ee){Z=!0,console.warn("[admin-display] revert failed:",ee)}await ce(),z(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(w(Z?"updateFailed":"displayRevertDone"),!Z)}function ne(j){j.addEventListener("click",Z=>{let ee=Z.target.closest("[data-palette-preview]");if(ee){q(ee.dataset.palettePreview);return}let re=Z.target.closest("[data-palette-remove]");if(re){let Ee=E();if(Ee.length>1){let be=Ee.filter(De=>De!==re.dataset.paletteRemove);V(be,be.includes(I.palettePreview)?I.palettePreview:be[0])}return}if(Z.target.closest("[data-palette-add]")){let Ee=j.querySelector("[data-palette-hex]"),be=String(Ee.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(be)){I.paletteInvalid=!0,Ee.setAttribute("aria-invalid","true"),$(w("colorFormatError"));return}let De=E();if(De.includes("#"+be)){$(w("viewerPaletteDuplicate"));return}De.length<64&&V([...De,"#"+be],"#"+be);return}let me=Z.target.closest("[data-toggle-key]");if(me){let Ee=me.getAttribute("data-toggle-key"),be=!!(I.options[Ee]||[])[0];ae(Ee,!be);return}let pe=Z.target.closest("[data-theme-opt]");if(pe){let Ee=pe.closest("[data-theme-seg]");Ee&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(Ee.getAttribute("data-theme-seg"),pe.getAttribute("data-theme-opt"));return}let fe=Z.target.closest("[data-allow-action]");if(fe){let Ee=fe.getAttribute("data-allow-action"),be=fe.getAttribute("data-allow-key");if(!be)return;if(Ee==="edit"){let De=h(be).map(Re=>s(be,Re));I.allowlistEdit[be]=new Set(De.length?De:u(be)),le(be);return}if(Ee==="cancel"){delete I.allowlistEdit[be],le(be);return}if(Ee==="clear"){delete I.allowlistEdit[be],se(be,[]);return}if(Ee==="apply"){let De=I.allowlistEdit[be]||new Set,Re=u(be),qe=Array.from(De),ze=Re.length>0&&qe.length===Re.length&&Re.every(et=>De.has(et));delete I.allowlistEdit[be],se(be,ze?[]:qe);return}}let he=Z.target.closest("[data-allow-key][data-allow-value]");if(he){let Ee=he.getAttribute("data-allow-key"),be=I.allowlistEdit[Ee];if(be){let De=s(Ee,he.getAttribute("data-allow-value"));be.has(De)?be.delete(De):be.add(De),le(Ee)}return}let Ce=Z.target.closest("[data-chip-key]");if(Ce){let Ee=Ce.getAttribute("data-chip-key"),be=Ce.getAttribute("data-chip-value");j.querySelectorAll(`[data-chip-key="${Ee}"]`).forEach(De=>De.classList.remove("is-active")),Ce.classList.add("is-active"),de(Ee,3,be);return}if(Z.target.closest("#dsp2-revert")){xe();return}if(Z.target.closest("#dsp2-export")){_e();return}}),j.addEventListener("keydown",Z=>{Z.key==="Enter"&&Z.target.matches("[data-palette-hex]")&&!Z.isComposing&&(Z.preventDefault(),j.querySelector("[data-palette-add]")?.click())}),j.addEventListener("change",Z=>{let ee=Z.target;if(!ee)return;if(ee.matches("[data-viewer-color-picker]")){ee.disabled=!0,ae("ViewerColorPicker",ee.checked);return}if(ee.closest("[data-vi-toggle]")){Pe({enabled:ee.checked});return}if(ee.closest("[data-vi-ext]")){let he=Array.from(j.querySelectorAll("[data-vi-ext]")).filter(Ce=>Ce.checked).map(Ce=>Ce.getAttribute("data-vi-ext"));Pe({extensions:he});return}if(ee.id==="viewer-images-hosts"){Pe({hosts:ee.value.split(/[\s,]+/).filter(Boolean)});return}if(ee.classList&&ee.classList.contains("admin-dsp2-range")){de(ee.getAttribute("data-range-key"),3,ee.value);return}let re=ee.getAttribute("data-num-key");if(!re)return;let me=ee.getAttribute("data-num-index");if(me==="step"){T(re,ee.value);let he=ee.closest("[data-row-key]"),Ce=m.find(be=>be.key===re),Ee=he&&he.querySelector("[data-band-host]");Ee&&Ce&&(Ee.innerHTML=k(Ce,I.options[re]||[])),le(re);return}let pe=parseInt(me,10);if(Number.isNaN(pe))return;let fe=ee.value;re==="Color"&&(fe=String(fe).replace(/^#/,"").toUpperCase()),de(re,pe,fe)}),j.addEventListener("input",Z=>{let ee=Z.target;if(ee){if(ee.matches("[data-palette-picker]")){I.paletteDraft=ee.value.toUpperCase(),I.paletteInvalid=!1;let re=j.querySelector("[data-palette-hex]");re.value=I.paletteDraft,re.removeAttribute("aria-invalid"),$("","success"),q(I.paletteDraft);return}if(ee.matches("[data-palette-hex]")){I.paletteDraft=ee.value,I.paletteInvalid=!1;let re=ee.value.replace(/^#/,"");ee.removeAttribute("aria-invalid"),$("","success"),/^[0-9a-fA-F]{6}$/.test(re)&&(j.querySelector("[data-palette-picker]").value="#"+re,q("#"+re));return}if(ee.classList&&ee.classList.contains("admin-dsp2-range")){let re=ee.getAttribute("data-range-key"),me=R[re],pe=Number(ee.value),fe=(pe-me.min)/Math.max(1e-6,me.max-me.min)*100,he=ee.closest("[data-row-key]");if(he){let Ce=he.querySelector(".admin-dsp2-slider-fill"),Ee=he.querySelector(".admin-dsp2-slider-thumb");Ce&&(Ce.style.width=fe.toFixed(2)+"%"),Ee&&(Ee.style.left=`calc(${fe.toFixed(2)}% - 8px)`);let be=he.querySelector(".admin-dsp2-num");be&&(be.value=String(pe))}Array.isArray(I.options[re])&&(I.options[re][3]=pe),te();return}if(ee.classList&&ee.classList.contains("admin-dsp2-num")){let re=ee.getAttribute("data-num-key"),me=parseInt(ee.getAttribute("data-num-index"),10);if(Number.isNaN(me)||!Array.isArray(I.options[re]))return;I.options[re][me]=ee.type==="number"?Number(ee.value):ee.value,te()}}})}function oe(j){j.addEventListener("click",Z=>{let ee=Z.target.closest("[data-dl-step]");if(ee){let me=ee.closest("[data-dl-stepper]");if(!me)return;let pe=me.getAttribute("data-dl-stepper"),fe=Number(Ne[pe]??0);Me(pe,fe+Number(ee.getAttribute("data-dl-step")));return}let re=Z.target.closest("[data-dl-opt]");if(re){let me=re.closest("[data-dl-seg]");if(!me)return;let pe=me.getAttribute("data-dl-seg"),fe=re.getAttribute("data-dl-opt");Me(pe,["safe_area","poll_vote_opacity"].indexOf(pe)!==-1?Number(fe):fe)}}),j.addEventListener("change",Z=>{let ee=Z.target.closest("[data-dl-toggle]");if(ee){Me(ee.getAttribute("data-dl-toggle"),ee.checked);return}let re=Z.target.closest("[data-dl-range]");re&&Me(re.getAttribute("data-dl-range"),Number(re.value))}),j.addEventListener("input",Z=>{let ee=Z.target.closest("[data-dl-range]");if(!ee)return;let re=ee.getAttribute("data-dl-range"),me=j.querySelector(`[data-dl-value="${re}"]`);me&&(me.textContent=ee.value+"%")})}let J=null,X=null,ie={},ue=0,ke="",ge=j=>(j&&j.hosts||[]).join(`
`);function $e(){return Object.assign({},J||{},X||{},ie)}function Se(){let j=document.getElementById(v);if(!j||!J)return;let Z=$e(),ee=j.querySelector("[data-vi-toggle]");ee&&(ee.checked=!!Z.enabled),Ie(j,!!Z.enabled);let re=j.querySelector("#viewer-images-hosts"),me=X&&"hosts"in X||"hosts"in ie;re&&!me&&document.activeElement!==re&&re.value===ke&&(re.value=ge(J),ke=re.value);let pe=Z.extensions||[];j.querySelectorAll("[data-vi-ext]").forEach(fe=>{fe.checked=pe.indexOf(fe.getAttribute("data-vi-ext"))!==-1})}function Ie(j,Z){j.querySelectorAll("[data-vi-row]").forEach(ee=>{ee.style.display=Z?"":"none"})}async function Be(j){try{let Z=await j(),ee=null;try{ee=await Z.json()}catch{ee=null}return{ok:!!(Z.ok&&ee),body:ee}}catch(Z){return console.warn("[admin-display] viewer-images request failed:",Z),{ok:!1,body:null}}}async function Te(){let j=ue,Z=await Be(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),ee=!X&&!Object.keys(ie).length;Z.ok&&ee&&j===ue&&(J=Z.body,Se())}function Oe(j){let Z=j&&j.code;return Z==="invalid_host"?w("viErrInvalidHost",{host:String(j.detail||"")}):Z==="too_many_hosts"?w("viErrTooManyHosts",{max:j.max}):w("updateFailed")}function Pe(j){ue+=1;let Z=document.getElementById("viewer-images-hosts");if("hosts"in j&&Z&&(ke=Z.value),"enabled"in j){let ee=document.getElementById(v);ee&&Ie(ee,!!j.enabled)}Object.assign(ie,j),X||He()}async function He(){if(X||!Object.keys(ie).length)return;let j=ie;ie={},X=j;let Z=await Be(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)}));if(X=null,Z.ok){J=Z.body,Se(),He();return}let ee=ie;ie={},window.showToast&&window.showToast(Oe(Z.body),!1),("hosts"in j||"hosts"in ee)&&(ke=null),Se(),Te()}let Ne={};function je(){let j=document.getElementById(f);j&&Object.entries(Ne).forEach(([Z,ee])=>{let re=j.querySelector(`[data-dl-value="${Z}"]`);re&&(re.textContent=Z==="max_tracks"?Number(ee)===0?w("dlMaxTracksAuto"):String(ee):String(ee)+"%");let me=j.querySelector(`[data-dl-range="${Z}"]`);me&&document.activeElement!==me&&(me.value=String(ee));let pe=j.querySelector(`[data-dl-toggle="${Z}"]`);pe&&(pe.checked=!!ee);let fe=j.querySelector(`[data-dl-seg="${Z}"]`);fe&&fe.querySelectorAll("[data-dl-opt]").forEach(he=>{let Ce=he.getAttribute("data-dl-opt")===String(ee);he.classList.toggle("is-active",Ce),he.setAttribute("aria-pressed",Ce?"true":"false")})})}async function Ge(){try{let j=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!j.ok)return;Ne=await j.json(),je()}catch(j){console.warn("[admin-display] display-layer fetch failed:",j)}}async function Me(j,Z){let ee=Ne[j];Ne[j]=Z,je();try{let re=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[j]:Z})});if(!re.ok)throw new Error("display-layer "+re.status);Ne=await re.json(),je()}catch(re){Ne[j]=ee,je(),console.warn("[admin-display] display-layer update failed:",re),window.showToast&&window.showToast(w("updateFailed"),!1)}}let Ue=!1;async function We(){let j=document.getElementById("sec-viewer-config-limits");if(!j||Ue)return;Ue=!0;let Z=(ee,re)=>{let me=j.querySelector(ee);me&&(me.textContent=re==null?"\u2014":String(re))};try{let ee=await fetch("/admin/metrics",{credentials:"same-origin"});if(!ee.ok)return;let re=await ee.json(),me=re.rate_limits&&re.rate_limits.fire||{},pe=re.rate_limits&&re.rate_limits.totals||{},fe=Math.max(1,(re.server_time||0)-(re.server_started_at||0));Z("[data-vc-msg-len]",100),Z("[data-vc-nick-len]","\u2014"),Z("[data-vc-dedup]","\u2014");let he=(me.hits||0)/fe;Z("[data-vc-avg-rate]",he.toFixed(2)+"/s"),Z("[data-vc-throttled]",me.violations||0),Z("[data-vc-blocked]",pe.locked_sources||0),Z("[data-vc-deduped]",0)}catch{}finally{Ue=!1}}function Je(){F.forEach(j=>{let Z=document.getElementById(j);Z&&Z.setAttribute("data-admin-ui-replaced","1")})}function Ve(){let j=document.querySelector(".admin-dash-grid");return!!j&&j.dataset.activeRoute==="viewer"}function Ke(){let j=null;L.forEach(Z=>{let ee=document.getElementById(Z);ee&&(j&&j.parentElement===ee.parentElement&&j.nextElementSibling!==ee&&j.after(ee),j=ee)})}let Ye=null;function bn(){let j=window.ServerI18n&&window.ServerI18n.currentLang;if(!j||j===Ye)return;let Z=Ye===null;if(Ye=j,Z)return;let ee=document.createElement("div"),re=document.getElementById(v);re&&(ee.innerHTML=e(),re.replaceChildren(...ee.firstElementChild.childNodes),z(),ke="",Se());let me=document.getElementById(f);if(me){let pe=me.open;ee.innerHTML=d(),me.replaceChildren(...ee.firstElementChild.childNodes),me.open=pe,je()}}let Xe=!1;function Qe(){if(bn(),!Ve()){Xe=!1;return}Ke(),!Xe&&(Xe=!0,We(),I.options&&ce().then(z),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh())}function wn(){if(document.getElementById(l))return;let j=document.getElementById("settings-grid");if(!j)return;function Z(re,me,pe,fe,he,Ce){let Ee=Ce?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+re+'</div></div><div class="admin-vc-limit-row__value" style="color:'+Ee+'">'+pe+'<span class="admin-vc-limit-row__unit">'+(fe||"")+"</span></div>"+(he?'<div class="admin-vc-limit-row__hint">'+he+"</div>":"")+"</div>"}let ee=document.createElement("details");ee.id=l,ee.className="admin-dsp2-fold lg:col-span-2",ee.innerHTML='<summary class="admin-ui-page-title">'+x(w("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+Z(x(w("displayMsgLenLabel")),"MAX LENGTH","<span data-vc-msg-len>\u2014</span>",x(w("displayMsgLenUnit")),x(w("displayMsgLenHint")))+Z(x(w("displayNickLenLabel")),"NICK MAX","<span data-vc-nick-len>\u2014</span>",x(w("displayNickLenUnit")),x(w("displayNickLenHint")))+Z(x(w("displayDedupLabel")),"DEDUP WINDOW","<span data-vc-dedup>\u2014</span>","s",x(w("displayDedupHint")))+Z(x(w("displayProfanityLabel")),"PROFANITY ACTION","<span data-vc-profanity>"+x(w("displayProfanityDefaultValue"))+"</span>","",x(w("displayProfanityHint")))+'<div class="admin-vc-limit-card__deferred"><div class="admin-vc-limit-card__deferred-row"><span>'+x(w("displayAttachmentLimitLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+x(w("displayComingSoonTag"))+'</span></div><div class="admin-vc-limit-card__deferred-row"><span>'+x(w("displayLinkDetectionLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+x(w("displayComingSoonTag"))+'</span></div></div></div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+ServerI18n.t("lbCurrentSession")+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-mute" data-vc-deduped>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/audit" class="admin-vc-limit-status__detail">'+x(w("displayAuditLogLink"))+"</a></div></div>",j.appendChild(ee),Ke()}async function Ze(){let j=document.getElementById("settings-grid");if(!j)return;let Z=!1;document.getElementById(v)||(j.insertAdjacentHTML("beforeend",e()),ne(document.getElementById(v)),Z=!0),document.getElementById(f)||(j.insertAdjacentHTML("beforeend",d()),oe(document.getElementById(f)),Z=!0),Je(),wn(),Qe(),Z&&(I.options||await Promise.all([ce(),ve()]),Ge(),Te(),z())}function tt(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(()=>{document.getElementById("settings-grid")&&(!document.getElementById(v)||!document.getElementById(f))?Ze():Je(),Qe()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",Qe),document.addEventListener("admin-route-applied",Qe),document.addEventListener("admin-panel-rendered",Ze),document.addEventListener("admin-themes-changed",()=>{le("stroke"),le("shadow"),le("Color"),le("FontFamily"),te()}),Ze()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",tt):tt()})()});var At=we(()=>{document.addEventListener("DOMContentLoaded",()=>{function v(){let U=document.querySelector('meta[name="csrf-token"]');return U&&U.content||""}let f=window.DANMU_CONFIG||{},l=f.session||{logged_in:!1},L=f.settingRanges||{};function F(U,te={}){let K={credentials:"same-origin",...te},Q=new Headers(te.headers||{});return Q.set("X-CSRF-Token",v()),K.headers=Q,fetch(U,K)}window.csrfFetch=F;let x=5e3,W={at:0,data:null,promise:null};function R(){return W.data&&Date.now()-W.at<x}function N(){return R()?Promise.resolve(W.data):(W.promise||(W.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(U=>U.ok?U.json():null).then(U=>(U&&(W.data=U,W.at=Date.now()),W.promise=null,U)).catch(()=>(W.promise=null,null))),W.promise)}function M(U){if(!R())return null;let te=W.data[U];return te&&typeof te=="object"&&"_error"in te?null:te}window.__danmuAdminBootstrap={prime:N,get:M},N();let B={},C=null,w=null,P=Object.create(null);Object.assign(P,{dashboard:"live",messages:"live",display:{nav:"viewer",tab:"defaults"},ratelimit:{nav:"moderation",tab:"ratelimit"},blacklist:{nav:"moderation",tab:"blacklist"},filters:{nav:"moderation",tab:"blacklist"},audit:{nav:"history",tab:"audit"},fonts:{nav:"assets",tab:"fonts"},webhooks:{nav:"system",tab:"webhooks"},plugins:{nav:"system",tab:"plugins"},"api-tokens":{nav:"system",tab:"api-tokens"},scheduler:{nav:"system",tab:"scheduler"},security:{nav:"system",tab:"security"},firetoken:{nav:"system",tab:"firetoken"}});let A=Object.create(null);Object.assign(A,{fingerprints:{nav:"moderation",tab:"fingerprints"},modqueue:{nav:"moderation",tab:"queue"},modbans:{nav:"moderation",tab:"bans"},broadcast:{nav:"overlay"},"viewer-config":{nav:"viewer"},automation:{nav:"system",tab:"scheduler"},appearance:{nav:"viewer",tab:"themes"},themes:{nav:"viewer",tab:"themes"},scheduler:{nav:"system",tab:"scheduler"},replay:{nav:"history",tab:"replay"},extensions:{nav:"system",tab:"integrations"},integrations:{nav:"system",tab:"integrations"},backup:{nav:"system",tab:"backup"},mobile:{nav:"system",tab:"system"}});let T={_key:U=>"admin:tab:"+U,get(U){try{return sessionStorage.getItem(this._key(U))||null}catch{return null}},set(U,te){try{te?sessionStorage.setItem(this._key(U),te):sessionStorage.removeItem(this._key(U))}catch{}}};function I(U){let te=(U||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);if(!te)return null;let K=te[1],Q=te[2]||null,ae=null;if(!Q){let ce=P[K];typeof ce=="string"?K=ce:ce&&typeof ce=="object"&&(K=ce.nav||K,ae=ce.tab||null)}let de=A[K],se=K,le=null;if(typeof de=="string"?se=de:de&&typeof de=="object"&&(se=de.nav||K,le=de.tab||null),te[1]!==se&&(I._warned||(I._warned=new Set),!I._warned.has(te[1]))){I._warned.add(te[1]);try{console.info("[admin] legacy route #/"+te[1]+" \u2192 #/"+se+(Q||le||ae?"/"+(Q||le||ae):"")+" \u2014 update your bookmark; redirects are scheduled for removal.")}catch{}}return{nav:se,tab:Q||le||ae,raw:K}}function H(U,te){return te?"#/"+U+"/"+te:"#/"+U}let S={system:{nav:"system",tab:"overview"},sessions:{nav:"history",tab:"sessions"},search:{nav:"history",tab:"search"},audit:{nav:"history",tab:"audit"},replay:{nav:"history",tab:"replay"},audience:{nav:"history",tab:"audience"}};function g(U,te,K){if(K=K||U,!z[U]){let le=P[U];if(typeof le=="string")U=le;else if(le&&typeof le=="object")le.nav&&(U=le.nav),!te&&le.tab&&(te=le.tab);else{let ce=A[U];typeof ce=="string"?U=ce:ce&&typeof ce=="object"&&(ce.nav&&(U=ce.nav),!te&&ce.tab&&(te=ce.tab))}}if(U==="system"&&te&&S[te]){let le=S[te];U=le.nav,te=le.tab||null,K=U}let Q=z[U]?U:"live",ae=window.AdminTabs,de=ae?.hasTabsFor?.(Q)?ae.resolveActiveTab(Q,te):null,se=ae?.foldFor?ae.foldFor(Q,te):null;return{route:Q,tab:de,rawName:K,fold:se?te:null,foldSection:se?se.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{aliases:A,tabMemory:T,parseHash:I,buildHash:H,resolve(U){let te=I(U);return te?g(te.nav,te.tab,U.match(/^#\/([\w-]+)/)[1]):null}});var h=window.AdminUtils.loadDetailsState,u=window.AdminUtils.saveDetailsState,s=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:N,bootstrapSection:M};async function e(){try{B=await(await fetch("/get_settings",{method:"GET",credentials:"same-origin"})).json(),l.logged_in&&G()}catch(U){console.error("Get settings failed:",U),showToast(ServerI18n.t("getSettingsFailed"),!1)}}function d(U){return/^#[0-9A-Fa-f]{6}$/.test(U)}function m(U){return d(U)?U:/^[0-9A-Fa-f]{6}$/.test(U)?"#"+U:(U.startsWith("#")||(U="#"+U),d(U)?U:"#38bdf8")}function b(U,te){if(L[U]){let K=parseInt(te);if(isNaN(K)||K<L[U].min||K>L[U].max)return showToast(ServerI18n.t("settingRangeError",{key:U,min:L[U].min,max:L[U].max}),!1),!1}return!0}function p(U,te,K){if(!K||!Array.isArray(B[U]))return;let Q=B[U][te];U==="Color"&&typeof Q=="string"&&(Q=m(`#${Q}`)),Q!=null&&(K.value=String(Q))}let o={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function i(){Object.values(o).forEach(U=>{let te=document.getElementById(U.containerId);te&&U.orderedIds.forEach(K=>{let Q=document.getElementById(K);Q&&Q.parentElement!==te&&te.appendChild(Q)})})}function c(){C&&(C.disconnect(),C=null),i(),C=new MutationObserver(()=>{i()}),C.observe(t,{childList:!0,subtree:!0})}async function n(U,te,K,Q=null){try{if(U==="Color"){if(!d(te)){showToast(ServerI18n.t("colorFormatError"),!1),p(U,K,Q);return}te=te.replace("#","")}else if((U==="Speed"||U==="Opacity"||U==="FontSize")&&!b(U,te)){p(U,K,Q);return}(await F("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:U,value:te,index:K})})).ok?(Array.isArray(B[U])||(B[U]=[!1,"","",""]),B[U][K]=te,showToast(`${U} ${ServerI18n.t("settingsUpdated")}`,!0)):(showToast(ServerI18n.t("updateFailed"),!1),await e())}catch(ae){console.error("Error:",ae),showToast(`Update Error: ${ae.message}`,!1),await e()}}async function a(U,te){try{let K=await F("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:U,enabled:te})}),Q=await K.json().catch(()=>({}));if(K.ok)Array.isArray(B[U])||(B[U]=[!1,"","",""]),B[U][0]=te,showToast(`${U} ${ServerI18n.t("settingsUpdated")}`),G();else{let ae=document.getElementById(`toggle-${U}`);ae&&(ae.checked=!te),showToast(Q.error||ServerI18n.t("updateFailed"),!1)}}catch(K){console.error("Error:",K);let Q=document.getElementById(`toggle-${U}`);Q&&(Q.checked=!te),showToast(`Update Error: ${K.message}`,!1)}}let t=document.getElementById("app-container"),r=document.getElementById("toast-container"),y=(U,te=500)=>"requestIdleCallback"in window?window.requestIdleCallback(U,{timeout:te}):setTimeout(U,te);async function _(){let U=parseInt(document.getElementById("historyHours")?.value||"24");try{let[te,K]=await Promise.all([fetch(`/admin/stats/hourly?hours=${U}`,{credentials:"same-origin"}),fetch(`/admin/stats/top-text?hours=${U}&limit=10`,{credentials:"same-origin"})]);if(!te.ok||!K.ok)return;let Q=await te.json(),ae=await K.json(),de=document.getElementById("statsDashboard");if(!de)return;let se=Q.distribution||[],le=ae.topTexts||[],ce=Math.max(1,...se.map(Le=>Le.count)),ve=se.reduce((Le,xe)=>Le+(xe.count||0),0),_e=se.filter(Le=>Le.count>0).length,Ae=se.map(Le=>`<div class="chart-bar" style="height: ${Math.round(Le.count/ce*100)}%" title="${s(Le.hour)}: ${Le.count}"><span class="chart-label">${s(Le.hour.slice(-5,-3))}</span></div>`).join(""),Fe=le.map((Le,xe)=>`<tr class="history-toptext-row"><td class="py-1 pr-3 history-toptext-rank">${xe+1}</td><td class="py-1 pr-3 text-sm history-toptext-text">${s(Le.text)}</td><td class="py-1 font-mono text-sm history-toptext-count">${Le.count}</td></tr>`).join("");de.innerHTML=`
        <div class="history-dashboard-grid">
          <div class="history-dashboard-card">
            <div class="history-dashboard-meta">
              <span class="history-dashboard-label">${ServerI18n.t("total")}</span>
              <strong class="history-dashboard-value">${ve}</strong>
            </div>
            <div class="history-dashboard-meta">
              <span class="history-dashboard-label" data-i18n="historyActiveSlots">${ServerI18n.t("historyActiveSlots")}</span>
              <strong class="history-dashboard-value">${_e}</strong>
            </div>
          </div>
          <div class="history-dashboard-card history-dashboard-card--chart">
            <div class="history-dashboard-title-row">
              <h4 class="history-dashboard-title">${ServerI18n.t("hourlyDistribution")}</h4>
              <span class="history-dashboard-caption">${U}h window</span>
            </div>
            <div class="stats-chart">${Ae||`<span class="text-xs history-nodata">${ServerI18n.t("noData")}</span>`}</div>
          </div>
          <div class="history-dashboard-card history-dashboard-card--table">
            <div class="history-dashboard-title-row">
              <h4 class="history-dashboard-title">${ServerI18n.t("topTexts")}</h4>
              <span class="history-dashboard-caption">Top 10</span>
            </div>
            ${le.length?`<table class="w-full text-xs"><tbody>${Fe}</tbody></table>`:`<span class="text-xs history-nodata">${ServerI18n.t("noData")}</span>`}
          </div>
        </div>`}catch(te){console.error("Load stats error:",te)}}window._loadStats=_,window.csrfFetch=F,window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=t,window.__adminCtx.getSettings=()=>B;function k(){t&&(t.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">Sign in</button>
        </form>
      </div></div>`)}function D(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():k()}function G(){let U=h(),te=(_e,Ae=!1)=>U[_e]!==void 0?U[_e]:Ae,K=["Color","Opacity","FontSize","Speed","FontFamily","Layout","Effects"].filter(_e=>Array.isArray(B[_e])&&B[_e][0]===!0).length,Q=B.Layout&&B.Layout[3]?s(String(B.Layout[3]).replace(/_/g," ")):"scroll",ae=B.FontFamily&&B.FontFamily[3]?s(String(B.FontFamily[3])):"NotoSansTC",de=_e=>_e.map(Ae=>`<span style="height:${Ae*10}%;opacity:${.3+Ae*.08}"></span>`).join(""),se=Q&&Q!=="off",le=window.location.port||(window.location.protocol==="https:"?"443":"80");t.innerHTML=`
                    <div class="admin-dash-grid" data-active-route="dashboard">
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
                                     labels only.

                                     Items that resolve to alias targets (themes/widgets/
                                     plugins/fonts/audit/extensions/webhooks/api-tokens/
                                     backup/ratelimit) navigate via _routeAliases;
                                     applyRoute() resolves them. The active button matches
                                     the URL's raw slug so the clicked item stays
                                     highlighted even after alias redirect. -->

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
                                <span class="admin-dash-account-avatar" aria-hidden="true">\u7BA1</span>
                                <span class="admin-dash-account-name">${ServerI18n.t("adminAccountLabel")}</span>
                                <button type="button" id="logoutButton" class="admin-dash-account-logout">${ServerI18n.t("logout")}</button>
                            </div>
                        </aside>

                        <div class="admin-dash-main">
                            <header class="admin-dash-topbar">
                                <!-- 2026-08-19 \u8A2D\u8A08\u7A3F 07\uFF1A\u9801\u9996\u6536\u6582\u6210\u300C\u6A19\u984C + \u4E00\u884C\u8AAA\u660E +
                                     \u53F3\u5074\u6700\u591A 1 \u4E3B 1 \u6B21\u52D5\u4F5C\u300D\u3002\u9EB5\u5305\u5C51\u8207 kicker \u4E00\u4F75\u79FB\u9664\u2014\u2014
                                     \u4F4D\u7F6E\u7531\u5074\u6B04\u9AD8\u4EAE\u8868\u9054\uFF0Ckicker \u7684\u82F1\u6587\u4EE3\u865F\u5C0D\u4E3B\u6301\u4EBA\u6C92\u6709\u8CC7\u8A0A\u91CF\u3002
                                     _renderBreadcrumb / kicker \u7684\u5BEB\u5165\u7AEF\u90FD\u6709 null \u9632\u8B77\uFF0C
                                     \u79FB\u6389\u7BC0\u9EDE\u4E0D\u6703\u70B8\u3002 -->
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
                                         aria-label="${s(ServerI18n.t("adminSearchHint"))}"
                                         title="${s(ServerI18n.t("adminSearchHint"))} \u2318K">
                                        <span aria-hidden="true">\u2315</span>
                                    </button>
                                    <!-- \u8A2D\u8A08\u7A3F 15 \xB7 HD1\uFF1A\u8AAA\u660E\u62BD\u5C5C\u7531\u300C?\u300D\u6309\u9215\u958B\u3002
                                         \u5728\u9019\u4E4B\u524D\u62BD\u5C5C\u53EA\u6709\u9375\u76E4\uFF08F1\uFF09\u80FD\u958B\uFF0C\u7B49\u65BC\u5C0D\u6ED1\u9F20\u4F7F\u7528\u8005
                                         \u4E0D\u5B58\u5728\u3002\u9375\u76E4\u7684 ? \u5DF2\u6539\u6210\u53EB\u300C\u5FEB\u901F\u9375\u4E00\u89BD\u300D\uFF08KS1\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${s(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${s(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <span aria-hidden="true">?</span>
                                    </button>
                                    <!-- \u8AA0\u5BE6\u7684\u72C0\u614B\u71C8\uFF0B\u6377\u5F91\uFF1A\u5B83\u662F\u5C0E\u822A\uFF08\u524D\u5F80\u986F\u793A\u5C64\u9801\uFF09\uFF0C
                                         \u4E0D\u662F\u958B\u95DC\u3002 -->
                                    <button class="admin-dash-broadcast ${se?"is-on":"is-off"}" type="button" aria-live="polite"
                                        title="${s(ServerI18n.t("adminRouteTitle_overlay"))}" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        ${s(ServerI18n.t("adminRouteTitle_overlay"))} \xB7 <span data-overlay-pill-state>${s(se?ServerI18n.t("statusOn"):ServerI18n.t("statusOff"))}</span>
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
                                    <span class="admin-cockpit-overlay-icon" aria-hidden="true">\u25A3</span>
                                    <div class="admin-cockpit-overlay-body">
                                        <div class="admin-cockpit-overlay-title" data-i18n="adminNavOverlay">\u986F\u793A\u5C64</div>
                                        <div class="admin-cockpit-overlay-status" role="status" aria-live="polite">
                                            <span class="admin-cockpit-dot" data-cockpit-dot></span>
                                            <span data-cockpit-status>\u2014</span>
                                        </div>
                                    </div>
                                    <!-- \u8207\u986F\u793A\u5C64\u9801\u540C\u540D\u3001\u540C\u78BA\u8A8D\u884C\u70BA\uFF08admin-broadcast.js \u7684
                                         AdminOverlayControl\uFF09\u3002\u6E05\u7A7A\u4E0D\u53EF\u5FA9\u539F\uFF0C\u8207\u4E3B\u52D5\u4F5C\u62C9\u958B\u8DDD\u96E2\u3002 -->
                                    <div class="admin-cockpit-overlay-actions">
                                        <button type="button" class="admin-ui-action is-danger" data-cockpit-action="clear"
                                                data-i18n="broadcastClearScreenBtn">\u6E05\u7A7A\u756B\u9762</button>
                                        <button type="button" class="admin-ui-action is-primary" data-cockpit-action="toggle"
                                                data-i18n="broadcastBigPause">\u66AB\u505C\u986F\u793A</button>
                                    </div>
                                </div>

                                <!-- \u2461 \u4E00\u884C\u6578\u5B57\uFF08tabular-nums\uFF09\uFF0B\u5169\u9846\u6B21\u8981\u52D5\u4F5C -->
                                <div class="admin-cockpit-card admin-cockpit-stats">
                                    <div class="admin-cockpit-stat" data-kpi="messages">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiMsgTotal")}</div>
                                        <div class="admin-cockpit-stat-value" data-kpi-value>\u2014</div>
                                    </div>
                                    <div class="admin-cockpit-stat" data-kpi="peak">
                                        <div class="admin-cockpit-stat-label">${ServerI18n.t("dashKpiPeakPerMin")}</div>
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
                `;let ce=document.getElementById("settings-grid"),ve=B.Effects?B.Effects[0]!==!1:!0;ce.insertAdjacentHTML("beforeend",`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${ServerI18n.t("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${ve}">${ve?ServerI18n.t("effectsEnabledMsg"):ServerI18n.t("effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${ve}" aria-label="Toggle ${ServerI18n.t("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${ve?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`),ce.insertAdjacentHTML("beforeend",`
      <div id="sec-effects-mgmt" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <!-- v8\uFF08\u8A2D\u8A08\u7A3F 07 \xB7 R5\uFF09\uFF1A\u56DB\u683C KPI \u689D\u64A4\u6389\u3002\u7A3F\u4E0A\u9801\u9996\u53EA\u7528\u4E00\u53E5
             \u300CN / M \u958B\u653E\u7D66\u89C0\u773E\u300D\u8B1B\u6E05\u695A\u540C\u4E00\u4EF6\u4E8B\u2014\u2014TOTAL/CATEGORIES \u5C0D\u4E3B\u6301\u4EBA
             \u4E0D\u69CB\u6210\u6C7A\u7B56\u8CC7\u8A0A\u3002data-eflib-* \u5951\u7D04\u4FDD\u7559\u5728\u9801\u9996\u90A3\u4E00\u53E5\u88E1\uFF0C
             admin-effects-mgmt.js \u7684\u66F4\u65B0\u7AEF\u4E0D\u5FC5\u6539\u3002 -->
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_effects")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("fxPageNote")}</p>
          <div class="admin-ui-page-actions">
            <span class="admin-ui-summary"><span data-eflib-active>\u2014</span> / <span data-eflib-total>\u2014</span> ${ServerI18n.t("fxOpenToAudience")}</span>
            <span hidden data-eflib-cats>\u2014</span><span hidden data-eflib-user>\u2014</span>
          </div>
        </div>
        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:16px">

            <!-- TPL-B \u5DE5\u5177\u5217\uFF1A\u6FFE\u93E1 chips \uFF0B \u52D5\u4F5C\u9760\u53F3\uFF0C\u4E00\u689D\u89E3\u6C7A -->
            <!-- \u6D41\u7A0B\u6392\u5E8F\uFF082026-07-30 \u4F7F\u7528\u8005\u539F\u5247\uFF1A\u8981\u5148\u505A\u7684\u653E\u4E0A\u9762\uFF09\u2014\u2014
                 \u9AD8\u983B\u7684\u300C\u7BA1\u7406\u73FE\u6709\u6548\u679C\u300D\u7DCA\u8DDF\u5DE5\u5177\u5217\uFF1B\u4F4E\u983B\u7684\u300C\u4E0A\u50B3\u300D\u964D\u7D1A\u70BA
                 \u5DE5\u5177\u5217\u52D5\u4F5C\uFF08label \u89F8\u767C\u540C\u4E00\u500B #effectUploadInput\uFF09\uFF0C
                 \u62D6\u653E\u76EE\u6A19\u5347\u7D1A\u70BA\u6574\u500B main \u5340\uFF08handler \u5728 effects-mgmt\uFF09\u3002 -->
            <div class="hud-filter-row admin-effects-toolbar" id="effectsFilterRow">
              <span class="hud-filter-chip is-active" data-effect-filter="ALL">${ServerI18n.t("fxChipAll")} \u2014</span>
              <span class="admin-effects-toolbar__spacer" data-toolbar-spacer></span>
              <label for="effectUploadInput" class="admin-ui-action is-primary admin-effects-action admin-effects-upload-btn" title="${ServerI18n.t("fxUploadTitle")}">${ServerI18n.t("fxUploadBtn")}</label>
              <input type="file" id="effectUploadInput" accept=".dme" class="hidden">
              <button id="effectReloadBtn" class="admin-ui-action admin-effects-action" type="button">${ServerI18n.t("reload")}</button>
            </div>
            <div id="effectsList" class="hud-effects-grid">
              <span class="text-xs" style="color:var(--admin-text-dim);grid-column:1 / -1">${ServerI18n.t("loadingEffectsAdmin")}</span>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:14px;position:sticky;top:0">
            <div class="hud-inspector" id="effectsInspector">
              <div class="hud-inspector-head">
                <span id="effectsInspectorTitle" style="font-size:13px;font-weight:600;color:var(--color-text-strong)">\u2014</span>
              </div>
              <pre class="hud-inspector-body" id="effectsInspectorBody"># ${ServerI18n.t("fxYamlIdle")}</pre>
              <div class="hud-inspector-foot">
                <button type="button" class="admin-ui-action admin-effects-inspector-action" id="effectsInspectorReload" style="flex:1" disabled>${ServerI18n.t("uiReload")}</button>
                <button type="button" class="admin-ui-action is-primary admin-effects-inspector-action" id="effectsInspectorEdit" style="flex:1" disabled>${ServerI18n.t("lbEdit")}</button>
              </div>
            </div>

            <!-- LIBRARY STATS \u5DF2\u5347\u683C\u70BA\u9801\u9802 KPI \u689D\uFF08TPL-B\uFF09\uFF0C\u6B64\u8655\u4E0D\u518D\u91CD\u8907 -->

            <!-- v5 Batch 12-5: Stacking rules info card -->
            <div class="admin-ui-group admin-eflib-card">
              <div class="admin-eflib-label">${ServerI18n.t("fxStackingRulesLabel")}</div>
              <ul class="admin-eflib-rules">
                <li>\xB7 ${ServerI18n.t("fxStackSameType")}</li>
                <li>\xB7 ${ServerI18n.t("fxStackCrossType")}</li>
                <li>\xB7 ${ServerI18n.t("fxStackViewerPick")}</li>
                <li>\xB7 ${ServerI18n.t("fxStackPriority")}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    `),y(Y),O(),c(),y(V),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),E(),setTimeout(()=>{window.AdminDashboard?.refreshKpi?.()},1500),setTimeout(()=>{window.AdminDashboard?.refreshSummary?.()},3e3),setTimeout(()=>{window.AdminDashboard?.startSessionPolling?.()},800),(function(){let Ae=document.querySelector("[data-telem-bars]");if(!Ae)return;let Fe=document.querySelector("[data-telem-status]"),Le={cpu:100,mem:100,ws:100,rate:50};function xe(J,X,ie,ue,ke){let ge=Ae.querySelector(`[data-telem-fill="${J}"]`),$e=Ae.querySelector(`[data-telem-value="${J}"]`);ge&&(ge.style.width=Math.max(0,Math.min(100,X))+"%",ge.classList.toggle("is-warn",!ue)),$e&&($e.textContent=ie);let Se=Ae.querySelector(`[data-telem-row="${J}"]`);Se&&ke&&Se.setAttribute("title",ke)}function ne(J,X){if(!X||X<=0)return Math.round(J)+" MB used";if(X>=1024){let ie=(J/1024).toFixed(1),ue=(X/1024).toFixed(1);return`${ie} / ${ue} GB used`}return`${Math.round(J)} / ${Math.round(X)} MB used`}async function oe(){try{let J=await fetch("/admin/metrics",{credentials:"same-origin"});if(!J.ok)return;let X=await J.json(),ie=X.cpu_series||[],ue=X.mem_series||[],ke=X.mem_mb_series||[],ge=X.ws_series||[],$e=X.rate_series||[],Se=Ne=>Ne.length?Ne[Ne.length-1]:0,Ie=Number(Se(ie)||0),Be=Number(Se(ue)||0),Te=Number(Se(ke)||0),Oe=Number(X.mem_total_mb||0),Pe=Number(Se(ge)||X.ws_clients||0),He=Number(Se($e)||0)/60;if(xe("cpu",Ie,`${Ie.toFixed(0)}%`,Ie<90),xe("mem",Be,`${Be.toFixed(0)}%`,Be<90,ne(Te,Oe)),xe("ws",Pe/Le.ws*100,String(Pe),Pe<100),xe("rate",He/Le.rate*100,`${He.toFixed(1)}/s`,He<40),Fe){let Ne=Ie>=90||Be>=90||He>=40;Fe.textContent=Ne?"\u25CF BUSY":"\u25CF HEALTHY",Fe.classList.toggle("is-warn",Ne)}}catch{}}setTimeout(oe,4e3),setInterval(oe,5e3)})()}let z={live:{title:"\u63A7\u5236\u53F0",kicker:"LIVE \xB7 \u64CD\u4F5C\u8259 \xB7 \u5373\u6642\u72C0\u614B",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",kicker:"VIEWER \xB7 \u89C0\u773E\u7AEF\u8A2D\u5B9A",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},dashboard:{title:"\u63A7\u5236\u53F0",kicker:"DASHBOARD \xB7 \u6D3B\u52D5\u9032\u884C\u4E2D",sections:[],showKpi:!0},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",kicker:"RECORDS \xB7 \u5834\u6B21\u8CC7\u6599\u5207\u7247",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",kicker:"POLLS \xB7 2\u20136 \u9078\u9805",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",kicker:"OBS \u5C0F\u5DE5\u5177 \xB7 \u5206\u6578\u677F \xB7 \u8DD1\u99AC\u71C8",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",kicker:"ASSETS LIBRARY \xB7 \u7D71\u4E00\u7D20\u6750\u7E3D\u89BD",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",kicker:"MODERATION \xB7 \u5BE9\u6838\u8207\u9632\u8B77",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",kicker:"EFFECTS LIBRARY \xB7 \u71B1\u91CD\u8F09",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",kicker:"SYSTEM \xB7 \u5065\u5EB7\u5EA6\u8207\u7D44\u614B",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",kicker:"AUDIENCE \xB7 \u5373\u6642\u6307\u7D0B\u805A\u5408",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",kicker:"SYSTEM \xB7 EVENTS \xB7 AUTO-EMITTED",sections:["sec-events"]},about:{title:"\u95DC\u65BC",kicker:"ABOUT \xB7 \u7248\u672C \xB7 CHANGELOG \xB7 \u958B\u6E90\u8CC7\u8A0A",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",kicker:"SETUP WIZARD \xB7 \u521D\u6B21\u8A2D\u5B9A \xB7 \u53EF\u91CD\u8DD1",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",kicker:"POLL ANALYTICS \xB7 \u9078\u9805\u5206\u4F48 \xB7 \u8AA0\u4FE1\u6AA2\u67E5",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",kicker:"DESKTOP \xB7 ON / OFF / PAUSED",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",kicker:"SESSIONS \xB7 \u5834\u6B21\u5217\u8868 \xB7 \u5373\u6642 / \u6B77\u53F2",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",kicker:"SESSION DETAIL \xB7 \u5BC6\u5EA6\u6642\u9593\u8EF8 \xB7 \u8A0A\u606F\u56DE\u9867",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",kicker:"SEARCH \xB7 \u5168\u6587\u641C\u5C0B \xB7 \u8DE8\u5834\u6B21",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",kicker:"A11Y \xB7 WCAG 2.1 CONTRAST CHECKER",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",kicker:"ONBOARDING \xB7 5 \u6B65\u9A5F\u5FEB\u901F\u4E0A\u624B",sections:[]}};window.ADMIN_ROUTES=z;function E(){let U=document.querySelector(".admin-dash-grid");if(!U)return;let te="dashboard",K=null;function Q(ge){return o.moderation.orderedIds.indexOf(ge)!==-1?"moderation-grid":o.assets.orderedIds.indexOf(ge)!==-1?"assets-grid":"settings-grid"}function ae(){let ge=U.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),$e=U.querySelector("[data-route-note]"),Se=U.querySelector("[data-route-action]"),Ie=Se?Array.prototype.slice.call(Se.children):[],Be=Me=>Me.querySelector(".admin-ui-page-actions")||Ie.find(Ue=>Ue._adminHomeHead===Me)||null,Te=(Me,Ue)=>{Se&&(Ie.forEach(We=>{We!==Me&&(We._adminHomeHead?We._adminHomeHead.appendChild(We):We.remove())}),Me&&Me.parentNode!==Se&&(Me._adminHomeHead=Ue,Se.appendChild(Me)))};if(!ge){Te(null,null);return}let Oe=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(te)),Pe=Array.prototype.slice.call(U.querySelectorAll(".admin-ui-page-head"));Pe.forEach(Me=>Me.classList.remove("is-merged-into-topbar"));let He=(z[te]?.title||"").trim().replace(/\s+/g," "),Ne=null,je=null,Ge=null;if(Pe.forEach(Me=>{let Ue=Me.querySelector(".admin-ui-page-title"),We=Ue&&Ue.textContent.trim().replace(/\s+/g," ");if(We&&(Oe||We===ge||We===He)){if(Me.offsetParent!==null){Ne===null&&(Ne=Me.querySelector(".admin-ui-page-note")?.innerHTML||"");let Ve=Be(Me);Ve&&!je&&(je=Ve,Ge=Me)}Me.classList.add("is-merged-into-topbar")}}),Te(je,Ge),$e){let Me=Ne||"";$e.innerHTML!==Me&&($e.innerHTML=Me),$e.toggleAttribute("hidden",!Ne)}}function de(){let ge=z[te],$e=new Set((ge.sections||[]).map(Q)),Se=Ie=>Array.from(Ie.children).some(Be=>getComputedStyle(Be).display!=="none");U.querySelectorAll(".admin-route-sections").forEach(Ie=>{if(!$e.has(Ie.id)){Ie.style.display="none";return}Ie.style.display="",Ie.style.display=Se(Ie)?"":"none"})}let se=()=>{let ge=z[te],$e=new Set(ge.sections);U.querySelectorAll('[id^="sec-"]').forEach(Se=>{Se.id&&(Se.style.display=$e.has(Se.id)?"":"none")}),K&&window.AdminTabs?.hasTabsFor?.(te)&&window.AdminTabs.applyTabSectionVisibility(te,K,U),de(),ae()},le=null,ce=null;function ve(){let ge=ce&&document.getElementById(ce);!ge||!ge.getClientRects().length||(ce=null,ge.tagName==="DETAILS"&&(ge.open=!0),ge.scrollIntoView({block:"start"}))}function _e(ge){let $e=window.location.hash||"",Se=$e.indexOf("?");if(Se===-1)return"";let Ie=I($e);if(!Ie)return"";let Be=$e.match(/^#\/([\w-]+)/),Te=g(Ie.nav,Ie.tab,Be&&Be[1]||Ie.raw);return Te.route===ge.route&&(Te.tab||null)===(ge.tab||null)&&(Te.fold||null)===(ge.fold||null)?$e.slice(Se):""}let Ae=(ge,$e,Se)=>{let Ie=g(ge,$e,Se);Se=Ie.rawName,te=Ie.route,U.dataset.activeRoute=te;let Be=Ie.tab,Te=(Ie.fold?H(te,Ie.fold):Se&&Se!==te?"#/"+Se:H(te,Be))+_e(Ie);if(window.location.hash!==Te){try{history.replaceState(null,"",Te)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let Oe=z[te],Pe=Array.from(U.querySelectorAll(".admin-dash-nav-row[data-route]")),He=Se!==te?Pe.find(Ke=>Ke.dataset.route===Se):null;Pe.forEach(Ke=>{let Ye=He?Ke===He:Ke.dataset.route===te;Ke.classList.toggle("is-active",Ye),Ke.setAttribute("aria-selected",Ye?"true":"false")});let Ne=U.querySelector("[data-route-kicker]"),je=U.querySelector("[data-route-title]");var Ge=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(Ke){return Ke},Me="adminRouteTitle_"+te,Ue="adminRouteKicker_"+te,We=Ge(Me),Je=Ge(Ue);Ne&&(Ne.textContent=Je!==Ue?Je:Oe.kicker),je&&(je.textContent=We!==Me?We:Oe.title);let Ve=te==="dashboard"||te==="live";U.querySelectorAll('[data-route-view="dashboard"]').forEach(Ke=>{Ke.style.display=Ve?"":"none"}),Ve?window.AdminDashboard?.startSessionPolling?.():window.AdminDashboard?.stopSessionPolling?.(),K=Be,Be&&window.AdminRouter?.tabMemory?.set?.(te,Be),U.dataset.activeLeaf=Be||te,se(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:te,leaf:Be}})),de(),ae(),Le(te,Be),Fe(Se,te,Be),Ie.fold!==le&&(le=Ie.fold,ce=Ie.foldSection),ve();try{history.replaceState(null,"",Te)}catch{}};function Fe(ge,$e,Se){window.AdminBreadcrumb?.render(U,ge,$e,Se)}function Le(ge,$e){let Se=U.querySelector("[data-admin-tabs-host]");if(!Se){let Ie=U.querySelector(".admin-dash-topbar");if(!Ie)return;Se=document.createElement("div"),Se.dataset.adminTabsHost="",Ie.insertAdjacentElement("afterend",Se)}if(Se.innerHTML="",window.AdminTabs?.hasTabsFor?.(ge)&&$e){Se.hidden=!1;let Ie=window.AdminTabs.renderTabStrip(ge,$e,{onSelect:Be=>Ae(ge,Be)});Ie&&Se.appendChild(Ie),Se.classList.remove("admin-tabs-host--accordion");return}Se.classList.remove("admin-tabs-host--accordion"),Se.hidden=!0}w&&window.removeEventListener("hashchange",w),w=()=>{let ge=I(window.location.hash),$e=(window.location.hash||"").match(/^#\/([\w-]+)/),Se=$e?$e[1]:null;ge&&Ae(ge.nav,ge.tab,Se||ge.raw)},window.addEventListener("hashchange",w),U.querySelectorAll("[data-route]").forEach(ge=>{ge.addEventListener("click",$e=>{$e.preventDefault(),Ae(ge.dataset.route)})});let xe=I(window.location.hash),ne=(window.location.hash||"").match(/^#\/([\w-]+)/),oe=ne?ne[1]:xe?.raw||xe?.nav||"live";Ae(xe?.nav||"live",xe?.tab||null,oe),window._adminNavigateTo=()=>Ae(te,le||K);let J=!1,X=0,ie=0;function ue(){if(J)return;J=!0;let ge=()=>{J&&(J=!1,X&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(X),clearTimeout(ie),X=0,ie=0,se(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:te,leaf:K}})),ve())};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(X=requestAnimationFrame(ge),ie=setTimeout(ge,100)):ie=setTimeout(ge,0)}let ke=U.querySelector(".admin-dash-main");ke&&typeof MutationObserver=="function"&&(new MutationObserver(()=>{ue()}).observe(ke,{childList:!0,subtree:!0}),ue())}function O(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let U=document.querySelector("[data-open-help]");U&&U.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let te=document.querySelector("[data-open-palette]");if(te){let Q=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};te.addEventListener("click",Q),te.addEventListener("keydown",ae=>{(ae.key==="Enter"||ae.key===" ")&&(ae.preventDefault(),Q())})}let K=document.getElementById("logoutButton");K&&K.addEventListener("click",async()=>{try{let Q=await F("/logout",{method:"POST"});Q.redirected&&(window.location.href=Q.url),showToast(ServerI18n.t("logoutSuccess"))}catch(Q){console.error("Logout Failed:",Q),showToast(ServerI18n.t("logoutFailed"),!1)}}),document.querySelectorAll(".toggle-checkbox").forEach(Q=>{Q.name&&Q.addEventListener("change",async function(){let ae=this.name,de=this.checked;await a(ae,de)})}),document.querySelectorAll("details[id^='sec-']").forEach(Q=>{Q.addEventListener("toggle",()=>{let ae=h();ae[Q.id]=Q.open,u(ae)})}),document.querySelectorAll(".setting-input").forEach(Q=>{Q.addEventListener("change",async function(){let ae=this.dataset.key,de=parseInt(this.dataset.index),se=this.value;this.type==="number"&&(se=parseInt(se)),await n(ae,se,de,this)})})}function $(){if(l.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}G()}else D()}async function q(){await e(),$(),window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}function Y(){window.AdminThemes&&window.AdminThemes.init()}function V(){window.AdminEffects&&window.AdminEffects.init()}window.addEventListener("beforeunload",()=>{C&&(C.disconnect(),C=null)}),q()})});var Ct=we(()=>{(function(){"use strict";var v=null;async function f(){var N=(document.getElementById("pollQuestion")?.value||"").trim(),M=document.querySelectorAll(".poll-option-input"),B=Array.from(M).map(function(P){return P.value.trim()}).filter(Boolean);if(!N){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(B.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var C=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:N,options:B})}),w=await C.json();if(!C.ok){window.showToast(w.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),W(w),F()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function l(){try{var N=await window.csrfFetch("/admin/poll/end",{method:"POST"}),M=await N.json();if(!N.ok){window.showToast(M.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),W(M),v&&(clearInterval(v),v=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function L(){try{var N=await window.csrfFetch("/admin/poll/reset",{method:"POST"}),M=await N.json();if(!N.ok){window.showToast(M.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),W(M),v&&(clearInterval(v),v=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function F(){v&&(clearInterval(v),v=null);var N=async function(){try{var M=await fetch("/admin/poll/status",{credentials:"same-origin"});if(M.ok){var B=await M.json();W(B),B.state!=="active"&&v&&(clearInterval(v),v=null)}}catch{}};N(),v=setInterval(N,2e3)}function x(){var N=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var M=document.querySelector('#sec-polls [data-poll-action="add"]');M&&M.click()},extra:`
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
      </div>`});return N.dataset.emptyKind="poll",N}function W(N){var M=document.getElementById("pollStatusDisplay");if(M){if(M.textContent="",!N||N.state==="idle"){M.appendChild(x());return}var B=N.total_votes||0,C=Math.max(1,...N.options.map(function(S){return S.count})),w=document.createElement("div");w.className="admin-poll-status-card";var P=document.createElement("div");P.className="admin-poll-status-header";var A=document.createElement("span");A.className="admin-poll-status-dot"+(N.state==="active"?" is-active":" is-ended"),P.appendChild(A);var T=document.createElement("span");T.className="admin-poll-status-question",T.textContent=N.question||"",P.appendChild(T);var I=document.createElement("span");I.className="admin-poll-status-state",I.textContent=N.state,P.appendChild(I),w.appendChild(P),N.options.forEach(function(S){var g=document.createElement("div");g.className="admin-poll-status-row";var h=document.createElement("div");h.className="admin-poll-status-label";var u=document.createElement("span"),s=document.createElement("b");s.textContent=S.key+".",u.appendChild(s),u.appendChild(document.createTextNode(" "+S.text));var e=document.createElement("span");e.textContent=S.count+" ("+S.percentage+"%)",h.appendChild(u),h.appendChild(e);var d=document.createElement("div");d.className="admin-poll-status-bar";var m=document.createElement("div");m.className="admin-poll-status-bar-fill",m.style.width=S.count/C*100+"%",d.appendChild(m),g.appendChild(h),g.appendChild(d),w.appendChild(g)});var H=document.createElement("div");H.className="admin-poll-status-footer",H.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",B),w.appendChild(H),M.appendChild(w)}}function R(){var N=document.getElementById("sec-polls");if(N&&N.dataset.pollLegacyBound!=="1"){N.dataset.pollLegacyBound="1";var M=document.getElementById("pollCreateBtn");M&&M.addEventListener("click",f);var B=document.getElementById("pollEndBtn");B&&B.addEventListener("click",l);var C=document.getElementById("pollResetBtn");C&&C.addEventListener("click",L);var w=document.getElementById("pollAddOptionBtn");w&&w.addEventListener("click",function(){var T=document.getElementById("pollOptionsContainer");if(T){var I=T.querySelectorAll(".poll-option-input").length;if(I>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var H=document.createElement("input");H.type="text",H.className="poll-option-input admin-ui-input",H.placeholder=String.fromCharCode(65+I)+". Option "+(I+1),H.maxLength=100,T.appendChild(H)}});var P=document.getElementById("pollRemoveOptionBtn");P&&P.addEventListener("click",function(){var T=document.getElementById("pollOptionsContainer");if(T){var I=T.querySelectorAll(".poll-option-input");if(I.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}I[I.length-1].remove()}});var A=N;A&&(A.addEventListener("toggle",function(){A.open&&F()}),F()),window.addEventListener("beforeunload",function(){v&&(clearInterval(v),v=null)})}}document.addEventListener("admin-panel-rendered",function(){R()}),document.addEventListener("DOMContentLoaded",function(){R()}),window.addEventListener("hashchange",function(){var N=window.location.hash||"";N.indexOf("/polls")!==-1&&R()})})()});var Bt=we(()=>{(function(){"use strict";var v="sec-timeline-export",f="danmu.adminHistoryExports.v1",l=10,L={rawText:!0,polls:!0,masked:!1,metadata:!1},F=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],x=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],W={range:"24h",filters:Object.assign({},L),format:"JSON"};function R(){return document.getElementById(v)}function N(){try{return JSON.parse(localStorage.getItem(f)||"[]")}catch{return[]}}function M(n){try{localStorage.setItem(f,JSON.stringify(n.slice(0,l)))}catch{}}function B(n){var a=N();a.unshift(n),M(a)}function C(n){return n?n<1024?n+" B":n<1024*1024?(n/1024).toFixed(1)+" KB":(n/1024/1024).toFixed(1)+" MB":"0 B"}function w(n){try{var a=new Date(n),t=new Date,r=a.toDateString()===t.toDateString();if(r)return ServerI18n.t("historyV2TodayAt",{time:String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")});var y=new Date(t);return y.setDate(t.getDate()-1),a.toDateString()===y.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}):a.getMonth()+1+"-"+String(a.getDate()).padStart(2,"0")+" "+String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}catch{return n||""}}function P(){var n=new URLSearchParams({format:W.format.toLowerCase()});if(Object.entries(W.filters).forEach(function([y,_]){n.set(y,_?"1":"0")}),W.range==="live")return n.set("range","live"),n;var a=new Date,t;if(W.range==="custom"){if(t=new Date(document.getElementById("histv2-from").value),a=new Date(document.getElementById("histv2-until").value),!(t<a))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(W.range==="today"||W.range==="yest")t=new Date(a.getFullYear(),a.getMonth(),a.getDate()),W.range==="yest"&&(a=new Date(t),t.setDate(t.getDate()-1));else{var r=F.find(function(y){return y.k===W.range});t=new Date(a.getTime()-r.hours*36e5)}return n.set("since",t.toISOString()),n.set("until",a.toISOString()),n}async function A(n){var a=await fetch("/admin/history/selection?"+n,{credentials:"same-origin",cache:"no-store"});if(!a.ok){var t=await a.json().catch(function(){return{}});throw new Error(t.error&&t.error.startsWith("historyV2")?ServerI18n.t(t.error):"HTTP "+a.status)}return a}function T(n,a){var t=URL.createObjectURL(n),r=document.createElement("a");r.href=t,r.download=a,r.click(),URL.revokeObjectURL(t)}async function I(){var n=document.getElementById("histv2-go"),a=W.format;n.disabled=!0;try{var t=await A(P()),r=await t.blob(),y=Number(t.headers.get("X-Record-Count")),_="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+a.toLowerCase();T(r,_),B({name:_,fmt:a,size:r.size,when:new Date().toISOString(),count:y}),H(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:y}),!0)}catch(k){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:k.message}),!1)}finally{n.disabled=!1}}function H(){var n=document.getElementById("histv2-recent-list");if(n){var a=N();if(a.length===0){n.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}n.innerHTML=a.map(function(t){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+t.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+S(t.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+S(w(t.when))+" \xB7 "+C(t.size)+"</div></div></div>"}).join("")}}function S(n){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(n):n==null?"":String(n).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}function g(){return F.map(function(n){var a=W.range===n.k;return'<button type="button" class="histv2-chip'+(a?" is-active":"")+'" data-histv2-range="'+n.k+'">'+S(ServerI18n.t(n.labelKey))+"</button>"}).join("")}function h(){var n=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return n.map(function(a){var t=!!W.filters[a.k];return'<button type="button" class="histv2-toggle'+(t?" is-on":"")+'" aria-pressed="'+t+'" data-histv2-toggle="'+a.k+'"><span class="histv2-toggle-mark">'+(t?"\u2713":"\u25CB")+"</span><span>"+S(ServerI18n.t(a.labelKey))+"</span></button>"}).join("")}function u(){return x.map(function(n){var a=W.format===n.k;return'<button type="button" class="histv2-fmt'+(a?" is-selected":"")+'" data-histv2-fmt="'+n.k+'">'+(a?'<span class="histv2-fmt-check">\u2713</span>':"")+(n.badgeKey?'<span class="histv2-fmt-badge">'+S(ServerI18n.t(n.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+n.k+'</div><div class="histv2-fmt-desc">'+S(ServerI18n.t(n.descKey))+"</div></button>"}).join("")}function s(){var n=R();n&&(n.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+g()+'</div><div id="histv2-custom" hidden><label>'+S(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+S(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+h()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+u()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",n.addEventListener("click",e),n.addEventListener("input",i),document.getElementById("histv2-custom").hidden=W.range!=="custom",H(),i())}function e(n){var a=n.target.closest("[data-histv2-range]");if(a){W.range=a.dataset.histv2Range,document.getElementById("histv2-custom").hidden=W.range!=="custom",d(),i();return}var t=n.target.closest("[data-histv2-toggle]");if(t){var r=t.dataset.histv2Toggle;W.filters[r]=!W.filters[r],m(),i();return}var y=n.target.closest("[data-histv2-fmt]");if(y){W.format=y.dataset.histv2Fmt,b(),i();return}var _=n.target.closest("#histv2-go");if(_&&!_.disabled){I();return}}function d(){var n=document.getElementById("histv2-chips");n&&(n.innerHTML=g())}function m(){var n=document.getElementById("histv2-toggles");n&&(n.innerHTML=h())}function b(){var n=document.getElementById("histv2-formats");n&&(n.innerHTML=u())}var p=0,o;function i(){var n=++p,a=document.getElementById("histv2-estimate");a&&(clearTimeout(o),a.textContent="",o=setTimeout(async function(){try{var t=P();t.set("preview","1");var r=await A(t),y=await r.json();if(n!==p)return;a.textContent=y.count?ServerI18n.t("historyV2Coverage",{count:y.count,first:new Date(y.first).toLocaleString(),last:new Date(y.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(_){n===p&&(a.textContent=_.message)}},250))}function c(){var n=R(),a=document.getElementById("admin-backup-v2-page");if(!n){var t=document.getElementById("settings-grid");if(!t)return;n=document.createElement("div"),n.id=v,n.className="admin-ui-card lg:col-span-2 history-v2-section",t.appendChild(n),s()}a&&a.parentElement&&n.previousElementSibling!==a&&a.parentElement.insertBefore(n,a.nextSibling)}document.addEventListener("admin-panel-rendered",c),document.addEventListener("admin-route-applied",c),window.AdminHistoryV2={refresh:i,state:W}})()});var Ft=we(()=>{(function(){"use strict";let v="admin-replay-bar";function f(){let L=document.getElementById(v);return L||(document.body?(L=document.createElement("div"),L.id=v,L.className="admin-replay-bar",L.hidden=!0,L.setAttribute("role","status"),L.setAttribute("aria-live","polite"),L.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(L,document.body.firstChild),L):null)}function l(L){let F=f();F&&(F.hidden=!L)}window.AdminReplayBar={ensure:f,setActive:l},document.addEventListener("admin-panel-rendered",f)})()});var Dt=we(()=>{(function(){"use strict";let v=null;function f(w){window.AdminReplayBar&&window.AdminReplayBar.ensure();let P=document.getElementById("replayPauseBtn"),A=document.getElementById("replayResumeBtn"),T=document.getElementById("replayStopBtn"),I=document.getElementById("replayProgress"),H=(h,u)=>{h&&h.classList.toggle("hidden",!u)},S=w==="playing",g=w==="paused";H(P,S),H(A,g),H(T,S||g),H(I,S||g),!S&&!g&&I&&(I.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(S||g)}function l(){v&&clearInterval(v),v=setInterval(async()=>{try{let w=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!w.ok)return;let P=await w.json(),A=document.getElementById("replayProgress");A&&(A.textContent=ServerI18n.t("replayingProgress").replace("{sent}",P.sent).replace("{total}",P.total)),f(P.state),P.state==="stopped"&&(clearInterval(v),v=null)}catch{}},500)}async function L(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),f("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function F(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),f("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function x(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),f("stopped"),v&&(clearInterval(v),v=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let W=null,R=null,N=0,M=null;function B(){[["replayPauseBtn",L],["replayResumeBtn",F],["replayStopBtn",x]].forEach(function([P,A]){let T=document.getElementById(P);T&&!T.dataset.replayCtrlsBound&&(T.addEventListener("click",A),T.dataset.replayCtrlsBound="1")})}async function C(){try{let w=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!w.ok)return;let P=await w.json();(P.state==="playing"||P.state==="paused")&&(f(P.state),l())}catch{}}window.AdminReplayControls={notifyStarted:function(){f("playing"),l()}},document.addEventListener("admin-panel-rendered",function(){B(),C()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(B,800)})})()});var Mt=we(()=>{(function(){"use strict";let v="sec-ratelimit",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(w){return String(w).replace(/[&<>"']/g,function(P){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[P]})},l=(w,P)=>ServerI18n.t(w,P),L=(w,P)=>{typeof showToast=="function"&&showToast(w,P)},F={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},x={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},W=[10,30,60,300,3600];function R(w){return w>=3600&&w%3600===0?l("rlHours",{n:w/3600}):w>60&&w%60===0?l("rlMinutes",{n:w/60}):l("rlSeconds",{n:w})}function N(w){let P=F[w];return`
            <div class="admin-ratelimit-form" data-rl-form="${w}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${l("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${P.targets.map(A=>`<option value="${A}">${f(l(x[A]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${l(P.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${l("rlPer")}</span>
                  <select data-rl-window>
                    ${W.map(A=>`<option value="${A}">${f(R(A))}</option>`).join("")}
                  </select>
                </label>
                <div class="admin-ratelimit-field admin-ratelimit-save-field">
                  <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save">${l("ratelimitSaveBtn")}</button>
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
      <div id="${v}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${N("viewer")}
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${l("ratelimitCooldownLabel")}</span>
                <input type="number" min="0" max="10" step="0.5" inputmode="decimal" data-rl-cooldown />
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-cooldown">${l("ratelimitSaveBtn")}</button>
              </div>
            </div>
            <div class="admin-ratelimit-row-body admin-ratelimit-row-body--pace admin-ratelimit-row-body--next">
              <label class="admin-ratelimit-field">
                <span>${l("ratelimitOnscreenMaxLabel")}</span>
                <input type="number" min="0" max="200" step="1" inputmode="numeric" data-rl-onscreen-max />
              </label>
              <label class="admin-ratelimit-field">
                <span>${l("ratelimitOnscreenModeLabel")}</span>
                <select data-rl-onscreen-mode>
                  <option value="drop">${l("ratelimitOnscreenModeDrop")}</option>
                  <option value="queue">${l("ratelimitOnscreenModeQueue")}</option>
                </select>
              </label>
              <div class="admin-ratelimit-field admin-ratelimit-save-field">
                <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="save-onscreen">${l("ratelimitSaveBtn")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-stats-strip">
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value" data-rl-sum-hits>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-hits-delta>${l("ratelimitCalculatingLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-amber" data-rl-sum-viol>\u2014</span>
            <span class="hud-stat-tile-label" data-rl-sum-viol-rate>${l("ratelimitBlockRateLabel")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-crimson" data-rl-sum-locked>\u2014</span>
            <span class="hud-stat-tile-label">${l("ratelimitLoginLabel")} \xB7 ${l("ratelimitLockedHint")}</span>
          </div>
          <div class="hud-stat-tile">
            <span class="hud-stat-tile-value is-cyan" data-rl-sum-black>\u2014</span>
            <span class="hud-stat-tile-label">${l("ratelimitBlacklistHint")}</span>
          </div>
        </div>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="other">
          <summary class="admin-ui-page-title">${l("rlFoldOther")}</summary>
          <div class="admin-ratelimit-row">
            ${N("other")}
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="ip">
          <summary class="admin-ui-page-title">
            <span>${l("rlFoldIp")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-ip-summary></span>
          </summary>
          <div class="admin-ratelimit-ip-policy">
            <div class="admin-ratelimit-ip-form">
              <input type="text" data-rl-ip-input placeholder="${l("ratelimitIpInputPlaceholder")}" maxlength="43" autocomplete="off" spellcheck="false" />
              <select data-rl-ip-select aria-label="${l("ratelimitIpSelectAriaLabel")}">
                <option value="allowlist">${l("ratelimitAllowlistOption")}</option>
                <option value="denylist">${l("ratelimitDenylistOption")}</option>
              </select>
              <button type="button" class="admin-ui-action is-primary" data-rl-ip-add>${l("ratelimitIpAddBtn")}</button>
            </div>
            <div class="admin-ratelimit-ip-error" data-rl-ip-error hidden></div>
            <div class="admin-ratelimit-ip-lists">
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="allowlist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${l("ratelimitAllowlistOption")}</span>
                  <span class="cnt" data-rl-ip-allow-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="allowlist">
                  <div class="admin-ratelimit-vfeed-empty">${l("ratelimitNoEntriesYet",{list:l("ratelimitAllowlistName")})}</div>
                </div>
              </div>
              <div class="admin-ratelimit-ip-col" data-rl-ip-col="denylist">
                <div class="admin-ratelimit-ip-col-head">
                  <span class="lbl">${l("ratelimitDenylistOption")}</span>
                  <span class="cnt" data-rl-ip-deny-count>0</span>
                </div>
                <div class="admin-ratelimit-ip-col-body" data-rl-ip-body="denylist">
                  <div class="admin-ratelimit-vfeed-empty">${l("ratelimitNoEntriesYet",{list:l("ratelimitDenylistName")})}</div>
                </div>
              </div>
            </div>
          </div>
        </details>

        <details class="admin-dsp2-fold admin-ratelimit-fold" data-rl-fold="blocked">
          <summary class="admin-ui-page-title">
            <span>${l("rlFoldBlocked")}</span>
            <span class="admin-ratelimit-fold-count" data-rl-vcount></span>
          </summary>
          <div class="admin-ratelimit-suggestions" data-rl-suggestions></div>
          <div class="admin-ratelimit-violations">
            <div class="admin-ratelimit-vfeed-table">
              <div class="admin-ratelimit-vfeed-row is-head">
                <span>${l("uiColTime")}</span><span>${l("rlTargetLabel")}</span><span>IP</span>
              </div>
              <div class="admin-ratelimit-vfeed-body" data-rl-vbody>
                <div class="admin-ratelimit-vfeed-empty">${l("ratelimitNoViolationsYet")}</div>
              </div>
            </div>
          </div>
        </details>

        <div class="admin-ratelimit-footer">
          <button type="button" class="admin-ui-action admin-rl-footer-action" data-rl-action="reset">${l("ratelimitResetBtn")}</button>
        </div>
      </div>`}function B(w){let P={},A={},T=!1,I=0,H=Array.from(w.querySelectorAll("[data-rl-form]")),S=$=>({target:$.querySelector("[data-rl-target]"),limit:$.querySelector("[data-rl-limit]"),window:$.querySelector("[data-rl-window]"),current:$.querySelector("[data-rl-current]"),barWrap:$.querySelector("[data-rl-bar-wrap]"),bar:$.querySelector("[data-rl-bar]"),spark:$.querySelector("[data-rl-spark]")}),g=$=>l(x[$]||$);function h($){let q=S($);q.window.disabled=q.limit.value.trim()!==""&&Number(q.limit.value)===0}function u($){let q=S($),Y=P[q.target.value];if(Y){if(q.limit.min=Y.min,q.limit.max=Y.max,q.limit.value=Y.limit,q.window.querySelectorAll("option[data-rl-custom]").forEach(V=>V.remove()),!q.window.querySelector(`option[value="${Y.window}"]`)){let V=document.createElement("option");V.value=String(Y.window),V.textContent=R(Y.window),V.dataset.rlCustom="1",q.window.appendChild(V)}q.window.value=String(Y.window),h($)}}function s($){let q=S($),Y=A[q.target.value],V=Y&&Y.hits||0,U=Y&&Y.violations||0;q.current.textContent=Y?l("ratelimitHitsViolations",{hits:V.toLocaleString(),viol:U.toLocaleString()}):"\u2014",q.barWrap.hidden=V+U===0,q.bar.style.width=V+U===0?"0":(U/(V+U)*100).toFixed(1)+"%",e(q.spark,Y&&(Y.bucket_history||Y.history))}function e($,q){if(!$)return;let Y=96,V=24,U=Array.isArray(q)&&q.length?q.slice(-24):new Array(24).fill(0),te=Math.max(1,...U),K=Y/Math.max(1,U.length-1),Q=U.map((de,se)=>`${(se*K).toFixed(1)},${(V-2-de/te*(V-4)).toFixed(1)}`).join(" "),ae=$.querySelector("polyline");ae&&ae.setAttribute("points",Q)}async function d(){let $=I;try{let q=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!q.ok)return;let Y=await q.json();if($!==I){await d();return}P=Y&&Y.scopes||{},H.forEach(u)}catch{}}let m=!1;async function b(){if(m)return;m=!0;let $=null;try{let te=await fetch("/admin/metrics",{credentials:"same-origin"});te.ok&&($=await te.json())}catch{}finally{m=!1}let q=$&&$.rate_limits;if(A=q||{},H.forEach(s),!$)return;i(),o($.recent_violations);let Y=w.querySelector("[data-rl-sum-viol]"),V=w.querySelector("[data-rl-sum-viol-rate]"),U=w.querySelector("[data-rl-sum-locked]");if(q&&q.totals){let te=q.totals.hits||0,K=q.totals.violations||0;Y&&(Y.textContent=K.toLocaleString()),V&&(V.textContent=te+K>0?l("ratelimitBlockRateValue",{rate:(K/(te+K)*100).toFixed(1)}):"\u2014"),U&&(U.textContent=l("ratelimitLockedSources",{n:(q.totals.locked_sources||0).toLocaleString()}))}else Y&&(Y.textContent="\u2014"),V&&(V.textContent="\u2014"),U&&(U.textContent="\u2014")}async function p(){try{let $=window.AdminBootstrap;$&&typeof $.primeBootstrap=="function"&&await $.primeBootstrap();let q=$&&$.bootstrapSection?$.bootstrapSection("history_stats"):null,Y=$&&$.bootstrapSection?$.bootstrapSection("blacklist"):null,[V,U]=await Promise.all([q?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),Y?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),te=q||(V&&V.ok?await V.json():null);if(te){let Q=w.querySelector("[data-rl-sum-hits]"),ae=w.querySelector("[data-rl-sum-hits-delta]");Q&&(Q.textContent=(te.stats&&te.stats.last_24h||0).toLocaleString()),ae&&(ae.textContent=l("ratelimitSumTotal",{n:(te.stats&&te.stats.total||0).toLocaleString()}))}let K=Y||(U&&U.ok?await U.json():null);if(K){let Q=Array.isArray(K)?K:K.entries||K.keywords||[],ae=w.querySelector("[data-rl-sum-black]");ae&&(ae.textContent=Q.length?l("ratelimitCountUnit",{n:Q.length}):"0")}}catch{}}function o($){let q=w.querySelector("[data-rl-vbody]"),Y=w.querySelector("[data-rl-vcount]");if(!q)return;let V=Array.isArray($)?$:[];if(Y&&(Y.textContent=V.length?String(V.length):""),V.length===0){q.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${l("ratelimitNoViolationsYet")}</div>`;return}let U=K=>String(K).padStart(2,"0"),te=K=>{let Q=new Date(K*1e3);return`${U(Q.getHours())}:${U(Q.getMinutes())}:${U(Q.getSeconds())}`};q.innerHTML=V.slice(0,30).map(K=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${te(K.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${f(g(K.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${f(K.ip||"")}</span>
        </div>
      `).join("")}function i(){let $=w.querySelector("[data-rl-suggestions]");if($&&($.innerHTML=Object.keys(x).map(q=>{let Y=A[q],V=Y&&Y.suggestion;if(!V)return"";let U=l("ratelimitSuggestDetail",{p95:Number(V.p95_per_second||0).toFixed(2),limit:Y.limit||"\u2014",window:Y.window||"\u2014",suggLimit:V.suggested_limit,suggWindow:V.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${q}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${f(g(q))}</span>
              <span class="admin-ratelimit-suggest-detail">${f(U)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${q}" data-rl-suggest-limit="${Number(V.suggested_limit)}" data-rl-suggest-window="${Number(V.suggested_window)}">${l("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),$.children.length&&!T)){T=!0;let q=$.closest("details");q&&(q.open=!0)}}async function c($,q,Y,V){$.disabled=!0;try{let U=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:q,limit:Y,window:V})});if(U.ok){let K=await U.json();return I+=1,P[q]=Object.assign({},P[q],{limit:K.limit,window:K.window,saved:!0}),K.persisted===!1?L(l("rlNotPersisted"),!1):L(l("ratelimitPaceSavedToast"),!0),!0}let te=await U.clone().json().catch(()=>({}));L(l("ratelimitApplyFailedToast",{msg:te&&te.error||`HTTP ${U.status}`}),!1)}catch{L(l("ratelimitApplyFailedToast",{msg:l("ratelimitNetworkError")}),!1)}finally{$.disabled=!1}return!1}let n={cooldown:w.querySelector("[data-rl-cooldown]"),max:w.querySelector("[data-rl-onscreen-max]"),mode:w.querySelector("[data-rl-onscreen-mode]")};async function a(){try{let $=await fetch("/get_settings",{credentials:"same-origin"});if($.ok){let q=(await $.json()).ViewerFireCooldownSec;n.cooldown&&Array.isArray(q)&&(n.cooldown.value=q[1])}}catch{}try{let $=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if($.ok){let q=await $.json();n.max&&(n.max.value=q.max_onscreen_danmu),n.mode&&(n.mode.value=q.overflow_mode),t()}}catch{}}function t(){!n.max||!n.mode||(n.mode.disabled=Number(n.max.value)===0)}n.max&&n.max.addEventListener("input",t);async function r($,q,Y){$.disabled=!0;try{let V=await window.csrfFetch(q,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Y)});if(V.ok)L(l("ratelimitPaceSavedToast"),!0);else{let U=await V.clone().json().catch(()=>({}));L(l("ratelimitApplyFailedToast",{msg:U&&U.error||`HTTP ${V.status}`}),!1)}}catch{L(l("ratelimitApplyFailedToast",{msg:l("ratelimitNetworkError")}),!1)}finally{$.disabled=!1}}w.addEventListener("click",async $=>{let q=$.target.closest("[data-rl-action]");if(!q)return;let Y=q.dataset.rlAction;if(Y==="save"){let V=q.closest("[data-rl-form]"),U=S(V),te=U.limit.value.trim(),K=Number(te),Q=parseInt(U.window.value,10);if(te===""||!Number.isInteger(K)||K<0||!Number.isFinite(Q)){L(l("ratelimitInvalidInputToast"),!1);return}let ae=P[U.target.value];if(ae&&(K<ae.min||K>ae.max)){L(l("rlOutOfRange",{min:ae.min,max:ae.max}),!1);return}await c(q,U.target.value,K,Q)&&(u(V),b());return}if(Y==="apply-suggest"){let V=q.dataset.rlApply,U=parseInt(q.dataset.rlSuggestLimit,10),te=parseInt(q.dataset.rlSuggestWindow,10);if(!V||!Number.isFinite(U)||!Number.isFinite(te))return;let K=P[V];if(K&&(U<K.min||U>K.max)){L(l("rlOutOfRange",{min:K.min,max:K.max}),!1);return}await c(q,V,U,te)&&(H.forEach(Q=>{S(Q).target.value===V&&u(Q)}),b());return}if(Y==="save-cooldown"){let V=parseFloat(n.cooldown&&n.cooldown.value);if(!Number.isFinite(V)||V<0||V>10){L(l("ratelimitInvalidInputToast"),!1);return}await r(q,"/admin/update",{type:"ViewerFireCooldownSec",value:V,index:1});return}if(Y==="save-onscreen"){let V=n.max?n.max.value.trim():"",U=Number(V);if(V===""||!Number.isInteger(U)||U<0||U>200){L(l("ratelimitInvalidInputToast"),!1);return}await r(q,"/admin/api/onscreen-limits",{max_onscreen_danmu:U,overflow_mode:n.mode&&n.mode.value==="queue"?"queue":"drop"});return}if(Y==="reset"){q.disabled=!0;try{let V=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(V.ok){let U=await V.json();I+=1,P=U&&U.scopes||P,H.forEach(u),b(),U&&U.persisted===!1?L(l("rlNotPersisted"),!1):L(l("ratelimitResetDoneToast"),!0)}else L(l("ratelimitApplyFailedToast",{msg:`HTTP ${V.status}`}),!1)}catch{L(l("ratelimitApplyFailedToast",{msg:l("ratelimitNetworkError")}),!1)}finally{q.disabled=!1}}}),w.addEventListener("change",$=>{let q=$.target.closest&&$.target.closest("[data-rl-form]");!q||!$.target.matches("[data-rl-target]")||(u(q),s(q),b())}),w.addEventListener("input",$=>{let q=$.target.closest&&$.target.closest("[data-rl-form]");q&&$.target.matches("[data-rl-limit]")&&h(q)});let y=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,_={allowlist:[],denylist:[]},k={input:w.querySelector("[data-rl-ip-input]"),select:w.querySelector("[data-rl-ip-select]"),addBtn:w.querySelector("[data-rl-ip-add]"),summary:w.querySelector("[data-rl-ip-summary]"),error:w.querySelector("[data-rl-ip-error]"),allowCount:w.querySelector("[data-rl-ip-allow-count]"),denyCount:w.querySelector("[data-rl-ip-deny-count]"),allowBody:w.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:w.querySelector('[data-rl-ip-body="denylist"]')};function D($){if(k.error){if(!$){k.error.hidden=!0,k.error.textContent="";return}k.error.hidden=!1,k.error.textContent=$}}function G($){let q=$==="allowlist"?k.allowBody:k.denyBody,Y=$==="allowlist"?k.allowCount:k.denyCount;if(!q||!Y)return;let V=Array.isArray(_[$])?_[$]:[];if(Y.textContent=String(V.length),V.length===0){let U=ServerI18n.t($==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");q.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:U})}</div>`;return}q.innerHTML=V.map(U=>{let te=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:f(U)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${f(U)}">
          <span class="admin-ratelimit-ip-chip-cidr">${f(U)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${f(U)}" data-rl-ip-remove-kind="${$}" title="${te}" aria-label="${te}">\xD7</button>
        </div>
      `}).join("")}function z(){if(G("allowlist"),G("denylist"),k.summary){let $=(_.allowlist||[]).length,q=(_.denylist||[]).length;k.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:$,deny:q})}}async function E(){try{let $=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!$.ok){k.summary&&(k.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:$.status}));return}let q=await $.json();q&&typeof q=="object"&&(_={allowlist:Array.isArray(q.allowlist)?q.allowlist:[],denylist:Array.isArray(q.denylist)?q.denylist:[]},z())}catch{k.summary&&(k.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function O($,{toastLabel:q}={}){try{let Y=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify($)});if(Y.ok){let te=await Y.json();return _={allowlist:Array.isArray(te.allowlist)?te.allowlist:[],denylist:Array.isArray(te.denylist)?te.denylist:[]},z(),D(""),q&&typeof showToast=="function"&&showToast(q,!0),!0}let V=await Y.json().catch(()=>({})),U=V&&V.error||`HTTP ${Y.status}`;return D(U),!1}catch{return D(ServerI18n.t("ratelimitNetworkError")),!1}}k.addBtn&&k.addBtn.addEventListener("click",async()=>{if(!k.input||!k.select)return;let $=(k.input.value||"").trim();if(!$){D(ServerI18n.t("ratelimitIpRequiredError"));return}if(!y.test($)){D(ServerI18n.t("ratelimitIpFormatError"));return}let q=k.select.value==="denylist"?"denylist":"allowlist",Y=Array.from(new Set([..._[q]||[],$]));await O({[q]:Y},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(q==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:$})})&&(k.input.value="")}),k.input&&(k.input.addEventListener("keydown",$=>{$.key==="Enter"&&($.preventDefault(),k.addBtn&&k.addBtn.click())}),k.input.addEventListener("input",()=>{k.error&&!k.error.hidden&&D("")})),w.addEventListener("click",async $=>{let q=$.target.closest("[data-rl-ip-remove]");if(!q)return;let Y=q.dataset.rlIpRemove,V=q.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",U=(_[V]||[]).filter(te=>te!==Y);await O({[V]:U},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(V==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:Y})})}),E(),d(),a(),b(),p()}function C(){let w=document.getElementById("settings-grid");if(!w||document.getElementById(v))return;w.insertAdjacentHTML("beforeend",M());let P=document.getElementById(v);P&&B(P)}document.addEventListener("admin-panel-rendered",C),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&C()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),C()})})()});var Nt=we(()=>{(function(){"use strict";let v="sec-viewer-theme",f="danmu.viewerTheme.v1",l=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function L(){return`
      <!-- 2026-11-14 \u5F48\u5E55\u6A23\u5F0F\u5408\u4E00\uFF1A\u89C0\u773E\u9801\u5916\u89C0\u8B8A\u6210\u5F48\u5E55\u6A23\u5F0F\u9801\u88E1\u9810\u8A2D\u6536\u5408\u7684\u4E00\u584A
           \uFF08\u5C11\u7528\uFF1B#/viewer/page \u6703\u5C55\u958B\u5B83\uFF09\u3002summary \u5C31\u662F\u6A19\u984C\u3002 -->
      <details id="${v}" class="admin-vt-page admin-dsp2-fold lg:col-span-2">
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
              <div class="admin-vt-card-head"><span class="title">${ServerI18n.t("viewerThemePreviewModeTitle")}</span><span class="kicker">${ServerI18n.t("viewerThemePreviewModeKickerNote")}</span></div>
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
                <span class="kicker">${ServerI18n.t("viewerThemeForceOverrideKickerNote")}</span>
              </div>
              <div class="admin-vt-force-row">
                <div class="admin-vt-force-label">
                  <span class="title">${ServerI18n.t("viewerThemeForceThemeLabel")}</span>
                  <span class="kicker">${ServerI18n.t("viewerThemeThemeModeKickerNote")}</span>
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
                  <span class="kicker">${ServerI18n.t("viewerThemeLangModeKickerNote")}</span>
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
              <div class="admin-vt-card-head"><span class="title">Logo</span><span class="kicker">${ServerI18n.t("viewerThemeLogoKickerSpec")}</span></div>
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
              <div class="admin-vt-card-head"><span class="title">${ServerI18n.t("viewerThemeFontTitle")}</span><span class="kicker">${ServerI18n.t("viewerThemeFontKickerNote")}</span></div>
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
              <span class="kicker">${ServerI18n.t("uiLivePreview")} \xB7 /fire</span>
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
                  <span class="row"><b>@guest</b><span>${ServerI18n.t("viewerThemeDemoMsgGuest")}</span></span>
                  <span class="row"><b>@alice</b><span>${ServerI18n.t("viewerThemeDemoMsgAlice")}</span></span>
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
                <span class="kicker">${ServerI18n.t("viewerThemeLegendOutOfScope")} \xB7 ${ServerI18n.t("viewerThemeLegendKickerNote")}</span>
              </div>
              <div class="admin-viewer-theme-legend-rows">
                <!-- 2026-11-14\uFF1A\u300C\u4E3B\u984C\u300D\u300C\u986F\u793A\u8A2D\u5B9A\u300D\u5169\u5217\u9000\u5834\u2014\u2014\u5B83\u5011\u73FE\u5728\u5C31\u5728\u540C\u4E00\u9801\u4E0A\u3002 -->
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="effects">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowEffects")}</span>
                  <span class="v">\u2197 Effects</span>
                </button>
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="ratelimit">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowModeration")}</span>
                  <span class="v">\u2197 Moderation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </details>`}let F=/^#[0-9a-f]{6}$/i,x=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function W(B){return String(B??"").replace(/[&<>"']/g,C=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[C])}function R(B){let C={};return!B||typeof B!="object"||(["bg","primary","hero"].forEach(w=>{typeof B[w]=="string"&&F.test(B[w])&&(C[w]=B[w])}),(B.mode==="dark"||B.mode==="light")&&(C.mode=B.mode),typeof B.font=="string"&&/^[\w .-]{1,64}$/.test(B.font)&&(C.font=B.font),(B.logo===null||typeof B.logo=="string"&&x.test(B.logo))&&(C.logo=B.logo)),C}function N(B){let C={...l[0],logo:null};try{let t=localStorage.getItem(f);t&&(C={...C,...R(JSON.parse(t))})}catch{}let w=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,P=!1,A="default";function T(){try{localStorage.setItem(f,JSON.stringify(C))}catch{}}function I(t){let r=/^#?([0-9a-f]{6})$/i.exec(t);if(!r)return[0,0,0];let y=parseInt(r[1],16);return[y>>16&255,y>>8&255,y&255]}function H([t,r,y]){let _=[t,r,y].map(k=>(k/=255,k<=.03928?k/12.92:Math.pow((k+.055)/1.055,2.4)));return .2126*_[0]+.7152*_[1]+.0722*_[2]}function S(t,r){let y=H(I(t)),_=H(I(r)),[k,D]=y>_?[y,_]:[_,y];return(k+.05)/(D+.05)}function g(t){return t>=7?{label:"AAA",cls:"is-good"}:t>=4.5?{label:"AA",cls:"is-ok"}:t>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function h(){let t=B.querySelector("[data-vt-presets]");t.innerHTML="",l.forEach(r=>{let y=document.createElement("button");y.type="button",y.className="admin-vt-preset"+(A===r.id?" is-active":""),y.innerHTML=`
          <div class="swatch" style="background:${r.bg}">
            <span style="background:${r.primary}"></span>
            <span style="background:${r.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(r.nameKey)}</div>
          <div class="mode">${ServerI18n.t(r.mode==="dark"?"lbDark":"lbLight")}</div>
        `,y.addEventListener("click",()=>{C={...C,...r},A=r.id,T(),a()}),t.appendChild(y)})}function u(){B.querySelectorAll("[data-vt-mode-btn]").forEach(t=>{t.classList.toggle("is-active",C.mode===t.dataset.vtModeBtn)})}function s(){let t=B.querySelector("[data-vt-colors]"),r=C.mode==="dark"?"#F8FAFC":"#0F172A",y=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:r,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:C.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:C.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];t.innerHTML=y.map(_=>{let k=S(C[_.key],_.vs),D=g(k),G=W(C[_.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${G}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${_.label}</span>
                <span class="grade ${D.cls}">${D.label} \xB7 ${k.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${G}" data-vt-color="${_.key}" />
                <input type="text" value="${G}" data-vt-hex="${_.key}" spellcheck="false" />
                <span class="vs">vs ${_.vsLbl}</span>
              </div>
            </div>
          </div>`}).join("")}function e(){let t=B.querySelector("[data-vt-logo-preview]"),r=B.querySelector(".hint-empty"),y=B.querySelector("[data-vt-logo-actions]");B.querySelector("[data-vt-logo-publish]").hidden=!C.logo,B.querySelector("[data-vt-logo-input]").disabled=P,y.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(C.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),y.querySelectorAll("button").forEach(_=>{_.disabled=P}),C.logo||w?(t.src=C.logo||w,t.hidden=!1,r.style.display="none",y.hidden=!1):(t.hidden=!0,r.style.display="",y.hidden=!0)}function d(){let t=B.querySelector("[data-vt-font]");t.value=C.font;let r=B.querySelector("[data-vt-font-specimen]");r.style.fontFamily=C.font}function m(){let t=C.mode==="dark"?"#F8FAFC":"#0F172A",r=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(t,C.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(C.primary,C.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:S(C.hero,C.bg)}];B.querySelector("[data-vt-contrast]").innerHTML=r.map(y=>{let _=g(y.ratio);return`<span class="vt-contrast-chip ${_.cls}">${y.lbl} \xB7 ${_.label} ${y.ratio.toFixed(1)}</span>`}).join("")}function b(){let t=B.querySelector("[data-vt-stage]"),r=C.mode==="dark"?"#F8FAFC":"#0F172A";t.style.setProperty("--vt-bg",C.bg),t.style.setProperty("--vt-primary",C.primary),t.style.setProperty("--vt-hero",C.hero),t.style.setProperty("--vt-fg",r),t.style.fontFamily=C.font;let y=B.querySelector("[data-vt-preview-logo]");if(C.logo||w){let _=document.createElement("img");_.src=C.logo||w,_.style.maxHeight="40px",y.replaceChildren(_)}else y.textContent="Danmu Fire"}let p="auto",o="auto";function i(){B.querySelectorAll("[data-vt-theme-btn]").forEach(t=>{t.classList.toggle("is-active",t.dataset.vtThemeBtn===p)}),B.querySelectorAll("[data-vt-lang-btn]").forEach(t=>{t.classList.toggle("is-active",t.dataset.vtLangBtn===o)})}async function c(){try{let t=await fetch("/get_settings",{credentials:"same-origin"});if(!t.ok)return;let r=await t.json(),y=r&&r.ViewerThemeMode&&r.ViewerThemeMode[1],_=r&&r.ViewerLangMode&&r.ViewerLangMode[1];typeof y=="string"&&(p=y),typeof _=="string"&&(o=_),i()}catch{}}async function n(t,r){if(window.csrfFetch)try{let y=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:t,value:r,index:1})});if(!y.ok)throw new Error(y.status);window.showToast&&window.showToast(`${t} = ${r}`,!0)}catch(y){console.warn("[admin-viewer-theme] force-mode update failed:",y),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:t}),!1)}}function a(){h(),u(),s(),e(),d(),m(),b(),i()}B.addEventListener("input",t=>{if(t.target.matches("[data-vt-color]")){let r=t.target.dataset.vtColor;F.test(t.target.value)&&(C[r]=t.target.value,A="custom",T(),a())}else if(t.target.matches("[data-vt-hex]")){let r=t.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(t.target.value)&&(C[r]=t.target.value,A="custom",T(),a())}else t.target.matches("[data-vt-font]")&&(C.font=t.target.value,T(),a())}),B.addEventListener("change",t=>{if(t.target.matches("[data-vt-logo-input]")){let r=t.target.files&&t.target.files[0];if(!r)return;if(r.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let y=new FileReader;y.onload=()=>{t.target.files?.[0]===r&&(C.logo=String(y.result||""),T(),a())},y.readAsDataURL(r)}}),B.addEventListener("click",async t=>{let r=t.target.closest("[data-vt-mode-btn]");if(r){C.mode=r.dataset.vtModeBtn,A="custom",T(),a();return}let y=t.target.closest("[data-vt-theme-btn]");if(y){p=y.dataset.vtThemeBtn,i(),n("ViewerThemeMode",p);return}let _=t.target.closest("[data-vt-lang-btn]");if(_){o=_.dataset.vtLangBtn,i(),n("ViewerLangMode",o);return}let k=t.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(k){if(P)return;let z=k.hasAttribute("data-vt-logo-publish");if(!z&&C.logo){C.logo=null,B.querySelector("[data-vt-logo-input]").value="",T(),a();return}P=!0,e();try{let E={method:z?"POST":"DELETE"};if(z){let[q,Y]=C.logo.split(","),V=q.slice(5,q.indexOf(";")),U=Uint8Array.from(atob(Y),te=>te.charCodeAt(0));E.body=new FormData,E.body.append("logo",new Blob([U],{type:V}),"logo")}let O=await window.csrfFetch("/admin/logo",E),$=await O.json();if(!O.ok)throw new Error($.error||ServerI18n.t("updateFailed"));w=z?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=z,C.logo=null,B.querySelector("[data-vt-logo-input]").value="",T(),window.showToast(ServerI18n.t(z?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(E){window.showToast(E.message||ServerI18n.t("updateFailed"),!1)}finally{P=!1,a()}return}let D=t.target.closest("[data-vt-device-btn]");if(D){B.querySelectorAll("[data-vt-device-btn]").forEach(z=>z.classList.toggle("is-active",z===D)),B.querySelector("[data-vt-frame]").dataset.device=D.dataset.vtDeviceBtn;return}let G=t.target.closest("[data-vt-action]");G&&G.dataset.vtAction==="reset"&&(C={...l[0],logo:null},A="default",T(),a())}),a(),c()}document.addEventListener("click",function(B){let C=B.target.closest("[data-vt-jump]");if(!C)return;let w=C.dataset.vtJump;if(w){B.preventDefault();try{location.hash="#/"+w}catch{}}});function M(){let B=document.getElementById("settings-grid");if(!B||document.getElementById(v))return;B.insertAdjacentHTML("beforeend",L());let C=document.getElementById(v);C&&N(C)}document.addEventListener("admin-panel-rendered",M),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&M()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),M()})})()});var Pt=we(()=>{(function(){"use strict";let v="sec-system-overview";function f(){return`
      <div id="${v}" class="admin-soh-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`}function l(M){let B=Math.floor(M/86400),C=Math.floor(M%86400/3600),w=Math.floor(M%3600/60);return B>0?`${B}d ${String(C).padStart(2,"0")}h ${String(w).padStart(2,"0")}m`:C>0?`${C}h ${String(w).padStart(2,"0")}m`:`${w}m ${String(M%60).padStart(2,"0")}s`}function L(M,B,C){let w=document.querySelector(`[data-m="${M}"]`);if(!w)return;let P=w.querySelector("[data-m-v]");P&&(P.textContent=B);let A=w.querySelector("[data-m-sub]");A&&(A.textContent=C||"")}function F(M){let B=document.querySelector("[data-soh-banner-dot]"),C=document.querySelector("[data-soh-banner-title]"),w=document.querySelector("[data-soh-chip]"),A=!(M.queue_size!=null&&M.queue_capacity!=null&&M.queue_size>=M.queue_capacity);w&&w.classList.toggle("is-warn",!A),B&&B.classList.toggle("is-warn",!A),C&&(C.textContent=A?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function x(){(async()=>{try{let C=await window.csrfFetch("/admin/metrics");if(!C.ok)return;let w=await C.json(),P=h=>Array.isArray(h)&&h.length?h[h.length-1]:null,A=w.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-w.server_started_at)):0;L("uptime",A>0?l(A):"\u2014","");let T=null;try{let h=await fetch("/admin/audience/stats",{credentials:"same-origin"});h.ok&&(T=(await h.json()).total_live)}catch{}let I=w.ws_clients??0;L("conn",String(I+(T||0)),T==null?ServerI18n.t("sohConnOverlaysOnly",{n:I}):ServerI18n.t("sohConnBreakdown",{overlays:I,viewers:T}));let H=P(w.mem_series||[]),S=w.mem_total_mb?(w.mem_total_mb/1024).toFixed(0):null;L("ram",H!=null?`${Number(H).toFixed(0)}%`:"\u2014",S?ServerI18n.t("sohMemorySub",{total:S}):"");let g=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";L("ver",`v${g}`,ServerI18n.t("sohVersionSub")),F(w)}catch{}})();let M=document.getElementById(v);if(!M)return;let B=()=>{let C=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";M.querySelectorAll("[data-soh-mode]").forEach(w=>{let P=w.dataset.sohMode===C;w.classList.toggle("is-active",P),w.setAttribute("aria-pressed",P?"true":"false")})};B(),document.addEventListener("admin:theme-mode",B),M.addEventListener("click",function(C){let w=C.target.closest("[data-soh-mode]");if(w){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(w.dataset.sohMode),B();return}let P=C.target.closest("[data-soh-action]");if(!(!P||P.disabled)){if(P.dataset.sohAction==="copy-url"){let A=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(A);return}if(P.dataset.sohAction==="show-qr"){let A=M.querySelector("[data-soh-qr]");if(!A)return;if(!A.hidden){A.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(T=>T.ok?T.json():Promise.reject(T)).then(T=>{W(M,T),A.innerHTML=T.svg,A.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),R(M)}function W(M,B){let C=M.querySelector("#sysoPublicUrl"),w=M.querySelector("[data-soh-urlwarn]");C&&B&&B.url&&(C.textContent=B.url),w&&(w.hidden=!(B&&B.source==="unavailable"),w.textContent=B&&B.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:B.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function R(M){fetch("/admin/qr/public",{credentials:"same-origin"}).then(B=>B.ok?B.json():null).then(B=>{B&&W(M,B)}).catch(()=>{})}function N(){let M=document.getElementById("settings-grid");!M||document.getElementById(v)||(M.insertAdjacentHTML("beforeend",f()),document.getElementById(v)&&x())}document.addEventListener("admin-panel-rendered",N),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&N()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),N()})})()});var Rt=we(()=>{(function(){"use strict";let v="sec-polls",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function(W){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[W]})};function l(){return`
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
                <span class="kicker">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>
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
  `}function L(){let x=document.getElementById("sec-polls");if(!x)return;let W=x.querySelector("[data-poll-queue]"),R=x.querySelector("[data-poll-editor]"),N=x.querySelector("[data-poll-view-builder]"),M=x.querySelector("[data-poll-view-live]"),B=x.querySelector("[data-poll-view-results]"),C="danmu.adminPollQueue.v2";function w(){return"q_"+Math.random().toString(36).slice(2,8)}function P(){return"o_"+Math.random().toString(36).slice(2,6)}function A(K){return{id:P(),label:""}}function T(){return{id:w(),text:"",timer:90,image_url:"",server_q_id:"",options:[A("A"),A("B")]}}let I=null,H="builder",S=null,g=0,h={showResults:!0,showTotals:!0,anonymous:!1,autoAdvance:!1},u=null,s=[];try{let K=localStorage.getItem(C);if(K){let Q=JSON.parse(K);Array.isArray(Q)?s=Q:Q&&Array.isArray(Q.queue)&&(s=Q.queue)}}catch{}(!Array.isArray(s)||s.length===0)&&(s=[T()]),s.forEach(K=>{typeof K.image_url!="string"&&(K.image_url=""),typeof K.server_q_id!="string"&&(K.server_q_id="")});let e=s[0].id,d="manual",m=null,b=null,p={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function o(){try{localStorage.setItem(C,JSON.stringify({queue:s,activeId:e,mode:d}))}catch{}}function i(K){return s.find(Q=>Q.id===K)}function c(K,Q){let ae=i(K);ae&&Object.assign(ae,Q)}function n(K,Q,ae){let de=K.slice(),[se]=de.splice(Q,1);return de.splice(ae,0,se),de}function a(){W.innerHTML="",s.forEach((K,Q)=>{let ae=document.createElement("div");ae.className="admin-poll-qrow",K.id===e&&ae.classList.add("is-active");let de=p.active&&p.currentIndex===Q;de&&ae.classList.add("is-running"),ae.dataset.qid=K.id,ae.draggable=!0;let se=!!K.image_url;ae.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${Q+1}</span>
            <div class="info">
              <div class="text">${f(K.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:K.options.length})} \xB7 ${K.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):K.timer+"s"} \xB7 ${se?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${de?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":K.id===e?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,W.appendChild(ae)})}function t(){let K=i(e)||s[0];if(!K){R.innerHTML="";return}let Q=s.indexOf(K);R.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${Q+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:Q+1})}</span>
            </div>
            <span class="progress">Q${Q+1} / ${s.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${f(K.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${K.image_url?`
              <img class="admin-poll-q-image-thumb" src="${f(K.image_url)}" alt="" />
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
            ${K.options.map((ae,de)=>`
              <div class="admin-poll-opt" data-oid="${ae.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+de)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${ae.id}" value="${f(ae.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+de)})}" maxlength="100" />
                ${K.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${ae.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
              </div>
            `).join("")}
            ${K.options.length<6?`<button type="button" class="admin-poll-opt-add" data-ed-opt-add>${ServerI18n.t("pollBuilderAddOptionBtn",{n:K.options.length})}</button>`:""}
          </div>

          <div class="admin-poll-edit-foot">
            <label class="foot-field">
              <span>${ServerI18n.t("pollBuilderTimeLimitLabel")}</span>
              <select data-ed-timer>
                <option value="30"${K.timer===30?" selected":""}>30s</option>
                <option value="90"${K.timer===90?" selected":""}>90s</option>
                <option value="180"${K.timer===180?" selected":""}>${ServerI18n.t("pollBuilderTimer3Min")}</option>
                <option value="300"${K.timer===300?" selected":""}>${ServerI18n.t("pollBuilderTimer5Min")}</option>
                <option value="0"${K.timer===0?" selected":""}>${ServerI18n.t("pollBuilderNoTimeLimit")}</option>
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
        `}function r(){I&&I.active?H="live":S?H="results":H="builder",x.dataset.pollView=H,N.hidden=H!=="builder",M.hidden=H!=="live",B.hidden=H!=="results",a(),t(),q(),H==="live"?G():H==="results"&&E(),H==="live"?y():_()}function y(){u||(u=setInterval(()=>{H!=="live"||!I||!I.active||z()},1e3))}function _(){u&&(clearInterval(u),u=null)}function k(K,Q){if(!K||!K.time_limit_seconds)return null;if(!Q)return K.time_limit_seconds;let ae=Date.now()/1e3-Q;return Math.max(0,Math.round(K.time_limit_seconds-ae))}function D(K){if(K==null)return"\u221E";let Q=String(Math.floor(K/60)).padStart(2,"0"),ae=String(K%60).padStart(2,"0");return`${Q}:${ae}`}function G(){if(!I||!I.questions||I.questions.length===0){M.innerHTML="";return}let K=I.current_index>=0?I.current_index:0,Q=I.questions.length,ae=I.questions[K],de=k(ae,I.started_at),se=ae.time_limit_seconds||0,le=se>0&&de!=null?Math.max(0,Math.min(1,de/se)):1,ce=se>0&&de!=null&&de<=Math.max(5,se*.15),ve=ae.options.reduce((J,X)=>J+(X.count||0),0),_e=[...ae.options].sort((J,X)=>(X.count||0)-(J.count||0)),Ae=_e[0]?_e[0].count:0,Fe=I.questions[K+1],Le=110,xe=Le/2-6,ne=2*Math.PI*xe,oe=ne*le;M.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${f((I.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${K+1}</strong>`,total:Q})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${Le} ${Le}" width="56" height="56">
                      <circle cx="${Le/2}" cy="${Le/2}" r="${xe}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Le/2}" cy="${Le/2}" r="${xe}" fill="none"
                        stroke="${ce?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${oe} ${ne}" stroke-linecap="round"
                        transform="rotate(-90 ${Le/2} ${Le/2})"
                        style="filter: drop-shadow(0 0 4px ${ce?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="kicker">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${ce?"is-low":""}" data-live-mmss>${de==null?ServerI18n.t("pollBuilderNoTimeLimit"):D(de)}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="kicker">${ServerI18n.t("pollQuestionNo",{n:K+1})}</div>
                <div class="text">${f(ae.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${_e.map(J=>{let X=ve>0?J.count/ve*100:0,ie=(J.count||0)>0&&J.count===Ae;return`
                    <div class="admin-polls-live-bar ${ie?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${f(J.key)}</span>
                        <span class="lbl">${f(J.text||"")}</span>
                        ${ie?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${X.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:J.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${X.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${ve}</strong>`})}</span>
                ${Fe?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${f(Fe.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${K>=Q-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="kicker">${ServerI18n.t("uiProgress")} \xB7 ${K+1}/${Q}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${I.questions.map((J,X)=>{let ie=X<K?"done":X===K?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${ie}">
                        <span class="idx">${ie==="done"?"\u2713":X+1}</span>
                        <span class="t">${f(J.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${ie==="active"?'<span class="dot"></span>':""}
                      </div>
                    `}).join("")}
                </div>
              </div>
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderPushTitle")}</span>
                </div>
                <div class="admin-polls-live-toggles">
                  ${[{k:"showResults",label:ServerI18n.t("pollBuilderToggleShowResults")},{k:"showTotals",label:ServerI18n.t("pollBuilderToggleShowTotals")},{k:"autoAdvance",label:ServerI18n.t("pollBuilderAutoAdvanceDesc")},{k:"anonymous",label:ServerI18n.t("pollBuilderToggleAnonymous")}].map(J=>`
                    <label class="admin-polls-live-toggle ${h[J.k]?"is-on":""}" data-live-toggle="${J.k}">
                      <span class="lbl">${J.label}</span>
                      <span class="sw"><span class="knob"></span></span>
                    </label>
                  `).join("")}
                </div>
              </div>
            </aside>
          </div>
        `}function z(){if(!I||!I.active)return;let K=I.current_index>=0?I.current_index:0,Q=I.questions[K];if(!Q)return;let ae=k(Q,I.started_at),de=Q.time_limit_seconds||0,se=M.querySelector("[data-live-mmss]"),le=M.querySelector("[data-live-ring]");if(se&&(se.textContent=ae==null?ServerI18n.t("pollBuilderNoTimeLimit"):D(ae),se.classList.toggle("is-low",de>0&&ae!=null&&ae<=Math.max(5,de*.15))),le&&de>0&&ae!=null){let ce=+le.getAttribute("r"),ve=2*Math.PI*ce,_e=Math.max(0,Math.min(1,ae/de));le.setAttribute("stroke-dasharray",`${ve*_e} ${ve}`);let Ae=ae<=Math.max(5,de*.15);le.setAttribute("stroke",Ae?"var(--hud-crimson)":"var(--color-primary)"),le.style.filter=`drop-shadow(0 0 4px ${Ae?"var(--hud-crimson)":"var(--color-primary)"})`}h.autoAdvance&&de>0&&ae===0&&(K>=I.questions.length-1?U():V())}function E(){let K=S;if(!K||!K.questions||K.questions.length===0){B.innerHTML="";return}let Q=K.questions.length,ae=Math.max(0,Math.min(g,Q-1)),de=K.questions[ae],se=de.options.reduce((ne,oe)=>ne+(oe.count||0),0),le=[...de.options].sort((ne,oe)=>(oe.count||0)-(ne.count||0)),ce=le[0]||{key:"-",text:"\u2014",count:0},ve=le[1],_e=se>0?ce.count/se*100:0,Ae=ve?Math.max(0,ce.count-ve.count):ce.count,Fe=K.started_at||0,Le=K.ended_at||Date.now()/1e3,xe=Math.max(0,Math.round(Le-Fe));B.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${Q>1?`
                <div class="admin-polls-results-tabs" role="tablist">
                  ${K.questions.map((ne,oe)=>`
                    <button type="button" role="tab" class="${oe===ae?"is-active":""}" data-results-tab="${oe}">
                      Q${oe+1}<span class="t">${f((ne.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${ae+1}/${Q} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:D(xe),n:se})}</span>
                </div>
                <div class="text">${f(de.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                <div class="badge">${f(ce.key)}</div>
                <div class="info">
                  <div class="lbl">${f(ce.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:ce.count})} \xB7 ${_e.toFixed(1)}% ${ve?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:Ae}):""}</div>
                </div>
                <div class="pct">${_e.toFixed(0)}<span>%</span></div>
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="kicker">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:se})}</span>
                </div>
                ${le.map((ne,oe)=>{let J=se>0?ne.count/se*100:0;return`
                    <div class="admin-polls-results-bar ${oe===0&&ne.count>0?"is-winner":""}">
                      <div class="row">
                        <span class="rank">#${oe+1}</span>
                        <span class="tag">${f(ne.key)}</span>
                        <span class="lbl">${f(ne.text||"")}</span>
                        <span class="pct">${J.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:ne.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${J.toFixed(1)}%"></div></div>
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
                  <span class="big">${se}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meter">
                  <div class="fill" style="width:${Math.min(100,se?100:0)}%"></div>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:de.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${de.time_limit_seconds?D(de.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${K.started_at?new Date(K.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${K.ended_at?new Date(K.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${D(xe)}</span></div>
                </div>
                <div class="admin-polls-results-spark">
                  ${(function(){let ne=Math.max(1,...le.map(oe=>oe.count));return le.map(oe=>`<div class="bar" style="height:${Math.max(6,oe.count/ne*100)}%"></div>`).join("")})()}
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
        `}function O(K){let Q=[["question_index","question","option_key","option_text","count","percentage"]];return K.questions.forEach((ae,de)=>{let se=ae.options.reduce((le,ce)=>le+(ce.count||0),0);ae.options.forEach(le=>{let ce=se>0?(le.count/se*100).toFixed(1):"0";Q.push([de+1,ae.text,le.key,le.text,le.count,ce])})}),Q.map(ae=>ae.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function $(K,Q,ae){let de=new Blob([ae],{type:Q}),se=document.createElement("a");se.href=URL.createObjectURL(de),se.download=K,document.body.appendChild(se),se.click(),setTimeout(()=>{URL.revokeObjectURL(se.href),se.remove()},0)}x.addEventListener("click",K=>{let Q=K.target.closest("[data-live-action]");if(Q){let le=Q.dataset.liveAction;le==="advance"?V():le==="end"?U():le==="pause"&&(h.autoAdvance=!1,G());return}let ae=K.target.closest("[data-live-toggle]");if(ae){let le=ae.dataset.liveToggle;le in h&&(h[le]=!h[le],ae.classList.toggle("is-on",h[le]));return}let de=K.target.closest("[data-results-tab]");if(de){g=+de.dataset.resultsTab||0,E();return}let se=K.target.closest("[data-results-action]");if(se){let le=se.dataset.resultsAction,ce=S;if(!ce)return;if(le==="copy"){let ve=ce.questions.map((_e,Ae)=>{let Fe=_e.options.reduce((xe,ne)=>xe+(ne.count||0),0),Le=_e.options.map(xe=>{let ne=Fe>0?(xe.count/Fe*100).toFixed(1):"0.0";return`  ${xe.key}. ${xe.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:xe.count})} (${ne}%)`});return`Q${Ae+1}: ${_e.text}
${Le.join(`
`)}`}).join(`

`);(navigator.clipboard?.writeText(ve)||Promise.resolve()).then(()=>showToast&&showToast(ServerI18n.t("pollBuilderToastResultsCopied"),!0)).catch(()=>showToast&&showToast(ServerI18n.t("pollBuilderToastCopyFailed"),!1))}else le==="csv"?$(`poll_${(ce.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",O(ce)):le==="json"?$(`poll_${(ce.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(ce,null,2)):le==="reset"&&(S=null,g=0,r());return}}),W.addEventListener("dragstart",K=>{let Q=K.target.closest(".admin-poll-qrow");Q&&(m=Q.dataset.qid,Q.classList.add("is-dragging"))}),W.addEventListener("dragend",K=>{let Q=K.target.closest(".admin-poll-qrow");Q&&Q.classList.remove("is-dragging"),m=null,W.querySelectorAll(".is-drag-over").forEach(ae=>ae.classList.remove("is-drag-over"))}),W.addEventListener("dragover",K=>{K.preventDefault();let Q=K.target.closest(".admin-poll-qrow");!Q||!m||Q.dataset.qid===m||(W.querySelectorAll(".is-drag-over").forEach(ae=>ae.classList.remove("is-drag-over")),Q.classList.add("is-drag-over"))}),W.addEventListener("drop",K=>{K.preventDefault();let Q=K.target.closest(".admin-poll-qrow");if(!Q||!m)return;let ae=s.findIndex(se=>se.id===m),de=s.findIndex(se=>se.id===Q.dataset.qid);ae<0||de<0||ae===de||(s=n(s,ae,de),o(),r())}),W.addEventListener("click",K=>{let Q=K.target.closest(".admin-poll-qrow");Q&&(e=Q.dataset.qid,o(),r())}),R.addEventListener("input",K=>{let Q=i(e);if(Q){if(K.target.matches("[data-ed-text]")){Q.text=K.target.value,o(),a();return}if(K.target.matches("[data-ed-opt-text]")){let ae=K.target.dataset.edOptText,de=Q.options.find(se=>se.id===ae);de&&(de.label=K.target.value,o(),a())}}}),R.addEventListener("change",K=>{let Q=i(e);Q&&K.target.matches("[data-ed-timer]")&&(Q.timer=+K.target.value,o(),a())}),R.addEventListener("click",async K=>{let Q=i(e);if(!Q)return;let ae=K.target.closest("[data-ed-opt-remove]");if(ae){let se=ae.dataset.edOptRemove;Q.options.length>2&&(Q.options=Q.options.filter(le=>le.id!==se),o(),t(),a());return}if(K.target.closest("[data-ed-opt-add]")){Q.options.length<6&&(Q.options.push(A()),o(),t(),a());return}let de=K.target.closest("[data-ed-action]");if(de)if(de.dataset.edAction==="remove-q"){if(s.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let le=s.findIndex(ce=>ce.id===e);s=s.filter(ce=>ce.id!==e),e=s[Math.min(le,s.length-1)].id,o(),r()}}else if(de.dataset.edAction==="upload-q-image"){let se=R.querySelector("[data-ed-q-image-input]");se&&se.click()}else de.dataset.edAction==="remove-q-image"&&(Q.image_url="",o(),t(),a())}),R.addEventListener("change",async K=>{if(!K.target.matches("[data-ed-q-image-input]"))return;let Q=K.target.files&&K.target.files[0];if(!Q)return;let ae=i(e);if(!ae)return;if(!p.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),K.target.value="";return}if(!ae.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),K.target.value="";return}if(Q.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),K.target.value="";return}let de=new FormData;de.append("file",Q);try{let se=await csrfFetch(`/admin/poll/${encodeURIComponent(p.pollId)}/upload-image/${encodeURIComponent(ae.server_q_id)}`,{method:"POST",body:de}),le=await se.json().catch(()=>({}));if(!se.ok)throw new Error(le.error||"upload failed");ae.image_url=le.image_url,o(),t(),a(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(se){showToast&&showToast(String(se.message||se),!1)}finally{K.target.value=""}}),R.addEventListener("dragstart",K=>{let Q=K.target.closest(".admin-poll-opt");Q&&(b=Q.dataset.oid,Q.classList.add("is-dragging"))}),R.addEventListener("dragend",K=>{R.querySelectorAll(".is-dragging, .is-drag-over").forEach(Q=>Q.classList.remove("is-dragging","is-drag-over")),b=null}),R.addEventListener("dragover",K=>{let Q=K.target.closest(".admin-poll-opt");!Q||!b||Q.dataset.oid===b||(K.preventDefault(),R.querySelectorAll(".is-drag-over").forEach(ae=>ae.classList.remove("is-drag-over")),Q.classList.add("is-drag-over"))}),R.addEventListener("drop",K=>{K.preventDefault();let Q=K.target.closest(".admin-poll-opt"),ae=i(e);if(!Q||!b||!ae)return;let de=ae.options.findIndex(le=>le.id===b),se=ae.options.findIndex(le=>le.id===Q.dataset.oid);de<0||se<0||de===se||(ae.options=n(ae.options,de,se),o(),t())}),x.addEventListener("click",K=>{if(K.target.closest("[data-poll-action='add']")){let le=T();s.push(le),e=le.id,o(),r();return}let ae=K.target.closest("[data-poll-template]");if(ae){let le=T(),ce=ae.dataset.pollTemplate,ve=["A","B","C","D","E"],_e=Ae=>Ae.map((Fe,Le)=>{let xe=A(ve[Le]);return xe.label=Fe,xe});ce==="yesno"?(le.text="",le.options=_e([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):ce==="stars"?(le.timer=60,le.options=_e(["1","2","3","4","5"])):ce==="four"&&(le.options=_e(["","","",""])),s.push(le),e=le.id,o(),r();return}let de=K.target.closest("[data-poll-mode]");de&&(d=de.dataset.pollMode,x.querySelectorAll("[data-poll-mode]").forEach(le=>le.classList.toggle("is-active",le===de)),o());let se=K.target.closest("[data-poll-session-action]");if(se){let le=se.dataset.pollSessionAction;le==="start"?Y():le==="advance"?V():le==="end"&&U()}});function q(){let K=x.querySelector("[data-poll-session]");if(!K)return;let Q=K.querySelector("[data-poll-session-status]"),ae=K.querySelector("[data-poll-session-action='start']"),de=K.querySelector("[data-poll-session-action='advance']"),se=K.querySelector("[data-poll-session-action='end']");if(!p.pollId||!p.active){Q.innerHTML=`<span class="kicker">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,ae.hidden=!1,de.hidden=!0,se.hidden=!0;return}let le=s.length,ce=p.currentIndex+1,ve=p.currentIndex>=le-1;Q.innerHTML=`<span class="kicker">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${ce} / ${le}</span>`,ae.hidden=!0,de.hidden=ve,se.hidden=!1}async function Y(){try{let K=s.map((ce,ve)=>{let _e=(ce.text||"").trim(),Ae=ce.options.map(Fe=>(Fe.label||"").trim()).filter(Boolean);if(!_e)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:ve+1}));if(Ae.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:ve+1}));return{text:_e,options:Ae,time_limit_seconds:ce.timer&&ce.timer>0?ce.timer:null}});if(!K.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let Q=(()=>{let ce=s.map(ve=>Number(ve.timer)||0).filter(ve=>ve>0);return ce.length?Math.round(ce.reduce((ve,_e)=>ve+_e,0)/ce.length):null})(),ae=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:K,mode:d||"manual",default_duration_s:Q})}),de=await ae.json().catch(()=>({}));if(!ae.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrCreateFailed"));p.pollId=de.poll_id,(de.questions||[]).forEach((ce,ve)=>{s[ve]&&(s[ve].server_q_id=ce.id)}),o();let se=await csrfFetch("/admin/poll/start",{method:"POST"}),le=await se.json().catch(()=>({}));if(!se.ok)throw new Error(le.error||ServerI18n.t("pollBuilderErrStartFailed"));p.active=!0,p.currentIndex=le.current_index??0,I=le,S=null,r(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0),te()}catch(K){showToast&&showToast(String(K.message||K),!1)}}async function V(){try{let K=await csrfFetch("/admin/poll/advance",{method:"POST"}),Q=await K.json().catch(()=>({}));if(!K.ok)throw new Error(Q.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));p.currentIndex=Q.current_index,p.active=!!Q.active,I=Q,r(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:p.currentIndex+1}),!0)}catch(K){showToast&&showToast(String(K.message||K),!1)}}async function U(){try{let K=I,Q=await csrfFetch("/admin/poll/end",{method:"POST"});if(!Q.ok){let ae=await Q.json().catch(()=>({}));throw new Error(ae.error||ServerI18n.t("pollBuilderErrEndFailed"))}K&&K.questions&&(S={...K,ended_at:Date.now()/1e3},g=K.current_index>=0?K.current_index:0),p.active=!1,p.pollId="",p.currentIndex=-1,I=null,p.statusTimer&&(clearInterval(p.statusTimer),p.statusTimer=null),r(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(K){showToast&&showToast(String(K.message||K),!1)}}function te(){p.statusTimer&&clearInterval(p.statusTimer),p.statusTimer=setInterval(async()=>{if(p.pollId)try{let K=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!K.ok)return;let Q=await K.json();if(Q.poll_id!==p.pollId)return;p.active=!!Q.active,p.currentIndex=Q.current_index??-1;let ae=!!(I&&I.active);I=Q,Q.active||(clearInterval(p.statusTimer),p.statusTimer=null,ae&&Q.questions&&!S&&(S={...Q,ended_at:Date.now()/1e3},g=Q.current_index>=0?Q.current_index:0),I=null),H==="live"?G():r()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{p.statusTimer&&(clearInterval(p.statusTimer),p.statusTimer=null),_()}),r()}function F(){let x=document.getElementById("settings-grid");!x||document.getElementById(v)||(x.insertAdjacentHTML("beforeend",l()),document.getElementById(v)&&L())}document.addEventListener("admin-panel-rendered",F),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&F()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()})})()});var Ot=we(()=>{(function(){"use strict";let L="sec-live-feed",F={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},x=[],W=[],R=!1,N="",M="all",B=0,C=0,w=null,P=null,A=null;function T(J){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(J):String(J??"").replace(/[&<>"']/g,function(X){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[X]})}function I(J,X){return J?J.length>X?J.slice(0,X)+"\u2026":J:""}function H(J){let X=new Date(J),ie=ue=>String(ue).padStart(2,"0");return`${ie(X.getHours())}:${ie(X.getMinutes())}:${ie(X.getSeconds())}`}function S(J){if(!N)return!0;let X=N.toLowerCase(),ie=J.data;return ie.text&&ie.text.toLowerCase().includes(X)||ie.nickname&&ie.nickname.toLowerCase().includes(X)||ie.fingerprint&&ie.fingerprint.toLowerCase().includes(X)||ie.layout&&ie.layout.toLowerCase().includes(X)}function g(J){return M==="muted"?!!J.muted:!0}function h(){M="all",document.querySelectorAll(".admin-live-feed-tab").forEach(J=>J.classList.toggle("is-active",J.dataset.tab==="all"))}function u(){N="",A&&(A.value=""),h()}function s(J,X){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ue;return J==="paused"?ue=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:X||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):J==="no-result"?ue=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:X||ServerI18n.t("lfNoMatchDesc")}):ue=window.AdminEmpty.render("messages"),ue.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ue.setAttribute("data-empty-kind","live-feed"),ue}let ie=document.createElement("div");return ie.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",ie.setAttribute("data-empty-kind","live-feed"),ie.innerHTML=`<div class="admin-proto-placeholder-title">${T(J)}</div><div class="admin-proto-placeholder-body">${T(X||"")}</div>`,ie}function e(J){let X=J.data,ie=document.createElement("div");ie.className="admin-live-feed-row"+(J.muted?" is-muted":""),ie.dataset.id=J.id,ie.tabIndex=-1;let ue=document.createElement("span");if(ue.className="admin-live-feed-time",ue.textContent=H(J.ts),ie.appendChild(ue),(X.layout||"scroll").toLowerCase()!=="scroll"){let Te=document.createElement("span");Te.className="admin-ui-chip admin-live-feed-tag",Te.textContent=X.layout,ie.appendChild(Te)}let ge=F[X.integration];if(ge){let Te=document.createElement("span");Te.className="admin-ui-chip admin-live-feed-tag",Te.textContent=ge,ie.appendChild(Te)}let $e=document.createElement("span");$e.className="admin-live-feed-text",$e.textContent=I(X.text||"",80),$e.title=X.text||"",ie.appendChild($e);let Se=document.createElement("span");Se.className="admin-live-feed-identity",window.AdminIdentity&&Se.appendChild(AdminIdentity.render({nickname:X.nickname||"",fp:"",onNicknameClick:function(Te){!Te||!A||(A.value=Te,A.dispatchEvent(new Event("input",{bubbles:!0})),A.focus())}})),ie.appendChild(Se);let Ie=document.createElement("span");if(Ie.className="admin-live-feed-actions is-hover-reveal",X.message_id){let Te=document.createElement("button");Te.type="button",Te.className="admin-ui-chip admin-live-feed-action",Te.textContent=ServerI18n.t("lfRecallBtn"),Te.title=ServerI18n.t("lfRecallTitle"),Te.addEventListener("click",Oe=>{Oe.stopPropagation(),m(J)}),Ie.appendChild(Te)}let Be=document.createElement("button");if(Be.type="button",Be.className="admin-ui-chip is-danger admin-live-feed-action",Be.textContent=ServerI18n.t("blockKeywordBtn"),Be.title=ServerI18n.t("blockKeywordTitle"),Be.addEventListener("click",Te=>{Te.stopPropagation(),b("keyword",X.text,J.id)}),Ie.appendChild(Be),X.fingerprint){let Te=document.createElement("button");Te.type="button",Te.className="admin-ui-chip is-warn admin-live-feed-action",Te.textContent=ServerI18n.t("blockFpBtn"),Te.title=ServerI18n.t("blockFpTitle").replace("{fp}",X.fingerprint),Te.addEventListener("click",Oe=>{Oe.stopPropagation(),b("fingerprint",X.fingerprint,J.id)}),Ie.appendChild(Te)}return ie.appendChild(Ie),ie.classList.add("is-clickable"),ie.addEventListener("click",Te=>{Te.target.closest(".admin-live-feed-actions")||d(J)}),ie.addEventListener("keydown",Te=>{Te.key!=="Enter"||Te.target.closest("button")||(Te.preventDefault(),d(J))}),ie}function d(J){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(J)}async function m(J){let X=J&&J.data&&J.data.message_id;if(!X)return;let ie=await window.AdminModeration.recall(X);if(!ie.ok){console.error("[LiveFeed] Recall failed:",ie.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}J.recalled=!0;let ue=p(J.id);ue&&ue.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function b(J,X,ie){if(!(!X||!await(J==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,X))){if(ie){let ge=x.find($e=>$e.id===ie);ge&&(ge.muted=!0)}else x.forEach(ge=>{J==="keyword"&&ge.data.text===X&&(ge.muted=!0),J==="fingerprint"&&ge.data.fingerprint===X&&(ge.muted=!0)});c()}}function p(J){if(!w||!J)return null;let X=w.children;for(let ie=0;ie<X.length;ie++)if(X[ie].dataset&&X[ie].dataset.id===J)return X[ie];return null}function o(){let J=document.activeElement,X=J&&J.closest?J.closest(".admin-live-feed-row"):null;return X?X.dataset.id:null}function i(J){if(!J)return;let X=p(J);X&&document.activeElement!==X&&X.focus({preventScroll:!0})}function c(){if(!w)return;let J=o(),X=document.createDocumentFragment(),ie=x.filter(ue=>S(ue)&&g(ue));for(let ue=ie.length-1;ue>=0;ue--)X.appendChild(e(ie[ue]));if(w.textContent="",X.childNodes.length===0){let ue=R?s("paused"):x.length===0?s("empty"):s("no-result");w.appendChild(ue)}else w.appendChild(X);t(),i(J)}function n(J){if(!w||!S(J)||!g(J))return null;let X=w.querySelector("[data-empty-kind='live-feed']");X&&X.remove();let ie=w.scrollTop<=8,ue=e(J);if(ie)w.insertBefore(ue,w.firstChild);else{let ke=w.scrollHeight;w.insertBefore(ue,w.firstChild),w.scrollTop+=w.scrollHeight-ke,C+=1}return ue}function a(){let J=x.length-200;if(J<=0)return;x.splice(0,J).forEach(ie=>{let ue=p(ie.id);ue&&ue.remove()})}function t(){k(),D(),y()}function r(J,X){let ie={ts:typeof X=="number"&&X>0?X*1e3:Date.now(),data:J,id:J&&J.message_id?"m"+J.message_id:"e"+ ++B};if(J&&J.status==="blocked"&&(ie.muted=!0),R){W.push(ie),D(),y();return}x.push(ie),n(ie),a(),t()}function y(){let J=document.querySelector("[data-lf-jump]"),X=document.querySelector("[data-lf-jump-n]");if(!J||!X)return;let ie=W.length,ue=ie>0?ie:C;ue>0?(J.hidden=!1,X.textContent=String(ue)):J.hidden=!0}function _(){R&&G(),C=0,w&&(w.scrollTop=0),y()}function k(){let J=document.querySelector("[data-lf-state]");J&&(J.className=R?"ui-status is-warning":"ui-status is-success",J.textContent=R?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function D(){let J=document.getElementById(L)||document,X=(ie,ue)=>{let ke=J.querySelector(ie);ke&&(ke.textContent=String(ue))};X("[data-cnt-all]",x.length),X("[data-cnt-mut]",x.filter(ie=>ie.muted).length)}function G(){if(R=!R,w&&w.setAttribute("aria-live",R?"off":"polite"),P&&(P.textContent=R?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),P.classList.toggle("is-primary",R),P.classList.toggle("is-ghost",!R)),R)D(),y();else{for(let J of W)x.push(J);W=[],x.length>200&&x.splice(0,x.length-200),C=0,c()}}function z(){let J=document.getElementById("settings-grid");if(!J)return!1;let X=`
      <div id="${L}" class="admin-live-feed-page admin-lf-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
              placeholder="${T(ServerI18n.t("liveFeedSearchPlaceholder"))}"
              class="admin-lf-v4__search" />
            <button id="liveFeedPauseBtn" type="button" class="admin-lf-v4__pausebtn">${T(ServerI18n.t("pauseBtn"))}</button>
            <button id="liveFeedClearBtn" type="button" class="admin-lf-v4__pausebtn">${T(ServerI18n.t("clearBtn"))}</button>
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
      </div>`;return J.insertAdjacentHTML("beforeend",X),!0}let E=!1,O=null,$=0,q=1500,Y=15e3,V=!0,U=0;function te(){return document.hidden?!1:V?!0:Date.now()-U>=Y}function K(){te()&&ae()}let Q=!1;async function ae(){if(!Q){Q=!0,U=Date.now();try{let J=await fetch("/admin/live-feed/recent?since="+encodeURIComponent($),{credentials:"same-origin"});if(!J.ok)return;let X=await J.json();if(Array.isArray(X.entries)){for(let ie of X.entries)if(!(!ie||!ie.data)){if(typeof ie.seq=="number"){if(ie.seq<=$)continue;$=ie.seq}r(ie.data,ie.ts)}}typeof X.next_since=="number"&&X.next_since>$&&($=X.next_since)}catch{}finally{Q=!1}}}let de=5e3,se=null,le=!1;async function ce(){if(!(le||document.hidden||!V)){le=!0;try{let J=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!J.ok)return;let X=await J.json(),ie=Array.isArray(X.pending)?X.pending.length:0,ue=document.getElementById(L);if(!ue)return;let ke=ue.querySelector("[data-cnt-q]");ke&&(ke.textContent=String(ie));let ge=ue.querySelector("[data-lf-pending-link]");ge&&ge.classList.toggle("has-pending",ie>0)}catch{}finally{le=!1}}}function ve(){E||(E=!0,ae(),O=setInterval(K,q),ce(),se=setInterval(ce,de),document.addEventListener("admin-route-applied",J=>{let X=J&&J.detail&&J.detail.route,ie=X==="live"||X==="dashboard",ue=ie&&!V;V=ie,ue&&(ae(),ce())}),document.addEventListener("visibilitychange",()=>{document.hidden||(K(),ce())}),window.addEventListener("beforeunload",()=>{se&&(clearInterval(se),se=null),O&&(clearInterval(O),O=null)}))}function _e(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(L)&&z()&&(Ae(),c())}function Ae(){w=document.getElementById("liveFeedList"),P=document.getElementById("liveFeedPauseBtn"),A=document.getElementById("liveFeedSearch");let J=document.getElementById("liveFeedClearBtn"),X=document.querySelectorAll(".admin-live-feed-tab");P&&P.addEventListener("click",G),J&&J.addEventListener("click",()=>{x=[],W=[],C=0,c()});let ie=document.querySelector("[data-lf-jump-btn]");if(ie&&ie.addEventListener("click",_),w&&w.addEventListener("scroll",()=>{w.scrollTop<=8&&C>0&&(C=0,y())},{passive:!0}),X.forEach(ue=>{ue.addEventListener("click",()=>{X.forEach(ke=>ke.classList.remove("is-active")),ue.classList.add("is-active"),M=ue.dataset.tab||"all",c()})}),A){let ue=null;A.addEventListener("input",()=>{clearTimeout(ue),ue=setTimeout(()=>{N=A.value.trim(),c()},200)})}ve()}function Fe(J){if(!("ontouchstart"in window))return;let X=0,ie=0,ue=0,ke=null,ge=null,$e=!1;function Se(Ie){if(Ie.querySelector(".admin-live-feed-row__swipe-actions"))return;let Be=Ie.dataset.id,Te=x.find(He=>He.id===Be),Oe=!!(Te&&Te.data&&Te.data.message_id),Pe=document.createElement("div");Pe.className="admin-live-feed-row__swipe-actions",Pe.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Oe?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Pe.addEventListener("click",function(He){let Ne=He.target.closest("[data-swipe-act]");if(!Ne||Ne.disabled)return;let je=Ie.dataset.id,Ge=x.find(Ue=>Ue.id===je);if(!Ge||!Ge.data)return;let Me=Ne.dataset.swipeAct;Me==="ban"?Ge.data.fingerprint&&b("fingerprint",Ge.data.fingerprint,je):Me==="recall"&&m(Ge),Ie.classList.remove("is-swiped")}),Ie.appendChild(Pe)}J.addEventListener("touchstart",function(Ie){let Be=Ie.target.closest(".admin-live-feed-row");Be&&(Ie.target.closest(".admin-live-feed-row__swipe-actions")||(ke=Be,$e=!1,X=Ie.touches[0].clientX,ie=Ie.touches[0].clientY,ue=0))},{passive:!0}),J.addEventListener("touchmove",function(Ie){if(!ke||$e)return;let Be=Ie.touches[0],Te=Be.clientX-X,Oe=Be.clientY-ie;if(Math.abs(Oe)>Math.abs(Te)&&Math.abs(Oe)>12){$e=!0;return}if(ue=Te,Te<-10){Se(ke),ge=ke,ke.classList.add("is-swiping");let Pe=Math.max(-180,Te);ke.style.transform=`translateX(${Pe}px)`}else Te>10&&ke.classList.contains("is-swiped")&&(ke.style.transform="")},{passive:!0}),J.addEventListener("touchend",function(){ke&&(ke.classList.remove("is-swiping"),ke.style.transform="",ue<=-60?ke.classList.add("is-swiped"):ke.classList.remove("is-swiped"),ke=null,ge=null,ue=0)},{passive:!0})}function Le(){return w?Array.from(w.querySelectorAll(".admin-live-feed-row")):[]}function xe(){let J=Le(),X=document.activeElement;for(let ie of J)if(ie===X||ie.contains(X))return ie;return null}function ne(J){let X=Le();if(!X.length)return!1;let ie=xe(),ue=ie?X.indexOf(ie)+J:J>0?0:X.length-1;return ue=Math.max(0,Math.min(X.length-1,ue)),X[ue].focus(),X[ue].scrollIntoView({block:"nearest"}),!0}function oe(J){let X=xe();if(!X)return!1;let ie=x.find(ke=>ke.id===X.dataset.id);if(!ie)return!1;let ue=J==="keyword"?ie.data.text:ie.data.fingerprint;return ue?(b(J,ue,ie.id),!0):!1}window.AdminLiveFeed={getEntries:function(){return x.slice()},isVisible:function(){return!!(w&&w.offsetParent!==null)},isPaused:function(){return R},moveFocus:ne,blockFocused:oe,togglePause:function(){G()}},document.addEventListener("admin-panel-rendered",_e),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_e):_e()})()});var qt=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var v=window.AdminUtils.loadDetailsState,f=window.AdminUtils.saveDetailsState,l=window.AdminUtils.escapeHtml;function L(c,n=!1){var a=v();return a[c]!==void 0?a[c]:n}function F(c){var n=v();n[c.id]=c.open,f(n)}let x=!1;new MutationObserver(()=>{let c=document.getElementById("settings-grid");if(c&&!(document.getElementById("sec-plugins")||x)){x=!0;try{R(c)}finally{x=!1}}}).observe(document.getElementById("app-container"),{childList:!0,subtree:!0});function R(c){let n=`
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
      `;c.insertAdjacentHTML("beforeend",n);let a=document.querySelector("[data-console-filters]");a&&a.addEventListener("click",t=>{let r=t.target.closest("[data-console-filter]");r&&(a.querySelectorAll("[data-console-filter]").forEach(y=>y.classList.toggle("is-active",y===r)),B=r.dataset.consoleFilter,T())}),document.getElementById("pluginsReloadBtn").addEventListener("click",i),S(),H()}let N=0,M=0,B="all",C=[],w=80;function P(c){let n=(c||"INFO").toUpperCase();return n==="ERROR"?"is-error":n==="WARN"?"is-warn":n==="DEBUG"?"is-debug":"is-info"}function A(c){let n=new Date(c*1e3),a=t=>String(t).padStart(2,"0");return`${a(n.getHours())}:${a(n.getMinutes())}:${a(n.getSeconds())}`}function T(){let c=document.getElementById("pluginsConsoleBody");if(!c)return;let n=B==="all"?C:C.filter(a=>(a.level||"INFO").toUpperCase()===B);if(n.length===0){let a=B==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${B} lines yet \xB7 waiting\u2026`;c.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${a}</span>
          </div>`;return}c.innerHTML=n.map(a=>{let t=A(a.ts),r=(a.msg||"").replace(/[<>&"]/g,k=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[k]),y=(a.plugin||"\u2014").replace(/[<>&"]/g,k=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[k]),_=(a.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${t}</span>
          <span class="lv ${P(a.level)}">${_}</span>
          <span class="plg">${y}</span>
          <span class="msg">${r}</span>
        </div>`}).join("")}async function I(){try{let c=await fetch(`/admin/plugins/console?since=${N}`,{credentials:"same-origin"});if(!c.ok)return;let n=await c.json();if(!Array.isArray(n.events)||n.events.length===0)return;for(C.unshift(...n.events);C.length>w;)C.pop();N=n.latest_seq||N,T()}catch{}}function H(){M||(M=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:I}))}async function S(){let c=document.getElementById("pluginsList");if(c)try{let n=await csrfFetch("/admin/plugins/list");if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json(),t=a.plugins||[];if(g(a.upload_allowed!==!1),t.length===0){c.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",h([]);return}c.innerHTML=t.map(u).join(""),p(c),h(t)}catch(n){console.error("Failed to load plugins:",n),c.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function g(c){let n=document.getElementById("pluginsUploadBtn");n&&(n.disabled=!c,n.toggleAttribute("data-upload-disabled",!c),n.textContent=ServerI18n.t(c?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),c?n.removeAttribute("title"):n.title="ALLOW_PLUGIN_UPLOAD")}function h(c){let n=c.length,a=c.filter(k=>k.enabled).length,t=n-a,r=c.map(k=>k.priority).filter(k=>typeof k=="number"),y=r.length?Math.round(r.reduce((k,D)=>k+D,0)/r.length):null,_=(k,D)=>{document.querySelectorAll(`[data-plugins-stat="${k}"]`).forEach(G=>{G.textContent=D})};_("loaded",n),_("running",a),_("paused",t),_("priority",y??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(k=>{k.textContent=n})}function u(c){let{name:n,version:a,description:t,priority:r,enabled:y,is_user:_,file:k}=c,D=`plugin-toggle-${n}`,G=d(r),z=b(r),E=e(c),O=_&&k?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${l(k)}"
            data-plugin-name="${l(n)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${l(n)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${l(n)}">
          <span class="admin-plugins-dot ${y?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${l(n)}</div>
            ${t?`<div class="desc">${l(t)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${a?"v"+l(a):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${G}">${r??"\u2014"}${z?" \xB7 "+z:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${m(E)}">${E}</span>
          <div class="admin-plugins-toggle-cell">
            ${O}
            <label class="admin-plugins-switch" for="${D}">
              <input type="checkbox" id="${D}" role="switch"
                aria-checked="${!!y}" aria-label="Toggle plugin ${l(n)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${l(n)}"
                ${y?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function s(c,n){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:c}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:n}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let t=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:n})}),r=await t.json().catch(()=>({}));if(!t.ok){showToast(r.error||ServerI18n.t("pluginsToastRemoveFailed",{status:t.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:c}),!0),await S()}catch(t){showToast(ServerI18n.t("pluginsToastNetError",{msg:t.message||""}),!1)}}function e(c){let n=c.file||c.path||c.source||"";if(typeof n=="string"){if(n.endsWith(".py"))return"PY";if(n.endsWith(".js"))return"JS"}return(c.language||"PY").toUpperCase()}function d(c){return c==null?"is-muted":c<=10?"is-danger":c<=50?"is-warn":"is-cyan"}function m(c){return c==="JS"?"is-cyan":c==="PY"?"is-warn":"is-muted"}function b(c){return c==null?"":c<=10?"CRITICAL":c<=50?"HIGH":"NORMAL"}function p(c){c.querySelectorAll(".plugin-toggle").forEach(n=>{n.addEventListener("change",async function(){let a=this.dataset.pluginName,t=this.checked;await o(a,t,this)})}),c.querySelectorAll(".plugin-uninstall").forEach(n=>{n.addEventListener("click",function(){s(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function o(c,n,a){let t=n?"/admin/plugins/enable":"/admin/plugins/disable";try{let r=await csrfFetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:c})});if(!r.ok){let y=await r.json().catch(()=>({}));throw new Error(y.error||`HTTP ${r.status}`)}showToast(n?ServerI18n.t("pluginEnabled").replace("{name}",c):ServerI18n.t("pluginDisabled").replace("{name}",c),!0)}catch(r){console.error(`Failed to ${n?"enable":"disable"} plugin:`,r),showToast(r.message||ServerI18n.t("operationFailed"),!1),a&&(a.checked=!n)}}async function i(){let c=document.getElementById("pluginsReloadBtn");c&&(c.disabled=!0);try{let n=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!n.ok){let a=await n.json().catch(()=>({}));throw new Error(a.error||`HTTP ${n.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await S()}catch(n){console.error("Failed to reload plugins:",n),showToast(n.message||ServerI18n.t("reloadFailed"),!1)}finally{c&&(c.disabled=!1)}}})})()});var Ht=we(()=>{(function(){"use strict";let v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},f={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},l=null,L=null;function F(){return l||(l=document.createElement("div"),l.className="admin-pu-backdrop",l.hidden=!0,l.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(l),l.addEventListener("click",e=>{(e.target.matches("[data-pu-close]")||e.target===l)&&s()}),l)}function x(e){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((m,b)=>{let p=b+1,o=p<e,c=o?"is-done":p===e?"is-active":"";return(b>0?`<span class="admin-pu-step-line ${o?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${c}">
          <span class="circle">${o?"\u2713":p}</span>
          <span class="label">${m}</span>
        </div>`}).join("")}function W(e,d){L.step=e;let m=l.querySelector("[data-pu-steps]");m&&(m.innerHTML=x(e));let b=l.querySelector("[data-pu-body]");b&&(b.innerHTML=d)}function R(e){let d=e==="error-type"?ServerI18n.t("pluginsUploadErrorType"):e==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):e==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):e==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),m=(e||"").startsWith("error")?"\u2715":e==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(e||"").startsWith("error")?"is-error":e==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${m}</div>
          <div class="admin-pu-dropzone-msg">${v(d)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function N(){let e=l.querySelector("[data-pu-dropzone]"),d=l.querySelector("[data-pu-file]"),m=l.querySelector("[data-pu-browse]");m&&m.addEventListener("click",()=>d&&d.click()),d&&d.addEventListener("change",()=>{d.files&&d.files[0]&&M(d.files[0])}),e&&(e.addEventListener("click",()=>d&&d.click()),e.addEventListener("dragover",b=>{b.preventDefault(),e.classList.add("is-over")}),e.addEventListener("dragleave",()=>e.classList.remove("is-over")),e.addEventListener("drop",b=>{b.preventDefault(),e.classList.remove("is-over");let p=b.dataTransfer&&b.dataTransfer.files;if(!(!p||p.length===0)){if(p.length>1){W(1,R("error-multi")),N();return}M(p[0])}}))}function M(e){if(!e.name.match(/\.py$/i)){W(1,R("error-type")),N();return}if(e.size>256*1024){W(1,R("error-size")),N();return}L.file=e,W(2,B(e.name)),C(e)}function B(e){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${v(e)}</div>
      </div>`}async function C(e){try{let d=new FormData;d.append("file",e);let m=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:d}),b=await m.json().catch(()=>({}));if(!m.ok&&!b.validation){window.showToast?.(b.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:m.status}),!1),W(1,R()),N();return}L.manifest=b.manifest||{},L.validation=b.validation||{},L.filename=b.filename||e.name,w(L)}catch(d){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:d.message||""}),!1),W(1,R()),N()}}function w(e){let d=e.manifest||{},m=e.validation||{},b="";if(!m.syntax_ok)b=P(m.syntax_err,e);else if(Object.keys(d).length===0)b=A(e);else{let p=(m.deps||[]).some(o=>o.status==="missing");b=H(d,m,e,p)}W(2,`<div class="admin-pu-step2">${b}</div>`),S()}function P(e,d){let m=e&&e.line?e.line:"?",b=e&&e.msg?e.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${m}</span>
        </div>
        <pre class="admin-pu-syntax-body">${v(`>>> ${d.filename}
${b}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function A(e){return`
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
      </footer>`}function T(e){return e==null?"is-muted":e<=10?"is-danger":e<=50?"is-warn":"is-cyan"}function I(e){if(e==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let d=T(e),m=e<=10?"CRITICAL":e<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${d}">${e} \xB7 ${m}</span>`}function H(e,d,m,b){let p=e.name||m.filename.replace(/\.(py|js)$/i,""),o=e.version?`v${v(e.version)}`:"\u2014",i=e.author?`@${v(e.author.replace(/^@/,""))}`:"\u2014",c=e.description||ServerI18n.t("pluginsUploadNoDescription"),n="PY",a="is-warn",t=Array.isArray(e.permissions)?e.permissions:[],r=Object.keys(f).map(G=>{let z=t.includes(G);return`
        <div class="admin-pu-perm-row ${z?"is-req":"is-not"}">
          <span class="dot">${z?"\u25CF":"\u25CB"}</span>
          <span class="key">${v(G)}</span>
          <span class="label">${v(ServerI18n.t(f[G]))}</span>
        </div>`}).join(""),y=d.deps||[],_=y.map(G=>{let z=G.status==="ok"?"is-ok":G.status==="warn"?"is-warn":"is-err",E=G.status==="ok"?"\u2713":G.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${z}">
          <span class="dot">${E}</span>
          <span class="name">${v(G.name)}</span>
          <span class="note">${v(G.note||"")}</span>
        </div>`}).join(""),k=d.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${v(p)}</span>`})}
      </div>`:"",D=y.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${_}</div>
      </section>`;return`
      ${k}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${v(p)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${o}</span>
          <span class="author">${i}</span>
          <span class="admin-ui-pill admin-pu-pill ${a}" style="margin-left:auto">${n}</span>
        </div>
        <div class="admin-pu-manifest-desc">${v(c)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${I(e.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${r}</div>
        </section>
        ${D}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${b?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${b?"disabled":""} data-pu-confirm>${b?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function S(){let e=l.querySelector("[data-pu-back]");e&&e.addEventListener("click",()=>{L.file=null,L.manifest=null,L.validation=null,W(1,R()),N()});let d=l.querySelector("[data-pu-confirm]");d&&d.addEventListener("click",()=>g());let m=l.querySelector("[data-pu-no-manifest-ack]");m&&d&&m.addEventListener("change",()=>{d.disabled=!m.checked})}function g(){let e=L.manifest||{},d=e.name||(L.filename||"").replace(/\.(py|js)$/i,""),m=e.version?`v${v(e.version)}`:"\u2014",b=Array.isArray(e.permissions)?e.permissions:[],p=b.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:b.map(c=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${v(c)}</span></div>`).join("");W(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${v(d)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${m}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${p}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${v(L.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:e.priority!=null?e.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let o=l.querySelector("[data-pu-install]");o&&o.addEventListener("click",h);let i=l.querySelector("[data-pu-back]");i&&i.addEventListener("click",()=>w(L))}async function h(){W(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let e=new FormData;e.append("file",L.file);let d=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:e}),m=await d.json().catch(()=>({}));if(!d.ok){window.showToast?.(m.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:d.status}),!1),w(L);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:m.name||L.filename}),!0),s();let b=document.getElementById("pluginsReloadBtn");b&&b.click()}catch(e){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:e.message||""}),!1),w(L)}}function u(){F(),L={step:1,file:null,manifest:null,validation:null,filename:null},W(1,R()),N(),l.hidden=!1,document.body.classList.add("admin-pu-open")}function s(){l&&(l.hidden=!0,document.body.classList.remove("admin-pu-open"),L=null)}window.AdminPluginUpload={open:u,close:s},document.addEventListener("click",e=>{let d=e.target.closest("#pluginsUploadBtn");d&&!d.disabled&&(e.preventDefault(),u())})})()});var jt=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;let f="sec-webhooks",l=12e3,L=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function F(p,o){return p?p.length>o?p.slice(0,o)+"\u2026":p:""}function x(p){if(!p)return"\u2014";try{let o=new Date(p),i=Math.max(0,(Date.now()-o.getTime())/1e3);return i<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(i)}):i<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(i/60)}):i<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(i/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(i/86400)})}catch{return"\u2014"}}function W(p){if(!p)return"\u2014";try{return new URL(p).hostname}catch{return F(p,30)}}function R(p){return p==="active"?"is-success":p==="degraded"?"is-warn":"is-muted"}let N={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:L,eventCatalogLoaded:!1};function M(){let p=document.getElementById("settings-grid");!p||document.getElementById(f)||(p.insertAdjacentHTML("beforeend",`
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
                  <button type="button" class="admin-ui-action admin-wh-form-action" data-wh-action="hide-add">${ServerI18n.t("cancel")}</button>
                </div>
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
              <div class="admin-wh-log-row admin-wh-log-row--head">
                <span>${ServerI18n.t("uiColTime")}</span><span>${ServerI18n.t("uiColCode")}</span><span>${ServerI18n.t("uiColDuration")}</span>
                <span>${ServerI18n.t("uiColEndpoint")}</span><span>${ServerI18n.t("uiColEvent")}</span><span>${ServerI18n.t("uiColRetry")}</span>
              </div>
              <div id="wh-log-list" class="admin-ui-list-stack is-tight admin-wh-log-list">
                ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):ServerI18n.t("webhooksLoadingFallback")}
              </div>
            </div>
          </div>

          <aside class="admin-wh-detail" data-wh-detail hidden>
            <!-- populated by _renderDetail() -->
          </aside>
        </div>
        </div>
      </details>
    `),B())}function B(){let p=document.getElementById(f);if(!p)return;let o=document.getElementById("wh-register-form");o&&o.addEventListener("submit",async i=>{i.preventDefault();let c=document.getElementById("wh-url").value.trim();if(!c)return;let n=Array.from(o.querySelectorAll('input[name="wh-event"]:checked')).map(y=>y.value);if(n.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let a=document.getElementById("wh-format").value,t=document.getElementById("wh-secret").value.trim(),r={url:c,events:n,format:a};t&&(r.secret=t);try{let y=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}),_=await y.json();y.ok&&_.hook_id?(showToast(ServerI18n.t("webhookRegistered")),o.reset(),I(),o.hidden=!0,await C()):showToast(_.error||ServerI18n.t("registrationFailed"),!1)}catch(y){console.error("Webhook register error:",y),showToast(ServerI18n.t("registrationFailed"),!1)}}),p.addEventListener("click",i=>{if(i.target.closest("[data-wh-action='show-add']")){o&&(o.hidden=!1);return}if(i.target.closest("[data-wh-action='hide-add']")){o&&(o.hidden=!0);return}let a=i.target.closest("[data-wh-log-filter]");if(a){N.deliveryFilter=a.dataset.whLogFilter,p.querySelectorAll("[data-wh-log-filter]").forEach(z=>{z.classList.toggle("is-active",z.dataset.whLogFilter===N.deliveryFilter)}),u();return}let t=i.target.closest("[data-wh-action='test']");if(t){i.stopPropagation(),d(t.dataset.whHookId);return}let r=i.target.closest("[data-wh-action='settings']");if(r){i.stopPropagation(),s(r.dataset.whHookId);return}if(i.target.closest("[data-wh-action='close-detail']")){N.selectedHookId=null,e(),g();return}let _=i.target.closest("[data-wh-action='detail-ping']");if(_){d(_.dataset.whHookId);return}let k=i.target.closest("[data-wh-action='detail-toggle']");if(k){m(k.dataset.whHookId,k.dataset.whNextEnabled==="1");return}let D=i.target.closest("[data-wh-action='detail-delete']");if(D){b(D.dataset.whHookId);return}let G=i.target.closest("[data-wh-hook-row]");if(G&&!i.target.closest("button")){s(G.dataset.whHookId);return}}),N.stopPoll||(N.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(f)},intervalMs:l,tick:C}))}async function C(){await A(),await Promise.all([w(),P()]),H(),g(),u(),e()}async function w(){try{let o=await(await csrfFetch("/admin/webhooks/list")).json();N.hooks=Array.isArray(o.webhooks)?o.webhooks:[]}catch{N.hooks=[]}}async function P(){try{let p=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!p.ok)return;let o=await p.json();N.deliveries=Array.isArray(o.deliveries)?o.deliveries:[],N.stats=o.stats||null}catch{}}async function A(){if(!N.eventCatalogLoaded)try{let p=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(p.ok){let o=await p.json(),i=Array.isArray(o.events)?o.events:[];i.length&&(N.eventCatalog=i)}}catch{}finally{N.eventCatalogLoaded=!0,I()}}function T(p){let o=p&&p.slug?String(p.slug):"";if(p&&p.labelKey){let t=ServerI18n.t(p.labelKey);return{slug:o,label:t?t+" \xB7 "+o:o,title:t}}let i=p&&p.zh?String(p.zh):"",c=p&&p.en?String(p.en):"",n=window.ServerI18n&&ServerI18n.currentLang||"zh",a=(p&&p[n]?String(p[n]):"")||c||i;return{slug:o,label:a?a+" \xB7 "+o:o,title:i&&c?i+" \xB7 "+c:i||c}}function I(){let p=document.querySelector("[data-wh-register-events]");p&&(p.innerHTML=N.eventCatalog.map(function(o){let i=T(o);if(!i.slug)return"";let c=i.slug==="on_danmu"?" checked":"";return'<label title="'+v(i.title)+'"><input type="checkbox" name="wh-event" value="'+v(i.slug)+'"'+c+" /> "+v(i.label)+"</label>"}).join(""))}function H(){let p=document.querySelector("[data-wh-stats]");if(!p)return;let o=N.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};p.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${o.endpoints_enabled} / ${o.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${o.deliveries_24h.toLocaleString?o.deliveries_24h.toLocaleString():o.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${o.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${o.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:S()})}</div>
        <div class="v" style="color:${o.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${o.dropped_24h}</div>
      </div>`}function S(){return N.hooks.length&&N.hooks[0].retry_count||3}function g(){let p=document.getElementById("wh-list"),o=document.querySelector("[data-wh-count]");if(p){if(o&&(o.textContent=String(N.hooks.length)),N.hooks.length===0){p.innerHTML="";let i=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let c=document.getElementById("wh-register-form");c&&(c.hidden=!1),document.getElementById("wh-url")?.focus()}});i.dataset.emptyKind="webhooks",p.appendChild(i);return}p.innerHTML=N.hooks.map(h).join("")}}function h(p){let o=v(p.id||""),i=Number(p.success_count)||0,c=Number(p.fail_count)||0,n=i+c,a=n>0?Math.round(i/n*1e3)/10:100,t=p.enabled!==!1,r=Number(p.last_status)||null,y=t?r&&r>=400||p.last_error?"degraded":"active":"paused",_=y==="active"?"var(--hud-lime)":y==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",k=y==="active"?"ACTIVE":y==="degraded"?"DEGRADED":"PAUSED",D=N.selectedHookId===p.id?" is-selected":"",G=R(y),z=(p.events||[]).map(function(O){return'<span class="admin-ui-pill admin-wh-evt-chip">'+v(O)+"</span>"}).join(""),E=p.last_error?'<div class="admin-wh-card-warn">\u26A0 '+v(F(p.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${D}" data-wh-hook-row data-wh-hook-id="${o}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${_};box-shadow:${t?"0 0 6px "+_:"none"}"></span>
          <span class="name">${v(W(p.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${G}">${k}</span>
          <span class="last">last \xB7 ${v(x(p.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${v(p.url)}</div>
        <div class="admin-wh-card-events">${z}</div>
        ${E}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${a}%;background:${_}"></div></div>
            <span class="pct" style="color:${_}">${a}%</span>
          </div>
          <span class="counter ok">\u2713 ${i.toLocaleString()}</span>
          <span class="counter ${c>0?"fail":"fail-zero"}">\u2717 ${c}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${o}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${o}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function u(){let p=document.getElementById("wh-log-list");if(!p)return;let o=N.deliveries.filter(function(i){return N.deliveryFilter==="all"?!0:N.deliveryFilter==="failed"?!i.ok:N.deliveryFilter==="2xx"?i.code&&i.code>=200&&i.code<300:N.deliveryFilter==="5xx"?i.code&&i.code>=500:!0});if(o.length===0){p.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}p.innerHTML=o.map(function(i){let c=i.ts?new Date(i.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",n=i.code?String(i.code):"\u2014",a=i.ok?"var(--hud-lime)":"var(--hud-crimson)",t=i.duration_ms?i.duration_ms>=1e3?(i.duration_ms/1e3).toFixed(1)+"s":i.duration_ms+"ms":"\u2014",r=i.ok?"var(--color-text-strong)":"var(--hud-amber)",y=v(W(i.hook_url||"")),_=(i.retries||0)===0?"\u2014":"\xD7"+i.retries,k=(i.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${i.dropped?" is-dropped":""}">
          <span class="time">${v(c)}</span>
          <span class="code" style="color:${a};border-color:${a}55;background:${a}15;">${n}</span>
          <span class="dur" style="color:${r}">${v(t)}</span>
          <span class="ep">${y}</span>
          <span class="evt">${v(i.event||"")}</span>
          <span class="retry" style="color:${k}">${_}</span>
        </div>`}).join("")}function s(p){N.selectedHookId=p,g(),e()}function e(){let p=document.querySelector("[data-wh-detail]");if(!p)return;let o=N.hooks.find(function(y){return y.id===N.selectedHookId});if(!o){p.hidden=!0,p.innerHTML="";return}p.hidden=!1;let i=o.enabled!==!1,c=Number(o.last_status)||null,n=i?c&&c>=400||o.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",a=new Set(o.events||[]),t=N.eventCatalog.map(function(y){let _=T(y),k=a.has(_.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(k?"is-active is-on":"")+'" title="'+v(_.title)+'"><span aria-hidden="true">'+(k?"\u2713":"\u25CB")+"</span><span>"+v(_.label)+"</span></label>"}).join(""),r={event:o.events&&o.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:o.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};p.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+n+";box-shadow:0 0 6px "+n+'"></span><span class="name">'+v(W(o.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+t+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(o.retry_count!=null?o.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(o.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+v(JSON.stringify(r,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+v(o.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+v(o.id)+'" data-wh-next-enabled="'+(i?"0":"1")+'">'+(i?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+v(o.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function d(p){if(p)try{let o=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:p})}),i=await o.json();o.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(i.error||ServerI18n.t("testFailed"),!1),setTimeout(C,1500)}catch(o){console.error("Webhook test error:",o),showToast(ServerI18n.t("testFailed"),!1)}}async function m(p,o){if(p)try{let i=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:p,enabled:o})}),c=await i.json();if(!i.ok){showToast(c.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let n=N.hooks.find(function(a){return a.id===p});n&&(n.enabled=c.enabled),showToast(c.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),H(),g(),e()}catch(i){console.error("Webhook toggle error:",i),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function b(p){if(!(!p||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let i=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:p})}),c=await i.json();i.ok?(showToast(ServerI18n.t("webhookDeleted")),N.selectedHookId===p&&(N.selectedHookId=null),C()):showToast(c.error||ServerI18n.t("deleteFailed"),!1)}catch(i){console.error("Webhook delete error:",i),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(f)&&M()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),M()})})()});var Ut=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;let f="sec-sounds",l=null,L=[],F=[];async function x(){try{let u=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!u.ok)throw new Error(await u.text());let s=await u.json();L=s.sounds||[],F=s.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",L.length||"")}catch(u){console.error("Failed to fetch sounds:",u),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),L=[],F=[]}}async function W(){return x()}async function R(u,s){let e=new FormData;e.append("file",u),e.append("name",s);let d=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:e}),m=await d.json();if(!d.ok)throw new Error(m.error||"Upload failed");return m}async function N(u){let s=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:u})}),e=await s.json();if(!s.ok)throw new Error(e.error||"Delete failed");return e}async function M(u){let s=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),e=await s.json();if(!s.ok)throw new Error(e.error||"Failed to add rule");return e}async function B(u){let s=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:u})}),e=await s.json();if(!s.ok)throw new Error(e.error||"Failed to delete rule");return e}function C(){let u=document.getElementById("soundsList");if(u){if(L.length===0){u.innerHTML="";var s=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});s.dataset.emptyKind="sounds",s.style.gridColumn="1 / -1",u.appendChild(s);return}u.innerHTML=L.map(function(d){var m=v(d.name),b=Math.round((d.volume!=null?d.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+v(d.name)+'"><div class="name" title="'+m+'">'+m+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+v(d.name)+'" min="0" max="100" step="1" value="'+b+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+v(d.name)+'" style="min-width:32px;text-align:right">'+b+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+v(d.name)+'">'+v(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+v(d.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),u.querySelectorAll(".sound-play-btn").forEach(function(d){d.addEventListener("click",function(){var m=d.dataset.name,b=L.find(function(p){return p.name===m});b&&(l&&(l.pause(),l=null),l=new Audio(b.url),l.volume=.5,l.play().catch(function(p){console.warn("Audio preview failed:",p)}))})}),u.querySelectorAll(".sound-delete-btn").forEach(function(d){d.addEventListener("click",async function(){var m=d.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",m),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await N(m),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",m),!0),await x(),C(),P()}catch(p){window.showToast(p.message,!1)}})});var e={};u.querySelectorAll(".sound-volume-slider").forEach(function(d){var m=d.dataset.name,b=u.querySelector('.sound-volume-label[data-name="'+CSS.escape(m)+'"]');d.addEventListener("input",function(){b&&(b.textContent=d.value+"%"),clearTimeout(e[m]),e[m]=setTimeout(function(){w(m,Number(d.value)/100)},300)}),d.addEventListener("change",function(){clearTimeout(e[m]),w(m,Number(d.value)/100)})})}}async function w(u,s){try{var e=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(u)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:s})}),d=await e.json();if(!e.ok){window.showToast(d.error||"Volume update failed",!1);return}var m=L.find(function(b){return b.name===u});m&&(m.volume=s),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(s*100)}),!0)}catch(b){console.warn("[admin-sounds] volume save failed:",b),window.showToast("Network error",!1)}}function P(){let u=document.getElementById("ruleSoundName");if(!u)return;let s=u.value;if(u.innerHTML="",L.length===0){let e=document.createElement("option");e.value="",e.textContent=ServerI18n.t("noSoundsAvailable"),e.disabled=!0,u.appendChild(e);return}L.forEach(e=>{let d=document.createElement("option");d.value=e.name,d.textContent=e.name,u.appendChild(d)}),s&&[...u.options].some(e=>e.value===s)&&(u.value=s)}function A(){let u=document.getElementById("rulesList");if(u){if(F.length===0){u.innerHTML="";var s=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});s.dataset.emptyKind="sound-rules",u.appendChild(s);return}u.innerHTML=F.map(function(e){var d=e.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):e.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",e.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",e.trigger_value),m=Math.round((e.volume!=null?e.volume:1)*100),b=ServerI18n.t("soundDetailLine").replace("{sound}",e.sound_name).replace("{vol}",m).replace("{cd}",e.cooldown!=null?e.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+v(String(e.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+v(d)+'</div><div class="admin-sounds-rule-detail">'+v(b)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+v(String(e.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),u.querySelectorAll(".sound-rule-del-btn").forEach(function(e){e.addEventListener("click",async function(){try{await B(e.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await W(),A()}catch(d){window.showToast(d.message,!1)}})})}}function T(){let u=document.getElementById("soundUploadBtn");u&&u.addEventListener("click",async()=>{let s=document.getElementById("soundFileInput"),e=document.getElementById("soundNameInput"),d=s.files[0];if(!d){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let m=e.value.trim();if(!m){window.showToast(ServerI18n.t("enterSoundName"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{await R(d,m),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",m),!0),s.value="",e.value="",await x(),C(),P()}catch(b){window.showToast(b.message,!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("soundsUploadIdle")}})}function I(){let u=document.getElementById("addRuleBtn");u&&u.addEventListener("click",async()=>{let s=document.getElementById("ruleTriggerType").value,e=document.getElementById("ruleTriggerValue").value.trim(),d=document.getElementById("ruleSoundName").value,m=document.getElementById("ruleVolume"),b=document.getElementById("ruleCooldown");if(s!=="all"&&!e){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!d){window.showToast(ServerI18n.t("selectSound"),!1);return}let p=parseInt(m.value,10)/100,o=parseInt(b.value,10)||0,i={trigger_type:s,trigger_value:s==="all"?"":e,sound_name:d,volume:Math.max(0,Math.min(1,p)),cooldown:Math.max(0,o)};u.disabled=!0;try{await M(i),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await W(),A()}catch(c){window.showToast(c.message,!1)}finally{u.disabled=!1}})}function H(){let u=document.getElementById("ruleTriggerType"),s=document.getElementById("ruleTriggerValue");if(!u||!s)return;function e(){u.value==="all"?(s.disabled=!0,s.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),s.value=""):u.value==="keyword"?(s.disabled=!1,s.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):u.value==="effect"&&(s.disabled=!1,s.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}u.addEventListener("change",e),e()}function S(){let u=document.getElementById("ruleVolume"),s=document.getElementById("ruleVolumeLabel");!u||!s||u.addEventListener("input",()=>{s.textContent=u.value+"%"})}function g(){return`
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
                  <input type="text" id="soundNameInput" placeholder="${v(ServerI18n.t("soundNamePlaceholder"))}" maxlength="100" class="admin-ui-input" />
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
                    <option value="keyword">${v(ServerI18n.t("triggerTypeKeyword"))}</option>
                    <option value="effect">${v(ServerI18n.t("triggerTypeEffect"))}</option>
                    <option value="all">${v(ServerI18n.t("triggerTypeAll"))}</option>
                  </select>
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerValue")}</span>
                  <input type="text" id="ruleTriggerValue" placeholder="${v(ServerI18n.t("triggerValueKeywordPlaceholder"))}" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field admin-sounds-form-full">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlSound")}</span>
                  <select id="ruleSoundName" class="admin-ui-select">
                    <option value="" disabled>${v(ServerI18n.t("soundLoading"))}</option>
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
    `}async function h(){let u=document.getElementById("settings-grid");if(u){if(u.insertAdjacentHTML("beforeend",g()),window.AdminSkeletons){let s=document.getElementById("soundsList");s&&(s.innerHTML="",s.appendChild(window.AdminSkeletons.listRows({rows:3})));let e=document.getElementById("rulesList");e&&(e.innerHTML="",e.appendChild(window.AdminSkeletons.listRows({rows:3})))}await Promise.all([x(),W()]),C(),P(),A(),T(),I(),H(),S()}}document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;let u=!1;new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(f)&&!u&&(u=!0,h().finally(()=>{u=!1}))}).observe(document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(f)&&(u=!0,h().finally(()=>{u=!1}))})})()});var Kt=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;let f=/^[a-zA-Z0-9_]{1,32}$/,l=".png,.gif,.webp",L="sec-emojis",F=[];function x(){return`
      <div id="${L}" class="admin-emojis-page admin-em-v4 hud-page-stack lg:col-span-2" data-tpl="B">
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
              <input id="emojiFileInput" type="file" accept="${l}" />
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
    `}function W(S){let g=":"+S.name+":",h=Number(S.used)||0,u=h>0?ServerI18n.t("emojisUsedCount",{n:h}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+M(S.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+M(S.url)+'" alt="'+M(g)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+v(g)+'</div><div class="admin-em-v4__tile-meta">'+v(u)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+M(g)+'" title="'+M(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+M(S.name)+'" title="'+M(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function R(S){let g=document.querySelector("[data-em-quota-label]"),h=document.querySelector("[data-em-quota-fill]");if(!g||!h)return;let u=S.length,s=100;g.textContent=ServerI18n.t("emojisQuotaUsed",{n:u,max:s}),h.style.width=Math.min(100,u/s*100)+"%"}function N(S){let g=document.querySelector("[data-em-preview-body]");if(!g)return;if(!S||S.length===0){g.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let u=S.slice(0,3).map(s=>`<span class="admin-em-v4__preview-pair"><code>:${v(s.name)}:</code> \u2192 <img src="${M(s.url)}" alt=":${M(s.name)}:" /></span>`);g.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:u.join(" \xB7 ")})}function M(S){return v(S)}function B(S){var g=document.getElementById("emojiGrid"),h=document.getElementById("emojiCount");g&&(!S||S.length===0?(window.AdminEmpty?(g.innerHTML="",g.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var u=document.getElementById("emojiFileInput");u&&u.click()}}))):g.innerHTML='<div class="admin-emojis-empty">'+v(ServerI18n.t("noEmojisUploaded"))+"</div>",h&&(h.textContent="0")):(g.innerHTML=S.map(W).join(""),h&&(h.textContent=String(S.length))),R(F),N(F))}function C(){var S=document.getElementById("emojiGrid");if(S)if(window.AdminSkeletons){S.innerHTML="";for(var g=0;g<8;g++){var h=document.createElement("div");h.className="admin-em-v4__tile admin-em-v4__tile--skel";var u=document.createElement("div");u.className="admin-em-v4__tile-thumb";var s=document.createElement("div");s.className="admin-skel",s.style.width="100%",s.style.height="100%",u.appendChild(s),h.appendChild(u);var e=document.createElement("div");e.className="admin-skel admin-skel-bar",e.style.width="60%",e.style.height="8px",e.style.margin="6px auto",h.appendChild(e),S.appendChild(h)}}else S.innerHTML='<div class="admin-emojis-empty">'+v(ServerI18n.t("loadingEmojis"))+"</div>"}async function w(){try{var S=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!S.ok)throw new Error("HTTP "+S.status);var g=await S.json();F=g.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",F.length||""),P()}catch(u){console.error("[admin-emojis] fetch failed:",u);var h=document.getElementById("emojiGrid");h&&(h.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+v(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function P(){var S=document.getElementById("emojiSearchInput"),g=(S&&S.value||"").trim().toLowerCase(),h=g?F.filter(function(u){return(u.name||"").toLowerCase().includes(g)}):F;B(h)}async function A(){var S=document.getElementById("emojiNameInput"),g=document.getElementById("emojiFileInput"),h=document.getElementById("emojiUploadBtn");if(!(!S||!g||!h)){var u=S.value.trim(),s=g.files&&g.files[0];if(!u){showToast(ServerI18n.t("emojiNameRequired"),!1),S.focus();return}if(!f.test(u)){showToast(ServerI18n.t("emojiNameInvalid"),!1),S.focus();return}if(!s){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var e=s.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(e)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}h.disabled=!0,h.textContent=ServerI18n.t("uploadingStatus");try{var d=new FormData;d.append("name",u),d.append("emojifile",s);var m=await csrfFetch("/admin/emojis/upload",{method:"POST",body:d}),b=await m.json();m.ok?(showToast(b.message||ServerI18n.t("emojiUploadFallback")),S.value="",g.value="",await w()):showToast(b.error||ServerI18n.t("uploadFailed"),!1)}catch(p){console.error("[admin-emojis] upload error:",p),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{h.disabled=!1,h.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function T(S){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",S),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var h=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:S})}),u=await h.json();h.ok?(showToast(u.message||ServerI18n.t("emojiDeleteFallback")),await w()):showToast(u.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("[admin-emojis] delete error:",s),showToast(ServerI18n.t("deleteNetworkError"),!1)}}async function I(S){try{await navigator.clipboard.writeText(S),showToast(ServerI18n.t("copiedLabel").replace("{label}",S))}catch{var g=document.createElement("textarea");g.value=S,g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select(),document.execCommand("copy"),document.body.removeChild(g),showToast(ServerI18n.t("copiedLabel").replace("{label}",S))}}function H(){var S=document.getElementById("settings-grid");if(S){S.insertAdjacentHTML("beforeend",x());var g=document.getElementById("emojiUploadBtn");g&&g.addEventListener("click",A);var h=document.getElementById("emojiNameInput");h&&h.addEventListener("keydown",function(m){m.key==="Enter"&&(m.preventDefault(),A())});var u=document.getElementById("emojiSearchInput");u&&u.addEventListener("input",P);var s=document.getElementById("emojiGrid");s&&s.addEventListener("click",function(m){var b=m.target.closest(".emoji-copy-btn");if(b){I(b.dataset.label);return}var p=m.target.closest(".emoji-delete-btn");p&&T(p.dataset.name)});var e=document.querySelector("[data-em-dropzone]"),d=document.getElementById("emojiFileInput");e&&d&&(["dragenter","dragover"].forEach(function(m){e.addEventListener(m,function(b){b.preventDefault(),e.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(m){e.addEventListener(m,function(b){b.preventDefault(),e.classList.remove("is-dragover")})}),e.addEventListener("drop",function(m){var b=m.dataTransfer&&m.dataTransfer.files&&m.dataTransfer.files[0];if(b){var p=new DataTransfer;p.items.add(b),d.files=p.files;var o=document.getElementById("emojiNameInput");if(o&&!o.value){var i=b.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");o.value=i.slice(0,32),o.focus()}e.classList.add("is-dropping"),setTimeout(function(){e.classList.remove("is-dropping")},1200)}})),C(),w()}}document.addEventListener("DOMContentLoaded",function(){if(!(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)){var S=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(L)&&H()});S.observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(L)&&H()}})})()});var Wt=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml,f="sec-stickers",l=["png","gif","webp"],L=".gif,.png,.webp",F="__all__",x=[],W=[],R=F;function N(u){return v(u)}function M(){var u=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,s=u?`
          <div class="admin-ui-monolabel" style="margin-bottom:10px">${ServerI18n.t("stickersAddLabel")}</div>
          <div class="admin-stickers-upload">
            <label class="admin-stickers-field">
              <span class="admin-ui-monolabel">${ServerI18n.t("stickersFileHint")}</span>
              <input
                type="file"
                id="stickerFileInput"
                accept="${L}"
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
            ${u?`<div class="admin-ui-card">${s}</div>`:""}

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
                ${window.AdminSkeletons?window.AdminSkeletons.html("statsTiles",{cols:4}):v(ServerI18n.t("loadingStickers"))}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}function B(u){return u===F?x.length:x.filter(function(s){return s.pack_id===u}).length}function C(){var u=document.getElementById("stickerPackList");if(u){var s='<button type="button" class="admin-stickers-pack'+(R===F?" is-active":"")+'" data-pack="'+F+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+B(F)+"</span></button>";W.forEach(function(e){var d=e.enabled?"is-success":"is-muted",m="admin-stickers-pack"+(e.id===R?" is-active":""),b=e.id==="default",p=b?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+N(e.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+N(e.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+N(e.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+N(e.id)+'" title="'+(e.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(e.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+N(e.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";s+='<div class="'+m+'" data-pack="'+N(e.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+N(e.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+d+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+v(e.name)+'</span><span class="admin-stickers-pack-count">'+B(e.id)+"</span></button>"+p+"</div>"}),u.innerHTML=s}}function w(u){var s=":"+u.name+":";return'<div class="admin-stickers-tile"><img src="'+N(u.url)+'" alt="'+N(s)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+N(s)+'">'+v(s)+"</span>"+(W.length>1?"<label>"+v(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+N(u.name)+'">'+W.map(e=>'<option value="'+N(e.id)+'"'+(e.id===u.pack_id?" selected":"")+">"+v(e.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+N(s)+'" title="'+N(ServerI18n.t("copyToClipboard"))+'">'+v(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+N(u.name)+'" title="'+N(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function P(){var u=document.getElementById("stickerGrid"),s=document.getElementById("stickerCount");if(u){var e=document.getElementById("stickerSearchInput"),d=(e&&e.value||"").trim().toLowerCase(),m=x.filter(function(p){return!(R!==F&&p.pack_id!==R||d&&!(p.name||"").toLowerCase().includes(d))});if(m.length===0){u.innerHTML="";var b=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});b.dataset.emptyKind="stickers",b.style.gridColumn="1 / -1",u.appendChild(b),s&&(s.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}u.innerHTML=m.map(w).join(""),s&&(s.textContent=ServerI18n.t("stickersItemCount",{n:m.length}))}}async function A(){var u=document.getElementById("stickerGrid");if(u)try{var[s,e]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!s.ok)throw new Error("HTTP "+s.status);x=(await s.json()).stickers||[],W=e.ok?(await e.json()).packs||[]:[],R!==F&&!W.some(function(d){return d.id===R})&&(R=F),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",W.length?ServerI18n.t("tabCountPacks",{n:W.length}):""),C(),P()}catch(d){console.error("[admin-stickers] fetch failed:",d),u.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+v(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function T(u,s){if(u==="select"){R=s,C(),P();return}if(u==="rename"){var e=W.find(function(y){return y.id===s}),d=prompt(ServerI18n.t("stickersPackNamePrompt"),e?e.name:"");if(!d)return;try{var m=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(s)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:d})}),b=await m.json();m.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await A()):window.showToast(b.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(u==="toggle"){try{var p=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(s)+"/toggle",{method:"POST"});p.ok&&await A()}catch{}return}if(u==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var o=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(s),{method:"DELETE"}),i=await o.json();o.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),R===s&&(R=F),await A()):window.showToast(i.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(u==="up"||u==="down"){var c=W.slice().sort(function(y,_){return(y.order||0)-(_.order||0)}),n=c.findIndex(function(y){return y.id===s});if(n<0)return;var a=u==="up"?n-1:n+1;if(a<0||a>=c.length)return;var t=c[n],r=c[a];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(t.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:r.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(r.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:t.order||0})})]),await A()}catch{}}}async function I(){var u=prompt(ServerI18n.t("stickersNewPackPrompt"));if(u)try{var s=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:u})}),e=await s.json();s.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),R=e.pack&&e.pack.id?e.pack.id:R,await A()):window.showToast(e.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function H(){var u=document.getElementById("stickerFileInput"),s=document.getElementById("stickerUploadBtn");if(!(!u||!s)){var e=u.files&&u.files[0];if(!e){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var d=e.name.split(".").pop().toLowerCase();if(l.indexOf(d)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}s.disabled=!0;var m=s.textContent;s.textContent=ServerI18n.t("uploadingStatus");try{var b=new FormData;b.append("file",e),R&&R!==F&&b.append("pack_id",R);var p=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:b}),o=await p.json();p.ok?(window.showToast(o.message||ServerI18n.t("stickerUploadFallback")),u.value="",await A()):window.showToast(o.error||ServerI18n.t("uploadFailed"),!1)}catch(i){console.error("[admin-stickers] upload error:",i),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{s.disabled=!1,s.textContent=m}}}async function S(u){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",u),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(u),{method:"DELETE"}),d=await e.json();e.ok?(window.showToast(d.message||ServerI18n.t("stickerDeleteFallback")),await A()):window.showToast(d.error||ServerI18n.t("deleteFailed"),!1)}catch(m){console.error("[admin-stickers] delete error:",m),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}async function g(u){try{await navigator.clipboard.writeText(u),window.showToast(ServerI18n.t("copiedLabel").replace("{label}",u))}catch{var s=document.createElement("textarea");s.value=u,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s),window.showToast(ServerI18n.t("copiedLabel").replace("{label}",u))}}function h(){var u=document.getElementById("settings-grid");if(u){u.insertAdjacentHTML("beforeend",M());var s=document.getElementById("stickerUploadBtn");s&&s.addEventListener("click",H);var e=document.getElementById("stickerPackAddBtn");e&&e.addEventListener("click",I);var d=document.getElementById("stickerSearchInput");d&&d.addEventListener("input",P);var m=document.getElementById("stickerPackList");m&&m.addEventListener("click",function(p){var o=p.target.closest("[data-pack-action]");if(!o){var i=p.target.closest("[data-pack]");i&&T("select",i.dataset.pack);return}var c=o.dataset.packAction,n=o.dataset.packId;c==="select"&&!n&&(n=o.closest("[data-pack]")&&o.closest("[data-pack]").dataset.pack),T(c,n)});var b=document.getElementById("stickerGrid");b&&(b.addEventListener("change",async p=>{let o=p.target.closest("[data-move-sticker]");if(!o||o.disabled)return;o.disabled=!0;let i=o.dataset.moveSticker;try{let c=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(i)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:o.value})});if(!c.ok)throw new Error((await c.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await A()}catch(c){o.value=x.find(n=>n.name===i)?.pack_id||"default",window.showToast(c.message||ServerI18n.t("updateFailed"),!1)}finally{o.disabled=!1}}),b.addEventListener("click",function(p){var o=p.target.closest(".sticker-copy-btn");if(o){g(o.dataset.label);return}var i=p.target.closest(".sticker-delete-btn");i&&S(i.dataset.name)})),A()}}document.addEventListener("DOMContentLoaded",function(){if(!(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)){var u=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(f)&&h()});u.observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(f)&&h()}})})()});var Gt=we(()=>{(function(){"use strict";let v="sec-extensions-overview",f=window.AdminUtils.escapeHtml,l=15e3,L=[{id:"slido",name:"Slido Extension",version:"\u2014",icon:"\u25A6",color:"var(--color-ink-accent)",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",icon:"\u2709",color:"var(--color-ink-theme)",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",icon:"\u25CE",color:"var(--color-ink-success)",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",icon:"\u2726",color:"var(--color-ink-warning)",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],F={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},x=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function W(g){let h=g&&!g.stale?g.report:null;if(!h&&g&&g.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!h)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(h.state==="error"){let u=x.includes(h.error)?h.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+u)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:h.sent||0,held:h.held||0,blocked:h.blocked||0,skipped:h.late_skipped||0})}}function R(){return`
      <div id="${v}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${L.map(N).join("")}
        </div>
      </div>`}function N(g){let h=g.status==="ready",u="is-cold",s=h?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,e=h&&g.install?`<div class="admin-ext-install">
          <div class="admin-ui-monolabel">${ServerI18n.t("uiSectionInstall")}</div>
          <ol class="admin-ext-install-steps">
            ${g.install.steps.map(m=>{if(m.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${f(ServerI18n.t(m.labelKey))} \u2193</a></li>`;let b=m.showOrigin?` <code class="admin-ext-step-code">${f(window.location.origin)}</code>`:"";return`<li>${f(ServerI18n.t(m.labelKey))}${b}</li>`}).join("")}
          </ol>
        </div>`:"",d=g.hasFireTokenUI?`<div class="admin-ext-token" data-ext-token>
          <div class="admin-ui-monolabel">
            Fire token \xB7 ${ServerI18n.t("extSecFireToken")}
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
      <article class="admin-ext-card" data-ext="${g.id}">
        <div class="admin-ext-head">
          <span class="admin-ext-status-dot ${u}" data-ext-dot></span>
          <span class="admin-ext-icon" style="color:${g.color}">${g.icon}</span>
          <div class="admin-ext-title">
            <div class="name">${f(g.name)}</div>
            <div class="meta"><span class="ver" data-ext-version>${f(g.version)}</span></div>
          </div>
          ${s}
        </div>
        <p class="admin-ext-desc">${f(ServerI18n.t(g.descKey))}</p>
        ${g.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${f(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${e}
        ${d}
      </article>`}async function M(){try{let g=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!g.ok)return;F.fireToken=await g.json(),T()}catch{}}async function B(){try{let g=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!g.ok)return;let h=await g.json();F.sources=Array.isArray(h.sources)?h.sources:[],I()}catch{}}async function C(){try{let g=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!g.ok)return;F.slidoStatus=await g.json(),H()}catch{}}function w(){B(),C()}async function P(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let h=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!h.ok)throw new Error("HTTP "+h.status);let u=await h.json();F.fireToken={enabled:u.enabled,prefix:u.prefix,has_token:!0,rotated_at:u.rotated_at},F.plainToken=u.token,T(),window.AdminUtils.copyText(u.token,ServerI18n.t("extToastTokenGenerated"))}catch(h){console.warn("[ext] regen failed:",h),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function A(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let h=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!h.ok)throw new Error("HTTP "+h.status);F.fireToken=await h.json(),F.plainToken=null,T(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(h){console.warn("[ext] revoke failed:",h),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function T(){let g=document.querySelector("[data-fire-token-display]"),h=document.querySelector('[data-fire-token-action="copy"]'),u=document.querySelector('[data-fire-token-action="regen"]'),s=document.querySelector('[data-fire-token-action="revoke"]');if(!g)return;let e=F.fireToken;F.plainToken?(g.textContent=F.plainToken,g.classList.add("is-plain")):e&&e.has_token?(g.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),g.classList.remove("is-plain")):(g.textContent=ServerI18n.t("extTokenNotSetHint"),g.classList.remove("is-plain")),h&&(h.disabled=!F.plainToken),u&&(u.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),s&&(s.disabled=!(e&&e.has_token))}function I(){let g=new Set(F.sources.map(h=>h.source));document.querySelectorAll(".admin-ext-card").forEach(h=>{let u=L.find(d=>d.id===h.dataset.ext);if(!u)return;let s=h.querySelector("[data-ext-dot]");if(!s)return;let e=u.sourceMatch&&g.has(u.sourceMatch);s.classList.toggle("is-live",!!e),s.classList.toggle("is-cold",!e)})}function H(){let g=document.querySelector("[data-slido-status]");if(!g)return;let h=W(F.slidoStatus);g.textContent=h.text,g.classList.toggle("is-live",h.tone==="is-live"),g.classList.toggle("is-error",h.tone==="is-error");let u=F.slidoStatus&&F.slidoStatus.extension,s=g.closest(".admin-ext-card"),e=s&&s.querySelector("[data-ext-download-step]"),d=s&&s.querySelector("[data-ext-download]"),m=s&&s.querySelector("[data-ext-version]");u&&u.download_url&&u.version?(d&&d.setAttribute("href",u.download_url),e&&(e.hidden=!1),m&&(m.textContent="v"+u.version)):e&&(e.hidden=!0)}function S(){let g=document.getElementById("settings-grid");if(!g||document.getElementById(v))return;g.insertAdjacentHTML("beforeend",R());let h=document.getElementById(v);h&&h.addEventListener("click",u=>{let s=u.target.closest("[data-fire-token-action]");if(!s)return;let e=s.dataset.fireTokenAction;e==="regen"?P():e==="revoke"?A():e==="copy"&&F.plainToken&&window.AdminUtils.copyText(F.plainToken,ServerI18n.t("firetokenToastCopied"))}),M(),F.stopPoll||(F.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:l,tick:w}))}window.AdminExtensions={slidoStatusView:W},document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(v)&&S()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&S()})})()});var Vt=we(()=>{(function(){"use strict";let v="sec-firetoken-overview",f=window.AdminUtils.escapeHtml,l=15e3,L={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function F(){return`
      <div id="${v}" class="admin-ft-page hud-page-stack lg:col-span-2">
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
    `}async function x(){await Promise.all([W(),R(),N()])}async function W(){try{let g=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!g.ok)return;L.token=await g.json(),P()}catch{}}async function R(){try{let g=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!g.ok)return;let h=await g.json();L.usage24h=Array.isArray(h.usage_24h)?h.usage_24h:[],L.ceilingPerMin=Number(h.ceiling_per_min)||0;let u=document.querySelector("[data-ft-ceiling]");u&&(u.textContent=L.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:L.ceilingPerMin}):""),L.ips=Array.isArray(h.ips)?h.ips:[],T(),I(),A()}catch{}}async function N(){try{let g=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!g.ok)return;let h=await g.json();L.audit=Array.isArray(h.events)?h.events:[],H()}catch{}}async function M(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let h=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!h.ok)throw new Error("HTTP "+h.status);let u=await h.json();L.token={enabled:u.enabled,prefix:u.prefix,has_token:!0,rotated_at:u.rotated_at,created_at:u.created_at||u.rotated_at},L.plainToken=u.token,P(),window.AdminUtils.copyText(u.token,ServerI18n.t("firetokenToastGenerated")),N()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function B(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let h=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!h.ok)throw new Error("HTTP "+h.status);L.token=await h.json(),L.plainToken=null,P(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),N()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function C(g){if(!g)return"\u2014";let h=Date.now()/1e3-g;return h<60?ServerI18n.t("firetokenJustNow"):h<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(h/60)}):h<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(h/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(h/86400)})}function w(g){if(!g)return"\u2014";try{return new Date(g*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function P(){let g=L.token,h=document.querySelector("[data-ft-token-display]"),u=document.querySelector("[data-ft-status]"),s=document.querySelector('[data-ft-action="copy"]'),e=document.querySelector('[data-ft-action="regen"]'),d=document.querySelector('[data-ft-action="revoke"]'),m=document.querySelector('[data-ft-stat="created"]'),b=document.querySelector('[data-ft-stat="rotated"]'),p=document.getElementById("adminFtCurl");if(h&&(L.plainToken?(h.textContent=L.plainToken,h.classList.add("is-plain")):g&&g.has_token?(h.textContent=(g.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",h.classList.remove("is-plain")):(h.textContent=ServerI18n.t("firetokenNotSetHint"),h.classList.remove("is-plain")),u&&(g&&g.enabled&&g.has_token?(u.textContent=ServerI18n.t("firetokenStatusHealthy"),u.className="admin-ft-status is-good"):g&&g.has_token?(u.textContent=ServerI18n.t("firetokenStatusDisabled"),u.className="admin-ft-status is-warn"):(u.textContent=ServerI18n.t("firetokenStatusUnset"),u.className="admin-ft-status is-muted")),s&&(s.disabled=!L.plainToken),d&&(d.disabled=!(g&&g.has_token)),e&&(e.textContent=g&&g.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),m&&(m.textContent=g?w(g.created_at):"\u2014"),b&&(b.textContent=g?C(g.rotated_at):"\u2014"),p)){let o=L.plainToken?L.plainToken:g&&g.prefix?g.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";p.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${o}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function A(){let g=L.usage24h.map(m=>Number(m)||0),h=g.reduce((m,b)=>m+b,0),u=g.length?Math.max(...g):0,s=document.querySelector('[data-ft-stat="hits"]'),e=document.querySelector('[data-ft-stat="peak"]'),d=document.querySelector("[data-ft-peak-meta]");s&&(s.textContent=h.toLocaleString()),e&&(e.textContent=u.toLocaleString()),d&&(d.textContent=ServerI18n.t("firetokenPeakMeta",{peak:u.toLocaleString()}))}function T(){let g=document.getElementById("adminFtChart24h");if(!g)return;let h=L.usage24h.map(d=>Number(d)||0);if(!h.length){g.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let u=Math.max(...h),s=(L.ceilingPerMin||0)*60,e=u>0?Math.min(100,s/Math.max(u,s)*100):100;g.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${h.map((d,m)=>{let b=u>0?Math.max(2,d/u*100):2;return`<div class="bar ${u>0&&d===u?"is-peak":""}" style="height:${b}%" title="${m.toString().padStart(2,"0")}:00 \u2014 ${d}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(d=>`<span>${String(d).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function I(){let g=document.getElementById("adminFtIps"),h=document.querySelector("[data-ft-ip-count]");if(!g)return;let u=L.ips||[];if(h&&(h.textContent=u.length?`${u.length} IP`:"\u2014"),!u.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let s=u[0]?.ip;g.innerHTML=u.map((e,d)=>{let m=d===0,b=e.source==="web"&&(e.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${m?"is-top":""}">
          <span class="ip">${f(e.ip||"?")}</span>
          ${m?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${b?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${f(e.source||"\u2014")}</span>
          <span class="cnt">${e.count||0} hits</span>
          <span class="when">${C(e.last_seen)}</span>
        </div>`}).join("")}function H(){let g=document.getElementById("adminFtAudit");if(!g)return;let h=L.audit||[];if(!h.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let u={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},s={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};g.innerHTML=h.map(e=>{let d=s[e.kind]||"is-info",m=u[e.kind]||e.kind,b=e.meta||{},p=b.prefix?` \xB7 prefix=${f(b.prefix)}`:b.enabled!=null?` \xB7 enabled=${b.enabled}`:"";return`
        <div class="admin-ft-audit-row ${d}">
          <span class="ts">${w(e.ts)}</span>
          <span class="kind">${f(m)}</span>
          <span class="detail">${p}</span>
        </div>`}).join("")}function S(){let g=document.getElementById("settings-grid");if(!g||document.getElementById(v))return;g.insertAdjacentHTML("beforeend",F());let h=document.getElementById(v);h&&h.addEventListener("click",u=>{let s=u.target.closest("[data-ft-action]");if(!s)return;let e=s.dataset.ftAction;e==="regen"?M():e==="revoke"?B():e==="copy"&&L.plainToken&&window.AdminUtils.copyText(L.plainToken,ServerI18n.t("firetokenToastCopied"))}),L.stopPoll||(L.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(v),intervalMs:l,tick:x}))}document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(v)&&S()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&S()})})()});var zt=we(()=>{(function(){"use strict";let v="sec-about-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},l="Danmu Fire",L="https://github.com/guan4tou2/danmu-desktop",F=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],x=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],W="danmu.about.lastUpdateCheck",R={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function N(){return`
      <div id="${v}" class="admin-about-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("aboutPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("aboutPageNote")}</p>
        </div>

        <div class="admin-about-grid">
          <article class="admin-about-version-card" data-about-version style="grid-column:1 / -1">
            <div class="admin-about-version-glow" aria-hidden="true"></div>
            <div class="admin-about-version-head">
              <div class="admin-about-version-icon">\u25B2</div>
              <div class="admin-about-version-meta">
                <div class="admin-about-version-name">${l}</div>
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
              <a class="admin-about-changelog-more" href="${L}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${F.slice(0,4).map(S=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${f(S.v)}</span>
                  ${S.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${f(S.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${S.notes.slice(0,3).map(g=>`
                    <div class="admin-about-cl-row">
                      <span class="tag tag-${f(g.t)}">${f(g.t.toUpperCase())}</span>
                      <span class="msg">${f(g.l)}</span>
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
                  <span class="n">${f(S.n)}</span>
                  <span class="v">${f(S.v)}</span>
                  <span class="l">${f(S.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function M(S){if(!S||S<0)return"\u2014";let g=Math.floor(S/86400),h=Math.floor(S%86400/3600),u=Math.floor(S%3600/60);return g>0?`${g}d ${h}h`:h>0?`${h}h ${u}m`:`${u}m`}function B(){let S=document.querySelector("[data-about-tag]"),g=document.querySelector("[data-about-build]"),h=document.querySelector("[data-about-uptime]"),u=document.querySelector("[data-about-update]"),s=document.querySelector("[data-about-checked]"),e=document.querySelector("[data-about-env]"),d=document.querySelector("[data-about-ws-path]");if(S&&(S.textContent=`v${R.appVersion}`),g){let m=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";g.textContent=`BUILD \xB7 ${m} \xB7 stable channel`,e&&(e.textContent=m)}if(h){let m=R.serverStartedAt?R.serverTime-R.serverStartedAt:0;h.textContent=M(m)}if(u&&(R.isLatest===!0?u.textContent=ServerI18n.t("aboutIsLatestYes"):R.isLatest===!1?u.textContent=ServerI18n.t("aboutHasNewVersion",{v:R.latestVersion||""}):u.textContent="\u2014",u.style.color=R.isLatest===!0?"var(--hud-lime)":R.isLatest===!1?"var(--hud-amber)":""),s&&(s.textContent=R.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:C(R.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),d){let m=window.DANMU_CONFIG||{};d.textContent=m.wsPath||"/ws"}}function C(S){let g=Number(S)||0;if(!g)return"\u2014";let h=String(g).length>12?g:g*1e3,u=(Date.now()-h)/1e3;return u<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(u)}):u<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(u/60)}):u<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(u/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(u/86400)})}function w(S,g){let h=d=>String(d||"").replace(/^v/i,"").split("-")[0].split(".").map(function(m){return parseInt(m,10)||0}),u=h(S),s=h(g),e=Math.max(u.length,s.length);for(let d=0;d<e;d++){let m=u[d]||0,b=s[d]||0;if(m>b)return!0;if(m<b)return!1}return!1}async function P({silent:S}={}){S||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let g=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!g.ok)throw new Error("HTTP "+g.status);let u=((await g.json()).tag_name||"").replace(/^v/i,"");R.latestVersion=u,R.lastCheckedAt=Date.now(),R.isLatest=!w(u,R.appVersion);try{localStorage.setItem(W,JSON.stringify({ts:R.lastCheckedAt,latest:u,isLatest:R.isLatest}))}catch{}B(),S||window.showToast&&window.showToast(R.isLatest?ServerI18n.t("aboutToastLatest",{v:R.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:u}),!0)}catch(g){S||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:g.message||""}),!1)}}function A(){try{let S=localStorage.getItem(W);if(!S)return;let g=JSON.parse(S);R.latestVersion=g.latest,R.lastCheckedAt=Number(g.ts)||0,R.isLatest=!!g.isLatest}catch{}}async function T(){try{let S=await fetch("/admin/metrics",{credentials:"same-origin"});if(!S.ok)return;let g=await S.json();R.serverStartedAt=Number(g.server_started_at)||0,R.serverTime=Number(g.server_time)||Date.now()/1e3,B()}catch{}}function I(){let S=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",g=R.serverStartedAt?R.serverTime-R.serverStartedAt:0,h=(navigator.userAgent||"").slice(0,200),u=[`${l} v${R.appVersion}`,`Channel: ${S}`,`Uptime: ${M(g)}`,`User-Agent: ${h}`,`URL: ${location.origin}`].join(`
`);navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(u).then(()=>{window.showToast&&window.showToast(ServerI18n.t("aboutToastCopied"),!0)}).catch(()=>{window.showToast&&window.showToast(ServerI18n.t("aboutToastCopyDenied"),!1)}):window.showToast&&window.showToast(ServerI18n.t("aboutToastNoClipboard"),!1)}function H(){let S=document.getElementById("settings-grid");if(!S||document.getElementById(v))return;S.insertAdjacentHTML("beforeend",N()),R.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",A(),B();let g=document.getElementById(v);g&&g.addEventListener("click",function(h){let u=h.target.closest("[data-about-action]");if(!u)return;let s=u.dataset.aboutAction;s==="copy"?I():s==="check-update"?P({silent:!1}):s==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():s==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())}),T(),setInterval(T,3e4)}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&H()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&H()})})()});var Jt=we(()=>{(function(){"use strict";let v="admin-setup-wizard-root",f="danmu.setupWizard.completed",l=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},L=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],F=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function x(o){return o?o.label?o.label:o.labelKey?ServerI18n.t(o.labelKey):o.name||o.id||"\u2014":"\u2014"}function W(o){return o?o.descriptionKey?ServerI18n.t(o.descriptionKey):o.description||"":""}let R={open:!1,step:0,themes:F.slice(),activeTheme:F[0].name,selectedTheme:F[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function N(){R.publicUrl||(R.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{if(!o||!o.url)return;let i=o.url+"/",c="";o.source==="unavailable"&&(c=o.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:o.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(i===R.publicUrl&&c===R.publicUrlWarning)&&(R.publicUrl=i,R.publicUrlWarning=c,R.open&&P())}).catch(()=>{})}function M(){let o=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";o==="setup"&&!R.open?B():o!=="setup"&&R.open&&C({silent:!0})}function B(){R.open=!0,R.step=0,N(),document.body.dataset.setupWizardOpen="1",document.getElementById(v)||(document.body.insertAdjacentHTML("beforeend",w()),u()),e(),T(),P()}function C(o){let i=o&&o.silent;R.open=!1,document.body.dataset.setupWizardOpen="";let c=document.getElementById(v);if(c&&c.remove(),!i&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/dashboard")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function w(){return`
      <div id="${v}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
        <div class="admin-setup-modal">
          <header class="admin-setup-head">
            <div class="admin-setup-brand">
              <div class="admin-setup-brand-name">Danmu Fire</div>
              <!-- \u300CSETUP WIZARD \xB7 v5 YELLOW\u300D\u662F\u5167\u90E8\u7248\u672C\u4EE3\u865F\uFF0C\u5C0D\u7B2C\u4E00\u6B21
                   \u6253\u958B\u9019\u500B\u7522\u54C1\u7684\u4EBA\u6C92\u6709\u4EFB\u4F55\u610F\u7FA9\uFF08\u8A2D\u8A08\u7A3F 14\uFF09\u3002 -->
              <div class="admin-setup-brand-sub">${ServerI18n.t("setupWizardTitle")}</div>
            </div>
            <button type="button" class="admin-setup-close" data-setup-action="close" aria-label="Close wizard">${window.AdminUtils.closeIcon}</button>
          </header>

          <div class="admin-setup-stepbar" data-setup-stepbar>
            ${L.map(function(o,i){return`
                <div class="admin-setup-step" data-step-index="${i}">
                  <span class="bullet">${i+1}</span>
                  <span class="lbl">${l(ServerI18n.t(o.labelKey))}</span>
                </div>
                ${i<L.length-1?'<span class="admin-setup-step-sep"></span>':""}
              `}).join("")}
          </div>

          <div class="admin-setup-content" data-setup-content></div>

          <footer class="admin-setup-foot" data-setup-foot>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="close">${ServerI18n.t("setupWizardSkip")}</button>
            <span class="admin-setup-foot-meta" data-setup-meta>${ServerI18n.t("setupWizardStepMeta",{current:1,total:L.length})}</span>
            <span class="admin-setup-foot-spacer"></span>
            <button type="button" class="admin-ui-action admin-setup-foot-action" data-setup-action="prev" disabled>${ServerI18n.t("setupWizardBack")}</button>
            <button type="button" class="admin-ui-action is-primary admin-setup-foot-action" data-setup-action="next">${ServerI18n.t("setupWizardNext")}</button>
          </footer>
        </div>
      </div>`}function P(){let o=document.getElementById(v);if(!o)return;o.querySelectorAll(".admin-setup-step").forEach(function(y,_){y.classList.toggle("is-done",_<R.step),y.classList.toggle("is-active",_===R.step)}),o.querySelectorAll(".admin-setup-step-sep").forEach(function(y,_){y.classList.toggle("is-done",_<R.step)});let i=o.querySelector("[data-setup-meta]");i&&(i.textContent=ServerI18n.t("setupWizardStepMeta",{current:R.step+1,total:L.length}));let c=o.querySelector('[data-setup-action="prev"]');c&&(c.disabled=R.step===0);let n=o.querySelector('[data-setup-action="next"]');if(n){let y=L[R.step].id;n.textContent=ServerI18n.t("setupWizardNext")}let a=o.querySelector("[data-setup-foot]");a&&(a.hidden=L[R.step].id==="done");let t=o.querySelector("[data-setup-content]");if(!t)return;let r=L[R.step].id;r==="server"?t.innerHTML=A():r==="moderation"?t.innerHTML=I():r==="theme"?t.innerHTML=g():t.innerHTML=h(),s(r)}function A(){let o=R.readiness,i=o?Number(o.overlay_count)||0:null,c=i!==null&&i>0,a=[{ok:!R.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:R.publicUrlWarning||R.publicUrl},{ok:c,unknown:i===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:c?ServerI18n.t("setupWizardReadyDisplayOk",{n:i}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(R.activeTheme||R.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:x(R.themes.filter(function(t){return(t.name||t.id)===(R.selectedTheme||R.activeTheme)})[0]||R.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(t){let r=t.unknown?"is-unknown":t.ok?"is-done":"is-pending",y=t.unknown?"?":t.ok?"\u2713":"!",_='<span class="admin-setup-ready-title">'+l(t.title)+'</span><span class="admin-setup-ready-value">'+l(t.value||"")+"</span>",k=t.goto?'<a class="admin-setup-ready-go" href="'+t.goto+'" data-setup-goto="'+t.goto+'">'+l(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+r+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+y+"</span>"+_+k+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${l(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${l(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${a}</div>
      </div>`}async function T(){try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);let i=await o.json();R.readiness={overlay_count:Number(i.overlay_count)||0,mode:i.mode||""}}catch{R.readiness=null}R.open&&L[R.step].id==="server"&&P()}function I(){let o=R.moderationRules.map(function(i){return`
        <a class="admin-setup-mod-row" href="#/${i.route}" data-setup-goto="#/${i.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${l(ServerI18n.t(i.labelKey))}</span>
            <span class="admin-setup-mod-desc">${l(ServerI18n.t(i.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${l(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${l(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${l(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${o}</div>
      </div>`}let H=["default","neon","retro","cinema"];function S(){let o={};return(R.themes||[]).forEach(function(i){o[i.name||i.id]=i}),H.map(function(i){let c=F.filter(function(a){return a.name===i})[0],n=o[i];return c?{name:i,label:n&&n.label,labelKey:c.labelKey,descriptionKey:c.descriptionKey,colors:c.colors}:n}).filter(Boolean)}function g(){let o=S();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${o.map(function(i){let c=i.name||i.id||"",n=(R.selectedTheme||R.activeTheme)===c,a=(i.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${n?" is-selected":""}" data-setup-theme="${l(c)}">
                ${n?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${a.map(function(t,r){let y=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${l(t)};font-size:${10+r*2}px;text-shadow:0 0 6px ${l(t)}66;">${y[r]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${l(x(i))}</div>
                <div class="admin-setup-theme-sub">${l(W(i))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function h(){let o=(function(){for(let i=0;i<R.themes.length;i+=1){let c=R.themes[i];if((c.name||c.id)===(R.selectedTheme||R.activeTheme))return x(c)}return R.selectedTheme||R.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${l(R.publicUrlWarning||R.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${l(o)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${l(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${l(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function u(){let o=document.getElementById(v);o&&o.addEventListener("click",function(i){if(i.target===o){C();return}let c=i.target.closest("[data-setup-action]");if(c){if(c.dataset.setupAction==="close"){C();return}if(c.dataset.setupAction==="prev"&&R.step>0){R.step-=1,P();return}c.dataset.setupAction==="next"&&m()}})}function s(o){let i=document.getElementById(v);if(i){if(o==="moderation"||o==="done"||o==="server"){if(i.querySelectorAll("[data-setup-goto]").forEach(function(c){c.addEventListener("click",function(){C();let n=c.dataset.setupGoto;n&&(window.location.hash=n)})}),o==="done"){let c=i.querySelector("[data-setup-complete-cta]");c&&c.addEventListener("click",b)}return}if(o==="theme"){i.querySelectorAll("[data-setup-theme]").forEach(function(c){c.addEventListener("click",function(){R.selectedTheme=c.dataset.setupTheme||R.selectedTheme,P()})});return}}}async function e(){try{let o=await fetch("/admin/themes",{credentials:"same-origin"});if(!o.ok)return;let i=await o.json(),c=Array.isArray(i.themes)?i.themes:[];if(!c.length)return;R.themes=c.map(function(n){return{name:n.name||n.id||"",label:n.label||n.display_name||n.name||"",description:n.description||"",colors:n.preview_colors||n.colors||n.palette||F[0].colors}}),R.activeTheme=i.active||R.themes[0]&&R.themes[0].name||R.activeTheme,R.selectedTheme||(R.selectedTheme=R.activeTheme),R.open&&L[R.step].id==="theme"&&P()}catch{}}async function d(){if(!R.selectedTheme||R.selectedTheme===R.activeTheme)return!0;try{let o=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:R.selectedTheme})});if(!o.ok)throw new Error("HTTP "+o.status);return R.activeTheme=R.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function m(){if(!(L[R.step].id==="theme"&&!await d())){if(R.step<L.length-1){R.step+=1,P();return}b()}}function b(){try{localStorage.setItem(f,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),C()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}B()},close:function(){C()},isCompleted:function(){try{return!!localStorage.getItem(f)}catch{return!1}},__setCapabilityForTest:function(){}};function p(){window.addEventListener("hashchange",M),M()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&p()})})()});var Yt=we(()=>{(function(){"use strict";let v="sec-poll-deepdive-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(T){return String(T).replace(/[&<>"']/g,function(I){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[I]})},l={poll:null,refreshTimer:0};function L(){return`
      <div id="${v}" class="admin-pdd-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title" data-pdd-title>${ServerI18n.t("adminRouteTitle_poll-deepdive")}</h2>
          <!-- \u8FD4\u56DE\u9023\u7D50\u5728\u5361\u7247\u9801\u9996\uFF08\u2039 \u6295\u7968\uFF0C\u8A2D\u8A08\u7A3F 08 \xB7 P1\uFF09\u2014\u2014\u9019\u88E1\u518D\u653E\u4E00\u500B
               \u300C\u2190 \u56DE\u6295\u7968\u5217\u8868\u300D\u662F\u540C\u4E00\u4EF6\u4E8B\u8AAA\u5169\u6B21\u3002 -->
          <p class="admin-ui-page-note" data-pdd-note>${ServerI18n.t("pollDeepdivePageNote")}</p>
        </div>

        <div class="admin-pdd-grid" data-pdd-grid>
          <div class="admin-pdd-loading">${ServerI18n.t("pollDeepdiveLoadingText")}</div>
        </div>
      </div>`}function F(T){if(T.innerHTML="",!window.AdminEmpty){T.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let I=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});I.classList.add("lg:col-span-2"),I.dataset.emptyKind="poll-deepdive",T.appendChild(I)}let x=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function W(T){return T?new Date(T*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function R(T){if(!T||T.length<2)return"";let I=Math.max.apply(null,T.map(function(u){return u.n}).concat([1])),H=100,S=32,g=H/(T.length-1),h=T.map(function(u,s){let e=(s*g).toFixed(2),d=(S-u.n/I*(S-2)-1).toFixed(2);return e+","+d});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+H+" "+S+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+h.join(" ")+'" /></svg>'}function N(T){let I=T.state||(T.active?"active":"ended"),H=T.question||"\u2014",S=Array.isArray(T.options)?T.options:[],g=function(c){return Number(c.votes!=null?c.votes:c.count)||0},h=S.reduce(function(c,n){return c+g(n)},0),u=I==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:W(T.ended_at)}),s=(function(){let c=Number(T.started_at)||0;if(!c)return"\u2014";let n=I==="active"?Date.now()/1e3:Number(T.ended_at)||c,a=Math.max(0,Math.floor(n-c));return Math.floor(a/60)+":"+String(a%60).padStart(2,"0")})(),e=Number(window._lastOverlayCount)||0,d=e>0?Math.round(h/e*100)+"%":"\u2014",m=e>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:h,audience:e}):ServerI18n.t("pollDeepdiveParticipationUnknown"),b=(function(){let c=Array.isArray(T.questions)?T.questions:[],n=0;for(let a of c)n+=Number(a.duplicate_attempts)||0;return c.length||(n=Number(T.duplicate_attempts)||0),n})(),p=S.map(function(c,n){let a=g(c),t=h>0?a/h*100:0,r=x[n%x.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${f(c.label||c.text||c.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:n+1}))}</span>
            <span class="votes">${a} \xB7 ${t.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${t.toFixed(2)}%;background:${r}"></div>
          </div>
        </div>`}).join(""),o=Array.isArray(T.vote_timeline)?T.vote_timeline:[],i=o.length>=2?R(o):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${f(H)}</div>
          <div class="admin-pdd-state">${f(u)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${h}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${d}</div><div class="sub">${f(m)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${f(s)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${b}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${S.length?p:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${i}</div>
        </article>
      </div>`}function M(){let T=document.querySelector("[data-pdd-grid]");if(T){if(!l.poll||!l.poll.poll_id){F(T);return}T.innerHTML=N(l.poll)}}async function B(){try{let T=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!T.ok)return;let I=await T.json();l.poll=I,M()}catch{}}function C(){if(!l.poll||!Array.isArray(l.poll.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let T=[["option_label","votes","percentage"]],I=l.poll.options.reduce(function(u,s){return u+(Number(s.votes!=null?s.votes:s.count)||0)},0);l.poll.options.forEach(function(u,s){let e=Number(u.votes!=null?u.votes:u.count)||0,d=I>0?(e/I*100).toFixed(2):"0.00";T.push([u.label||"option_"+(s+1),e,d])});let H=T.map(function(u){return u.map(window.AdminUtils.csvCell).join(",")}).join(`
`),S=new Blob([H],{type:"text/csv;charset=utf-8"}),g=URL.createObjectURL(S),h=document.createElement("a");h.href=g,h.download="poll-"+(l.poll.poll_id||"current")+".csv",document.body.appendChild(h),h.click(),document.body.removeChild(h),setTimeout(function(){URL.revokeObjectURL(g)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function w(){try{let T=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!T.ok)throw new Error("HTTP "+T.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function P(){(document.querySelector(".admin-dash-grid")?.dataset?.activeLeaf||"dashboard")==="poll-deepdive"?(B(),l.refreshTimer||(l.refreshTimer=setInterval(B,5e3))):l.refreshTimer&&(clearInterval(l.refreshTimer),l.refreshTimer=0)}function A(){let T=document.getElementById("settings-grid");if(!T||document.getElementById(v))return;T.insertAdjacentHTML("beforeend",L());let I=document.getElementById(v);I&&I.addEventListener("click",function(H){let S=H.target.closest("[data-pdd-action]");S&&(S.dataset.pddAction==="export-csv"?C():S.dataset.pddAction==="push"&&w())}),B(),P(),window.addEventListener("hashchange",P)}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&A()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&A()})})()});var Qt=we(()=>{(function(){"use strict";let v="admin-message-drawer-root",l=window.AdminUtils&&window.AdminUtils.escapeHtml||function(d){return String(d).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})},L={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},F=null;function x(d){let m=d.detail&&d.detail.entry;m&&(L.open||(F=document.activeElement),L.entry=m,W(),m.data&&m.data.fingerprint&&B(m.data.fingerprint),C(m))}function W(){L.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(v)||(document.body.insertAdjacentHTML("beforeend",w()),P()),A();let d=document.querySelector("#"+v+" .admin-msgd-v4__close")||document.querySelector("#"+v+" button");if(d)try{d.focus({preventScroll:!0})}catch{}}function R(){L.open=!1,document.body.dataset.messageDrawerOpen="";let d=document.getElementById(v);if(d&&d.remove(),F&&typeof F.focus=="function"&&document.contains(F))try{F.focus({preventScroll:!0})}catch{}F=null}function N(d){if(!L.open)return;if(d.key==="Escape"){R();return}let m=document.activeElement,b=m?(m.tagName||"").toLowerCase():"";if(!(m&&(m.isContentEditable||b==="input"||b==="textarea"||b==="select"))){if(d.key==="ArrowLeft"||d.key==="k"){M(-1),d.preventDefault();return}if(d.key==="ArrowRight"||d.key==="j"){M(1),d.preventDefault();return}}}function M(d){if(!L.entry)return;let m=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(m=window.AdminLiveFeed.getEntries()),!m.length)return;let b=m.findIndex(function(i){return i.id===L.entry.id});if(b<0)return;let p=b+-d;if(p<0||p>=m.length){window.showToast&&window.showToast(d<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let o=m[p];L.entry=o,L.fingerprintRecord=null,C(o),A(),o.data&&o.data.fingerprint&&B(o.data.fingerprint)}async function B(d){try{let m=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!m.ok)return;let b=await m.json(),o=(Array.isArray(b.records)?b.records:[]).find(function(i){return i.fingerprint===d});L.fingerprintRecord=o||null,A()}catch{}}function C(d){let m=d.data&&d.data.fingerprint;if(!m){L.sameFpEntries=[];return}let b=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(b=window.AdminLiveFeed.getEntries()),L.sameFpEntries=b.filter(function(p){return(p.data&&p.data.fingerprint||p.fingerprint||"")===m}).slice(0,8)}function w(){return`
      <div id="${v}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function P(){let d=document.getElementById(v);d&&d.addEventListener("click",function(m){let b=m.target.closest("[data-msgd-action]");if(!b)return;m.stopPropagation();let p=b.dataset.msgdAction;p==="close"?R():p==="ban-fp"?g():p==="ban-fp-quick"?S():p==="recall-msg"?u():p==="blacklist-kw"?s():p==="reply"?e():p==="prev"?M(-1):p==="next"&&M(1)})}function A(){let d=document.getElementById(v);if(!d)return;let m=d.querySelector("[data-msgd-body]");m&&(m.innerHTML=T())}function T(){let d=L.entry;if(!d)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let m=d.data||{},b=m.fingerprint||"\u2014",p=b==="\u2014"?"\u2014":b.slice(0,8),o=b==="\u2014"?"\u2014":b.slice(0,12),i=d.ts?I(d.ts):"\u2014",c=m.nickname||ServerI18n.t("msgDrawerAnonymous"),n=L.fingerprintRecord||{},a=Number(n.message_count)||0,t=Number(n.violation_count)||0,r=L.sameFpEntries||[],y=r.length?Math.round(r.reduce((k,D)=>k+((D.data||D).text||"").length,0)/r.length):(m.text||"").length,_=0;for(let k=0;k<b.length;k++)_=_*31+b.charCodeAt(k)&65535;return _=_%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${_})">${l((c||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${l(c)}</div>
          <div class="admin-msgd-v4__fp">fp:${l(o)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${l(i)}</span>
      </div>

      <div class="admin-msgd-v4__body">${l(m.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${a||r.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${y}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${t>0?"warn":"good"}">${t}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${l(m.ip||"\u2014")}<br/>
          UA \xB7 ${l(m.user_agent||m.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${b==="\u2014"?"disabled":""}>${l(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${m.message_id?"":"disabled"}>${l(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function I(d){try{let m=new Date(d),b=String(m.getHours()).padStart(2,"0"),p=String(m.getMinutes()).padStart(2,"0"),o=String(m.getSeconds()).padStart(2,"0");return b+":"+p+":"+o}catch{return"\u2014"}}function H(d){let m;if(typeof d=="number")m=d*1e3;else if(typeof d=="string")m=new Date(d).getTime();else return"\u2014";if(!m)return"\u2014";let b=(Date.now()-m)/1e3;return b<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(b)}):b<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(b/60)}):b<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(b/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(b/86400)})}async function S(d,m,b){let p=L.entry&&L.entry.data&&L.entry.data.fingerprint;if(!p)return;let o=parseInt(m||0,10)||0,i=o>0?await window.AdminModeration.banFingerprint(p,o,d):await window.AdminModeration.callBlock("fingerprint",p,d);if(!i.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:i.error||""}),!1);return}let c=b||(o>0?ServerI18n.t("msgDrawerSecondsLabel",{n:o}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:p.slice(0,8),label:c}),!0),R()}async function g(){let d=L.entry&&L.entry.data||{},m=d.fingerprint||"\u2014";if(m==="\u2014")return;let b=m.slice(0,12),p=d.nickname||ServerI18n.t("msgDrawerAnonymous"),o=0;for(let _=0;_<m.length;_++)o=o*31+m.charCodeAt(_)&65535;o=o%360;let i=document.createElement("div");i.innerHTML=`
      <div class="admin-bancfm-target">
        <span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 ${o})">${l((p||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-bancfm-meta">
          <div class="nick">@${l(p)}</div>
          <div class="fp">fp:${l(b)}</div>
          <div class="ip">IP \xB7 ${l(d.ip||"\u2014")} \xB7 ${l(d.user_agent||d.ua||"\u2014")}</div>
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
      <div class="admin-bancfm-warn">${ServerI18n.t("msgDrawerBanWarn")}</div>`;let c=_=>{i.querySelectorAll(".admin-bancfm-dchip").forEach(k=>k.classList.remove("is-active")),_.classList.add("is-active")};if(i.addEventListener("click",_=>{let k=_.target.closest("[data-ban-duration]");k&&c(k)}),i.addEventListener("keydown",_=>{if(_.key!=="Enter"&&_.key!==" ")return;let k=_.target.closest("[data-ban-duration]");k&&(_.preventDefault(),c(k))}),!window.HudConfirm||!await window.HudConfirm.open({icon:"\u2298",title:ServerI18n.t("msgDrawerBanConfirmTitle"),subtitle:ServerI18n.t("cfmSubBanConfirm"),severity:"danger",body:i,confirmLabel:ServerI18n.t("msgDrawerConfirmBan"),cancelLabel:ServerI18n.t("cancel"),width:480}))return;let a=(i.querySelector("[data-ban-reason]")||{}).value||"",t=i.querySelector(".admin-bancfm-dchip.is-active"),r=t&&parseInt(t.dataset.banDuration||"0",10)||0,y=t?t.textContent.trim():ServerI18n.t("msgDrawerPermanent");return S(a.trim(),r,y)}function h(){}async function u(){let d=L.entry,m=d&&d.data&&d.data.message_id;if(!m)return;if(!(await window.AdminModeration.recall(m)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),R()}async function s(){let d=L.entry&&L.entry.data&&L.entry.data.text;if(!d)return;await window.AdminModeration.blockKeyword(d)&&R()}async function e(){let d=document.querySelector("[data-msgd-reply]"),m=d?d.value.trim():"";if(m)try{let b=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:m})});if(!b.ok)throw new Error("HTTP "+b.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),d&&(d.value="")}catch(b){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:b.message||""}),!1)}}window.AdminMessageDrawer={open:function(d){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:d}}))},close:R},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",x),document.addEventListener("keydown",N))})})()});var Xt=we(()=>{(function(){"use strict";let v="danmu.notifications.read",f="danmu.notifications.archived",l=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})},L={items:[],refreshTimer:0};function F(i){try{let c=localStorage.getItem(i);if(!c)return new Set;let n=JSON.parse(c);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function x(i,c){try{localStorage.setItem(i,JSON.stringify(Array.from(c)))}catch{}}function W(i){let c=F(v);c.add(i),x(v,c)}async function R(){let i=[N().catch(function(){return[]}),C().catch(function(){return[]}),w().catch(function(){return[]}),P().catch(function(){return[]})],n=(await Promise.all(i)).flat();n.sort(function(a,t){return(t.ts||0)-(a.ts||0)}),L.items=n,S(),u()&&g()}async function N(){let i=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!i.ok)return[];let c=await i.json();return(Array.isArray(c.events)?c.events:[]).map(function(a,t){let r=(Number(a.ts)||0)*1e3,y="tok-"+(a.ts||t)+"-"+(a.kind||"x"),_=a.kind||"?",k="info",D=ServerI18n.t("notifTitleFireTokenEvent");if(_==="rotated")k="info",D=ServerI18n.t("notifTitleFireTokenRotated");else if(_==="revoked")k="warn",D=ServerI18n.t("notifTitleFireTokenRevoked");else if(_==="toggled"){let G=a.meta&&a.meta.enabled;k=G?"good":"warn",D=ServerI18n.t("notifTitleFireTokenToggled",{state:G?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:y,sev:k,src:"Fire Token",ts:r,title:D,desc:ServerI18n.t("notifDescEventType",{kind:_})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}function M(i){let c=typeof i=="string"?i:JSON.stringify(i||""),n=5381;for(let a=0;a<c.length;a++)n=(n<<5)+n+c.charCodeAt(a)>>>0;return n.toString(36)}function B(i,c,n){return i+(c.id?String(c.id):n)}async function C(){let i=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!i.ok)return[];let c=await i.json();return(Array.isArray(c.events)?c.events:[]).map(function(a,t){let r=(Number(a.ts)||0)*1e3,y="flt-"+(a.ts||0)+"-"+(a.seq!=null?"s"+a.seq:(a.action||"x")+"-"+M([a.rule_id,a.text_excerpt])),_=a.action||"match";return{id:y,sev:_==="drop"?"warn":"info",src:"Moderation",ts:r,title:ServerI18n.t("notifTitleFilterHit",{action:_}),desc:ServerI18n.t("notifDescFilterHit",{rule:a.rule_id||"?",text:(a.text_excerpt||"").slice(0,60)}),raw:a}})}async function w(){let i=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!i.ok)return[];let c=await i.json();return(Array.isArray(c.events)?c.events:[]).map(function(a,t){let r=(Number(a.ts)||0)*1e3,y=String(a.kind||"?");return{id:B("wh-",a,(a.ts||0)+"-"+y+"-"+M([a.actor,a.meta])),sev:y==="unregister"?"warn":"info",src:"Webhooks",ts:r,title:ServerI18n.t("notifTitleWebhookEvent",{kind:y}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:a.actor||"system"})+(a.meta?" \xB7 "+JSON.stringify(a.meta):""),raw:a}})}async function P(){let i=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!i.ok)return[];let c=await i.json(),n=Array.isArray(c.events)?c.events:[],a=new Set(["auth","broadcast","system","session","sessions"]);return n.filter(function(t){return a.has(String(t.source||""))?!(String(t.source)==="auth"&&(t.kind==="login"||t.kind==="logout")):!1}).map(function(t){let r=(Number(t.ts)||0)*1e3,y=String(t.kind||"?");return{id:B("sys-",t,(t.ts||0)+"-"+(t.source||"x")+"-"+y+"-"+M([t.actor,t.meta])),sev:y==="login_failed"?"warn":"info",src:"System",ts:r,title:ServerI18n.t("notifTitleSystemEvent",{kind:y}),desc:ServerI18n.t("notifDescSystemEvent",{source:t.source||"?",actor:t.actor||"system"}),raw:t}})}let A="admin-notif-panel",T={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function I(i){let c=T[i];return c?ServerI18n.t(c.key):i}function H(){let i=F(v),c=F(f);return L.items.filter(n=>!i.has(n.id)&&!c.has(n.id))}function S(){let i=document.querySelector("[data-notif-badge]");if(!i)return;let c=H().length;i.textContent=c>99?"99+":String(c),i.hidden=c===0}function g(){let i=document.getElementById(A);if(!i)return;let c=H().slice(0,20),n=c.length?c.map(a=>{let t=T[a.src];return'<li class="admin-notif__item" data-sev="'+l(a.sev)+'"><div class="admin-notif__text">'+l(a.title)+'</div><div class="admin-notif__meta">'+l(I(a.src))+" \xB7 "+l(h(a.ts))+"</div>"+(t?'<button type="button" class="admin-notif__action" data-notif-go="'+l(t.hash)+'" data-notif-id="'+l(a.id)+'">'+l(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+l(ServerI18n.t("notifEmpty"))+"</li>";i.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+l(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+l(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+n+"</ul>"}function h(i){if(!i)return"\u2014";let c=(Date.now()-i)/1e3;return c<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(c)}):c<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(c/60)}):c<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(c/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(c/86400)})}function u(){let i=document.getElementById(A);return!!i&&!i.hidden}function s(){let i=document.getElementById(A);i&&(g(),i.hidden=!1,L.refreshTimer||(L.refreshTimer=setInterval(R,3e4)))}function e(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&s()}function d(){let i=document.getElementById(A);i&&(i.hidden=!0),L.refreshTimer&&(clearInterval(L.refreshTimer),L.refreshTimer=0)}function m(){u()?d():s()}function b(){let i=document.querySelector(".admin-dash-topbar-actions");if(!i||document.getElementById("admin-notif-bell"))return;let c=document.createElement("button");if(c.id="admin-notif-bell",c.type="button",c.className="admin-dash-search is-icon-only admin-notif-bell",c.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),c.title=ServerI18n.t("adminRouteTitle_notifications"),c.innerHTML='<span aria-hidden="true">\u25CD</span><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',i.insertBefore(c,i.firstChild),!document.getElementById(A)){let n=document.createElement("div");n.id=A,n.className="admin-notif",n.setAttribute("role","dialog"),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.hidden=!0,document.body.appendChild(n)}S(),e()}function p(){document.addEventListener("click",i=>{if(i.target.closest("#admin-notif-bell")){i.preventDefault(),m();return}let c=i.target.closest("[data-notif-go]");if(c){W(c.dataset.notifId),d(),location.hash=c.dataset.notifGo,S();return}if(i.target.closest("[data-notif-readall]")){H().forEach(n=>W(n.id)),g(),S();return}u()&&!i.target.closest("#"+A)&&d()}),document.addEventListener("keydown",i=>{i.key==="Escape"&&u()&&d()}),window.addEventListener("hashchange",e),e()}function o(){b(),R()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(b).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),p(),o()})})()});var Zt=we(()=>{(function(){"use strict";let v="sec-audit-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},l={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},L={events:[],filterActor:"all",filterSeverity:"all",refreshTimer:0};function F(){return`
      <div id="${v}" class="admin-audit-page hud-page-stack lg:col-span-2">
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
      </div>`}function x(e){if(!e)return"\u2014";try{let d=new Date(Number(e)*1e3),m=String(d.getHours()).padStart(2,"0"),b=String(d.getMinutes()).padStart(2,"0"),p=String(d.getSeconds()).padStart(2,"0");return`${m}:${b}:${p}`}catch{return"\u2014"}}function W(e){let d=String(e.action||e.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(d)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(d)?"warn":"info"}function R(e){return e==="danger"?"var(--hud-crimson, #f87171)":e==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function N(e){return L.filterActor==="all"||String(e.actor||"").toLowerCase()===L.filterActor}function M(e){return L.filterSeverity==="all"||W(e)===L.filterSeverity}function B(){return L.events.filter(function(e){return N(e)&&M(e)})}function C(e){let d=e&&e.meta&&typeof e.meta=="object"?e.meta:{};return d.target||d.keyword||d.fp||d.fingerprint||d.name||d.mode||d.session||d.hook_id||e.target||""}function w(e,d){let m=e!=null,b=d!=null;if(!m&&!b)return"";let p=m?f(JSON.stringify(e)):"",o=b?f(JSON.stringify(d)):"";return m?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${p}</span> \u2192 <span class="admin-audit-diff-a">${o}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${o}</span></span>`}function P(e){let d=e&&e.meta&&typeof e.meta=="object"?e.meta:{},m=[];e.detail&&m.push(`<span>${f(String(e.detail))}</span>`);let b=w(e.before,e.after);b&&m.push(b);let p=Object.assign({},d);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(i){delete p[i]}),Object.keys(p).length&&m.push(`<code class="admin-ui-code admin-audit-meta-extra">${f(JSON.stringify(p))}</code>`),!m.length){let i=l[e.source]&&l[e.source].label||e.source||"system";m.push(`<span>${f(String(i))}</span>`)}return m.join(" ")}function A(e){return e==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":e==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function T(){let e=document.querySelector("[data-audit-rows]");if(!e)return;let d=B();if(!d.length){e.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}e.innerHTML=d.map(function(m){let b=W(m),p=R(b),o=String(m.actor||"system"),i=C(m);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${b}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${f(x(m.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${p};box-shadow:0 0 6px ${p}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${A(o)}">${f(o)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${f(String(m.action||m.kind||"\u2014"))}</span>
              ${i?`<span class="admin-ui-target admin-audit-target">\u2192 ${f(String(i))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${P(m)}</div>
          </div>
        </div>`}).join("")}function I(){let e=document.querySelector("[data-audit-summary]");if(!e)return;let d=B().length,m=L.filterActor==="all"?ServerI18n.t("auditAllRoles"):L.filterActor,b=L.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):L.filterSeverity.toUpperCase();e.textContent=ServerI18n.t("auditSummaryLine",{n:d,actor:m,sev:b})}function H(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(e){e.classList.toggle("is-active",e.dataset.auditActorFilter===L.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(e){e.classList.toggle("is-active",e.dataset.auditSeverityFilter===L.filterSeverity)})}async function S(){try{let e=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!e.ok)return;let d=await e.json(),m=Array.isArray(d.events)?d.events.slice():[];m.sort(function(b,p){return Number(p.ts||0)-Number(b.ts||0)}),L.events=m,H(),T(),I()}catch{}}function g(){let e=B();if(!e.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let d=new Blob([JSON.stringify(e,null,2)],{type:"application/json;charset=utf-8"}),m=URL.createObjectURL(d),b=document.createElement("a");b.href=m,b.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(b),b.click(),document.body.removeChild(b),setTimeout(function(){URL.revokeObjectURL(m)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:e.length}),!0)}function h(){let e=document.getElementById(v);e&&e.addEventListener("click",function(d){let m=d.target.closest("[data-audit-actor-filter]");if(m){L.filterActor=m.dataset.auditActorFilter||"all",H(),T(),I();return}let b=d.target.closest("[data-audit-severity-filter]");if(b){let p=b.dataset.auditSeverityFilter||"all";L.filterSeverity=L.filterSeverity===p?"all":p,H(),T(),I();return}if(d.target.closest("[data-audit-export]")){g();return}d.target.closest("[data-audit-refresh]")&&S()})}function u(){(document.querySelector(".admin-dash-grid")?.dataset?.activeLeaf||"dashboard")==="audit"?(S(),L.refreshTimer||(L.refreshTimer=setInterval(S,3e4))):L.refreshTimer&&(clearInterval(L.refreshTimer),L.refreshTimer=0)}function s(){let e=document.getElementById("settings-grid");!e||document.getElementById(v)||(e.insertAdjacentHTML("beforeend",F()),h(),S(),u(),window.addEventListener("hashchange",u))}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&s()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&s()})})()});var en=we(()=>{(function(){"use strict";let v="sec-audience-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},l=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],L=20,F={records:[],filter:"all",shown:L,search:"",sort:"msgs",refreshTimer:0,selectedFp:null,detailMessages:[],detailLoading:!1};function x(a){if(!a)return l[0];let t=0;for(let r=0;r<a.length;r++)t=t*31+a.charCodeAt(r)>>>0;return l[t%l.length]}function W(a){if(!a)return"\u2014";let t=typeof a=="number"?a*1e3:new Date(a).getTime();if(!t)return"\u2014";let r=Math.max(0,(Date.now()-t)/1e3);return r<60?Math.floor(r)+"s":r<3600?Math.floor(r/60)+"m":r<86400?Math.floor(r/3600)+"h":Math.floor(r/86400)+"d"}function R(a){return a==="blocked"||a==="high"?"is-danger":a==="mid"?"is-warn":"is-success"}function N(){return`
      <div id="${v}" class="admin-audience-page hud-page-stack lg:col-span-2">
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
      </div>`}function M(){let a=F.search.trim().toLowerCase(),t=F.records.slice();return a&&(t=t.filter(function(r){return String(r.nickname||"").toLowerCase().indexOf(a)!==-1||String(r.hash||"").toLowerCase().indexOf(a)!==-1})),t.sort(function(r,y){return F.sort==="last_seen"?(Number(y.last_seen)||0)-(Number(r.last_seen)||0):(Number(y.msgs)||0)-(Number(r.msgs)||0)}),F.filter==="all"?t:F.filter==="flagged"?t.filter(function(r){return r.state==="flagged"||r.state==="blocked"}):F.filter==="extension"?t.filter(function(r){return r.fingerprint&&(r.fingerprint.indexOf("slido")===0||r.fingerprint.indexOf("ext_")===0)}):t}function B(){let a=document.querySelector("[data-aud-stats]");if(!a)return;let t=F.records,r=t.length,y=t.filter(function(G){return G.state==="flagged"}).length,_=t.filter(function(G){return G.state==="blocked"}).length,k=t.reduce(function(G,z){return G+(Number(z.msgs)||0)},0),D=t.filter(function(G){let z=G.last_seen;if(!z)return!1;let E=typeof z=="number"?z*1e3:new Date(z).getTime();return(Date.now()-E)/1e3<300}).length;a.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${r}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${D}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${k}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${y}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${_}</div></div>`}function C(){let a=document.querySelector("[data-aud-filters]");if(!a)return;let t=F.records.length,r=F.records.filter(function(y){return y.state==="flagged"||y.state==="blocked"}).length;a.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:t})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:r})}</button>`}let w="__anon__";function P(a){let t=(a.nickname||"").trim();return!t||t==="\u533F\u540D"}function A(a){let t=a.hash||a.fingerprint||"";return t?t.length>9?t.slice(0,4)+"\u2026"+t.slice(-4):t:"\u2014"}function T(){let a=[],t=[];return M().forEach(function(r){P(r)?t.push(r):a.push(r)}),t.length&&a.push({_anonGroup:!0,_count:t.length,fingerprint:w,msgs:t.reduce(function(r,y){return r+(Number(y.msgs)||0)},0),blocked:t.reduce(function(r,y){return r+(Number(y.blocked)||0)},0),last_seen:Math.max.apply(null,t.map(function(r){return r.last_seen||0})),state:t.some(function(r){return r.state==="blocked"})?"blocked":"active"}),a}function I(){let a=document.querySelector("[data-aud-list]"),t=document.querySelector("[data-aud-summary]");if(!a)return;let r=T(),y=Math.min(r.length,F.shown);if(t&&(t.textContent=ServerI18n.t("audienceShownOfTotal",{n:y,total:r.length})),r.length===0){a.innerHTML="";let G=window.AdminEmpty.render("audience");G.dataset.emptyKind="audience",a.appendChild(G);return}let _=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,k=r.slice(0,y).map(function(G){let z=G.fingerprint||"\u2014",E=G.state==="blocked",O=G._anonGroup?ServerI18n.t("audienceAnonymous"):(G.nickname||"").trim(),$=G._anonGroup?"?":O.slice(0,1),q=x(z);return`
        <div class="admin-aud-row${F.selectedFp===z?" is-selected":""}" data-aud-row data-aud-fp="${f(z)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${q}">${f($)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${f(O)}</span>
            ${G._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:G._count})}</span>`:""}
            ${E&&!G._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${G._anonGroup?"\u2014":f(A(G))}</span>
          <span class="col col-msgs">${Number(G.msgs)||0}</span>
          <span class="col col-blocked">${Number(G.blocked)||0}</span>
          <span class="col col-seen">${f(W(G.last_seen))}</span>
          <span class="col col-actions">
            ${G._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${f(z)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),D=r.length>y?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";a.innerHTML=_+k+D}function H(a){return a&&F.records.find(function(t){return t.fingerprint===a})||null}function S(a){if(!a)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let t=[],r=Number(a.msgs)||0,y=a.fingerprint||"";a.state==="blocked"&&t.push(ServerI18n.t("audienceRuleBlocked")),a.state==="flagged"&&t.push(ServerI18n.t("audienceRuleFlagged")),r>=25?t.push(ServerI18n.t("audienceRuleMsgOver",{n:r})):r>=15&&t.push(ServerI18n.t("audienceRuleMsgNear",{n:r}));let _=F.records.filter(function(z){return z.ip&&a.ip&&z.ip===a.ip}).length;_>=3&&t.push(ServerI18n.t("audienceRuleSameIp",{n:_})),(y.indexOf("slido")===0||y.indexOf("ext_")===0)&&t.push(ServerI18n.t("audienceRuleBridge")),(a.nickname==="\u533F\u540D"||!a.nickname)&&t.push(ServerI18n.t("audienceRuleNoNick"));let k="normal",D="var(--hud-lime)",G="NORMAL";return a.state==="blocked"?(k="blocked",D="var(--hud-crimson)",G="BLOCKED"):a.state==="flagged"||r>=25?(k="high",D="var(--hud-crimson)",G="HIGH RISK"):(r>=15||_>=3)&&(k="mid",D="var(--hud-amber)",G="MID"),{level:k,color:D,label:G,rules:t}}async function g(a){F.detailLoading=!0;try{let t=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!t.ok){F.detailMessages=[];return}let r=await t.json(),y=Array.isArray(r.records)?r.records:[],_=Date.now()-300*1e3;F.detailMessages=y.filter(function(k){return(k.fingerprint||"")!==a?!1:(k.timestamp?new Date(k.timestamp).getTime():0)>=_}).slice(0,8)}catch{F.detailMessages=[]}finally{F.detailLoading=!1}}function h(){let a=document.querySelector("[data-aud-detail]");if(!a)return;let t=F.selectedFp;if(!t){a.hidden=!0,a.innerHTML="";return}let r=H(t);if(!r){F.selectedFp=null,a.hidden=!0;return}a.hidden=!1;let y=S(r);a.dataset.riskLevel=y.level;let _=x(t),k=!r.nickname||r.nickname==="\u533F\u540D",D=k?ServerI18n.t("audienceAnonymous"):r.nickname,G=k?"?":D.slice(0,1),z="fp:"+(t||"").slice(0,8),E=y.rules.length?y.rules.map(function($){return"<li>"+f($)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",O="";F.detailLoading?O='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":F.detailMessages.length===0?O='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":O=F.detailMessages.map(function($){let q=$.muted?"MASKED":$.banned?"BLOCKED":"SHOWN",Y=$.muted?"var(--hud-amber)":$.banned?"var(--hud-crimson)":"var(--hud-lime)",V=$.timestamp?new Date($.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+f(V)+'</span><span class="m">'+f($.text||"")+'</span><span class="s" style="color:'+Y+'">'+q+"</span></div>"}).join(""),a.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+R(y.level)+'">'+f(y.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+_+'">'+f(G)+'</span><div><div class="nick">'+f(D)+'</div><div class="fp">'+f(z)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+y.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:y.rules.length})+"</div><ul>"+E+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+O+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+f(t)+'">'+ServerI18n.t("audienceActionBanFp")+'</button><button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="detail-mask" data-aud-fp="'+f(t)+'">'+ServerI18n.t("audienceActionMask")+"</button>"+(r.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+f(t)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+f(t)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+f(t)+'" data-aud-flagged="'+(r.is_flagged?"true":"false")+'">'+(r.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+f(t)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function u(a){F.selectedFp=a,F.detailMessages=[],h(),g(a).then(h)}async function s(){try{let a=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!a.ok)return;let t=await a.json();F.records=Array.isArray(t.entries)?t.entries:[],F.serverStats=t&&t.stats||null,B(),C(),I(),F.selectedFp&&h()}catch{}}async function e(a,t,r){if(a)try{let y=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a,flagged:!!t,note:r||""})});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(t?ServerI18n.t("audienceToastFlagged",{fp:a.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:a.slice(0,8)}),!0),s()}catch(y){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:y.message||""}),!1)}}async function d(a,t){if(!a||a==="\u2014")return;let r=t??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:a.slice(0,8)}),"")||"");if(r!==null)try{let y=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a,reason:r})});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:a.slice(0,8)}),!0),s()}catch(y){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:y.message||""}),!1)}}async function m(a){if(!(!a||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+f(a.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let r=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),s()}catch(r){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:r.message||""}),!1)}}async function b(a){if(!(!a||a==="\u2014"))try{let t=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",pattern:a,action:"block",priority:0,enabled:!0})});if(!t.ok)throw new Error("HTTP "+t.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastMasked",{fp:a.slice(0,8)}),!0),s()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastMaskFailed",{msg:t.message||""}),!1)}}async function p(a){if(!(!a||a==="\u2014"))try{let t=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let r=await t.json(),_=(Array.isArray(r.rules)?r.rules:[]).filter(function(D){return D&&D.type==="fingerprint"&&D.pattern===a});if(_.length===0){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let k=0;for(let D of _)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:D.rule_id||D.id})}).catch(function(){return{ok:!1}})).ok&&(k+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:k,fp:a.slice(0,8)}),!0),s()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:t.message||""}),!1)}}async function o(a){if(!(!a||a==="\u2014"||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("audienceBanTitle"),subtitle:ServerI18n.t("cfmSubBanFp"),severity:"danger",body:ServerI18n.t("audienceBanBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+f(a.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceBanConfirm")})))try{let r=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",value:a})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastBanned",{fp:a.slice(0,8)}),!0),s()}catch(r){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:r.message||""}),!1)}}function i(){let a=document.getElementById(v);a&&(a.addEventListener("input",function(t){let r=t.target.closest("[data-aud-search]");r&&(F.search=r.value||"",F.shown=L,I())}),a.addEventListener("change",function(t){let r=t.target.closest("[data-aud-sort]");r&&(F.sort=r.value,I())}),a.addEventListener("click",function(t){let r=t.target.closest("[data-aud-filter]");if(r){F.filter=r.dataset.audFilter,F.shown=L,C(),I();return}let y=t.target.closest("[data-aud-action='ban']");if(y){t.stopPropagation(),o(y.dataset.audFp);return}if(t.target.closest("[data-aud-action='refresh']")){s();return}if(t.target.closest("[data-aud-action='more']")){F.shown+=L,I();return}if(t.target.closest("[data-aud-action='close-detail']")){F.selectedFp=null,h();return}let G=t.target.closest("[data-aud-action='detail-ban']");if(G){o(G.dataset.audFp);return}let z=t.target.closest("[data-aud-action='detail-mask']");if(z){b(z.dataset.audFp);return}let E=t.target.closest("[data-aud-action='detail-safe']");if(E){p(E.dataset.audFp);return}let O=t.target.closest("[data-aud-action='flag']");if(O){t.stopPropagation(),e(O.dataset.audFp,O.dataset.audFlagged!=="true");return}let $=t.target.closest("[data-aud-action='kick']");if($){t.stopPropagation(),d($.dataset.audFp);return}let q=t.target.closest("[data-aud-action='unkick']");if(q){t.stopPropagation(),m(q.dataset.audFp);return}let Y=t.target.closest("[data-aud-row]");if(!(Y&&Y.dataset.audFp===w)&&Y&&!t.target.closest("button")){u(Y.dataset.audFp);return}}))}function c(){(document.querySelector(".admin-dash-grid")?.dataset?.activeLeaf||"dashboard")==="audience"?(s(),F.refreshTimer||(F.refreshTimer=setInterval(s,15e3))):F.refreshTimer&&(clearInterval(F.refreshTimer),F.refreshTimer=0)}function n(){let a=document.getElementById("settings-grid");!a||document.getElementById(v)||(a.insertAdjacentHTML("beforeend",N()),i(),s(),c(),window.addEventListener("hashchange",c))}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&n()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&n()})})()});var tn=we(()=>{(function(){"use strict";let v=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],f={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},l=2500,L=0,F=0,x=null;function W(){if(x)return x;let C=document.createElement("div");return C.className="admin-konami-hud",C.setAttribute("aria-hidden","true"),C.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(C),x=C,C}function R(){if(L===0){x&&x.classList.remove("is-on");return}let C=W();C.classList.add("is-on");let w=C.querySelector(".admin-konami-hud-keys");w&&(w.innerHTML=v.map((A,T)=>`<span class="admin-konami-hud-key ${T<L?"is-filled":""}">${f[A]}</span>`).join(""));let P=C.querySelector(".admin-konami-hud-progress");if(P){let A=Math.round(L/v.length*100);P.style.width=A+"%"}}function N(C){L=0,F&&(clearTimeout(F),F=0),C||R()}function M(){F&&clearTimeout(F),F=setTimeout(()=>N(),l)}async function B(){try{let C=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!C.ok)throw new Error("HTTP "+C.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(C){console.warn("[konami] trigger failed:",C&&C.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",C=>{let w=C.target;if(w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA"||w.isContentEditable))return;let P=v[L];if(!(C.key===P||P==="b"&&C.key.toLowerCase()==="b"||P==="a"&&C.key.toLowerCase()==="a")){L=C.key===v[0]?1:0,R(),L>0?M():F&&(clearTimeout(F),F=0);return}if(L++,R(),L>=v.length){N(!0),B();return}M()}),window.AdminKonami={trigger:B}})()});var nn=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;function f(b){return b==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:b==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:b==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function l(){let b=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,p=b?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
              <div class="hud-table-head" style="grid-template-columns: 2fr 1.2fr 1fr 90px 80px 96px;">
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
                ${b?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${v(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${p}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${b?`
            <div class="admin-ui-card admin-fonts-upload-card" id="adminFontDropWrap" style="margin-top:12px">
              <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("fontsUploadCustomLabel")}</div>
              <div
                id="adminFontDrop"
                class="admin-fonts-drop"
                role="button"
                tabindex="0"
                aria-label="${v(ServerI18n.t("uploadFont"))}"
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
                <span class="admin-v3-card-kicker" style="margin:0"><span id="fontsPreviewFamily">Noto Sans TC</span></span>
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
                <span class="admin-v3-card-kicker" style="margin:0">${ServerI18n.t("fontsSecSubsetting")}</span>
              </div>
              <div style="padding:16px">
                <div style="font-size:13px;line-height:1.7;color:var(--color-text-strong)">${ServerI18n.t("fontsSubsetHowto")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}var L=null,F=[];function x(b,p){var o=document.getElementById("adminFontEmptyStateHost");if(!o)return;if((b||[]).some(n=>n.type==="uploaded")){o.innerHTML="";return}o.innerHTML="";var c=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:p?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var n=document.getElementById("adminFontFileInput");n&&n.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});c.dataset.emptyKind="fonts",o.appendChild(c)}function W(b,p){let o=b.weight||"\u2014",i=b.sizeLabel||"\u2014",c=b.foundry||(b.type==="system"?"System":b.type==="default"?"Google / Noto":"Uploaded"),n=b.format||"\u2014",a=b.status||b.type,t=`font-family: "${v(b.name)}", sans-serif;`,r=f(a),y=[];if(p){if(a!=="default"&&y.push(`<button class="admin-font-default-btn hud-effect-chip" data-name="${v(b.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),a!=="default"){let _=a==="enabled"||a==="system",k=_?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");y.push(`<button class="admin-font-toggle-btn hud-effect-chip" data-name="${v(b.name)}" data-enabled="${_?"true":"false"}">${k}</button>`)}b.type==="uploaded"&&(y.push(`<button class="admin-font-subset-btn hud-effect-chip" data-name="${v(b.name)}" title="${v(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),y.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${v(b.name)}">${v(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" style="grid-template-columns: 2fr 1.2fr 1fr 90px 80px 96px;" data-font="${v(b.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${t}" class="truncate">${v(b.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(y.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${y.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${v(c)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${v(o)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${v(i)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${v(n)}</span><div style="text-align:right">${r}</div></div>`}let R=null,N={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function M(){if(R)return R;try{let b=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return b.ok?(R=(await b.json()).presets||{},R):{}}catch{return{}}}function B(b){return!b||!Number.isFinite(b)?"\u2014":b<1024?b+" B":b<1024*1024?(b/1024).toFixed(1)+" KB":(b/(1024*1024)).toFixed(2)+" MB"}async function C(b){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let p=await M();if(!Object.keys(p).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let o=new Set(["cjk_common","latin"]),i="",c=document.createElement("div");c.className="admin-font-subset-modal-body";let n=()=>{let r=Object.keys(p).map(_=>{let k=N[_]||{label:_,glyphs:"\u2014",estSize:"\u2014"},D=k.labelKey?ServerI18n.t(k.labelKey):k.label,G=o.has(_);return`
          <label class="admin-font-subset-chip${G?" is-active":""}" data-subset-preset="${_}">
            <span class="admin-font-subset-chip-check">${G?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${v(D)}</span>
            <span class="admin-font-subset-chip-range">${v(p[_])}</span>
            <span class="admin-font-subset-chip-meta">${k.glyphs} glyphs \xB7 ${k.estSize}</span>
          </label>`}).join("");c.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${v(b)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${r}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${v(i)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,c.querySelectorAll("[data-subset-preset]").forEach(_=>{_.addEventListener("click",k=>{k.preventDefault();let D=_.dataset.subsetPreset;o.has(D)?o.delete(D):o.add(D),n()})});let y=c.querySelector("[data-subset-custom]");y&&y.addEventListener("input",()=>{i=y.value})};if(n(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:c,width:540}))return;let t=[];if(o.forEach(r=>{p[r]&&t.push(p[r])}),i.trim()&&t.push(i.trim()),!t.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await w(b,t.join(","))}async function w(b,p){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:b}),!0);let o=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(b)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:p})}),i=await o.json().catch(()=>({}));if(o.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!o.ok){window.showToast?.(i.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:o.status}),!1);return}let c=i.saved_bytes||0,n=Math.round((i.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:b,before:B(i.original_size),after:B(i.new_size),pct:n}),!0),T()}catch(o){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:o.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function P(b){try{let p=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:b})});if(!p.ok)throw new Error("HTTP "+p.status);L=b,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:b}),!0),T()}catch(p){console.error("[admin-fonts] set default failed:",p),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function A(b,p){try{let o=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(b)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!p})});if(!o.ok)throw new Error("HTTP "+o.status);window.showToast(ServerI18n.t(p?"fontsToggleOffToast":"fontsToggleOnToast",{name:b}),!0),T()}catch(o){console.error("[admin-fonts] toggle failed:",o),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function T(){var b=document.getElementById("adminFontList");if(!b)return;let p=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var o=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!o.ok)throw new Error("HTTP "+o.status);var i=await o.json(),c=i.fonts||[];if(F=c,window.AdminTabs?.setTabCount?.("assets","fonts",c.length||""),x(c,p),c.length===0){b.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,h(c);return}b.innerHTML=c.map(n=>W(n,p)).join(""),h(c),u()}catch(n){console.error("[admin-fonts] fetch failed:",n),b.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,x([],p)}}async function I(b){try{let p=await b.slice(0,4).arrayBuffer(),o=new Uint8Array(p);return o[0]===0&&o[1]===1&&o[2]===0&&o[3]===0?"TTF":o[0]===79&&o[1]===84&&o[2]===84&&o[3]===79?"OTF":o[0]===119&&o[1]===79&&o[2]===70&&o[3]===50?"WOFF2":o[0]===116&&o[1]===114&&o[2]===117&&o[3]===101?"TTF":o[0]===116&&o[1]===116&&o[2]===99&&o[3]===102?"TTC":null}catch{return null}}function H(b,p){let o=document.getElementById("adminFontDropStatus");if(o){if(!b){o.textContent="",o.hidden=!0,o.classList.remove("is-good","is-bad");return}o.hidden=!1,o.textContent=b,o.classList.toggle("is-good",p==="good"),o.classList.toggle("is-bad",p==="bad")}}function S(b){let p=document.getElementById("adminFontUploadError");if(!p)return;if(!b){p.hidden=!0,p.innerHTML="";return}p.hidden=!1,p.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${v(b)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let o=p.querySelector("[data-font-error-retry]");o&&o.addEventListener("click",function(){let i=document.getElementById("adminFontFileInput");i&&i.click()})}async function g(b){if(!b)return;S("");let p=b.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(p)){window.showToast(ServerI18n.t("invalidFileType"),!1),H(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),S(ServerI18n.t("fontsExtNotSupportedFull"));return}if(b.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),H(ServerI18n.t("fontsFileTooLarge"),"bad"),S(ServerI18n.t("fontsFileTooLargeFull"));return}let o=await I(b);if(!o){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),H(ServerI18n.t("fontsMagicInvalid"),"bad"),S(ServerI18n.t("fontsMagicValidationFailed"));return}H(ServerI18n.t("fontsUploadValidated",{magic:o,size:(b.size/1024).toFixed(1)}),"good");try{var i=new FormData;i.append("fontfile",b);var c=await window.csrfFetch("/admin/upload_font",{method:"POST",body:i}),n=await c.json();c.ok?(window.showToast(n.message||ServerI18n.t("fontUploadFallback")),H(ServerI18n.t("fontsUploadedStatus",{filename:b.name}),"good"),S(""),await T()):(window.showToast(n.error||ServerI18n.t("uploadFailed"),!1),H(n.error||ServerI18n.t("uploadFailed"),"bad"),S(n.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(a){console.error("[admin-fonts] upload error:",a),window.showToast(ServerI18n.t("uploadNetworkError"),!1),H(ServerI18n.t("fontsNetworkErrorShort"),"bad"),S(ServerI18n.t("fontsNetworkDisconnected"))}}function h(b){let p=document.getElementById("fontsTotalSize");p&&(p.textContent=ServerI18n.t("fontsTotalCount",{n:b.length}))}function u(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(b=>{b.addEventListener("click",p=>{if(p.target.closest(".admin-font-delete-btn"))return;let o=b.dataset.font,i=document.getElementById("fontsPreviewFamily"),c=document.getElementById("fontsPreviewHeadline"),n=document.getElementById("fontsPreviewLatin"),a=document.getElementById("fontsPreviewCJK");i&&(i.textContent=o);let t=`"${o}", sans-serif`;c&&(c.style.fontFamily=t),n&&(n.style.fontFamily=t),a&&(a.style.fontFamily=t)})})}async function s(){var b=document.getElementById("adminFontFileInput");if(b){var p=b.files&&b.files[0];if(!p){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await g(p),b.value=""}}function e(){let b=document.getElementById("adminFontDrop"),p=document.getElementById("adminFontFileInput");!b||!p||(b.addEventListener("click",o=>{o.target!==p&&p.click()}),b.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),p.click())}),["dragenter","dragover"].forEach(o=>{b.addEventListener(o,i=>{i.preventDefault(),i.stopPropagation(),b.classList.add("is-drag")})}),["dragleave","drop"].forEach(o=>{b.addEventListener(o,i=>{i.preventDefault(),i.stopPropagation(),b.classList.remove("is-drag")})}),b.addEventListener("drop",async o=>{let i=o.dataTransfer&&o.dataTransfer.files;i&&i[0]&&await g(i[0])}))}async function d(b){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",b),confirmLabel:ServerI18n.t("deleteBtn")}))try{var o=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(b),{method:"DELETE"}),i=await o.json();o.ok?(window.showToast(i.message||ServerI18n.t("fontDeleteFallback")),await T()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(c){console.error("[admin-fonts] delete error:",c),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function m(){var b=document.getElementById("settings-grid");if(b){b.insertAdjacentHTML("beforeend",l());var p=document.getElementById("adminFontFileInput");p&&p.addEventListener("change",s),e();var o=document.getElementById("adminFontList");o&&o.addEventListener("click",function(i){var c=i.target.closest(".admin-font-delete-btn");if(c){i.stopPropagation(),d(c.dataset.name);return}var n=i.target.closest(".admin-font-default-btn");if(n){i.stopPropagation(),P(n.dataset.name);return}var a=i.target.closest(".admin-font-toggle-btn");if(a){i.stopPropagation();let r=a.dataset.enabled==="true";A(a.dataset.name,r);return}var t=i.target.closest(".admin-font-subset-btn");t&&(i.stopPropagation(),C(t.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(i=>i.ok?i.json():null).then(i=>{i&&Array.isArray(i.FontFamily)&&(L=i.FontFamily[3]||null)}).catch(()=>{}).finally(T)}}document.addEventListener("DOMContentLoaded",function(){if(!(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)){var b=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById("sec-fonts")&&m()});b.observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById("sec-fonts")&&m()}})})()});var an=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;let f="sec-scheduler",l=5e3,L=null,F=null;function x(m,b,p,o){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${m}">
        <input type="text" placeholder="${N(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${N(b)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${N(p||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${o||48}" />
        <button type="button" class="admin-ui-chip is-danger scheduler-remove-msg" title="Remove" aria-label="Remove message">${window.AdminUtils.closeIcon}</button>
      </div>`}function W(m){var b=m==="active"?"is-success":m==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+b+'" title="'+N(m)+'"></span>'}function R(m){let b=m.state==="paused",p=m.repeat_count===void 0?"\u2014":m.repeat_count===-1?"\u221E":String(m.repeat_count),o=m.repeat_count>0&&typeof m.remaining=="number"?String(m.repeat_count-m.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${N(m.id)}">
        ${W(m.state)}
        <div>
          <div class="admin-scheduler-job-title">#${v(m.id)}</div>
          <div class="admin-scheduler-job-meta">${v(ServerI18n.t("schedulerMessages"))} ${m.messages?m.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${m.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${v(o)}</span>
        <span class="admin-scheduler-job-val">${v(p)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-chip scheduler-job-toggle ${b?"is-active":"is-warn"}"
            data-job-id="${N(m.id)}" data-action="${b?"resume":"pause"}">
            ${v(ServerI18n.t(b?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-chip is-danger scheduler-job-cancel"
            data-job-id="${N(m.id)}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function N(m){return v(m)}function M(){let m=document.querySelectorAll("#schedulerMessages [data-msg-index]"),b=[];return m.forEach(function(p){let o=p.querySelector(".scheduler-msg-text").value.trim(),i=p.querySelector(".scheduler-msg-color").value,c=parseInt(p.querySelector(".scheduler-msg-size").value,10)||48;o&&b.push({text:o,color:i,size:c})}),b}function B(m,b,p){let o=document.getElementById("schedulerMessages");if(!o)return;let i=o.children.length;o.insertAdjacentHTML("beforeend",x(i,m||"",b||"#ffffff",p||48))}function C(m){let b=m.closest("[data-msg-index]");b&&b.remove();let p=document.getElementById("schedulerMessages");p&&p.querySelectorAll("[data-msg-index]").forEach(function(o,i){o.dataset.msgIndex=i})}async function w(){let m=M();if(m.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let b=parseInt(document.getElementById("schedulerInterval").value,10);if(!b||b<1||b>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let p=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(p)||p<-1||p>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let o=document.getElementById("schedulerCreateBtn");o&&(o.disabled=!0);try{let i=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:m,interval_sec:b,repeat_count:p})}),c=await i.json();i.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await h()):showToast(c.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(i){console.error("Scheduler create error:",i),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{o&&(o.disabled=!1)}}function P(m){return"msg"}function A(m){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u{1F507}",webhook:"\u21CC"}[m]||"\u25C8"}function T(m){return m.next_run_at?new Date(m.next_run_at*1e3).getHours():new Date().getHours()}function I(m){if(m.next_run_at){let b=new Date(m.next_run_at*1e3);return String(b.getHours()).padStart(2,"0")+":"+String(b.getMinutes()).padStart(2,"0")}return"--:--"}function H(m){let b=m.id||"job",p=Array.isArray(m.messages)?m.messages.length:null;return"Job #"+b+(p!=null?" \xB7 "+p+" messages":"")}function S(m){let b=document.querySelector("[data-sch-timeline]");if(!b)return;let p=[],o=new Date().getHours();for(let c=0;c<24;c++){let n=c>=Math.max(0,o-1)&&c<=Math.min(23,o+2);p.push('<div class="admin-sch-timeline-hour'+(n?" is-peak":"")+'">'+String(c).padStart(2,"0")+"</div>")}let i=(m||[]).map(function(c){let n=P(c),a=A(n),t=c.state!=="paused";return'<div class="admin-sch-timeline-row'+(t?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+v(I(c))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+n+'">'+a+'</span><span class="admin-sch-evt-desc">'+v(H(c))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(t?" is-on":"")+'">'+ServerI18n.t(t?"uiOn":"uiOff")+"</span></div></div>"}).join("");b.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+p.join("")+"</div></div>"+(i||(window.AdminEmpty?window.AdminEmpty.renderCustom({icon:"\u23F0",title:ServerI18n.t("noActiveJobs")}).outerHTML:'<div style="padding:24px;text-align:center">'+v(ServerI18n.t("noActiveJobs"))+"</div>"))}function g(m){let b=document.querySelector("[data-sch-calendar]");if(!b)return;let p=[ServerI18n.t("schDayMon"),ServerI18n.t("schDayTue"),ServerI18n.t("schDayWed"),ServerI18n.t("schDayThu"),ServerI18n.t("schDayFri"),ServerI18n.t("schDaySat"),ServerI18n.t("schDaySun")],o=new Date,i=(o.getDay()+6)%7,c=new Date(o);c.setDate(o.getDate()-i);let n=p.map(function(t,r){let y=new Date(c);return y.setDate(c.getDate()+r),'<div class="admin-sch-calendar-day-head'+(r===i?" is-today":"")+'">'+v(t)+'<span class="date">'+y.getDate()+"</span></div>"}).join(""),a=[0,1,2,3,4,5,6].map(function(t){return'<div class="admin-sch-calendar-cell">'+(t===i?(m||[]).slice(0,5).map(function(y){let _=P(y),k=A(_);return'<span class="admin-sch-cal-chip is-'+_+'">'+v(I(y))+" "+k+"</span>"}).join(""):"")+"</div>"}).join("");b.innerHTML='<div class="admin-sch-calendar-head">'+n+'</div><div class="admin-sch-calendar-body">'+a+"</div>"}async function h(){let m=document.getElementById("schedulerJobsList"),b=document.getElementById("schedulerJobsCount");if(m)try{let p=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!p.ok){m.innerHTML='<div class="admin-emojis-empty">'+v(ServerI18n.t("loadJobsFailed"))+"</div>",b&&(b.textContent="\u2014");return}let o=await p.json();if(!Array.isArray(o.jobs)){m.innerHTML='<div class="admin-emojis-empty">'+v(ServerI18n.t("loadJobsFailed"))+"</div>",b&&(b.textContent="\u2014");return}b&&(b.textContent=ServerI18n.t("schItemCount",{n:o.jobs.length})),S(o.jobs),g(o.jobs);let i=document.querySelector("[data-sch-meta]");if(i){let c=new Date().toISOString().slice(0,10);i.textContent=ServerI18n.t("schTodayMeta",{date:c,n:o.jobs.length})}if(o.jobs.length===0){m.innerHTML="";let c=window.AdminEmpty.render("scheduler");c.dataset.emptyKind="scheduler",m.appendChild(c);return}m.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+v(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+v(ServerI18n.t("schColInterval"))+"</span><span>"+v(ServerI18n.t("schColSent"))+"</span><span>"+v(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+o.jobs.map(R).join("")}catch(p){console.error("Scheduler fetch error:",p),m.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+v(ServerI18n.t("loadJobsError"))+"</div>"}}async function u(m,b){try{let p=await csrfFetch("/admin/scheduler/"+encodeURIComponent(b),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:m})}),o=await p.json();p.ok?(showToast(b==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await h()):showToast(o.error||ServerI18n.t("actionFailed"),!1)}catch(p){console.error("Scheduler toggle error:",p),showToast(ServerI18n.t("actionFailed"),!1)}}async function s(m){try{let b=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:m})}),p=await b.json();b.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await h()):showToast(p.error||ServerI18n.t("cancelFailed"),!1)}catch(b){console.error("Scheduler cancel error:",b),showToast(ServerI18n.t("cancelFailed"),!1)}}function e(){let m=document.getElementById("settings-grid");if(!m)return;m.insertAdjacentHTML("beforeend",`
      <details id="${f}" class="admin-dsp2-fold lg:col-span-2">
        <summary class="admin-ui-page-title" data-i18n="tabExtScheduler">${ServerI18n.t("tabExtScheduler")}</summary>
        <div class="admin-scheduler-page hud-page-stack">
        <div class="admin-ui-page-head">
          <p class="admin-ui-page-note">
            ${ServerI18n.t("schPageNote")}
          </p>
        </div>

        <!-- v4 P1-4 view toggle (2026-05-19) \u2014 24H TIMELINE / 7-DAY CALENDAR.
             Visualizes active jobs against time so conflicts and load
             spread are obvious at a glance. Falls back to job list below. -->
        <div class="admin-ui-toolbar admin-sch-toolbar">
          <div class="admin-ui-chip-group admin-sch-view-toggle" role="tablist">
            <button type="button" class="admin-ui-chip admin-sch-view-btn is-active" data-sch-view="timeline" role="tab" aria-selected="true">${ServerI18n.t("schTimeline24h")}</button>
            <button type="button" class="admin-ui-chip admin-sch-view-btn" data-sch-view="calendar" role="tab" aria-selected="false">${ServerI18n.t("schCalendar7d")}</button>
          </div>
          <span class="admin-ui-spacer"></span>
          <span class="admin-ui-summary admin-sch-meta" data-sch-meta>\u2014</span>
        </div>

        <!-- 24H TIMELINE view (rendered by renderTimeline()) -->
        <div class="admin-sch-timeline" data-sch-timeline></div>

        <!-- 7-DAY CALENDAR view (hidden until view toggles) -->
        <div class="admin-sch-calendar" data-sch-calendar hidden></div>

        <!-- Create job form -->
        <div class="admin-ui-card">
          <div class="admin-ui-monolabel" style="margin-bottom:10px">+ ${ServerI18n.t("schAddLabel")}</div>
          <div class="admin-scheduler-form-stack">
            <div>
              <div class="admin-ui-monolabel" style="margin-bottom:6px">${ServerI18n.t("schMessages")}</div>
              <div id="schedulerMessages" class="admin-scheduler-message-stack"></div>
              <button type="button" id="schedulerAddMsg" class="admin-ui-action admin-sch-add-msg">+ ${v(ServerI18n.t("addMessageBtn"))}</button>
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
                <button type="button" id="schedulerCreateBtn" class="admin-ui-action is-primary admin-sch-create-btn">${v(ServerI18n.t("createBtn"))}</button>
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
            ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):v(ServerI18n.t("loadingJobs"))}
          </div>
        </div>
        </div>
      </details>
    `);let b=document.querySelectorAll("[data-sch-view]");b.forEach(n=>{n.addEventListener("click",()=>{let a=n.dataset.schView;b.forEach(y=>{y.classList.toggle("is-active",y===n),y.setAttribute("aria-selected",y===n?"true":"false")});let t=document.querySelector("[data-sch-timeline]"),r=document.querySelector("[data-sch-calendar]");t&&(t.hidden=a!=="timeline"),r&&(r.hidden=a!=="calendar")})}),B("","#ffffff",48);let p=document.getElementById("schedulerMessages");p&&p.addEventListener("click",function(n){let a=n.target.closest(".scheduler-remove-msg");a&&C(a)});let o=document.getElementById("schedulerAddMsg");o&&o.addEventListener("click",function(){B("","#ffffff",48)});let i=document.getElementById("schedulerCreateBtn");i&&i.addEventListener("click",w);let c=document.getElementById("schedulerJobsList");c&&c.addEventListener("click",function(n){let a=n.target.closest(".scheduler-job-toggle");if(a){u(a.dataset.jobId,a.dataset.action);return}let t=n.target.closest(".scheduler-job-cancel");t&&s(t.dataset.jobId)}),L&&(clearInterval(L),L=null),F||(F=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(f)},intervalMs:l,tick:h}),window.addEventListener("beforeunload",function(){F&&(F(),F=null)}))}function d(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let m=!1;new MutationObserver(function(){if(document.getElementById("settings-grid")&&!document.getElementById(f)&&!m){m=!0;try{e()}finally{m=!1}}}).observe(document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(f)&&e()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d()})()});var sn=we(()=>{(function(){"use strict";let v="admin-security-v2-page";var f=window.AdminUtils.escapeHtml;let l=null,L=!1,F=!1,x=0;function W(){let n=a=>ServerI18n.t(a);return`
        <div id="${v}" class="admin-security-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${n("security2PageTitle")}</h2>
          <p class="admin-ui-page-note">${n("security2PageNote")}</p>
        </div>

        <div class="admin-ui-group-label">${n("security2CardPasswordTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2PwRowLabel")}
              <span class="sub">${n("security2PwDiscloseHint")}</span>
            </span>
            <span class="val">
              <button type="button" class="admin-ui-action" data-sec-disclose="sec2-pw-form">${n("security2SubmitChangePassword")}\u2026</button>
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
              <button type="submit" class="admin-ui-action is-primary admin-sec-action">${n("security2SubmitChangePassword")}</button>
            </form>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${n("security2CurrentSessionRowLabel")}</span>
            <span class="val" id="sec2-session-self-line">\u2014</span>
          </div>
        </div>

        <div class="admin-ui-group-label">${n("security2CardWsTokenTitle")}</div>
        <div class="admin-ui-group admin-security-ws">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2WsTokenToggleLabel")}
              <span class="sub" id="sec2-wsa-toggle-hint">${n("security2WsTokenToggleHint")}</span>
            </span>
            <span class="val">
              <span id="sec2-wsa-status" class="admin-ui-chip admin-sec-status-chip" role="status">${n("security2Loading")}</span>
              <input id="sec2-wsa-toggle" type="checkbox" class="admin-ui-checkbox" aria-label="${n("security2WsTokenToggleLabel")}" aria-describedby="sec2-wsa-toggle-hint sec2-wsa-connection-hint" disabled />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall admin-security-ws-token-row">
            <input id="sec2-wsa-token" type="password" class="admin-ui-input admin-ui-grow" aria-label="${n("security2CardWsTokenTitle")}" placeholder="${n("security2NotConfigured")}" autocomplete="off" spellcheck="false" disabled />
            <span class="val">
              <button type="button" id="sec2-wsa-reveal" class="admin-ui-action admin-sec-token-action" aria-label="${n("security2WsAuthRevealLabel")}" aria-pressed="false" disabled>${n("security2WsAuthRevealLabel")}</button>
              <button type="button" id="sec2-wsa-copy" class="admin-ui-action admin-sec-token-action" disabled>${n("security2CopyButton")}</button>
              <button type="button" id="sec2-wsa-rotate" class="admin-ui-danger-btn" disabled>${n("security2RegenerateButton")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${n("security2LastRotationLabel")}</span>
            <span class="val">
              <span id="sec2-wsa-lastrot" class="admin-security-timestamp">\u2014</span>
              <button type="button" id="sec2-wsa-save" class="admin-ui-action is-primary" disabled>${n("security2SaveButton")}</button>
            </span>
          </div>
        </div>
        <p id="sec2-wsa-disabled-warning" class="admin-ui-notice is-warn" role="status" hidden>${n("security2WsAuthDisabledWarning")}</p>
        <p id="sec2-wsa-draft-hint" class="admin-ui-notice is-warn" role="status" hidden>${n("security2WsAuthDraftHint")}</p>
        <p id="sec2-wsa-saving-hint" class="admin-ui-notice" role="status" hidden>${n("security2WsAuthSavingHint")}</p>
        <p id="sec2-wsa-load-error" class="admin-ui-notice is-danger" role="alert" hidden>${n("security2WsAuthLoadFailed")}</p>
        <p id="sec2-wsa-connection-hint" class="admin-ui-page-note">${n("security2WsAuthConnectionHint")}</p>
        <details class="admin-security-ws-migration">
          <summary>${n("security2WsAuthMigrationTitle")}</summary>
          <ol>
            <li>${n("security2WsAuthMigrationPrepare")}</li>
            <li>${n("security2WsAuthMigrationDesktop")}</li>
            <li>${n("security2WsAuthMigrationEnable")}</li>
            <li>${n("security2WsAuthMigrationVerify")}</li>
          </ol>
        </details>

        <div class="admin-ui-group-label">${n("security2CardIpTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2IpToggleLabel")}
              <span class="sub" id="sec2-ip-status-line">\u2014</span>
            </span>
            <span class="val">
              <span id="sec2-ip-dot" class="admin-ui-dot is-amber"></span>
              <span id="sec2-ip-status-chip" class="admin-ui-chip admin-sec-status-chip">${n("security2Loading")}</span>
              <input id="sec2-ip-toggle" type="checkbox" class="admin-ui-checkbox" />
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <textarea id="sec2-ip-entries" class="admin-ui-input admin-ui-grow" rows="3" spellcheck="false" placeholder="127.0.0.1/32"></textarea>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${n("security2CurrentIpLabel")}</span>
            <span class="val">
              <span id="sec2-ip-current" class="admin-security-timestamp">\u2014</span>
              <button type="button" id="sec2-ip-save" class="admin-ui-action is-primary">${n("security2SaveButton")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row">
            <span class="lbl">${n("security2CardAuditTitle")}</span>
            <span class="val"><a href="#/audit" class="admin-ui-action">${n("security2ViewFullLogLink")}</a></span>
          </div>
        </div>

        <div class="admin-ui-group-label">${n("security2CardCorsTitle")}</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2CorsOriginsRowLabel")}
              <span class="sub" id="sec2-cors-origins-line">\u2014</span>
            </span>
            <textarea id="sec2-cors-origins" class="admin-ui-input" rows="2" spellcheck="false" placeholder="*"></textarea>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2CorsCredentialsToggleLabel")}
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
              <button type="button" id="sec2-cors-save" class="admin-ui-action is-primary">${n("security2SaveButton")}</button>
            </span>
          </div>
        </div>

        <div class="admin-ui-group-label">HTTPS / TLS</div>
        <div class="admin-ui-group">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2StatusLabel")}
              <span class="sub">${n("security2TlsRecommendationNote")}</span>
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

        <div class="admin-ui-danger-label">${n("security2CardDangerTitle")}</div>
        <div class="admin-ui-group is-danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2RevokeApiTokensTitle")}
              <span class="sub">${n("security2RevokeApiTokensDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="revoke-tokens">${n("security2RevokeButton")}\u2026</button></span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2RevokeFireTokenTitle")}
              <span class="sub">${n("security2RevokeFireTokenDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="revoke-firetoken">${n("security2RevokeButton")}\u2026</button></span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${n("security2ResetWsTokenTitle")}
              <span class="sub">${n("security2ResetWsTokenDesc")}</span>
            </span>
            <span class="val"><button type="button" class="admin-ui-danger-btn" data-sec-danger="reset-ws">${n("security2RegenerateButton")}\u2026</button></span>
          </div>
        </div>
      </div>`}function R(n){if(!n)return 0;let a=0;n.length>=8&&a++,n.length>=12&&a++;let t=(/[a-z]/.test(n)?1:0)+(/[A-Z]/.test(n)?1:0)+(/\d/.test(n)?1:0)+(/[^\w]/.test(n)?1:0);return t>=2&&a++,t>=3&&a++,Math.min(4,a)}function N(n){let a=document.getElementById("sec2-pw-meter"),t=document.getElementById("sec2-pw-label");if(!a||!t)return;let r=R(n),y=[0,25,50,75,100],_=["","is-bad","is-warn","is-warn","is-good"],k=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];a.style.width=y[r]+"%",a.className=_[r],t.textContent=k[r]}async function M(n){n.preventDefault();let a=document.getElementById("sec2-pw-current").value,t=document.getElementById("sec2-pw-new").value,r=document.getElementById("sec2-pw-confirm").value;if(!a||!t||!r){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(t.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(t!==r){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let y=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:a,new_password:t,confirm_password:r})}),_=await y.json().catch(()=>({}));y.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),N(""),_.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(_.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(y){console.error("Password change error:",y),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function B(){let n=++x,a=document.getElementById("sec2-wsa-status");F=!0,C(!0),a.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let t=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!t.ok)throw new Error(t.status);let r=await t.json();if(n!==x)return!1;l={require_token:!!r.require_token,token:r.token||""},document.getElementById("sec2-wsa-toggle").checked=!!r.require_token,document.getElementById("sec2-wsa-token").value=r.token||"",a.textContent=r.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),a.className="admin-ui-chip admin-sec-status-chip "+(r.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,A();let y=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=y?new Date(parseInt(y,10)).toLocaleString():"\u2014",!0}catch{return n!==x||(l=null,C(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,a.textContent=ServerI18n.t("security2LoadFailed"),a.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{n===x&&(F=!1,C(L||!l),L||A())}}function C(n){["toggle","token","save","rotate","copy","reveal"].forEach(a=>{document.getElementById("sec2-wsa-"+a).disabled=n}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",n)}function w(){return L||F||!l?!1:(L=!0,++x,C(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function P(){if(L=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,C(F||!l),l&&!F){let n=document.getElementById("sec2-wsa-status");n.textContent=ServerI18n.t(l.require_token?"security2StatusEnabled":"security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(l.require_token?"is-active":""),A()}}function A(){if(L||F||!l)return;document.getElementById("sec2-wsa-disabled-warning").hidden=l.require_token;let n=document.getElementById("sec2-wsa-toggle").checked!==l.require_token||document.getElementById("sec2-wsa-token").value.trim()!==l.token;document.getElementById("sec2-wsa-draft-hint").hidden=!n}function T(n){return String(n||"").split(/\n+/).map(a=>a.trim()).filter(Boolean)}function I(n){return String(n||"").split(",").map(a=>a.trim().toUpperCase()).filter(Boolean)}function H(n,a){let t=document.getElementById(n);t&&(t.textContent=a==null||a===""?"\u2014":String(a))}async function S(){try{let n=await fetch("/admin/security/settings",{credentials:"same-origin"}),a=await n.json().catch(()=>({}));if(!n.ok)throw new Error(a.error||n.status);let t=a.ip_allowlist||{},r=a.cors||{},y=a.tls||{},_=!!t.enabled,k=Array.isArray(t.entries)?t.entries:[],D=document.getElementById("sec2-ip-dot"),G=document.getElementById("sec2-ip-status-chip"),z=document.getElementById("sec2-ip-toggle"),E=document.getElementById("sec2-ip-entries");D&&(D.classList.toggle("is-lime",_),D.classList.toggle("is-amber",!_)),G&&(G.textContent=_?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),G.className="admin-ui-chip admin-sec-status-chip "+(_?"is-active":"is-warn")),z&&(z.checked=_),E&&(E.value=k.join(`
`)),H("sec2-ip-current",t.current_ip||"\u2014"),H("sec2-ip-status-line",_?ServerI18n.t("security2IpStatusEnabled",{n:k.length}):ServerI18n.t("security2IpStatusDisabled"));let O=Array.isArray(r.origins)?r.origins:["*"],$=Array.isArray(r.methods)?r.methods:[],q=document.getElementById("sec2-cors-origins"),Y=document.getElementById("sec2-cors-credentials"),V=document.getElementById("sec2-cors-methods"),U=document.getElementById("sec2-cors-cred-dot");q&&(q.value=O.join(`
`)),Y&&(Y.checked=!!r.supports_credentials),V&&(V.value=$.join(", ")),U&&(U.classList.toggle("is-lime",!r.supports_credentials),U.classList.toggle("is-amber",!!r.supports_credentials)),H("sec2-cors-origins-line",O.join(", ")),H("sec2-cors-credentials-line",r.supports_credentials?"true":"false"),H("sec2-cors-methods-line",$.join(", "));let te=y.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:y.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");H("sec2-hsts-status",te)}catch(n){console.error("Security settings load error:",n);let a=document.getElementById("sec2-ip-status-chip");a&&(a.textContent=ServerI18n.t("security2LoadFailed"),a.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function g(n){let a={};if(n==="ip")a.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:T(document.getElementById("sec2-ip-entries")?.value||"")};else if(n==="cors"){let t=T(document.getElementById("sec2-cors-origins")?.value||"");a.cors={origins:t.length?t:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:I(document.getElementById("sec2-cors-methods")?.value||"")}}try{let t=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),r=await t.json().catch(()=>({}));if(!t.ok){window.showToast&&showToast(r.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await S()}catch(t){console.error("Security settings save error:",t),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function h(){if(L||F||!l)return;let n=document.getElementById("sec2-wsa-toggle").checked,a=document.getElementById("sec2-wsa-token").value.trim();if(n&&!a){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(w())try{let t=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:n,token:a})}),r=await t.json().catch(()=>({}));t.ok?await B()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(r.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}async function u(){if(!(L||F||!l||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&w())try{let a=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),t=await a.json().catch(()=>({}));if(a.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await B()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(t.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{P()}}function s(){let n=document.getElementById("sec2-wsa-token").value;if(!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(n).then(()=>window.showToast&&showToast(ServerI18n.t("security2ToastCopied"),!0)).catch(()=>window.showToast&&showToast(ServerI18n.t("security2ToastCopyFailed"),!1)):window.showToast&&showToast(ServerI18n.t("security2ToastCopyFailed"),!1)}function e(){let n=document.getElementById("sec2-wsa-token");n.type=n.type==="password"?"text":"password";let a=n.type==="text",t=document.getElementById("sec2-wsa-reveal");t.setAttribute("aria-pressed",String(a)),t.textContent=ServerI18n.t(a?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),t.setAttribute("aria-label",t.textContent)}async function d(n){if(n==="reset-ws"&&(L||F||!l))return;let a={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:r=>ServerI18n.t("security2ToastApiTokensRevoked",{n:r.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[n];if(!(!a||!await window.HudConfirm?.open({icon:"\u26A0",title:a.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:a.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:a.severity||"warn",body:a.confirm,confirmLabel:a.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(n==="reset-ws"&&!w()))try{let r=await window.csrfFetch(a.url,{method:"POST"}),y=await r.json().catch(()=>({}));if(!r.ok){window.showToast&&showToast(y.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(n==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await B())return}window.showToast&&showToast(a.ok(y),!0)}catch(r){console.error("Security danger action error:",r),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{n==="reset-ws"&&P()}}function m(){let n=document.getElementById("sec2-session-self-line");if(n){let r=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),y=navigator.platform||navigator.userAgentData?.platform||"",_=r?r[0].split("/")[0]:"Browser";n.textContent=ServerI18n.t("security2SessionSelfLine",{browser:_,platform:y})}let a=document.getElementById("sec2-tls-dot"),t=document.getElementById("sec2-tls-status");if(a&&t){let r=location.protocol==="https:";a.classList.add(r?"is-lime":"is-crimson"),t.textContent=r?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function b(){let n=document.getElementById("sec2-pw-form");n&&n.addEventListener("submit",M);let a=document.getElementById("sec2-pw-new");a&&a.addEventListener("input",t=>N(t.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",h),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",u),document.getElementById("sec2-wsa-copy")?.addEventListener("click",s),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",e),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",A),document.getElementById("sec2-wsa-token")?.addEventListener("input",A),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>g("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>g("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(t=>{t.addEventListener("click",()=>{let r=document.querySelector(`[data-sec-disclosure="${t.dataset.secDisclose}"]`);r&&(r.hidden=!r.hidden,t.setAttribute("aria-expanded",r.hidden?"false":"true"),r.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(t=>{t.dataset.secBound!=="1"&&(t.dataset.secBound="1",t.addEventListener("click",()=>d(t.dataset.secDanger)))}),m(),B(),S()}function p(){}function o(){let n=document.querySelector(".admin-dash-grid"),a=document.getElementById(v);if(!n||!a)return;let t=n.dataset.activeRoute||"live",r=n.dataset.activeLeaf||t;a.style.display=t==="system"&&r==="security"?"":"none"}function i(){let n=document.getElementById("settings-grid");!n||document.getElementById(v)||(n.insertAdjacentHTML("beforeend",W()),b(),o())}function c(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let n=null;function a(){let r=document.querySelector(".admin-dash-grid");!r||n||(n=new MutationObserver(o),n.observe(r,{attributes:!0,attributeFilter:["data-active-route","data-active-leaf"]}))}new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(v)?i():void 0,a(),o()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",o),document.addEventListener("admin-panel-rendered",()=>{i(),a(),o()}),a(),i()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c()})()});var on=we(()=>{(function(){"use strict";let v="admin-backup-v2-page";var f=window.AdminUtils.escapeHtml;function l(){let i=c=>ServerI18n.t(c);return`
      <div id="${v}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${i("backupPageTitle")}</h2>
          <p class="admin-ui-page-note">${i("backupPageNote")}</p>
          <!-- 2026-09-07\uFF1A\u642C\u56DE\u9801\u9996\u88E1\u3002\u9801\u9996\u88AB\u4F75\u9032 topbar \u6642\uFF0Cshell \u7684
               [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB\uFF08\u898B admin.js \u7684
               _dedupSectionTitles\uFF09\uFF0C\u4E0D\u6703\u518D\u8DDF\u8457\u6D88\u5931\u3002 -->
          <div class="admin-ui-inline-toolbar admin-ui-page-actions">
            <button type="button" id="bk2-pack-export" class="admin-ui-action is-primary">${i("backupPackExportBtn")}</button>
          </div>
        </div>

        <div class="admin-ui-group-label">${i("backupGroupDownload")}</div>
        <div class="admin-ui-group" data-zone="export">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecFullState")}
              <span class="sub" id="bk2-pack-summary">${i("backupCalculatingSize")}</span>
              <span class="sub" id="bk2-pack-detail">${i("backupPackContentList")}</span>
            </span>
          </div>
          <label class="admin-ui-group-row" for="bk2-pack-include-credentials">
            <span class="lbl">${i("backupIncludeCredentials")}</span>
            <span class="val">
              <input type="checkbox" class="admin-ui-checkbox" id="bk2-pack-include-credentials" />
            </span>
          </label>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecSettingsSnap")}
              <span class="sub">${i("backupSettingsSnapshotDesc")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-settings-download" class="admin-ui-action is-primary">${i("backupDownloadBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecAssetPack")}
              <span class="sub" id="bk2-assets-summary">${i("backupCalculatingAssetSize")}</span>
              <span class="sub" id="bk2-assets-detail">${i("backupAssetContentList")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-assets-export" class="admin-ui-action is-primary">${i("backupAssetsExportBtn")}</button>
            </span>
          </div>

        </div>

        <div class="admin-ui-group-label">${i("backupGroupRestore")}</div>
        <div class="admin-ui-group" data-zone="restore">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecRestoreSettings")}
              <span class="sub">${i("backupSettingsRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-settings-upload" type="file" accept="application/json,.json" class="admin-ui-input" />
              <button type="button" id="bk2-settings-dryrun" class="admin-ui-action">${i("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-settings-apply" class="admin-ui-danger-btn" disabled title="${i("backupApplyDisabledTitle")}">${i("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-settings-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecRestoreFull")}
              <span class="sub">${i("backupFullPackRestoreNote")}</span>
              <span class="sub">${i("backupRestoreBeforeApplyHint")}</span>
            </span>
            <span class="val">
              <input id="bk2-pack-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-pack-dryrun" class="admin-ui-action">${i("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-pack-apply" class="admin-ui-danger-btn" disabled title="${i("backupApplyDisabledTitle")}">${i("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-pack-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecRestoreAssets")}
              <span class="sub">${i("backupAssetRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-assets-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-assets-dryrun" class="admin-ui-action">${i("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-assets-apply" class="admin-ui-danger-btn" disabled title="${i("backupApplyDisabledTitle")}">${i("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-assets-diff" class="admin-backup-diff" hidden></pre></div>
        </div>

        <div class="admin-ui-danger-label">${i("backupGroupDanger")}</div>
        <div class="admin-ui-group is-danger" data-zone="danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecClearHistory")}
              <span class="sub">${i("backupClearHistoryDesc")}</span>
            </span>
            <span class="val">
              <select id="bk2-clear-scope" class="admin-ui-select">
                <option value="all" selected>${i("backupClearScopeAll")}</option>
              </select>
              <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${i("backupClearBtn")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${i("backupSecFactoryReset")}
              <span class="sub">${i("backupFactoryResetDesc")}</span>
            </span>
            <span class="val">
              <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" />
              <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${i("backupFactoryResetBtn")}\u2026</button>
            </span>
          </div>
        </div>
      </div>`}async function L(){try{let i=await fetch("/get_settings",{credentials:"same-origin"});if(!i.ok)throw new Error(i.status);let c=await i.json(),n=["password","token","secret","hash"],a={};Object.keys(c||{}).forEach(k=>{n.some(D=>k.toLowerCase().includes(D))||(a[k]=c[k])});let t=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:a},null,2)],{type:"application/json"}),r=URL.createObjectURL(t),y=new Date().toISOString().replace(/[:.]/g,"-"),_=document.createElement("a");_.href=r,_.download="danmu-settings-"+y+".json",document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(r),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(i){console.error("Settings snapshot error:",i),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let F=null;function x(){F=null;let i=document.getElementById("bk2-settings-apply");i&&(i.disabled=!0,i.title=ServerI18n.t("backupApplyDisabledTitle"))}async function W(){let i=document.getElementById("bk2-settings-upload"),c=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply"),a=i&&i.files&&i.files[0];if(!a){x(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let t=await a.text(),r=JSON.parse(t),y=r.settings||r;if(!y||typeof y!="object"||Array.isArray(y))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let _=await fetch("/get_settings",{credentials:"same-origin"}),k=_.ok?await _.json():{},D=[];new Set([...Object.keys(k),...Object.keys(y)]).forEach(z=>{let E=JSON.stringify(k[z]),O=JSON.stringify(y[z]);E!==O&&(E===void 0?D.push("+ "+z+": "+O):O===void 0?D.push("- "+z+": "+E):D.push("~ "+z+": "+E+" \u2192 "+O))}),c.textContent=D.length?D.join(`
`):ServerI18n.t("backupNoDiff"),c.hidden=!1,F=y,n&&(n.disabled=!1,n.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:D.length}),!0)}catch(t){console.error("Dry-run error:",t),x(),c.textContent=ServerI18n.t("backupParseFailedDetail",{msg:t&&t.message?t.message:String(t)}),c.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function R(){let i=document.getElementById("bk2-settings-diff"),c=document.getElementById("bk2-settings-apply");if(!F){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let a=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:F})}),t=await a.json().catch(()=>({}));if(!a.ok){i&&(i.hidden=!1,i.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(t.details||t,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}i&&(i.hidden=!1,i.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(t.applied||[]).length+" settings"),F=null,c&&(c.disabled=!0,c.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(a){i&&(i.hidden=!1,i.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:a&&a.message?a.message:String(a)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function N(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function M(){let i=document.getElementById("bk2-factory-confirm"),c=document.getElementById("bk2-factory-reset");!i||!c||(i.addEventListener("input",()=>{let n=i.value.trim()==="reset";c.classList.toggle("is-ready",n),c.disabled=!n}),c.addEventListener("click",B))}async function B(){let i=document.getElementById("bk2-factory-confirm"),c=document.getElementById("bk2-factory-reset");if((i?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{c&&(c.disabled=!0);let a=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),t=await a.json().catch(()=>({}));if(!a.ok||!t.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),c&&(c.disabled=!1);return}i&&(i.value=""),c&&(c.classList.remove("is-ready"),c.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),A()}catch{c&&(c.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function C(){document.getElementById("bk2-settings-download")?.addEventListener("click",L),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",W),document.getElementById("bk2-settings-apply")?.addEventListener("click",R),document.getElementById("bk2-clear-history")?.addEventListener("click",N),document.getElementById("bk2-pack-export")?.addEventListener("click",T),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",s),document.getElementById("bk2-pack-apply")?.addEventListener("click",e),document.getElementById("bk2-assets-export")?.addEventListener("click",H),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",d),document.getElementById("bk2-assets-apply")?.addEventListener("click",m),M(),A(),I()}let w=null,P=null;async function A(){let i=document.getElementById("bk2-pack-summary");if(i)try{let c=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!c.ok){i.textContent=ServerI18n.t("backupPreviewUnavailable");return}let n=await c.json(),a=(n.total_bytes/(1024*1024)).toFixed(2);i.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:a})}catch{i.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function T(){let i=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(i?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function I(){let i=document.getElementById("bk2-assets-summary");if(i)try{let c=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!c.ok){i.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let n=await c.json(),a=(n.total_bytes/(1024*1024)).toFixed(2);i.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:a})}catch{i.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function H(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let S={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},g={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function h(i){return!i||!i.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(i.map(c=>{let n=c&&g[c.code];return"  "+c.path+" \u2014 "+(n?ServerI18n.t(n):c.reason)}))}function u(i){return(i||[]).map(c=>{let n=c&&S[c.code];return"  "+c.path+" \u2014 "+(n?ServerI18n.t(n):c.reason)})}async function s(){let c=document.getElementById("bk2-pack-upload")?.files?.[0];if(!c){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(c.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let n=new FormData;n.append("file",c);let a=document.getElementById("bk2-pack-diff"),t=document.getElementById("bk2-pack-apply");try{let r=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:n}),y=await r.json().catch(()=>({}));if(!r.ok||!y.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(y.errors||y,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),t&&(t.disabled=!0),w=null;return}if(a){a.hidden=!1;let _=[],k=y.manifest||{};_.push("manifest version: "+(k.version||"?")),_.push("generated_at: "+(k.generated_at?new Date(k.generated_at*1e3).toISOString():"\u2014")),y.credentials==="omitted"&&_.push(ServerI18n.t("backupCredentialsKept")),_.push(""),_.push("Will write "+(y.members?.length||0)+" files:"),(y.members||[]).forEach(D=>{_.push("  "+D.label+"/"+D.path.split("/").slice(1).join("/")+" ("+(D.size||0)+" B)")}),y.skipped?.length&&(_.push(""),_.push("Skipped "+y.skipped.length+" entries:"),_.push(...u(y.skipped))),_.push(...h(y.merged)),a.textContent=_.join(`
`)}w=c,t&&(t.disabled=!1,t.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:y.members?.length||0}),!0)}catch(r){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:r.message||""}),!1)}}async function e(){if(!w){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let c=new FormData;c.append("file",w);try{let a=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:c})).json().catch(()=>({})),t=document.getElementById("bk2-pack-diff");if(t){t.hidden=!1;let r=[];a.ok?(r.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),r.push(""),r.push("Applied "+(a.applied||0)+" files"),a.restart_required&&r.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),a.skipped?.length&&(r.push("Skipped "+a.skipped.length+" entries:"),r.push(...u(a.skipped))),r.push(...h(a.merged))):(r.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),a.restart_required&&r.push(ServerI18n.t("backupRestartRequired")),r.push(JSON.stringify(a.errors||a,null,2))),t.textContent=r.join(`
`)}if(a.ok){let r=a.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(r,{n:a.applied}),!0),w=null;let y=document.getElementById("bk2-pack-apply");y&&(y.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:n.message||""}),!1)}}async function d(){let c=document.getElementById("bk2-assets-upload")?.files?.[0];if(!c){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(c.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let n=new FormData;n.append("file",c);let a=document.getElementById("bk2-assets-diff"),t=document.getElementById("bk2-assets-apply");try{let r=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:n}),y=await r.json().catch(()=>({}));if(!r.ok||!y.ok){a&&(a.hidden=!1,a.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(y.errors||y,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),t&&(t.disabled=!0),P=null;return}if(a){a.hidden=!1;let _=[],k=y.manifest||{};_.push("manifest version: "+(k.version||"?")),_.push("generated_at: "+(k.generated_at?new Date(k.generated_at*1e3).toISOString():"\u2014")),_.push(""),_.push("Will write "+(y.members?.length||0)+" asset files:"),(y.members||[]).forEach(D=>{_.push("  "+D.path+" ("+(D.size||0)+" B)")}),y.skipped?.length&&(_.push(""),_.push("Skipped "+y.skipped.length+" entries:"),y.skipped.forEach(D=>_.push("  "+D.path+" \u2014 "+D.reason))),a.textContent=_.join(`
`)}P=c,t&&(t.disabled=!1,t.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:y.members?.length||0}),!0)}catch(r){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:r.message||""}),!1)}}async function m(){if(!P){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let c=new FormData;c.append("file",P);try{let a=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:c})).json().catch(()=>({})),t=document.getElementById("bk2-assets-diff");if(t){t.hidden=!1;let r=[];a.ok?(r.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),r.push(""),r.push("Applied "+(a.applied||0)+" files"),a.skipped?.length&&r.push("Skipped "+a.skipped.length+" (see above)")):(r.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),r.push(JSON.stringify(a.errors||a,null,2))),t.textContent=r.join(`
`)}if(a.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:a.applied}),!0),P=null;let r=document.getElementById("bk2-assets-apply");r&&(r.disabled=!0),I()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:n.message||""}),!1)}}function b(){let i=document.querySelector(".admin-dash-grid"),c=document.getElementById(v);if(!i||!c)return;let n=i.dataset.activeLeaf||"dashboard";c.style.display=n==="backup"?"":"none"}function p(){let i=document.getElementById("settings-grid");!i||document.getElementById(v)||(i.insertAdjacentHTML("beforeend",l()),C(),b())}function o(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(v)&&p(),b()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",b),document.addEventListener("admin-panel-rendered",()=>{p(),b()}),p()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var rn=we(()=>{(function(){"use strict";let v="admin-broadcast-v2-page",f="/admin/broadcast/status",l="/admin/broadcast/toggle",L={mode:"live"},F=null,x=0,W=!1;async function R(){try{let p=await fetch(f,{credentials:"same-origin"});if(!p.ok)return!1;let o=await p.json();if(o&&(o.mode==="live"||o.mode==="standby"))return F=o.session||null,L=o,!0}catch{}return!1}async function N(){try{let p=await fetch("/overlay_status",{credentials:"same-origin"});p.ok&&(x=(await p.json()).overlay_count||0,W=!0)}catch{}}async function M(){await Promise.all([R(),N()]),B()}function B(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{live:L.mode==="live",count:W?x:void 0}}))}async function C(p){try{let o=await window.csrfFetch(l,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:p})});if(!o.ok){let i=await o.json().catch(()=>({}));throw new Error(i&&i.error?i.error:`HTTP ${o.status}`)}return L=await o.json(),B(),!0}catch(o){return console.warn("[admin-broadcast] toggle failed:",o),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:o&&o.message||""}),!1),!1}}function w(p,o){return ServerI18n.t(p?"uiDisplayOn":"uiDisplayOff")+" \xB7 "+ServerI18n.t("setupWizardReadyDisplayOk",{n:o})}function P(p){return p?"broadcastBigPause":"broadcastBigResume"}async function A(p){let o=await C(p?"live":"standby");return o&&window.showToast&&window.showToast(ServerI18n.t(p?"broadcastToastResumed":"broadcastToastPaused"),!0),h(),o}async function T(){return await R(),N().then(B),A(L.mode!=="live")}async function I(){if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let o=await window.csrfFetch("/admin/overlay/clear",{method:"POST"});o.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:o.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:T,clearScreen:I,statusText:w,toggleKey:P};function H(){let p=o=>ServerI18n.t(o);return`
      <div id="${v}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="standby">
        <div class="admin-bc-v4__body">
          <div class="admin-bc-v5__status-row" role="status" aria-live="polite">
            <span class="admin-bc-v4__statedot" data-bc-statedot></span>
            <span class="admin-bc-v5__status-label" data-bc-statelabel>\u2014</span>
          </div>

          <!-- \u9019\u9801\u552F\u4E00\u7684\u4E3B\u52D5\u4F5C\u3002\u6E05\u7A7A\u756B\u9762\u4E0D\u53EF\u5FA9\u539F\uFF0C\u9694\u8457\u5206\u9694\u7DDA\u653E\u5728\u4E0B\u9762\u3002 -->
          <button type="button" class="admin-ui-action is-primary admin-bc-v4__big" data-bc-big
                  data-i18n="${P(!1)}">${p(P(!1))}</button>
          <div class="admin-bc-v4__secondary">
            <button type="button" class="admin-ui-action is-danger" data-bc-clear
                    data-i18n="broadcastClearScreenBtn">${p("broadcastClearScreenBtn")}</button>
          </div>

          <div class="admin-bc-v5__session-ctx" data-bc-session-ctx hidden>
            <div class="admin-bc-v5__session-row">
              <span class="admin-bc-v5__session-id" data-bc-session-id>\u2014</span>
              <span class="admin-bc-v5__spacer"></span>
              <a class="admin-bc-v5__session-link" href="#/sessions"
                 data-i18n="broadcastManageSessionsLink">${p("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`}let S=0,g=0;function h(){let p=document.getElementById(v);if(!p)return;let o=L.mode==="live",i=o?"live":"standby",c=(k,D)=>{k&&k.textContent!==D&&(k.textContent=D)};p.dataset.bcState=i;let n=p.querySelector("[data-bc-statedot]");n&&(n.dataset.state=i);let a=p.querySelector("[data-bc-statelabel]");a&&(c(a,w(o,x)),a.dataset.state=i);let t=p.querySelector("[data-bc-big]");t&&(t.dataset.i18n=P(o),c(t,ServerI18n.t(t.dataset.i18n)));let r=F||{},y=!!(r.id||r.name),_=p.querySelector("[data-bc-session-ctx]");_&&(_.hidden=!y),y&&c(p.querySelector("[data-bc-session-id]"),String(r.name||r.id))}function u(){let p=document.getElementById(v);p&&(p.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(L.mode!=="live")),p.querySelector("[data-bc-clear]")?.addEventListener("click",I))}function s(){S||(M().then(h),h(),S=setInterval(()=>{M().then(h)},5e3),g=setInterval(h,1e3))}function e(){S&&(clearInterval(S),S=0),g&&(clearInterval(g),g=0)}function d(){let p=document.querySelector(".admin-dash-grid"),o=document.getElementById(v);if(!p||!o)return;let i=p.dataset.activeLeaf||"dashboard",c=i==="overlay"||i==="broadcast";o.style.display=c?"":"none",c?s():e()}function m(){let p=document.getElementById("settings-grid");!p||document.getElementById(v)||(p.insertAdjacentHTML("afterbegin",H()),u(),d())}function b(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(()=>{document.getElementById("settings-grid")&&!document.getElementById(v)&&m(),d()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",d),document.addEventListener("admin-panel-rendered",()=>{m(),d()}),m()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",b):b()})()});var ln=we(()=>{(function(){"use strict";var v=window.AdminUtils.escapeHtml;function f(ne,oe){return window.ServerI18n?window.ServerI18n.t(ne,oe):ne}let l=["keyword","regex","rate_limit","fingerprint"],L={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},F=["block","replace","allow","review"],x={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},W={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},R={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},N=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function M(ne){switch(ne.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:ne.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:ne.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:ne.action||"block"}}}function B(ne,oe){return ne==="keyword"?oe==="block"?"word":"keyword":ne==="regex"?oe==="replace"?"replace":"regex":ne}function C(ne){return ne==="permanent"||ne==="session"?{lifetime:ne}:ne==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(ne,10)}}function w(ne){let oe=new Date(ne*1e3),J=ue=>String(ue).padStart(2,"0"),X=`${J(oe.getHours())}:${J(oe.getMinutes())}`,ie=new Date;return oe.toDateString()===ie.toDateString()?X:`${oe.getMonth()+1}/${oe.getDate()} ${X}`}function P(ne){return ne.lifetime==="session"?f("blkLifeSession"):ne.lifetime==="timed"&&ne.expires_at?f("blkLifeUntil",{time:w(ne.expires_at)}):f("msgDrawerPermanent")}function A(ne){return ne.type==="rate_limit"?f("blkRateSummary",{n:ne.max_count||5,s:ne.window_sec||60}):ne.type==="replace"?`${ne.pattern}  \u2192  ${ne.replacement||""}`:ne.pattern}let T=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function I(ne,oe){return oe.find(J=>J.type==="regex"&&J.pattern===ne.pattern&&J.action===ne.action)}let H=[],S="all",g=null,h=!1,u=new Set,s=0,e=0,d=!0;function m(ne,oe,J){return ne.map(X=>`<option value="${v(X)}"${X===J?" selected":""}>${v(oe(X))}</option>`).join("")}function b(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${v(f("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${v(f("modAddWordPlaceholder"))}" aria-label="${v(f("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${v(f("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${v(f("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${v(f("blkMatchLabel"))}">
              ${m(l,ne=>f(L[ne]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${v(f("blkActionLabel"))}">
              ${m(F,ne=>f(x[ne]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${v(f("blkLifetimeLabel"))}">
              ${N.map(ne=>`<option value="${ne.value}">${v(f(ne.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${v(f("fltColReplacement"))}" aria-label="${v(f("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${v(f("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${v(f("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${T.map(ne=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${ne.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${v(f(ne.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(l).map(ne=>`
              <button type="button" class="seg-item${ne==="all"?" is-active":""}" data-scope="${ne}">
                ${v(f(ne==="all"?"fltChipAll":L[ne]))}
                <span class="admin-block-scope-count" data-scope-count="${ne}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${v(f("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${v(f("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${v(f("uiColPriority"))} \xB7 ${v(f("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${v(f("sampleText"))}" aria-label="${v(f("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${v(f("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${v(f("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function p(ne){let oe=M(ne),J=v(ne.id);return`
      <div class="hud-rule-row admin-block-row${ne.enabled?"":" is-off"}" data-rule-id="${J}" data-rule-type="${v(ne.type)}"
        style="${ne.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${v(A(ne))}</span>
        <span class="admin-block-row__meta">
          <span>${v(f(L[oe.match]))}</span>
          <span class="admin-block-row__action" data-action="${v(oe.action)}">${v(f(x[oe.action]||"fltActBlock"))}</span>
          <span>${v(P(ne))}</span>
        </span>
        <label class="admin-block-row__toggle" title="${v(ne.enabled?f("enabled"):f("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${J}" ${ne.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${ne.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${J}">${v(f("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${J}" title="${v(f("deleteRule"))}" aria-label="${v(f("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function o(){let ne=document.getElementById("blockRuleList");if(!ne)return;let oe={all:H.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};H.forEach(ue=>{oe[M(ue).match]+=1}),Object.keys(oe).forEach(ue=>{let ke=document.querySelector(`[data-scope-count="${ue}"]`);ke&&(ke.textContent=String(oe[ue]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",H.length||"");let J=H.filter(ue=>ue.lifetime==="session").length,X=document.getElementById("blockRuleClearSession");X&&(X.hidden=J===0);let ie=S==="all"?H:H.filter(ue=>M(ue).match===S);ne.innerHTML=ie.map(p).join(""),i(ie.length===0),c()}function i(ne){let oe=document.querySelector("[data-block-list-group]"),J=document.querySelector("[data-block-empty]");if(!(!oe||!J)&&(oe.hidden=ne,J.hidden=!ne,J.innerHTML="",!!ne))if(window.AdminEmpty){let X=window.AdminEmpty.renderCustom({icon:"\u2298",title:f("blkEmpty"),accent:"var(--color-ink-error)"});X.dataset.emptyKind="filters",J.appendChild(X)}else J.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${v(f("blkEmpty"))}</div>`}function c(){T.forEach(ne=>{let oe=document.querySelector(`[data-flt-quick-id="${ne.id}"]`);if(!oe)return;let J=I(ne,H),X=!!J&&J.enabled!==!1;oe.classList.toggle("is-active",X),oe.setAttribute("aria-pressed",X?"true":"false")})}let n=0;async function a(){let ne=++n;try{let oe=await window.csrfFetch("/admin/filters/list");if(!oe.ok)throw new Error("HTTP "+oe.status);let J=await oe.json();if(ne!==n)return;H=Array.isArray(J.rules)?J.rules:[],d=J.session_live!==!1}catch(oe){if(ne!==n)return;console.error("Failed to fetch block rules:",oe),window.showToast(f("fetchFiltersFailed"),!1)}o(),t()}function t(){let ne=r("blockRuleLifetime");if(!ne)return;let oe=ne.querySelector('option[value="session"]'),J=d||!!(g&&g.lifetime==="session");oe&&(oe.hidden=!J,oe.disabled=!J),!J&&ne.value==="session"&&(ne.value="permanent")}function r(ne){return document.getElementById(ne)}function y(){let ne=r("blockRuleMatch").value,oe=r("blockRuleAction"),J=W[ne];Array.from(oe.options).forEach(X=>{X.disabled=J.indexOf(X.value)===-1}),J.indexOf(oe.value)===-1&&(oe.value=J[0]),oe.disabled=J.length===1,r("blockRuleInput").placeholder=f(R[ne]),r("blockRuleReplacement").hidden=oe.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(X=>{X.hidden=ne!=="rate_limit"})}function _(){let ne=r("blockRuleMatch").value,oe=r("blockRuleAction").value,J=r("blockRuleInput").value||"",X={type:B(ne,oe),pattern:ne==="regex"?J:J.trim(),action:oe,priority:parseInt(r("blockRulePriority").value,10)||0};return g&&g.type===X.type&&(X.type==="fingerprint"||X.type==="rate_limit")&&(X.action=g.action||oe),X.type==="replace"&&(X.replacement=r("blockRuleReplacement").value||""),X.type==="rate_limit"&&(X.max_count=parseInt(r("blockRuleMaxCount").value,10)||5,X.window_sec=parseFloat(r("blockRuleWindowSec").value)||60),Object.assign(X,C(r("blockRuleLifetime").value))}function k(ne,oe){let J=ne&&ne.code;return f(J==="duplicate"?"blkErrDuplicate":J==="invalid_regex"?"blkErrRegex":J==="unsafe_regex"?"blkErrUnsafe":J==="regex_timeout"?"blkErrTimeout":J==="no_session"?"blkErrNoSession":J==="save_failed"?"blkErrNotSaved":J==="conflict"?"blkErrConflict":J==="regex_busy"?"blkErrBusy":oe)}function D(){s+=1,g=null,r("blockRuleInput").value="",r("blockRuleReplacement").value="",r("blockRuleMatch").value="keyword",r("blockRuleAction").value="block";let ne=r("blockRuleLifetime"),oe=ne.querySelector('option[value="keep"]');oe&&oe.remove(),ne.value="permanent",r("blockRulePriority").value="0",r("blockRuleSubmit").textContent=f("modAddWordBtn"),r("blockRuleCancel").hidden=!0,y(),t()}function G(ne){s+=1,g=ne;let oe=M(ne);r("blockRuleMatch").value=oe.match,y(),r("blockRuleAction").value=oe.action,r("blockRuleInput").value=ne.pattern||"",r("blockRuleReplacement").value=ne.replacement||"",r("blockRuleMaxCount").value=String(ne.max_count||5),r("blockRuleWindowSec").value=String(ne.window_sec||60),r("blockRulePriority").value=String(ne.priority||0);let J=r("blockRuleLifetime"),X=J.querySelector('option[value="keep"]');if(X&&X.remove(),ne.lifetime==="timed"&&ne.expires_at){let ie=document.createElement("option");ie.value="keep",ie.textContent=P(ne),J.insertBefore(ie,J.firstChild),J.value="keep"}else J.value=ne.lifetime==="session"?"session":"permanent";y(),t(),r("blockRuleSubmit").textContent=f("blkSave"),r("blockRuleCancel").hidden=!1,r("blockRuleInput").focus()}async function z(){if(h)return;let ne=_();if(!ne.pattern&&ne.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),r("blockRuleInput").focus();return}let oe=g,J=s,X=()=>J===s,ie=oe?"/admin/filters/update":"/admin/filters/add",ue=oe?{rule_id:oe.id,updates:ne}:ne,ke=r("blockRuleSubmit"),ge=++e;h=!0,oe&&u.add(oe.id),ke&&(ke.disabled=!0);try{let $e=await window.csrfFetch(ie,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ue)}),Se=await $e.json().catch(()=>({}));if(oe&&$e.status===404){X()&&D(),await a(),window.showToast(f("blkErrGone"),!1);return}if(!$e.ok){window.showToast(k(Se,oe?"updateRuleFailed":"addRuleFailed"),!1);return}X()&&D(),await a(),oe?window.showToast(f("blkUpdated"),!0):window.AdminQuickAction&&Se.rule_id?window.AdminQuickAction.fire({label:f("blkAdded",{pattern:ne.pattern||A(ne)}),undo:{label:f("histUndo"),run:async()=>{if(!await E(Se.rule_id))throw new Error("remove failed")}}}):window.showToast(f("ruleAdded"),!0)}catch($e){console.error("Save block rule error:",$e),window.showToast(f(oe?"updateRuleFailed":"addRuleFailed"),!1)}finally{oe&&u.delete(oe.id),ge===e&&(h=!1),ke&&(ke.disabled=!1)}}async function E(ne){let oe=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:ne})});return oe.ok&&await a(),oe.ok}async function O(ne){let oe=H.find(X=>X.id===ne);if(await window.HudConfirm?.open({icon:"\u2298",title:f("filtersDeleteTitle"),severity:"danger",bodyText:oe?A(oe):"",confirmLabel:f("filtersDeleteConfirm")}))try{await E(ne)?(g&&g.id===ne&&D(),window.showToast(f("ruleDeleted"),!0)):window.showToast(f("deleteRuleFailed"),!1)}catch(X){console.error("Delete block rule error:",X),window.showToast(f("deleteRuleFailed"),!1)}}let $={};async function q(ne,oe){try{let J=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:ne,updates:{enabled:oe}})}),X=await J.json().catch(()=>({}));if(!J.ok)return window.showToast(k(X,"updateRuleFailed"),!1),!1;let ie=H.find(ue=>ue.id===ne);return ie&&(ie.enabled=oe),c(),!0}catch(J){return console.error("Toggle block rule error:",J),window.showToast(f("updateRuleFailed"),!1),!1}}function Y(ne,oe){let J=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(ue=>ue.dataset.ruleId===ne);if(!J)return;let X=J.querySelector(".filter-toggle-cb");X&&(X.checked=oe);let ie=J.querySelector(".admin-filter-toggle-dot");ie&&(ie.classList.toggle("is-on",oe),ie.classList.toggle("is-off",!oe)),J.classList.toggle("is-off",!oe),J.style.opacity=oe?"":"0.45"}async function V(ne,oe){let J=$[ne]||($[ne]={want:oe,busy:!1});if(J.want=oe,J.busy)return null;J.busy=!0;try{let X;do if(X=J.want,!await q(ne,X))return await a(),!1;while(J.want!==X);return Y(ne,X),!0}finally{delete $[ne]}}async function U(){let ne=H.filter(J=>J.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:f("blkClearSessionTitle"),severity:"danger",bodyText:f("blkClearSessionBody",{n:ne}),confirmLabel:f("blkClearSession")}))try{let J=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),X=await J.json().catch(()=>({}));if(!J.ok)throw new Error("HTTP "+J.status);window.showToast(f("blkClearedSession",{n:X.removed||0}),!0),await a()}catch(J){console.error("Clear session rules error:",J),window.showToast(f("deleteRuleFailed"),!1)}}async function te(ne){let oe=T.find(ie=>ie.id===ne);if(!oe)return;let J=f(oe.key),X=I(oe,H);if(X&&X.enabled===!1){await V(X.id,!0)&&(window.showToast(f("filtersToastEnabled",{label:J}),!0),await a());return}if(X){let ie=await E(X.id).catch(()=>!1);window.showToast(ie?f("filtersToastDisabled",{label:J}):f("filtersToastDisableFailed"),ie);return}try{let ie=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:oe.pattern,action:oe.action,priority:50,lifetime:d?"session":"permanent"})});if(!ie.ok){let ue=await ie.json().catch(()=>({}));window.showToast(f("filtersToastEnableFailed",{msg:k(ue,"addRuleFailed")}),!1);return}window.showToast(f("filtersToastEnabled",{label:J}),!0),await a()}catch{window.showToast(f("filtersToastEnableFailed",{msg:""}),!1)}}async function K(){let ne=r("filterTestText"),oe=r("filterTestResult"),J=(ne.value||"").trim();if(!J){window.showToast(f("sampleTextRequired"),!1),ne.focus();return}let X=_();if(!X.pattern&&X.type!=="rate_limit"){window.showToast(f("patternRequired"),!1),r("blockRuleInput").focus();return}oe.textContent=f("testing");try{let ie=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:X,text:J})}),ue=await ie.json().catch(()=>({}));if(!ie.ok){oe.textContent=k(ue,"testError");return}let ke={block:f("blocked"),replace:f("replaced"),allow:f("allowed"),review:f("fltActReview")}[ue.action]||f("noMatch");oe.dataset.verdict=ue.action||"pass",oe.textContent=ue.action==="replace"?`${ke} \u2192 ${ue.text||""}`:ke}catch(ie){console.error("Test block rule error:",ie),oe.textContent=f("testError")}}let Q=6,ae=[],de=0,se=null;function le(ne){let oe=new Date(ne*1e3),J=X=>String(X).padStart(2,"0");return`${J(oe.getHours())}:${J(oe.getMinutes())}:${J(oe.getSeconds())}`}let ce={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function ve(){let ne=r("filterLiveLog");if(ne){if(ae.length===0){ne.innerHTML=`<div class="admin-block-empty">${v(f("fltNoEvents"))}</div>`;return}ne.innerHTML=ae.map(oe=>{let J=String(oe.action||"").toUpperCase(),X=ce[J]?f(ce[J]):J,ie=String(oe.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${v(J)}">
        <span class="admin-filter-log-row__time">${v(le(oe.ts))}</span>
        <span class="admin-filter-log-row__action">${v(X)}</span>
        <span class="admin-filter-log-row__text">\u300C${v(oe.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${v(f("blkLogRule",{pattern:oe.pattern||""}))}${ie?" \xB7 "+v(ie):""}</span></span>
      </div>`}).join("")}}async function _e(){try{let ne=await fetch(`/admin/filters/events?since=${de}`,{credentials:"same-origin"});if(!ne.ok)return;let oe=await ne.json();if(!Array.isArray(oe.events)||oe.events.length===0)return;for(ae.unshift(...oe.events);ae.length>Q;)ae.pop();de=oe.latest_seq||de,ve()}catch{}}function Ae(ne){r("blockRuleMatch").addEventListener("change",y),r("blockRuleAction").addEventListener("change",y),r("blockRuleSubmit").addEventListener("click",z),r("blockRuleCancel").addEventListener("click",D),r("blockRuleInput").addEventListener("keydown",X=>{X.key==="Enter"&&!X.isComposing&&(X.preventDefault(),z())}),r("filterTestBtn").addEventListener("click",K),r("filterTestText").addEventListener("keydown",X=>{X.key==="Enter"&&!X.isComposing&&(X.preventDefault(),K())}),r("blockRuleClearSession").addEventListener("click",U),ne.querySelector("[data-flt-quick]").addEventListener("click",X=>{let ie=X.target.closest("[data-flt-quick-id]");ie&&te(ie.dataset.fltQuickId)});let oe=r("blockRuleScope");oe.addEventListener("click",X=>{let ie=X.target.closest("[data-scope]");ie&&(S=ie.dataset.scope,oe.querySelectorAll("[data-scope]").forEach(ue=>ue.classList.toggle("is-active",ue===ie)),o())});let J=r("blockRuleList");J.addEventListener("change",X=>{let ie=X.target.closest(".filter-toggle-cb");if(!ie)return;V(ie.dataset.ruleId,ie.checked);let ue=ie.closest(".admin-block-row"),ke=ue?.querySelector(".admin-filter-toggle-dot");ke&&(ke.classList.toggle("is-on",ie.checked),ke.classList.toggle("is-off",!ie.checked)),ue&&(ue.style.opacity=ie.checked?"":"0.45")}),J.addEventListener("click",X=>{let ie=X.target.closest(".filter-delete-btn");if(ie)return O(ie.dataset.ruleId);let ue=X.target.closest(".block-rule-edit");if(ue){let ke=H.find(ge=>ge.id===ue.dataset.ruleId);ke&&!u.has(ke.id)&&G(ke)}}),se&&se(),se=window.AdminUtils.pollWhileVisible({el:()=>r("filterLiveLog"),intervalMs:4e3,tick:_e})}function Fe(){let ne=document.getElementById("settings-grid");if(!ne)return;g=null,S="all",h=!1,e+=1,s+=1,ne.insertAdjacentHTML("beforeend",b());let oe=document.getElementById("sec-blacklist");Ae(oe),y(),ve(),a()}let Le=!1;document.addEventListener("admin-route-applied",ne=>{let oe=!!(ne.detail&&ne.detail.route==="moderation"&&ne.detail.leaf==="blacklist");oe&&!Le&&document.getElementById("blockRuleList")&&a(),Le=oe});function xe(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let ne=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{ne()&&Fe()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),ne()&&Fe()}window.AdminBlockRules={viewOf:M,typeFor:B,lifetimePayload:C,ACTIONS_FOR_MATCH:W,QUICK:T,refresh:a},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",xe):xe()})()});var dn=we(()=>{(function(){"use strict";var v=window.AdminUtils.loadDetailsState,f=window.AdminUtils.saveDetailsState,l=window.AdminUtils.escapeHtml,L=1e4,F=null;function x(T){var I=v();return I[T]!==void 0?I[T]:!1}function W(){return`
      <div id="sec-fingerprints" class="admin-fp-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${l(ServerI18n.t("fingerprintsTitle"))}</h2>
          <p class="admin-ui-page-note">${l(ServerI18n.t("fingerprintsDesc"))}</p>
        </div>

        <div class="admin-fp-toolbar">
          <span id="adminFingerprintCount" class="admin-fp-count">\u2014</span>
          <span style="flex:1"></span>
          <button id="adminFingerprintRefreshBtn" class="admin-ui-action admin-fp-toolbar-action" type="button">${l(ServerI18n.t("refreshBtn"))}</button>
          <button id="adminFingerprintResetBtn" class="admin-ui-action is-danger admin-fp-toolbar-action" type="button">${l(ServerI18n.t("fingerprintResetBtn"))}</button>
        </div>

        <div class="admin-fp-card" id="adminFingerprintTableWrap">
          <div class="admin-fp-loading">${l(ServerI18n.t("loadingFingerprints"))}</div>
        </div>
      </div>
    `}function R(T){var I=ServerI18n.t("fingerprintState_"+T),H="";return T==="blocked"?H=" is-crimson":T==="flagged"?H=" is-amber":T==="active"?H=" is-cyan":H=" is-mute",'<span class="admin-fp-state'+H+'">'+l(I)+"</span>"}function N(T){if(!T)return"\u2014";try{var I=new Date(T*1e3);return I.toLocaleTimeString()}catch{return String(T)}}function M(T){var I=document.getElementById("adminFingerprintTableWrap");if(I){if(!T||T.length===0){I.innerHTML="";var H=window.AdminEmpty.render("audience");H.dataset.emptyKind="fingerprints",I.appendChild(H);return}var S='<div class="admin-fp-row admin-fp-row--head"><span>'+l(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+l(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+l(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+l(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+l(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+l(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+l(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+l(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",g=T.map(function(h){var u=h.blocked|0,s=h.hash||"",e=s.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+l(s)+'"><span class="admin-fp-hash admin-identity-fp" title="'+l(s)+'">fp:'+l(e)+'</span><span class="admin-fp-ip admin-identity-ip">'+l(h.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+l(h.ua||"")+'">'+l(h.ua||"\u2014")+'</span><span class="admin-fp-num">'+(h.msgs|0)+'</span><span class="admin-fp-num">'+(h.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(u>0?"is-crimson":"is-mute")+'">'+u+"</span><span>"+R(h.state||"active")+'</span><span class="admin-fp-ts">'+l(N(h.last_seen))+"</span></div>"}).join("");I.innerHTML=S+g}}async function B(){var T=document.getElementById("adminFingerprintCount");try{var I=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!I.ok)throw new Error("HTTP "+I.status);var H=await I.json(),S=H.records||[];if(M(S),T){var g=H.count||S.length,h=H.flagged!=null?H.flagged:S.filter(function(s){return s.state==="flagged"||s.state==="blocked"}).length;T.textContent=ServerI18n.t("fpCountSummary",{unique:g,flagged:h})}}catch(s){console.error("[admin-fingerprints] fetch failed:",s);var u=document.getElementById("adminFingerprintTableWrap");u&&(u.innerHTML='<span class="hud-pill is-danger">'+l(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function C(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var I=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(I.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await B();else{var H=await I.json().catch(function(){return{}});window.showToast(H.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(S){console.error("[admin-fingerprints] reset error:",S),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function w(){P(),F=setInterval(function(){var T=document.getElementById("sec-fingerprints");T&&T.offsetParent!==null&&B()},L)}function P(){F&&(clearInterval(F),F=null)}function A(){var T=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(T){T.insertAdjacentHTML("beforeend",W());var I=document.getElementById("adminFingerprintRefreshBtn");I&&I.addEventListener("click",B);var H=document.getElementById("adminFingerprintResetBtn");H&&H.addEventListener("click",C),B(),w()}}document.addEventListener("DOMContentLoaded",function(){if(!(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)){var T=new MutationObserver(function(){var H=document.getElementById("moderation-grid")||document.getElementById("settings-grid");H&&!document.getElementById("sec-fingerprints")&&A()});T.observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});var I=document.getElementById("moderation-grid")||document.getElementById("settings-grid");I&&!document.getElementById("sec-fingerprints")&&A()}})})()});var cn=we(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var v=window.AdminUtils.escapeHtml;let f=(o,i)=>{let c=window.ServerI18n?.t?.(o);return c&&c!==o?c:i||o},l=!1;new MutationObserver(()=>{let o=document.getElementById("settings-grid");if(o&&!(document.getElementById("sec-widgets")||l)){l=!0;try{F(o)}finally{l=!1}}}).observe(document.body,{childList:!0,subtree:!0});function F(o){let i=document.createElement("div");i.id="sec-widgets",i.className="admin-widgets-page hud-page-stack lg:col-span-2";let c=location.origin+"/overlay";i.dataset.tpl="B",i.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${v(f("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${v(f("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${v(f("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${v(f("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${v(f("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${v(f("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${v(f("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${v(f("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${v(f("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${v(f("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${v(f("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${v(c)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${v(f("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${v(f("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,o.appendChild(i);let n=document.getElementById("widget-add"),a=i.querySelector("[data-ow-addmenu]");n.addEventListener("click",t=>{t.stopPropagation(),a.hidden=!a.hidden}),a.addEventListener("click",t=>{let r=t.target.closest("[data-ow-add]")?.dataset.owAdd;r&&(a.hidden=!0,R(r))}),document.addEventListener("click",t=>{!a.hidden&&!t.target.closest(".admin-ui-page-actions")&&(a.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",C),i.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let t=i.querySelector("[data-ow-obs-url]")?.textContent||"";navigator.clipboard?.writeText(t).then(()=>window.showToast?.(ServerI18n.t("widgetsToastUrlCopied"),!0),()=>window.showToast?.(ServerI18n.t("widgetsToastCopyFailed"),!1))}),W()}async function x(o,i="GET",c=null){let n={method:i,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(c){let t=document.querySelector('meta[name="csrf-token"]');t&&(n.headers["X-CSRF-Token"]=t.content),n.body=JSON.stringify(c)}return(await fetch("/admin/widgets/"+o,n)).json()}async function W(){try{let o=await x("list");P(o.widgets||[])}catch(o){console.error("[admin-widgets] Load failed:",o)}}async function R(o){let i={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await x("create","POST",{type:o,config:i[o]||{}}),W()}catch(c){console.error("[admin-widgets] Create failed:",c)}}async function N(o){let i=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:i,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await x("delete","POST",{id:o}),W()}catch(n){console.error("[admin-widgets] Delete failed:",n)}}async function M(o,i){try{await x("update","POST",{id:o,config:i}),W()}catch(c){console.error("[admin-widgets] Update failed:",c)}}async function B(o,i,c){try{await x("score","POST",{id:o,team_index:i,delta:c}),W()}catch(n){console.error("[admin-widgets] Score update failed:",n)}}async function C(){let o=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:o,confirmLabel:ServerI18n.t("clearAll")}))try{await x("clear","POST",{}),W()}catch(c){console.error("[admin-widgets] Clear failed:",c)}}let w=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function P(o){let i=document.getElementById("widgets-list");if(i){if(i.innerHTML="",s(o),o.length===0){let c=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});c.dataset.emptyKind="widgets",i.appendChild(c);return}o.forEach(c=>{i.appendChild(S(c))})}}let A={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function T(o){return f("widgetPos_"+String(o||"top-left").replace("-","_"),o||"")}function I(o){let i=o.config||{},c="";o.type==="scoreboard"?c=(i.teams||[]).map(a=>`${a.name} ${a.score}`).join(" \xB7 "):o.type==="ticker"?(c=(i.messages||[])[0]||"",c&&(c=`\u300C${c}\u300D`)):o.type==="label"&&(c=i.text?`\u300C${i.text}\u300D`:"");let n=T(o.position);return c?`${c} \xB7 ${n}`:n}function H(o){return o==="scoreboard"?f("widgetScoreboard"):o==="ticker"?f("widgetTicker"):o==="label"?f("widgetLabel"):o}function S(o){let i=document.createElement("div");i.className="admin-widget-card",o.visible!==!1&&i.classList.add("is-on");let c=document.createElement("button");c.type="button",c.className="admin-widget-summary",c.setAttribute("aria-expanded","false"),c.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+v(A[o.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+v(H(o.type))+'</span><span class="admin-widget-summary-text">'+v(I(o))+"</span>"+(o.visible===!1?'<span class="admin-widget-summary-off">'+v(f("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',i.appendChild(c);let n=document.createElement("div");n.className="admin-widget-card-body",n.hidden=!0,c.addEventListener("click",()=>{n.hidden=!n.hidden,c.setAttribute("aria-expanded",n.hidden?"false":"true"),i.classList.toggle("is-open",!n.hidden)});let a=p(f("widgetPosition"),w,o.position,_=>M(o.id,{position:_}));n.appendChild(a),o.type==="scoreboard"?e(n,o):o.type==="ticker"?d(n,o):o.type==="label"&&m(n,o);let t=document.createElement("div");t.className="admin-widget-card-actions";let r=document.createElement("button");r.type="button",r.className="admin-ui-action admin-widget-card-action",r.textContent=o.visible?f("widgetHide"):f("widgetShow"),r.addEventListener("click",()=>M(o.id,{visible:!o.visible})),t.appendChild(r);let y=document.createElement("button");return y.type="button",y.className="admin-ui-action is-danger admin-widget-card-action",y.textContent=f("remove"),y.addEventListener("click",()=>N(o.id)),t.appendChild(y),n.appendChild(t),i.appendChild(n),i}let g={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function h(o,i){let c="top-left",n=1/0;for(let[a,[t,r]]of Object.entries(g)){let y=o-t/2,_=i-r/2,k=y*y+_*_;k<n&&(n=k,c=a)}return c}function u(o){let i=o.config||{};return o.type==="scoreboard"?(i.teams||[]).map(c=>`${c.name} ${c.score}`).join("  ")||f("widgetScoreboard"):o.type==="ticker"?(i.messages||[])[0]||f("widgetTicker"):o.type==="label"?i.text||f("widgetLabel"):o.type}function s(o){let i=document.querySelector("[data-ow-stage]");if(i){if(i.innerHTML="",!o.length){i.innerHTML='<span class="admin-ow-stage-empty">'+v(f("widgetsStageEmpty"))+"</span>";return}o.forEach(c=>{let n=document.createElement("div");n.className="admin-ow-box is-"+(c.position||"top-left"),c.visible===!1&&n.classList.add("is-off"),n.dataset.owBox=c.id,n.draggable=!0,n.textContent=u(c),n.title=H(c.type),n.addEventListener("dragend",a=>{let t=i.getBoundingClientRect();if(!t.width||!t.height)return;let r=(a.clientX-t.left)/t.width,y=(a.clientY-t.top)/t.height;if(r<0||r>1||y<0||y>1)return;let _=h(r,y);_!==c.position&&M(c.id,{position:_})}),i.appendChild(n)})}}function e(o,i){let c=i.config||{},n=b(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",c.title||"",a=>M(i.id,{title:a}));o.appendChild(n),(c.teams||[]).forEach((a,t)=>{let r=document.createElement("div");r.className="admin-widget-team";let y=document.createElement("input");y.type="color",y.value=a.color||"#38bdf8",y.className="admin-widget-team-color",y.addEventListener("change",()=>{let z=[...c.teams];z[t]={...z[t],color:y.value},M(i.id,{teams:z})}),r.appendChild(y);let _=document.createElement("input");_.type="text",_.value=a.name,_.className="admin-widget-input",_.addEventListener("change",()=>{let z=[...c.teams];z[t]={...z[t],name:_.value},M(i.id,{teams:z})}),r.appendChild(_);let k=document.createElement("span");k.className="admin-widget-team-score",k.textContent=a.score,r.appendChild(k);let D=document.createElement("button");D.type="button",D.className="admin-widget-step",D.textContent="\u2212",D.addEventListener("click",()=>B(i.id,t,-1)),r.appendChild(D);let G=document.createElement("button");G.type="button",G.className="admin-widget-step",G.textContent="+",G.addEventListener("click",()=>B(i.id,t,1)),r.appendChild(G),o.appendChild(r)})}function d(o,i){let c=i.config||{},n=document.createElement("div");n.className="admin-widget-row";let a=document.createElement("span");a.className="lbl",a.textContent=window.ServerI18n?.t?.("speed")||"SPEED",n.appendChild(a);let t=document.createElement("input");t.type="range",t.min="10",t.max="200",t.value=c.speed||60,t.style.flex="1",t.addEventListener("change",()=>{M(i.id,{speed:parseInt(t.value)})}),n.appendChild(t);let r=document.createElement("span");r.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",r.textContent=t.value,t.addEventListener("input",()=>{r.textContent=t.value}),n.appendChild(r),o.appendChild(n);let y=document.createElement("div");y.className="admin-widget-row",y.style.alignItems="flex-start";let _=document.createElement("span");_.className="lbl",_.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",y.appendChild(_);let k=document.createElement("textarea");k.className="admin-widget-textarea",k.value=(c.messages||[]).join(`
`),k.rows=3,k.placeholder=ServerI18n.t("widgetTickerPlaceholder"),k.addEventListener("change",()=>{let D=k.value.split(`
`).filter(G=>G.trim());M(i.id,{messages:D})}),y.appendChild(k),o.appendChild(y)}function m(o,i){let c=i.config||{};o.appendChild(b(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",c.text||"",n=>M(i.id,{text:n}))),o.appendChild(b(window.ServerI18n?.t?.("size")||"SIZE",String(c.fontSize||24),n=>M(i.id,{fontSize:parseInt(n)||24}),"number"))}function b(o,i,c,n="text"){let a=document.createElement("div");a.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=o,a.appendChild(t);let r=document.createElement("input");return r.type=n,r.value=i,r.className="admin-widget-input",r.addEventListener("change",()=>c(r.value)),a.appendChild(r),a}function p(o,i,c,n){let a=document.createElement("div");a.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=o,a.appendChild(t);let r=document.createElement("select");return r.className="admin-widget-select",i.forEach(y=>{let _=document.createElement("option");_.value=y,_.textContent=y,y===c&&(_.selected=!0),r.appendChild(_)}),r.addEventListener("change",()=>n(r.value)),a.appendChild(r),a}})})()});var un=we(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let v=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function f(){let E=window.ADMIN_ROUTES||{},O={};return v.forEach($=>{let q=E[$];q&&q.title&&(O[$]={title:q.title,kicker:q.kicker||$.toUpperCase()})}),O}let l=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation",tab:"ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets",section:"sec-emojis"},{label:"Stickers",route:"assets",section:"sec-stickers"},{label:"Sounds",route:"assets",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"fingerprints",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],L=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function F(){let E=document.querySelector('meta[name="csrf-token"]');return E&&E.content||""}function x(E,O){if(typeof window.csrfFetch=="function")return window.csrfFetch(E,O);let $=Object.assign({credentials:"same-origin"},O||{}),q=new Headers(O&&O.headers||{});return q.set("X-CSRF-Token",F()),$.headers=q,fetch(E,$)}function W(E,O){typeof window.showToast=="function"&&window.showToast(E,O!==!1)}let R=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>x("/effects/reload",{method:"POST"}).then(E=>W(E.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),E.ok)).catch(()=>W(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>x("/admin/poll/reset",{method:"POST"}).then(E=>W(E.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),E.ok)).catch(()=>W(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return x("/admin/history/clear",{method:"POST"}).then(O=>W(O.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),O.ok)).catch(()=>W(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],N=null,M=null,B=null,C="",w=[],P=[],A=0,T=null,I=null,H=null,S=15e3;function g(E){return String(E??"").replace(/[&<>"']/g,O=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[O])}function h(E,O){if(!O)return 0;let $=String(E||"").toLowerCase(),q=O.toLowerCase(),Y=0,V=0,U=0,te=0;for(;Y<$.length&&V<q.length;)$[Y]===q[V]?(V++,te++,U+=2+te):te=0,Y++;return V<q.length?-1:($.startsWith(q)&&(U+=10),U)}function u(){let E=document.createElement("div");E.className="admin-cmdk",E.setAttribute("hidden",""),E.setAttribute("aria-hidden","true"),E.innerHTML=`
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
    `,document.body.appendChild(E),N=E,M=E.querySelector(".admin-cmdk-input"),B=E.querySelector(".admin-cmdk-list"),E.addEventListener("click",O=>{O.target.matches("[data-cmdk-close]")&&G()}),M.addEventListener("input",O=>{C=O.target.value,y()}),M.addEventListener("keydown",s),B.addEventListener("click",O=>{let $=O.target.closest("[data-cmdk-idx]");$&&(A=parseInt($.dataset.cmdkIdx,10)||0,d())})}function s(E){if(E.key==="Escape"){E.preventDefault(),G();return}if(E.key==="ArrowDown"){E.preventDefault(),e(1);return}if(E.key==="ArrowUp"){E.preventDefault(),e(-1);return}if(E.key==="Enter"){E.preventDefault(),d();return}}function e(E){if(!w.length)return;A=(A+E+w.length)%w.length,k();let O=B.querySelector(`[data-cmdk-idx="${A}"]`);O&&O.scrollIntoView({block:"nearest"})}function d(){let E=w[A];if(E){if(E.type==="route")window.location.hash="#/"+E.route,G();else if(E.type==="setting")window.location.hash="#/"+E.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let O=document.getElementById(E.section);O&&(O.scrollIntoView({behavior:"smooth",block:"start"}),O.tagName==="DETAILS"&&!O.open&&(O.open=!0))},80),G();else if(E.type==="message")window.location.hash="#/messages",G();else if(E.type==="user")window.location.hash="#/system",setTimeout(()=>{let O=document.getElementById("sec-fingerprints");O&&O.scrollIntoView({behavior:"smooth",block:"start"})},80),G();else if(E.type==="theme"){let O=window.AdminThemes;(O&&O.activate?O.activate(E.id):Promise.resolve({ok:!1})).then($=>{$.ok?(W(ServerI18n.t("cmdkThemeApplied",{name:E.label}),!0),H=null):W(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>W(ServerI18n.t("cmdkThemeApplyFailed"),!1)),G()}else if(E.type==="action"){try{let O=E.action&&E.action();O&&typeof O.then=="function"&&O.catch(()=>{})}catch{}G()}}}let m={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function b(E){return Object.entries(f()).map(([O,$])=>{let q=Math.max(h($.title,E),h(O,E)),Y=m[O];return{type:"route",route:O,label:$.title,sub:Y?ServerI18n.t(Y):"",icon:"\u25C7",score:q}}).filter(O=>O.score>=0)}function p(E){let O=f()[E];if(!O)return"";let $="adminRouteTitle_"+E,q=ServerI18n.t($);return q!==$?q:O.title}function o(E){return l.map(O=>{let $=O.labelKey?ServerI18n.t(O.labelKey):O.label;return{type:"setting",route:O.route,tab:O.tab,section:O.section,label:p(O.route.split("/")[0])?`${p(O.route.split("/")[0])} \u203A ${$}`:$,sub:"",icon:"\u2699",score:h($,E)}}).filter(O=>O.score>=0)}function i(E){return T?(T.records||[]).map($=>{let q=$.text||$.message||"",Y=$.nickname||$.user||"guest",V=($.timestamp||"").slice(11,19)||"\u2014",U=($.fingerprint||$.fp||"").slice(0,8);return{type:"message",label:`${q}  \xB7  @${Y}`,sub:U?`${V} \xB7 fp:${U}`:V,icon:"\u{1F4AC}",score:Math.max(h(q,E),h(Y,E))}}).filter($=>$.score>=0):[]}function c(E){if(!H)return[];let O=H.records||[],$=H.active||"";return O.map(q=>{let Y=q.label||q.display_name||q.name||"",V=q.description||ServerI18n.t("cmdkThemeDefaultDesc"),U=q.name===$;return{type:"theme",id:q.name,label:U?ServerI18n.t("cmdkThemeActive",{name:Y}):Y,sub:V,icon:"\u{1F3A8}",score:Math.max(h(Y,E),h(q.name||"",E),h(V,E))}}).filter(q=>q.score>=0)}function n(E){return R.map(O=>{let $=ServerI18n.t(O.labelKey),q=O.subKey?ServerI18n.t(O.subKey):O.sub;return{type:"action",id:O.id,label:$,sub:q,icon:"\u26A1",action:O.action,score:Math.max(h($,E),h(O.id,E),h(q,E))}}).filter(O=>O.score>=0)}function a(E){return I?(I.records||[]).map($=>{let q=$.fingerprint||$.fp||$.id||"",Y=$.ip||$.last_ip||"",V=$.nickname||"";return{type:"user",label:V?`@${V}  \xB7  ${q.slice(0,12)}\u2026`:`${q.slice(0,12)}\u2026`,sub:`user \xB7 ${Y||ServerI18n.t("cmdkIpUnknown")}`,icon:"\u{1F464}",score:Math.max(h(q,E),h(Y,E),h(V,E))}}).filter($=>$.score>=0):[]}async function t(){let E=Date.now(),O=[];(!T||E-T.at>S)&&O.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then($=>$.ok?$.json():null).then($=>{T={at:E,records:$&&$.records||[]}}).catch(()=>{T={at:E,records:[]}})),(!I||E-I.at>S)&&O.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then($=>$.ok?$.json():null).then($=>{I={at:E,records:$&&$.records||[]}}).catch(()=>{I={at:E,records:[]}})),(!H||E-H.at>S)&&O.push(fetch("/admin/themes",{credentials:"same-origin"}).then($=>$.ok?$.json():null).then($=>{H={at:E,records:$&&$.themes||[],active:$&&$.active||""}}).catch(()=>{H={at:E,records:[],active:""}})),O.length&&await Promise.all(O)}let r={actions:5,pages:5,messages:4};async function y(){await t();let E=C.trim(),O={action:n(E),route:b(E),setting:o(E),theme:c(E),message:i(E),user:a(E)};w=[],P=[],L.forEach($=>{let q=$.types.reduce((Y,V)=>Y.concat(O[V]||[]),[]).sort((Y,V)=>V.score-Y.score).slice(0,r[$.id]||5);q.length&&(P.push({id:$.id,labelKey:$.labelKey,from:w.length,count:q.length}),w=w.concat(q))}),A=0,k()}function _(E){return E.icon||{route:"\u25C7",setting:"\u2699",message:"\u{1F4AC}",user:"\u{1F464}",theme:"\u{1F3A8}",action:"\u26A1"}[E.type]||"\xB7"}function k(){if(!w.length){B.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let E=[];P.forEach(O=>{E.push(`<li class="admin-cmdk-group" role="presentation">${g(ServerI18n.t(O.labelKey))}</li>`);for(let $=O.from;$<O.from+O.count;$++){let q=w[$],Y=$===A;E.push(`
        <li class="admin-cmdk-row ${Y?"is-active":""}"
            data-cmdk-idx="${$}" role="option" aria-selected="${Y}">
          <span class="admin-cmdk-icon" aria-hidden="true">${g(_(q))}</span>
          <span class="admin-cmdk-label">${g(q.label)}</span>
          <span class="admin-cmdk-sub">${g(q.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${Y?"\u21B5":""}</span>
        </li>`)}}),B.innerHTML=E.join("")}function D(){N||u(),N.removeAttribute("hidden"),N.setAttribute("aria-hidden","false"),N.classList.add("is-open"),C="",M.value="",y(),setTimeout(()=>M.focus(),20)}function G(){N&&(N.setAttribute("hidden",""),N.setAttribute("aria-hidden","true"),N.classList.remove("is-open"))}function z(){return!!(N&&!N.hasAttribute("hidden"))}window.AdminCommandPalette={open:D,close:G,isOpen:z,toggle:()=>z()?G():D()}})()});var mn=we(()=>{(function(){"use strict";let v="sec-sessions-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(u){return String(u).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},l={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function L(u){if(u=Number(u)||0,u<=0)return"\u2014";var s=Math.floor(u/3600),e=Math.floor(u%3600/60),d=u%60;return s>0?s+"h "+e+"m":e>0?e+"m":d+"s"}function F(u){if(!u)return"\u2014";try{var s=typeof u=="number"?new Date(u<1e12?u*1e3:u):new Date(u);return s.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(u)}}function x(){return'<div id="'+v+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function W(){return'<div class="admin-sessions-th"><span>'+f(ServerI18n.t("sessionsColSession"))+"</span><span>"+f(ServerI18n.t("sessionsColMessages"))+"</span><span>"+f(ServerI18n.t("sessionsColViewers"))+"</span><span>"+f(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function R(u){return u.name||ServerI18n.t("sessionsFallbackName",{id:(u.id||"").slice(0,12)})}function N(){var u=document.getElementById("admin-sessions-table-body");if(u){if(l.loading){window.AdminSkeletons?(u.innerHTML="",u.appendChild(window.AdminSkeletons.listRows({rows:5}))):u.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!l.sessions.length){u.innerHTML="";var s=window.AdminEmpty.render("sessions");s.dataset.emptyKind="sessions",u.appendChild(s);return}var e=l.sessions.map(function(d){var m=f(d.id||"");return'<div class="admin-sessions-tr'+(d.is_live?" is-live":"")+'" data-session-id="'+m+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(d.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+f(R(d))+'<span class="admin-sessions-td-sub">'+f(F(d.started_at))+'</span></span><span class="admin-sessions-td-num">'+(Number(d.msg_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+(Number(d.viewer_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+f(L(d.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+m+'">'+f(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");u.innerHTML=W()+e}}var M=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function B(){var u=document.querySelector("[data-sessions-export]");if(u){if(!l.exportId){u.hidden=!0,u.innerHTML="";return}var s=l.sessions.find(function(d){return d.id===l.exportId});if(!s){l.exportId=null,u.hidden=!0,u.innerHTML="";return}var e=M.map(function(d){return'<button type="button" class="admin-sx-export__seg'+(d.id===l.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+d.id+'" aria-pressed="'+(d.id===l.exportFormat?"true":"false")+'">'+f(ServerI18n.t(d.labelKey))+"</button>"}).join("");u.hidden=!1,u.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+f(ServerI18n.t("sessionsExportTitle",{name:R(s)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+f(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+e+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(l.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+f(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+f(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+f(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+f(ServerI18n.t("sessionsDownloadBtn",{fmt:l.exportFormat.toUpperCase()}))+"</button></div>"}}function C(){if(l.exportId){var u="/admin/sessions/"+encodeURIComponent(l.exportId)+"/export?format="+encodeURIComponent(l.exportFormat)+"&include_pii="+(l.exportPii?"1":"0"),s=document.createElement("a");s.href=u,s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}}async function w(){var u=l.exportId;if(u)try{var s=await fetch("/admin/sessions/"+encodeURIComponent(u)+"/export?format=json",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);var e=await s.json(),d=(e.records||[]).slice(0,500);if(!d.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var m=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:d,speedMultiplier:1})});if(m.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!m.ok)throw new Error("HTTP "+m.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function P(){N(),B()}async function A(){l.loading=!0,N();try{var[u,s]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),e=[],d=[];if(u.ok){var m=await u.json();e=Array.isArray(m.sessions)?m.sessions:[],e.forEach(function(a){a._explicit=!0})}if(s.ok){var b=await s.json();d=Array.isArray(b.sessions)?b.sessions:[]}var p=e.slice(),o=new Set(e.map(function(a){return a.id}));d.forEach(function(a){o.has(a.id)||p.push(a)}),p.sort(function(a,t){var r=typeof a.started_at=="number"?a.started_at:Date.parse(a.started_at||0),y=typeof t.started_at=="number"?t.started_at:Date.parse(t.started_at||0);return y-r});try{var i=await fetch("/admin/session/current",{credentials:"same-origin"});if(i.ok){var c=await i.json();if(c.status==="live"){var n=Object.assign({},c,{id:c.id,ended_at:null,is_live:!0,msg_count:0,viewer_count:0,_explicit:!0});p.unshift(n)}}}catch{}l.sessions=p,l.total=p.length}catch(a){console.error("[admin-sessions] fetch error:",a),l.sessions=[],l.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:a.message||""}),!1)}finally{l.loading=!1,P()}}function T(u){u&&(window.location.hash="#/session-detail?id="+encodeURIComponent(u))}function I(u){l.exportId=u,B();var s=document.querySelector("[data-sessions-export]");s&&s.scrollIntoView({block:"nearest"})}function H(){var u=document.getElementById(v);u&&(u.addEventListener("click",function(s){var e=s.target.closest("[data-sessions-export-open]");if(e){s.stopPropagation(),I(e.dataset.sessionsExportOpen);return}if(s.target.closest("[data-sessions-export-close]")){l.exportId=null,B();return}var d=s.target.closest("[data-sessions-export-fmt]");if(d){l.exportFormat=d.dataset.sessionsExportFmt,B();return}if(s.target.closest("[data-sessions-replay]")){w();return}if(s.target.closest("[data-sessions-download]")){C();return}var m=s.target.closest(".admin-sessions-tr");m&&T(m.dataset.sessionId||null)}),u.addEventListener("change",function(s){var e=s.target.closest("[data-sessions-export-pii]");e&&(l.exportPii=!!e.checked)}),u.addEventListener("keydown",function(s){if(!(s.key!=="Enter"&&s.key!==" ")){var e=s.target.closest(".admin-sessions-tr");e&&(s.preventDefault(),T(e.dataset.sessionId||null))}}))}function S(){var u=document.querySelector(".admin-dash-grid"),s=document.getElementById(v);if(!(!u||!s)){var e=u.dataset.activeLeaf||"dashboard";s.style.display=e==="sessions"?"":"none"}}function g(){var u=document.getElementById("settings-grid");!u||document.getElementById(v)||(u.insertAdjacentHTML("beforeend",x()),H(),A(),S())}function h(){if(window.DANMU_CONFIG?.session?.logged_in){var u=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&g(),S()});u.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",S),document.addEventListener("admin-panel-rendered",function(){g(),S()}),g()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h()})()});var pn=we(()=>{(function(){"use strict";let v="sec-session-detail-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(_){return String(_).replace(/[&<>"']/g,function(k){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]})},l={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},L=!1,F={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function x(){let _=window.location.hash||"",k=_.indexOf("?");if(k===-1)return null;let D=_.slice(k+1);return new URLSearchParams(D).get("id")||null}function W(_){if(!_)return"\u2014";try{let k=new Date(_);if(isNaN(k.getTime()))return String(_);let D=G=>String(G).padStart(2,"0");return`${k.getFullYear()}-${D(k.getMonth()+1)}-${D(k.getDate())} ${D(k.getHours())}:${D(k.getMinutes())}:${D(k.getSeconds())}`}catch{return String(_)}}function R(_){if(!_||_<0)return"\u2014";let k=Math.round(Number(_)),D=Math.floor(k/3600),G=Math.floor(k%3600/60),z=k%60;return D>0?`${D}h ${G}m ${z}s`:G>0?`${G}m ${z}s`:`${z}s`}function N(_,k){if(!_||!k)return"";try{let D=Math.max(0,Math.round((new Date(_)-new Date(k))/1e3)),G=Math.floor(D/60),z=D%60;return`+${String(G).padStart(2,"0")}:${String(z).padStart(2,"0")}`}catch{return""}}function M(_){let k=Number(_);return isNaN(k)?"\u2014":k.toLocaleString()}function B(_){if(!_)return"#64748b";let k=0;for(let G=0;G<_.length;G++)k=k*31+_.charCodeAt(G)>>>0;return`hsl(${k%360}, 60%, 60%)`}function C(){return`
      <div id="${v}" class="admin-sd-page hud-page-stack lg:col-span-2">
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
    `}async function w(_){if(!_){S(ServerI18n.t("sessionDetailErrMissingId"));return}H(!0);try{let k=await fetch(`/admin/sessions/${encodeURIComponent(_)}`,{credentials:"same-origin"});if(k.status===404&&(k=await fetch(`/admin/session/archive/${encodeURIComponent(_)}`,{credentials:"same-origin"})),!k.ok)throw new Error(`HTTP ${k.status}`);let D=await k.json();l.session=D.session||null,l.records=D.records||[],l.density=D.density||[],H(!1),g(),P()}catch(k){H(!1),S(ServerI18n.t("sessionDetailErrLoadFailed",{msg:k.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function P(){if(l.sessionId)try{let _=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(l.sessionId)}`,{credentials:"same-origin"});if(!_.ok)return;let k=await _.json();l.annotations=Array.isArray(k.annotations)?k.annotations:[],m()}catch{}}function A(){let _=l.session;if(!_)return 0;if(_.duration_s)return Math.round(_.duration_s*1e3);if(_.duration)return Math.round(_.duration*1e3);let k=_.started_at||_.start_time,D=_.ended_at||_.end_time;if(k&&D)try{return Math.max(0,new Date(D)-new Date(k))}catch{return 0}return l.density&&l.density.length?l.density.length*60*1e3:0}function T(_){let k=Date.parse(_||0);if(Number.isNaN(k))return"\u2014";let D=new Date(k),G=z=>String(z).padStart(2,"0");return`${G(D.getHours())}:${G(D.getMinutes())}:${G(D.getSeconds())}`}function I(_){let k=Math.floor(_/1e3),D=Math.floor(k/3600),G=Math.floor(k%3600/60),z=k%60,E=O=>String(O).padStart(2,"0");return D>0?`${E(D)}:${E(G)}:${E(z)}`:`${E(G)}:${E(z)}`}function H(_){l.loading=_;let k=document.querySelector("[data-sd-loading]"),D=document.querySelector("[data-sd-error]");k&&(k.hidden=!_),D&&_&&(D.hidden=!0);let G=document.querySelector("[data-sd-timeline-wrap]");if(G&&window.AdminSkeletons){let z=G.querySelector("[data-sd-timeline-skel]");_?(G.hidden=!1,z||(z=window.AdminSkeletons.chart(),z.setAttribute("data-sd-timeline-skel","1"),G.appendChild(z))):z&&z.remove()}}function S(_){l.error=_;let k=document.querySelector("[data-sd-error]"),D=document.querySelector("[data-sd-error-msg]");k&&(k.hidden=!1),D&&(D.textContent=_),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(G){let z=document.querySelector(`[${G}]`);z&&(z.hidden=!0)})}function g(){h(),u(),s(),d(),m();let _=document.querySelector("[data-sd-error]");_&&(_.hidden=!0)}function h(){let _=l.session,k=document.querySelector("[data-sd-session-header]");if(!k)return;k.hidden=!1;let D=document.querySelector("[data-sd-session-id]"),G=document.querySelector("[data-sd-meta-start]"),z=document.querySelector("[data-sd-meta-duration]"),E=document.querySelector("[data-sd-title]"),O=_&&(_.session_id||_.id)||l.sessionId||"\u2014";D&&(D.textContent=O),G&&(G.textContent=W(_&&(_.started_at||_.start_time))),z&&(z.textContent=R(_&&(_.duration_s||_.duration))),E&&(E.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(O).slice(-8)}))}function u(){let _=l.session;if(!_)return;let k=document.querySelector("[data-sd-kpis]");k&&(k.hidden=!1);let D=function(O,$,q){let Y=document.querySelector(`[data-sd-stat="${O}"]`);Y&&(Y.textContent=$);let V=document.querySelector(`[data-sd-stat-sub="${O}"]`);V&&(V.textContent=q||"")};D("msg_count",M(_.msg_count)),D("viewer_count",M(_.viewer_count));let G=Array.isArray(l.density)?l.density:[];if(G.length){let O=0,$=0;G.forEach(function(V,U){V>O&&(O=V,$=U)});let q=Date.parse(_.started_at||_.start_time||0),Y="";if(!Number.isNaN(q)){let V=new Date(q+$*6e4),U=te=>String(te).padStart(2,"0");Y=`${U(V.getHours())}:${U(V.getMinutes())}`}D("peak",M(O),Y)}else D("peak","\u2014","");let z=Number(_.blocked_count)||0;D("blocked",M(z));let E=document.querySelector("[data-sd-blocked-btn]");E&&(E.textContent=ServerI18n.t("sessionDetailStatBlocked")+(z?" "+z:""),E.disabled=z===0)}function s(){let _=document.querySelector("[data-sd-timeline-wrap]"),k=document.querySelector("[data-sd-timeline]"),D=document.querySelector("[data-sd-timeline-axis]"),G=document.querySelector("[data-sd-peak-label]");if(!_||!k||!D)return;let z=l.density;if(!z||z.length===0){_.hidden=!0;return}_.hidden=!1;let E=Math.max(1,...z),O=0;z.forEach(function(te,K){te>z[O]&&(O=K)});let $=z.map(function(te,K){let Q=Math.max(2,Math.round(te/E*100));return`<div class="admin-sd-bar${K===O?" is-peak":""}" style="height:${Q}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:te,minute:K+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:te})}"></div>`}).join("");k.innerHTML=$;let q=l.session,Y=W(q&&(q.started_at||q.start_time)).slice(11,16)||"00:00",V=W(q&&(q.ended_at||q.end_time)).slice(11,16)||"",U=z.length>2?`+${Math.round(z.length/2)}min`:"";D.innerHTML=`
      <span class="admin-sd-axis-label">${f(Y)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${f(U)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${f(V)}</span>
    `,G&&(G.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:z[O],minute:O}))}function e(){let _=(l.msgQuery||"").trim().toLowerCase();return l.records.filter(function(k){let D=(k.status||"shown")==="blocked";return l.msgFilter==="blocked"&&!D?!1:_?String(k.text||"").toLowerCase().indexOf(_)!==-1||String(k.nickname||"").toLowerCase().indexOf(_)!==-1:!0})}function d(){let _=document.querySelector("[data-sd-msgs-wrap]"),k=document.querySelector("[data-sd-msgs-list]");if(!_||!k)return;if(!l.records.length){_.hidden=!0;return}_.hidden=!1;let D=e().slice(0,300);if(!D.length){k.innerHTML='<div class="admin-sd-msgs-empty">'+f(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}k.innerHTML=D.map(function(G){let z=(G.status||"shown")==="blocked",E=B(G.fingerprint||G.fp||""),O=T(G.timestamp||G.created_at),$=String(G.nickname||"").trim();return`
        <div class="admin-sd-msg-row${z?" is-blocked":""}">
          <span class="admin-sd-msg-time">${f(O)}</span>
          <span class="admin-sd-msg-dot" style="background:${E}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${f(G.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${f(ServerI18n.t("deliveryStatus_"+(G.status||"shown")))}
            ${G.delivery_reason?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("deliveryReason_"+G.delivery_reason))}</span>`:""}
            ${z&&G.blockedBy?`<span class="admin-sd-msg-rule">${f(ServerI18n.t("sessionDetailBlockedBy",{rule:G.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${f($||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function m(){let _=l.annotations||[],k=A(),D=document.querySelector("[data-sd-ann-count]");D&&(D.textContent=_.length?`${_.length} ANNOTATIONS`:"");let G=document.querySelector("[data-sd-ann-head]");G&&(G.textContent=_.length?`ANNOTATIONS \xB7 ${_.length}`:"ANNOTATIONS");let z=document.querySelector("[data-sd-ann-layer]");z&&(!k||_.length===0?z.innerHTML="":z.innerHTML=_.map(function($){let q=F[$.label]||F.note,Y=Math.min(100,Math.max(0,$.ts_ms/k*100)),V=$.id===l.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${q.shape}${V?" is-active":""}"
              data-sd-ann-marker="${f($.id)}"
              style="left:${Y.toFixed(2)}%;--ann-color:${q.color}"
              title="${f(q.label)} \xB7 ${I($.ts_ms)}"
              aria-label="${f(q.label)} at ${I($.ts_ms)}: ${f($.note||"")}">
              ${q.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${V?`<span class="admin-sd-ann-tip"><span style="color:${q.color}">${q.icon}</span> ${f(($.note||"").slice(0,40))}${($.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let E=document.querySelector("[data-sd-ann-legend]");E&&(E.innerHTML=Object.keys(F).map(function($){let q=F[$],Y=q.shape==="square"?"2px":q.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${q.color};border-radius:${Y}"></span>
          <span class="admin-sd-ann-legend-label">${q.label}</span>
        </span>`}).join(""));let O=document.querySelector("[data-sd-ann-list]");if(O){if(_.length===0){O.innerHTML="";let $=window.AdminEmpty.renderCustom({icon:"\u{1F4CC}",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});$.dataset.emptyKind="session-annotations",O.appendChild($);return}O.innerHTML=_.map(function($){let q=F[$.label]||F.note,Y=$.id===l.activeAnnId,U=($.note||"").length>80?($.note||"").slice(0,80)+"\u2026":$.note||"";return`
        <div class="admin-sd-ann-row${Y?" is-active":""}" data-sd-ann-row="${f($.id)}">
          <span class="admin-sd-ann-ts" style="color:${q.color}">${I($.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${q.color}">${q.icon} ${q.label}</span>
          <span class="admin-sd-ann-note">${f(U)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${f($.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function b(_){if(!l.sessionId)return;let k=window.HudConfirm;if(!k){let q=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:I(_)}),"");q!=null&&q.trim()&&p(_,"note",q.trim());return}let G="highlight",z="",E=document.createElement("div");E.className="admin-sd-ann-modal-body",E.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${I(_)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(F).map(function(q){let Y=F[q];return`
              <button type="button" class="admin-sd-ann-modal-lbl${q==="highlight"?" is-active":""}"
                data-ann-label="${q}" style="--ann-color:${Y.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${Y.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${Y.label}</span>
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
      </div>`,E.addEventListener("click",function(q){let Y=q.target.closest("[data-ann-label]");Y&&(G=Y.dataset.annLabel,E.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(V){V.classList.toggle("is-active",V===Y)}))});let O=E.querySelector("[data-ann-modal-note]"),$=E.querySelector("[data-ann-modal-counter]");O.addEventListener("input",function(){z=O.value,$.textContent=`${z.length} / 280`}),setTimeout(function(){O&&O.focus()},50),k.open({icon:"\u{1F4CC}",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:E,width:460}).then(function(q){q&&p(_,G,O.value.trim())})}async function p(_,k,D){if(l.sessionId)try{let G=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:l.sessionId,ts_ms:Math.max(0,Math.round(_)),label:k||"note",note:D||""})});if(!G.ok)throw new Error(`HTTP ${G.status}`);let z=await G.json();z.annotation&&(l.annotations.push(z.annotation),l.annotations.sort(function(E,O){return E.ts_ms-O.ts_ms}),l.activeAnnId=z.annotation.id,m(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(G){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:G.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function o(_){if(_)try{let k=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(_)}`,{method:"DELETE",credentials:"same-origin"});if(!k.ok)throw new Error(`HTTP ${k.status}`);l.annotations=l.annotations.filter(function(D){return D.id!==_}),l.activeAnnId===_&&(l.activeAnnId=null),m(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(k){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:k.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function i(_){let k=document.querySelector("[data-sd-timeline-inner]"),D=document.querySelector("[data-sd-ann-hover]");if(!k||!D)return;let G=k.getBoundingClientRect();if(!G.width)return;let z=_.clientX-G.left,E=Math.min(1,Math.max(0,z/G.width)),O=A();if(!O){D.hidden=!0;return}let $=Math.round(E*O);l.hoverTsMs=$,D.hidden=!1,D.style.left=`${(E*100).toFixed(2)}%`,D.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:I($)})}function c(){let _=document.querySelector("[data-sd-ann-hover]");_&&(_.hidden=!0),l.hoverTsMs=null}function n(_){if(_.target.closest("[data-sd-ann-marker]"))return;let k=document.querySelector("[data-sd-timeline-inner]");if(!k)return;let D=k.getBoundingClientRect();if(!D.width)return;let G=_.clientX-D.left,z=Math.min(1,Math.max(0,G/D.width)),E=A();E&&b(Math.round(z*E))}async function a(){if(l.sessionId)try{let _=l.records.slice(0,500);if(!_.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let k=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:_,speedMultiplier:1})});if(k.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!k.ok)throw new Error("HTTP "+k.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function t(_,k){if(_==="back")window.location.hash="#/history/sessions";else if(_==="retry")l.sessionId&&w(l.sessionId);else if(_==="export"){if(!l.sessionId)return;let D=document.createElement("a");D.href="/admin/sessions/"+encodeURIComponent(l.sessionId)+"/export?format=csv",D.rel="noopener",document.body.appendChild(D),D.click(),D.remove()}else if(_==="replay")a();else if(_==="add-annotation"){let D=A(),G=l.hoverTsMs!=null?l.hoverTsMs:Math.round(D/2);b(G)}}function r(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let k=x();if(!k){l.sessionId=null,S(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}l.sessionId=k,w(k)}function y(){let _=document.getElementById("settings-grid");if(!_)return;let k=document.getElementById(v);k||(_.insertAdjacentHTML("beforeend",C()),k=document.getElementById(v),m()),k&&k.dataset.sdBound!=="1"&&(k.dataset.sdBound="1",k.addEventListener("click",function(D){let G=D.target.closest("[data-sd-ann-del]");if(G){D.stopPropagation(),o(G.dataset.sdAnnDel);return}let z=D.target.closest("[data-sd-ann-marker]");if(z){D.stopPropagation(),l.activeAnnId=z.dataset.sdAnnMarker,m();let Y=document.querySelector(`[data-sd-ann-row="${l.activeAnnId}"]`);Y&&Y.scrollIntoView&&Y.scrollIntoView({block:"nearest",behavior:"smooth"});return}let E=D.target.closest("[data-sd-ann-row]");if(E){l.activeAnnId=E.dataset.sdAnnRow,m();return}if(D.target.closest("[data-sd-timeline-inner]")){n(D);return}let $=D.target.closest("[data-sd-action]");if($){D.preventDefault(),t($.dataset.sdAction,$);return}let q=D.target.closest("[data-sd-filter]");q&&(l.msgFilter=q.dataset.sdFilter,k.querySelectorAll("[data-sd-filter]").forEach(function(Y){Y.classList.toggle("is-active",Y===q)}),d())}),k.addEventListener("input",function(D){let G=D.target.closest("[data-sd-search]");G&&(l.msgQuery=G.value||"",d())}),k.addEventListener("mousemove",function(D){D.target.closest("[data-sd-timeline-inner]")&&i(D)}),k.addEventListener("mouseleave",function(D){D.target.closest&&D.target.closest("[data-sd-timeline-inner]")&&c()},!0)),l.sessionId=x(),l.sessionId?w(l.sessionId):S(ServerI18n.t("sessionDetailErrNoSessionSelected")),L||(L=!0,window.addEventListener("hashchange",r))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&y()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let k=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(v)&&k.indexOf("/session-detail")!==-1&&y(),window.addEventListener("admin-route-changed",function(D){(D&&D.detail&&D.detail.route)==="session-detail"&&y()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&y()})})})()});var fn=we(()=>{(function(){"use strict";let v="sec-search-overview";var f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},l=20,L={query:"",scope:"session",blockedOnly:!1,who:"",shown:l,results:[],total:0,loading:!1,searched:!1},F=0;function x(){return'<div id="'+v+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+f(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+f(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+f(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+f(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+f(ServerI18n.t("searchWhoAria"))+'"><option value="">'+f(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+f(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+f(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function W(e){if(!e)return 200;for(var d=0,m=0;m<Math.min(e.length,6);m++)d=d*31+e.charCodeAt(m)&65535;return d%360}function R(e,d){if(!d||!e)return f(e||"");var m=f(e),b=f(d);try{var p=new RegExp("("+b.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return m.replace(p,'<mark class="admin-search-hit">$1</mark>')}catch{return m}}function N(e){if(!e)return"\u2014";try{var d=new Date(e);return d.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return e}}function M(){var e=L.results;return L.blockedOnly&&(e=e.filter(function(d){return(d.status||"shown")==="blocked"})),L.who&&(e=e.filter(function(d){return(d.nickname||"")===L.who})),e}function B(){var e=document.getElementById("admin-search-count");if(e){if(!L.searched||!L.query.trim()){e.textContent="";return}e.textContent=ServerI18n.t("searchResultCount",{n:M().length})}}function C(){var e=document.querySelector("[data-search-who]");if(e){var d=[];L.results.forEach(function(b){var p=(b.nickname||"").trim();p&&d.indexOf(p)===-1&&d.push(p)}),d.sort();var m=L.who;e.innerHTML='<option value="">'+f(ServerI18n.t("searchWhoAnyone"))+"</option>"+d.map(function(b){return'<option value="'+f(b)+'"'+(b===m?" selected":"")+">"+f(b)+"</option>"}).join("")}}function w(){var e=document.getElementById("admin-search-results"),d=document.getElementById("admin-search-empty-state"),m=document.getElementById("admin-search-export-btn");if(e){e.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(n){n.remove()});var b=function(n){d&&(d.style.display="block",d.textContent=n),m&&(m.hidden=!0)};if(L.loading)return b(ServerI18n.t("searchSearching"));if(!L.searched)return b(ServerI18n.t("searchPromptStart"));var p=M();if(p.length===0)return b(ServerI18n.t("searchNoMatch"));d&&(d.style.display="none"),m&&(m.hidden=!1);var o=Math.min(p.length,L.shown),i=document.createDocumentFragment();if(p.slice(0,o).forEach(function(n){var a=document.createElement("div");a.className="admin-search-row",a.innerHTML='<span class="admin-search-row__ts">'+f(N(n.timestamp))+'</span><span class="admin-search-row__text">'+R(n.text||"",L.query)+'</span><span class="admin-search-row__nick">'+f((n.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+f(ServerI18n.t("deliveryStatus_"+(n.status||"shown")))+(n.delivery_reason?"<br>"+f(ServerI18n.t("deliveryReason_"+n.delivery_reason)):"")+"</span></span>",i.appendChild(a)}),e.appendChild(i),p.length>o){var c=document.createElement("button");c.type="button",c.className="admin-search-more",c.dataset.searchMore="1",c.textContent=ServerI18n.t("searchMoreLeft",{n:p.length-o}),e.appendChild(c)}}}function P(){B(),C(),w()}async function A(){var e=L.query.trim();if(!e){L.loading=!1,L.searched=!1,L.results=[],L.total=0,P();return}L.loading=!0,P();try{var d="/admin/search?q="+encodeURIComponent(e);if(L.scope==="session"){var m=await I();m&&(d+="&since="+encodeURIComponent(m))}var b=Date.now(),p=await fetch(d,{credentials:"same-origin"}),o=Date.now()-b;if(!p.ok)throw new Error("HTTP "+p.status);var i=await p.json();L.results=Array.isArray(i.results)?i.results:[],L.total=typeof i.total=="number"?i.total:L.results.length,L.shown=l}catch(c){console.error("[admin-search] fetch error:",c),L.results=[],L.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:c.message||""}),!1)}finally{L.loading=!1,L.searched=!0,P()}}var T=null;async function I(){if(T!==null)return T;try{var e=await fetch("/admin/session/current",{credentials:"same-origin"});if(e.ok){var d=await e.json();if(d.status==="live"&&d.started_at)return T=new Date(d.started_at*1e3).toISOString(),T}}catch{}return T="",""}function H(){clearTimeout(F),F=setTimeout(A,300)}function S(){if(L.results.length){var e=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];L.results.forEach(function(p){var o=[p.nickname||"",p.fingerprint||"",p.timestamp||"",p.status||"",p.text||"",p.delivery_reason||""].map(function(i){return'"'+window.AdminUtils.csvSafeText(i).replace(/"/g,'""')+'"'});e.push(o.join(","))});var d=new Blob(["\uFEFF"+e.join(`
`)],{type:"text/csv;charset=utf-8"}),m=URL.createObjectURL(d),b=document.createElement("a");b.href=m,b.download="danmu-search-"+(L.query||"export")+".csv",document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(m)}}function g(){var e=document.getElementById(v);if(e){var d=document.getElementById("admin-search-input");d&&(d.addEventListener("input",function(){L.query=d.value,H()}),d.addEventListener("keydown",function(b){b.key==="Enter"&&(clearTimeout(F),L.query=d.value,A())})),e.addEventListener("click",function(b){var p=b.target.closest("[data-search-scope]");if(p){L.scope=p.dataset.searchScope,e.querySelectorAll("[data-search-scope]").forEach(function(i){i.classList.toggle("is-active",i===p)}),L.query.trim()&&H();return}var o=b.target.closest("[data-search-blocked]");if(o){L.blockedOnly=!L.blockedOnly,o.classList.toggle("is-active",L.blockedOnly),L.shown=l,P();return}if(b.target.closest("[data-search-more]")){L.shown+=l,w();return}}),e.addEventListener("change",function(b){var p=b.target.closest("[data-search-who]");p&&(L.who=p.value||"",L.shown=l,P())});var m=document.getElementById("admin-search-export-btn");m&&m.addEventListener("click",S)}}function h(){var e=document.querySelector(".admin-dash-grid"),d=document.getElementById(v);if(!(!e||!d)){var m=e.dataset.activeLeaf||"dashboard";d.style.display=m==="search"?"":"none"}}function u(){var e=document.getElementById("settings-grid");!e||document.getElementById(v)||(e.insertAdjacentHTML("beforeend",x()),g(),h())}function s(){if(window.DANMU_CONFIG?.session?.logged_in){var e=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&u(),h()});e.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",h),document.addEventListener("admin-panel-rendered",function(){u(),h()}),u()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})()});var vn=we(()=>{(function(){"use strict";let v="sec-api-tokens-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},l=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],L=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],F={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function x(n){if(!n)return"\u2014";try{let a=new Date(n);if(isNaN(a.getTime()))return String(n);let t=r=>String(r).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}`}catch{return String(n)}}function W(n){if(!n)return null;try{let a=new Date(n);if(isNaN(a.getTime()))return null;let t=r=>String(r).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())} ${t(a.getHours())}:${t(a.getMinutes())}`}catch{return null}}function R(n){let a=Number(n);return isNaN(a)?"0":a.toLocaleString()}function N(n){if(!n||n.enabled===!1)return"inactive";if(!n.expires_at)return"active";try{let a=new Date(n.expires_at).getTime(),t=Date.now();if(a<t)return"expired";if(a-t<168*3600*1e3)return"expiring"}catch{}return"active"}function M(n){if(!n)return 1/0;try{return Math.floor((Date.now()-new Date(n).getTime())/864e5)}catch{return 1/0}}function B(n){return!n||!n.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':n.map(function(a){let t="admin-ui-pill admin-at-scope-badge";return a==="admin:*"?t+=" is-danger":a.startsWith("fire:")?t+=" is-warn":a.startsWith("read:stats")?t+=" is-cyan":t+=" is-success",`<span class="${t}">${f(a)}</span>`}).join(" ")}function C(n){let a="admin-ui-dot admin-at-dot";return n==="active"?a+=" is-success":n==="expiring"?a+=" is-warn":n==="expired"?a+=" is-danger":a+=" is-muted",`<span class="${a}" aria-hidden="true"></span>`}function w(){let n=l.map(function(t){let r=t.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",_=`admin-ui-pill admin-at-scope-badge is-${t.badge==="red"?"danger":t.badge==="amber"?"warn":t.badge==="green"?"success":t.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${t.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${t.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${f(t.id)}"
          >
          <span class="${_}">${f(t.badgeTxt)}</span>
          <span class="admin-at-scope-label">${f(ServerI18n.t(t.labelKey))}</span>
          ${r}
        </label>
      `}).join(""),a=L.map(function(t){let r=t.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${t.days!==null?String(t.days):"null"}" ${r} class="sr-only">
          <span>${f(ServerI18n.t(t.labelKey))}</span>
        </label>
      `}).join("");return`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `}async function P(){H(!0);try{let n=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let a=await n.json();F.tokens=a.tokens||a||[],g()}catch(n){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{H(!1)}}async function A(n){F.creating=!0,S(!0),d();try{let a=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!a.ok){let y=await a.json().catch(()=>({}));throw new Error(y.error||y.message||`HTTP ${a.status}`)}let t=await a.json(),r=t.token||t.raw_token||t.access_token||null;F.newTokenRaw=r,h(r),s(),await P(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(a){e(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:a.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:a.message||""}),!1)}finally{F.creating=!1,S(!1)}}async function T(n,a){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${f(a||n)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let r=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"DELETE"});if(!r.ok){let y=await r.json().catch(()=>({}));throw new Error(y.error||y.message||`HTTP ${r.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await P()}catch(r){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:r.message||""}),!1)}}async function I(n,a){try{let t=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:a})});if(!t.ok){let r=await t.json().catch(()=>({}));throw new Error(r.error||r.message||`HTTP ${t.status}`)}window.showToast&&window.showToast(a?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await P()}catch(t){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:t.message||""}),!1)}}function H(n){let a=document.querySelector("[data-at-list-loading]");a&&(a.hidden=!n)}function S(n){let a=document.getElementById("adminAtSubmitBtn");a&&(a.disabled=n,a.textContent=n?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function g(){let n=F.tokens,a=document.querySelector("[data-at-empty]"),t=document.querySelector("[data-at-table-wrap]"),r=document.querySelector("[data-at-tbody]");if(!(!a||!t||!r)){if(!n||n.length===0){if(!a.firstElementChild&&window.AdminEmpty){let y=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});y.dataset.emptyKind="api-tokens",a.appendChild(y)}a.hidden=!1,t.hidden=!0;return}a.hidden=!0,t.hidden=!1,r.innerHTML=n.map(function(y){let _=N(y),k=C(_),D=y.scopes||y.scope||[],G=Array.isArray(D)?D:String(D).split(",").map(Y=>Y.trim()).filter(Boolean),E=M(y.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",O=_==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",$=_==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",q=y.last_used_at?`${W(y.last_used_at)||x(y.last_used_at)}<br><span class="admin-at-ip">${f(y.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${f(y.id||y.token_id||"")}">
          <td class="admin-at-td-label">
            ${k}
            <span class="admin-at-label-text">${f(y.label||y.name||"\u2014")}</span>
            ${E}${O}${$}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${f(y.prefix||y.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${B(G)}</div>
          </td>
          <td class="admin-at-td-used">${q}</td>
          <td class="admin-at-td-usage">${R(y.usage_count||y.use_count)}</td>
          <td class="admin-at-td-created">${x(y.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${f(y.id||y.token_id||"")}"
              data-token-enabled="${y.enabled===!1?"0":"1"}"
              title="${y.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${y.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${f(y.id||y.token_id||"")}"
              data-token-label="${f(y.label||y.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function h(n){let a=document.getElementById("adminAtSuccessBanner"),t=document.getElementById("adminAtTokenDisplay"),r=document.getElementById("adminAtCreateForm");a&&(a.hidden=!1),t&&n&&(t.value=n),r&&(r.style.opacity="0.5"),a&&a.scrollIntoView({behavior:"smooth",block:"nearest"})}function u(){let n=document.getElementById("adminAtSuccessBanner"),a=document.getElementById("adminAtCreateForm");n&&(n.hidden=!0),a&&(a.style.opacity=""),F.newTokenRaw=null}function s(){let n=document.getElementById("adminAtCreateForm");n&&n.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(r){r.classList.remove("is-active")});let a=document.querySelector("input[name='adminAtExpiry'][value='90']");if(a){a.checked=!0;let r=a.closest(".admin-at-expiry-btn");r&&r.classList.add("is-active")}let t=document.getElementById("adminAtAdminWarn");t&&(t.hidden=!0),d()}function e(n){let a=document.getElementById("adminAtFormError");a&&(a.hidden=!1,a.textContent=n)}function d(){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!0,n.textContent="")}function m(){let n=document.getElementById("adminAtLabel"),a=n?n.value.trim():"",t=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(k){t.push(k.value)});let r=document.querySelector("input[name='adminAtExpiry']:checked"),y=r?r.value:"90",_=y==="null"?null:parseInt(y,10);return{label:a,scopes:t,expiry_days:_}}function b(n){return n.label?n.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!n.scopes||n.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function p(n){if(n.preventDefault(),F.creating)return;d();let a=m(),t=b(a);if(t){e(t);return}A(a)}function o(){let n=F.newTokenRaw;if(!n)return;let a=document.getElementById("adminAtCopyBtn");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(n).then(function(){a&&(a.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){a.textContent=ServerI18n.t("apiTokensCopyBtn")},2500)),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCopied"),!0)}).catch(function(){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCopyFailed"),!1)});else{let t=document.getElementById("adminAtTokenDisplay");t&&(t.select(),document.execCommand("copy")),a&&(a.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){a.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))}}function i(){let n=document.getElementById(v);if(!n)return;n.addEventListener("click",function(y){let _=y.target.closest("[data-at-action]");if(_){let D=_.dataset.atAction;if(D==="revoke"){let G=_.dataset.tokenId,z=_.dataset.tokenLabel;T(G,z)}else if(D==="toggle"){let G=_.dataset.tokenId,z=_.dataset.tokenEnabled==="1";I(G,!z)}else D==="copy-token"&&o();return}let k=y.target.closest(".admin-at-expiry-btn");k&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(D){D.classList.remove("is-active")}),k.classList.add("is-active"))});let a=document.getElementById("adminAtScope_admin__");a&&a.addEventListener("change",function(){let y=document.getElementById("adminAtAdminWarn");y&&(y.hidden=!a.checked)});let t=document.getElementById("adminAtCreateForm");t&&t.addEventListener("submit",p);let r=document.querySelector("input[name='adminAtExpiry'][value='90']");if(r){let y=r.closest(".admin-at-expiry-btn");y&&y.classList.add("is-active")}}function c(){let n=document.getElementById("settings-grid");!n||document.getElementById(v)||(n.insertAdjacentHTML("beforeend",w()),i(),P())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&c()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&c()})})()});var hn=we(()=>{(function(){"use strict";let v="sec-wcag-overview",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})};function l(s){let e=s.replace(/^#/,""),d=e.length===3?e.split("").map(function(m){return m+m}).join(""):e;return[parseInt(d.slice(0,2),16)/255,parseInt(d.slice(2,4),16)/255,parseInt(d.slice(4,6),16)/255]}function L(s){return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)}function F(s){let e=l(s);return .2126*L(e[0])+.7152*L(e[1])+.0722*L(e[2])}function x(s,e){let d=F(s),m=F(e),b=Math.max(d,m),p=Math.min(d,m);return(b+.05)/(p+.05)}function W(s){return s>=7?"AAA":s>=4.5?"AA":s>=3?"AA-large":"fail"}function R(s,e){let d=F(e),m=[],b=l(s);for(let p=.05;p<=.6&&m.length<3;p+=.05){let i="#"+b.map(function(n){return Math.min(1,n+p)}).map(function(n){return Math.round(n*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),c=x(i,e);c>=4.5&&m.push({hex:i,ratio:c})}return m}let N=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],M={fg:"#FB7185",bg:"#000000"},B="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",C={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function w(){let s=N.filter(function(m){return W(x(m.fg,m.bg))!=="fail"}).length,e=N.length-s,d=Math.round(s/N.length*100);return`
      <div id="${v}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${P("PASS AA+",s,ServerI18n.t("wcagStatPassLabel"))}
              ${P("BELOW AA",e,ServerI18n.t("wcagStatFailLabel"))}
              ${P("PAIRS",N.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${P("PASS RATE",d+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:d})}">
                <div class="admin-wcag-meter-fill" style="width:${d}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${B}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${N.map(function(m,b){return A(m,b)}).join("")}
            </div>

            <div class="admin-wcag-guardrail">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlBuiltInGuardrail")}</span>
              ${ServerI18n.t("wcagGuardrailNote")}
            </div>
          </div>

          <!-- Right: single-pair tester -->
          <div class="admin-ui-card hud-page-col-gap admin-wcag-tester" data-wcag-tester>
            ${T()}
          </div>
        </div>
      </div>`}function P(s,e,d){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${f(String(e))}</span>
        <span class="hud-stat-tile-label">${f(d)}</span>
      </div>`}function A(s,e){let d=x(s.fg,s.bg),m=W(d),b=C[m],p=ServerI18n.t(s.nameKey),o=b.labelKey?ServerI18n.t(b.labelKey):b.label,i=m==="fail"?ServerI18n.t("wcagWarnFail"):m==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${B}"
        data-wcag-pair-idx="${e}" role="button" tabindex="0"
        aria-label="${f(ServerI18n.t("wcagPairAriaLabel",{name:p,ratio:d.toFixed(2),level:o.slice(2)}))}">
        <span class="admin-wcag-pair-name">${f(p)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${f(s.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${f(s.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${f(s.fg)}">${f(s.fg)} / ${f(s.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${d.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${b.mod}">${o}</span>
        ${i?`<span class="admin-wcag-warn">\u26A0 ${i}</span>`:""}
      </div>`}function T(){let s=x(M.fg,M.bg),e=W(s),d=C[e],m=d.labelKey?ServerI18n.t(d.labelKey):d.label,b=R(M.fg,M.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${I(ServerI18n.t("wcagForegroundLabel"),M.fg,"fg")}
        ${I(ServerI18n.t("wcagBackgroundLabel"),M.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${f(M.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${f(M.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${f(M.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${f(M.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${s.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${d.mod}">${m}</span>
      </div>

      <div class="admin-wcag-levels">
        ${H(ServerI18n.t("wcagCheckAANormal"),s>=4.5)}
        ${H(ServerI18n.t("wcagCheckAALarge"),s>=3)}
        ${H(ServerI18n.t("wcagCheckAAANormal"),s>=7)}
        ${H(ServerI18n.t("wcagCheckAAALarge"),s>=4.5)}
      </div>

      ${b.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${b.map(function(p){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${f(p.hex)}"
                title="${f(ServerI18n.t("wcagSuggApplyTitle",{ratio:p.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${f(M.bg)};color:${f(p.hex)}">${f(p.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${p.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function I(s,e,d){let m="wcag-tester-"+d;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${m}">${f(s)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${f(e)}"></span>
          <input type="text" id="${m}" class="admin-ui-input" data-wcag-tester-${d}
            aria-label="${f(ServerI18n.t("wcagHexAria",{label:s}))}"
            value="${f(e)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function H(s,e){return`<div class="admin-wcag-level ${e?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${e?"\u2713":"\u2717"}</span>
      <span>${f(s)}</span>
    </div>`}function S(){let s=document.getElementById(v);s&&(s.addEventListener("click",function(e){let d=e.target.closest("[data-wcag-pair-idx]");if(d){g(d);return}let m=e.target.closest("[data-wcag-sugg]");m&&(M.fg=m.dataset.wcagSugg,h())}),s.addEventListener("keydown",function(e){if(e.key!=="Enter"&&e.key!==" "&&e.key!=="Spacebar")return;let d=e.target.closest("[data-wcag-pair-idx]");d&&(e.preventDefault(),g(d))}),s.addEventListener("input",function(e){let d=e.target.closest("[data-wcag-tester-fg]"),m=e.target.closest("[data-wcag-tester-bg]");d&&/^#[0-9A-Fa-f]{6}$/.test(d.value)&&(M.fg=d.value.toUpperCase(),h()),m&&/^#[0-9A-Fa-f]{6}$/.test(m.value)&&(M.bg=m.value.toUpperCase(),h())}))}function g(s){let e=N[parseInt(s.dataset.wcagPairIdx,10)];e&&(M.fg=e.fg,M.bg=e.bg,h())}function h(){let s=document.querySelector("[data-wcag-tester]");s&&(s.innerHTML=T())}function u(){let s=document.getElementById("settings-grid");!s||document.getElementById(v)||(s.insertAdjacentHTML("beforeend",w()),S())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(v)&&u()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(v)&&u()})})()});var gn=we(()=>{(function(){"use strict";let v="danmu.onboarding.done",f="admin-onboarding-root",x=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],W=0,R=!1;window.AdminOnboarding={start:w,isDone:function(){try{return!!localStorage.getItem(v)}catch{return!1}},reset:function(){try{localStorage.removeItem(v)}catch{}}};let N=new Set(["live","dashboard"]);function M(){if(R||window.AdminOnboarding.isDone()||!N.has(B()))return;let s=()=>!!document.querySelector(".admin-session-banner-live");s()||setTimeout(()=>{R||window.AdminOnboarding.isDone()||s()||N.has(B())&&w()},1200)}function B(){let s=document.querySelector(".admin-dash-grid");return s&&s.dataset.activeRoute||"live"}function C(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&w()}function w(){R||(R=!0,W=0,H())}function P(s){if(!R)return;R=!1,document.body.removeEventListener("click",T),document.removeEventListener("keydown",I),window.removeEventListener("resize",S);let e=document.getElementById(f);if(e&&e.remove(),s)try{localStorage.setItem(v,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function A(){W<x.length-1?(W++,S()):P(!0)}function T(s){let e=s.target.closest("[data-ob-action]");e&&(s.stopPropagation(),e.dataset.obAction==="next"?A():e.dataset.obAction==="skip"&&P(!1))}function I(s){R&&s.key==="Escape"&&(s.preventDefault(),P(!1))}function H(){let s=document.getElementById(f);s&&s.remove();let e=document.createElement("div");e.id=f,e.className="admin-ob-root",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","false"),e.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(e),document.body.addEventListener("click",T),document.addEventListener("keydown",I),window.addEventListener("resize",S),S()}function S(){let s=document.getElementById(f);if(!s)return;let e=x[W],d=x.length,m=h(e.target),b=window.innerWidth,p=window.innerHeight,o="";m?o='<div class="admin-ob-spot" style="left:'+(m.left-8)+"px;top:"+(m.top-8)+"px;width:"+(m.width+16)+"px;height:"+(m.height+16)+'px;"></div>':o='<div class="admin-ob-scrim"></div>';let i=(b-360)/2,c=p/2-110,n="none";if(m){let y=m.left+m.width/2;e.side==="top"?(i=y-360/2,c=m.top-16,n="bottom"):e.side==="right"?(i=m.right+16+8,c=m.top,n="left"):(i=y-360/2,c=m.bottom+16+8,n="top"),i=Math.max(16,Math.min(b-360-16,i))}let a=x.map(function(y,_){return'<span class="admin-ob-progress-item'+(_===W?" is-current":"")+'">'+(_+1)+" "+u(ServerI18n.t(y.labelKey))+"</span>"+(_<d-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join("");s.innerHTML=o+'<div class="admin-ob-bubble" data-arrow="'+n+'" style="left:'+i+"px;top:"+c+'px"><div class="admin-ob-count">'+(W+1)+" / "+d+'</div><div class="admin-ob-title">'+u(ServerI18n.t(e.titleKey))+'</div><div class="admin-ob-body">'+u(ServerI18n.t(e.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+u(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+u(ServerI18n.t(W===d-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+a+"</div></div>";let t=s.querySelector(".admin-ob-bubble");if(!t||!m)return;let r=t.offsetHeight;if(e.side==="top")t.style.top=Math.max(16,m.top-16-8-r)+"px";else if(c+r>p-16){let y=m.top-16-8-r;y>=16?(t.style.top=y+"px",t.setAttribute("data-arrow","bottom")):(t.style.top=Math.max(16,p-r-16)+"px",t.setAttribute("data-arrow","none"))}g(t,m)}function g(s,e){let d=s.getAttribute("data-arrow");if(d==="none")return;let m=s.getBoundingClientRect(),b=d==="top"||d==="bottom",p=b?e.left+e.width/2-m.left:e.top+e.height/2-m.top,o=b?m.width:m.height,i=Math.max(16,Math.min(o-32,p-8));s.style.setProperty("--ob-arrow",i+"px")}function h(s){if(!s)return null;let e=document.querySelector(s);if(!e)return null;let d=e.getBoundingClientRect();return d.width<8||d.height<8||d.bottom<0||d.top>window.innerHeight?null:d}function u(s){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(s):s==null?"":String(s).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",C),C(),window.addEventListener("hashchange",function(){N.has(B())&&setTimeout(M,600)}),setTimeout(M,800))})})()});var En=we(()=>{var es=ye(it()),ts=ye(st()),ns=ye(ot()),as=ye(rt()),is=ye(lt()),ss=ye(dt()),os=ye(ct()),rs=ye(ut()),ls=ye(mt()),ds=ye(pt()),cs=ye(ft()),us=ye(vt()),ms=ye(ht()),ps=ye(gt()),fs=ye(bt()),vs=ye(wt()),hs=ye(yt()),gs=ye(St()),bs=ye(kt()),ws=ye(It()),ys=ye(Tt()),Ss=ye(_t()),ks=ye(Et()),Is=ye($t()),Ts=ye(Lt()),_s=ye(xt()),Es=ye(At()),$s=ye(Ct()),Ls=ye(Bt()),xs=ye(Ft()),As=ye(Dt()),Cs=ye(Mt()),Bs=ye(Nt()),Fs=ye(Pt()),Ds=ye(Rt()),Ms=ye(Ot()),Ns=ye(qt()),Ps=ye(Ht()),Rs=ye(jt()),Os=ye(Ut()),qs=ye(Kt()),Hs=ye(Wt()),js=ye(Gt()),Us=ye(Vt()),Ks=ye(zt()),Ws=ye(Jt()),Gs=ye(Yt()),Vs=ye(Qt()),zs=ye(Xt()),Js=ye(Zt()),Ys=ye(en()),Qs=ye(tn()),Xs=ye(nn()),Zs=ye(an()),eo=ye(sn()),to=ye(on()),no=ye(rn()),ao=ye(ln()),io=ye(dn()),so=ye(cn()),oo=ye(un()),ro=ye(mn()),lo=ye(pn()),co=ye(fn()),uo=ye(vn()),mo=ye(hn()),po=ye(gn())});En();})();
