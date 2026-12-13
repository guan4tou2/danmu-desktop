/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var wn=Object.create;var tt=Object.defineProperty;var Sn=Object.getOwnPropertyDescriptor;var kn=Object.getOwnPropertyNames;var In=Object.getPrototypeOf,Tn=Object.prototype.hasOwnProperty;var be=(m,y)=>()=>{try{return y||m((y={exports:{}}).exports,y),y.exports}catch(f){throw y=0,f}};var _n=(m,y,f,T)=>{if(y&&typeof y=="object"||typeof y=="function")for(let F of kn(y))!Tn.call(m,F)&&F!==f&&tt(m,F,{get:()=>y[F],enumerable:!(T=Sn(y,F))||T.enumerable});return m};var Se=(m,y,f)=>(f=m!=null?wn(In(m)):{},_n(y||!m||!m.__esModule?tt(f,"default",{value:m,enumerable:!0}):f,m));var nt=be(()=>{(function(){"use strict";var m=4,y=2500,f=3e3,T=Object.create(null);function F(){return Date.now()}function D(w,x){return(x?"ok:":"err:")+w}function N(w,x){return"var("+w+", "+x+")"}function L(w){return w?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function R(w){for(var x=Array.prototype.slice.call(w.children);x.length>m;){var B=x.shift();B&&B.parentNode&&B.parentNode.removeChild(B)}}function P(w,x){w.remaining=x,w.startedAt=F(),w.timer=setTimeout(function(){h(w)},x)}function A(w){w.timer&&(clearTimeout(w.timer),w.timer=null,w.remaining=Math.max(600,w.remaining-(F()-w.startedAt)))}function k(w){w.timer||!w.el.parentNode||P(w,w.remaining)}function h(w){clearTimeout(w.timer),w.timer=null,w.key&&T[w.key]===w&&delete T[w.key];var x=w.el;!x||!x.parentNode||(x.style.opacity="0",x.style.transform="translateX(8px)",setTimeout(function(){x.parentNode&&x.parentNode.removeChild(x)},180))}function C(w,x){var B=document.getElementById("toast-container");if(B){x=x!==!1;var W=D(String(w),x),I=T[W];if(I&&I.el.parentNode&&F()-I.startedAt<y){I.count+=1,I.countEl&&(I.countEl.textContent="\xD7"+I.count,I.countEl.hidden=!1),A(I),k(I);return}var p=x?N("--color-ink-success","#639922"):N("--color-ink-error","#e24b4a"),l=N("--color-surface","#ffffff"),v=N("--color-text-primary","#1a1a1a"),c=N("--color-border-soft","rgba(0,0,0,.12)"),n=document.createElement("div");n.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+l,"color:"+v,"border:1px solid "+c,"border-left:3px solid "+p,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var s=document.createElement("span");s.style.cssText="display:inline-flex;color:"+p+";flex:0 0 auto",s.innerHTML=L(x);var d=document.createElement("span");d.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",d.textContent=w;var r=document.createElement("span");r.hidden=!0,r.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",n.appendChild(s),n.appendChild(d),n.appendChild(r),B.appendChild(n),R(B),requestAnimationFrame(function(){n.style.opacity="1",n.style.transform="translateX(0)"});var u={key:W,el:n,countEl:r,count:1,timer:null,remaining:f,startedAt:F()};T[W]=u,P(u,f),n.addEventListener("mouseenter",function(){A(u)}),n.addEventListener("mouseleave",function(){k(u)}),n.addEventListener("focusin",function(){A(u)}),n.addEventListener("focusout",function(){k(u)})}}window.showToast=C})()});var at=be(()=>{(function(){"use strict";var m="admin-details-open-state";function y(){try{return JSON.parse(localStorage.getItem(m))||{}}catch{return{}}}function f(I){try{localStorage.setItem(m,JSON.stringify(I))}catch{}}var T={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function F(I){return I==null?"":String(I).replace(/[&<>"']/g,function(p){return T[p]})}function D(){var I=document.querySelector("script[nonce]");return I&&I.nonce||""}function N(I,p){var l=D();return"<style"+(I?' id="'+F(I)+'"':"")+(l?' nonce="'+F(l)+'"':"")+">"+(p||"")+"</style>"}var L='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',R=[],P=null;function A(I){if(!I)return!1;for(var p=I,l=null;p&&p!==document.documentElement;l=p,p=p.parentElement)if(p.style&&p.style.display==="none"||p.tagName==="DETAILS"&&!p.open&&!(l&&l.tagName==="SUMMARY"))return!1;return!!(I.offsetParent||I.getClientRects().length)}function k(){var I=document.hidden;R.forEach(function(p){var l=typeof p.el=="function"?p.el():p.el,v=!I&&A(l);if(v&&!p.timer){if(p.immediate!==!1)try{p.tick()}catch{}p.timer=setInterval(p.tick,p.intervalMs)}else!v&&p.timer&&(clearInterval(p.timer),p.timer=0)})}function h(I){var p={el:I.el,intervalMs:I.intervalMs,tick:I.tick,immediate:I.immediate,timer:0};return R.push(p),P||(P=new MutationObserver(function(){k()}),P.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",k),document.addEventListener("visibilitychange",k),document.addEventListener("admin-panel-rendered",k)),k(),function(){p.timer&&clearInterval(p.timer);var v=R.indexOf(p);v!==-1&&R.splice(v,1)}}function C(I){let p=document.createElement("textarea");p.value=I,p.setAttribute("readonly",""),p.style.position="fixed",p.style.opacity="0",document.body.appendChild(p),p.select();let l=!1;try{l=!!document.execCommand("copy")}catch{l=!1}return document.body.removeChild(p),l}function w(I,p){let l=n=>window.ServerI18n?window.ServerI18n.t(n):n,v=n=>(window.showToast&&window.showToast(n?p||l("sohCopied"):l("sohCopyFailed"),n),n);if(!I)return Promise.resolve(v(!1));let c=navigator.clipboard;return c&&typeof c.writeText=="function"?c.writeText(I).then(()=>v(!0),()=>v(C(I))):Promise.resolve(v(C(I)))}let x=/^[=+\-@\t\r\n]/;function B(I){let p=I==null?"":String(I);return typeof I=="string"&&x.test(p)?"'"+p:p}function W(I){let p=B(I);return/[",\r\n]/.test(p)?'"'+p.replace(/"/g,'""')+'"':p}window.AdminUtils={csvCell:W,csvSafeText:B,copyText:w,DETAILS_STATE_KEY:m,loadDetailsState:y,saveDetailsState:f,escapeHtml:F,cspNonce:D,styleTag:N,closeIcon:L,pollWhileVisible:h}})()});var it=be(()=>{(function(){"use strict";function m(y,f,T,F){let D=y.querySelector("[data-route-breadcrumb]");if(!D)return;let N=Array.from(y.querySelectorAll(".admin-dash-nav-row[data-route]")),L=N.find(B=>B.dataset.route===f)||N.find(B=>B.dataset.route===T);if(!L){D.replaceChildren(),D.hidden=!0;return}let R="",P=L.previousElementSibling;for(;P;){if(P.classList.contains("admin-dash-nav-label")){R=(P.querySelector("[data-i18n]")||P).textContent.trim();break}P=P.previousElementSibling}let k=(L.querySelector("[data-i18n]")||L.querySelector("span:nth-child(2)")||L).textContent.trim(),h=F?y.querySelector("[data-admin-tabs-host] .is-active, [data-admin-tabs-host] [aria-selected='true']"):null,C=h?(h.querySelector(".admin-tabs-btn-label")||h).textContent.trim():"",w=[R===k?"":R,k,C].filter(Boolean),x=document.createDocumentFragment();w.forEach((B,W)=>{if(W){let l=document.createElement("span");l.className="admin-dash-breadcrumb-sep",l.setAttribute("aria-hidden","true"),l.textContent="\u203A",x.appendChild(l)}let I=document.createElement("span"),p=W===w.length-1;I.className="admin-dash-breadcrumb-item"+(p?" is-current":""),p&&I.setAttribute("aria-current","page"),I.textContent=B,x.appendChild(I)}),D.replaceChildren(x),D.hidden=w.length===0}window.AdminBreadcrumb={render:m}})()});var st=be(()=>{(function(m){"use strict";let y={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function f(C){return Array.isArray(C.sections)?C.sections:C.section?[C.section]:[]}function T(C){return!!y[C]}function F(C){return y[C]||null}let D={moderation:{filters:"blacklist",fingerprints:"bans"}},N={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function L(C,w){if(!w)return null;let x=N[C]&&N[C][w];if(x)return{tab:null,section:x};let B=y[C];if(!B)return null;let W=B.tabs.find(I=>I.folds&&I.folds[w]);return W?{tab:W.slug,section:W.folds[w]}:null}function R(C,w){let x=y[C];if(!x)return null;let B=l=>x.tabs.some(v=>v.slug===l),W=L(C,w);if(W)return W.tab;let I=D[C]?.[w];if(I&&B(I))return I;if(w&&B(w))return w;let p=m.AdminRouter?.tabMemory?.get?.(C);return p&&B(p)?p:x.defaultTab}function P(C,w,x){let B=y[C];if(!B)return null;let W=document.createElement("div");return W.className="admin-tabs-strip",W.dataset.nav=C,W.setAttribute("role","tablist"),W.setAttribute("aria-label",C+" tabs"),B.tabs.forEach(I=>{let p=document.createElement("button");p.type="button",p.className="admin-tabs-btn"+(I.slug===w?" is-active":""),p.dataset.nav=C,p.dataset.tab=I.slug,p.tabIndex=I.slug===w?0:-1,p.setAttribute("role","tab"),p.setAttribute("aria-selected",I.slug===w?"true":"false");let l=document.createElement("span");l.className="admin-tabs-btn-label",l.textContent=I.labelKey?ServerI18n.t(I.labelKey):I.label,p.appendChild(l);let v=document.createElement("span");v.className="admin-tabs-btn-count",v.dataset.tabCount=I.slug,v.textContent=A[C]&&A[C][I.slug]?A[C][I.slug]:"",p.appendChild(v),p.addEventListener("click",()=>{typeof x?.onSelect=="function"&&x.onSelect(I.slug)}),W.appendChild(p)}),W.addEventListener("keydown",I=>{let p=Array.from(W.querySelectorAll('[role="tab"]')),l=p.indexOf(I.target);if(l<0)return;let v={ArrowLeft:(l+p.length-1)%p.length,ArrowRight:(l+1)%p.length,Home:0,End:p.length-1}[I.key];Number.isInteger(v)&&(I.preventDefault(),p[v].click())}),W}let A={};function k(C,w,x){if(!y[C])return;A[C]=A[C]||{},A[C][w]=x==null?"":String(x);let B=document.querySelector('.admin-tabs-strip[data-nav="'+C+'"] [data-tab-count="'+w+'"]');B&&(B.textContent=A[C][w])}function h(C,w,x){let B=y[C];!B||!x||B.tabs.forEach(W=>{let I=W.slug===w,p=new Map;f(W).forEach(l=>{let v=x.querySelector("#"+l);if(!v)return;v.style.display=I?"":"none";let c=p.get(v.parentElement);I&&W.folds&&c&&c.nextElementSibling!==v&&c.after(v),p.set(v.parentElement,v)})})}m.AdminTabs={hasTabsFor:T,getConfig:F,foldFor:L,resolveActiveTab:R,renderTabStrip:P,applyTabSectionVisibility:h,setTabCount:k}})(window)});var ot=be(()=>{(function(m,y){"use strict";let f="data-quick-action-host",T="admin-quick-action-bar";function F(P){if(P?.host instanceof HTMLElement)return P.host;let A=y.querySelector(".admin-dash-main");if(!A)return y.body;let k=A.querySelector(`[${f}]`);if(!k){k=y.createElement("div"),k.setAttribute(f,"");let h=A.querySelector(".admin-dash-topbar"),w=A.querySelector("[data-admin-tabs-host]")||h;w&&w.parentNode?w.insertAdjacentElement("afterend",k):A.prepend(k)}return k}function D(P,A){typeof m.showToast=="function"&&m.showToast(P,A!==!1)}function N({label:P,undoLabel:A,onUndo:k,windowMs:h}){let C=F(),w=C.querySelector("."+T);w&&w.remove();let x=y.createElement("div");x.className=T,x.setAttribute("role","status"),x.setAttribute("aria-live","polite");let B=y.createElement("span");B.className=T+"-text",B.textContent="\u2713 "+P,x.appendChild(B);let W=y.createElement("button");W.type="button",W.className=T+"-undo",W.textContent="\u21B6 "+(A||ServerI18n.t("qaUndoLabel")),x.appendChild(W);let I=()=>{x.classList.add("is-leaving"),setTimeout(()=>x.remove(),200)},p=setTimeout(I,h||5e3);return W.addEventListener("click",async()=>{clearTimeout(p),W.disabled=!0,W.textContent=ServerI18n.t("qaUndoing");try{await k(),D(ServerI18n.t("qaUndone"),!0)}catch(l){D(ServerI18n.t("qaUndoFailed",{msg:l?.message||String(l)}),!1)}finally{I()}}),C.appendChild(x),requestAnimationFrame(()=>x.classList.add("is-entering")),x}function L(P){if(!P||typeof P!="object")return;let A=P.label||ServerI18n.t("qaDone");P.toast!==!1&&D(A,!0),P.undo&&typeof P.undo.run=="function"&&N({label:A,undoLabel:P.undo.label,onUndo:P.undo.run,windowMs:P.undo.window})}function R(){y.querySelectorAll("."+T).forEach(P=>P.remove())}m.AdminQuickAction={fire:L,dismissAll:R}})(window,document)});var rt=be(()=>{(function(){"use strict";let m="admin-hud-modal-root",y=null,f=null,T='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function F(){let R=document.getElementById(m);return R?Array.prototype.slice.call(R.querySelectorAll(T)).filter(P=>P.offsetParent!==null||P===document.activeElement):[]}function D(R){let P=document.getElementById(m);if(P&&P.remove(),y&&(y(R),y=null),document.removeEventListener("keydown",N),f&&typeof f.focus=="function")try{f.focus()}catch{}f=null}function N(R){if(R.key==="Escape"){R.preventDefault(),D(!1);return}if(R.key==="Tab"){let P=F();if(!P.length){R.preventDefault();return}let A=P[0],k=P[P.length-1],h=document.activeElement;R.shiftKey?(h===A||!P.includes(h))&&(R.preventDefault(),k.focus()):(h===k||!P.includes(h))&&(R.preventDefault(),A.focus())}}function L(R){return new Promise(P=>{y&&D(!1),y=P,f=document.activeElement;let{icon:A="\u26A0",title:k=ServerI18n.t("hudConfirmTitle"),subtitle:h="",severity:C="warn",body:w="",titleText:x,bodyText:B,confirmLabel:W=ServerI18n.t("hudConfirmLabel"),cancelLabel:I=ServerI18n.t("cancel"),width:p=480}=R||{},l=document.createElement("div");l.id=m,l.className=`admin-hud-modal admin-hud-modal--${C}`,l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","admin-hud-modal-title");let v=h?`<div class="admin-hud-modal__subtitle">${h}</div>`:"",c=typeof w=="string"?w:"",n=typeof w!="string"&&w&&w.nodeType;if(l.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${p}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${A}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${k}</div>
              ${v}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${c}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${I}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${W}</button>
          </div>
        </div>`,x!=null){let d=l.querySelector(".admin-hud-modal__title");d&&(d.textContent=String(x))}if(B!=null){let d=l.querySelector("[data-modal-body]");d&&(d.textContent=String(B))}if(n){let d=l.querySelector("[data-modal-body]");d.innerHTML="",d.appendChild(w)}l.addEventListener("click",function(d){let r=d.target.closest("[data-modal-action]");r&&(d.stopPropagation(),D(r.dataset.modalAction==="confirm"))}),document.body.appendChild(l),document.addEventListener("keydown",N);let s=C==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{l.querySelector(`.admin-hud-modal__btn--${s}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:L}})()});var lt=be(()=>{(function(){"use strict";var m=8,y=30;function f(C,w){return window.ServerI18n?window.ServerI18n.t(C,w):C}function T(C,w){return C?C.length>w?C.slice(0,w)+"\u2026":C:""}function F(C){return f(C==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function D(C,w){return C==="keyword"?T(w,y):w.slice(0,m)}async function N(C,w,x){if(!w)return{ok:!1,error:"empty-value"};try{var B={type:C==="keyword"?"keyword":"fingerprint",value:w};x&&(B.reason=x);var W=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(B)});return W.ok?{ok:!0}:{ok:!1,error:"HTTP "+W.status}}catch(I){return{ok:!1,error:I&&I.message||"network"}}}async function L(C,w,x){if(!C)return{ok:!1,error:"empty-fingerprint"};var B=parseInt(w||0,10)||0;try{var W=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:C,duration_s:B,reason:x||"",kind:"ban"})});return W.ok?{ok:!0}:{ok:!1,error:"HTTP "+W.status}}catch(I){return{ok:!1,error:I&&I.message||"network"}}}async function R(C){if(!C)return{ok:!1,error:"empty-message-id"};try{var w=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:C})});return w.ok?{ok:!0}:{ok:!1,error:"HTTP "+w.status}}catch(x){return{ok:!1,error:x&&x.message||"network"}}}function P(C,w){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:f("lfBlockTitle"),subtitle:f("cfmSubBlockFuture"),severity:"danger",bodyText:f("blockConfirm").replace("{label}",F(C)).replace("{display}",D(C,w)),confirmLabel:f("lfBlockTitle")}):(window.showToast&&window.showToast(f("blockFailed"),!1),Promise.resolve(!1))}function A(C,w,x){window.showToast&&window.showToast(C?f(w,x||{}):f("blockFailed"),!!C)}async function k(C,w){if(!C||(w=w||{},!w.skipConfirm&&!await P("keyword",C)))return!1;var x=await N("keyword",C);return A(x.ok,"blockFallback",{label:F("keyword"),display:D("keyword",C)}),x.ok}async function h(C,w){if(!C||(w=w||{},!w.skipConfirm&&!await P("fingerprint",C)))return!1;var x=await N("fingerprint",C,w.reason);return A(x.ok,"blockFallback",{label:F("fingerprint"),display:D("fingerprint",C)}),x.ok}window.AdminModeration={callBlock:N,banFingerprint:L,recall:R,blockKeyword:k,blockFingerprint:h}})()});var dt=be(()=>{(function(){"use strict";function y(L){let R=document.createElement("div");return R.className="admin-skel-slow",R.hidden=!0,R.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",L.appendChild(R),setTimeout(function(){R.isConnected&&(R.hidden=!1)},3e3),L}function f(L,R){let P=document.createElement("div");if(P.className="admin-skel "+(L||""),R)for(let A in R)P.style[A]=R[A];return P}function T({rows:L=8}={}){let R=document.createElement("div");R.className="admin-skel-card admin-skel-list";let P=document.createElement("div");P.className="admin-skel-list__head",[60,80,140,200,80].forEach(A=>{P.appendChild(f("admin-skel-bar",{width:A+"px",height:"10px"}))}),R.appendChild(P);for(let A=0;A<L;A++){let k=document.createElement("div");k.className="admin-skel-list__row",k.appendChild(f("admin-skel-circle",{width:"24px",height:"24px"}));let h=document.createElement("div");h.className="admin-skel-list__col",h.appendChild(f("admin-skel-bar",{width:50+A*13%40+"%",height:"10px"})),h.appendChild(f("admin-skel-bar",{width:30+A*7%30+"%",height:"8px"})),k.appendChild(h),k.appendChild(f("admin-skel-bar",{width:"60px",height:"10px"})),R.appendChild(k)}return y(R)}function F({cols:L=4}={}){let R=document.createElement("div");R.className="admin-skel-stats",R.style.gridTemplateColumns=`repeat(${L}, 1fr)`;for(let P=0;P<L;P++){let A=document.createElement("div");A.className="admin-skel-card admin-skel-tile",A.appendChild(f("admin-skel-bar",{width:"60px",height:"8px"})),A.appendChild(f("admin-skel-bar",{width:"80px",height:"28px"})),A.appendChild(f("admin-skel-bar",{width:"100%",height:"18px"})),A.appendChild(f("admin-skel-bar",{width:"90px",height:"8px"})),R.appendChild(A)}return y(R)}function D(){let L=document.createElement("div");L.className="admin-skel-card admin-skel-chart";let R=document.createElement("div");R.className="admin-skel-chart__head",R.appendChild(f("admin-skel-bar",{width:"120px",height:"10px"}));let P=document.createElement("span");P.style.flex="1",R.appendChild(P),R.appendChild(f("admin-skel-bar",{width:"80px",height:"10px"})),L.appendChild(R);let A=document.createElement("div");A.className="admin-skel-chart__body";let k=document.createElement("div");k.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>k.appendChild(f("admin-skel-bar",{width:"24px",height:"6px"}))),A.appendChild(k);let h=document.createElement("div");return h.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(w=>h.appendChild(f("admin-skel-bar admin-skel-chart__bar",{height:w+"%"}))),A.appendChild(h),L.appendChild(A),y(L)}function N(L,R){let P={listRows:T,statsTiles:F,chart:D}[L];return P?P(R||{}).outerHTML:""}window.AdminSkeletons={listRows:T,statsTiles:F,chart:D,html:N}})()});var ct=be(()=>{(function(){"use strict";let m={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},y={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:m.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:m.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:m.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:m.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:m.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:m.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:m.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:m.cyan}};function f(F){let{icon:D="\xB7",title:N="",desc:L="",accent:R=m.cyan,ctaAccent:P,actionLabel:A,action:k,extra:h}=F||{},C=document.createElement("div");C.className="admin-empty",C.dataset.empty="1",C.style.setProperty("--admin-empty-accent",R),P&&C.style.setProperty("--admin-empty-cta",P);let w=document.createElement("div");if(w.className="admin-empty__icon",w.textContent=D,C.appendChild(w),N){let x=document.createElement("div");x.className="admin-empty__title",x.textContent=N,C.appendChild(x)}if(L){let x=document.createElement("div");x.className="admin-empty__desc",x.textContent=L,C.appendChild(x)}if(A){let x=document.createElement("button");x.type="button",x.className="admin-empty__btn",x.textContent=A,typeof k=="function"&&x.addEventListener("click",k),C.appendChild(x)}if(h){let x=document.createElement("div");x.className="admin-empty__extra",typeof h=="string"?x.innerHTML=h:x.appendChild(h),C.appendChild(x)}return C}function T(F){let D=y[F];if(!D)return f({title:ServerI18n.t("emptyNoData"),desc:""});let N=Object.assign({},D,{title:D.titleKey?ServerI18n.t(D.titleKey):D.title,desc:D.descKey?ServerI18n.t(D.descKey):D.desc,actionLabel:D.actionLabelKey?ServerI18n.t(D.actionLabelKey):D.actionLabel});return f(N)}window.AdminEmpty={render:T,renderCustom:f,PRESETS:y}})()});var ut=be(()=>{(function(){"use strict";var m=8;function y(N){return N?String(N).slice(0,m):""}function f(N){if(!N||typeof N!="object")return{nickname:"",fp:"",ip:""};var L=N.fingerprint||N.fp||N.hash||"",R=N.clientIp||N.client_ip||N.ip||"",P=N.nickname||N.nick||"";return{nickname:String(P||""),fp:String(L||""),ip:String(R||"")}}function T(N){if(!N||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var L=new TextEncoder().encode(String(N));return window.crypto.subtle.digest("SHA-256",L).then(function(R){var P=Array.from(new Uint8Array(R));return P.map(function(A){return A.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function F(N){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var L=document.getElementById("sec-fingerprints");if(L&&!L.open&&(L.open=!0),L)try{L.scrollIntoView({behavior:"smooth",block:"start"})}catch{}T(N).then(function(R){if(R)var P=0,A=setInterval(function(){P+=1;var k=document.querySelector('[data-fp-hash="'+R+'"]');if(k){clearInterval(A),k.classList.add("admin-identity-flash"),setTimeout(function(){k.classList.remove("admin-identity-flash")},2e3);try{k.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else P>12&&clearInterval(A)},250)})}function D(N){N=N||{};var L=N.nickname||"",R=N.fp||"",P=N.ip||"",A=!!N.compact,k=typeof N.onNicknameClick=="function"?N.onNicknameClick:null,h=typeof N.onFpClick=="function"?N.onFpClick:F,C=document.createElement("span");C.className="admin-identity-row";var w;if(k?(w=document.createElement("button"),w.type="button",w.className="admin-identity-nick is-clickable",w.addEventListener("click",function(l){l.stopPropagation(),k(L)})):(w=document.createElement("span"),w.className="admin-identity-nick"),L)w.textContent="@"+L;else{var x="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var B=ServerI18n.t("anonymousPlaceholder");B&&B!=="anonymousPlaceholder"&&(x=B)}}catch{}w.textContent="@"+x,w.classList.add("is-guest")}if(L&&(w.title=L),C.appendChild(w),R){var W;if(h?(W=document.createElement("button"),W.type="button",W.className="admin-identity-fp is-clickable",W.addEventListener("click",function(l){l.stopPropagation(),h(R)})):(W=document.createElement("span"),W.className="admin-identity-fp"),R==="new"){var I=document.createElement("span");I.className="admin-identity-dot",W.appendChild(I),W.appendChild(document.createTextNode("fp:new"))}else W.textContent="fp:"+y(R);W.title=R,C.appendChild(W)}if(P&&!A){var p=document.createElement("span");p.className="admin-identity-ip",p.textContent=P,p.title=P,C.appendChild(p)}return C}window.AdminIdentity={render:D,parse:f,focusFingerprint:F,hashFp:T,FP_DISPLAY_LEN:m}})()});var mt=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function y(e,i){return window.csrfFetch(e,i)}function f(e,i){return window.showToast(e,i)}let T="default",F=[],D={},N=null,L=!1,R="sec-themes";function P(){let e=i=>m(ServerI18n.t(i));return`
      <div id="${R}" class="admin-style-themes lg:col-span-2">
        <div class="admin-style-themes-head">
          <span class="admin-ui-group-label" data-i18n="styleThemePacks">${e("styleThemePacks")}</span>
          <span class="admin-style-themes-actions">
            <button type="button" class="admin-ui-action" id="themeNewBtn">${e("themesNewBtn")}</button>
            <button type="button" id="themeReloadBtn" class="admin-ui-action admin-theme-reload-action">${e("themesReloadBtn")}</button>
          </span>
        </div>
        <div id="themesList">
          <span class="theme-pack-muted" style="padding:14px">${e("themesLoading")}</span>
        </div>
        <!-- \u300C<\u4E3B\u984C> \xB7 \u7D30\u90E8\u8A2D\u5B9A\u300D\uFF08\u8A2D\u8A08\u7A3F 08 \xB7 T1\uFF09\u3002\u4E3B\u984C\u6A94\u672C\u8EAB\u662F repo \u88E1\u7684
             YAML\uFF0C\u6539\u5B83\u7B49\u65BC\u6539\u7A0B\u5F0F\u78BC\uFF1B\u9019\u88E1\u8ABF\u7684\u503C\u5B58\u6210\u4E00\u5C64\u8986\u5BEB\uFF0C\u758A\u5728 YAML \u4E4B\u4E0A\u3002
             \u63CF\u908A\u8207\u9670\u5F71\u662F\u6A23\u5F0F\u8868\u7684\u5169\u5217\uFF0C\u9019\u88E1\u5269\u4E0B\u5C11\u7528\u7684\u5B57\u578B\u8207\u9810\u8A2D\u984F\u8272\u3002 -->
        <details class="admin-dsp2-fold admin-style-themes-detail" data-theme-detail-fold>
          <summary id="themeDetailLabel">\u2014</summary>
          <div class="admin-ui-group" id="themeDetail" data-theme-detail>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvFont">${e("themeDetailFont")}</label>
              <span class="val">
                <select class="admin-ui-input" data-theme-ov="font_family" id="themeOvFont"></select>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <label class="lbl" for="themeOvColor">${e("themeDetailColor")}
                <span class="sub">${e("themeDetailColorHint")}</span>
              </label>
              <span class="val">
                <input type="color" class="admin-ui-input" data-theme-ov="color" id="themeOvColor" />
                <button type="button" class="admin-ui-action" data-theme-ov-clear="color" hidden>${e("themeDetailFontInherit")}</button>
              </span>
            </div>
          </div>
          <div class="theme-pack-sample" id="themeDetailPreview">
            <span class="theme-pack-sample-label">${e("themesSampleLabel")}</span>
            <span class="theme-pack-sample-line" data-theme-preview-line>
              <span class="theme-pack-sample-nick">${m(x)}</span>${m(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function A(){if(document.getElementById(R))return!1;let e=document.getElementById("settings-grid");return e?(e.insertAdjacentHTML("beforeend",P()),!0):!1}function k(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:T}}))}function h(){let e=document.getElementById("themesList");e&&window.AdminSkeletons&&(e.innerHTML="",e.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function C(e){e&&L||h();try{let i=await y("/admin/themes");if(!i.ok)return!1;let g=await i.json();return T=g.active||"default",F=g.themes||[],D=g.overrides||{},N=g.style_defaults||null,L=!0,v(F,T),s(),k(),!0}catch(i){return console.warn("[Themes] Failed to fetch themes:",i),!1}}async function w(e){let i;try{i=await y("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e})})}catch{return{ok:!1,error:""}}return i.ok?(T=e,await C(!0)||(N=null,v(F,e),s(),k()),{ok:!0,error:""}):{ok:!1,error:(await i.json().catch(()=>({}))).error||""}}var x="guest";function B(e,i){var g=String(e||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(g)?g:i}function W(e){var i=String(e||"").trim(),g=i.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return g&&(i="#"+g[1]+g[1]+g[2]+g[2]+g[3]+g[3]),/^[0-9a-fA-F]{6}$/.test(i)&&(i="#"+i),/^#[0-9a-fA-F]{6}$/.test(i)?i.toLowerCase():null}function I(e){var i=D[e.name]||{},g=N&&N.Color&&N.Color.global;return W(i.color)||W(g)||"#ffffff"}function p(e){var i=e.styles||{},g=I(e),$=["color:"+g];if(i.textStroke){var E=Math.max(0,Math.min(6,Number(i.strokeWidth)||0));$.push("-webkit-text-stroke:"+E+"px "+B(i.strokeColor,"#000000")),$.push("paint-order:stroke fill")}if(i.textShadow){var S=Math.max(0,Math.min(40,Number(i.shadowBlur)||0));$.push("text-shadow:0 0 "+S+"px "+g)}var _=(D[e.name]||{}).font_family||N&&N.FontFamily&&N.FontFamily.global;return _&&/^[\w\s-]{1,40}$/.test(_)&&$.push("font-family:'"+_+"', var(--font-sans)"),e.font&&Number(e.font.weight)&&$.push("font-weight:"+Math.max(100,Math.min(900,Number(e.font.weight)))),$.join(";")}function l(e){var i=e.bg&&e.bg.gradient;return i&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(i).trim())?"background:"+String(i).trim():""}function v(e,i){let g=document.getElementById("themesList");if(g){if(g.innerHTML="",e.length===0){g.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}e.forEach($=>{let E=$.name===i,S=m(ServerI18n.t("theme_"+$.name)!=="theme_"+$.name?ServerI18n.t("theme_"+$.name):$.label||$.name),_=document.createElement("div");_.className=`theme-pack-card${E?" is-active":""}`,_.innerHTML=`
        <div class="theme-pack-name">${S}</div>
        <div class="theme-pack-sample" style="${m(l($))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${m(p($))}">
            <span class="theme-pack-sample-nick">${m(x)}</span>
            ${m(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${$.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${m($.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${E?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${m($.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,g.appendChild(_)}),g.querySelectorAll(".theme-delete-btn").forEach($=>{$.addEventListener("click",async()=>{let E=$.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let _=await y("/admin/themes/"+encodeURIComponent(E),{method:"DELETE"});if(!_.ok)throw new Error("HTTP "+_.status);f(ServerI18n.t("themeDeleted"),!0),C()}catch{f(ServerI18n.t("themesDeleteFailed"),!1)}})}),g.querySelectorAll(".theme-activate-btn").forEach($=>{$.addEventListener("click",async()=>{let E=await w($.dataset.theme);E.ok?f(ServerI18n.t("themeActivated"),!0):f(E.error||ServerI18n.t("setThemeFailed"),!1)})})}}function c(){return F.find(e=>e.name===T)||null}function n(e,i){let g=D[T]||{};if(g[e])return g[e];let $=i&&i.styles||{};return e==="stroke"?$.textStroke?Number($.strokeWidth)>=3?"thick":"thin":"none":$.textShadow?Number($.shadowBlur)>=10?"strong":"soft":"none"}function s(){let e=document.getElementById("themeDetail"),i=document.getElementById("themeDetailLabel");if(!e||!i)return;let g=c();if(!g)return;let $=ServerI18n.t("theme_"+g.name)!=="theme_"+g.name?ServerI18n.t("theme_"+g.name):g.label||g.name;i.textContent=ServerI18n.t("themeDetailGroup",{name:$});let E=D[T]||{},S=e.querySelector('[data-theme-ov="color"]');S&&(S.value=W(E.color)||I(g));let _=e.querySelector('[data-theme-ov-clear="color"]');_&&(_.hidden=!E.color),r(),u(g)}var d=[];function r(){let e=document.getElementById("themeOvFont");if(!e)return;let g=(D[T]||{}).font_family||"";e.innerHTML=`<option value="">${m(ServerI18n.t("themeDetailFontInherit"))}</option>`+d.map($=>{let E=String($.name||$);return`<option value="${m(E)}"${E===g?" selected":""}>${m(E)}</option>`}).join("")}function u(e){let i=document.querySelector("[data-theme-preview-line]");i&&i.setAttribute("style",p(e))}async function b(e){try{let i=await y("/admin/themes/"+encodeURIComponent(T)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!i.ok)throw new Error("HTTP "+i.status);f(ServerI18n.t("themeDetailSaved"),!0),await C(!0)}catch{f(ServerI18n.t("themeDetailSaveFailed"),!1)}}function o(){let e=document.getElementById("themeDetail");e&&(e.addEventListener("change",i=>{let g=i.target.closest("[data-theme-ov]");g&&b({[g.getAttribute("data-theme-ov")]:g.value})}),e.addEventListener("click",i=>{let g=i.target.closest("[data-theme-ov-clear]");g&&b({[g.getAttribute("data-theme-ov-clear")]:""})}))}function t(){let e=document.getElementById("themeNewBtn");e&&e.addEventListener("click",async()=>{let i=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!i||!i.trim()))try{let g=await y("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:i.trim(),base:T})});if(!g.ok)throw new Error("HTTP "+g.status);f(ServerI18n.t("themeCreated"),!0),C()}catch{f(ServerI18n.t("themesNewFailed"),!1)}})}function a(){let e=A();if(C(),!e)return;o(),t();let i=document.getElementById("themeReloadBtn");i&&i.addEventListener("click",async()=>{try{(await y("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(f(ServerI18n.t("themesReloaded")),C()):f(ServerI18n.t("themesReloadFailed"),!1)}catch{f(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:a,setFontOptions(e){d=e,r()},segOf(e){let i=c();return L&&i?n(e,i):null},activeStyles(){let e=c();return e&&e.styles||{}},styleDefaults(){return N},activate:w,refresh(){return C(!0)},setSeg(e,i){return e!=="stroke"&&e!=="shadow"?Promise.resolve():b({[e]:i})}}})()});var pt=be(()=>{(function(){"use strict";function m(S,_){return window.csrfFetch(S,_)}function y(S,_){return window.showToast(S,_)}var f=window.ServerI18n;function T(S,_){return window.AdminUtils.styleTag(S,_)}let F=null;function D(){let S=document.getElementById("effectEditModal");return S?Array.from(S.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(_=>!_.hasAttribute("disabled")&&_.getAttribute("aria-hidden")!=="true"):[]}function N(S){let _=document.getElementById("effectEditModal");if(!_||_.classList.contains("hidden"))return;if(S.key==="Escape"){S.preventDefault(),L();return}if(S.key!=="Tab")return;let V=D();if(V.length===0){S.preventDefault();return}let O=V[0],U=V[V.length-1],q=document.activeElement;S.shiftKey&&q===O?(S.preventDefault(),U.focus()):!S.shiftKey&&q===U&&(S.preventDefault(),O.focus())}function L(){let S=document.getElementById("effectEditModal");S&&(S.classList.add("hidden"),S.classList.remove("flex"),S.removeEventListener("keydown",N),F&&(F.focus(),F=null))}let R={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(S){return!!R[S]}};let P=new Map,A=new Map;function k(S){if(!S||!S.styleId||!S.keyframes)return;let _="dme-user-"+S.styleId;if(document.getElementById(_))return;let V=document.createElement("style");V.id=_,V.textContent=S.keyframes,document.head.appendChild(V)}async function h(S){if(P.has(S))return P.get(S);if(A.has(S))return A.get(S);let _=(async()=>{try{let V=await m(`/admin/effects/${encodeURIComponent(S)}/content`);if(!V.ok)throw new Error("content fetch failed");let O=await V.json(),U=O&&O.content||"";if(!U)throw new Error("empty content");let q=await m("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:U,params:{}})});if(!q.ok)throw new Error("preview failed");let K=await q.json();if(!K||!K.animation)throw new Error("no animation");return k(K),P.set(S,K),K}catch{return P.set(S,"failed"),null}finally{A.delete(S)}})();return A.set(S,_),_}function C(S,_){let V=S.querySelector(".effect-demo-text");if(!V)return;V.style.animation=_.animation||"",_.animationComposition&&(V.style.animationComposition=_.animationComposition),V.style.animationPlayState="paused";let O=x();O&&O.observe(S)}let w=null;function x(){return w||(typeof IntersectionObserver>"u"?null:(w=new IntersectionObserver(S=>{S.forEach(_=>{let V=_.target.querySelector(".effect-demo-text");V&&(V.style.animationPlayState=_.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),w))}let B=null;function W(S){let _=document.getElementById("effectPreviewParams");if(!_)return{};let V;try{let U=S.split(`
`),q=!1,K=0,M=null,H=0,z={};for(let ae of U){let se=ae.trimStart(),ve=ae.length-se.length;if(se.startsWith("params:")){q=!0,K=ve;continue}if(!q||se===""||se.startsWith("#"))continue;if(ve<=K&&!se.startsWith("params:")){q=!1;continue}let ke=se.match(/^([a-zA-Z0-9_]+):\s*$/);if(ke&&ve===K+2){M=ke[1],H=ve,z[M]={};continue}if(M&&ve>H){let Ie=se.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(Ie){let Te=Ie[1],he=Ie[2].trim();if((he.startsWith('"')&&he.endsWith('"')||he.startsWith("'")&&he.endsWith("'"))&&(he=he.slice(1,-1)),Te!=="options"){let X=Number(he);z[M][Te]=isNaN(X)?he:X}}if(se.startsWith("- value:")){z[M].options||(z[M].options=[]);let Te=se.match(/^- value:\s*(.+)$/);if(Te){let he=Te[1].trim();(he.startsWith('"')&&he.endsWith('"')||he.startsWith("'")&&he.endsWith("'"))&&(he=he.slice(1,-1)),z[M].options.push({value:he,label:he})}}if(se.startsWith("label:")&&z[M].options&&z[M].options.length>0){let Te=se.match(/^label:\s*(.+)$/);if(Te){let he=Te[1].trim();(he.startsWith('"')&&he.endsWith('"')||he.startsWith("'")&&he.endsWith("'"))&&(he=he.slice(1,-1)),z[M].options[z[M].options.length-1].label=he}}}}V=z}catch{V={}}_.innerHTML="";let O={};for(let[U,q]of Object.entries(V||{})){let K=q.type||"float",M=document.createElement("div");M.className="flex flex-col gap-0.5";let H=document.createElement("label");if(H.className="font-mono",H.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",H.textContent=`${U} (${K})`,M.appendChild(H),K==="select"&&Array.isArray(q.options)){let z=document.createElement("select");z.className="admin-ui-select",z.style.cssText="font-size:13px;padding:4px 8px",z.dataset.paramKey=U;for(let ae of q.options){let se=document.createElement("option");se.value=ae.value,se.textContent=ae.label||ae.value,ae.value===String(q.default)&&(se.selected=!0),z.appendChild(se)}O[U]=String(q.default||q.options[0]&&q.options[0].value||""),z.addEventListener("change",()=>{l()}),M.appendChild(z)}else{let z=q.min!=null?q.min:0,ae=q.max!=null?q.max:10,se=q.step!=null?q.step:K==="int"?1:.1,ve=q.default!=null?q.default:z,ke=document.createElement("div");ke.className="flex items-center gap-2";let Ie=document.createElement("input");Ie.type="range",Ie.min=z,Ie.max=ae,Ie.step=se,Ie.value=ve,Ie.dataset.paramKey=U,Ie.className="flex-1",Ie.style.accentColor="var(--color-primary)";let Te=document.createElement("span");Te.className="font-mono",Te.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",Te.textContent=String(ve),Ie.addEventListener("input",()=>{Te.textContent=Ie.value,l()}),ke.appendChild(Ie),ke.appendChild(Te),M.appendChild(ke),O[U]=ve}_.appendChild(M)}return O}function I(){let S=document.getElementById("effectPreviewParams");if(!S)return{};let _={};return S.querySelectorAll("[data-param-key]").forEach(V=>{_[V.dataset.paramKey]=V.type==="range"?Number(V.value):V.value}),_}async function p(){let S=document.getElementById("effectEditModalTextarea"),_=document.getElementById("effectPreviewText"),V=document.getElementById("effectPreviewStyle"),O=document.getElementById("effectPreviewError");if(!S||!_||!V)return;let U=S.value;if(!U||U===f.t("effectLoadContent")||U===f.t("effectsNetworkError"))return;let q=I();O?.classList.add("hidden");try{let K=await m("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:U,params:q})}),M=await K.json().catch(()=>({}));K.ok?(V.textContent=M.keyframes||"",_.style.animation=M.animation||"none",_.style.animationComposition=M.animationComposition||""):(_.style.animation="none",V.textContent="",O&&(O.textContent=M.error||f.t("previewFailed"),O.classList.remove("hidden")))}catch{_.style.animation="none",V.textContent="",O&&(O.textContent=f.t("effectsNetworkError"),O.classList.remove("hidden"))}}function l(){clearTimeout(B),B=setTimeout(()=>p(),500)}async function v(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",L),document.getElementById("effectEditModalCancel").addEventListener("click",L),document.getElementById("effectEditModal").addEventListener("click",U=>{U.target===U.currentTarget&&L()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let U=document.getElementById("effectEditModalTextarea");U&&(W(U.value),l())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{p()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let U=document.getElementById("effectEditModal"),q=document.getElementById("effectEditModalTextarea"),K=document.getElementById("effectEditModalSave"),M=U?.dataset.effectName;if(!(!M||!q)){K.disabled=!0;try{let H=await m("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:M,content:q.value})}),z=await H.json().catch(()=>({}));H.ok?(y(z.message||f.t("effectSaveFallback"),!0),L(),await s()):y(z.error||f.t("saveFailed"),!1)}catch{y(f.t("effectsNetworkError"),!1)}finally{K.disabled=!1}}})),await s(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let U=document.getElementById("effectReloadBtn");U&&(U.disabled=!0);try{let q=await m("/admin/effects/reload",{method:"POST"}),K=await q.json().catch(()=>({}));q.ok?(y(K.message||f.t("effectsReloadFallback")),await s()):y(K.error||f.t("reloadFailed"),!1)}catch{y(f.t("effectsNetworkError"),!1)}finally{U&&(U.disabled=!1)}});async function S(U){if(!U)return;let q=new FormData;q.append("effectfile",U);try{let K=await m("/admin/effects/upload",{method:"POST",body:q}),M=await K.json().catch(()=>({}));K.ok?(y(M.message||f.t("effectUploadFallback")),await s()):y(M.error||f.t("uploadFailed"),!1)}catch{y(f.t("effectsNetworkError"),!1)}}let _=document.getElementById("effectUploadInput"),V=_&&!_.dataset.uploadWired;V&&(_.dataset.uploadWired="1"),(V?_:null)?.addEventListener("change",async U=>{await S(U.target.files?.[0]),U.target.value=""});let O=document.getElementById("sec-effects-mgmt");if(O){let U=0,q=z=>{z.preventDefault(),U++,O.classList.add("is-drag")},K=z=>{z.preventDefault()},M=z=>{z.preventDefault(),U=Math.max(0,U-1),U===0&&O.classList.remove("is-drag")},H=async z=>{z.preventDefault(),U=0,O.classList.remove("is-drag");let ae=z.dataTransfer?.files?.[0];if(ae){if(!/\.(dme|dme\.zip)$/i.test(ae.name)){y(f.t("fxToastBadExt"),!1);return}await S(ae)}};O.addEventListener("dragenter",q),O.addEventListener("dragover",K),O.addEventListener("dragleave",M),O.addEventListener("drop",H)}}function c(S){let _=(S||"").toLowerCase();return _.startsWith("glow")||_.includes("neon")?"GLOW":_.startsWith("shake")?"SHAKE":_.startsWith("wave")||_.startsWith("spin")||_.startsWith("bounce")||_.startsWith("zoom")||_.startsWith("fire")||_.includes("motion")?"MOTION":_.startsWith("rainbow")||_.startsWith("blink")||_.includes("color")?"COLOR":_.startsWith("type")||_.includes("text")?"TEXT":"MISC"}let n={all:[],filter:"ALL",selected:null};async function s(){let S=document.getElementById("effectsList");if(S)try{let _=await m("/admin/effects");if(!_.ok){S.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsLoadFailed")+"</span>";return}let V=await _.json();n.all=V.effects||[],d(),u()}catch{S.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsNetworkError")+"</span>"}}function d(){let S=document.getElementById("effectsFilterRow");if(!S)return;let _={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};n.all.forEach(K=>{_[c(K.name)]+=1});let V=n.all.length,O=[["ALL",f.t("fxChipAll"),V],["GLOW",f.t("fxCatGlow"),_.GLOW],["MOTION",f.t("fxCatMotion"),_.MOTION],["COLOR",f.t("fxCatColor"),_.COLOR],["SHAKE",f.t("fxCatShake"),_.SHAKE],["TEXT",f.t("fxCatText"),_.TEXT]];_.MISC>0&&O.push(["MISC",f.t("fxCatMisc"),_.MISC]);let U=O.map(([K,M,H])=>`<span class="hud-filter-chip ${n.filter===K?"is-active":""}" data-effect-filter="${K}">${M} ${H}</span>`).join(""),q=S.querySelector("[data-toolbar-spacer]");q?(S.querySelectorAll("[data-effect-filter]").forEach(K=>K.remove()),q.insertAdjacentHTML("beforebegin",U)):S.innerHTML=U,S.querySelectorAll("[data-effect-filter]").forEach(K=>{K.addEventListener("click",()=>{n.filter=K.dataset.effectFilter,d(),u()})})}function r(S){let _=(K,M)=>{let H=document.querySelector(K);H&&(H.textContent=M==null?"\u2014":String(M))},V=S.length,O=S.filter(K=>K.enabled!==!1).length,U=new Set(S.map(K=>c(K.name))),q=S.filter(K=>!R[K.name]).length;_("[data-eflib-total]",V),_("[data-eflib-active]",O),_("[data-eflib-cats]",U.size),_("[data-eflib-user]",q)}function u(){let S=document.getElementById("effectsList");if(!S)return;let _=n.all;r(_);let V=n.filter==="ALL"?_:_.filter(O=>c(O.name)===n.filter);if(!V.length){S.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(_.length?f.t("fxNoFilterMatch"):f.t("noEffectsLoaded"))+"</span>";return}w&&w.disconnect(),S.innerHTML="",V.forEach(O=>{let U=c(O.name),q=U==="GLOW"?"is-glow":U==="COLOR"?"is-color":U==="TEXT"?"is-text":"",K=R[O.name]||"",M=!!K,H=document.createElement("div");H.className="hud-effect-card"+(n.selected===O.name?" is-selected":""),H.dataset.effectName=O.name,H.title=[O.description,`file: ${O.filename}`].filter(Boolean).join(`
`);var z="effect_"+O.name;let ae=f.t(z)!==z?f.t(z):O.label||O.name,se=M?"built-in":"user",ve=K?`animation:${K};animation-play-state:paused;`:"";if(H.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${q}"><span class="effect-demo-text" style="${ve}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${b(ae)}</div>
          <div class="hud-effect-card-meta">${b(f.t("fxCat"+U.charAt(0)+U.slice(1).toLowerCase())||U)} \xB7 ${b(se)} \xB7 ${b(O.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="hud-effect-chip" data-role="fire">${f.t("effectBroadcastNow")}</button>
          <button type="button" class="hud-effect-chip" data-role="edit">${f.t("lbEdit")}</button>
          <button type="button" class="hud-effect-chip is-danger" data-role="delete" style="margin-left:auto">${f.t("lbDelete")}</button>
        </div>
      `,S.appendChild(H),K){let he=x();he&&he.observe(H)}else{let he=P.get(O.name);he&&he!=="failed"?(k(he),C(H,he)):he!=="failed"&&h(O.name).then(X=>{if(!X)return;let ne=S.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(O.name)}"]`);ne&&C(ne,X)})}H.addEventListener("click",he=>{he.target.closest("[data-role]")||g(O)});let ke=H.querySelector('[data-role="fire"]');ke.addEventListener("click",async()=>{if(!ke.disabled){ke.disabled=!0;try{let he=await m("/admin/effects/"+encodeURIComponent(O.name)+"/fire",{method:"POST"}),X=await he.json();if(!he.ok||!X.fired)throw new Error(X.error||f.t("updateFailed"));y(f.t("effectBroadcastSent"),!0)}catch(he){y(he.message||f.t("effectsNetworkError"),!1)}finally{ke.disabled=!1}}});let Ie=H.querySelector('[data-role="edit"]'),Te=H.querySelector('[data-role="delete"]');Ie.addEventListener("click",async()=>{let he=document.getElementById("effectEditModal"),X=document.getElementById("effectEditModalTitle"),ne=document.getElementById("effectEditModalFile"),oe=document.getElementById("effectEditModalTextarea"),de=document.getElementById("effectEditModalSave");if(!he)return;F=document.activeElement instanceof HTMLElement?document.activeElement:null,X.textContent=O.label||O.name,ne.textContent=O.filename,oe.value=f.t("effectLoadContent"),oe.disabled=!0,de.disabled=!0,he.dataset.effectName=O.name,he.classList.remove("hidden"),he.classList.add("flex"),he.addEventListener("keydown",N),oe.focus();let me=document.getElementById("effectPreviewText"),pe=document.getElementById("effectPreviewStyle"),_e=document.getElementById("effectPreviewError"),Ae=document.getElementById("effectPreviewParams");me&&(me.style.animation="none"),pe&&(pe.textContent=""),_e&&_e.classList.add("hidden"),Ae&&(Ae.innerHTML="");try{let ee=await m(`/admin/effects/${encodeURIComponent(O.name)}/content`),G=await ee.json().catch(()=>({}));ee.ok?(oe.value=G.content||"",oe.disabled=!1,de.disabled=!1,oe.focus(),W(oe.value),p()):(oe.value=G.error||f.t("effectLoadContentFailed"),y(G.error||f.t("effectLoadContentFailed"),!1))}catch{oe.value=f.t("effectsNetworkError"),y(f.t("effectsNetworkError"),!1)}}),Te.addEventListener("click",async()=>{let he=O.label||O.name;if(await window.HudConfirm?.open({icon:"\u2297",title:f.t("fxDeleteTitle"),subtitle:f.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${f.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${he}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${f.t("fxDeleteWarn")}
                </div>`,confirmLabel:f.t("fxDeleteConfirm"),cancelLabel:f.t("cancel"),width:400}))try{let ne=await m("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:O.name})}),oe=await ne.json().catch(()=>({}));ne.ok?(y(oe.message||f.t("effectDeleteFallback"),!0),await s()):y(oe.error||f.t("deleteFailed"),!1)}catch{y(f.t("effectsNetworkError"),!1)}})})}function b(S){return String(S??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function o(S){let _={name:"",label:"",description:"",params:[]};if(!S)return _;let V=S.split(`
`),O="top",U=null;for(let q of V){let K=q.replace(/\r$/,""),M=K.trimStart();if(!M||M.startsWith("#"))continue;let H=K.length-M.length;if(H===0){if(O="top",U&&(_.params.push(U),U=null),M==="params:"){O="params";continue}let z=M.match(/^([a-z_]+):\s*(.+)$/);z&&(z[1]==="name"?_.name=z[2].trim():z[1]==="label"?_.label=z[2].trim():z[1]==="description"&&(_.description=z[2].trim()));continue}if(!(O!=="params"&&O!=="param-fields"&&O!=="options")){if(H===2&&(O==="params"||O==="param-fields"||O==="options")){U&&(_.params.push(U),U=null);let z=M.match(/^(\w+):$/);z&&(U={key:z[1]},O="param-fields");continue}if(H===4&&O==="param-fields"&&U){let z=M.match(/^(\w+):\s*(.*)$/);if(z){let ae=z[1],se=z[2].trim();ae==="label"?U.label=se:ae==="type"?U.type=se:ae==="default"?U.default=se:ae==="min"?U.min=parseFloat(se):ae==="max"?U.max=parseFloat(se):ae==="step"?U.step=parseFloat(se):ae==="options"&&(U.options=[],O="options")}continue}if(O==="options"&&U&&H>=6){let z=M.match(/^-\s*value:\s*(.+)$/);z&&(U.options||(U.options=[]),U.options.push({value:z[1].trim(),label:z[1].trim()}));let ae=M.match(/^label:\s*(.+)$/);ae&&U.options&&U.options.length>0&&(U.options[U.options.length-1].label=ae[1].trim())}}}return U&&_.params.push(U),_}function t(S,_){let V=S.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),O=V?V[1]:"",U=S.match(/^animation:\s*["']?(.+?)["']?\s*$/m),q=U?U[1].trim():"";for(let K of _.params){let M=K.default!==void 0?K.default:"",H=new RegExp(`\\{${K.key}\\}`,"g");O=O.replace(H,M),q=q.replace(H,M)}return{keyframes:O,animation:q}}function a(S,_){if(S==="COLOR"){let V=_.find(O=>O.key==="duration");if(V&&V.default){let O=parseFloat(V.default);if(O<.25)return"crimson";if(O<.33)return"amber"}}if(S==="MOTION"){let V=_.find(O=>O.key==="height");if(V&&V.default){let O=parseFloat(V.default);if(O>30)return"crimson";if(O>24)return"amber"}}return"lime"}function e(S,_){return S==="COLOR"?_==="crimson"?f.t("fxHintFlashBlock"):_==="amber"?f.t("fxHintFlashWarn"):f.t("fxHintFlashOk"):_==="crimson"?f.t("fxHintAmpBlock"):_==="amber"?f.t("fxHintAmpWarn"):f.t("fxHintAmpOk")}function i(S,_){let V=o(_),{keyframes:O,animation:U}=t(_,V),q=c(S.name),K=V.params.filter(ne=>ne.type!=="select"),M=V.params.filter(ne=>ne.type==="select"),H=a(q,V.params),z=H==="crimson"?"BLOCK":H==="amber"?"WARN":"OK",ae=e(q,H),se="fx-anim-"+S.name.replace(/[^a-z0-9]/gi,"-"),ve=O&&U?T(se,O):"",ke=U?`animation:${U};animation-play-state:running;`:"",Ie=K.map(ne=>{let oe=parseFloat(ne.default)||0,de=ne.min??0,me=ne.max??100,pe=Math.max(0,Math.min(100,(oe-de)/(me-de)*100)),_e=(ne.label||"").match(/\(([^)]+)\)$/),Ae=_e?_e[1]:"",ee=ne.label||ne.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${b(ee)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${oe}<span style="color:var(--color-text-muted);margin-left:2px">${b(Ae)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${pe}%"></div>
          <div class="fx-slider-knob" style="left:${pe}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${de}${b(Ae)}</span><span>${me}${b(Ae)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${f.t("fxNoNumericParams")}</span>`,Te=M.map(ne=>{let oe=ne.options||[],de=String(ne.default||""),me=oe.map(pe=>`<span class="fx-radio-btn${pe.value===de||pe.label===de?" is-active":""}">${b(pe.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${b(ne.label||ne.key)}</div>
        <div class="fx-radio-group">${me||"<span>\u2014</span>"}</div>
      </div>`}).join(""),he=["dark","light","photo"].map(ne=>{let oe=ne==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ne}">
        <span class="fx-preview-bg-label">${ne.toUpperCase()}</span>
        <span class="fx-preview-text" style="${ke}color:${oe}">ABC</span>
      </div>`}).join(""),X=`${ve}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${f.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${Ie}</div>
      </div>`;return Te&&(X+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${Te}</div>
      </div>`),X+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${he}</div>
      </div>
      <div class="fx-warn-box${H!=="lime"?" is-"+H:""}">
        <span class="fx-warn-chip${H!=="lime"?" is-"+H:""}">${z}</span>
        <span class="fx-warn-text">${b(ae)}</span>
      </div>
    </div>`,X}async function g(S){n.selected=S.name;let _=document.getElementById("effectsInspector"),V=document.getElementById("effectsInspectorTitle"),O=document.getElementById("effectsInspectorKicker"),U=document.getElementById("effectsInspectorBody");if(_){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),V&&(V.textContent=S.label||S.name),O&&(O.textContent="LOADING"),U&&(U.className="hud-inspector-body",U.textContent="# "+f.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(q=>{q.classList.toggle("is-selected",q.dataset.effectName===S.name)});try{let q=await m(`/admin/effects/${encodeURIComponent(S.name)}/content`),K=await q.json().catch(()=>({}));if(q.ok){let M=K.content||"";U&&(U.className="hud-inspector-body has-param-panel",U.innerHTML=i(S,M)),O&&(O.textContent=c(S.name))}else U&&(U.className="hud-inspector-body",U.textContent="# "+(K.error||f.t("effectLoadContentFailed"))),O&&(O.textContent="ERROR")}catch{U&&(U.className="hud-inspector-body",U.textContent="# "+f.t("effectsNetworkError")),O&&(O.textContent="NETWORK")}}}function $(){let S=document.getElementById("effectsInspectorReload"),_=document.getElementById("effectsInspectorEdit");S?.addEventListener("click",async()=>{if(!n.selected){y(f.t("fxSelectFirst"),!1);return}let V=n.all.find(O=>O.name===n.selected);V&&await g(V)}),_?.addEventListener("click",()=>{if(!n.selected){y(f.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(n.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",$())}).observe(document.body,{childList:!0,subtree:!0}),window.AdminEffects={init:v}})()});var ft=be(()=>{(function(){"use strict";var m={};window.DanmuEvents={on:function(y,f){m[y]||(m[y]=[]),m[y].push(f)},off:function(y,f){m[y]=(m[y]||[]).filter(function(T){return T!==f})},emit:function(y,f){(m[y]||[]).forEach(function(T){T(f)})}}})()});var vt=be(()=>{(function(){"use strict";let m="sec-events",y="/admin/audit?limit=200",T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(I){return String(I).replace(/[&<>"']/g,function(p){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[p]})},F={events:[],filterSev:"all",filterCat:"all",timer:0};function D(I){let p=(I.source||I.kind||"").toLowerCase(),l=(I.action||"").toLowerCase();return p.includes("plugin")||l.includes("plugin")?"plugin":p.includes("webhook")||l.includes("webhook")?"webhook":p.includes("rate")||l.includes("rate")||l.includes("limit")?"rate":p.includes("filter")||l.includes("filter")?"filter":p.includes("overlay")||l.includes("overlay")||p==="broadcast"?"overlay":p.includes("backup")||l.includes("backup")?"backup":p.includes("msg")||p==="messaging"?"msg":p.includes("ws")||p==="websocket"?"ws":"system"}let N=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,L=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function R(I){let p=(I.action||I.kind||"").toLowerCase();return I.severity?I.severity:N.test(p)?"error":L.test(p)?"warn":"info"}function P(I){let p=I.source||"system",l=I.action||I.kind||"";return l?`${p.toUpperCase()}_${l.toUpperCase()}`:p.toUpperCase()}function A(I){if(!I)return"\u2014";let p=new Date(I*1e3),l=v=>String(v).padStart(2,"0");return`${l(p.getHours())}:${l(p.getMinutes())}:${l(p.getSeconds())}`}function k(I){if(I.message)return I.message;let p=I.meta||{},l=[];if(p.from&&p.to)l.push(`${p.from} \u2192 ${p.to}`);else if(p.text_preview)l.push(`"${p.text_preview.slice(0,60)}"`);else if(Object.keys(p).length){let v=Object.keys(p).slice(0,3);for(let c of v)l.push(`${c}=${JSON.stringify(p[c]).slice(0,30)}`)}return l.length?l.join(" \xB7 "):`${I.source||"system"}.${I.action||I.kind||"?"}`}function h(){return`
      <div id="${m}" class="admin-ev-v4 hud-page-stack lg:col-span-2" style="display:none">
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
      </div>`}function C(){let I=document.querySelector("[data-ev-rows]");if(!I)return;let p=F.events,l=p.filter(n=>!(F.filterSev!=="all"&&R(n)!==F.filterSev||F.filterCat!=="all"&&D(n)!==F.filterCat));l.length===0?(I.innerHTML="",window.AdminEmpty?I.appendChild(window.AdminEmpty.render("events")):I.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):I.innerHTML=l.map(n=>{let s=R(n);return`
          <div class="admin-ev-v4__row" data-sev="${s}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${T(A(n.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${s}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${s}">${T(P(n))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${T(n.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${T(k(n))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let v={all:p.length,info:0,warn:0,error:0};for(let n of p)v[R(n)]+=1;Object.keys(v).forEach(n=>{let s=document.querySelector(`[data-ev-cnt="${n}"]`);s&&(s.textContent=String(v[n]))});let c=document.querySelector("[data-ev-total]");c&&(c.textContent=`${l.length} / ${p.length}`)}async function w(){try{let I=await fetch(y,{credentials:"same-origin"});if(!I.ok)return;let p=await I.json();F.events=Array.isArray(p.events)?p.events:[],C()}catch{}}function x(){let I=document.getElementById(m);I&&I.addEventListener("click",p=>{let l=p.target.closest("[data-ev-sev]");if(l){I.querySelectorAll("[data-ev-sev]").forEach(n=>n.classList.toggle("is-active",n===l)),F.filterSev=l.dataset.evSev,C();return}let v=p.target.closest("[data-ev-cat]");if(v){I.querySelectorAll("[data-ev-cat]").forEach(n=>n.classList.toggle("is-active",n===v)),F.filterCat=v.dataset.evCat,C();return}let c=p.target.closest("[data-ev-action]");if(c){if(c.dataset.evAction==="refresh")w();else if(c.dataset.evAction==="export"){let n=new Blob([JSON.stringify(F.events,null,2)],{type:"application/json"}),s=URL.createObjectURL(n),d=document.createElement("a");d.href=s,d.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(d),d.click(),d.remove(),URL.revokeObjectURL(s),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function B(){let I=document.querySelector(".admin-dash-grid"),p=document.getElementById(m);if(!p)return;let v=(I?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";p.style.display=v?"":"none",v?(w(),F.timer||(F.timer=setInterval(w,15e3))):F.timer&&(clearInterval(F.timer),F.timer=0)}function W(){let I=document.getElementById("settings-grid");!I||document.getElementById(m)||(I.insertAdjacentHTML("beforeend",h()),x(),B())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&W(),B()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",B),document.addEventListener("admin-panel-rendered",()=>{W(),B()}),W()})})()});var ht=be(()=>{(function(){"use strict";let m="sec-modqueue",y="/admin/modqueue/list",F=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},D=new Set,N={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},L={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},R={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function P(s){let d=0,r=String(s||"");for(let u=0;u<r.length;u++)d=d*31+r.charCodeAt(u)&65535;return d%360}function A(s){let d=s.created_at_ms??s.created_at*1e3;if(!Number.isFinite(d))return null;let r=(Date.now()-d)/1e3,u=Math.max(0,N.autoRejectSec-r);return Math.ceil(u)}function k(s,d){let r=(s.severity||"low").toLowerCase(),u=L[r]||L.low,b=P(s.fp),o=String(s.fp||"\u2014").slice(0,8),t=s.nick||s.nickname||ServerI18n.t("audienceAnonymous"),a=(t||"?").slice(0,2).toUpperCase(),e=d==="pending"?A(s):null,i=d==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${F(s.id||"")}">${F(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${F(s.id||"")}">${F(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",g=d==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${F(ServerI18n.t("modqueueStampApproved"))} \xB7 ${F(s.resolved_by||"admin")} \xB7 ${F(s.resolved_ago||"")}
        </div>`:d==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${s.auto_rejected?`${F(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${F(ServerI18n.t("modqueueAutoRejectTimeout",{n:N.autoRejectSec}))}`:`${F(ServerI18n.t("modqueueStampRejected"))} \xB7 ${F(s.resolved_by||"admin")} \xB7 ${F(s.resolved_ago||"")}`}
        </div>`:"",$=d==="pending"&&e!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${e}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${F(s.id||"")}" data-mq-sev="${F(r)}" style="--mq-sev:${u}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${b})">${F(a)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${F(t)}</div>
            ${s.fp?`<div class="admin-mq-card__fp">fp:${F(o)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${F(s.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${F(s.content||s.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${u}">${F(ServerI18n.t(R[r]||R.low))}</span>
          <span class="admin-mq-card__rule">${F(ServerI18n.t("modqueueRuleLabel"))}: ${F(s.rule||s.matched_rule||"?")}</span>
          ${$}
        </div>
        ${i}
        ${g}
      </div>`}function h(s,d,r){if(!s)return;let u=JSON.stringify([document.documentElement.lang,N.autoRejectSec,d]);s._snapshot!==u&&(s._snapshot=u,s.innerHTML=d.map(b=>k(b,r)).join(""))}function C(){let s=document.querySelector("[data-mq-col-pending]");s&&N.pending.forEach((d,r)=>{let u=s.children[r]?.querySelector("[data-mq-seconds]");if(u){let b=A(d)+"s";u.textContent!==b&&(u.textContent=b)}})}function w(){let s=document.getElementById(m);if(!s)return;s.querySelectorAll("[data-mq-bulk]").forEach(r=>{r.disabled=!0}),s.querySelector(".admin-mq__body").hidden=!0;let d=s.querySelector("[data-mq-empty]");d&&window.AdminEmpty&&(d.hidden||!d.childElementCount)&&(d.hidden=!1,d.innerHTML="",d.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function x(){let s=document.getElementById(m);if(!s)return;let d=N.pending.length+N.approved.length+N.rejected.length,r=s.querySelector("[data-mq-status]"),u=N.readFailed?N.lastUpdated?ServerI18n.t("mqReadStale",{time:N.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(N.lastUpdated?"mqQueueHealthy":"loading");if(r.textContent!==u&&(r.textContent=u),r.classList.toggle("is-stale",N.readFailed),d===0&&(N.readFailed||!N.lastUpdated)){N.lastUpdated||s.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(a=>{a.textContent!=="\u2014"&&(a.textContent="\u2014")}),s.querySelector("[data-mq-empty]").hidden=!0,s.querySelector(".admin-mq__body").hidden=!0,s.querySelectorAll("[data-mq-bulk]").forEach(a=>{a.disabled=!0});return}s.querySelector(".admin-mq__body").hidden=!1;let b=s.querySelector("[data-mq-empty]");b&&d&&(b.hidden=!0),h(s.querySelector("[data-mq-col-pending]"),N.pending,"pending"),h(s.querySelector("[data-mq-col-approved]"),N.approved,"approved"),h(s.querySelector("[data-mq-col-rejected]"),N.rejected,"rejected");let o=(a,e)=>{s.querySelectorAll(a).forEach(i=>{i.textContent=String(e)})};o("[data-mq-cnt-pending]",N.pending.length),o("[data-mq-cnt-approved]",N.approved.length),o("[data-mq-cnt-rejected]",N.rejected.length);let t=N.readFailed||N.pending.length===0;o("[data-mq-autoreject]",N.autoRejectSec+"s"),s.querySelectorAll("[data-mq-action]").forEach(a=>{a.disabled=N.readFailed||D.has(a.dataset.mqId)}),s.querySelectorAll("[data-mq-bulk]").forEach(a=>{a.disabled=t}),o("[data-mq-throughput]",N.stats.throughput.toFixed?N.stats.throughput.toFixed(1):N.stats.throughput),o("[data-mq-avg-review]",N.stats.avg_review_sec.toFixed?N.stats.avg_review_sec.toFixed(1):N.stats.avg_review_sec),o("[data-mq-auto-rate]",Math.round(N.stats.auto_reject_pct||0)+"%"),d===0&&w()}let B=0,W=0;async function I(){let s=++B;try{let d=await fetch(y,{credentials:"same-origin"});if(!d.ok)throw new Error("HTTP "+d.status);let r=await d.json();if(![r.pending,r.approved,r.rejected].every(Array.isArray))throw new Error("Invalid queue");if(s<W)return;N.version=r.control_version,N.pending=r.pending,N.approved=r.approved,N.rejected=r.rejected,N.lastUpdated=new Date,N.readFailed=!1,Object.assign(N.stats,r.stats),typeof r.auto_reject_sec=="number"&&(N.autoRejectSec=r.auto_reject_sec)}catch{if(s<W)return;N.readFailed=!0}W=s,!N.readFailed&&N.timer&&window.AdminLiveFeed?.updatePending?.(N.pending.length),x()}async function p(s,d,r){if(window.csrfFetch)try{let u=await window.csrfFetch("/admin/modqueue/"+d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:s,...r||{}})});if(u.ok){let b=(r?.action||d)==="approve",o=d==="bulk"?ServerI18n.t(b?"mqBulkApproved":"mqBulkRejected",{n:(await u.json()).applied}):ServerI18n.t(b?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(o,!0),I()}else{if(u.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),I();let b=await u.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:b.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function l(){return`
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
          <span>${ServerI18n.t("mqStatThroughput")} \xB7 <span data-mq-throughput>0</span> decisions/min</span>
          <span>${ServerI18n.t("mqStatAvgReview")} \xB7 <span data-mq-avg-review>0</span>s</span>
          <span>${ServerI18n.t("mqStatAutoRejectRate")} \xB7 <span data-mq-auto-rate>0%</span></span>
          <span class="admin-mq__spacer"></span>
          <span class="admin-mq__health" role="status" data-mq-status></span>
        </div>
      </div>`}function v(){let s=document.getElementById(m);s&&s.addEventListener("click",async d=>{let r=d.target.closest("[data-mq-action]");if(r){let b=r.dataset.mqId,o=r.dataset.mqAction;if(N.readFailed||D.has(b))return;D.add(b),r.parentNode.querySelectorAll("button").forEach(t=>{t.disabled=!0});try{await p(b,o)}finally{D.delete(b),s.querySelectorAll("[data-mq-action]").forEach(t=>{t.dataset.mqId===b&&(t.disabled=N.readFailed)})}return}let u=d.target.closest("[data-mq-bulk]");if(u){let b=N.version??null,o=u.dataset.mqBulk,t=o==="approve-low";if(!await window.HudConfirm?.open({icon:t?"\u2713":"\u2298",title:t?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:t?"warn":"danger",body:t?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:t?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||N.readFailed)return;let e=o.startsWith("approve")?"approve":"reject",i=o.endsWith("low")?"low":"high";p(null,"bulk",{action:e,severity:i,expected_version:b})}})}function c(){let s=document.querySelector(".admin-dash-grid"),d=document.getElementById(m);if(!d)return;let r=(location.hash||"").replace("#/","").split("/"),u=s?.dataset.activeRoute||r[0]||"",b=s?.dataset.activeLeaf||r[1]||"",o=u==="modqueue"||u==="moderation"&&(b==="queue"||b===""||b==="moderation");d.style.display=o?"":"none",o&&!document.hidden?(N.timer||(I(),N.timer=setInterval(I,4e3)),N.countdownTimer||(N.countdownTimer=setInterval(C,1e3))):(N.timer&&(clearInterval(N.timer),N.timer=0),N.countdownTimer&&(clearInterval(N.countdownTimer),N.countdownTimer=0))}function n(){let s=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!s||document.getElementById(m)||(s.insertAdjacentHTML("beforeend",l()),v(),x(),c())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(m)&&n(),c()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",c),document.addEventListener("visibilitychange",c),document.addEventListener("admin-panel-rendered",()=>{n(),c()}),n()})})()});var gt=be(()=>{(function(){"use strict";let m="sec-modbans-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(x){return String(x).replace(/[&<>"']/g,function(B){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[B]})},f=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],T={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},F={fingerprint:"FP",ip:"IP",nick:"NICK"};async function D(){try{let x=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!x.ok)return;let B=await x.json();R(Array.isArray(B.bans)?B.bans:[])}catch{}}function N(x){if(!x||x<=0)return"\u2014";let B=Math.floor(x/86400),W=Math.floor(x%86400/3600),I=Math.floor(x%3600/60);return B>0?`${B}d ${W}h`:W>0?`${W}h ${I}m`:`${I}m`}function L(x){let B=x.target_kind;return B==="fingerprint"?`fp:${(x.target||"").slice(0,8)}`:B==="nick"?`@${x.target}`:x.target||"\u2014"}function R(x){let B=document.querySelector("[data-modbans-list]");if(!B)return;let W=document.querySelector("[data-modbans-count]");if(W&&(W.textContent=String(x.length)),x.length===0){B.innerHTML="";let I=window.AdminEmpty.render("blacklist");I.dataset.emptyKind="modbans",B.appendChild(I);return}B.innerHTML=x.map(function(I){let p=I.status==="expired",l=I.status==="permanent",v="admin-modbans-chip is-"+I.status,c=l?ServerI18n.t("modbansPermanent"):p?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:N(I.remaining_s)}),n=encodeURIComponent(I.target_kind)+"|"+encodeURIComponent(I.target);return`
        <div class="admin-modbans-row ${p?"is-expired":""}">
          <span class="admin-modbans-target">${y(L(I))}</span>
          <span class="admin-modbans-kind">${y(F[I.target_kind]||I.target_kind)}</span>
          <span class="admin-modbans-reason">${y(I.reason||"\u2014")}</span>
          <span class="${v}">
            ${I.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${y(c)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${n}"
            ${p?"disabled":""}
            title="${p?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${p?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function P(x){let B=x||{},W=B.kind||"ban",I=window.HudConfirm,p=!B.target,l=B.target_kind||"fingerprint",v=B.target||"";return new Promise(function(c){if(!I){c(!1);return}let n=86400,s=!1,d=12,r="hour",u=document.createElement("div");u.className="admin-modbans-modal-body",u.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${y(T[l]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${y(F[l]||"?")} ${y((W||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${y(v?L({target_kind:l,target:v}):"\u2014")}</div>
          </div>
        </div>
        ${p?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(H){return`<button type="button" class="admin-modbans-modal-preset${H===l?" is-active":""}"
                data-modbans-target-kind="${H}">${y(T[H])} ${y(F[H])}</button>`}).join("")}
          </div>
          <input type="text" class="admin-modbans-modal-target-input" data-modbans-target
            placeholder="${ServerI18n.t("modbansTargetPlaceholder")}" maxlength="120" autocomplete="off" />
        </div>`:""}
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("mlBanDuration")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-presets>
            ${f.map(function(H){return`<button type="button" class="${"admin-modbans-modal-preset"+(H.defaultPick?" is-active":"")+(H.permanent?" is-permanent":"")}" data-modbans-duration="${H.val}">${H.labelKey?ServerI18n.t(H.labelKey):H.label}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let b=u.querySelector("[data-modbans-custom-row]"),o=u.querySelector("[data-modbans-custom-input]"),t=u.querySelector("[data-modbans-custom-seconds]"),a=u.querySelector("[data-modbans-when]"),e=u.querySelector("[data-modbans-custom]"),i=u.querySelector("[data-modbans-target]"),g=u.querySelector("[data-modbans-target-icon]"),$=u.querySelector("[data-modbans-target-label]"),E=u.querySelector("[data-modbans-target-val]"),S=function(){g.textContent=T[l]||"?",$.textContent=`${F[l]||"?"} ${(W||"ban").toUpperCase()}`,E.textContent=v?L({target_kind:l,target:v}):"\u2014"},_=function(){return Math.max(1,parseInt(o.value,10)||1)*(r==="day"?86400:3600)},V=function(){if(n===0){a.textContent=ServerI18n.t("modbansWhenPermanent"),a.classList.remove("is-custom");return}let H=new Date(Date.now()+n*1e3),z=se=>String(se).padStart(2,"0"),ae=`${H.getFullYear()}-${z(H.getMonth()+1)}-${z(H.getDate())} ${z(H.getHours())}:${z(H.getMinutes())}`;s?(a.textContent=ServerI18n.t("modbansWhenCustom",{n:d,unit:ServerI18n.t(r==="day"?"modbansDay":"modbansHour"),stamp:ae}),a.classList.add("is-custom")):(a.textContent=ServerI18n.t("modbansWhenPreset",{dur:N(n),stamp:ae}),a.classList.remove("is-custom"))},O=function(){let H=_();t.textContent=`= ${H.toLocaleString()}s`,s&&(d=Math.max(1,parseInt(o.value,10)||1),n=H,V())},U=u.querySelector("[data-modbans-presets]"),q=function(){s=!0,b.hidden=!1,U.querySelectorAll(".admin-modbans-modal-preset").forEach(function(H){H.classList.toggle("is-active",H===e)}),O()},K=function(H){s=!1,b.hidden=!0,U.querySelectorAll(".admin-modbans-modal-preset").forEach(function(z){z.classList.toggle("is-active",z===H)})};S(),V(),O(),u.addEventListener("click",function(H){let z=H.target.closest("[data-modbans-target-kind]");if(z){l=z.dataset.modbansTargetKind,z.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(ve){ve.classList.toggle("is-active",ve===z)}),S();return}if(H.target.closest("[data-modbans-custom]")){q();return}let ae=H.target.closest("[data-modbans-custom-unit]");if(ae){r=ae.dataset.modbansCustomUnit||"hour",u.querySelectorAll("[data-modbans-custom-unit]").forEach(function(ve){ve.classList.toggle("is-active",ve===ae)}),O();return}let se=H.target.closest("[data-modbans-duration]");se&&(n=parseInt(se.dataset.modbansDuration,10)||0,K(se),V())}),o.addEventListener("input",O),i&&i.addEventListener("input",function(){v=i.value.trim(),S()});let M=u.querySelector("[data-modbans-reason]");I.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:u,width:480}).then(function(H){if(!H){c(!1);return}if(!v){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),c(!1);return}n===0?I.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${y(L({target_kind:l,target:v}))}</b>`})}).then(function(z){if(!z){c(!1);return}A(l,v,n,M.value.trim(),W).then(c)}):A(l,v,n,M.value.trim(),W).then(c)})})}async function A(x,B,W,I,p){try{let l=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:x,target:B,duration_s:W,reason:I||"",kind:p||"ban"})});if(!l.ok)throw new Error(`HTTP ${l.status}`);return window.showToast&&window.showToast(W===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:N(W)}),!0),D(),!0}catch(l){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:l.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function k(x){let B=(x||"").split("|");if(B.length!==2)return;let W=decodeURIComponent(B[0]),I=decodeURIComponent(B[1]);try{let p=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:W,target:I})});if(!p.ok)throw new Error(`HTTP ${p.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),D()}catch(p){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:p.message||ServerI18n.t("modbansUnknownError")}),!1)}}function h(){return`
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
      </div>`}function C(){let x=document.getElementById(m);if(!x||x.dataset.modbansBound==="1")return;x.dataset.modbansBound="1",x.addEventListener("click",function(W){if(W.target.closest("[data-modbans-add]")){P({kind:"ban"});return}let I=W.target.closest("[data-modbans-unban]");I&&!I.disabled&&k(I.dataset.modbansUnban)});let B=x.querySelector("[data-modbans-list]");B&&window.AdminSkeletons&&!B.children.length&&B.appendChild(window.AdminSkeletons.listRows({rows:4}))}function w(){let x=document.getElementById("settings-grid");!x||document.getElementById(m)||(x.insertAdjacentHTML("beforeend",h()),C())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",w),w(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:D}))}),window.ModBans={openPicker:P,refreshList:D,formatTarget:L,formatRemaining:N}})()});var bt=be(()=>{(function(){"use strict";let m="admin-mobile-nav-root",y=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],f=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],T={dashboard:"live",messages:"live",broadcast:"overlay","viewer-config":"viewer",display:"viewer",themes:"viewer",appearance:"viewer",security:"system",backup:"system",integrations:"system",extensions:"system",firetoken:"system",webhooks:"system",plugins:"system","api-tokens":"system",scheduler:"system",automation:"system",modqueue:"moderation",modbans:"moderation",fingerprints:"moderation",ratelimit:"moderation",audit:"history",replay:"history",fonts:"assets"},F=!1;function D(){return`
      <nav id="${m}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${f.map(h=>`
            <button type="button" class="admin-mobile-nav__o-row" data-mn-route="${h.route}">
              <span class="admin-mobile-nav__o-icon">${h.icon}</span>
              <span class="admin-mobile-nav__o-txt">
                <span class="admin-mobile-nav__o-label" data-i18n="${h.labelKey}">${ServerI18n.t(h.labelKey)}</span>
                <span class="admin-mobile-nav__o-desc" ${h.descKey?`data-i18n="${h.descKey}"`:""}>${h.descKey?ServerI18n.t(h.descKey):""}</span>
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
          ${y.map(h=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${h.id}" data-mn-route="${h.route||""}" ${h.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${h.icon}</span>
              <span class="admin-mobile-nav__label" ${h.labelKey?`data-i18n="${h.labelKey}"`:""}>${h.labelKey?ServerI18n.t(h.labelKey):h.label}</span>
              ${h.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${h.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function N(){let h=(location.hash||"").replace(/^#\//,"").split("/")[0]||"",C=T[h]||h;return y.some(w=>w.id===C)?C:f.some(w=>w.route===C)?"more":""}function L(){let h=document.getElementById(m);if(!h)return;let C=N();h.querySelectorAll("[data-mn-tab]").forEach(w=>{w.classList.toggle("is-active",w.dataset.mnTab===C),w.dataset.mnTab!=="more"&&w.setAttribute("aria-current",w.dataset.mnTab===C?"page":"false")})}function R(h){let C=document.getElementById(m);if(!C)return;F=h,C.dataset.overflow=h?"open":"closed",C.querySelector("[data-mn-overflow]").hidden=!h,C.querySelector("[data-mn-backdrop]").hidden=!h;let w=C.querySelector("[data-mn-tab='more']");w?.classList.toggle("is-active",h),w?.setAttribute("aria-expanded",h?"true":"false")}function P(h){if(h.target.closest("[data-mn-backdrop]")){R(!1);return}if(h.target.closest("[data-mn-logout]")){R(!1);let x=document.getElementById("logoutButton");x&&x.click();return}let C=h.target.closest("[data-mn-tab]");if(C){if(C.dataset.mnTab==="more"){R(!F);return}if(R(!1),C.dataset.mnRoute){let B=C.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(B?"moderation/queue":C.dataset.mnRoute)}return}let w=h.target.closest("[data-mn-route]");w&&w.classList.contains("admin-mobile-nav__o-row")&&(R(!1),location.hash="#/"+w.dataset.mnRoute)}function A(){let h=0;function C(){let w=document.activeElement,x=w&&!w.readOnly&&(w.isContentEditable||w.tagName==="TEXTAREA"||w.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(w.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!x)}document.addEventListener("focusin",()=>{cancelAnimationFrame(h),h=requestAnimationFrame(C)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(h),h=requestAnimationFrame(()=>setTimeout(C,50))})}function k(){document.getElementById(m)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",D()),document.addEventListener("click",P),window.addEventListener("hashchange",()=>{R(!1),L()}),L(),A())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",k):k()})()});var yt=be(()=>{(function(){"use strict";var m="admin-session-expired-root",y=!1,f=null;function T(R,P){try{var A=window.ServerI18n&&ServerI18n.t(R);return A&&A!==R?A:P}catch{return P}}function F(){var R=document.getElementById(m);if(R&&R.remove(),document.body.classList.remove("is-session-expired"),y=!1,f&&f.focus)try{f.focus()}catch{}f=null}function D(R){if(R.key==="Tab"){var P=document.getElementById(m);if(P){var A=P.querySelectorAll("input, button");if(A.length){var k=A[0],h=A[A.length-1];R.shiftKey&&document.activeElement===k?(R.preventDefault(),h.focus()):!R.shiftKey&&document.activeElement===h&&(R.preventDefault(),k.focus())}}}}function N(){if(!(y||document.getElementById(m))){y=!0,f=document.activeElement,document.body.classList.add("is-session-expired");var R=document.createElement("div");R.id=m,R.className="admin-sx",R.setAttribute("role","alertdialog"),R.setAttribute("aria-modal","true"),R.setAttribute("aria-labelledby","admin-sx-title"),R.setAttribute("aria-describedby","admin-sx-body"),R.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+T("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+T("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+T("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+T("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+T("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+T("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(R),document.addEventListener("keydown",D,!0);var P=R.querySelector("#admin-sx-password");setTimeout(function(){try{P.focus()}catch{}},30),R.querySelector("[data-sx-form]").addEventListener("submit",function(A){A.preventDefault(),L(R,P)})}}function L(R,P){var A=R.querySelector("[data-sx-error]"),k=R.querySelector(".admin-sx__submit");A.hidden=!0,k.disabled=!0;var h=new URLSearchParams;h.set("password",P.value),R.querySelector("#admin-sx-remember").checked&&h.set("remember","1");var C=window.__adminRawFetch||window.fetch;C.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:h.toString()}).then(function(w){return w.json().then(function(x){return{status:w.status,data:x}},function(){return{status:w.status,data:{}}})}).then(function(w){if(k.disabled=!1,w.status===200&&w.data&&w.data.ok){var x=document.querySelector('meta[name="csrf-token"]');x&&w.data.csrf_token&&(x.content=w.data.csrf_token),document.removeEventListener("keydown",D,!0),F(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(T("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}w.status===429?A.textContent=T("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):A.textContent=T("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),A.hidden=!1,P.select()}).catch(function(){k.disabled=!1,A.textContent=T("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),A.hidden=!1})}window.AdminSessionExpired={open:N,close:F,isOpen:function(){return y}}})()});var wt=be(()=>{(function(){"use strict";let m="admin-reconnect-banner",F=0,D=0,N="ok",L=0,R=5e3,P=!1,A=0;function k(c){if(N!==c){if(N=c,c==="ok"||c==="dismissed"){C(),c==="ok"&&(F=0,D=0,R=5e3);return}h()}}function h(){let c=document.getElementById(m);c||(c=document.createElement("div"),c.id=m,c.className="admin-rcb",c.setAttribute("role","status"),c.setAttribute("aria-live","polite"),document.body.insertBefore(c,document.body.firstChild)),c.dataset.state=N;let n=N==="exhausted",s=n?"admin-rcb--crimson":"admin-rcb--amber";c.className=`admin-rcb ${s}`,c.innerHTML=n?x():w(),c.querySelector("[data-rcb-action='retry']")?.addEventListener("click",W),c.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>k("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",n),A||(A=setInterval(B,250))}function C(){let c=document.getElementById(m);c&&c.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),A&&(clearInterval(A),A=0)}function w(){let c=Math.max(0,(L-Date.now())/1e3),n=R/1e3,s=Math.min(100,(n-c)/n*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:D})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${s}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function x(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function B(){if(N!=="reconnecting")return;let c=document.getElementById(m);if(!c)return;let n=Math.max(0,(L-Date.now())/1e3),s=R/1e3,d=Math.min(100,(s-n)/s*100),r=c.querySelector(".admin-rcb__progress-fill");r&&(r.style.width=d+"%")}function W(){D=0,F=0,R=5e3,k("reconnecting"),I()}async function I(){try{let c=await fetch("/admin/bootstrap",{credentials:"same-origin"});c.ok?p():c.status===401||c.status===403?k("ok"):l()}catch{l()}}function p(){k("ok")}function l(){if(F+=1,D+=1,D>=10){k("exhausted");return}F>=3&&(R=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,D-1))),L=Date.now()+R,k("reconnecting"),setTimeout(I,R))}function v(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let c=window.csrfFetch,n=window.fetch;window.__adminRawFetch=n,document.addEventListener("admin:session-restored",()=>{P=!1,p()});async function s(d){try{let r=await d;return r&&r.ok?N!=="ok"&&N!=="dismissed"&&p():r&&r.status===401&&!P?(P=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):r&&r.status>=500&&l(),r}catch(r){throw l(),r}}typeof c=="function"&&(window.csrfFetch=function(){return s(c.apply(this,arguments))}),window.fetch=function(d,r){let u=typeof d=="string"?d:d&&d.url||"",b=n.call(this,d,r);return u.startsWith("/admin/")||u.indexOf("//")===-1&&u.startsWith("admin/")?s(b):b}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v):v()})()});var St=be(()=>{(function(){"use strict";let m="admin-help-drawer-root",y={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},f=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],T=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function F(w){return w==null?"":String(w).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})}function D(){let w=(location.hash||"").replace("#/","").split("/")[0]||"";return y[w]?w:"_default"}function N(){return`
      <div id="${m}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function L(){let w=y[D()],x=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",B=w.titleKey?ServerI18n.t(w.titleKey):w.title,W=w.tipKeys.map(v=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${F(typeof v=="string"?ServerI18n.t(v):v.literal)}</span>
      </div>`).join(""),I=w.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${F(ServerI18n.t(w.fieldTipKey))}</span>
      </div>`:"",p=f.map(v=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${F(v.term)}</div>
        <div class="admin-help__glossary-def">${F(ServerI18n.t(v.defKey))}</div>
      </div>`).join(""),l=T.map(v=>`
      <a class="admin-help__resource" href="${F(v.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${F(v.label)}</span>
        <span class="admin-help__resource-url">${F(v.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${F(B)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${W}</div>
          ${I}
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
          <div class="admin-help__glossary">${p}</div>
        </section>

        <section class="admin-help__section">
          <div class="admin-help__sec-label">${ServerI18n.t("helpDrawerResourcesLabel")}</div>
          <div class="admin-help__resources">${l}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${x?"v"+F(x):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function R(){let w=document.getElementById(m);w||(document.body.insertAdjacentHTML("beforeend",N()),w=document.getElementById(m),w.addEventListener("click",x=>{if(x.target.closest("[data-help-close]")){P();return}x.target.closest("[data-help-shortcuts]")&&(P(),window.AdminShortcuts&&window.AdminShortcuts.open())})),w.querySelector("[data-help-body]").innerHTML=L(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",k)}function P(){let w=document.getElementById(m);w&&w.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",k)}function A(){document.getElementById(m)?P():R()}function k(w){w.key==="Escape"&&(w.preventDefault(),P())}function h(w){let x=w.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable)||w.key==="F1"&&(w.preventDefault(),A())}function C(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",h)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",C):C(),window.AdminHelp={open:R,close:P,toggle:A}})()});var kt=be(()=>{(function(){"use strict";var m="admin-shortcuts-root",y=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function f(l,v){try{var c=window.ServerI18n&&ServerI18n.t(l);return c&&c!==l?c:v}catch{return v}}function T(l,v){window.showToast&&window.showToast(l,v!==!1)}function F(l,v){return(window.csrfFetch||window.fetch)(l,v||{})}function D(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function N(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function L(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function R(){var l="idle";try{var v=await fetch("/admin/poll/status",{credentials:"same-origin"});v.ok&&(l=(await v.json()).state||"idle")}catch{}if(l==="idle"){location.hash="#/polls",T(f("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var c=l==="active";try{var n=await F(c?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!n.ok)throw new Error("HTTP "+n.status);T(f(c?"ksToastPollEnded":"ksToastPollStarted",c?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{T(f("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function P(l){return y?l.metaKey:l.ctrlKey}var A=y?"\u2318":"Ctrl",k=[{group:"global",keys:[A,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(l){return P(l)&&(l.key==="k"||l.key==="K")},run:D},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(l){return l.key==="?"&&!P(l)&&!l.altKey||l.key==="/"&&P(l)},run:function(){W()}},{group:"global",keys:[A,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(l){return P(l)&&l.shiftKey&&(l.key==="d"||l.key==="D")},run:N},{group:"global",keys:[A,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(l){return P(l)&&l.shiftKey&&l.key==="Backspace"},run:L},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(l){return!P(l)&&"jkJK".indexOf(l.key)>=0},run:function(l){window.AdminLiveFeed.moveFocus(l.key==="j"||l.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(l){return!P(l)&&(l.key==="b"||l.key==="B")},run:function(l){window.AdminLiveFeed.blockFocused(l.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(l){return!P(l)&&l.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(l){return!P(l)&&(l.key==="p"||l.key==="P")},run:R}];function h(l){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(l):l==null?"":String(l).replace(/[&<>"']/g,function(v){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[v]})}function C(l){return k.filter(function(v){return v.group===l}).map(function(v){var c=v.keys.map(function(n){return n==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+h(n)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+h(f(v.labelKey,v.fallback))+'</span><span class="admin-ks__keys">'+c+"</span></div>"}).join("")}function w(){var l=document.getElementById(m);l&&l.remove(),document.removeEventListener("keydown",x,!0)}function x(l){(l.key==="Escape"||l.key==="?")&&(l.preventDefault(),w())}function B(){if(!document.getElementById(m)){var l=document.createElement("div");l.id=m,l.className="admin-ks",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","admin-ks-title"),l.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+h(f("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+h(f("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+C("global")+'</div><div class="admin-ks__group-label">'+h(f("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+C("feed")+'</div><p class="admin-ks__note">'+h(f("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+h(f("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(l),l.addEventListener("click",function(c){c.target.closest("[data-ks-close]")&&w()}),document.addEventListener("keydown",x,!0);var v=l.querySelector(".admin-ks__close");v&&setTimeout(function(){try{v.focus()}catch{}},30)}}function W(){document.getElementById(m)?w():B()}function I(l){if(!l)return!1;if(l.isContentEditable)return!0;var v=(l.tagName||"").toLowerCase();return v==="input"||v==="textarea"||v==="select"}function p(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(l){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var v=I(document.activeElement),c=0;c<k.length;c++){var n=k[c];if(n.group==="feed"){if(v||!p())continue}else if(v&&!P(l))continue;if(n.match(l)){l.preventDefault(),n.run(l);return}}}),window.AdminShortcuts={open:B,close:w,toggle:W,list:function(){return k.slice()}}})()});var It=be(()=>{(function(){"use strict";let m="theme-mode",y="admin-theme-mode",f="admin-theme-toggle";(function(){try{if(localStorage.getItem(m)!=null)return;let h=localStorage.getItem(y);(h==="light"||h==="dark"||h==="auto")&&(localStorage.setItem(m,h),localStorage.removeItem(y))}catch{}})();function F(){try{let k=localStorage.getItem(m);if(k==="light"||k==="dark"||k==="auto")return k}catch{}return"auto"}function D(k){try{localStorage.setItem(m,k)}catch{}}function N(k){let h=document.documentElement;k==="auto"?h.removeAttribute("data-theme"):h.setAttribute("data-theme",k),R(k)}function L(k){return k==="light"||k==="dark"?k:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function R(k){let h=document.getElementById(f);if(!h)return;let C=L(k);h.dataset.mode=k,h.dataset.effective=C,h.textContent=k==="auto"?"\u25D0":C==="light"?"\u2600":"\u263E",h.title=k==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:C==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):k==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function P(){let k=F(),h=k==="auto"?"light":k==="light"?"dark":"auto";D(h),N(h)}function A(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let k=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,h=document.getElementById(f);if(h){k&&h.classList.contains("admin-theme-toggle--floating")&&k.parentNode&&!k.parentNode.contains(h)&&(h.classList.remove("admin-theme-toggle--floating"),k.parentNode.insertBefore(h,k));return}let C=document.createElement("button");C.id=f,C.type="button",C.className="admin-theme-toggle",C.addEventListener("click",P),k&&k.parentNode?k.parentNode.insertBefore(C,k):(C.classList.add("admin-theme-toggle--floating"),document.body.appendChild(C)),R(F())}if(N(F()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{F()==="auto"&&R("auto")})}catch{}window.addEventListener("storage",k=>{k.key===m&&N(F())}),window.AdminThemeSwitcher={getMode:F,setMode:function(k){k!=="auto"&&k!=="light"&&k!=="dark"||(D(k),N(k),R(k),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:k}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{A(),new MutationObserver(A).observe(document.body,{childList:!0,subtree:!0})}):(A(),new MutationObserver(A).observe(document.body,{childList:!0,subtree:!0}))})()});var Tt=be(()=>{(function(){"use strict";var m={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},y=[];window.DanmuStore={get:function(f){return m[f]},set:function(f,T){m[f]=T,y.forEach(function(F){F(f,T)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+f,T)},subscribe:function(f){y.push(f)},getAll:function(){return Object.assign({},m)}}})()});var _t=be(()=>{(function(){"use strict";let m=window.DANMU_CONFIG||{},y=Number(m.loginLimit)>0?Number(m.loginLimit):5,f=Number(m.loginWindow)>0?Number(m.loginWindow):300,T=0;function F(){return window.__adminCtx||{}}function D(){let P=F();return typeof P.getSettings=="function"?P.getSettings()||{}:{}}function N(){let P=D();if(P&&typeof P.OpsContact<"u"){let A=P.OpsContact;if(Array.isArray(A))return A[3]||A[0]||null;if(typeof A=="string")return A}return null}function L(){let P=F().appContainer||document.getElementById("app-container");if(!P)return;let A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";P.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${A?` \xB7 v${A}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let k=P.querySelector("[data-login-reveal]");k&&k.addEventListener("click",()=>{let x=document.getElementById("password");if(!x)return;let B=x.type==="text";x.type=B?"password":"text",k.textContent=ServerI18n.t(B?"adminLoginReveal":"adminLoginHide");try{x.focus()}catch{}});let h=document.getElementById("loginForm"),C=document.getElementById("password"),w=document.getElementById("loginAttemptsHint");if(h){try{let x=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(x)&&x>0){T=x;let B=Math.max(0,y-T);if(w&&T>0&&B>0){w.hidden=!1;let W=document.getElementById("password");W&&W.classList.add("is-error"),w.textContent=ServerI18n.t("loginAttemptsRemaining",{n:B,min:Math.max(1,Math.ceil(f/60))})}}}catch{}h.addEventListener("submit",async x=>{if(x.preventDefault(),!C)return;let B=new URLSearchParams;B.set("password",C.value),document.getElementById("admin-login-remember")?.checked&&B.set("remember","1");try{let W=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:B.toString(),redirect:"manual"});if(W.status===429){let I=W.headers.get("Retry-After"),p=parseInt(I,10),l=Number.isFinite(p)&&p>0?p:f;R(l);return}T+=1;try{sessionStorage.setItem("admin_login_attempts",String(T))}catch{}window.location.reload()}catch(W){console.error("Login submit failed:",W),w&&(w.hidden=!1,w.textContent=ServerI18n.t("networkError"))}})}}function R(P){let A=document.getElementById("adminLoginCard");if(!A)return;let k=N(),h=k?`<a class="admin-lockout-contact" href="${k}" target="_blank" rel="noopener noreferrer">${ServerI18n.t("lockoutContactAdmin")}</a>`:"";A.classList.add("admin-lockout-card"),A.innerHTML=`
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
        ${h}
      </div>
    `;let C=document.getElementById("lockoutCountdown"),w=P,x=W=>{let I=Math.floor(W/60),p=W%60;return`${String(I).padStart(2,"0")}:${String(p).padStart(2,"0")}`};C&&(C.textContent=x(w));let B=setInterval(()=>{w-=1,C&&(C.textContent=x(Math.max(0,w))),w<=0&&(clearInterval(B),T=0,L(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:L,renderLockout:R}})()});var Et=be(()=>{(function(){"use strict";function m(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function y(i){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(i):String(i??"").replace(/[&<>"']/g,g=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[g])}async function f(){let i=document.querySelector('[data-kpi="peak"]');if(!(!i||i.dataset.loaded)){i.dataset.loaded="1";try{let g=m();await g.prime();let $=g.get("history_stats"),[E,S]=await Promise.all([$?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!S.ok){delete i.dataset.loaded;return}let _=$||(E&&E.ok?await E.json():null);if(!_){delete i.dataset.loaded;return}let O=((await S.json()).distribution||[]).reduce((K,M)=>M.count>(K?.count||-1)?M:K,null),U=O?O.count:0;i.querySelector("[data-kpi-value]").textContent=U.toLocaleString();let q=document.querySelector('[data-kpi="unique-fp"]');if(q){let K=new Set;(_.records||[]).forEach(M=>{let H=M.fingerprint||M.fp||M.user_fingerprint;H&&K.add(H)}),q.querySelector("[data-kpi-value]").textContent=K.size.toLocaleString()}}catch{delete i.dataset.loaded}}}let T=null,F=null,D=0;function N(){return++D}function L(i){return i===D}function R(){let i=T?w(T):"\u2014";for(let g of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))g.textContent!==i&&(g.textContent=i)}function P(i){let g=!!(i&&i.status==="live"&&i.started_at),$=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if($){let E=g&&typeof i.message_count=="number"?i.message_count.toLocaleString():"\u2014";$.textContent!==E&&($.textContent=E)}T=g?i.started_at:null,R(),g&&!document.hidden&&!F?F=setInterval(R,1e3):!g&&F&&(clearInterval(F),F=null)}function A(i,g){let $=document.querySelector(i);if($){if(typeof g!="number"||g<=0){$.hidden=!0;return}$.hidden=!1,$.textContent=g>999?"999+":String(g)}}async function k(){try{let i=m();await i.prime();let g=i.get("blacklist"),$=i.get("history_stats"),E=i.get("effects");A("[data-count-blacklist]",Array.isArray(g)?g.length:0),A("[data-count-messages]",$?.stats?.last_24h||0),A("[data-count-effects]",Array.isArray(E?.effects)?E.effects.length:0)}catch{}}let h=null,C=null;function w(i){let g=Math.max(0,Math.floor(Date.now()/1e3-i)),$=Math.floor(g/3600),E=Math.floor(g%3600/60),S=g%60;return $>0?`${$}:${String(E).padStart(2,"0")}:${String(S).padStart(2,"0")}`:`${String(E).padStart(2,"0")}:${String(S).padStart(2,"0")}`}function x(i){let g=document.getElementById("admin-session-banner"),$=document.getElementById("sec-live-feed");if($&&$.classList.toggle("is-idle-collapsed",!(i&&i.status==="live")),g&&g.classList.toggle("is-hero",!(i&&i.status==="live")),!g)return;let E=i&&i.status==="live",S=h;h=i,!(!E&&g.querySelector("[data-sess-name]"))&&(E&&S?.status==="live"&&S.id===i.id&&S.started_at===i.started_at&&S.name===i.name&&S.viewer_end_behavior===i.viewer_end_behavior&&g.querySelector("[data-sess-timer]")||(E?(g.hidden=!1,g.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${y(i.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
          <div class="admin-session-live-actions" data-current-behavior="${i.viewer_end_behavior||"continue"}">
            <a class="admin-ui-action admin-session-display-link" href="#/overlay" title="${ServerI18n.t("dashSessDisplayLinkTitle")}">${ServerI18n.t("dashSessDisplayLink")}</a>
            <button type="button" class="admin-ui-action is-danger admin-session-end-btn" data-sess-action="close">${ServerI18n.t("dashSessEndBtn")}</button>
          </div>
        </div>`):(g.hidden=!1,g.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),g.dataset.bound||(g.dataset.bound="1",g.addEventListener("click",B),g.addEventListener("keydown",_=>{_.key!=="Enter"||_.isComposing||_.keyCode===229||!_.target.matches("[data-sess-name]")||(_.preventDefault(),g.querySelector('[data-sess-action="open"]')?.click())}))))}async function B(i){let g=i.target.closest("[data-sess-action]");if(!g)return;let $=g.dataset.sessAction;if($==="open"){let E=document.querySelector("[data-sess-name]"),S=(E?E.value:"").trim();if(!S){E&&E.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}g.disabled=!0;try{let _=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:S})}),V=await _.json();if(!_.ok){window.showToast&&window.showToast(V.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:S}),!0),N(),x(V.session),r(),P(Object.assign({message_count:0},V.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{g.disabled=!1}}else if($==="close"){let E=h?.id,S=g.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",_=(U,q)=>`<option value="${U}"${U===S?" selected":""}>${q}</option>`,V=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${_("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${_("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${_("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),O=document.getElementById("sessCloseBehavior");if(!await V)return;g.disabled=!0;try{let U=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:E,viewer_end_behavior:O?.value})}),q=await U.json();if(!U.ok){window.showToast&&window.showToast(q.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),N(),x({status:"idle",viewer_end_behavior:q.archived&&q.archived.viewer_end_behavior||"continue"}),P(null),r()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{g.disabled=!1}}}async function W(){try{let i=N(),g=await fetch("/admin/session/current",{credentials:"same-origin"});if(!g.ok)return;let $=await g.json();if(!L(i))return;x($),P($)}catch{}}function I(){C||(W(),C=setInterval(W,1e4))}function p(){N(),clearInterval(C),clearInterval(F),C=F=null}let l=null,v=null,c=0;function n(){let i=document.querySelector("[data-overlay-pill]"),g=v;if(!i||!g)return;let $=g.live&&g.count>0;i.classList.toggle("is-on",!!$),i.classList.toggle("is-off",!$);let E=i.querySelector("[data-overlay-pill-state]");if(E){let S=g.live==null?"uiDisplayUnavailable":g.live?g.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",_=ServerI18n.t(S);E.dataset.i18n=S,E.textContent!==_&&(E.textContent=_)}}async function s(){document.querySelector("[data-overlay-pill]")&&await b(!1)}function d(){n();let i=document.querySelector("[data-cockpit-overlay]"),g=window.AdminOverlayControl,$=v;if(!i||!g||!$)return;i.classList.toggle("is-on",$.live&&$.count>0);let E=(V,O)=>{V.textContent!==O&&(V.textContent=O)},S=i.querySelector("[data-cockpit-status]");S&&E(S,g.statusText($.live,$.count));let _=i.querySelector('[data-cockpit-action="toggle"]');_&&(_.disabled=$.live==null,_.dataset.i18n=_.disabled?"uiDisplayRetrying":g.toggleKey($.live),E(_,ServerI18n.t(_.dataset.i18n)),_.dataset.next=_.disabled?"":$.live?"standby":"live")}async function r(){let i=document.querySelector("[data-cockpit-overlay]");!i||i.offsetParent===null||await b()}let u=0;async function b(i=!0){let g=c,$=++u,E=null,S;try{let V=await fetch("/overlay_status",{credentials:"same-origin"});if(V.ok){let O=await V.json();Number.isInteger(O.overlay_count)&&O.overlay_count>=0&&(E=O.overlay_count),S=O.mode}}catch{}if(i&&S!=="live"&&S!=="standby")try{let V=await fetch("/admin/broadcast/status",{credentials:"same-origin"});V.ok&&(S=(await V.json()).mode)}catch{}if(g!==c||$!==u)return;let _=S==="live"||S==="standby";v={live:_?S==="live":v?.live??null,count:_?E:E??v?.count??null},d()}document.addEventListener("admin-overlay-state",i=>{let g=i&&i.detail||{};g.session&&g.session.id!==h?.id&&(N(),x(g.session),W()),c+=1,v={live:g.live??null,count:g.count===void 0?v?.count??null:g.count},d()});let o=null;function t(i){if(i!==o&&(o=i,p(),clearInterval(l),l=null,!!i)){if(i!=="live"&&i!=="dashboard"){i!=="overlay"&&s();return}a(),f(),document.getElementById("admin-session-banner")&&I(),r(),l=setInterval(r,5e3)}}document.addEventListener("admin-panel-rendered",()=>t(null)),document.addEventListener("admin-route-applied",i=>{t(document.hidden?null:i.detail.route),(i.detail.route==="live"||i.detail.route==="dashboard")&&d()}),document.addEventListener("visibilitychange",()=>{let i=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;t(document.hidden?null:i)});function a(){let i=document.querySelector("[data-cockpit-overlay]");if(!i||i.dataset.bound)return;i.dataset.bound="1",i.addEventListener("click",async E=>{let S=E.target.closest("[data-cockpit-action]");if(!S)return;let _=S.dataset.cockpitAction;if(_==="clear"){window.AdminOverlayControl?.clearScreen();return}_==="toggle"&&(await window.AdminOverlayControl?.setDisplay(S.dataset.next==="live"),r())});let g=i.parentElement&&i.parentElement.querySelector('[data-cockpit-action="idle-qr"]');g&&g.addEventListener("click",e);let $=i.parentElement&&i.parentElement.querySelector('[data-cockpit-action="poll"]');$&&$.addEventListener("click",()=>{location.hash="#/polls"})}async function e(){let i;try{let S=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!S.ok)throw new Error("HTTP "+S.status);i=await S.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let g=document.createElement("div"),$=document.createElement("div");if($.className="admin-soh-qr",$.innerHTML=i.svg,g.appendChild($),i.source==="unavailable"){let S=document.createElement("p");S.className="admin-soh-urlwarn",S.textContent=i.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:i.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),g.appendChild(S)}await window.HudConfirm?.open({icon:"\u25A6",titleText:i.url,body:g,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(i.url)}window.AdminDashboard={refreshSidebarBadges:k,refreshSessionBanner:W,startSessionPolling:I,stopSessionPolling:p,refreshCockpitOverlay:r,renderCockpitOverlay:d}})()});var $t=be(()=>{(function(){"use strict";let m="sec-viewer-config-defaults",y="sec-overlay-layout",f="sec-viewer-config-limits",T=["sec-themes",m,"sec-viewer-theme",f],F=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],D=window.AdminUtils&&window.AdminUtils.escapeHtml||function(j){return String(j).replace(/[&<>"']/g,function(Y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Y]})},N=window.DANMU_CONFIG?.settingRanges||{},L=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([j,Y])=>{let Q=N[j]||{};return[j,{...Y,min:Number.isFinite(Number(Q.min))?Number(Q.min):Y.min,max:Number.isFinite(Number(Q.max))?Number(Q.max):Y.max}]})),R=[14,20,32,44,64],P=window.DANMU_CONFIG?.defaultColorPalette||[],A=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],k={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function h(j,Y){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Q=window.ServerI18n.t(j,Y);if(Q&&Q!==j)return Q}return j}let C={};function w(j){if(C[j]!=null)return C[j];let Y=L[j];return Y?Y.step:1}function x(j,Y){C[j]=Number(Y)||w(j)}let B={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},W=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],I=["Color","FontFamily","Layout"];function p(j){return I.indexOf(j)!==-1}function l(j){let Y=B.options&&B.options[j],Q=Y&&Y[1];return Array.isArray(Q)?Q.slice():[]}function v(j){return j==="Color"?P.map(Y=>Y.replace(/^#/,"").toUpperCase()):j==="Layout"?A.map(Y=>Y.value):j==="FontFamily"?(B.fonts&&B.fonts.length?B.fonts:["NotoSansTC","Inter"]).map(Q=>typeof Q=="string"?Q:Q.name||Q.family||"").filter(Boolean):[]}function c(j,Y){return j==="Color"?String(Y||"").replace(/^#/,"").toUpperCase():String(Y||"")}function n(){return`
      <div id="${m}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${D(h("displayColParam"))}</span>
              <span>${D(h("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${D(h("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):D(h("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${D(h("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${D(h("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${D(h("displayPreviewSample2"))}</span>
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
                \u21BA ${D(h("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${D(h("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${D(h("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${D(h("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${D(h("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${D(h("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${D(h("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${W.map(j=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${j.value}" />
                  <span>${j.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function s(){return`
      <details id="${y}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${D(h("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${D(h("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${D(h("dlMaxTracks"))}
                <span class="sub">${D(h("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${D(h("dlAvoidOverlap"))}
                <span class="sub">${D(h("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${D(h("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${D(h("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${D(h("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${D(h("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${D(h("dlSafeArea"))}
                <span class="sub">${D(h("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${D(h("dlStrokeMode"))}
                <span class="sub">${D(h("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${D(h("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${D(h("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${D(h("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${D(h("dlDimPollVotes"))}
                <span class="sub">${D(h("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${D(h("dlPollVoteOpacity"))}
                <span class="sub">${D(h("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let d=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:j=>`${Math.round(j)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:j=>`${j}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:j=>`${(+j).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:j=>`#${String(j||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:j=>j||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:j=>r(j)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function r(j){let Y=A.find(Q=>Q.value===j);return Y?h(Y.labelKey):j||"\u2014"}function u(j){let Y=window.AdminThemes;return Y&&typeof Y.segOf=="function"?Y.segOf(j):null}function b(j){let Y=B.options||{};if(j.kind==="theme")return!1;if(j.kind==="effects")return!Y.Effects||Y.Effects[0]!==!1;let Q=Y[j.key];return!!(Q&&Q[0]!==!1)}function o(j){let Y=window.AdminThemes,Q=Y&&typeof Y.styleDefaults=="function"?Y.styleDefaults():null;return Q&&Q[j]||null}function t(j){let Y=o(j);return Y&&Y.source==="theme"?Y.value:(B.options&&B.options[j]||[])[3]}function a(j){if(j.key!=="Color"&&j.key!=="FontFamily")return"";let Y=o(j.key);return Y?Y.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${D(h("styleFromTheme"))}</span>`:Y.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${D(String(Y.theme_value||""))}">${D(h("styleThemeValueUnused"))}</span>`:"":""}function e(j){let Y=b(j),Q=i(j);return(Q?`<div class="admin-dsp2-value-badge ${Y?"is-on":""}" data-value-badge>${D(Q)}</div>`:"")+a(j)}function i(j){if(j.key==="Color"||j.key==="FontFamily")return j.fmt(t(j.key));if(j.kind==="theme"){let ie=u(j.key),ce=k[j.key].find(ue=>ue.value===ie);return ce?h(ce.labelKey):"\u2014"}if(j.kind==="effects")return"";let Q=(B.options&&B.options[j.key]||[])[3];return j.fmt?j.fmt(Q):Q!=null?String(Q):"\u2014"}function g(j,Y){let Q=Y[3],ie=L[j.key],ce=b(j);if(j.kind==="slider"){let ue=ie,fe=Q!=null?Number(Q):ue.min,ge=isFinite(fe)?fe:ue.min,Ce=(ge-ue.min)/Math.max(1e-6,ue.max-ue.min)*100,$e=D(h(j.labelKey));return`
        <div class="admin-dsp2-track" data-track="${j.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${j.key}" data-num-index="3"
            aria-label="${$e}"
            min="${ue.min}" max="${ue.max}" step="${w(j.key)}" value="${D(String(ge))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ce.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ce.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${j.key}" aria-label="${$e}"
              min="${ue.min}" max="${ue.max}" step="${w(j.key)}" value="${D(String(ge))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${ue.min}${ue.unit}</span><span>${ue.max}${ue.unit}</span>
            </div>
          </div>
        </div>`}if(j.kind==="size"){let ue=Number(Q);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${R.map(fe=>{let ge=ue===fe;return`<button type="button" class="admin-dsp2-fchip ${ge?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${fe}" aria-pressed="${ge}">${fe}</button>`}).join("")}
        </div>`}if(j.kind==="color"){let ue="#"+String(Q||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${U().map(fe=>{let ge=fe.slice(1),Ce=fe.toUpperCase()===ue;return`<button type="button" class="admin-dsp2-swatch ${Ce?"is-active":""}"
              data-chip-key="Color" data-chip-value="${ge}"
              style="background:${fe}" aria-label="${fe}" aria-pressed="${Ce}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${D(h("specificColor"))}">
            <span class="sr-only">${D(h("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${D(ue)}" />
          </label>
        </div>
      `}if(j.key==="FontFamily"){let ue=(B.fonts&&B.fonts.length?B.fonts:["NotoSansTC","Inter"]).map(we=>{let Fe=typeof we=="string"?we:we.name||we.family||"",Ne=typeof we=="string"?we:we.label||we.name||we.family||"";return{value:Fe,label:Ne}}).filter(we=>we.value),fe=String(Q||""),ge=ce&&!!B.allowlistEdit.FontFamily,Ce=ge?B.allowlistEdit.FontFamily:new Set(l("FontFamily").map(we=>c("FontFamily",we))),$e=!ge&&Ce.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${ue.map(we=>{let Fe=we.value===fe,Ne=ge?Ce.has(we.value):$e||Ce.has(we.value),Re=["admin-dsp2-tchip",Fe?"is-active":"",ge?"is-editing":"",ce&&!Ne?"is-blocked":""].filter(Boolean).join(" "),Ge=ge?`data-allow-key="FontFamily" data-allow-value="${D(we.value)}"`:`data-chip-key="FontFamily" data-chip-value="${D(we.value)}"`;return`<button type="button" class="${Re}" ${Ge}
              aria-pressed="${ge?Ne?"true":"false":Fe?"true":"false"}">
              ${ge?`<span class="admin-dsp2-allow-mark">${Ne?"\u2713 ":""}</span>`:""}${D(we.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${D(h("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${$(j)}
      `}if(j.key==="Layout"){let ue=String(Q||"scroll"),fe=ce&&!!B.allowlistEdit.Layout,ge=fe?B.allowlistEdit.Layout:new Set(l("Layout").map($e=>c("Layout",$e))),Ce=!fe&&ge.size===0;return`
        <div class="admin-dsp2-tiles">
          ${A.map($e=>{let we=$e.value===ue,Fe=fe?ge.has($e.value):Ce||ge.has($e.value),Ne=["admin-dsp2-tile",we?"is-active":"",fe?"is-editing":"",ce&&!Fe?"is-blocked":""].filter(Boolean).join(" "),Re=fe?`data-allow-key="Layout" data-allow-value="${$e.value}"`:`data-chip-key="Layout" data-chip-value="${$e.value}"`;return`<button type="button" class="${Ne}" ${Re}
              aria-pressed="${fe?Fe?"true":"false":we?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${$e.icon}</span>
              <span class="admin-dsp2-tile-label">${h($e.labelKey)}</span>
              ${fe?`<span class="admin-dsp2-allow-mark">${Fe?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${$(j)}
      `}if(j.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${D(h("adminNavEffects"))} \u203A</a>`;if(j.kind==="theme"){let ue=u(j.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${j.key}" role="group"
              aria-label="${D(h(j.labelKey))}">
          ${k[j.key].map(fe=>{let ge=fe.value===ue;return`<button type="button" data-theme-opt="${fe.value}" class="${ge?"is-active":""}"
              aria-pressed="${ge?"true":"false"}">${D(h(fe.labelKey))}</button>`}).join("")}
        </span>`}return""}function $(j){if(!p(j.key)||!b(j))return"";let Y=!!B.allowlistEdit[j.key],Q=l(j.key),ie=v(j.key).length||0,ce=Q.length>0?h("displayAllowSummaryPartial",{n:Q.length,total:ie,label:E(j.key)}):h("displayAllowSummaryAll",{total:ie});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${j.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${j.key}">${D(ce)}</span>
        ${Y?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${j.key}">${D(h("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${j.key}">${D(h("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${j.key}">${D(h("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${j.key}">${D(h("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function E(j){return h(j==="Color"?"displayLabelColor":j==="FontFamily"?"displayLabelFontFamily":j==="Layout"?"displayLabelLayout":"displayLabelOption")}function S(j,Y){if(j.kind!=="slider"&&j.kind!=="size"||!b(j))return"";let Q=L[j.key],ie=Y[1]!=null?Y[1]:Q.min,ce=Y[2]!=null?Y[2]:Q.max,ue=w(j.key),fe=(ge,Ce,$e,we)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${D(h(ge))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${j.key}" data-num-index="${Ce}" ${we}
              value="${D(String($e))}" />
            ${Q.unit?`<span>${Q.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${fe("displayMinAudience",1,ie,`min="${Q.min}" max="${Q.max}" step="${ue}"`)}
        ${fe("displayMaxAudience",2,ce,`min="${Q.min}" max="${Q.max}" step="${ue}"`)}
        ${fe("mlStep","step",ue,'min="0.1" step="0.1"')}
      </div>`}function _(j){let Y=b(j),Q=D(h(j.labelKey)+" \xB7 "+h("displayColAudience")),ie=D(h(Y?"displayCustomizable":"displayLocked")),ce=j.fixed?`disabled aria-disabled="true" data-fixed-toggle="${j.key}"`:`data-toggle-key="${j.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${Y?"is-on":""}" ${ce}
        aria-pressed="${Y?"true":"false"}" aria-label="${Q}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ie}</span>
      </button>`}function V(j){let Y=B.options&&B.options[j.key]||[!1,"","",""],Q=b(j),ie=j.kind==="color"&&Q?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Q?"is-on":"is-off"} ${j.fixed?"is-fixed":""}" data-row-key="${j.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${D(h(j.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${e(j)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${g(j,Y)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${S(j,Y)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${_(j)}</div>
      </div>${ie}`}function O(){let j=document.getElementById("dsp2-rows");if(j){if(!B.options){j.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):D(h("loading"))}`;return}j.innerHTML=d.map(V).join(""),H(),se()}}function U(){let j=l("Color");return[...new Set((j.length?j:P).map(Y=>"#"+String(Y).replace(/^#/,"").toUpperCase()).filter(Y=>/^#[0-9A-F]{6}$/.test(Y)))]}function q(j){let Y=j.slice(1).match(/.{2}/g).map(Q=>{let ie=parseInt(Q,16)/255;return ie<=.04045?ie/12.92:((ie+.055)/1.055)**2.4});return Y[0]*.2126+Y[1]*.7152+Y[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function K(j,Y="error"){B.paletteNotice={message:j,type:Y};let Q=document.querySelector("[data-palette-feedback]");Q&&(Q.textContent=j,Q.classList.toggle("is-error",Y==="error"))}function M(j,Y=!0){let Q=document.querySelector("[data-admin-color-palette]"),ie=Q?.querySelector("[data-palette-preview-text]");!ie||!/^#[0-9A-F]{6}$/i.test(j)||(B.palettePreview=j.toUpperCase(),ie.style.color=j,Q.querySelector("[data-palette-preview-code]").textContent=j.toUpperCase(),Q.querySelectorAll("[data-palette-preview]").forEach(ce=>{let ue=ce.dataset.palettePreview===j.toUpperCase();ce.setAttribute("aria-pressed",String(ue)),ce.closest(".admin-color-palette-chip").classList.toggle("is-previewing",ue)}),Y&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ie.getAnimations().forEach(ce=>ce.cancel()),ie.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function H(){let j=document.querySelector("[data-admin-color-palette]");if(!j||!B.options)return;let Y=U(),Q=(B.options.ViewerColorPicker||[!0])[0]!==!1,ie=B.paletteBusy?"disabled":"",ce=B.palettePreview||Y[0],ue=D(B.paletteDraft),fe=B.paletteNotice;j.setAttribute("aria-busy",String(B.paletteBusy)),j.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${D(h("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${D(h("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${Y.length}</strong><span>${D(h("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${Y.map((ge,Ce)=>`<div class="admin-color-palette-chip" style="--palette-color:${ge};--palette-ink:${q(ge)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${ge}"
                aria-label="${D(h("viewerPalettePreviewColor",{color:ge}))}" aria-pressed="${ge===ce}" ${ie}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ce+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${ge}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${ge}" ${Y.length<=1?"disabled":ie}
                aria-label="${D(h("viewerPaletteRemove",{color:ge}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${D(h("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${D(h("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(B.paletteDraft)?ue:"#38bdf8"}" data-palette-picker ${ie} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${ue}"
                ${B.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ie} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${Y.length>=64?"disabled":ie}>
                <span aria-hidden="true">\uFF0B</span> ${D(h("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${D(h(Y.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${fe?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${fe?D(fe.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${D(h("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${D(h("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${ce}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${D(h("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${D(h("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${D(h("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Q?"checked":""} ${ie} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${D(h("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,M(ce,!1)}async function z(j,Y){if(B.paletteBusy)return;let Q=document.querySelector("[data-admin-color-palette]");B.paletteBusy=!0,Q.setAttribute("aria-busy","true"),Q.querySelector("[data-palette-sync-status]").textContent=h("viewerPaletteSaving"),Q.querySelectorAll("input, button").forEach(ue=>{ue.disabled=!0});let ie=await he("Color",j);B.paletteBusy=!1,B.paletteNotice={type:ie?"success":"error",message:h(ie?"viewerPaletteSaved":"updateFailed")},ie&&Y&&(B.palettePreview=Y),H(),(Y&&ie?Q.querySelector(`[data-palette-preview="${Y}"]`):Q.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function ae(j,Y){let Q=B.options&&B.options[j];return Q&&Q[3]!=null?Q[3]:Y}function se(){let j=document.querySelector("[data-preview-stage]"),Y=document.querySelector("[data-preview-pill='1']"),Q=document.querySelector("[data-preview-pill='2']"),ie=document.querySelector("[data-preview-foot-l]"),ce=document.querySelector("[data-preview-foot-r]");if(!j||!Y||!Q||!B.options)return;let ue=Number(ae("FontSize",32)),fe=Number(ae("Opacity",92)),ge=Number(ae("Speed",1)),Ce="#"+String(t("Color")||ae("Color","7DD3FC")).replace(/^#/,""),$e=String(t("FontFamily")||ae("FontFamily","NotoSansTC")),we=String(ae("Layout","scroll")),Fe=Math.min(ue,36),Ne=Math.max(0,Math.min(100,fe))/100,Re=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=Re.textStroke?Math.max(0,Math.min(6,Number(Re.strokeWidth)||0)):0,Ye=/^#[0-9a-fA-F]{3,8}$/.test(String(Re.strokeColor||""))?Re.strokeColor:"#000000",et=Re.textShadow?Math.max(0,Math.min(40,Number(Re.shadowBlur)||0)):0;Y.style.fontSize=Fe+"px",Y.style.color=Ce,Y.style.opacity=Ne.toFixed(2),Y.style.fontFamily=$e+", system-ui, sans-serif",Y.style.webkitTextStroke=Ge?`${Ge}px ${Ye}`:"",Y.style.paintOrder=Ge?"stroke fill":"",Y.style.textShadow=et?`0 0 ${et}px ${Ce}`:"none",Q.style.fontSize=(Fe*.78).toFixed(0)+"px",Q.style.opacity=(Ne*.9).toFixed(2),Q.style.fontFamily=$e+", system-ui, sans-serif",j.dataset.layout=we,ie&&(ie.textContent=`${r(we)} \xB7 ${ue}px \xB7 ${(+ge).toFixed(1)}\xD7`),ce&&(ce.textContent=h("displayOpacitySuffix",{n:Math.round(fe)}))}let ve=["Color","ViewerColorPicker","FontFamily"];function ke(j){ve.includes(j)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function Ie(j,Y){try{let Q=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:j,enabled:!!Y})});if(!Q.ok)throw new Error("toggle "+Q.status);Array.isArray(B.options[j])||(B.options[j]=[!1,"","",""]),B.options[j][0]=!!Y,Y||delete B.allowlistEdit[j],O(),ke(j),j==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${j}"]`)?.focus({preventScroll:!0});let ie=d.find(ue=>ue.key===j),ce=j==="ViewerColorPicker"?h("viewerPaletteAllowPicker"):ie?h(ie.labelKey):j;window.showToast&&window.showToast(`${ce} ${h("settingsUpdated")}`,!0)}catch(Q){console.warn("[admin-display] toggle failed:",Q),window.showToast&&window.showToast(h("updateFailed"),!1),await ne(),O()}}async function Te(j,Y,Q){try{let ie=Q;if(j==="Color"){let ue=String(ie).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(ue)){window.showToast&&window.showToast(h("colorFormatError"),!1);return}ie=ue.toUpperCase()}else if(j==="Opacity"||j==="FontSize"||j==="Speed"){ie=j==="Speed"?parseFloat(ie):parseInt(ie,10);let ue=L[j];if(Number.isNaN(ie)||ue&&(ie<ue.min||ie>ue.max)){window.showToast&&window.showToast(`${j} ${ue.min}\u2013${ue.max}`,!1);return}}let ce=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:j,value:ie,index:Y})});if(!ce.ok)throw new Error("update "+ce.status);Array.isArray(B.options[j])||(B.options[j]=[!1,"","",""]),B.options[j][Y]=ie,X(j),se(),ke(j)}catch(ie){console.warn("[admin-display] update failed:",ie),window.showToast&&window.showToast(h("updateFailed"),!1)}}async function he(j,Y){try{let Q=await window.csrfFetch(`/admin/options/${encodeURIComponent(j)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:Y})});if(!Q.ok)throw new Error("allowlist "+Q.status);let ie=await Q.json().catch(()=>({}));ie&&Array.isArray(ie.option)?B.options[j]=ie.option:Array.isArray(B.options[j])&&(B.options[j][1]=Y.slice()),X(j),se(),ke(j);let ce=v(j).length||0,ue=j==="Color"?h("settingsUpdated"):Y.length>0?h("displayAllowlistToastPartial",{key:j,n:Y.length,total:ce}):h("displayAllowlistToastAll",{key:j});return j!=="Color"&&window.showToast&&window.showToast(ue,!0),!0}catch(Q){return console.warn("[admin-display] allowlist failed:",Q),j!=="Color"&&window.showToast&&window.showToast(h("updateFailed"),!1),!1}}function X(j){let Y=document.querySelector(`#${m} [data-row-key="${j}"]`);if(!Y||!B.options)return;let Q=d.find(fe=>fe.key===j);if(!Q)return;let ie=B.options[j]||[!1,"","",""],ce=ie[3],ue=Y.querySelector("[data-row-badges]");if(ue&&(ue.innerHTML=e(Q)),p(j)||Q.kind==="theme"){let fe=Y.querySelector("[data-picker-host]");fe&&(fe.innerHTML=g(Q,ie));return}if(j==="FontSize"){Y.querySelectorAll(`[data-chip-key="${j}"]`).forEach(ge=>{let Ce=String(ge.getAttribute("data-chip-value"))===String(ce??"");ge.classList.toggle("is-active",Ce),ge.setAttribute("aria-pressed",Ce?"true":"false")});let fe=Y.querySelector("[data-band-host]");fe&&!fe.contains(document.activeElement)&&(fe.innerHTML=S(Q,ie))}if(Q.kind==="slider"){let fe=L[j],ge=Number(ce??fe.min),Ce=(ge-fe.min)/Math.max(1e-6,fe.max-fe.min)*100,$e=Y.querySelector(".admin-dsp2-slider-fill"),we=Y.querySelector(".admin-dsp2-slider-thumb");$e&&($e.style.width=Ce.toFixed(2)+"%"),we&&(we.style.left=`calc(${Ce.toFixed(2)}% - 8px)`);let Fe=Y.querySelector(".admin-dsp2-range");Fe&&document.activeElement!==Fe&&(Fe.value=String(ge));let Ne=Y.querySelector(".admin-dsp2-num");Ne&&document.activeElement!==Ne&&(Ne.value=String(ge));let Re=Y.querySelector("[data-band-host]");Re&&!Re.contains(document.activeElement)&&(Re.innerHTML=S(Q,ie))}}async function ne(){try{let j=await fetch("/get_settings",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);B.options=await j.json()}catch(j){console.warn("[admin-display] /get_settings failed:",j),B.options=B.options||{}}}async function oe(){try{let j=await fetch("/fonts",{credentials:"same-origin"});if(!j.ok)throw new Error(j.status);let Y=await j.json();B.fonts=Array.isArray(Y)?Y:Y.fonts||[],window.AdminThemes?.setFontOptions?.(B.fonts)}catch{B.fonts=["NotoSansTC","Inter"]}}function de(){if(!B.options){window.showToast&&window.showToast(h("loading"),!1);return}let j={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:B.options},Y=new Blob([JSON.stringify(j,null,2)],{type:"application/json"}),Q=URL.createObjectURL(Y),ie=document.createElement("a");ie.href=Q,ie.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ie),ie.click(),document.body.removeChild(ie),URL.revokeObjectURL(Q),window.showToast&&window.showToast(h("displayExportDone"),!0)}let me=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function _e(){let j=window.DANMU_CONFIG?.settingDefaults||{},Y=window.DANMU_CONFIG?.settingRanges||{},Q=[];for(let ie of me){let ce=j[ie];if(!Array.isArray(ce)||ce.length<4)return null;if(Q.push({url:"/admin/Set",body:{key:ie,enabled:!!ce[0]}}),pe.includes(ie)){if(ce[3]!==""&&ce[3]!=null){let ue=ie==="Color"?String(ce[3]).replace(/^#/,"").toUpperCase():ce[3];Q.push({url:"/admin/update",body:{type:ie,value:ue,index:3}})}}else{let ue=Y[ie];if(!ue)return null;let fe=ge=>Math.min(ue.max,Math.max(ue.min,Number(ge)));Q.push({url:"/admin/update",body:{type:ie,value:ue.min,index:1}}),Q.push({url:"/admin/update",body:{type:ie,value:ue.max,index:2}}),Q.push({url:"/admin/update",body:{type:ie,value:fe(ce[3]),index:3}})}}return Q}async function Ae(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:h("displayRevertConfirmTitle"),subtitle:h("cfmSubRevertDefaults"),severity:"danger",body:h("displayRevertConfirm"),confirmLabel:h("displayDeployRevert")}))return;let Y=!1;try{let Q=_e();if(!Q)throw new Error("server defaults unavailable");for(let ie of Q){let ce=await window.csrfFetch(ie.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ie.body)});if(!ce||!ce.ok)throw new Error(`${ie.url} ${ce?ce.status:"?"}`)}}catch(Q){Y=!0,console.warn("[admin-display] revert failed:",Q)}await ne(),O(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(h(Y?"updateFailed":"displayRevertDone"),!Y)}function ee(j){j.addEventListener("click",Y=>{let Q=Y.target.closest("[data-palette-preview]");if(Q){M(Q.dataset.palettePreview);return}let ie=Y.target.closest("[data-palette-remove]");if(ie){let $e=U();if($e.length>1){let we=$e.filter(Fe=>Fe!==ie.dataset.paletteRemove);z(we,we.includes(B.palettePreview)?B.palettePreview:we[0])}return}if(Y.target.closest("[data-palette-add]")){let $e=j.querySelector("[data-palette-hex]"),we=String($e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(we)){B.paletteInvalid=!0,$e.setAttribute("aria-invalid","true"),K(h("colorFormatError"));return}let Fe=U();if(Fe.includes("#"+we)){K(h("viewerPaletteDuplicate"));return}Fe.length<64&&z([...Fe,"#"+we],"#"+we);return}let ce=Y.target.closest("[data-toggle-key]");if(ce){let $e=ce.getAttribute("data-toggle-key"),we=!!(B.options[$e]||[])[0];Ie($e,!we);return}let ue=Y.target.closest("[data-theme-opt]");if(ue){let $e=ue.closest("[data-theme-seg]");$e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg($e.getAttribute("data-theme-seg"),ue.getAttribute("data-theme-opt"));return}let fe=Y.target.closest("[data-allow-action]");if(fe){let $e=fe.getAttribute("data-allow-action"),we=fe.getAttribute("data-allow-key");if(!we)return;if($e==="edit"){let Fe=l(we).map(Ne=>c(we,Ne));B.allowlistEdit[we]=new Set(Fe.length?Fe:v(we)),X(we);return}if($e==="cancel"){delete B.allowlistEdit[we],X(we);return}if($e==="clear"){delete B.allowlistEdit[we],he(we,[]);return}if($e==="apply"){let Fe=B.allowlistEdit[we]||new Set,Ne=v(we),Re=Array.from(Fe),Ge=Ne.length>0&&Re.length===Ne.length&&Ne.every(Ye=>Fe.has(Ye));delete B.allowlistEdit[we],he(we,Ge?[]:Re);return}}let ge=Y.target.closest("[data-allow-key][data-allow-value]");if(ge){let $e=ge.getAttribute("data-allow-key"),we=B.allowlistEdit[$e];if(we){let Fe=c($e,ge.getAttribute("data-allow-value"));we.has(Fe)?we.delete(Fe):we.add(Fe),X($e)}return}let Ce=Y.target.closest("[data-chip-key]");if(Ce){let $e=Ce.getAttribute("data-chip-key"),we=Ce.getAttribute("data-chip-value");j.querySelectorAll(`[data-chip-key="${$e}"]`).forEach(Fe=>Fe.classList.remove("is-active")),Ce.classList.add("is-active"),Te($e,3,we);return}if(Y.target.closest("#dsp2-revert")){Ae();return}if(Y.target.closest("#dsp2-export")){de();return}}),j.addEventListener("keydown",Y=>{Y.key==="Enter"&&Y.target.matches("[data-palette-hex]")&&!Y.isComposing&&(Y.preventDefault(),j.querySelector("[data-palette-add]")?.click())}),j.addEventListener("change",Y=>{let Q=Y.target;if(!Q)return;if(Q.matches("[data-viewer-color-picker]")){Q.disabled=!0,Ie("ViewerColorPicker",Q.checked);return}if(Q.closest("[data-vi-toggle]")){He({enabled:Q.checked});return}if(Q.closest("[data-vi-ext]")){let ge=Array.from(j.querySelectorAll("[data-vi-ext]")).filter(Ce=>Ce.checked).map(Ce=>Ce.getAttribute("data-vi-ext"));He({extensions:ge});return}if(Q.id==="viewer-images-hosts"){He({hosts:Q.value.split(/[\s,]+/).filter(Boolean)});return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){Te(Q.getAttribute("data-range-key"),3,Q.value);return}let ie=Q.getAttribute("data-num-key");if(!ie)return;let ce=Q.getAttribute("data-num-index");if(ce==="step"){x(ie,Q.value);let ge=Q.closest("[data-row-key]"),Ce=d.find(we=>we.key===ie),$e=ge&&ge.querySelector("[data-band-host]");$e&&Ce&&($e.innerHTML=S(Ce,B.options[ie]||[])),X(ie);return}let ue=parseInt(ce,10);if(Number.isNaN(ue))return;let fe=Q.value;ie==="Color"&&(fe=String(fe).replace(/^#/,"").toUpperCase()),Te(ie,ue,fe)}),j.addEventListener("input",Y=>{let Q=Y.target;if(Q){if(Q.matches("[data-palette-picker]")){B.paletteDraft=Q.value.toUpperCase(),B.paletteInvalid=!1;let ie=j.querySelector("[data-palette-hex]");ie.value=B.paletteDraft,ie.removeAttribute("aria-invalid"),K("","success"),M(B.paletteDraft);return}if(Q.matches("[data-palette-hex]")){B.paletteDraft=Q.value,B.paletteInvalid=!1;let ie=Q.value.replace(/^#/,"");Q.removeAttribute("aria-invalid"),K("","success"),/^[0-9a-fA-F]{6}$/.test(ie)&&(j.querySelector("[data-palette-picker]").value="#"+ie,M("#"+ie));return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){let ie=Q.getAttribute("data-range-key"),ce=L[ie],ue=Number(Q.value),fe=(ue-ce.min)/Math.max(1e-6,ce.max-ce.min)*100,ge=Q.closest("[data-row-key]");if(ge){let Ce=ge.querySelector(".admin-dsp2-slider-fill"),$e=ge.querySelector(".admin-dsp2-slider-thumb");Ce&&(Ce.style.width=fe.toFixed(2)+"%"),$e&&($e.style.left=`calc(${fe.toFixed(2)}% - 8px)`);let we=ge.querySelector(".admin-dsp2-num");we&&(we.value=String(ue))}Array.isArray(B.options[ie])&&(B.options[ie][3]=ue),se();return}if(Q.classList&&Q.classList.contains("admin-dsp2-num")){let ie=Q.getAttribute("data-num-key"),ce=parseInt(Q.getAttribute("data-num-index"),10);if(Number.isNaN(ce)||!Array.isArray(B.options[ie]))return;B.options[ie][ce]=Q.type==="number"?Number(Q.value):Q.value,se()}}})}function G(j){j.addEventListener("click",Y=>{let Q=Y.target.closest("[data-dl-step]");if(Q){let ce=Q.closest("[data-dl-stepper]");if(!ce)return;let ue=ce.getAttribute("data-dl-stepper"),fe=Number(Be[ue]??0);Ke(ue,fe+Number(Q.getAttribute("data-dl-step")));return}let ie=Y.target.closest("[data-dl-opt]");if(ie){let ce=ie.closest("[data-dl-seg]");if(!ce)return;let ue=ce.getAttribute("data-dl-seg"),fe=ie.getAttribute("data-dl-opt");Ke(ue,["safe_area","poll_vote_opacity"].indexOf(ue)!==-1?Number(fe):fe)}}),j.addEventListener("change",Y=>{let Q=Y.target.closest("[data-dl-toggle]");if(Q){Ke(Q.getAttribute("data-dl-toggle"),Q.checked);return}let ie=Y.target.closest("[data-dl-range]");ie&&Ke(ie.getAttribute("data-dl-range"),Number(ie.value))}),j.addEventListener("input",Y=>{let Q=Y.target.closest("[data-dl-range]");if(!Q)return;let ie=Q.getAttribute("data-dl-range"),ce=j.querySelector(`[data-dl-value="${ie}"]`);ce&&(ce.textContent=Q.value+"%")})}let J=null,Z=null,te={},re=0,le="",ye=j=>(j&&j.hosts||[]).join(`
`);function Le(){return Object.assign({},J||{},Z||{},te)}function xe(){let j=document.getElementById(m);if(!j||!J)return;let Y=Le(),Q=j.querySelector("[data-vi-toggle]");Q&&(Q.checked=!!Y.enabled),De(j,!!Y.enabled);let ie=j.querySelector("#viewer-images-hosts"),ce=Z&&"hosts"in Z||"hosts"in te;ie&&!ce&&document.activeElement!==ie&&ie.value===le&&(ie.value=ye(J),le=ie.value);let ue=Y.extensions||[];j.querySelectorAll("[data-vi-ext]").forEach(fe=>{fe.checked=ue.indexOf(fe.getAttribute("data-vi-ext"))!==-1})}function De(j,Y){j.querySelectorAll("[data-vi-row]").forEach(Q=>{Q.style.display=Y?"":"none"})}async function Ee(j){try{let Y=await j(),Q=null;try{Q=await Y.json()}catch{Q=null}return{ok:!!(Y.ok&&Q),body:Q}}catch(Y){return console.warn("[admin-display] viewer-images request failed:",Y),{ok:!1,body:null}}}async function Oe(){let j=re,Y=await Ee(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Q=!Z&&!Object.keys(te).length;Y.ok&&Q&&j===re&&(J=Y.body,xe())}function qe(j){let Y=j&&j.code;return Y==="invalid_host"?h("viErrInvalidHost",{host:String(j.detail||"")}):Y==="too_many_hosts"?h("viErrTooManyHosts",{max:j.max}):h("updateFailed")}function He(j){re+=1;let Y=document.getElementById("viewer-images-hosts");if("hosts"in j&&Y&&(le=Y.value),"enabled"in j){let Q=document.getElementById(m);Q&&De(Q,!!j.enabled)}Object.assign(te,j),Z||Ue()}async function Ue(){if(Z||!Object.keys(te).length)return;let j=te;te={},Z=j;let Y=await Ee(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(j)}));if(Z=null,Y.ok){J=Y.body,xe(),Ue();return}let Q=te;te={},window.showToast&&window.showToast(qe(Y.body),!1),("hosts"in j||"hosts"in Q)&&(le=null),xe(),Oe()}let Be={};function Me(){let j=document.getElementById(y);j&&Object.entries(Be).forEach(([Y,Q])=>{let ie=j.querySelector(`[data-dl-value="${Y}"]`);ie&&(ie.textContent=Y==="max_tracks"?Number(Q)===0?h("dlMaxTracksAuto"):String(Q):String(Q)+"%");let ce=j.querySelector(`[data-dl-range="${Y}"]`);ce&&document.activeElement!==ce&&(ce.value=String(Q));let ue=j.querySelector(`[data-dl-toggle="${Y}"]`);ue&&(ue.checked=!!Q);let fe=j.querySelector(`[data-dl-seg="${Y}"]`);fe&&fe.querySelectorAll("[data-dl-opt]").forEach(ge=>{let Ce=ge.getAttribute("data-dl-opt")===String(Q);ge.classList.toggle("is-active",Ce),ge.setAttribute("aria-pressed",Ce?"true":"false")})})}async function Pe(){try{let j=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!j.ok)throw new Error("HTTP "+j.status);Be=await j.json(),Me()}catch(j){let Y=document.getElementById(y);Y&&delete Y.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",j)}}async function Ke(j,Y){let Q=Be[j];Be[j]=Y,Me();try{let ie=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[j]:Y})});if(!ie.ok)throw new Error("display-layer "+ie.status);Be=await ie.json(),Me()}catch(ie){Be[j]=Q,Me(),console.warn("[admin-display] display-layer update failed:",ie),window.showToast&&window.showToast(h("updateFailed"),!1)}}let We=!1;async function je(){let j=document.getElementById("sec-viewer-config-limits");if(!j||We)return;We=!0;let Y=(Q,ie)=>{let ce=j.querySelector(Q);ce&&(ce.textContent=ie==null?"\u2014":String(ie))};try{let Q=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Q.ok)return;let ie=await Q.json(),ce=ie.rate_limits&&ie.rate_limits.fire||{},ue=ie.rate_limits&&ie.rate_limits.totals||{},fe=Math.max(1,(ie.server_time||0)-(ie.server_started_at||0));Y("[data-vc-msg-len]",100),Y("[data-vc-nick-len]","\u2014"),Y("[data-vc-dedup]","\u2014");let ge=(ce.hits||0)/fe;Y("[data-vc-avg-rate]",ge.toFixed(2)+"/s"),Y("[data-vc-throttled]",ce.violations||0),Y("[data-vc-blocked]",ue.locked_sources||0),Y("[data-vc-deduped]",0)}catch{}finally{We=!1}}function Ve(){F.forEach(j=>{let Y=document.getElementById(j);Y&&Y.setAttribute("data-admin-ui-replaced","1")})}function Qe(){let j=null;T.forEach(Y=>{let Q=document.getElementById(Y);Q&&(j&&j.parentElement===Q.parentElement&&j.nextElementSibling!==Q&&j.after(Q),j=Q)})}let ze=null;function bn(){let j=window.ServerI18n&&window.ServerI18n.currentLang;if(!j||j===ze)return;let Y=ze===null;if(ze=j,Y)return;let Q=document.createElement("div"),ie=document.getElementById(m);ie&&(Q.innerHTML=n(),ie.replaceChildren(...Q.firstElementChild.childNodes),O(),le="",xe());let ce=document.getElementById(y);if(ce){let ue=ce.open;Q.innerHTML=s(),ce.replaceChildren(...Q.firstElementChild.childNodes),ce.open=ue,Me()}}function yn(){if(document.getElementById(f))return;let j=document.getElementById("settings-grid");if(!j)return;function Y(ie,ce,ue,fe,ge,Ce){let $e=Ce?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ie+'</div></div><div class="admin-vc-limit-row__value" style="color:'+$e+'">'+ue+'<span class="admin-vc-limit-row__unit">'+(fe||"")+"</span></div>"+(ge?'<div class="admin-vc-limit-row__hint">'+ge+"</div>":"")+"</div>"}let Q=document.createElement("details");Q.id=f,Q.className="admin-dsp2-fold lg:col-span-2",Q.innerHTML='<summary class="admin-ui-page-title">'+D(h("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+Y(D(h("displayMsgLenLabel")),"MAX LENGTH","<span data-vc-msg-len>\u2014</span>",D(h("displayMsgLenUnit")),D(h("displayMsgLenHint")))+Y(D(h("displayNickLenLabel")),"NICK MAX","<span data-vc-nick-len>\u2014</span>",D(h("displayNickLenUnit")),D(h("displayNickLenHint")))+Y(D(h("displayDedupLabel")),"DEDUP WINDOW","<span data-vc-dedup>\u2014</span>","s",D(h("displayDedupHint")))+Y(D(h("displayProfanityLabel")),"PROFANITY ACTION","<span data-vc-profanity>"+D(h("displayProfanityDefaultValue"))+"</span>","",D(h("displayProfanityHint")))+'<div class="admin-vc-limit-card__deferred"><div class="admin-vc-limit-card__deferred-row"><span>'+D(h("displayAttachmentLimitLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+D(h("displayComingSoonTag"))+'</span></div><div class="admin-vc-limit-card__deferred-row"><span>'+D(h("displayLinkDetectionLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+D(h("displayComingSoonTag"))+'</span></div></div></div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+ServerI18n.t("lbCurrentSession")+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-mute" data-vc-deduped>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/audit" class="admin-vc-limit-status__detail">'+D(h("displayAuditLogLink"))+"</a></div></div>",j.appendChild(Q),Qe()}let Je=!1;function Xe(j){let Y=document.getElementById("settings-grid");if(!Y)return;let Q=j==="viewer"&&!Je;if(Je=j==="viewer",!(!Je&&j!=="overlay")){if(bn(),document.getElementById(y)||(Y.insertAdjacentHTML("beforeend",s()),G(document.getElementById(y))),j==="overlay"){let ie=document.getElementById(y);ie.dataset.loaded||(ie.dataset.loaded="1",Pe());return}!Q&&document.getElementById(m)||(document.getElementById(m)||(Y.insertAdjacentHTML("beforeend",n()),ee(document.getElementById(m)),yn(),Ve(),Oe()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Qe(),je(),Promise.all([ne(),oe()]).then(O))}}function Ze(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:Y})=>Xe(Y.route)),document.addEventListener("admin-themes-changed",()=>{X("stroke"),X("shadow"),X("Color"),X("FontFamily"),se()});let j=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&Xe(j?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ze):Ze()})()});var xt=be(()=>{document.addEventListener("DOMContentLoaded",()=>{function m(){let M=document.querySelector('meta[name="csrf-token"]');return M&&M.content||""}let y=window.DANMU_CONFIG||{},f=y.session||{logged_in:!1},T=y.settingRanges||{};function F(M,H={}){let z={credentials:"same-origin",...H},ae=new Headers(H.headers||{});return ae.set("X-CSRF-Token",m()),z.headers=ae,fetch(M,z)}window.csrfFetch=F;let D=5e3,N={at:0,data:null,promise:null};function L(){return N.data&&Date.now()-N.at<D}function R(){return L()?Promise.resolve(N.data):(N.promise||(N.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(M=>M.ok?M.json():null).then(M=>(M&&(N.data=M,N.at=Date.now()),N.promise=null,M)).catch(()=>(N.promise=null,null))),N.promise)}function P(M){if(!L())return null;let H=N.data[M];return H&&typeof H=="object"&&"_error"in H?null:H}window.__danmuAdminBootstrap={prime:R,get:P},R();let A={},k=null,h=null,C=Object.create(null);Object.assign(C,{dashboard:"live",messages:"live",display:{nav:"viewer",tab:"defaults"},ratelimit:{nav:"moderation",tab:"ratelimit"},blacklist:{nav:"moderation",tab:"blacklist"},filters:{nav:"moderation",tab:"blacklist"},audit:{nav:"history",tab:"audit"},fonts:{nav:"assets",tab:"fonts"},webhooks:{nav:"system",tab:"webhooks"},plugins:{nav:"system",tab:"plugins"},"api-tokens":{nav:"system",tab:"api-tokens"},scheduler:{nav:"system",tab:"scheduler"},security:{nav:"system",tab:"security"},firetoken:{nav:"system",tab:"firetoken"}});let w=Object.create(null);Object.assign(w,{fingerprints:{nav:"moderation",tab:"fingerprints"},modqueue:{nav:"moderation",tab:"queue"},modbans:{nav:"moderation",tab:"bans"},broadcast:{nav:"overlay"},"viewer-config":{nav:"viewer"},automation:{nav:"system",tab:"scheduler"},appearance:{nav:"viewer",tab:"themes"},themes:{nav:"viewer",tab:"themes"},scheduler:{nav:"system",tab:"scheduler"},replay:{nav:"history",tab:"replay"},extensions:{nav:"system",tab:"integrations"},integrations:{nav:"system",tab:"integrations"},backup:{nav:"system",tab:"backup"},mobile:{nav:"system",tab:"system"}});let x={_key:M=>"admin:tab:"+M,get(M){try{return sessionStorage.getItem(this._key(M))||null}catch{return null}},set(M,H){try{H?sessionStorage.setItem(this._key(M),H):sessionStorage.removeItem(this._key(M))}catch{}}};function B(M){let H=(M||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);if(!H)return null;let z=H[1],ae=H[2]||null,se=null;if(!ae){let Te=C[z];typeof Te=="string"?z=Te:Te&&typeof Te=="object"&&(z=Te.nav||z,se=Te.tab||null)}let ve=w[z],ke=z,Ie=null;if(typeof ve=="string"?ke=ve:ve&&typeof ve=="object"&&(ke=ve.nav||z,Ie=ve.tab||null),H[1]!==ke&&(B._warned||(B._warned=new Set),!B._warned.has(H[1]))){B._warned.add(H[1]);try{console.info("[admin] legacy route #/"+H[1]+" \u2192 #/"+ke+(ae||Ie||se?"/"+(ae||Ie||se):"")+" \u2014 update your bookmark; redirects are scheduled for removal.")}catch{}}return{nav:ke,tab:ae||Ie||se,raw:z}}function W(M,H){return H?"#/"+M+"/"+H:"#/"+M}let I={system:{nav:"system",tab:"overview"},sessions:{nav:"history",tab:"sessions"},search:{nav:"history",tab:"search"},audit:{nav:"history",tab:"audit"},replay:{nav:"history",tab:"replay"},audience:{nav:"history",tab:"audience"}};function p(M,H,z){if(z=z||M,!V[M]){let Ie=C[M];if(typeof Ie=="string")M=Ie;else if(Ie&&typeof Ie=="object")Ie.nav&&(M=Ie.nav),!H&&Ie.tab&&(H=Ie.tab);else{let Te=w[M];typeof Te=="string"?M=Te:Te&&typeof Te=="object"&&(Te.nav&&(M=Te.nav),!H&&Te.tab&&(H=Te.tab))}}if(M==="system"&&H&&I[H]){let Ie=I[H];M=Ie.nav,H=Ie.tab||null,z=M}let ae=V[M]?M:"live",se=window.AdminTabs,ve=se?.hasTabsFor?.(ae)?se.resolveActiveTab(ae,H):null,ke=se?.foldFor?se.foldFor(ae,H):null;return{route:ae,tab:ve,rawName:z,fold:ke?H:null,foldSection:ke?ke.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{aliases:w,tabMemory:x,parseHash:B,buildHash:W,resolve(M){let H=B(M);return H?p(H.nav,H.tab,M.match(/^#\/([\w-]+)/)[1]):null}});var l=window.AdminUtils.loadDetailsState,v=window.AdminUtils.saveDetailsState,c=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:R,bootstrapSection:P};async function n(){try{let M=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!M.ok)throw new Error("get_settings "+M.status);A=await M.json()}catch(M){console.error("Get settings failed:",M),showToast(ServerI18n.t("getSettingsFailed"),!1)}}function s(M){return/^#[0-9A-Fa-f]{6}$/.test(M)}function d(M){return s(M)?M:/^[0-9A-Fa-f]{6}$/.test(M)?"#"+M:(M.startsWith("#")||(M="#"+M),s(M)?M:"#38bdf8")}function r(M,H){if(T[M]){let z=parseInt(H);if(isNaN(z)||z<T[M].min||z>T[M].max)return showToast(ServerI18n.t("settingRangeError",{key:M,min:T[M].min,max:T[M].max}),!1),!1}return!0}function u(M,H,z){if(!z||!Array.isArray(A[M]))return;let ae=A[M][H];M==="Color"&&typeof ae=="string"&&(ae=d(`#${ae}`)),ae!=null&&(z.value=String(ae))}let b={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function o(){Object.values(b).forEach(M=>{let H=document.getElementById(M.containerId);H&&M.orderedIds.forEach(z=>{let ae=document.getElementById(z);ae&&ae.parentElement!==H&&H.appendChild(ae)})})}async function t(M,H,z,ae=null){try{if(M==="Color"){if(!s(H)){showToast(ServerI18n.t("colorFormatError"),!1),u(M,z,ae);return}H=H.replace("#","")}else if((M==="Speed"||M==="Opacity"||M==="FontSize")&&!r(M,H)){u(M,z,ae);return}if((await F("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:M,value:H,index:z})})).ok){Array.isArray(A[M])||(A[M]=[!1,"","",""]),A[M][z]=H,showToast(`${M} ${ServerI18n.t("settingsUpdated")}`,!0);return}showToast(ServerI18n.t("updateFailed"),!1)}catch(se){console.error("Error:",se),showToast(`Update Error: ${se.message}`,!1)}await n(),_()}async function a(M,H){try{let z=await F("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:M,enabled:H})}),ae=await z.json().catch(()=>({}));if(z.ok)Array.isArray(A[M])||(A[M]=[!1,"","",""]),A[M][0]=H,showToast(`${M} ${ServerI18n.t("settingsUpdated")}`),_();else{let se=document.getElementById(`toggle-${M}`);se&&(se.checked=!H),showToast(ae.error||ServerI18n.t("updateFailed"),!1)}}catch(z){console.error("Error:",z);let ae=document.getElementById(`toggle-${M}`);ae&&(ae.checked=!H),showToast(`Update Error: ${z.message}`,!1)}}let e=document.getElementById("app-container"),i=document.getElementById("toast-container"),g=(M,H=500)=>"requestIdleCallback"in window?window.requestIdleCallback(M,{timeout:H}):setTimeout(M,H);async function $(){let M=parseInt(document.getElementById("historyHours")?.value||"24");try{let[H,z]=await Promise.all([fetch(`/admin/stats/hourly?hours=${M}`,{credentials:"same-origin"}),fetch(`/admin/stats/top-text?hours=${M}&limit=10`,{credentials:"same-origin"})]);if(!H.ok||!z.ok)return;let ae=await H.json(),se=await z.json(),ve=document.getElementById("statsDashboard");if(!ve)return;let ke=ae.distribution||[],Ie=se.topTexts||[],Te=Math.max(1,...ke.map(de=>de.count)),he=ke.reduce((de,me)=>de+(me.count||0),0),X=ke.filter(de=>de.count>0).length,ne=ke.map(de=>`<div class="chart-bar" style="height: ${Math.round(de.count/Te*100)}%" title="${c(de.hour)}: ${de.count}"><span class="chart-label">${c(de.hour.slice(-5,-3))}</span></div>`).join(""),oe=Ie.map((de,me)=>`<tr class="history-toptext-row"><td class="py-1 pr-3 history-toptext-rank">${me+1}</td><td class="py-1 pr-3 text-sm history-toptext-text">${c(de.text)}</td><td class="py-1 font-mono text-sm history-toptext-count">${de.count}</td></tr>`).join("");ve.innerHTML=`
        <div class="history-dashboard-grid">
          <div class="history-dashboard-card">
            <div class="history-dashboard-meta">
              <span class="history-dashboard-label">${ServerI18n.t("total")}</span>
              <strong class="history-dashboard-value">${he}</strong>
            </div>
            <div class="history-dashboard-meta">
              <span class="history-dashboard-label" data-i18n="historyActiveSlots">${ServerI18n.t("historyActiveSlots")}</span>
              <strong class="history-dashboard-value">${X}</strong>
            </div>
          </div>
          <div class="history-dashboard-card history-dashboard-card--chart">
            <div class="history-dashboard-title-row">
              <h4 class="history-dashboard-title">${ServerI18n.t("hourlyDistribution")}</h4>
              <span class="history-dashboard-caption">${M}h window</span>
            </div>
            <div class="stats-chart">${ne||`<span class="text-xs history-nodata">${ServerI18n.t("noData")}</span>`}</div>
          </div>
          <div class="history-dashboard-card history-dashboard-card--table">
            <div class="history-dashboard-title-row">
              <h4 class="history-dashboard-title">${ServerI18n.t("topTexts")}</h4>
              <span class="history-dashboard-caption">Top 10</span>
            </div>
            ${Ie.length?`<table class="w-full text-xs"><tbody>${oe}</tbody></table>`:`<span class="text-xs history-nodata">${ServerI18n.t("noData")}</span>`}
          </div>
        </div>`}catch(H){console.error("Load stats error:",H)}}window._loadStats=$,window.csrfFetch=F,window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=e,window.__adminCtx.getSettings=()=>A;function E(){e&&(e.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">Sign in</button>
        </form>
      </div></div>`)}function S(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function _(){let M=l(),H=(Te,he=!1)=>M[Te]!==void 0?M[Te]:he,z=["Color","Opacity","FontSize","Speed","FontFamily","Layout","Effects"].filter(Te=>Array.isArray(A[Te])&&A[Te][0]===!0).length,ae=A.FontFamily&&A.FontFamily[3]?c(String(A.FontFamily[3])):"NotoSansTC",se=Te=>Te.map(he=>`<span style="height:${he*10}%;opacity:${.3+he*.08}"></span>`).join(""),ve=window.location.port||(window.location.protocol==="https:"?"443":"80");e.innerHTML=`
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
                `;let ke=document.getElementById("settings-grid"),Ie=A.Effects?A.Effects[0]!==!1:!0;ke.insertAdjacentHTML("beforeend",`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${ServerI18n.t("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${Ie}">${Ie?ServerI18n.t("effectsEnabledMsg"):ServerI18n.t("effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${Ie}" aria-label="Toggle ${ServerI18n.t("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${Ie?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`),ke.insertAdjacentHTML("beforeend",`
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
    `),U(),g(K),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),o(),O(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}let V={live:{title:"\u63A7\u5236\u53F0",kicker:"LIVE \xB7 \u64CD\u4F5C\u8259 \xB7 \u5373\u6642\u72C0\u614B",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",kicker:"VIEWER \xB7 \u89C0\u773E\u7AEF\u8A2D\u5B9A",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},dashboard:{title:"\u63A7\u5236\u53F0",kicker:"DASHBOARD \xB7 \u6D3B\u52D5\u9032\u884C\u4E2D",sections:[],showKpi:!0},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",kicker:"RECORDS \xB7 \u5834\u6B21\u8CC7\u6599\u5207\u7247",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",kicker:"POLLS \xB7 2\u20136 \u9078\u9805",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",kicker:"OBS \u5C0F\u5DE5\u5177 \xB7 \u5206\u6578\u677F \xB7 \u8DD1\u99AC\u71C8",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",kicker:"ASSETS LIBRARY \xB7 \u7D71\u4E00\u7D20\u6750\u7E3D\u89BD",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",kicker:"MODERATION \xB7 \u5BE9\u6838\u8207\u9632\u8B77",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",kicker:"EFFECTS LIBRARY \xB7 \u71B1\u91CD\u8F09",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",kicker:"SYSTEM \xB7 \u5065\u5EB7\u5EA6\u8207\u7D44\u614B",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",kicker:"AUDIENCE \xB7 \u5373\u6642\u6307\u7D0B\u805A\u5408",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",kicker:"SYSTEM \xB7 EVENTS \xB7 AUTO-EMITTED",sections:["sec-events"]},about:{title:"\u95DC\u65BC",kicker:"ABOUT \xB7 \u7248\u672C \xB7 CHANGELOG \xB7 \u958B\u6E90\u8CC7\u8A0A",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",kicker:"SETUP WIZARD \xB7 \u521D\u6B21\u8A2D\u5B9A \xB7 \u53EF\u91CD\u8DD1",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",kicker:"POLL ANALYTICS \xB7 \u9078\u9805\u5206\u4F48 \xB7 \u8AA0\u4FE1\u6AA2\u67E5",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",kicker:"DESKTOP \xB7 ON / OFF / PAUSED",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",kicker:"SESSIONS \xB7 \u5834\u6B21\u5217\u8868 \xB7 \u5373\u6642 / \u6B77\u53F2",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",kicker:"SESSION DETAIL \xB7 \u5BC6\u5EA6\u6642\u9593\u8EF8 \xB7 \u8A0A\u606F\u56DE\u9867",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",kicker:"SEARCH \xB7 \u5168\u6587\u641C\u5C0B \xB7 \u8DE8\u5834\u6B21",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",kicker:"A11Y \xB7 WCAG 2.1 CONTRAST CHECKER",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",kicker:"ONBOARDING \xB7 5 \u6B65\u9A5F\u5FEB\u901F\u4E0A\u624B",sections:[]}};window.ADMIN_ROUTES=V;function O(){let M=document.querySelector(".admin-dash-grid");if(!M)return;let H="dashboard",z=null;function ae(te){return b.moderation.orderedIds.indexOf(te)!==-1?"moderation-grid":b.assets.orderedIds.indexOf(te)!==-1?"assets-grid":"settings-grid"}function se(){let te=M.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),re=M.querySelector("[data-route-note]"),le=M.querySelector("[data-route-action]"),ye=le?Array.prototype.slice.call(le.children):[],Le=Be=>Be.querySelector(".admin-ui-page-actions")||ye.find(Me=>Me._adminHomeHead===Be)||null,xe=(Be,Me)=>{le&&(ye.forEach(Pe=>{Pe!==Be&&(Pe._adminHomeHead?Pe._adminHomeHead.appendChild(Pe):Pe.remove())}),Be&&Be.parentNode!==le&&(Be._adminHomeHead=Me,le.appendChild(Be)))};if(!te){xe(null,null);return}let De=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(H)),Ee=Array.prototype.slice.call(M.querySelectorAll(".admin-ui-page-head"));Ee.forEach(Be=>Be.classList.remove("is-merged-into-topbar"));let Oe=(V[H]?.title||"").trim().replace(/\s+/g," "),qe=null,He=null,Ue=null;if(Ee.forEach(Be=>{let Me=Be.querySelector(".admin-ui-page-title"),Pe=Me&&Me.textContent.trim().replace(/\s+/g," ");if(Pe&&(De||Pe===te||Pe===Oe)){if(Be.offsetParent!==null){qe===null&&(qe=Be.querySelector(".admin-ui-page-note")?.innerHTML||"");let We=Le(Be);We&&!He&&(He=We,Ue=Be)}Be.classList.add("is-merged-into-topbar")}}),xe(He,Ue),re){let Be=qe||"";re.innerHTML!==Be&&(re.innerHTML=Be),re.toggleAttribute("hidden",!qe)}}function ve(){let te=V[H],re=new Set((te.sections||[]).map(ae)),le=ye=>Array.from(ye.children).some(Le=>getComputedStyle(Le).display!=="none");M.querySelectorAll(".admin-route-sections").forEach(ye=>{if(!re.has(ye.id)){ye.style.display="none";return}ye.style.display="",ye.style.display=le(ye)?"":"none"})}let ke=()=>{let te=V[H],re=new Set(te.sections);M.querySelectorAll('[id^="sec-"]').forEach(le=>{le.id&&(le.style.display=re.has(le.id)?"":"none")}),z&&window.AdminTabs?.hasTabsFor?.(H)&&window.AdminTabs.applyTabSectionVisibility(H,z,M),ve(),se()},Ie=null,Te=null;function he(){let te=Te&&document.getElementById(Te);!te||!te.getClientRects().length||(Te=null,te.tagName==="DETAILS"&&(te.open=!0),te.scrollIntoView({block:"start"}))}function X(te){let re=window.location.hash||"",le=re.indexOf("?");if(le===-1)return"";let ye=B(re);if(!ye)return"";let Le=re.match(/^#\/([\w-]+)/),xe=p(ye.nav,ye.tab,Le&&Le[1]||ye.raw);return xe.route===te.route&&(xe.tab||null)===(te.tab||null)&&(xe.fold||null)===(te.fold||null)?re.slice(le):""}let ne=(te,re,le)=>{let ye=p(te,re,le);le=ye.rawName,H=ye.route,M.dataset.activeRoute=H;let Le=ye.tab,xe=(ye.fold?W(H,ye.fold):le&&le!==H?"#/"+le:W(H,Le))+X(ye);if(window.location.hash!==xe){try{history.replaceState(null,"",xe)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let De=V[H],Ee=Array.from(M.querySelectorAll(".admin-dash-nav-row[data-route]")),Oe=le!==H?Ee.find(je=>je.dataset.route===le):null;Ee.forEach(je=>{let Ve=Oe?je===Oe:je.dataset.route===H;je.classList.toggle("is-active",Ve),je.setAttribute("aria-selected",Ve?"true":"false")});let qe=M.querySelector("[data-route-kicker]"),He=M.querySelector("[data-route-title]");var Ue=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(je){return je},Be="adminRouteTitle_"+H,Me="adminRouteKicker_"+H,Pe=Ue(Be),Ke=Ue(Me);qe&&(qe.textContent=Ke!==Me?Ke:De.kicker),He&&(He.textContent=Pe!==Be?Pe:De.title);let We=H==="dashboard"||H==="live";M.querySelectorAll('[data-route-view="dashboard"]').forEach(je=>{je.style.display=We?"":"none"}),z=Le,Le&&window.AdminRouter?.tabMemory?.set?.(H,Le),M.dataset.activeLeaf=Le||H,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:H,leaf:Le}})),ke(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:H,leaf:Le}})),ve(),se(),de(H,Le),oe(le,H,Le),ye.fold!==Ie&&(Ie=ye.fold,Te=ye.foldSection),he();try{history.replaceState(null,"",xe)}catch{}};function oe(te,re,le){window.AdminBreadcrumb?.render(M,te,re,le)}function de(te,re){let le=M.querySelector("[data-admin-tabs-host]");if(!le){let Le=M.querySelector(".admin-dash-topbar");if(!Le)return;le=document.createElement("div"),le.dataset.adminTabsHost="",Le.insertAdjacentElement("afterend",le)}let ye=le.contains(document.activeElement);if(le.innerHTML="",window.AdminTabs?.hasTabsFor?.(te)&&re){le.hidden=!1;let Le=window.AdminTabs.renderTabStrip(te,re,{onSelect:xe=>ne(te,xe)});if(Le){le.appendChild(Le);let xe=Le.querySelector('[aria-selected="true"]');if(xe){ye&&xe.focus({preventScroll:!0});let De=xe.getBoundingClientRect(),Ee=Le.getBoundingClientRect();(De.right>Ee.right||De.left<Ee.left)&&(Le.scrollLeft+=De.left-Ee.left-(Ee.width-De.width)/2)}}le.classList.remove("admin-tabs-host--accordion");return}le.classList.remove("admin-tabs-host--accordion"),le.hidden=!0}h&&window.removeEventListener("hashchange",h),h=()=>{if(!M.isConnected)return;let te=B(window.location.hash),re=(window.location.hash||"").match(/^#\/([\w-]+)/),le=re?re[1]:null;te&&ne(te.nav,te.tab,le||te.raw)},window.addEventListener("hashchange",h),M.querySelectorAll("[data-route]").forEach(te=>{te.addEventListener("click",re=>{re.preventDefault(),ne(te.dataset.route)})});let me=B(window.location.hash),pe=(window.location.hash||"").match(/^#\/([\w-]+)/),_e=pe?pe[1]:me?.raw||me?.nav||"live";ne(me?.nav||"live",me?.tab||null,_e),window._adminNavigateTo=()=>ne(H,Ie||z);let Ae=!1,ee=0,G=0;function J(){if(Ae)return;Ae=!0;let te=()=>{Ae&&(Ae=!1,ee&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(ee),clearTimeout(G),ee=0,G=0,M.isConnected&&(ke(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:H,leaf:z}})),he()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(ee=requestAnimationFrame(te),G=setTimeout(te,100)):G=setTimeout(te,0)}let Z=M.querySelector(".admin-dash-main");Z&&typeof MutationObserver=="function"&&(k?.disconnect(),k=new MutationObserver(te=>{let re=te.some(({target:le})=>le.matches(".admin-route-sections"));re&&o(),(re||te.some(({target:le})=>le.closest(".admin-ui-page-head")||le.parentElement?.matches(".admin-route-sections")))&&J()}),k.observe(Z,{childList:!0,subtree:!0}),J())}function U(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let M=document.querySelector("[data-open-help]");M&&M.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let H=document.querySelector("[data-open-palette]");if(H){let ae=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};H.addEventListener("click",ae),H.addEventListener("keydown",se=>{(se.key==="Enter"||se.key===" ")&&(se.preventDefault(),ae())})}let z=document.getElementById("logoutButton");z&&z.addEventListener("click",async()=>{try{let ae=await F("/logout",{method:"POST"});ae.redirected&&(window.location.href=ae.url),showToast(ServerI18n.t("logoutSuccess"))}catch(ae){console.error("Logout Failed:",ae),showToast(ServerI18n.t("logoutFailed"),!1)}}),document.querySelectorAll(".toggle-checkbox").forEach(ae=>{ae.name&&ae.addEventListener("change",async function(){let se=this.name,ve=this.checked;await a(se,ve)})}),document.querySelectorAll("details[id^='sec-']").forEach(ae=>{ae.addEventListener("toggle",()=>{let se=l();se[ae.id]=ae.open,v(se)})}),document.querySelectorAll(".setting-input").forEach(ae=>{ae.addEventListener("change",async function(){let se=this.dataset.key,ve=parseInt(this.dataset.index),ke=this.value;this.type==="number"&&(ke=parseInt(ke)),await t(se,ke,ve,this)})})}async function q(){if(f.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await n(),_()}else S();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}function K(){window.AdminEffects&&window.AdminEffects.init()}window.addEventListener("beforeunload",()=>{k&&(k.disconnect(),k=null)}),q()},{once:!0})});var Lt=be(()=>{(function(){"use strict";var m=null,y=null;function f(A){return window.csrfFetch("/admin/poll/"+A,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:y})})}async function T(){var A=(document.getElementById("pollQuestion")?.value||"").trim(),k=document.querySelectorAll(".poll-option-input"),h=Array.from(k).map(function(x){return x.value.trim()}).filter(Boolean);if(!A){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(h.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var C=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:A,options:h})}),w=await C.json();if(!C.ok){window.showToast(w.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),R(w),N()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function F(){try{var A=await f("end"),k=await A.json();if(!A.ok){window.showToast(k.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),R(k),m&&(clearInterval(m),m=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function D(){try{var A=await f("reset"),k=await A.json();if(!A.ok){window.showToast(k.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),R(k),m&&(clearInterval(m),m=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function N(){m&&(clearInterval(m),m=null);var A=async function(){try{var k=await fetch("/admin/poll/status",{credentials:"same-origin"});if(k.ok){var h=await k.json(),C=document.getElementById("sec-polls");h.active&&C&&C.dispatchEvent(new CustomEvent("admin-poll-active",{detail:h})),C?.dataset.pollView==="builder"&&R(h),(h.state!=="active"||C?.dataset.pollView==="live")&&m&&(clearInterval(m),m=null)}}catch{}};A(),m=setInterval(A,2e3)}function L(){var A=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var k=document.querySelector('#sec-polls [data-poll-action="add"]');k&&k.click()},extra:`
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
      </div>`});return A.dataset.emptyKind="poll",A}function R(A){y=A?.poll_id??null;var k=document.getElementById("pollStatusDisplay");if(k){if(k.textContent="",!A||A.state==="idle"){k.appendChild(L());return}var h=A.total_votes||0,C=Math.max(1,...A.options.map(function(l){return l.count})),w=document.createElement("div");w.className="admin-poll-status-card";var x=document.createElement("div");x.className="admin-poll-status-header";var B=document.createElement("span");B.className="admin-poll-status-dot"+(A.state==="active"?" is-active":" is-ended"),x.appendChild(B);var W=document.createElement("span");W.className="admin-poll-status-question",W.textContent=A.question||"",x.appendChild(W);var I=document.createElement("span");I.className="admin-poll-status-state",I.textContent=A.state,x.appendChild(I),w.appendChild(x),A.options.forEach(function(l){var v=document.createElement("div");v.className="admin-poll-status-row";var c=document.createElement("div");c.className="admin-poll-status-label";var n=document.createElement("span"),s=document.createElement("b");s.textContent=l.key+".",n.appendChild(s),n.appendChild(document.createTextNode(" "+l.text));var d=document.createElement("span");d.textContent=l.count+" ("+l.percentage+"%)",c.appendChild(n),c.appendChild(d);var r=document.createElement("div");r.className="admin-poll-status-bar";var u=document.createElement("div");u.className="admin-poll-status-bar-fill",u.style.width=l.count/C*100+"%",r.appendChild(u),v.appendChild(c),v.appendChild(r),w.appendChild(v)});var p=document.createElement("div");p.className="admin-poll-status-footer",p.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",h),w.appendChild(p),k.appendChild(w)}}function P(){var A=document.getElementById("sec-polls");if(A&&A.dataset.pollLegacyBound!=="1"){A.dataset.pollLegacyBound="1";var k=document.getElementById("pollCreateBtn");k&&k.addEventListener("click",T);var h=document.getElementById("pollEndBtn");h&&h.addEventListener("click",F);var C=document.getElementById("pollResetBtn");C&&C.addEventListener("click",D);var w=document.getElementById("pollAddOptionBtn");w&&w.addEventListener("click",function(){var W=document.getElementById("pollOptionsContainer");if(W){var I=W.querySelectorAll(".poll-option-input").length;if(I>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var p=document.createElement("input");p.type="text",p.className="poll-option-input admin-ui-input",p.placeholder=String.fromCharCode(65+I)+". Option "+(I+1),p.maxLength=100,W.appendChild(p)}});var x=document.getElementById("pollRemoveOptionBtn");x&&x.addEventListener("click",function(){var W=document.getElementById("pollOptionsContainer");if(W){var I=W.querySelectorAll(".poll-option-input");if(I.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}I[I.length-1].remove()}});var B=A;B&&(B.addEventListener("toggle",function(){B.open&&N()}),N()),window.addEventListener("beforeunload",function(){m&&(clearInterval(m),m=null)})}}document.addEventListener("admin-poll-ready",P),document.addEventListener("admin-panel-rendered",function(){P()}),document.addEventListener("DOMContentLoaded",function(){P()}),window.addEventListener("hashchange",function(){var A=window.location.hash||"";A.indexOf("/polls")!==-1&&P()})})()});var At=be(()=>{(function(){"use strict";var m="sec-timeline-export",y="danmu.adminHistoryExports.v1",f=10,T={rawText:!0,polls:!0,masked:!1,metadata:!1},F=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],D=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],N={range:"24h",filters:Object.assign({},T),format:"JSON"};function L(){return document.getElementById(m)}function R(){try{return JSON.parse(localStorage.getItem(y)||"[]")}catch{return[]}}function P(t){try{localStorage.setItem(y,JSON.stringify(t.slice(0,f)))}catch{}}function A(t){var a=R();a.unshift(t),P(a)}function k(t){return t?t<1024?t+" B":t<1024*1024?(t/1024).toFixed(1)+" KB":(t/1024/1024).toFixed(1)+" MB":"0 B"}function h(t){try{var a=new Date(t),e=new Date,i=a.toDateString()===e.toDateString();if(i)return ServerI18n.t("historyV2TodayAt",{time:String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")});var g=new Date(e);return g.setDate(e.getDate()-1),a.toDateString()===g.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}):a.getMonth()+1+"-"+String(a.getDate()).padStart(2,"0")+" "+String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}catch{return t||""}}function C(){var t=new URLSearchParams({format:N.format.toLowerCase()});if(Object.entries(N.filters).forEach(function([g,$]){t.set(g,$?"1":"0")}),N.range==="live")return t.set("range","live"),t;var a=new Date,e;if(N.range==="custom"){if(e=new Date(document.getElementById("histv2-from").value),a=new Date(document.getElementById("histv2-until").value),!(e<a))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(N.range==="today"||N.range==="yest")e=new Date(a.getFullYear(),a.getMonth(),a.getDate()),N.range==="yest"&&(a=new Date(e),e.setDate(e.getDate()-1));else{var i=F.find(function(g){return g.k===N.range});e=new Date(a.getTime()-i.hours*36e5)}return t.set("since",e.toISOString()),t.set("until",a.toISOString()),t}async function w(t){var a=await fetch("/admin/history/selection?"+t,{credentials:"same-origin",cache:"no-store"});if(!a.ok){var e=await a.json().catch(function(){return{}});throw new Error(e.error&&e.error.startsWith("historyV2")?ServerI18n.t(e.error):"HTTP "+a.status)}return a}function x(t,a){var e=URL.createObjectURL(t),i=document.createElement("a");i.href=e,i.download=a,i.click(),URL.revokeObjectURL(e)}async function B(){var t=document.getElementById("histv2-go"),a=N.format;t.disabled=!0;try{var e=await w(C()),i=await e.blob(),g=Number(e.headers.get("X-Record-Count")),$="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+a.toLowerCase();x(i,$),A({name:$,fmt:a,size:i.size,when:new Date().toISOString(),count:g}),W(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:g}),!0)}catch(E){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:E.message}),!1)}finally{t.disabled=!1}}function W(){var t=document.getElementById("histv2-recent-list");if(t){var a=R();if(a.length===0){t.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}t.innerHTML=a.map(function(e){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+e.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+I(e.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+I(h(e.when))+" \xB7 "+k(e.size)+"</div></div></div>"}).join("")}}function I(t){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(t):t==null?"":String(t).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}function p(){return F.map(function(t){var a=N.range===t.k;return'<button type="button" class="histv2-chip'+(a?" is-active":"")+'" data-histv2-range="'+t.k+'">'+I(ServerI18n.t(t.labelKey))+"</button>"}).join("")}function l(){var t=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return t.map(function(a){var e=!!N.filters[a.k];return'<button type="button" class="histv2-toggle'+(e?" is-on":"")+'" aria-pressed="'+e+'" data-histv2-toggle="'+a.k+'"><span class="histv2-toggle-mark">'+(e?"\u2713":"\u25CB")+"</span><span>"+I(ServerI18n.t(a.labelKey))+"</span></button>"}).join("")}function v(){return D.map(function(t){var a=N.format===t.k;return'<button type="button" class="histv2-fmt'+(a?" is-selected":"")+'" data-histv2-fmt="'+t.k+'">'+(a?'<span class="histv2-fmt-check">\u2713</span>':"")+(t.badgeKey?'<span class="histv2-fmt-badge">'+I(ServerI18n.t(t.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+t.k+'</div><div class="histv2-fmt-desc">'+I(ServerI18n.t(t.descKey))+"</div></button>"}).join("")}function c(){var t=L();t&&(t.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+p()+'</div><div id="histv2-custom" hidden><label>'+I(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+I(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+l()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+v()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",t.addEventListener("click",n),t.addEventListener("input",o),document.getElementById("histv2-custom").hidden=N.range!=="custom",W(),o())}function n(t){var a=t.target.closest("[data-histv2-range]");if(a){N.range=a.dataset.histv2Range,document.getElementById("histv2-custom").hidden=N.range!=="custom",s(),o();return}var e=t.target.closest("[data-histv2-toggle]");if(e){var i=e.dataset.histv2Toggle;N.filters[i]=!N.filters[i],d(),o();return}var g=t.target.closest("[data-histv2-fmt]");if(g){N.format=g.dataset.histv2Fmt,r(),o();return}var $=t.target.closest("#histv2-go");if($&&!$.disabled){B();return}}function s(){var t=document.getElementById("histv2-chips");t&&(t.innerHTML=p())}function d(){var t=document.getElementById("histv2-toggles");t&&(t.innerHTML=l())}function r(){var t=document.getElementById("histv2-formats");t&&(t.innerHTML=v())}var u=0,b;function o(){var t=++u,a=document.getElementById("histv2-estimate");a&&(clearTimeout(b),a.textContent="",b=setTimeout(async function(){try{var e=C();e.set("preview","1");var i=await w(e),g=await i.json();if(t!==u)return;a.textContent=g.count?ServerI18n.t("historyV2Coverage",{count:g.count,first:new Date(g.first).toLocaleString(),last:new Date(g.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch($){t===u&&(a.textContent=$.message)}},250))}document.addEventListener("admin-route-mount",({detail:t})=>{if(t.route!=="system"||t.leaf!=="backup"||L())return;let a=document.getElementById("admin-backup-v2-page");if(!a)return;let e=document.createElement("div");e.id=m,e.className="admin-ui-card lg:col-span-2 history-v2-section",a.after(e),c()}),window.AdminHistoryV2={refresh:o,state:N}})()});var Ct=be(()=>{(function(){"use strict";let m="admin-replay-bar";function y(){let T=document.getElementById(m);return T||(document.body?(T=document.createElement("div"),T.id=m,T.className="admin-replay-bar",T.hidden=!0,T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(T,document.body.firstChild),T):null)}function f(T){let F=y();F&&(F.hidden=!T)}window.AdminReplayBar={ensure:y,setActive:f},document.addEventListener("admin-panel-rendered",y)})()});var Bt=be(()=>{(function(){"use strict";let m=null;function y(h){window.AdminReplayBar&&window.AdminReplayBar.ensure();let C=document.getElementById("replayPauseBtn"),w=document.getElementById("replayResumeBtn"),x=document.getElementById("replayStopBtn"),B=document.getElementById("replayProgress"),W=(l,v)=>{l&&l.classList.toggle("hidden",!v)},I=h==="playing",p=h==="paused";W(C,I),W(w,p),W(x,I||p),W(B,I||p),!I&&!p&&B&&(B.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(I||p)}function f(){m&&clearInterval(m),m=setInterval(async()=>{try{let h=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!h.ok)return;let C=await h.json(),w=document.getElementById("replayProgress");w&&(w.textContent=ServerI18n.t("replayingProgress").replace("{sent}",C.sent).replace("{total}",C.total)),y(C.state),C.state==="stopped"&&(clearInterval(m),m=null)}catch{}},500)}async function T(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),y("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function F(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),y("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function D(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),y("stopped"),m&&(clearInterval(m),m=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let N=null,L=null,R=0,P=null;function A(){[["replayPauseBtn",T],["replayResumeBtn",F],["replayStopBtn",D]].forEach(function([C,w]){let x=document.getElementById(C);x&&!x.dataset.replayCtrlsBound&&(x.addEventListener("click",w),x.dataset.replayCtrlsBound="1")})}async function k(){try{let h=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!h.ok)return;let C=await h.json();(C.state==="playing"||C.state==="paused")&&(y(C.state),f())}catch{}}window.AdminReplayControls={notifyStarted:function(){y("playing"),f()}},document.addEventListener("admin-panel-rendered",function(){A(),k()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(A,800)})})()});var Ft=be(()=>{(function(){"use strict";let m="sec-ratelimit",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},f=(k,h)=>ServerI18n.t(k,h),T=(k,h)=>{typeof showToast=="function"&&showToast(k,h)},F={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},D={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},N=[10,30,60,300,3600];function L(k){return k>=3600&&k%3600===0?f("rlHours",{n:k/3600}):k>60&&k%60===0?f("rlMinutes",{n:k/60}):f("rlSeconds",{n:k})}function R(k){let h=F[k];return`
            <div class="admin-ratelimit-form" data-rl-form="${k}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${f("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${h.targets.map(C=>`<option value="${C}">${y(f(D[C]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f(h.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f("rlPer")}</span>
                  <select data-rl-window>
                    ${N.map(C=>`<option value="${C}">${y(L(C))}</option>`).join("")}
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
            </div>`}function P(){return`
      <div id="${m}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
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
      </div>`}function A(k){let h={},C={},w=!1,x=0,B=Array.from(k.querySelectorAll("[data-rl-form]")),W=q=>({target:q.querySelector("[data-rl-target]"),limit:q.querySelector("[data-rl-limit]"),window:q.querySelector("[data-rl-window]"),current:q.querySelector("[data-rl-current]"),barWrap:q.querySelector("[data-rl-bar-wrap]"),bar:q.querySelector("[data-rl-bar]"),spark:q.querySelector("[data-rl-spark]")}),I=q=>f(D[q]||q);function p(q){let K=W(q);K.window.disabled=K.limit.value.trim()!==""&&Number(K.limit.value)===0}function l(q){let K=W(q),M=h[K.target.value];if(M){if(K.limit.min=M.min,K.limit.max=M.max,K.limit.value=M.limit,K.window.querySelectorAll("option[data-rl-custom]").forEach(H=>H.remove()),!K.window.querySelector(`option[value="${M.window}"]`)){let H=document.createElement("option");H.value=String(M.window),H.textContent=L(M.window),H.dataset.rlCustom="1",K.window.appendChild(H)}K.window.value=String(M.window),p(q)}}function v(q){let K=W(q),M=C[K.target.value],H=M&&M.hits||0,z=M&&M.violations||0;K.current.textContent=M?f("ratelimitHitsViolations",{hits:H.toLocaleString(),viol:z.toLocaleString()}):"\u2014",K.barWrap.hidden=H+z===0,K.bar.style.width=H+z===0?"0":(z/(H+z)*100).toFixed(1)+"%",c(K.spark,M&&(M.bucket_history||M.history))}function c(q,K){if(!q)return;let M=96,H=24,z=Array.isArray(K)&&K.length?K.slice(-24):new Array(24).fill(0),ae=Math.max(1,...z),se=M/Math.max(1,z.length-1),ve=z.map((Ie,Te)=>`${(Te*se).toFixed(1)},${(H-2-Ie/ae*(H-4)).toFixed(1)}`).join(" "),ke=q.querySelector("polyline");ke&&ke.setAttribute("points",ve)}async function n(){let q=x;try{let K=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!K.ok)return;let M=await K.json();if(q!==x){await n();return}h=M&&M.scopes||{},B.forEach(l)}catch{}}let s=!1;async function d(){if(s)return;s=!0;let q=null;try{let ae=await fetch("/admin/metrics",{credentials:"same-origin"});ae.ok&&(q=await ae.json())}catch{}finally{s=!1}let K=q&&q.rate_limits;if(C=K||{},B.forEach(v),!q)return;b(),u(q.recent_violations);let M=k.querySelector("[data-rl-sum-viol]"),H=k.querySelector("[data-rl-sum-viol-rate]"),z=k.querySelector("[data-rl-sum-locked]");if(K&&K.totals){let ae=K.totals.hits||0,se=K.totals.violations||0;M&&(M.textContent=se.toLocaleString()),H&&(H.textContent=ae+se>0?f("ratelimitBlockRateValue",{rate:(se/(ae+se)*100).toFixed(1)}):"\u2014"),z&&(z.textContent=f("ratelimitLockedSources",{n:(K.totals.locked_sources||0).toLocaleString()}))}else M&&(M.textContent="\u2014"),H&&(H.textContent="\u2014"),z&&(z.textContent="\u2014")}async function r(){try{let q=window.AdminBootstrap;q&&typeof q.primeBootstrap=="function"&&await q.primeBootstrap();let K=q&&q.bootstrapSection?q.bootstrapSection("history_stats"):null,M=q&&q.bootstrapSection?q.bootstrapSection("blacklist"):null,[H,z]=await Promise.all([K?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),M?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),ae=K||(H&&H.ok?await H.json():null);if(ae){let ve=k.querySelector("[data-rl-sum-hits]"),ke=k.querySelector("[data-rl-sum-hits-delta]");ve&&(ve.textContent=(ae.stats&&ae.stats.last_24h||0).toLocaleString()),ke&&(ke.textContent=f("ratelimitSumTotal",{n:(ae.stats&&ae.stats.total||0).toLocaleString()}))}let se=M||(z&&z.ok?await z.json():null);if(se){let ve=Array.isArray(se)?se:se.entries||se.keywords||[],ke=k.querySelector("[data-rl-sum-black]");ke&&(ke.textContent=ve.length?f("ratelimitCountUnit",{n:ve.length}):"0")}}catch{}}function u(q){let K=k.querySelector("[data-rl-vbody]"),M=k.querySelector("[data-rl-vcount]");if(!K)return;let H=Array.isArray(q)?q:[];if(M&&(M.textContent=H.length?String(H.length):""),H.length===0){K.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoViolationsYet")}</div>`;return}let z=se=>String(se).padStart(2,"0"),ae=se=>{let ve=new Date(se*1e3);return`${z(ve.getHours())}:${z(ve.getMinutes())}:${z(ve.getSeconds())}`};K.innerHTML=H.slice(0,30).map(se=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${ae(se.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${y(I(se.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${y(se.ip||"")}</span>
        </div>
      `).join("")}function b(){let q=k.querySelector("[data-rl-suggestions]");if(q&&(q.innerHTML=Object.keys(D).map(K=>{let M=C[K],H=M&&M.suggestion;if(!H)return"";let z=f("ratelimitSuggestDetail",{p95:Number(H.p95_per_second||0).toFixed(2),limit:M.limit||"\u2014",window:M.window||"\u2014",suggLimit:H.suggested_limit,suggWindow:H.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${K}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${y(I(K))}</span>
              <span class="admin-ratelimit-suggest-detail">${y(z)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${K}" data-rl-suggest-limit="${Number(H.suggested_limit)}" data-rl-suggest-window="${Number(H.suggested_window)}">${f("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),q.children.length&&!w)){w=!0;let K=q.closest("details");K&&(K.open=!0)}}async function o(q,K,M,H){q.disabled=!0;try{let z=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:K,limit:M,window:H})});if(z.ok){let se=await z.json();return x+=1,h[K]=Object.assign({},h[K],{limit:se.limit,window:se.window,saved:!0}),se.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitPaceSavedToast"),!0),!0}let ae=await z.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:ae&&ae.error||`HTTP ${z.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{q.disabled=!1}return!1}let t={cooldown:k.querySelector("[data-rl-cooldown]"),max:k.querySelector("[data-rl-onscreen-max]"),mode:k.querySelector("[data-rl-onscreen-mode]")};async function a(){try{let q=await fetch("/get_settings",{credentials:"same-origin"});if(q.ok){let K=(await q.json()).ViewerFireCooldownSec;t.cooldown&&Array.isArray(K)&&(t.cooldown.value=K[1])}}catch{}try{let q=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(q.ok){let K=await q.json();t.max&&(t.max.value=K.max_onscreen_danmu),t.mode&&(t.mode.value=K.overflow_mode),e()}}catch{}}function e(){!t.max||!t.mode||(t.mode.disabled=Number(t.max.value)===0)}t.max&&t.max.addEventListener("input",e);async function i(q,K,M){q.disabled=!0;try{let H=await window.csrfFetch(K,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(M)});if(H.ok)T(f("ratelimitPaceSavedToast"),!0);else{let z=await H.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:z&&z.error||`HTTP ${H.status}`}),!1)}}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{q.disabled=!1}}k.addEventListener("click",async q=>{let K=q.target.closest("[data-rl-action]");if(!K)return;let M=K.dataset.rlAction;if(M==="save"){let H=K.closest("[data-rl-form]"),z=W(H),ae=z.limit.value.trim(),se=Number(ae),ve=parseInt(z.window.value,10);if(ae===""||!Number.isInteger(se)||se<0||!Number.isFinite(ve)){T(f("ratelimitInvalidInputToast"),!1);return}let ke=h[z.target.value];if(ke&&(se<ke.min||se>ke.max)){T(f("rlOutOfRange",{min:ke.min,max:ke.max}),!1);return}await o(K,z.target.value,se,ve)&&(l(H),d());return}if(M==="apply-suggest"){let H=K.dataset.rlApply,z=parseInt(K.dataset.rlSuggestLimit,10),ae=parseInt(K.dataset.rlSuggestWindow,10);if(!H||!Number.isFinite(z)||!Number.isFinite(ae))return;let se=h[H];if(se&&(z<se.min||z>se.max)){T(f("rlOutOfRange",{min:se.min,max:se.max}),!1);return}await o(K,H,z,ae)&&(B.forEach(ve=>{W(ve).target.value===H&&l(ve)}),d());return}if(M==="save-cooldown"){let H=parseFloat(t.cooldown&&t.cooldown.value);if(!Number.isFinite(H)||H<0||H>10){T(f("ratelimitInvalidInputToast"),!1);return}await i(K,"/admin/update",{type:"ViewerFireCooldownSec",value:H,index:1});return}if(M==="save-onscreen"){let H=t.max?t.max.value.trim():"",z=Number(H);if(H===""||!Number.isInteger(z)||z<0||z>200){T(f("ratelimitInvalidInputToast"),!1);return}await i(K,"/admin/api/onscreen-limits",{max_onscreen_danmu:z,overflow_mode:t.mode&&t.mode.value==="queue"?"queue":"drop"});return}if(M==="reset"){K.disabled=!0;try{let H=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(H.ok){let z=await H.json();x+=1,h=z&&z.scopes||h,B.forEach(l),d(),z&&z.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitResetDoneToast"),!0)}else T(f("ratelimitApplyFailedToast",{msg:`HTTP ${H.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{K.disabled=!1}}}),k.addEventListener("change",q=>{let K=q.target.closest&&q.target.closest("[data-rl-form]");!K||!q.target.matches("[data-rl-target]")||(l(K),v(K),d())}),k.addEventListener("input",q=>{let K=q.target.closest&&q.target.closest("[data-rl-form]");K&&q.target.matches("[data-rl-limit]")&&p(K)});let g=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,$={allowlist:[],denylist:[]},E={input:k.querySelector("[data-rl-ip-input]"),select:k.querySelector("[data-rl-ip-select]"),addBtn:k.querySelector("[data-rl-ip-add]"),summary:k.querySelector("[data-rl-ip-summary]"),error:k.querySelector("[data-rl-ip-error]"),allowCount:k.querySelector("[data-rl-ip-allow-count]"),denyCount:k.querySelector("[data-rl-ip-deny-count]"),allowBody:k.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:k.querySelector('[data-rl-ip-body="denylist"]')};function S(q){if(E.error){if(!q){E.error.hidden=!0,E.error.textContent="";return}E.error.hidden=!1,E.error.textContent=q}}function _(q){let K=q==="allowlist"?E.allowBody:E.denyBody,M=q==="allowlist"?E.allowCount:E.denyCount;if(!K||!M)return;let H=Array.isArray($[q])?$[q]:[];if(M.textContent=String(H.length),H.length===0){let z=ServerI18n.t(q==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");K.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:z})}</div>`;return}K.innerHTML=H.map(z=>{let ae=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:y(z)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${y(z)}">
          <span class="admin-ratelimit-ip-chip-cidr">${y(z)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${y(z)}" data-rl-ip-remove-kind="${q}" title="${ae}" aria-label="${ae}">\xD7</button>
        </div>
      `}).join("")}function V(){if(_("allowlist"),_("denylist"),E.summary){let q=($.allowlist||[]).length,K=($.denylist||[]).length;E.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:q,deny:K})}}async function O(){try{let q=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!q.ok){E.summary&&(E.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:q.status}));return}let K=await q.json();K&&typeof K=="object"&&($={allowlist:Array.isArray(K.allowlist)?K.allowlist:[],denylist:Array.isArray(K.denylist)?K.denylist:[]},V())}catch{E.summary&&(E.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function U(q,{toastLabel:K}={}){try{let M=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(q)});if(M.ok){let ae=await M.json();return $={allowlist:Array.isArray(ae.allowlist)?ae.allowlist:[],denylist:Array.isArray(ae.denylist)?ae.denylist:[]},V(),S(""),K&&typeof showToast=="function"&&showToast(K,!0),!0}let H=await M.json().catch(()=>({})),z=H&&H.error||`HTTP ${M.status}`;return S(z),!1}catch{return S(ServerI18n.t("ratelimitNetworkError")),!1}}E.addBtn&&E.addBtn.addEventListener("click",async()=>{if(!E.input||!E.select)return;let q=(E.input.value||"").trim();if(!q){S(ServerI18n.t("ratelimitIpRequiredError"));return}if(!g.test(q)){S(ServerI18n.t("ratelimitIpFormatError"));return}let K=E.select.value==="denylist"?"denylist":"allowlist",M=Array.from(new Set([...$[K]||[],q]));await U({[K]:M},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(K==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:q})})&&(E.input.value="")}),E.input&&(E.input.addEventListener("keydown",q=>{q.key==="Enter"&&(q.preventDefault(),E.addBtn&&E.addBtn.click())}),E.input.addEventListener("input",()=>{E.error&&!E.error.hidden&&S("")})),k.addEventListener("click",async q=>{let K=q.target.closest("[data-rl-ip-remove]");if(!K)return;let M=K.dataset.rlIpRemove,H=K.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",z=($[H]||[]).filter(ae=>ae!==M);await U({[H]:z},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(H==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:M})})}),O(),n(),a(),d(),r()}document.addEventListener("admin-panel-rendered",()=>{let k=document.getElementById("settings-grid");k&&!document.getElementById(m)&&k.insertAdjacentHTML("beforeend",P())}),document.addEventListener("admin-route-applied",({detail:k})=>{if(k.route!=="moderation"||k.leaf!=="ratelimit")return;let h=document.getElementById(m);!h||h.dataset.bound||(h.dataset.bound="1",A(h))})})()});var Dt=be(()=>{(function(){"use strict";let m="sec-viewer-theme",y="danmu.viewerTheme.v1",f=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function T(){return`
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
                <button type="button" class="admin-viewer-theme-legend-row" data-vt-jump="ratelimit">
                  <span class="k">${ServerI18n.t("viewerThemeLegendRowModeration")}</span>
                  <span class="v">\u2197 Moderation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </details>`}let F=/^#[0-9a-f]{6}$/i,D=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function N(A){return String(A??"").replace(/[&<>"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[k])}function L(A){let k={};return!A||typeof A!="object"||(["bg","primary","hero"].forEach(h=>{typeof A[h]=="string"&&F.test(A[h])&&(k[h]=A[h])}),(A.mode==="dark"||A.mode==="light")&&(k.mode=A.mode),typeof A.font=="string"&&/^[\w .-]{1,64}$/.test(A.font)&&(k.font=A.font),(A.logo===null||typeof A.logo=="string"&&D.test(A.logo))&&(k.logo=A.logo)),k}function R(A){let k={...f[0],logo:null};try{let i=localStorage.getItem(y);i&&(k={...k,...L(JSON.parse(i))})}catch{}let h=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,C=!1,w="default";function x(){try{localStorage.setItem(y,JSON.stringify(k))}catch{}}function B(i){let g=/^#?([0-9a-f]{6})$/i.exec(i);if(!g)return[0,0,0];let $=parseInt(g[1],16);return[$>>16&255,$>>8&255,$&255]}function W([i,g,$]){let E=[i,g,$].map(S=>(S/=255,S<=.03928?S/12.92:Math.pow((S+.055)/1.055,2.4)));return .2126*E[0]+.7152*E[1]+.0722*E[2]}function I(i,g){let $=W(B(i)),E=W(B(g)),[S,_]=$>E?[$,E]:[E,$];return(S+.05)/(_+.05)}function p(i){return i>=7?{label:"AAA",cls:"is-good"}:i>=4.5?{label:"AA",cls:"is-ok"}:i>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function l(){let i=A.querySelector("[data-vt-presets]");i.innerHTML="",f.forEach(g=>{let $=document.createElement("button");$.type="button",$.className="admin-vt-preset"+(w===g.id?" is-active":""),$.innerHTML=`
          <div class="swatch" style="background:${g.bg}">
            <span style="background:${g.primary}"></span>
            <span style="background:${g.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(g.nameKey)}</div>
          <div class="mode">${ServerI18n.t(g.mode==="dark"?"lbDark":"lbLight")}</div>
        `,$.addEventListener("click",()=>{k={...k,...g},w=g.id,x(),e()}),i.appendChild($)})}function v(){A.querySelectorAll("[data-vt-mode-btn]").forEach(i=>{i.classList.toggle("is-active",k.mode===i.dataset.vtModeBtn)})}function c(){let i=A.querySelector("[data-vt-colors]"),g=k.mode==="dark"?"#F8FAFC":"#0F172A",$=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:g,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:k.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:k.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];i.innerHTML=$.map(E=>{let S=I(k[E.key],E.vs),_=p(S),V=N(k[E.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${V}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${E.label}</span>
                <span class="grade ${_.cls}">${_.label} \xB7 ${S.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${V}" data-vt-color="${E.key}" />
                <input type="text" value="${V}" data-vt-hex="${E.key}" spellcheck="false" />
                <span class="vs">vs ${E.vsLbl}</span>
              </div>
            </div>
          </div>`}).join("")}function n(){let i=A.querySelector("[data-vt-logo-preview]"),g=A.querySelector(".hint-empty"),$=A.querySelector("[data-vt-logo-actions]");A.querySelector("[data-vt-logo-publish]").hidden=!k.logo,A.querySelector("[data-vt-logo-input]").disabled=C,$.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(k.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),$.querySelectorAll("button").forEach(E=>{E.disabled=C}),k.logo||h?(i.src=k.logo||h,i.hidden=!1,g.style.display="none",$.hidden=!1):(i.hidden=!0,g.style.display="",$.hidden=!0)}function s(){let i=A.querySelector("[data-vt-font]");i.value=k.font;let g=A.querySelector("[data-vt-font-specimen]");g.style.fontFamily=k.font}function d(){let i=k.mode==="dark"?"#F8FAFC":"#0F172A",g=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:I(i,k.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:I(k.primary,k.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:I(k.hero,k.bg)}];A.querySelector("[data-vt-contrast]").innerHTML=g.map($=>{let E=p($.ratio);return`<span class="vt-contrast-chip ${E.cls}">${$.lbl} \xB7 ${E.label} ${$.ratio.toFixed(1)}</span>`}).join("")}function r(){let i=A.querySelector("[data-vt-stage]"),g=k.mode==="dark"?"#F8FAFC":"#0F172A";i.style.setProperty("--vt-bg",k.bg),i.style.setProperty("--vt-primary",k.primary),i.style.setProperty("--vt-hero",k.hero),i.style.setProperty("--vt-fg",g),i.style.fontFamily=k.font;let $=A.querySelector("[data-vt-preview-logo]");if(k.logo||h){let E=document.createElement("img");E.src=k.logo||h,E.style.maxHeight="40px",$.replaceChildren(E)}else $.textContent="Danmu Fire"}let u=window.__adminCtx?.getSettings?.(),b=u?.ViewerThemeMode?.[1]||"auto",o=u?.ViewerLangMode?.[1]||"auto";function t(){A.querySelectorAll("[data-vt-theme-btn]").forEach(i=>{i.classList.toggle("is-active",i.dataset.vtThemeBtn===b)}),A.querySelectorAll("[data-vt-lang-btn]").forEach(i=>{i.classList.toggle("is-active",i.dataset.vtLangBtn===o)})}async function a(i,g){if(window.csrfFetch)try{let $=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:i,value:g,index:1})});if(!$.ok)throw new Error($.status);window.showToast&&window.showToast(`${i} = ${g}`,!0)}catch($){console.warn("[admin-viewer-theme] force-mode update failed:",$),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:i}),!1)}}function e(){l(),v(),c(),n(),s(),d(),r(),t()}A.addEventListener("input",i=>{if(i.target.matches("[data-vt-color]")){let g=i.target.dataset.vtColor;F.test(i.target.value)&&(k[g]=i.target.value,w="custom",x(),e())}else if(i.target.matches("[data-vt-hex]")){let g=i.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(i.target.value)&&(k[g]=i.target.value,w="custom",x(),e())}else i.target.matches("[data-vt-font]")&&(k.font=i.target.value,x(),e())}),A.addEventListener("change",i=>{if(i.target.matches("[data-vt-logo-input]")){let g=i.target.files&&i.target.files[0];if(!g)return;if(g.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let $=new FileReader;$.onload=()=>{i.target.files?.[0]===g&&(k.logo=String($.result||""),x(),e())},$.readAsDataURL(g)}}),A.addEventListener("click",async i=>{let g=i.target.closest("[data-vt-mode-btn]");if(g){k.mode=g.dataset.vtModeBtn,w="custom",x(),e();return}let $=i.target.closest("[data-vt-theme-btn]");if($){b=$.dataset.vtThemeBtn,t(),a("ViewerThemeMode",b);return}let E=i.target.closest("[data-vt-lang-btn]");if(E){o=E.dataset.vtLangBtn,t(),a("ViewerLangMode",o);return}let S=i.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(S){if(C)return;let O=S.hasAttribute("data-vt-logo-publish");if(!O&&k.logo){k.logo=null,A.querySelector("[data-vt-logo-input]").value="",x(),e();return}C=!0,n();try{let U={method:O?"POST":"DELETE"};if(O){let[M,H]=k.logo.split(","),z=M.slice(5,M.indexOf(";")),ae=Uint8Array.from(atob(H),se=>se.charCodeAt(0));U.body=new FormData,U.body.append("logo",new Blob([ae],{type:z}),"logo")}let q=await window.csrfFetch("/admin/logo",U),K=await q.json();if(!q.ok)throw new Error(K.error||ServerI18n.t("updateFailed"));h=O?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=O,k.logo=null,A.querySelector("[data-vt-logo-input]").value="",x(),window.showToast(ServerI18n.t(O?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(U){window.showToast(U.message||ServerI18n.t("updateFailed"),!1)}finally{C=!1,e()}return}let _=i.target.closest("[data-vt-device-btn]");if(_){A.querySelectorAll("[data-vt-device-btn]").forEach(O=>O.classList.toggle("is-active",O===_)),A.querySelector("[data-vt-frame]").dataset.device=_.dataset.vtDeviceBtn;return}let V=i.target.closest("[data-vt-action]");V&&V.dataset.vtAction==="reset"&&(k={...f[0],logo:null},w="default",x(),e())}),e()}document.addEventListener("click",function(A){let k=A.target.closest("[data-vt-jump]");if(!k)return;let h=k.dataset.vtJump;if(h){A.preventDefault();try{location.hash="#/"+h}catch{}}});function P(){let A=document.getElementById("settings-grid");if(!A||document.getElementById(m))return;A.insertAdjacentHTML("beforeend",T());let k=document.getElementById(m);k&&R(k)}document.addEventListener("admin-route-mount",({detail:A})=>{A.route==="viewer"&&P()})})()});var Mt=be(()=>{(function(){"use strict";let m="sec-system-overview";function y(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(P=>`
            <div class="admin-soh-kpi" data-m="${P.id}">
              <div class="admin-soh-kpi__label">${P.label}</div>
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
      </div>`}function f(P){let A=Math.floor(P/86400),k=Math.floor(P%86400/3600),h=Math.floor(P%3600/60);return A>0?`${A}d ${String(k).padStart(2,"0")}h ${String(h).padStart(2,"0")}m`:k>0?`${k}h ${String(h).padStart(2,"0")}m`:`${h}m ${String(P%60).padStart(2,"0")}s`}function T(P,A,k){let h=document.querySelector(`[data-m="${P}"]`);if(!h)return;let C=h.querySelector("[data-m-v]");C&&(C.textContent=A);let w=h.querySelector("[data-m-sub]");w&&(w.textContent=k||"")}function F(P){let A=document.querySelector("[data-soh-banner-dot]"),k=document.querySelector("[data-soh-banner-title]"),h=document.querySelector("[data-soh-chip]"),w=!(P.queue_size!=null&&P.queue_capacity!=null&&P.queue_size>=P.queue_capacity);h&&h.classList.toggle("is-warn",!w),A&&A.classList.toggle("is-warn",!w),k&&(k.textContent=w?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function D(){(async()=>{try{let k=await window.csrfFetch("/admin/metrics");if(!k.ok)return;let h=await k.json(),C=l=>Array.isArray(l)&&l.length?l[l.length-1]:null,w=h.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-h.server_started_at)):0;T("uptime",w>0?f(w):"\u2014","");let x=null;try{let l=await fetch("/admin/audience/stats",{credentials:"same-origin"});l.ok&&(x=(await l.json()).total_live)}catch{}let B=h.ws_clients??0;T("conn",String(B+(x||0)),x==null?ServerI18n.t("sohConnOverlaysOnly",{n:B}):ServerI18n.t("sohConnBreakdown",{overlays:B,viewers:x}));let W=C(h.mem_series||[]),I=h.mem_total_mb?(h.mem_total_mb/1024).toFixed(0):null;T("ram",W!=null?`${Number(W).toFixed(0)}%`:"\u2014",I?ServerI18n.t("sohMemorySub",{total:I}):"");let p=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";T("ver",`v${p}`,ServerI18n.t("sohVersionSub")),F(h)}catch{}})();let P=document.getElementById(m);if(!P)return;let A=()=>{let k=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";P.querySelectorAll("[data-soh-mode]").forEach(h=>{let C=h.dataset.sohMode===k;h.classList.toggle("is-active",C),h.setAttribute("aria-pressed",C?"true":"false")})};A(),document.addEventListener("admin:theme-mode",A),P.addEventListener("click",function(k){let h=k.target.closest("[data-soh-mode]");if(h){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(h.dataset.sohMode),A();return}let C=k.target.closest("[data-soh-action]");if(!(!C||C.disabled)){if(C.dataset.sohAction==="copy-url"){let w=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(w);return}if(C.dataset.sohAction==="show-qr"){let w=P.querySelector("[data-soh-qr]");if(!w)return;if(!w.hidden){w.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(x=>x.ok?x.json():Promise.reject(x)).then(x=>{N(P,x),w.innerHTML=x.svg,w.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),L(P)}function N(P,A){let k=P.querySelector("#sysoPublicUrl"),h=P.querySelector("[data-soh-urlwarn]");k&&A&&A.url&&(k.textContent=A.url),h&&(h.hidden=!(A&&A.source==="unavailable"),h.textContent=A&&A.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:A.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function L(P){fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():null).then(A=>{A&&N(P,A)}).catch(()=>{})}function R(){let P=document.getElementById("settings-grid");!P||document.getElementById(m)||(P.insertAdjacentHTML("beforeend",y()),window.ServerI18n.bindLanguageSelector(),D())}document.addEventListener("admin-route-applied",({detail:P})=>{P.route==="system"&&P.leaf==="overview"&&R()})})()});var Nt=be(()=>{(function(){"use strict";let m="sec-polls",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(D){return String(D).replace(/[&<>"']/g,function(N){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[N]})};function f(){return`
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
  `}function T(){let D=document.getElementById("sec-polls");if(!D)return;let N=D.querySelector("[data-poll-queue]"),L=D.querySelector("[data-poll-editor]"),R=D.querySelector("[data-poll-view-builder]"),P=D.querySelector("[data-poll-view-live]"),A=D.querySelector("[data-poll-view-results]"),k="danmu.adminPollQueue.v2";function h(){return"q_"+Math.random().toString(36).slice(2,8)}function C(){return"o_"+Math.random().toString(36).slice(2,6)}function w(X){return{id:C(),label:""}}function x(){return{id:h(),text:"",timer:90,image_url:"",server_q_id:"",options:[w("A"),w("B")]}}let B=null,W="builder",I=null,p=0,l=!1,v="danmu.poll.autoAdvance";function c(X){l=X;try{X?sessionStorage.setItem(v,t.pollId):sessionStorage.removeItem(v)}catch{}}let n=!1,s=null,d=[];try{let X=localStorage.getItem(k);if(X){let ne=JSON.parse(X);Array.isArray(ne)?d=ne:ne&&Array.isArray(ne.queue)&&(d=ne.queue)}}catch{}(!Array.isArray(d)||d.length===0)&&(d=[x()]),d.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let r=d[0].id,u="manual",b=null,o=null,t={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function a(){try{localStorage.setItem(k,JSON.stringify({queue:d,activeId:r,mode:u}))}catch{}}function e(X){return d.find(ne=>ne.id===X)}function i(X,ne){let oe=e(X);oe&&Object.assign(oe,ne)}function g(X,ne,oe){let de=X.slice(),[me]=de.splice(ne,1);return de.splice(oe,0,me),de}function $(){N.innerHTML="",d.forEach((X,ne)=>{let oe=document.createElement("div");oe.className="admin-poll-qrow",X.id===r&&oe.classList.add("is-active");let de=t.active&&t.currentIndex===ne;de&&oe.classList.add("is-running"),oe.dataset.qid=X.id,oe.draggable=!0;let me=!!X.image_url;oe.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${ne+1}</span>
            <div class="info">
              <div class="text">${y(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})} \xB7 ${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"} \xB7 ${me?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${de?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===r?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,N.appendChild(oe)})}function E(){let X=e(r)||d[0];if(!X){L.innerHTML="";return}let ne=d.indexOf(X);L.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${ne+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:ne+1})}</span>
            </div>
            <span class="progress">Q${ne+1} / ${d.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${y(X.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${X.image_url?`
              <img class="admin-poll-q-image-thumb" src="${y(X.image_url)}" alt="" />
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
            ${X.options.map((oe,de)=>`
              <div class="admin-poll-opt" data-oid="${oe.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+de)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${oe.id}" value="${y(oe.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+de)})}" maxlength="100" />
                ${X.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${oe.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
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
        `}function S(){B&&B.active?W="live":I?W="results":W="builder",D.dataset.pollView=W;let X=D.querySelector("#pollStatusDisplay");X&&(X.hidden=W!=="builder"),R.hidden=W!=="builder",P.hidden=W!=="live",A.hidden=W!=="results",$(),E(),ae(),W==="live"?q():W==="results"&&M(),W==="live"?_():V()}function _(){s||(s=setInterval(()=>{W!=="live"||!B||!B.active||K()},1e3))}function V(){s&&(clearInterval(s),s=null)}function O(X,ne){if(!X||!X.time_limit_seconds)return null;if(!ne)return X.time_limit_seconds;let oe=Date.now()/1e3-ne;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,oe)))}function U(X){if(X==null)return"\u221E";let ne=String(Math.floor(X/60)).padStart(2,"0"),oe=String(X%60).padStart(2,"0");return`${ne}:${oe}`}function q(){if(!B||!B.questions||B.questions.length===0){P.innerHTML="";return}let X=B.current_index>=0?B.current_index:0,ne=B.questions.length,oe=B.questions[X],de=O(oe,B.question_started_at??B.started_at),me=oe.time_limit_seconds||0,pe=me>0&&de!=null?Math.max(0,Math.min(1,de/me)):1,_e=me>0&&de!=null&&de<=Math.max(5,me*.15),Ae=oe.options.reduce((ye,Le)=>ye+(Le.count||0),0),ee=[...oe.options].sort((ye,Le)=>(Le.count||0)-(ye.count||0)),G=ee[0]?ee[0].count:0,J=B.questions[X+1],Z=110,te=Z/2-6,re=2*Math.PI*te,le=re*pe;P.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${y((B.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${X+1}</strong>`,total:ne})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${Z} ${Z}" width="56" height="56">
                      <circle cx="${Z/2}" cy="${Z/2}" r="${te}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${Z/2}" cy="${Z/2}" r="${te}" fill="none"
                        stroke="${_e?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${le} ${re}" stroke-linecap="round"
                        transform="rotate(-90 ${Z/2} ${Z/2})"
                        style="filter: drop-shadow(0 0 4px ${_e?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${_e?"is-low":""}" data-live-mmss>${de==null?ServerI18n.t("pollBuilderNoTimeLimit"):U(de)}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${y(oe.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${ee.map(ye=>{let Le=Ae>0?ye.count/Ae*100:0,xe=(ye.count||0)>0&&ye.count===G;return`
                    <div class="admin-polls-live-bar ${xe?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${y(ye.key)}</span>
                        <span class="lbl">${y(ye.text||"")}</span>
                        ${xe?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${Le.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:ye.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${Le.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ae}</strong>`})}</span>
                ${J?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${y(J.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${X>=ne-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${X+1}/${ne}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${B.questions.map((ye,Le)=>{let xe=Le<X?"done":Le===X?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${xe}">
                        <span class="idx">${xe==="done"?"\u2713":Le+1}</span>
                        <span class="t">${y(ye.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${xe==="active"?'<span class="dot"></span>':""}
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
        `}function K(){if(!B||!B.active)return;let X=B.current_index>=0?B.current_index:0,ne=B.questions[X];if(!ne)return;let oe=O(ne,B.question_started_at??B.started_at),de=ne.time_limit_seconds||0,me=P.querySelector("[data-live-mmss]"),pe=P.querySelector("[data-live-ring]");if(me&&(me.textContent=oe==null?ServerI18n.t("pollBuilderNoTimeLimit"):U(oe),me.classList.toggle("is-low",de>0&&oe!=null&&oe<=Math.max(5,de*.15))),pe&&de>0&&oe!=null){let _e=+pe.getAttribute("r"),Ae=2*Math.PI*_e,ee=Math.max(0,Math.min(1,oe/de));pe.setAttribute("stroke-dasharray",`${Ae*ee} ${Ae}`);let G=oe<=Math.max(5,de*.15);pe.setAttribute("stroke",G?"var(--hud-crimson)":"var(--color-primary)")}l&&de>0&&oe===0&&(X>=B.questions.length-1?Te():Ie())}function M(){let X=I;if(!X||!X.questions||X.questions.length===0){A.innerHTML="";return}let ne=X.questions.length,oe=Math.max(0,Math.min(p,ne-1)),de=X.questions[oe],me=de.options.reduce((le,ye)=>le+(ye.count||0),0),pe=[...de.options].sort((le,ye)=>(ye.count||0)-(le.count||0)),_e=pe[0]||{key:"-",text:"\u2014",count:0},Ae=pe.filter(le=>le.count>0&&le.count===_e.count),ee=pe[1],G=me>0?_e.count/me*100:0,J=ee?Math.max(0,_e.count-ee.count):_e.count,Z=X.started_at||0,te=X.ended_at||Date.now()/1e3,re=Math.max(0,Math.round(te-Z));A.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${ne>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${X.questions.map((le,ye)=>`
                    <button type="button" aria-pressed="${ye===oe}" class="${ye===oe?"is-active":""}" data-results-tab="${ye}">
                      Q${ye+1}<span class="t">${y((le.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${oe+1}/${ne} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:U(re),n:me})}</span>
                </div>
                <div class="text">${y(de.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ae.length===1?`<div class="badge">${y(_e.key)}</div>
                <div class="info">
                  <div class="lbl">${y(_e.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:_e.count})} \xB7 ${G.toFixed(1)}% ${ee?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:J}):""}</div>
                </div>
                <div class="pct">${G.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ae.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ae.length?`<div class="sub">${Ae.map(le=>y(le.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:me})}</span>
                </div>
                ${pe.map(le=>{let ye=me>0?le.count/me*100:0,Le=Ae.includes(le),xe=pe.findIndex(De=>De.count===le.count)+1;return`
                    <div class="admin-polls-results-bar ${Le?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${me?"#"+xe:"\u2014"}</span>
                        <span class="tag">${y(le.key)}</span>
                        <span class="lbl">${y(le.text||"")}</span>
                        <span class="pct">${ye.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:le.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${ye.toFixed(1)}%"></div></div>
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
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:de.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${de.time_limit_seconds?U(de.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${U(re)}</span></div>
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
        `}function H(X){let ne=[["question_index","question","option_key","option_text","count","percentage"]];return X.questions.forEach((oe,de)=>{let me=oe.options.reduce((pe,_e)=>pe+(_e.count||0),0);oe.options.forEach(pe=>{let _e=me>0?(pe.count/me*100).toFixed(1):"0";ne.push([de+1,oe.text,pe.key,pe.text,pe.count,_e])})}),ne.map(oe=>oe.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function z(X,ne,oe){let de=new Blob([oe],{type:ne}),me=document.createElement("a");me.href=URL.createObjectURL(de),me.download=X,document.body.appendChild(me),me.click(),setTimeout(()=>{URL.revokeObjectURL(me.href),me.remove()},0)}D.addEventListener("click",X=>{let ne=X.target.closest("[data-live-action]");if(ne){let pe=ne.dataset.liveAction;pe==="advance"?Ie():pe==="end"?Te():pe==="pause"&&(c(!1),q());return}let oe=X.target.closest("[data-live-toggle]");if(oe){c(!l),oe.classList.toggle("is-on",l),oe.setAttribute("aria-checked",String(l));return}let de=X.target.closest("[data-results-tab]");if(de){p=+de.dataset.resultsTab||0,M(),A.querySelector(`[data-results-tab="${p}"]`)?.focus({preventScroll:!0});return}let me=X.target.closest("[data-results-action]");if(me){let pe=me.dataset.resultsAction,_e=I;if(!_e)return;if(pe==="copy"){let Ae=_e.questions.map((ee,G)=>{let J=ee.options.reduce((te,re)=>te+(re.count||0),0),Z=ee.options.map(te=>{let re=J>0?(te.count/J*100).toFixed(1):"0.0";return`  ${te.key}. ${te.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:te.count})} (${re}%)`});return`Q${G+1}: ${ee.text}
${Z.join(`
`)}`}).join(`

`);(navigator.clipboard?.writeText(Ae)||Promise.resolve()).then(()=>showToast&&showToast(ServerI18n.t("pollBuilderToastResultsCopied"),!0)).catch(()=>showToast&&showToast(ServerI18n.t("pollBuilderToastCopyFailed"),!1))}else pe==="csv"?z(`poll_${(_e.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",H(_e)):pe==="json"?z(`poll_${(_e.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(_e,null,2)):pe==="reset"&&(I=null,p=0,S());return}}),N.addEventListener("dragstart",X=>{let ne=X.target.closest(".admin-poll-qrow");ne&&(b=ne.dataset.qid,ne.classList.add("is-dragging"))}),N.addEventListener("dragend",X=>{let ne=X.target.closest(".admin-poll-qrow");ne&&ne.classList.remove("is-dragging"),b=null,N.querySelectorAll(".is-drag-over").forEach(oe=>oe.classList.remove("is-drag-over"))}),N.addEventListener("dragover",X=>{X.preventDefault();let ne=X.target.closest(".admin-poll-qrow");!ne||!b||ne.dataset.qid===b||(N.querySelectorAll(".is-drag-over").forEach(oe=>oe.classList.remove("is-drag-over")),ne.classList.add("is-drag-over"))}),N.addEventListener("drop",X=>{X.preventDefault();let ne=X.target.closest(".admin-poll-qrow");if(!ne||!b)return;let oe=d.findIndex(me=>me.id===b),de=d.findIndex(me=>me.id===ne.dataset.qid);oe<0||de<0||oe===de||(d=g(d,oe,de),a(),S())}),N.addEventListener("click",X=>{let ne=X.target.closest(".admin-poll-qrow");ne&&(r=ne.dataset.qid,a(),S())}),L.addEventListener("input",X=>{let ne=e(r);if(ne){if(X.target.matches("[data-ed-text]")){ne.text=X.target.value,a(),$();return}if(X.target.matches("[data-ed-opt-text]")){let oe=X.target.dataset.edOptText,de=ne.options.find(me=>me.id===oe);de&&(de.label=X.target.value,a(),$())}}}),L.addEventListener("change",X=>{let ne=e(r);ne&&X.target.matches("[data-ed-timer]")&&(ne.timer=+X.target.value,a(),$())}),L.addEventListener("click",async X=>{let ne=e(r);if(!ne)return;let oe=X.target.closest("[data-ed-opt-remove]");if(oe){let me=oe.dataset.edOptRemove;ne.options.length>2&&(ne.options=ne.options.filter(pe=>pe.id!==me),a(),E(),$());return}if(X.target.closest("[data-ed-opt-add]")){ne.options.length<6&&(ne.options.push(w()),a(),E(),$());return}let de=X.target.closest("[data-ed-action]");if(de)if(de.dataset.edAction==="remove-q"){if(d.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=d.findIndex(_e=>_e.id===r);d=d.filter(_e=>_e.id!==r),r=d[Math.min(pe,d.length-1)].id,a(),S()}}else if(de.dataset.edAction==="upload-q-image"){let me=L.querySelector("[data-ed-q-image-input]");me&&me.click()}else de.dataset.edAction==="remove-q-image"&&(ne.image_url="",a(),E(),$())}),L.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let ne=X.target.files&&X.target.files[0];if(!ne)return;let oe=e(r);if(!oe)return;if(!t.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!oe.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(ne.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let de=new FormData;de.append("file",ne);try{let me=await csrfFetch(`/admin/poll/${encodeURIComponent(t.pollId)}/upload-image/${encodeURIComponent(oe.server_q_id)}`,{method:"POST",body:de}),pe=await me.json().catch(()=>({}));if(!me.ok)throw new Error(pe.error||"upload failed");oe.image_url=pe.image_url,a(),E(),$(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(me){showToast&&showToast(String(me.message||me),!1)}finally{X.target.value=""}}),L.addEventListener("dragstart",X=>{let ne=X.target.closest(".admin-poll-opt");ne&&(o=ne.dataset.oid,ne.classList.add("is-dragging"))}),L.addEventListener("dragend",X=>{L.querySelectorAll(".is-dragging, .is-drag-over").forEach(ne=>ne.classList.remove("is-dragging","is-drag-over")),o=null}),L.addEventListener("dragover",X=>{let ne=X.target.closest(".admin-poll-opt");!ne||!o||ne.dataset.oid===o||(X.preventDefault(),L.querySelectorAll(".is-drag-over").forEach(oe=>oe.classList.remove("is-drag-over")),ne.classList.add("is-drag-over"))}),L.addEventListener("drop",X=>{X.preventDefault();let ne=X.target.closest(".admin-poll-opt"),oe=e(r);if(!ne||!o||!oe)return;let de=oe.options.findIndex(pe=>pe.id===o),me=oe.options.findIndex(pe=>pe.id===ne.dataset.oid);de<0||me<0||de===me||(oe.options=g(oe.options,de,me),a(),E())}),D.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let pe=x();d.push(pe),r=pe.id,a(),S();return}let oe=X.target.closest("[data-poll-template]");if(oe){let pe=x(),_e=oe.dataset.pollTemplate,Ae=["A","B","C","D","E"],ee=G=>G.map((J,Z)=>{let te=w(Ae[Z]);return te.label=J,te});_e==="yesno"?(pe.text="",pe.options=ee([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):_e==="stars"?(pe.timer=60,pe.options=ee(["1","2","3","4","5"])):_e==="four"&&(pe.options=ee(["","","",""])),d.push(pe),r=pe.id,a(),S();return}let de=X.target.closest("[data-poll-mode]");de&&(u=de.dataset.pollMode,D.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===de)),a());let me=X.target.closest("[data-poll-session-action]");if(me){let pe=me.dataset.pollSessionAction;pe==="start"?ke():pe==="advance"?Ie():pe==="end"&&Te()}});function ae(){let X=D.querySelector("[data-poll-session]");if(!X)return;let ne=X.querySelector("[data-poll-session-status]"),oe=X.querySelector("[data-poll-session-action='start']"),de=X.querySelector("[data-poll-session-action='advance']"),me=X.querySelector("[data-poll-session-action='end']");if(!t.pollId||!t.active){ne.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,oe.hidden=!1,de.hidden=!0,me.hidden=!0;return}let pe=B?.questions.length??d.length,_e=t.currentIndex+1,Ae=t.currentIndex>=pe-1;ne.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${_e} / ${pe}</span>`,oe.hidden=!0,de.hidden=Ae,me.hidden=!1}function se(X,ne){t.pollId=X.poll_id,t.active=!0,t.currentIndex=X.current_index,B=X,I=null,c(ne),S(),he()}D.addEventListener("admin-poll-active",({detail:X})=>{if(n||t.active||I||!X.poll_id||!X.questions?.[X.current_index])return;let ne=!1;try{ne=sessionStorage.getItem(v)===X.poll_id}catch{}se(X,ne)});function ve(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:t.pollId})})}async function ke(){if(!n){n=!0;try{let X=d.map((_e,Ae)=>{let ee=(_e.text||"").trim(),G=_e.options.map(J=>(J.label||"").trim()).filter(Boolean);if(!ee)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ae+1}));if(G.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ae+1}));return{text:ee,options:G,time_limit_seconds:_e.timer&&_e.timer>0?_e.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let ne=(()=>{let _e=d.map(Ae=>Number(Ae.timer)||0).filter(Ae=>Ae>0);return _e.length?Math.round(_e.reduce((Ae,ee)=>Ae+ee,0)/_e.length):null})(),oe=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:u||"manual",default_duration_s:ne})}),de=await oe.json().catch(()=>({}));if(!oe.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrCreateFailed"));t.pollId=de.poll_id,(de.questions||[]).forEach((_e,Ae)=>{d[Ae]&&(d[Ae].server_q_id=_e.id)}),a();let me=await ve("start"),pe=await me.json().catch(()=>({}));if(!me.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));se(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{n=!1}}}async function Ie(){if(!n){n=!0;try{let X=await ve("advance"),ne=await X.json().catch(()=>({}));if(!X.ok)throw new Error(ne.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));t.currentIndex=ne.current_index,t.active=!!ne.active,B=ne,S(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:t.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{n=!1}}}async function Te(){if(!n){n=!0;try{let X=await ve("end"),ne=await X.json();if(!X.ok)throw new Error(ne.error||ServerI18n.t("pollBuilderErrEndFailed"));ne.questions&&(I=ne,p=Math.max(0,ne.current_index??0)),c(!1),t.active=!1,t.pollId="",t.currentIndex=-1,B=null,t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),S(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{n=!1}}}function he(){t.statusTimer&&clearInterval(t.statusTimer),t.statusTimer=setInterval(async()=>{if(t.pollId)try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let ne=await X.json();if(!t.active||n)return;if(ne.state==="idle"){clearInterval(t.statusTimer),t.statusTimer=null,c(!1),t.active=!1,t.pollId="",t.currentIndex=-1,B=null,S();return}if(ne.poll_id!==t.pollId||ne.current_index<t.currentIndex)return;t.active=!!ne.active,t.currentIndex=ne.current_index??-1;let oe=B,de=!!oe?.active;if(B=ne,ne.active||(c(!1),clearInterval(t.statusTimer),t.statusTimer=null,de&&ne.questions&&!I&&(I=ne,p=ne.current_index>=0?ne.current_index:0),B=null),W==="live"&&ne.active){if(oe?.current_index===ne.current_index&&oe?.total_votes===ne.total_votes)return;let me=P.contains(document.activeElement)?document.activeElement:null;q(),me?.dataset.liveToggle&&P.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),me?.dataset.liveAction&&P.querySelector(`[data-live-action="${me.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else S()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),V()}),S(),document.dispatchEvent(new Event("admin-poll-ready"))}function F(){let D=document.getElementById("settings-grid");!D||document.getElementById(m)||(D.insertAdjacentHTML("beforeend",f()),document.getElementById(m)&&T())}document.addEventListener("admin-panel-rendered",F),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&F()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()})})()});var Pt=be(()=>{(function(){"use strict";let T="sec-live-feed",F={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},D=[],N=[],L=!1,R="",P="all",A=0,k=0,h=null,C=null,w=null;function x(G){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(G):String(G??"").replace(/[&<>"']/g,function(J){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[J]})}function B(G,J){return G?G.length>J?G.slice(0,J)+"\u2026":G:""}function W(G){let J=new Date(G),Z=te=>String(te).padStart(2,"0");return`${Z(J.getHours())}:${Z(J.getMinutes())}:${Z(J.getSeconds())}`}function I(G){if(!R)return!0;let J=R.toLowerCase(),Z=G.data;return Z.text&&Z.text.toLowerCase().includes(J)||Z.nickname&&Z.nickname.toLowerCase().includes(J)||Z.fingerprint&&Z.fingerprint.toLowerCase().includes(J)||Z.layout&&Z.layout.toLowerCase().includes(J)}function p(G){return P==="muted"?!!G.muted:!0}function l(){P="all",document.querySelectorAll(".admin-live-feed-tab").forEach(G=>G.classList.toggle("is-active",G.dataset.tab==="all"))}function v(){R="",w&&(w.value=""),l()}function c(G,J){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let te;return G==="paused"?te=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:J||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):G==="no-result"?te=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:J||ServerI18n.t("lfNoMatchDesc")}):te=window.AdminEmpty.render("messages"),te.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),te.setAttribute("data-empty-kind","live-feed"),te}let Z=document.createElement("div");return Z.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",Z.setAttribute("data-empty-kind","live-feed"),Z.innerHTML=`<div class="admin-proto-placeholder-title">${x(G)}</div><div class="admin-proto-placeholder-body">${x(J||"")}</div>`,Z}function n(G){let J=G.data,Z=document.createElement("div");Z.className="admin-live-feed-row"+(G.muted?" is-muted":""),Z.dataset.id=G.id,Z.tabIndex=-1;let te=document.createElement("span");if(te.className="admin-live-feed-time",te.textContent=W(G.ts),Z.appendChild(te),(J.layout||"scroll").toLowerCase()!=="scroll"){let Ee=document.createElement("span");Ee.className="admin-ui-chip admin-live-feed-tag",Ee.textContent=J.layout,Z.appendChild(Ee)}let le=F[J.integration];if(le){let Ee=document.createElement("span");Ee.className="admin-ui-chip admin-live-feed-tag",Ee.textContent=le,Z.appendChild(Ee)}let ye=document.createElement("span");ye.className="admin-live-feed-text",ye.textContent=B(J.text||"",80),ye.title=J.text||"",Z.appendChild(ye);let Le=document.createElement("span");Le.className="admin-live-feed-identity",window.AdminIdentity&&Le.appendChild(AdminIdentity.render({nickname:J.nickname||"",fp:"",onNicknameClick:function(Ee){!Ee||!w||(w.value=Ee,w.dispatchEvent(new Event("input",{bubbles:!0})),w.focus())}})),Z.appendChild(Le);let xe=document.createElement("span");if(xe.className="admin-live-feed-actions is-hover-reveal",J.message_id){let Ee=document.createElement("button");Ee.type="button",Ee.className="admin-ui-chip admin-live-feed-action",Ee.textContent=ServerI18n.t("lfRecallBtn"),Ee.title=ServerI18n.t("lfRecallTitle"),Ee.addEventListener("click",Oe=>{Oe.stopPropagation(),d(G)}),xe.appendChild(Ee)}let De=document.createElement("button");if(De.type="button",De.className="admin-ui-chip is-danger admin-live-feed-action",De.textContent=ServerI18n.t("blockKeywordBtn"),De.title=ServerI18n.t("blockKeywordTitle"),De.addEventListener("click",Ee=>{Ee.stopPropagation(),r("keyword",J.text,G.id)}),xe.appendChild(De),J.fingerprint){let Ee=document.createElement("button");Ee.type="button",Ee.className="admin-ui-chip is-warn admin-live-feed-action",Ee.textContent=ServerI18n.t("blockFpBtn"),Ee.title=ServerI18n.t("blockFpTitle").replace("{fp}",J.fingerprint),Ee.addEventListener("click",Oe=>{Oe.stopPropagation(),r("fingerprint",J.fingerprint,G.id)}),xe.appendChild(Ee)}return Z.appendChild(xe),Z.classList.add("is-clickable"),Z.addEventListener("click",Ee=>{Ee.target.closest(".admin-live-feed-actions")||s(G)}),Z.addEventListener("keydown",Ee=>{Ee.key!=="Enter"||Ee.target.closest("button")||(Ee.preventDefault(),s(G))}),Z}function s(G){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(G)}async function d(G){let J=G&&G.data&&G.data.message_id;if(!J)return;let Z=await window.AdminModeration.recall(J);if(!Z.ok){console.error("[LiveFeed] Recall failed:",Z.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}G.recalled=!0;let te=u(G.id);te&&te.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function r(G,J,Z){if(!(!J||!await(G==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,J))){if(Z){let le=D.find(ye=>ye.id===Z);le&&(le.muted=!0)}else D.forEach(le=>{G==="keyword"&&le.data.text===J&&(le.muted=!0),G==="fingerprint"&&le.data.fingerprint===J&&(le.muted=!0)});t()}}function u(G){if(!h||!G)return null;let J=h.children;for(let Z=0;Z<J.length;Z++)if(J[Z].dataset&&J[Z].dataset.id===G)return J[Z];return null}function b(){let G=document.activeElement,J=G&&G.closest?G.closest(".admin-live-feed-row"):null;return J?J.dataset.id:null}function o(G){if(!G)return;let J=u(G);J&&document.activeElement!==J&&J.focus({preventScroll:!0})}function t(){if(!h)return;let G=b(),J=document.createDocumentFragment(),Z=D.filter(te=>I(te)&&p(te));for(let te=Z.length-1;te>=0;te--)J.appendChild(n(Z[te]));if(h.textContent="",J.childNodes.length===0){let te=L?c("paused"):D.length===0?c("empty"):c("no-result");h.appendChild(te)}else h.appendChild(J);i(),o(G)}function a(G){if(!h||!I(G)||!p(G))return null;let J=h.querySelector("[data-empty-kind='live-feed']");J&&J.remove();let Z=h.scrollTop<=8,te=n(G);if(Z)h.insertBefore(te,h.firstChild);else{let re=h.scrollHeight;h.insertBefore(te,h.firstChild),h.scrollTop+=h.scrollHeight-re,k+=1}return te}function e(){let G=D.length-200;if(G<=0)return;D.splice(0,G).forEach(Z=>{let te=u(Z.id);te&&te.remove()})}function i(){S(),_(),$()}function g(G,J){let Z={ts:typeof J=="number"&&J>0?J*1e3:Date.now(),data:G,id:G&&G.message_id?"m"+G.message_id:"e"+ ++A};if(G&&G.status==="blocked"&&(Z.muted=!0),L){N.push(Z),_(),$();return}D.push(Z),a(Z),e(),i()}function $(){let G=document.querySelector("[data-lf-jump]"),J=document.querySelector("[data-lf-jump-n]");if(!G||!J)return;let Z=N.length,te=Z>0?Z:k;te>0?(G.hidden=!1,J.textContent=String(te)):G.hidden=!0}function E(){L&&V(),k=0,h&&(h.scrollTop=0),$()}function S(){let G=document.querySelector("[data-lf-state]");G&&(G.className=L?"ui-status is-warning":"ui-status is-success",G.textContent=L?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function _(){let G=document.getElementById(T)||document,J=(Z,te)=>{let re=G.querySelector(Z);re&&(re.textContent=String(te))};J("[data-cnt-all]",D.length),J("[data-cnt-mut]",D.filter(Z=>Z.muted).length)}function V(){if(L=!L,h&&h.setAttribute("aria-live",L?"off":"polite"),C&&(C.textContent=L?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),C.classList.toggle("is-primary",L),C.classList.toggle("is-ghost",!L)),L)_(),$();else{for(let G of N)D.push(G);N=[],D.length>200&&D.splice(0,D.length-200),k=0,t()}}function O(){let G=document.getElementById("settings-grid");if(!G)return!1;let J=`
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
      </div>`;return G.insertAdjacentHTML("beforeend",J),!0}let U=!1,q=null,K=0,M=1500,H=15e3,z=null,ae=!1;async function se(){if(!ae){ae=!0;try{let G=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(K),{credentials:"same-origin"});if(!G.ok)return;let J=await G.json();if(Array.isArray(J.entries)){for(let Z of J.entries)if(!(!Z||!Z.data)){if(typeof Z.seq=="number"){if(Z.seq<=K)continue;K=Z.seq}g(Z.data,Z.ts)}}typeof J.next_since=="number"&&J.next_since>K&&(K=J.next_since)}catch{}finally{ae=!1}}}function ve(){let G=document.getElementById("admin-mobile-nav-root");return G&&getComputedStyle(G).display!=="none"}let ke=null,Ie=!1;function Te(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function he(G){let J=document.querySelector("[data-mn-badge='pending']");J&&(J.textContent!==String(G)&&(J.textContent=String(G)),J.toggleAttribute("hidden",G===0));let Z=document.getElementById(T);if(!Z)return;let te=Z.querySelector("[data-cnt-q]");te&&te.textContent!==String(G)&&(te.textContent=String(G));let re=Z.querySelector("[data-lf-pending-link]");re&&re.classList.toggle("has-pending",G>0)}async function X(){if(!(Ie||Te()||document.hidden||!(z||ve()))){Ie=!0;try{let G=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!G.ok)return;let J=await G.json(),Z=Array.isArray(J.pending)?J.pending.length:0;Te()||he(Z)}catch{}finally{Ie=!1}}}function ne(){if(U)return;U=!0;function G(){clearInterval(q),clearInterval(ke)}function J(){clearInterval(ke),!(document.hidden||!(z||ve()))&&(X(),ke=setInterval(X,z?5e3:8e3))}function Z(re=!1){G(),!document.hidden&&((z||re)&&se(),q=setInterval(se,z?M:H),J())}function te(re){if(z===re)return;let le=z===null;z=re,Z(le)}document.addEventListener("admin-route-applied",({detail:re})=>{te(re.route==="live"||re.route==="dashboard")}),queueMicrotask(()=>{z===null&&te(!0)}),document.addEventListener("visibilitychange",()=>Z()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",J),window.addEventListener("beforeunload",G)}function oe(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(T)&&O()&&(de(),t())}function de(){h=document.getElementById("liveFeedList"),C=document.getElementById("liveFeedPauseBtn"),w=document.getElementById("liveFeedSearch");let G=document.getElementById("liveFeedClearBtn"),J=document.querySelectorAll(".admin-live-feed-tab");C&&C.addEventListener("click",V),G&&G.addEventListener("click",()=>{D=[],N=[],k=0,t()});let Z=document.querySelector("[data-lf-jump-btn]");if(Z&&Z.addEventListener("click",E),h&&h.addEventListener("scroll",()=>{h.scrollTop<=8&&k>0&&(k=0,$())},{passive:!0}),J.forEach(te=>{te.addEventListener("click",()=>{J.forEach(re=>re.classList.remove("is-active")),te.classList.add("is-active"),P=te.dataset.tab||"all",t()})}),w){let te=null;w.addEventListener("input",()=>{clearTimeout(te),te=setTimeout(()=>{R=w.value.trim(),t()},200)})}ne()}function me(G){if(!("ontouchstart"in window))return;let J=0,Z=0,te=0,re=null,le=null,ye=!1;function Le(xe){if(xe.querySelector(".admin-live-feed-row__swipe-actions"))return;let De=xe.dataset.id,Ee=D.find(He=>He.id===De),Oe=!!(Ee&&Ee.data&&Ee.data.message_id),qe=document.createElement("div");qe.className="admin-live-feed-row__swipe-actions",qe.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Oe?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,qe.addEventListener("click",function(He){let Ue=He.target.closest("[data-swipe-act]");if(!Ue||Ue.disabled)return;let Be=xe.dataset.id,Me=D.find(Ke=>Ke.id===Be);if(!Me||!Me.data)return;let Pe=Ue.dataset.swipeAct;Pe==="ban"?Me.data.fingerprint&&r("fingerprint",Me.data.fingerprint,Be):Pe==="recall"&&d(Me),xe.classList.remove("is-swiped")}),xe.appendChild(qe)}G.addEventListener("touchstart",function(xe){let De=xe.target.closest(".admin-live-feed-row");De&&(xe.target.closest(".admin-live-feed-row__swipe-actions")||(re=De,ye=!1,J=xe.touches[0].clientX,Z=xe.touches[0].clientY,te=0))},{passive:!0}),G.addEventListener("touchmove",function(xe){if(!re||ye)return;let De=xe.touches[0],Ee=De.clientX-J,Oe=De.clientY-Z;if(Math.abs(Oe)>Math.abs(Ee)&&Math.abs(Oe)>12){ye=!0;return}if(te=Ee,Ee<-10){Le(re),le=re,re.classList.add("is-swiping");let qe=Math.max(-180,Ee);re.style.transform=`translateX(${qe}px)`}else Ee>10&&re.classList.contains("is-swiped")&&(re.style.transform="")},{passive:!0}),G.addEventListener("touchend",function(){re&&(re.classList.remove("is-swiping"),re.style.transform="",te<=-60?re.classList.add("is-swiped"):re.classList.remove("is-swiped"),re=null,le=null,te=0)},{passive:!0})}function pe(){return h?Array.from(h.querySelectorAll(".admin-live-feed-row")):[]}function _e(){let G=pe(),J=document.activeElement;for(let Z of G)if(Z===J||Z.contains(J))return Z;return null}function Ae(G){let J=pe();if(!J.length)return!1;let Z=_e(),te=Z?J.indexOf(Z)+G:G>0?0:J.length-1;return te=Math.max(0,Math.min(J.length-1,te)),J[te].focus(),J[te].scrollIntoView({block:"nearest"}),!0}function ee(G){let J=_e();if(!J)return!1;let Z=D.find(re=>re.id===J.dataset.id);if(!Z)return!1;let te=G==="keyword"?Z.data.text:Z.data.fingerprint;return te?(r(G,te,Z.id),!0):!1}window.AdminLiveFeed={updatePending:he,getEntries:function(){return D.slice()},isVisible:function(){return!!(h&&h.offsetParent!==null)},isPaused:function(){return L},moveFocus:Ae,blockFocused:ee,togglePause:function(){V()}},document.addEventListener("admin-panel-rendered",oe),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",oe):oe()})()});var Rt=be(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var m=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:s})=>{if(s.route!=="system"||s.leaf!=="integrations")return;let d=document.getElementById("settings-grid");d&&!document.getElementById("sec-plugins")&&y(d)});function y(s){let d=`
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
      `;s.insertAdjacentHTML("beforeend",d);let r=document.querySelector("[data-console-filters]");r&&r.addEventListener("click",b=>{let o=b.target.closest("[data-console-filter]");o&&(r.querySelectorAll("[data-console-filter]").forEach(t=>t.classList.toggle("is-active",t===o)),F=o.dataset.consoleFilter,P())}),document.getElementById("pluginsReloadBtn").addEventListener("click",n);let u=document.getElementById("sec-plugins");u.addEventListener("toggle",()=>{u.open&&h()}),k()}let f=0,T=0,F="all",D=[],N=80;function L(s){let d=(s||"INFO").toUpperCase();return d==="ERROR"?"is-error":d==="WARN"?"is-warn":d==="DEBUG"?"is-debug":"is-info"}function R(s){let d=new Date(s*1e3),r=u=>String(u).padStart(2,"0");return`${r(d.getHours())}:${r(d.getMinutes())}:${r(d.getSeconds())}`}function P(){let s=document.getElementById("pluginsConsoleBody");if(!s)return;let d=F==="all"?D:D.filter(r=>(r.level||"INFO").toUpperCase()===F);if(d.length===0){let r=F==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${F} lines yet \xB7 waiting\u2026`;s.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${r}</span>
          </div>`;return}s.innerHTML=d.map(r=>{let u=R(r.ts),b=(r.msg||"").replace(/[<>&"]/g,a=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[a]),o=(r.plugin||"\u2014").replace(/[<>&"]/g,a=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[a]),t=(r.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${u}</span>
          <span class="lv ${L(r.level)}">${t}</span>
          <span class="plg">${o}</span>
          <span class="msg">${b}</span>
        </div>`}).join("")}async function A(){try{let s=await fetch(`/admin/plugins/console?since=${f}`,{credentials:"same-origin"});if(!s.ok)return;let d=await s.json();if(!Array.isArray(d.events)||d.events.length===0)return;for(D.unshift(...d.events);D.length>N;)D.pop();f=d.latest_seq||f,P()}catch{}}function k(){T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:A}))}async function h(){let s=document.getElementById("pluginsList");if(s)try{let d=await csrfFetch("/admin/plugins/list");if(!d.ok)throw new Error(`HTTP ${d.status}`);let r=await d.json(),u=r.plugins||[];if(C(r.upload_allowed!==!1),u.length===0){s.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",w([]);return}s.innerHTML=u.map(x).join(""),v(s),w(u)}catch(d){console.error("Failed to load plugins:",d),s.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function C(s){let d=document.getElementById("pluginsUploadBtn");d&&(d.disabled=!s,d.toggleAttribute("data-upload-disabled",!s),d.textContent=ServerI18n.t(s?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),s?d.removeAttribute("title"):d.title="ALLOW_PLUGIN_UPLOAD")}function w(s){let d=s.length,r=s.filter(a=>a.enabled).length,u=d-r,b=s.map(a=>a.priority).filter(a=>typeof a=="number"),o=b.length?Math.round(b.reduce((a,e)=>a+e,0)/b.length):null,t=(a,e)=>{document.querySelectorAll(`[data-plugins-stat="${a}"]`).forEach(i=>{i.textContent=e})};t("loaded",d),t("running",r),t("paused",u),t("priority",o??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(a=>{a.textContent=d})}function x(s){let{name:d,version:r,description:u,priority:b,enabled:o,is_user:t,file:a}=s,e=`plugin-toggle-${d}`,i=I(b),g=l(b),$=W(s),E=t&&a?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${m(a)}"
            data-plugin-name="${m(d)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${m(d)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${m(d)}">
          <span class="admin-plugins-dot ${o?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${m(d)}</div>
            ${u?`<div class="desc">${m(u)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${r?"v"+m(r):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${i}">${b??"\u2014"}${g?" \xB7 "+g:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${p($)}">${$}</span>
          <div class="admin-plugins-toggle-cell">
            ${E}
            <label class="admin-plugins-switch" for="${e}">
              <input type="checkbox" id="${e}" role="switch"
                aria-checked="${!!o}" aria-label="Toggle plugin ${m(d)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${m(d)}"
                ${o?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function B(s,d){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:s}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:d}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let u=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:d})}),b=await u.json().catch(()=>({}));if(!u.ok){showToast(b.error||ServerI18n.t("pluginsToastRemoveFailed",{status:u.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:s}),!0),await h()}catch(u){showToast(ServerI18n.t("pluginsToastNetError",{msg:u.message||""}),!1)}}function W(s){let d=s.file||s.path||s.source||"";if(typeof d=="string"){if(d.endsWith(".py"))return"PY";if(d.endsWith(".js"))return"JS"}return(s.language||"PY").toUpperCase()}function I(s){return s==null?"is-muted":s<=10?"is-danger":s<=50?"is-warn":"is-cyan"}function p(s){return s==="JS"?"is-cyan":s==="PY"?"is-warn":"is-muted"}function l(s){return s==null?"":s<=10?"CRITICAL":s<=50?"HIGH":"NORMAL"}function v(s){s.querySelectorAll(".plugin-toggle").forEach(d=>{d.addEventListener("change",async function(){let r=this.dataset.pluginName,u=this.checked;await c(r,u,this)})}),s.querySelectorAll(".plugin-uninstall").forEach(d=>{d.addEventListener("click",function(){B(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function c(s,d,r){let u=d?"/admin/plugins/enable":"/admin/plugins/disable";try{let b=await csrfFetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:s})});if(!b.ok){let o=await b.json().catch(()=>({}));throw new Error(o.error||`HTTP ${b.status}`)}showToast(d?ServerI18n.t("pluginEnabled").replace("{name}",s):ServerI18n.t("pluginDisabled").replace("{name}",s),!0)}catch(b){console.error(`Failed to ${d?"enable":"disable"} plugin:`,b),showToast(b.message||ServerI18n.t("operationFailed"),!1),r&&(r.checked=!d)}}async function n(){let s=document.getElementById("pluginsReloadBtn");s&&(s.disabled=!0);try{let d=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!d.ok){let r=await d.json().catch(()=>({}));throw new Error(r.error||`HTTP ${d.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await h()}catch(d){console.error("Failed to reload plugins:",d),showToast(d.message||ServerI18n.t("reloadFailed"),!1)}finally{s&&(s.disabled=!1)}}})})()});var Ot=be(()=>{(function(){"use strict";let m=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},y={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},f=null,T=null;function F(){return f||(f=document.createElement("div"),f.className="admin-pu-backdrop",f.hidden=!0,f.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(f),f.addEventListener("click",n=>{(n.target.matches("[data-pu-close]")||n.target===f)&&c()}),f)}function D(n){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((d,r)=>{let u=r+1,b=u<n,t=b?"is-done":u===n?"is-active":"";return(r>0?`<span class="admin-pu-step-line ${b?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${t}">
          <span class="circle">${b?"\u2713":u}</span>
          <span class="label">${d}</span>
        </div>`}).join("")}function N(n,s){T.step=n;let d=f.querySelector("[data-pu-steps]");d&&(d.innerHTML=D(n));let r=f.querySelector("[data-pu-body]");r&&(r.innerHTML=s)}function L(n){let s=n==="error-type"?ServerI18n.t("pluginsUploadErrorType"):n==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):n==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):n==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),d=(n||"").startsWith("error")?"\u2715":n==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(n||"").startsWith("error")?"is-error":n==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${d}</div>
          <div class="admin-pu-dropzone-msg">${m(s)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function R(){let n=f.querySelector("[data-pu-dropzone]"),s=f.querySelector("[data-pu-file]"),d=f.querySelector("[data-pu-browse]");d&&d.addEventListener("click",()=>s&&s.click()),s&&s.addEventListener("change",()=>{s.files&&s.files[0]&&P(s.files[0])}),n&&(n.addEventListener("click",()=>s&&s.click()),n.addEventListener("dragover",r=>{r.preventDefault(),n.classList.add("is-over")}),n.addEventListener("dragleave",()=>n.classList.remove("is-over")),n.addEventListener("drop",r=>{r.preventDefault(),n.classList.remove("is-over");let u=r.dataTransfer&&r.dataTransfer.files;if(!(!u||u.length===0)){if(u.length>1){N(1,L("error-multi")),R();return}P(u[0])}}))}function P(n){if(!n.name.match(/\.py$/i)){N(1,L("error-type")),R();return}if(n.size>256*1024){N(1,L("error-size")),R();return}T.file=n,N(2,A(n.name)),k(n)}function A(n){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${m(n)}</div>
      </div>`}async function k(n){try{let s=new FormData;s.append("file",n);let d=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:s}),r=await d.json().catch(()=>({}));if(!d.ok&&!r.validation){window.showToast?.(r.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:d.status}),!1),N(1,L()),R();return}T.manifest=r.manifest||{},T.validation=r.validation||{},T.filename=r.filename||n.name,h(T)}catch(s){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:s.message||""}),!1),N(1,L()),R()}}function h(n){let s=n.manifest||{},d=n.validation||{},r="";if(!d.syntax_ok)r=C(d.syntax_err,n);else if(Object.keys(s).length===0)r=w(n);else{let u=(d.deps||[]).some(b=>b.status==="missing");r=W(s,d,n,u)}N(2,`<div class="admin-pu-step2">${r}</div>`),I()}function C(n,s){let d=n&&n.line?n.line:"?",r=n&&n.msg?n.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${d}</span>
        </div>
        <pre class="admin-pu-syntax-body">${m(`>>> ${s.filename}
${r}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function w(n){return`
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
      </footer>`}function x(n){return n==null?"is-muted":n<=10?"is-danger":n<=50?"is-warn":"is-cyan"}function B(n){if(n==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let s=x(n),d=n<=10?"CRITICAL":n<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${s}">${n} \xB7 ${d}</span>`}function W(n,s,d,r){let u=n.name||d.filename.replace(/\.(py|js)$/i,""),b=n.version?`v${m(n.version)}`:"\u2014",o=n.author?`@${m(n.author.replace(/^@/,""))}`:"\u2014",t=n.description||ServerI18n.t("pluginsUploadNoDescription"),a="PY",e="is-warn",i=Array.isArray(n.permissions)?n.permissions:[],g=Object.keys(y).map(V=>{let O=i.includes(V);return`
        <div class="admin-pu-perm-row ${O?"is-req":"is-not"}">
          <span class="dot">${O?"\u25CF":"\u25CB"}</span>
          <span class="key">${m(V)}</span>
          <span class="label">${m(ServerI18n.t(y[V]))}</span>
        </div>`}).join(""),$=s.deps||[],E=$.map(V=>{let O=V.status==="ok"?"is-ok":V.status==="warn"?"is-warn":"is-err",U=V.status==="ok"?"\u2713":V.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${O}">
          <span class="dot">${U}</span>
          <span class="name">${m(V.name)}</span>
          <span class="note">${m(V.note||"")}</span>
        </div>`}).join(""),S=s.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${m(u)}</span>`})}
      </div>`:"",_=$.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${E}</div>
      </section>`;return`
      ${S}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${m(u)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${b}</span>
          <span class="author">${o}</span>
          <span class="admin-ui-pill admin-pu-pill ${e}" style="margin-left:auto">${a}</span>
        </div>
        <div class="admin-pu-manifest-desc">${m(t)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${B(n.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${g}</div>
        </section>
        ${_}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${r?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${r?"disabled":""} data-pu-confirm>${r?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function I(){let n=f.querySelector("[data-pu-back]");n&&n.addEventListener("click",()=>{T.file=null,T.manifest=null,T.validation=null,N(1,L()),R()});let s=f.querySelector("[data-pu-confirm]");s&&s.addEventListener("click",()=>p());let d=f.querySelector("[data-pu-no-manifest-ack]");d&&s&&d.addEventListener("change",()=>{s.disabled=!d.checked})}function p(){let n=T.manifest||{},s=n.name||(T.filename||"").replace(/\.(py|js)$/i,""),d=n.version?`v${m(n.version)}`:"\u2014",r=Array.isArray(n.permissions)?n.permissions:[],u=r.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:r.map(t=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${m(t)}</span></div>`).join("");N(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${m(s)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${d}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${u}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${m(T.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:n.priority!=null?n.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let b=f.querySelector("[data-pu-install]");b&&b.addEventListener("click",l);let o=f.querySelector("[data-pu-back]");o&&o.addEventListener("click",()=>h(T))}async function l(){N(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let n=new FormData;n.append("file",T.file);let s=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:n}),d=await s.json().catch(()=>({}));if(!s.ok){window.showToast?.(d.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:s.status}),!1),h(T);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:d.name||T.filename}),!0),c();let r=document.getElementById("pluginsReloadBtn");r&&r.click()}catch(n){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:n.message||""}),!1),h(T)}}function v(){F(),T={step:1,file:null,manifest:null,validation:null,filename:null},N(1,L()),R(),f.hidden=!1,document.body.classList.add("admin-pu-open")}function c(){f&&(f.hidden=!0,document.body.classList.remove("admin-pu-open"),T=null)}window.AdminPluginUpload={open:v,close:c},document.addEventListener("click",n=>{let s=n.target.closest("#pluginsUploadBtn");s&&!s.disabled&&(n.preventDefault(),v())})})()});var qt=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let y="sec-webhooks",f=12e3,T=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function F(u,b){return u?u.length>b?u.slice(0,b)+"\u2026":u:""}function D(u){if(!u)return"\u2014";try{let b=new Date(u),o=Math.max(0,(Date.now()-b.getTime())/1e3);return o<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(o)}):o<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(o/60)}):o<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(o/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(o/86400)})}catch{return"\u2014"}}function N(u){if(!u)return"\u2014";try{return new URL(u).hostname}catch{return F(u,30)}}function L(u){return u==="active"?"is-success":u==="degraded"?"is-warn":"is-muted"}let R={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:T,eventCatalogLoaded:!1};function P(){let u=document.getElementById("settings-grid");!u||document.getElementById(y)||(u.insertAdjacentHTML("beforeend",`
      <details id="${y}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `),A())}function A(){let u=document.getElementById(y);if(!u)return;let b=document.getElementById("wh-register-form");b&&b.addEventListener("submit",async o=>{o.preventDefault();let t=document.getElementById("wh-url").value.trim();if(!t)return;let a=Array.from(b.querySelectorAll('input[name="wh-event"]:checked')).map($=>$.value);if(a.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let e=document.getElementById("wh-format").value,i=document.getElementById("wh-secret").value.trim(),g={url:t,events:a,format:e};i&&(g.secret=i);try{let $=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}),E=await $.json();$.ok&&E.hook_id?(showToast(ServerI18n.t("webhookRegistered")),b.reset(),B(),b.hidden=!0,await k()):showToast(E.error||ServerI18n.t("registrationFailed"),!1)}catch($){console.error("Webhook register error:",$),showToast(ServerI18n.t("registrationFailed"),!1)}}),u.addEventListener("click",o=>{if(o.target.closest("[data-wh-action='show-add']")){b&&(b.hidden=!1);return}if(o.target.closest("[data-wh-action='hide-add']")){b&&(b.hidden=!0);return}let e=o.target.closest("[data-wh-log-filter]");if(e){R.deliveryFilter=e.dataset.whLogFilter,u.querySelectorAll("[data-wh-log-filter]").forEach(O=>{O.classList.toggle("is-active",O.dataset.whLogFilter===R.deliveryFilter)}),v();return}let i=o.target.closest("[data-wh-action='test']");if(i){o.stopPropagation(),s(i.dataset.whHookId);return}let g=o.target.closest("[data-wh-action='settings']");if(g){o.stopPropagation(),c(g.dataset.whHookId);return}if(o.target.closest("[data-wh-action='close-detail']")){R.selectedHookId=null,n(),p();return}let E=o.target.closest("[data-wh-action='detail-ping']");if(E){s(E.dataset.whHookId);return}let S=o.target.closest("[data-wh-action='detail-toggle']");if(S){d(S.dataset.whHookId,S.dataset.whNextEnabled==="1");return}let _=o.target.closest("[data-wh-action='detail-delete']");if(_){r(_.dataset.whHookId);return}let V=o.target.closest("[data-wh-hook-row]");if(V&&!o.target.closest("button")){c(V.dataset.whHookId);return}}),R.stopPoll||(R.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(y)},intervalMs:f,tick:k}))}async function k(){await w(),await Promise.all([h(),C()]),W(),p(),v(),n()}async function h(){try{let b=await(await csrfFetch("/admin/webhooks/list")).json();R.hooks=Array.isArray(b.webhooks)?b.webhooks:[]}catch{R.hooks=[]}}async function C(){try{let u=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!u.ok)return;let b=await u.json();R.deliveries=Array.isArray(b.deliveries)?b.deliveries:[],R.stats=b.stats||null}catch{}}async function w(){if(!R.eventCatalogLoaded)try{let u=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(u.ok){let b=await u.json(),o=Array.isArray(b.events)?b.events:[];o.length&&(R.eventCatalog=o)}}catch{}finally{R.eventCatalogLoaded=!0,B()}}function x(u){let b=u&&u.slug?String(u.slug):"";if(u&&u.labelKey){let i=ServerI18n.t(u.labelKey);return{slug:b,label:i?i+" \xB7 "+b:b,title:i}}let o=u&&u.zh?String(u.zh):"",t=u&&u.en?String(u.en):"",a=window.ServerI18n&&ServerI18n.currentLang||"zh",e=(u&&u[a]?String(u[a]):"")||t||o;return{slug:b,label:e?e+" \xB7 "+b:b,title:o&&t?o+" \xB7 "+t:o||t}}function B(){let u=document.querySelector("[data-wh-register-events]");u&&(u.innerHTML=R.eventCatalog.map(function(b){let o=x(b);if(!o.slug)return"";let t=o.slug==="on_danmu"?" checked":"";return'<label title="'+m(o.title)+'"><input type="checkbox" name="wh-event" value="'+m(o.slug)+'"'+t+" /> "+m(o.label)+"</label>"}).join(""))}function W(){let u=document.querySelector("[data-wh-stats]");if(!u)return;let b=R.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};u.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${b.endpoints_enabled} / ${b.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${b.deliveries_24h.toLocaleString?b.deliveries_24h.toLocaleString():b.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${b.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${b.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:I()})}</div>
        <div class="v" style="color:${b.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${b.dropped_24h}</div>
      </div>`}function I(){return R.hooks.length&&R.hooks[0].retry_count||3}function p(){let u=document.getElementById("wh-list"),b=document.querySelector("[data-wh-count]");if(u){if(b&&(b.textContent=String(R.hooks.length)),R.hooks.length===0){u.innerHTML="";let o=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let t=document.getElementById("wh-register-form");t&&(t.hidden=!1),document.getElementById("wh-url")?.focus()}});o.dataset.emptyKind="webhooks",u.appendChild(o);return}u.innerHTML=R.hooks.map(l).join("")}}function l(u){let b=m(u.id||""),o=Number(u.success_count)||0,t=Number(u.fail_count)||0,a=o+t,e=a>0?Math.round(o/a*1e3)/10:100,i=u.enabled!==!1,g=Number(u.last_status)||null,$=i?g&&g>=400||u.last_error?"degraded":"active":"paused",E=$==="active"?"var(--hud-lime)":$==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",S=$==="active"?"ACTIVE":$==="degraded"?"DEGRADED":"PAUSED",_=R.selectedHookId===u.id?" is-selected":"",V=L($),O=(u.events||[]).map(function(q){return'<span class="admin-ui-pill admin-wh-evt-chip">'+m(q)+"</span>"}).join(""),U=u.last_error?'<div class="admin-wh-card-warn">\u26A0 '+m(F(u.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${_}" data-wh-hook-row data-wh-hook-id="${b}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${E};box-shadow:${i?"0 0 6px "+E:"none"}"></span>
          <span class="name">${m(N(u.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${V}">${S}</span>
          <span class="last">last \xB7 ${m(D(u.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${m(u.url)}</div>
        <div class="admin-wh-card-events">${O}</div>
        ${U}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${e}%;background:${E}"></div></div>
            <span class="pct" style="color:${E}">${e}%</span>
          </div>
          <span class="counter ok">\u2713 ${o.toLocaleString()}</span>
          <span class="counter ${t>0?"fail":"fail-zero"}">\u2717 ${t}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${b}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${b}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function v(){let u=document.getElementById("wh-log-list");if(!u)return;let b=R.deliveries.filter(function(o){return R.deliveryFilter==="all"?!0:R.deliveryFilter==="failed"?!o.ok:R.deliveryFilter==="2xx"?o.code&&o.code>=200&&o.code<300:R.deliveryFilter==="5xx"?o.code&&o.code>=500:!0});if(b.length===0){u.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}u.innerHTML=b.map(function(o){let t=o.ts?new Date(o.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",a=o.code?String(o.code):"\u2014",e=o.ok?"var(--hud-lime)":"var(--hud-crimson)",i=o.duration_ms?o.duration_ms>=1e3?(o.duration_ms/1e3).toFixed(1)+"s":o.duration_ms+"ms":"\u2014",g=o.ok?"var(--color-text-strong)":"var(--hud-amber)",$=m(N(o.hook_url||"")),E=(o.retries||0)===0?"\u2014":"\xD7"+o.retries,S=(o.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${o.dropped?" is-dropped":""}">
          <span class="time">${m(t)}</span>
          <span class="code" style="color:${e};border-color:${e}55;background:${e}15;">${a}</span>
          <span class="dur" style="color:${g}">${m(i)}</span>
          <span class="ep">${$}</span>
          <span class="evt">${m(o.event||"")}</span>
          <span class="retry" style="color:${S}">${E}</span>
        </div>`}).join("")}function c(u){R.selectedHookId=u,p(),n()}function n(){let u=document.querySelector("[data-wh-detail]");if(!u)return;let b=R.hooks.find(function($){return $.id===R.selectedHookId});if(!b){u.hidden=!0,u.innerHTML="";return}u.hidden=!1;let o=b.enabled!==!1,t=Number(b.last_status)||null,a=o?t&&t>=400||b.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",e=new Set(b.events||[]),i=R.eventCatalog.map(function($){let E=x($),S=e.has(E.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(S?"is-active is-on":"")+'" title="'+m(E.title)+'"><span aria-hidden="true">'+(S?"\u2713":"\u25CB")+"</span><span>"+m(E.label)+"</span></label>"}).join(""),g={event:b.events&&b.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:b.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};u.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+a+";box-shadow:0 0 6px "+a+'"></span><span class="name">'+m(N(b.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+i+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(b.retry_count!=null?b.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(b.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+m(JSON.stringify(g,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+m(b.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+m(b.id)+'" data-wh-next-enabled="'+(o?"0":"1")+'">'+(o?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+m(b.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function s(u){if(u)try{let b=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u})}),o=await b.json();b.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(o.error||ServerI18n.t("testFailed"),!1),setTimeout(k,1500)}catch(b){console.error("Webhook test error:",b),showToast(ServerI18n.t("testFailed"),!1)}}async function d(u,b){if(u)try{let o=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u,enabled:b})}),t=await o.json();if(!o.ok){showToast(t.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let a=R.hooks.find(function(e){return e.id===u});a&&(a.enabled=t.enabled),showToast(t.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),W(),p(),n()}catch(o){console.error("Webhook toggle error:",o),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function r(u){if(!(!u||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let o=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:u})}),t=await o.json();o.ok?(showToast(ServerI18n.t("webhookDeleted")),R.selectedHookId===u&&(R.selectedHookId=null),k()):showToast(t.error||ServerI18n.t("deleteFailed"),!1)}catch(o){console.error("Webhook delete error:",o),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="system"&&u.leaf==="integrations"&&P()})})()});var Ht=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let y="sec-sounds",f=null,T=[],F=[];async function D(){try{let l=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!l.ok)throw new Error(await l.text());let v=await l.json();T=v.sounds||[],F=v.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",T.length||"")}catch(l){console.error("Failed to fetch sounds:",l),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),T=[],F=[]}}async function N(l,v){let c=new FormData;c.append("file",l),c.append("name",v);let n=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:c}),s=await n.json();if(!n.ok)throw new Error(s.error||"Upload failed");return s}async function L(l){let v=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:l})}),c=await v.json();if(!v.ok)throw new Error(c.error||"Delete failed");return c}async function R(l){let v=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}),c=await v.json();if(!v.ok)throw new Error(c.error||"Failed to add rule");return c}async function P(l){let v=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:l})}),c=await v.json();if(!v.ok)throw new Error(c.error||"Failed to delete rule");return c}function A(){let l=document.getElementById("soundsList");if(l){if(T.length===0){l.innerHTML="";var v=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});v.dataset.emptyKind="sounds",v.style.gridColumn="1 / -1",l.appendChild(v);return}l.innerHTML=T.map(function(n){var s=m(n.name),d=Math.round((n.volume!=null?n.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+m(n.name)+'"><div class="name" title="'+s+'">'+s+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+m(n.name)+'" min="0" max="100" step="1" value="'+d+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+m(n.name)+'" style="min-width:32px;text-align:right">'+d+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+m(n.name)+'">'+m(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+m(n.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),l.querySelectorAll(".sound-play-btn").forEach(function(n){n.addEventListener("click",function(){var s=n.dataset.name,d=T.find(function(r){return r.name===s});d&&(f&&(f.pause(),f=null),f=new Audio(d.url),f.volume=.5,f.play().catch(function(r){console.warn("Audio preview failed:",r)}))})}),l.querySelectorAll(".sound-delete-btn").forEach(function(n){n.addEventListener("click",async function(){var s=n.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",s),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await L(s),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",s),!0),await D(),A(),h()}catch(r){window.showToast(r.message,!1)}})});var c={};l.querySelectorAll(".sound-volume-slider").forEach(function(n){var s=n.dataset.name,d=l.querySelector('.sound-volume-label[data-name="'+CSS.escape(s)+'"]');n.addEventListener("input",function(){d&&(d.textContent=n.value+"%"),clearTimeout(c[s]),c[s]=setTimeout(function(){k(s,Number(n.value)/100)},300)}),n.addEventListener("change",function(){clearTimeout(c[s]),k(s,Number(n.value)/100)})})}}async function k(l,v){try{var c=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(l)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:v})}),n=await c.json();if(!c.ok){window.showToast(n.error||"Volume update failed",!1);return}var s=T.find(function(d){return d.name===l});s&&(s.volume=v),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(v*100)}),!0)}catch(d){console.warn("[admin-sounds] volume save failed:",d),window.showToast("Network error",!1)}}function h(){let l=document.getElementById("ruleSoundName");if(!l)return;let v=l.value;if(l.innerHTML="",T.length===0){let c=document.createElement("option");c.value="",c.textContent=ServerI18n.t("noSoundsAvailable"),c.disabled=!0,l.appendChild(c);return}T.forEach(c=>{let n=document.createElement("option");n.value=c.name,n.textContent=c.name,l.appendChild(n)}),v&&[...l.options].some(c=>c.value===v)&&(l.value=v)}function C(){let l=document.getElementById("rulesList");if(l){if(F.length===0){l.innerHTML="";var v=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});v.dataset.emptyKind="sound-rules",l.appendChild(v);return}l.innerHTML=F.map(function(c){var n=c.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):c.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",c.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",c.trigger_value),s=Math.round((c.volume!=null?c.volume:1)*100),d=ServerI18n.t("soundDetailLine").replace("{sound}",c.sound_name).replace("{vol}",s).replace("{cd}",c.cooldown!=null?c.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+m(String(c.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+m(n)+'</div><div class="admin-sounds-rule-detail">'+m(d)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+m(String(c.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),l.querySelectorAll(".sound-rule-del-btn").forEach(function(c){c.addEventListener("click",async function(){try{await P(c.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await D(),C()}catch(n){window.showToast(n.message,!1)}})})}}function w(){let l=document.getElementById("soundUploadBtn");l&&l.addEventListener("click",async()=>{let v=document.getElementById("soundFileInput"),c=document.getElementById("soundNameInput"),n=v.files[0];if(!n){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let s=c.value.trim();if(!s){window.showToast(ServerI18n.t("enterSoundName"),!1);return}l.disabled=!0,l.textContent=ServerI18n.t("uploadingStatus");try{await N(n,s),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",s),!0),v.value="",c.value="",await D(),A(),h()}catch(d){window.showToast(d.message,!1)}finally{l.disabled=!1,l.textContent=ServerI18n.t("soundsUploadIdle")}})}function x(){let l=document.getElementById("addRuleBtn");l&&l.addEventListener("click",async()=>{let v=document.getElementById("ruleTriggerType").value,c=document.getElementById("ruleTriggerValue").value.trim(),n=document.getElementById("ruleSoundName").value,s=document.getElementById("ruleVolume"),d=document.getElementById("ruleCooldown");if(v!=="all"&&!c){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!n){window.showToast(ServerI18n.t("selectSound"),!1);return}let r=parseInt(s.value,10)/100,u=parseInt(d.value,10)||0,b={trigger_type:v,trigger_value:v==="all"?"":c,sound_name:n,volume:Math.max(0,Math.min(1,r)),cooldown:Math.max(0,u)};l.disabled=!0;try{await R(b),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await D(),C()}catch(o){window.showToast(o.message,!1)}finally{l.disabled=!1}})}function B(){let l=document.getElementById("ruleTriggerType"),v=document.getElementById("ruleTriggerValue");if(!l||!v)return;function c(){l.value==="all"?(v.disabled=!0,v.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),v.value=""):l.value==="keyword"?(v.disabled=!1,v.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):l.value==="effect"&&(v.disabled=!1,v.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}l.addEventListener("change",c),c()}function W(){let l=document.getElementById("ruleVolume"),v=document.getElementById("ruleVolumeLabel");!l||!v||l.addEventListener("input",()=>{v.textContent=l.value+"%"})}function I(){return`
      <div id="${y}" class="admin-sounds-page hud-page-stack lg:col-span-2" data-tpl="B">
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
    `}async function p(){let l=document.getElementById("assets-grid");if(!(!l||document.getElementById(y))){if(l.insertAdjacentHTML("beforeend",I()),window.AdminSkeletons){let v=document.getElementById("soundsList");v&&(v.innerHTML="",v.appendChild(window.AdminSkeletons.listRows({rows:3})));let c=document.getElementById("rulesList");c&&(c.innerHTML="",c.appendChild(window.AdminSkeletons.listRows({rows:3})))}await D(),A(),h(),C(),w(),x(),B(),W()}}document.addEventListener("admin-route-mount",({detail:l})=>{l.route==="assets"&&p()})})()});var jt=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let y=/^[a-zA-Z0-9_]{1,32}$/,f=".png,.gif,.webp",T="sec-emojis",F=[];function D(){return`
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
    `}function N(I){let p=":"+I.name+":",l=Number(I.used)||0,v=l>0?ServerI18n.t("emojisUsedCount",{n:l}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+P(I.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+P(I.url)+'" alt="'+P(p)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+m(p)+'</div><div class="admin-em-v4__tile-meta">'+m(v)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+P(p)+'" title="'+P(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+P(I.name)+'" title="'+P(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function L(I){let p=document.querySelector("[data-em-quota-label]"),l=document.querySelector("[data-em-quota-fill]");if(!p||!l)return;let v=I.length,c=100;p.textContent=ServerI18n.t("emojisQuotaUsed",{n:v,max:c}),l.style.width=Math.min(100,v/c*100)+"%"}function R(I){let p=document.querySelector("[data-em-preview-body]");if(!p)return;if(!I||I.length===0){p.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let v=I.slice(0,3).map(c=>`<span class="admin-em-v4__preview-pair"><code>:${m(c.name)}:</code> \u2192 <img src="${P(c.url)}" alt=":${P(c.name)}:" /></span>`);p.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:v.join(" \xB7 ")})}function P(I){return m(I)}function A(I){var p=document.getElementById("emojiGrid"),l=document.getElementById("emojiCount");p&&(!I||I.length===0?(window.AdminEmpty?(p.innerHTML="",p.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var v=document.getElementById("emojiFileInput");v&&v.click()}}))):p.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("noEmojisUploaded"))+"</div>",l&&(l.textContent="0")):(p.innerHTML=I.map(N).join(""),l&&(l.textContent=String(I.length))),L(F),R(F))}function k(){var I=document.getElementById("emojiGrid");if(I)if(window.AdminSkeletons){I.innerHTML="";for(var p=0;p<8;p++){var l=document.createElement("div");l.className="admin-em-v4__tile admin-em-v4__tile--skel";var v=document.createElement("div");v.className="admin-em-v4__tile-thumb";var c=document.createElement("div");c.className="admin-skel",c.style.width="100%",c.style.height="100%",v.appendChild(c),l.appendChild(v);var n=document.createElement("div");n.className="admin-skel admin-skel-bar",n.style.width="60%",n.style.height="8px",n.style.margin="6px auto",l.appendChild(n),I.appendChild(l)}}else I.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadingEmojis"))+"</div>"}async function h(){try{var I=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!I.ok)throw new Error("HTTP "+I.status);var p=await I.json();F=p.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",F.length||""),C()}catch(v){console.error("[admin-emojis] fetch failed:",v);var l=document.getElementById("emojiGrid");l&&(l.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function C(){var I=document.getElementById("emojiSearchInput"),p=(I&&I.value||"").trim().toLowerCase(),l=p?F.filter(function(v){return(v.name||"").toLowerCase().includes(p)}):F;A(l)}async function w(){var I=document.getElementById("emojiNameInput"),p=document.getElementById("emojiFileInput"),l=document.getElementById("emojiUploadBtn");if(!(!I||!p||!l)){var v=I.value.trim(),c=p.files&&p.files[0];if(!v){showToast(ServerI18n.t("emojiNameRequired"),!1),I.focus();return}if(!y.test(v)){showToast(ServerI18n.t("emojiNameInvalid"),!1),I.focus();return}if(!c){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var n=c.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(n)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}l.disabled=!0,l.textContent=ServerI18n.t("uploadingStatus");try{var s=new FormData;s.append("name",v),s.append("emojifile",c);var d=await csrfFetch("/admin/emojis/upload",{method:"POST",body:s}),r=await d.json();d.ok?(showToast(r.message||ServerI18n.t("emojiUploadFallback")),I.value="",p.value="",await h()):showToast(r.error||ServerI18n.t("uploadFailed"),!1)}catch(u){console.error("[admin-emojis] upload error:",u),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{l.disabled=!1,l.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function x(I){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",I),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var l=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:I})}),v=await l.json();l.ok?(showToast(v.message||ServerI18n.t("emojiDeleteFallback")),await h()):showToast(v.error||ServerI18n.t("deleteFailed"),!1)}catch(c){console.error("[admin-emojis] delete error:",c),showToast(ServerI18n.t("deleteNetworkError"),!1)}}async function B(I){try{await navigator.clipboard.writeText(I),showToast(ServerI18n.t("copiedLabel").replace("{label}",I))}catch{var p=document.createElement("textarea");p.value=I,p.style.position="fixed",p.style.opacity="0",document.body.appendChild(p),p.select(),document.execCommand("copy"),document.body.removeChild(p),showToast(ServerI18n.t("copiedLabel").replace("{label}",I))}}function W(){var I=document.getElementById("assets-grid");if(!(!I||document.getElementById(T))){I.insertAdjacentHTML("beforeend",D());var p=document.getElementById("emojiUploadBtn");p&&p.addEventListener("click",w);var l=document.getElementById("emojiNameInput");l&&l.addEventListener("keydown",function(d){d.key==="Enter"&&(d.preventDefault(),w())});var v=document.getElementById("emojiSearchInput");v&&v.addEventListener("input",C);var c=document.getElementById("emojiGrid");c&&c.addEventListener("click",function(d){var r=d.target.closest(".emoji-copy-btn");if(r){B(r.dataset.label);return}var u=d.target.closest(".emoji-delete-btn");u&&x(u.dataset.name)});var n=document.querySelector("[data-em-dropzone]"),s=document.getElementById("emojiFileInput");n&&s&&(["dragenter","dragover"].forEach(function(d){n.addEventListener(d,function(r){r.preventDefault(),n.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(d){n.addEventListener(d,function(r){r.preventDefault(),n.classList.remove("is-dragover")})}),n.addEventListener("drop",function(d){var r=d.dataTransfer&&d.dataTransfer.files&&d.dataTransfer.files[0];if(r){var u=new DataTransfer;u.items.add(r),s.files=u.files;var b=document.getElementById("emojiNameInput");if(b&&!b.value){var o=r.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");b.value=o.slice(0,32),b.focus()}n.classList.add("is-dropping"),setTimeout(function(){n.classList.remove("is-dropping")},1200)}})),k(),h()}}document.addEventListener("admin-route-mount",({detail:I})=>{I.route==="assets"&&W()})})()});var Ut=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml,y="sec-stickers",f=["png","gif","webp"],T=".gif,.png,.webp",F="__all__",D=[],N=[],L=F;function R(v){return m(v)}function P(){var v=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,c=v?`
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
      <div id="${y}" class="admin-stickers-page hud-page-stack lg:col-span-2" data-tpl="B">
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
            ${v?`<div class="admin-ui-card">${c}</div>`:""}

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
    `}function A(v){return v===F?D.length:D.filter(function(c){return c.pack_id===v}).length}function k(){var v=document.getElementById("stickerPackList");if(v){var c='<button type="button" class="admin-stickers-pack'+(L===F?" is-active":"")+'" data-pack="'+F+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+A(F)+"</span></button>";N.forEach(function(n){var s=n.enabled?"is-success":"is-muted",d="admin-stickers-pack"+(n.id===L?" is-active":""),r=n.id==="default",u=r?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+R(n.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+R(n.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+R(n.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+R(n.id)+'" title="'+(n.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(n.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+R(n.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";c+='<div class="'+d+'" data-pack="'+R(n.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+R(n.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+s+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+m(n.name)+'</span><span class="admin-stickers-pack-count">'+A(n.id)+"</span></button>"+u+"</div>"}),v.innerHTML=c}}function h(v){var c=":"+v.name+":";return'<div class="admin-stickers-tile"><img src="'+R(v.url)+'" alt="'+R(c)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+R(c)+'">'+m(c)+"</span>"+(N.length>1?"<label>"+m(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+R(v.name)+'">'+N.map(n=>'<option value="'+R(n.id)+'"'+(n.id===v.pack_id?" selected":"")+">"+m(n.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+R(c)+'" title="'+R(ServerI18n.t("copyToClipboard"))+'">'+m(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+R(v.name)+'" title="'+R(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function C(){var v=document.getElementById("stickerGrid"),c=document.getElementById("stickerCount");if(v){var n=document.getElementById("stickerSearchInput"),s=(n&&n.value||"").trim().toLowerCase(),d=D.filter(function(u){return!(L!==F&&u.pack_id!==L||s&&!(u.name||"").toLowerCase().includes(s))});if(d.length===0){v.innerHTML="";var r=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});r.dataset.emptyKind="stickers",r.style.gridColumn="1 / -1",v.appendChild(r),c&&(c.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}v.innerHTML=d.map(h).join(""),c&&(c.textContent=ServerI18n.t("stickersItemCount",{n:d.length}))}}async function w(){var v=document.getElementById("stickerGrid");if(v)try{var[c,n]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!c.ok)throw new Error("HTTP "+c.status);D=(await c.json()).stickers||[],N=n.ok?(await n.json()).packs||[]:[],L!==F&&!N.some(function(s){return s.id===L})&&(L=F),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",N.length?ServerI18n.t("tabCountPacks",{n:N.length}):""),k(),C()}catch(s){console.error("[admin-stickers] fetch failed:",s),v.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function x(v,c){if(v==="select"){L=c,k(),C();return}if(v==="rename"){var n=N.find(function($){return $.id===c}),s=prompt(ServerI18n.t("stickersPackNamePrompt"),n?n.name:"");if(!s)return;try{var d=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(c)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:s})}),r=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await w()):window.showToast(r.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(v==="toggle"){try{var u=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(c)+"/toggle",{method:"POST"});u.ok&&await w()}catch{}return}if(v==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var b=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(c),{method:"DELETE"}),o=await b.json();b.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),L===c&&(L=F),await w()):window.showToast(o.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(v==="up"||v==="down"){var t=N.slice().sort(function($,E){return($.order||0)-(E.order||0)}),a=t.findIndex(function($){return $.id===c});if(a<0)return;var e=v==="up"?a-1:a+1;if(e<0||e>=t.length)return;var i=t[a],g=t[e];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(i.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:g.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(g.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:i.order||0})})]),await w()}catch{}}}async function B(){var v=prompt(ServerI18n.t("stickersNewPackPrompt"));if(v)try{var c=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:v})}),n=await c.json();c.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),L=n.pack&&n.pack.id?n.pack.id:L,await w()):window.showToast(n.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function W(){var v=document.getElementById("stickerFileInput"),c=document.getElementById("stickerUploadBtn");if(!(!v||!c)){var n=v.files&&v.files[0];if(!n){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var s=n.name.split(".").pop().toLowerCase();if(f.indexOf(s)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}c.disabled=!0;var d=c.textContent;c.textContent=ServerI18n.t("uploadingStatus");try{var r=new FormData;r.append("file",n),L&&L!==F&&r.append("pack_id",L);var u=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:r}),b=await u.json();u.ok?(window.showToast(b.message||ServerI18n.t("stickerUploadFallback")),v.value="",await w()):window.showToast(b.error||ServerI18n.t("uploadFailed"),!1)}catch(o){console.error("[admin-stickers] upload error:",o),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{c.disabled=!1,c.textContent=d}}}async function I(v){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",v),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var n=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(v),{method:"DELETE"}),s=await n.json();n.ok?(window.showToast(s.message||ServerI18n.t("stickerDeleteFallback")),await w()):window.showToast(s.error||ServerI18n.t("deleteFailed"),!1)}catch(d){console.error("[admin-stickers] delete error:",d),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}async function p(v){try{await navigator.clipboard.writeText(v),window.showToast(ServerI18n.t("copiedLabel").replace("{label}",v))}catch{var c=document.createElement("textarea");c.value=v,c.style.position="fixed",c.style.opacity="0",document.body.appendChild(c),c.select(),document.execCommand("copy"),document.body.removeChild(c),window.showToast(ServerI18n.t("copiedLabel").replace("{label}",v))}}function l(){var v=document.getElementById("assets-grid");if(!(!v||document.getElementById(y))){v.insertAdjacentHTML("beforeend",P());var c=document.getElementById("stickerUploadBtn");c&&c.addEventListener("click",W);var n=document.getElementById("stickerPackAddBtn");n&&n.addEventListener("click",B);var s=document.getElementById("stickerSearchInput");s&&s.addEventListener("input",C);var d=document.getElementById("stickerPackList");d&&d.addEventListener("click",function(u){var b=u.target.closest("[data-pack-action]");if(!b){var o=u.target.closest("[data-pack]");o&&x("select",o.dataset.pack);return}var t=b.dataset.packAction,a=b.dataset.packId;t==="select"&&!a&&(a=b.closest("[data-pack]")&&b.closest("[data-pack]").dataset.pack),x(t,a)});var r=document.getElementById("stickerGrid");r&&(r.addEventListener("change",async u=>{let b=u.target.closest("[data-move-sticker]");if(!b||b.disabled)return;b.disabled=!0;let o=b.dataset.moveSticker;try{let t=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(o)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:b.value})});if(!t.ok)throw new Error((await t.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await w()}catch(t){b.value=D.find(a=>a.name===o)?.pack_id||"default",window.showToast(t.message||ServerI18n.t("updateFailed"),!1)}finally{b.disabled=!1}}),r.addEventListener("click",function(u){var b=u.target.closest(".sticker-copy-btn");if(b){p(b.dataset.label);return}var o=u.target.closest(".sticker-delete-btn");o&&I(o.dataset.name)})),w()}}document.addEventListener("admin-route-mount",({detail:v})=>{v.route==="assets"&&l()})})()});var Kt=be(()=>{(function(){"use strict";let m="sec-extensions-overview",y=window.AdminUtils.escapeHtml,f=15e3,T=[{id:"slido",name:"Slido Extension",version:"\u2014",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],F={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},D=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function N(p){let l=p&&!p.stale?p.report:null;if(!l&&p&&p.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!l)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(l.state==="error"){let v=D.includes(l.error)?l.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+v)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:l.sent||0,queued:l.queued||0,held:l.held||0,blocked:l.blocked||0,skipped:l.late_skipped||0})}}function L(){return`
      <div id="${m}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${T.map(R).join("")}
        </div>
      </div>`}function R(p){let l=p.status==="ready",v="is-cold",c=l?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,n=l&&p.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${p.install.steps.map(d=>{if(d.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${y(ServerI18n.t(d.labelKey))} \u2193</a></li>`;let r=d.showOrigin?` <code class="admin-ext-step-code">${y(window.location.origin)}</code>`:"";return`<li>${y(ServerI18n.t(d.labelKey))}${r}</li>`}).join("")}
          </ol>
        </div>`:"",s=p.hasFireTokenUI?`<div class="admin-ext-token" data-ext-token>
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
      <article class="admin-ext-card ${l?"is-ready":"is-soon"}" data-ext="${p.id}">
        <div class="admin-ext-head">
          <span class="admin-ext-status-dot ${v}" data-ext-dot></span>
          <div class="admin-ext-title">
            <div class="name">${y(p.name)}</div>
            ${l?`<span class="meta" data-ext-version>${y(p.version)}</span>`:""}
          </div>
          ${c}
        </div>
        <p class="admin-ext-desc">${y(ServerI18n.t(p.descKey))}</p>
        ${p.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${y(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${n}
        ${s}
      </article>`}async function P(){try{let p=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!p.ok)return;F.fireToken=await p.json(),x()}catch{}}async function A(){try{let p=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!p.ok)return;let l=await p.json();F.sources=Array.isArray(l.sources)?l.sources:[],B()}catch{}}async function k(){try{let p=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!p.ok)return;F.slidoStatus=await p.json(),W()}catch{}}function h(){A(),k()}async function C(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let v=await l.json();F.fireToken={enabled:v.enabled,prefix:v.prefix,has_token:!0,rotated_at:v.rotated_at},F.plainToken=v.token,x(),window.AdminUtils.copyText(v.token,ServerI18n.t("extToastTokenGenerated"))}catch(l){console.warn("[ext] regen failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function w(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);F.fireToken=await l.json(),F.plainToken=null,x(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(l){console.warn("[ext] revoke failed:",l),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function x(){let p=document.querySelector("[data-fire-token-display]"),l=document.querySelector('[data-fire-token-action="copy"]'),v=document.querySelector('[data-fire-token-action="regen"]'),c=document.querySelector('[data-fire-token-action="revoke"]');if(!p)return;let n=F.fireToken;F.plainToken?(p.textContent=F.plainToken,p.classList.add("is-plain")):n&&n.has_token?(p.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:n.prefix||""}),p.classList.remove("is-plain")):(p.textContent=ServerI18n.t("extTokenNotSetHint"),p.classList.remove("is-plain")),l&&(l.disabled=!F.plainToken),v&&(v.textContent=n&&n.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),c&&(c.disabled=!(n&&n.has_token))}function B(){let p=new Set(F.sources.map(l=>l.source));document.querySelectorAll(".admin-ext-card").forEach(l=>{let v=T.find(s=>s.id===l.dataset.ext);if(!v)return;let c=l.querySelector("[data-ext-dot]");if(!c)return;let n=v.sourceMatch&&p.has(v.sourceMatch);c.classList.toggle("is-live",!!n),c.classList.toggle("is-cold",!n)})}function W(){let p=document.querySelector("[data-slido-status]");if(!p)return;let l=N(F.slidoStatus);p.textContent!==l.text&&(p.textContent=l.text),p.classList.toggle("is-live",l.tone==="is-live"),p.classList.toggle("is-error",l.tone==="is-error");let v=F.slidoStatus&&F.slidoStatus.extension,c=p.closest(".admin-ext-card"),n=c&&c.querySelector("[data-ext-download-step]"),s=c&&c.querySelector("[data-ext-download]"),d=c&&c.querySelector("[data-ext-version]");v&&v.download_url&&v.version?(s&&s.getAttribute("href")!==v.download_url&&s.setAttribute("href",v.download_url),n&&n.hidden&&(n.hidden=!1),d&&d.textContent!=="v"+v.version&&(d.textContent="v"+v.version)):n&&!n.hidden&&(n.hidden=!0)}function I(){let p=document.getElementById("settings-grid");if(!p||document.getElementById(m))return;p.insertAdjacentHTML("beforeend",L());let l=document.getElementById(m);l&&l.addEventListener("click",v=>{let c=v.target.closest("[data-fire-token-action]");if(!c)return;let n=c.dataset.fireTokenAction;n==="regen"?C():n==="revoke"?w():n==="copy"&&F.plainToken&&window.AdminUtils.copyText(F.plainToken,ServerI18n.t("firetokenToastCopied"))}),P(),F.stopPoll||(F.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(m)},intervalMs:f,tick:h}))}window.AdminExtensions={slidoStatusView:N},document.addEventListener("admin-route-mount",({detail:p})=>{p.route==="system"&&p.leaf==="integrations"&&I()})})()});var Wt=be(()=>{(function(){"use strict";let m="sec-firetoken-overview",y=window.AdminUtils.escapeHtml,f=15e3,T={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function F(){return`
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
    `}async function D(){await Promise.all([N(),L(),R()])}async function N(){try{let p=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!p.ok)return;T.token=await p.json(),C()}catch{}}async function L(){try{let p=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!p.ok)return;let l=await p.json();T.usage24h=Array.isArray(l.usage_24h)?l.usage_24h:[],T.ceilingPerMin=Number(l.ceiling_per_min)||0;let v=document.querySelector("[data-ft-ceiling]");v&&(v.textContent=T.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:T.ceilingPerMin}):""),T.ips=Array.isArray(l.ips)?l.ips:[],x(),B(),w()}catch{}}async function R(){try{let p=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!p.ok)return;let l=await p.json();T.audit=Array.isArray(l.events)?l.events:[],W()}catch{}}async function P(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);let v=await l.json();T.token={enabled:v.enabled,prefix:v.prefix,has_token:!0,rotated_at:v.rotated_at,created_at:v.created_at||v.rotated_at},T.plainToken=v.token,C(),window.AdminUtils.copyText(v.token,ServerI18n.t("firetokenToastGenerated")),R()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function A(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let l=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!l.ok)throw new Error("HTTP "+l.status);T.token=await l.json(),T.plainToken=null,C(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),R()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function k(p){if(!p)return"\u2014";let l=Date.now()/1e3-p;return l<60?ServerI18n.t("firetokenJustNow"):l<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(l/60)}):l<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(l/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(l/86400)})}function h(p){if(!p)return"\u2014";try{return new Date(p*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function C(){let p=T.token,l=document.querySelector("[data-ft-token-display]"),v=document.querySelector("[data-ft-status]"),c=document.querySelector('[data-ft-action="copy"]'),n=document.querySelector('[data-ft-action="regen"]'),s=document.querySelector('[data-ft-action="revoke"]'),d=document.querySelector('[data-ft-stat="created"]'),r=document.querySelector('[data-ft-stat="rotated"]'),u=document.getElementById("adminFtCurl");if(l&&(T.plainToken?(l.textContent=T.plainToken,l.classList.add("is-plain")):p&&p.has_token?(l.textContent=(p.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",l.classList.remove("is-plain")):(l.textContent=ServerI18n.t("firetokenNotSetHint"),l.classList.remove("is-plain")),v&&(p&&p.enabled&&p.has_token?(v.textContent=ServerI18n.t("firetokenStatusHealthy"),v.className="admin-ft-status is-good"):p&&p.has_token?(v.textContent=ServerI18n.t("firetokenStatusDisabled"),v.className="admin-ft-status is-warn"):(v.textContent=ServerI18n.t("firetokenStatusUnset"),v.className="admin-ft-status is-muted")),c&&(c.disabled=!T.plainToken),s&&(s.disabled=!(p&&p.has_token)),n&&(n.textContent=p&&p.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),d&&(d.textContent=p?h(p.created_at):"\u2014"),r&&(r.textContent=p?k(p.rotated_at):"\u2014"),u)){let b=T.plainToken?T.plainToken:p&&p.prefix?p.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";u.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${b}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function w(){let p=T.usage24h.map(d=>Number(d)||0),l=p.reduce((d,r)=>d+r,0),v=p.length?Math.max(...p):0,c=document.querySelector('[data-ft-stat="hits"]'),n=document.querySelector('[data-ft-stat="peak"]'),s=document.querySelector("[data-ft-peak-meta]");c&&(c.textContent=l.toLocaleString()),n&&(n.textContent=v.toLocaleString()),s&&(s.textContent=ServerI18n.t("firetokenPeakMeta",{peak:v.toLocaleString()}))}function x(){let p=document.getElementById("adminFtChart24h");if(!p)return;let l=T.usage24h.map(s=>Number(s)||0);if(!l.length){p.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let v=Math.max(...l),c=(T.ceilingPerMin||0)*60,n=v>0?Math.min(100,c/Math.max(v,c)*100):100;p.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${l.map((s,d)=>{let r=v>0?Math.max(2,s/v*100):2;return`<div class="bar ${v>0&&s===v?"is-peak":""}" style="height:${r}%" title="${d.toString().padStart(2,"0")}:00 \u2014 ${s}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(s=>`<span>${String(s).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function B(){let p=document.getElementById("adminFtIps"),l=document.querySelector("[data-ft-ip-count]");if(!p)return;let v=T.ips||[];if(l&&(l.textContent=v.length?`${v.length} IP`:"\u2014"),!v.length){p.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let c=v[0]?.ip;p.innerHTML=v.map((n,s)=>{let d=s===0,r=n.source==="web"&&(n.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${d?"is-top":""}">
          <span class="ip">${y(n.ip||"?")}</span>
          ${d?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${r?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${y(n.source||"\u2014")}</span>
          <span class="cnt">${n.count||0} hits</span>
          <span class="when">${k(n.last_seen)}</span>
        </div>`}).join("")}function W(){let p=document.getElementById("adminFtAudit");if(!p)return;let l=T.audit||[];if(!l.length){p.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let v={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},c={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};p.innerHTML=l.map(n=>{let s=c[n.kind]||"is-info",d=v[n.kind]||n.kind,r=n.meta||{},u=r.prefix?` \xB7 prefix=${y(r.prefix)}`:r.enabled!=null?` \xB7 enabled=${r.enabled}`:"";return`
        <div class="admin-ft-audit-row ${s}">
          <span class="ts">${h(n.ts)}</span>
          <span class="kind">${y(d)}</span>
          <span class="detail">${u}</span>
        </div>`}).join("")}function I(){let p=document.getElementById("settings-grid");if(!p||document.getElementById(m))return;p.insertAdjacentHTML("beforeend",F());let l=document.getElementById(m);l&&l.addEventListener("click",v=>{let c=v.target.closest("[data-ft-action]");if(!c)return;let n=c.dataset.ftAction;n==="regen"?P():n==="revoke"?A():n==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))}),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:f,tick:D}))}document.addEventListener("admin-route-mount",({detail:p})=>{p.route==="system"&&p.leaf==="firetoken"&&I()})})()});var Gt=be(()=>{(function(){"use strict";let m="sec-about-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(I){return String(I).replace(/[&<>"']/g,function(p){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[p]})},f="Danmu Fire",T="https://github.com/guan4tou2/danmu-desktop",F=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],D=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],N="danmu.about.lastUpdateCheck",L={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function R(){return`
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
                <span class="v" style="grid-column: span 2" data-about-admin-url>${y(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${T}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${F.slice(0,4).map(I=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${y(I.v)}</span>
                  ${I.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${y(I.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${I.notes.slice(0,3).map(p=>`
                    <div class="admin-about-cl-row">
                      <span class="tag tag-${y(p.t)}">${y(p.t.toUpperCase())}</span>
                      <span class="msg">${y(p.l)}</span>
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
              ${D.slice(0,6).map(I=>`
                <div class="admin-about-oss-row">
                  <span class="n">${y(I.n)}</span>
                  <span class="v">${y(I.v)}</span>
                  <span class="l">${y(I.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function P(I){if(!I||I<0)return"\u2014";let p=Math.floor(I/86400),l=Math.floor(I%86400/3600),v=Math.floor(I%3600/60);return p>0?`${p}d ${l}h`:l>0?`${l}h ${v}m`:`${v}m`}function A(){let I=document.querySelector("[data-about-tag]"),p=document.querySelector("[data-about-build]"),l=document.querySelector("[data-about-uptime]"),v=document.querySelector("[data-about-update]"),c=document.querySelector("[data-about-checked]"),n=document.querySelector("[data-about-env]"),s=document.querySelector("[data-about-ws-path]");if(I&&(I.textContent=`v${L.appVersion}`),p){let d=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";p.textContent=`BUILD \xB7 ${d} \xB7 stable channel`,n&&(n.textContent=d)}if(l){let d=L.serverStartedAt?L.serverTime-L.serverStartedAt:0;l.textContent=P(d)}if(v&&(L.isLatest===!0?v.textContent=ServerI18n.t("aboutIsLatestYes"):L.isLatest===!1?v.textContent=ServerI18n.t("aboutHasNewVersion",{v:L.latestVersion||""}):v.textContent="\u2014",v.style.color=L.isLatest===!0?"var(--hud-lime)":L.isLatest===!1?"var(--hud-amber)":""),c&&(c.textContent=L.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:k(L.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),s){let d=window.DANMU_CONFIG||{};s.textContent=d.wsPath||"/ws"}}function k(I){let p=Number(I)||0;if(!p)return"\u2014";let l=String(p).length>12?p:p*1e3,v=(Date.now()-l)/1e3;return v<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(v)}):v<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(v/60)}):v<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(v/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(v/86400)})}function h(I,p){let l=s=>String(s||"").replace(/^v/i,"").split("-")[0].split(".").map(function(d){return parseInt(d,10)||0}),v=l(I),c=l(p),n=Math.max(v.length,c.length);for(let s=0;s<n;s++){let d=v[s]||0,r=c[s]||0;if(d>r)return!0;if(d<r)return!1}return!1}async function C({silent:I}={}){I||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let p=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!p.ok)throw new Error("HTTP "+p.status);let v=((await p.json()).tag_name||"").replace(/^v/i,"");L.latestVersion=v,L.lastCheckedAt=Date.now(),L.isLatest=!h(v,L.appVersion);try{localStorage.setItem(N,JSON.stringify({ts:L.lastCheckedAt,latest:v,isLatest:L.isLatest}))}catch{}A(),I||window.showToast&&window.showToast(L.isLatest?ServerI18n.t("aboutToastLatest",{v:L.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:v}),!0)}catch(p){I||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:p.message||""}),!1)}}function w(){try{let I=localStorage.getItem(N);if(!I)return;let p=JSON.parse(I);L.latestVersion=p.latest,L.lastCheckedAt=Number(p.ts)||0,L.isLatest=!!p.isLatest}catch{}}async function x(){try{let I=await fetch("/admin/metrics",{credentials:"same-origin"});if(!I.ok)return;let p=await I.json();L.serverStartedAt=Number(p.server_started_at)||0,L.serverTime=Number(p.server_time)||Date.now()/1e3,A()}catch{}}function B(){let I=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",p=L.serverStartedAt?L.serverTime-L.serverStartedAt:0,l=(navigator.userAgent||"").slice(0,200),v=[`${f} v${L.appVersion}`,`Channel: ${I}`,`Uptime: ${P(p)}`,`User-Agent: ${l}`,`URL: ${location.origin}`].join(`
`);navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(v).then(()=>{window.showToast&&window.showToast(ServerI18n.t("aboutToastCopied"),!0)}).catch(()=>{window.showToast&&window.showToast(ServerI18n.t("aboutToastCopyDenied"),!1)}):window.showToast&&window.showToast(ServerI18n.t("aboutToastNoClipboard"),!1)}function W(){let I=document.getElementById("settings-grid");if(!I||document.getElementById(m))return;I.insertAdjacentHTML("beforeend",R()),L.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",w(),A();let p=document.getElementById(m);p&&p.addEventListener("click",function(l){let v=l.target.closest("[data-about-action]");if(!v)return;let c=v.dataset.aboutAction;c==="copy"?B():c==="check-update"?C({silent:!1}):c==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():c==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",W),W(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:x}))})})()});var Vt=be(()=>{(function(){"use strict";let m="admin-setup-wizard-root",y="danmu.setupWizard.completed",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},T=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],F=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function D(o){return o?o.label?o.label:o.labelKey?ServerI18n.t(o.labelKey):o.name||o.id||"\u2014":"\u2014"}function N(o){return o?o.descriptionKey?ServerI18n.t(o.descriptionKey):o.description||"":""}let L={open:!1,step:0,themes:F.slice(),activeTheme:F[0].name,selectedTheme:F[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function R(){L.publicUrl||(L.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{if(!o||!o.url)return;let t=o.url+"/",a="";o.source==="unavailable"&&(a=o.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:o.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(t===L.publicUrl&&a===L.publicUrlWarning)&&(L.publicUrl=t,L.publicUrlWarning=a,L.open&&w())}).catch(()=>{})}function P(){let o=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";o==="setup"&&!L.open?k():o!=="setup"&&L.open&&h({silent:!0})}let A;function k(){L.open||(A=document.activeElement),L.open=!0,L.step=0,R(),document.body.dataset.setupWizardOpen="1",document.getElementById(m)||(document.body.insertAdjacentHTML("beforeend",C()),c()),s(),B(),w(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function h(o){let t=o&&o.silent;L.open=!1,document.body.dataset.setupWizardOpen="";let a=document.getElementById(m);if(a&&a.remove(),A?.isConnected&&A.focus({preventScroll:!0}),A=null,!t&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/dashboard")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function C(){return`
      <div id="${m}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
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
            ${T.map(function(o,t){return`
                <div class="admin-setup-step" data-step-index="${t}">
                  <span class="bullet">${t+1}</span>
                  <span class="lbl">${f(ServerI18n.t(o.labelKey))}</span>
                </div>
                ${t<T.length-1?'<span class="admin-setup-step-sep"></span>':""}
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
      </div>`}function w(){let o=document.getElementById(m);if(!o)return;o.querySelectorAll(".admin-setup-step").forEach(function(S,_){S.classList.toggle("is-done",_<L.step),S.classList.toggle("is-active",_===L.step),_===L.step?S.setAttribute("aria-current","step"):S.removeAttribute("aria-current")}),o.querySelectorAll(".admin-setup-step-sep").forEach(function(S,_){S.classList.toggle("is-done",_<L.step)});let t=o.querySelector("[data-setup-meta]");t&&(t.textContent=ServerI18n.t("setupWizardStepMeta",{current:L.step+1,total:T.length}));let a=o.querySelector('[data-setup-action="prev"]');a&&(a.disabled=L.step===0);let e=o.querySelector('[data-setup-action="next"]');if(e){let S=T[L.step].id;e.textContent=ServerI18n.t("setupWizardNext")}let i=o.querySelector("[data-setup-foot]");i&&(i.hidden=T[L.step].id==="done");let g=o.querySelector("[data-setup-content]");if(!g)return;let $=T[L.step].id,E=g.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");$==="server"?g.innerHTML=x():$==="moderation"?g.innerHTML=W():$==="theme"?g.innerHTML=l():g.innerHTML=v(),n($),E&&g.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),$==="done"&&g.querySelector("[data-setup-complete-cta]")?.focus()}function x(){let o=L.readiness,t=o?Number(o.overlay_count)||0:null,a=t!==null&&t>0,i=[{ok:!L.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:L.publicUrlWarning||L.publicUrl},{ok:a,unknown:t===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:a?ServerI18n.t("setupWizardReadyDisplayOk",{n:t}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(L.activeTheme||L.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:D(L.themes.filter(function(g){return(g.name||g.id)===(L.selectedTheme||L.activeTheme)})[0]||L.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(g){let $=g.unknown?"is-unknown":g.ok?"is-done":"is-pending",E=g.unknown?"?":g.ok?"\u2713":"!",S='<span class="admin-setup-ready-title">'+f(g.title)+'</span><span class="admin-setup-ready-value">'+f(g.value||"")+"</span>",_=g.goto?'<a class="admin-setup-ready-go" href="'+g.goto+'" data-setup-goto="'+g.goto+'">'+f(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+$+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+E+"</span>"+S+_+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${f(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${f(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${i}</div>
      </div>`}async function B(){try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);let t=await o.json();L.readiness={overlay_count:Number(t.overlay_count)||0,mode:t.mode||""}}catch{L.readiness=null}L.open&&T[L.step].id==="server"&&w()}function W(){let o=L.moderationRules.map(function(t){return`
        <a class="admin-setup-mod-row" href="#/${t.route}" data-setup-goto="#/${t.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${f(ServerI18n.t(t.labelKey))}</span>
            <span class="admin-setup-mod-desc">${f(ServerI18n.t(t.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${f(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${f(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${f(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${o}</div>
      </div>`}let I=["default","neon","retro","cinema"];function p(){let o={};return(L.themes||[]).forEach(function(t){o[t.name||t.id]=t}),I.map(function(t){let a=F.filter(function(i){return i.name===t})[0],e=o[t];return a?{name:t,label:e&&e.label,labelKey:a.labelKey,descriptionKey:a.descriptionKey,colors:a.colors}:e}).filter(Boolean)}function l(){let o=p();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${o.map(function(t){let a=t.name||t.id||"",e=(L.selectedTheme||L.activeTheme)===a,i=(t.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${e?" is-selected":""}" aria-pressed="${e}" data-setup-theme="${f(a)}">
                ${e?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${i.map(function(g,$){let E=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${f(g)};font-size:${10+$*2}px;text-shadow:0 0 6px ${f(g)}66;">${E[$]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${f(D(t))}</div>
                <div class="admin-setup-theme-sub">${f(N(t))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function v(){let o=(function(){for(let t=0;t<L.themes.length;t+=1){let a=L.themes[t];if((a.name||a.id)===(L.selectedTheme||L.activeTheme))return D(a)}return L.selectedTheme||L.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${f(L.publicUrlWarning||L.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${f(o)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${f(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${f(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function c(){let o=document.getElementById(m);o&&(o.addEventListener("keydown",function(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),h();return}if(t.key!=="Tab")return;let a=[...o.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(g=>g.getClientRects().length&&g.tabIndex>=0),e=a[0],i=a[a.length-1];(t.shiftKey&&t.target===e||!t.shiftKey&&t.target===i)&&(t.preventDefault(),(t.shiftKey?i:e).focus())}),o.addEventListener("click",function(t){if(t.target===o){h();return}let a=t.target.closest("[data-setup-action]");if(a){if(a.dataset.setupAction==="close"){h();return}if(a.dataset.setupAction==="prev"&&L.step>0){L.step-=1,w();return}a.dataset.setupAction==="next"&&r()}}))}function n(o){let t=document.getElementById(m);if(t){if(o==="moderation"||o==="done"||o==="server"){if(t.querySelectorAll("[data-setup-goto]").forEach(function(a){a.addEventListener("click",function(){h();let e=a.dataset.setupGoto;e&&(window.location.hash=e)})}),o==="done"){let a=t.querySelector("[data-setup-complete-cta]");a&&a.addEventListener("click",u)}return}if(o==="theme"){t.querySelectorAll("[data-setup-theme]").forEach(function(a){a.addEventListener("click",function(){L.selectedTheme=a.dataset.setupTheme||L.selectedTheme,w()})});return}}}async function s(){try{let o=await fetch("/admin/themes",{credentials:"same-origin"});if(!o.ok)return;let t=await o.json(),a=Array.isArray(t.themes)?t.themes:[];if(!a.length)return;L.themes=a.map(function(e){return{name:e.name||e.id||"",label:e.label||e.display_name||e.name||"",description:e.description||"",colors:e.preview_colors||e.colors||e.palette||F[0].colors}}),L.activeTheme=t.active||L.themes[0]&&L.themes[0].name||L.activeTheme,L.selectedTheme||(L.selectedTheme=L.activeTheme),L.open&&T[L.step].id==="theme"&&w()}catch{}}async function d(){if(!L.selectedTheme||L.selectedTheme===L.activeTheme)return!0;try{let o=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:L.selectedTheme})});if(!o.ok)throw new Error("HTTP "+o.status);return L.activeTheme=L.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function r(){if(!(T[L.step].id==="theme"&&!await d())){if(L.step<T.length-1){L.step+=1,w();return}u()}}function u(){try{localStorage.setItem(y,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),h()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}k()},close:function(){h()},isCompleted:function(){try{return!!localStorage.getItem(y)}catch{return!1}},__setCapabilityForTest:function(){}};function b(){window.addEventListener("hashchange",P),P()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&b()})})()});var zt=be(()=>{(function(){"use strict";let m="sec-poll-deepdive-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(w){return String(w).replace(/[&<>"']/g,function(x){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]})},f=null;function T(){return`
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
      </div>`}function F(w){if(w.innerHTML="",!window.AdminEmpty){w.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let x=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});x.classList.add("lg:col-span-2"),x.dataset.emptyKind="poll-deepdive",w.appendChild(x)}let D=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function N(w){return w?new Date(w*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function L(w){if(!w||w.length<2)return"";let x=Math.max.apply(null,w.map(function(l){return l.n}).concat([1])),B=100,W=32,I=B/(w.length-1),p=w.map(function(l,v){let c=(v*I).toFixed(2),n=(W-l.n/x*(W-2)-1).toFixed(2);return c+","+n});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+B+" "+W+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+p.join(" ")+'" /></svg>'}function R(w){let x=w.state||(w.active?"active":"ended"),B=w.question||"\u2014",W=Array.isArray(w.options)?w.options:[],I=function(o){return Number(o.votes!=null?o.votes:o.count)||0},p=W.reduce(function(o,t){return o+I(t)},0),l=x==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:N(w.ended_at)}),v=(function(){let o=Number(w.started_at)||0;if(!o)return"\u2014";let t=x==="active"?Date.now()/1e3:Number(w.ended_at)||o,a=Math.max(0,Math.floor(t-o));return Math.floor(a/60)+":"+String(a%60).padStart(2,"0")})(),c=Number(window._lastOverlayCount)||0,n=c>0?Math.round(p/c*100)+"%":"\u2014",s=c>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:p,audience:c}):ServerI18n.t("pollDeepdiveParticipationUnknown"),d=(function(){let o=Array.isArray(w.questions)?w.questions:[],t=0;for(let a of o)t+=Number(a.duplicate_attempts)||0;return o.length||(t=Number(w.duplicate_attempts)||0),t})(),r=W.map(function(o,t){let a=I(o),e=p>0?a/p*100:0,i=D[t%D.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${y(o.label||o.text||o.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:t+1}))}</span>
            <span class="votes">${a} \xB7 ${e.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${e.toFixed(2)}%;background:${i}"></div>
          </div>
        </div>`}).join(""),u=Array.isArray(w.vote_timeline)?w.vote_timeline:[],b=u.length>=2?L(u):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${y(B)}</div>
          <div class="admin-pdd-state">${y(l)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${p}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${n}</div><div class="sub">${y(s)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${y(v)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${d}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${W.length?r:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${b}</div>
        </article>
      </div>`}function P(){let w=document.querySelector("[data-pdd-grid]");if(w){if(!f||!f.poll_id){F(w);return}w.innerHTML=R(f)}}async function A(){try{let w=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!w.ok)return;f=await w.json(),P()}catch{}}function k(){if(!f||!Array.isArray(f.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let w=[["option_label","votes","percentage"]],x=f.options.reduce(function(l,v){return l+(Number(v.votes!=null?v.votes:v.count)||0)},0);f.options.forEach(function(l,v){let c=Number(l.votes!=null?l.votes:l.count)||0,n=x>0?(c/x*100).toFixed(2):"0.00";w.push([l.label||"option_"+(v+1),c,n])});let B=w.map(function(l){return l.map(window.AdminUtils.csvCell).join(",")}).join(`
`),W=new Blob([B],{type:"text/csv;charset=utf-8"}),I=URL.createObjectURL(W),p=document.createElement("a");p.href=I,p.download="poll-"+(f.poll_id||"current")+".csv",document.body.appendChild(p),p.click(),document.body.removeChild(p),setTimeout(function(){URL.revokeObjectURL(I)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function h(){try{let w=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!w.ok)throw new Error("HTTP "+w.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function C(){let w=document.getElementById("settings-grid");if(!w||document.getElementById(m))return;w.insertAdjacentHTML("beforeend",T());let x=document.getElementById(m);x&&x.addEventListener("click",function(B){let W=B.target.closest("[data-pdd-action]");W&&(W.dataset.pddAction==="export-csv"?k():W.dataset.pddAction==="push"&&h())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",C),C(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:5e3,tick:A}))})})()});var Jt=be(()=>{(function(){"use strict";let m="admin-message-drawer-root",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},T={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},F=null;function D(s){let d=s.detail&&s.detail.entry;d&&(T.open||(F=document.activeElement),T.entry=d,N(),d.data&&d.data.fingerprint&&A(d.data.fingerprint),k(d))}function N(){T.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(m)||(document.body.insertAdjacentHTML("beforeend",h()),C()),w();let s=document.querySelector("#"+m+" .admin-msgd-v4__close")||document.querySelector("#"+m+" button");if(s)try{s.focus({preventScroll:!0})}catch{}}function L(){T.open=!1,document.body.dataset.messageDrawerOpen="";let s=document.getElementById(m);if(s&&s.remove(),F&&typeof F.focus=="function"&&document.contains(F))try{F.focus({preventScroll:!0})}catch{}F=null}function R(s){if(!T.open)return;if(s.key==="Escape"){L();return}let d=document.activeElement,r=d?(d.tagName||"").toLowerCase():"";if(!(d&&(d.isContentEditable||r==="input"||r==="textarea"||r==="select"))){if(s.key==="ArrowLeft"||s.key==="k"){P(-1),s.preventDefault();return}if(s.key==="ArrowRight"||s.key==="j"){P(1),s.preventDefault();return}}}function P(s){if(!T.entry)return;let d=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(d=window.AdminLiveFeed.getEntries()),!d.length)return;let r=d.findIndex(function(o){return o.id===T.entry.id});if(r<0)return;let u=r+-s;if(u<0||u>=d.length){window.showToast&&window.showToast(s<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let b=d[u];T.entry=b,T.fingerprintRecord=null,k(b),w(),b.data&&b.data.fingerprint&&A(b.data.fingerprint)}async function A(s){try{let d=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!d.ok)return;let r=await d.json(),b=(Array.isArray(r.records)?r.records:[]).find(function(o){return o.fingerprint===s});T.fingerprintRecord=b||null,w()}catch{}}function k(s){let d=s.data&&s.data.fingerprint;if(!d){T.sameFpEntries=[];return}let r=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(r=window.AdminLiveFeed.getEntries()),T.sameFpEntries=r.filter(function(u){return(u.data&&u.data.fingerprint||u.fingerprint||"")===d}).slice(0,8)}function h(){return`
      <div id="${m}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function C(){let s=document.getElementById(m);s&&s.addEventListener("click",function(d){let r=d.target.closest("[data-msgd-action]");if(!r)return;d.stopPropagation();let u=r.dataset.msgdAction;u==="close"?L():u==="ban-fp"?p():u==="ban-fp-quick"?I():u==="recall-msg"?v():u==="blacklist-kw"?c():u==="reply"?n():u==="prev"?P(-1):u==="next"&&P(1)})}function w(){let s=document.getElementById(m);if(!s)return;let d=s.querySelector("[data-msgd-body]");d&&(d.innerHTML=x())}function x(){let s=T.entry;if(!s)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let d=s.data||{},r=d.fingerprint||"\u2014",u=r==="\u2014"?"\u2014":r.slice(0,8),b=r==="\u2014"?"\u2014":r.slice(0,12),o=s.ts?B(s.ts):"\u2014",t=d.nickname||ServerI18n.t("msgDrawerAnonymous"),a=T.fingerprintRecord||{},e=Number(a.message_count)||0,i=Number(a.violation_count)||0,g=T.sameFpEntries||[],$=g.length?Math.round(g.reduce((S,_)=>S+((_.data||_).text||"").length,0)/g.length):(d.text||"").length,E=0;for(let S=0;S<r.length;S++)E=E*31+r.charCodeAt(S)&65535;return E=E%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${E})">${f((t||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${f(t)}</div>
          <div class="admin-msgd-v4__fp">fp:${f(b)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${f(o)}</span>
      </div>

      <div class="admin-msgd-v4__body">${f(d.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${e||g.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${$}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${i>0?"warn":"good"}">${i}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${f(d.ip||"\u2014")}<br/>
          UA \xB7 ${f(d.user_agent||d.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${r==="\u2014"?"disabled":""}>${f(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${d.message_id?"":"disabled"}>${f(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function B(s){try{let d=new Date(s),r=String(d.getHours()).padStart(2,"0"),u=String(d.getMinutes()).padStart(2,"0"),b=String(d.getSeconds()).padStart(2,"0");return r+":"+u+":"+b}catch{return"\u2014"}}function W(s){let d;if(typeof s=="number")d=s*1e3;else if(typeof s=="string")d=new Date(s).getTime();else return"\u2014";if(!d)return"\u2014";let r=(Date.now()-d)/1e3;return r<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(r)}):r<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(r/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(r/86400)})}async function I(s,d,r){let u=T.entry&&T.entry.data&&T.entry.data.fingerprint;if(!u)return;let b=parseInt(d||0,10)||0,o=b>0?await window.AdminModeration.banFingerprint(u,b,s):await window.AdminModeration.callBlock("fingerprint",u,s);if(!o.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:o.error||""}),!1);return}let t=r||(b>0?ServerI18n.t("msgDrawerSecondsLabel",{n:b}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:u.slice(0,8),label:t}),!0),L()}async function p(){let s=T.entry&&T.entry.data||{},d=s.fingerprint||"\u2014";if(d==="\u2014")return;let r=d.slice(0,12),u=s.nickname||ServerI18n.t("msgDrawerAnonymous"),b=0;for(let E=0;E<d.length;E++)b=b*31+d.charCodeAt(E)&65535;b=b%360;let o=document.createElement("div");o.innerHTML=`
      <div class="admin-bancfm-target">
        <span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 ${b})">${f((u||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-bancfm-meta">
          <div class="nick">@${f(u)}</div>
          <div class="fp">fp:${f(r)}</div>
          <div class="ip">IP \xB7 ${f(s.ip||"\u2014")} \xB7 ${f(s.user_agent||s.ua||"\u2014")}</div>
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
      <div class="admin-bancfm-warn">${ServerI18n.t("msgDrawerBanWarn")}</div>`;let t=E=>{o.querySelectorAll(".admin-bancfm-dchip").forEach(S=>S.classList.remove("is-active")),E.classList.add("is-active")};if(o.addEventListener("click",E=>{let S=E.target.closest("[data-ban-duration]");S&&t(S)}),o.addEventListener("keydown",E=>{if(E.key!=="Enter"&&E.key!==" ")return;let S=E.target.closest("[data-ban-duration]");S&&(E.preventDefault(),t(S))}),!window.HudConfirm||!await window.HudConfirm.open({icon:"\u2298",title:ServerI18n.t("msgDrawerBanConfirmTitle"),subtitle:ServerI18n.t("cfmSubBanConfirm"),severity:"danger",body:o,confirmLabel:ServerI18n.t("msgDrawerConfirmBan"),cancelLabel:ServerI18n.t("cancel"),width:480}))return;let e=(o.querySelector("[data-ban-reason]")||{}).value||"",i=o.querySelector(".admin-bancfm-dchip.is-active"),g=i&&parseInt(i.dataset.banDuration||"0",10)||0,$=i?i.textContent.trim():ServerI18n.t("msgDrawerPermanent");return I(e.trim(),g,$)}function l(){}async function v(){let s=T.entry,d=s&&s.data&&s.data.message_id;if(!d)return;if(!(await window.AdminModeration.recall(d)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),L()}async function c(){let s=T.entry&&T.entry.data&&T.entry.data.text;if(!s)return;await window.AdminModeration.blockKeyword(s)&&L()}async function n(){let s=document.querySelector("[data-msgd-reply]"),d=s?s.value.trim():"";if(d)try{let r=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:d})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),s&&(s.value="")}catch(r){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:r.message||""}),!1)}}window.AdminMessageDrawer={open:function(s){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:s}}))},close:L},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",D),document.addEventListener("keydown",R))})})()});var Yt=be(()=>{(function(){"use strict";let m="danmu.notifications.read",y="danmu.notifications.archived",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},T={items:[],refreshTimer:0};function F(o){try{let t=localStorage.getItem(o);if(!t)return new Set;let a=JSON.parse(t);return new Set(Array.isArray(a)?a:[])}catch{return new Set}}function D(o,t){try{localStorage.setItem(o,JSON.stringify(Array.from(t)))}catch{}}function N(o){let t=F(m);t.add(o),D(m,t)}async function L(){let o=[R().catch(function(){return[]}),k().catch(function(){return[]}),h().catch(function(){return[]}),C().catch(function(){return[]})],a=(await Promise.all(o)).flat();a.sort(function(e,i){return(i.ts||0)-(e.ts||0)}),T.items=a,I(),v()&&p()}async function R(){let o=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!o.ok)return[];let t=await o.json();return(Array.isArray(t.events)?t.events:[]).map(function(e,i){let g=(Number(e.ts)||0)*1e3,$="tok-"+(e.ts||i)+"-"+(e.kind||"x"),E=e.kind||"?",S="info",_=ServerI18n.t("notifTitleFireTokenEvent");if(E==="rotated")S="info",_=ServerI18n.t("notifTitleFireTokenRotated");else if(E==="revoked")S="warn",_=ServerI18n.t("notifTitleFireTokenRevoked");else if(E==="toggled"){let V=e.meta&&e.meta.enabled;S=V?"good":"warn",_=ServerI18n.t("notifTitleFireTokenToggled",{state:V?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:$,sev:S,src:"Fire Token",ts:g,title:_,desc:ServerI18n.t("notifDescEventType",{kind:E})+(e.meta?" \xB7 "+JSON.stringify(e.meta):""),raw:e}})}function P(o){let t=typeof o=="string"?o:JSON.stringify(o||""),a=5381;for(let e=0;e<t.length;e++)a=(a<<5)+a+t.charCodeAt(e)>>>0;return a.toString(36)}function A(o,t,a){return o+(t.id?String(t.id):a)}async function k(){let o=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!o.ok)return[];let t=await o.json();return(Array.isArray(t.events)?t.events:[]).map(function(e,i){let g=(Number(e.ts)||0)*1e3,$="flt-"+(e.ts||0)+"-"+(e.seq!=null?"s"+e.seq:(e.action||"x")+"-"+P([e.rule_id,e.text_excerpt])),E=e.action||"match";return{id:$,sev:E==="drop"?"warn":"info",src:"Moderation",ts:g,title:ServerI18n.t("notifTitleFilterHit",{action:E}),desc:ServerI18n.t("notifDescFilterHit",{rule:e.rule_id||"?",text:(e.text_excerpt||"").slice(0,60)}),raw:e}})}async function h(){let o=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!o.ok)return[];let t=await o.json();return(Array.isArray(t.events)?t.events:[]).map(function(e,i){let g=(Number(e.ts)||0)*1e3,$=String(e.kind||"?");return{id:A("wh-",e,(e.ts||0)+"-"+$+"-"+P([e.actor,e.meta])),sev:$==="unregister"?"warn":"info",src:"Webhooks",ts:g,title:ServerI18n.t("notifTitleWebhookEvent",{kind:$}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:e.actor||"system"})+(e.meta?" \xB7 "+JSON.stringify(e.meta):""),raw:e}})}async function C(){let o=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!o.ok)return[];let t=await o.json(),a=Array.isArray(t.events)?t.events:[],e=new Set(["auth","broadcast","system","session","sessions"]);return a.filter(function(i){return e.has(String(i.source||""))?!(String(i.source)==="auth"&&(i.kind==="login"||i.kind==="logout")):!1}).map(function(i){let g=(Number(i.ts)||0)*1e3,$=String(i.kind||"?"),E=A("sys-",i,(i.ts||0)+"-"+(i.source||"x")+"-"+$+"-"+P([i.actor,i.meta])),S=$==="login_failed"?"warn":"info",_=i.source==="broadcast"&&$==="mode_changed"?i.meta?.to:null;return{id:E,sev:S,src:"System",ts:g,title:_==="live"?ServerI18n.t("uiDisplayEnabled"):_==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:$}),desc:ServerI18n.t("notifDescSystemEvent",{source:i.source||"?",actor:i.actor||"system"}),raw:i}})}let w="admin-notif-panel",x={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function B(o){let t=x[o];return t?ServerI18n.t(t.key):o}function W(){let o=F(m),t=F(y);return T.items.filter(a=>!o.has(a.id)&&!t.has(a.id))}function I(){let o=document.querySelector("[data-notif-badge]");if(!o)return;let t=W().length;o.textContent=t>99?"99+":String(t),o.hidden=t===0}function p(){let o=document.getElementById(w);if(!o)return;let t=o.contains(document.activeElement)?document.activeElement:null,a=W().slice(0,20),e=a.length?a.map(i=>{let g=x[i.src];return'<li class="admin-notif__item" data-sev="'+f(i.sev)+'"><div class="admin-notif__text">'+f(i.title)+'</div><div class="admin-notif__meta">'+f(B(i.src))+" \xB7 "+f(l(i.ts))+"</div>"+(g?'<button type="button" class="admin-notif__action" data-notif-go="'+f(g.hash)+'" data-notif-id="'+f(i.id)+'">'+f(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+f(ServerI18n.t("notifEmpty"))+"</li>";o.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+f(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+f(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+e+"</ul>",t&&(Array.from(o.querySelectorAll("[data-notif-id]")).find(g=>g.dataset.notifId===t.dataset.notifId)||o.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function l(o){if(!o)return"\u2014";let t=(Date.now()-o)/1e3;return t<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(t)}):t<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(t/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(t/86400)})}function v(){let o=document.getElementById(w);return!!o&&!o.hidden}function c(){let o=document.getElementById(w);o&&(p(),o.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),o.querySelector("[data-notif-readall]").focus({preventScroll:!0}),T.refreshTimer||(T.refreshTimer=setInterval(L,3e4)))}function n(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&c()}function s(){let o=document.getElementById(w),t=document.getElementById("admin-notif-bell");t?.setAttribute("aria-expanded","false"),o?.contains(document.activeElement)&&t?.focus({preventScroll:!0}),o&&(o.hidden=!0),T.refreshTimer&&(clearInterval(T.refreshTimer),T.refreshTimer=0)}function d(){v()?s():c()}function r(){let o=document.querySelector(".admin-dash-topbar-actions");if(!o||document.getElementById("admin-notif-bell"))return;let t=document.createElement("button");if(t.id="admin-notif-bell",t.type="button",t.className="admin-dash-search is-icon-only admin-notif-bell",t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-controls",w),t.setAttribute("aria-expanded",String(v())),t.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),t.title=ServerI18n.t("adminRouteTitle_notifications"),t.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',o.insertBefore(t,o.firstChild),!document.getElementById(w)){let a=document.createElement("div");a.id=w,a.className="admin-notif",a.setAttribute("role","dialog"),a.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),a.hidden=!0,document.body.appendChild(a)}I(),n()}function u(){document.addEventListener("click",o=>{if(o.target.closest("#admin-notif-bell")){o.preventDefault(),d();return}let t=o.target.closest("[data-notif-go]");if(t){N(t.dataset.notifId),s(),location.hash=t.dataset.notifGo,I();return}if(o.target.closest("[data-notif-readall]")){W().forEach(a=>N(a.id)),p(),I();return}v()&&!o.target.closest("#"+w)&&s()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&v()&&s()}),window.addEventListener("hashchange",n),n()}function b(){r(),L()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(r).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),u(),b()})})()});var Qt=be(()=>{(function(){"use strict";let m="sec-audit-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(c){return String(c).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},f={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},T={events:[],filterActor:"all",filterSeverity:"all"};function F(){return`
      <div id="${m}" style="display:none" class="admin-audit-page hud-page-stack lg:col-span-2">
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
      </div>`}function D(c){if(!c)return"\u2014";try{let n=new Date(Number(c)*1e3),s=String(n.getHours()).padStart(2,"0"),d=String(n.getMinutes()).padStart(2,"0"),r=String(n.getSeconds()).padStart(2,"0");return`${s}:${d}:${r}`}catch{return"\u2014"}}function N(c){let n=String(c.action||c.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(n)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(n)?"warn":"info"}function L(c){return c==="danger"?"var(--hud-crimson, #f87171)":c==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function R(c){return T.filterActor==="all"||String(c.actor||"").toLowerCase()===T.filterActor}function P(c){return T.filterSeverity==="all"||N(c)===T.filterSeverity}function A(){return T.events.filter(function(c){return R(c)&&P(c)})}function k(c){let n=c&&c.meta&&typeof c.meta=="object"?c.meta:{};return n.target||n.keyword||n.fp||n.fingerprint||n.name||n.mode||n.session||n.hook_id||c.target||""}function h(c,n){let s=c!=null,d=n!=null;if(!s&&!d)return"";let r=s?y(JSON.stringify(c)):"",u=d?y(JSON.stringify(n)):"";return s?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${r}</span> \u2192 <span class="admin-audit-diff-a">${u}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${u}</span></span>`}function C(c){let n=c&&c.meta&&typeof c.meta=="object"?c.meta:{},s=[];c.detail&&s.push(`<span>${y(String(c.detail))}</span>`);let d=h(c.before,c.after);d&&s.push(d);let r=Object.assign({},n);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(b){delete r[b]}),Object.keys(r).length&&s.push(`<code class="admin-ui-code admin-audit-meta-extra">${y(JSON.stringify(r))}</code>`),!s.length){let b=f[c.source]&&f[c.source].label||c.source||"system";s.push(`<span>${y(String(b))}</span>`)}return s.join(" ")}function w(c){return c==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":c==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function x(){let c=document.querySelector("[data-audit-rows]");if(!c)return;let n=A();if(!n.length){c.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}c.innerHTML=n.map(function(s){let d=N(s),r=L(d),u=String(s.actor||"system"),b=k(s);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${d}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${y(D(s.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${r};box-shadow:0 0 6px ${r}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${w(u)}">${y(u)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${y(String(s.action||s.kind||"\u2014"))}</span>
              ${b?`<span class="admin-ui-target admin-audit-target">\u2192 ${y(String(b))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${C(s)}</div>
          </div>
        </div>`}).join("")}function B(){let c=document.querySelector("[data-audit-summary]");if(!c)return;let n=A().length,s=T.filterActor==="all"?ServerI18n.t("auditAllRoles"):T.filterActor,d=T.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):T.filterSeverity.toUpperCase();c.textContent=ServerI18n.t("auditSummaryLine",{n,actor:s,sev:d})}function W(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(c){c.classList.toggle("is-active",c.dataset.auditActorFilter===T.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(c){c.classList.toggle("is-active",c.dataset.auditSeverityFilter===T.filterSeverity)})}async function I(){try{let c=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!c.ok)return;let n=await c.json(),s=Array.isArray(n.events)?n.events.slice():[];s.sort(function(d,r){return Number(r.ts||0)-Number(d.ts||0)}),T.events=s,W(),x(),B()}catch{}}function p(){let c=A();if(!c.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let n=new Blob([JSON.stringify(c,null,2)],{type:"application/json;charset=utf-8"}),s=URL.createObjectURL(n),d=document.createElement("a");d.href=s,d.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(d),d.click(),document.body.removeChild(d),setTimeout(function(){URL.revokeObjectURL(s)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:c.length}),!0)}function l(){let c=document.getElementById(m);c&&c.addEventListener("click",function(n){let s=n.target.closest("[data-audit-actor-filter]");if(s){T.filterActor=s.dataset.auditActorFilter||"all",W(),x(),B();return}let d=n.target.closest("[data-audit-severity-filter]");if(d){let r=d.dataset.auditSeverityFilter||"all";T.filterSeverity=T.filterSeverity===r?"all":r,W(),x(),B();return}if(n.target.closest("[data-audit-export]")){p();return}n.target.closest("[data-audit-refresh]")&&I()})}function v(){let c=document.getElementById("settings-grid");!c||document.getElementById(m)||(c.insertAdjacentHTML("beforeend",F()),l())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",v),v(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:I}))})})()});var Xt=be(()=>{(function(){"use strict";let m="sec-audience-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},f=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],T=20,F={records:[],filter:"all",shown:T,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function D(a){if(!a)return f[0];let e=0;for(let i=0;i<a.length;i++)e=e*31+a.charCodeAt(i)>>>0;return f[e%f.length]}function N(a){if(!a)return"\u2014";let e=typeof a=="number"?a*1e3:new Date(a).getTime();if(!e)return"\u2014";let i=Math.max(0,(Date.now()-e)/1e3);return i<60?Math.floor(i)+"s":i<3600?Math.floor(i/60)+"m":i<86400?Math.floor(i/3600)+"h":Math.floor(i/86400)+"d"}function L(a){return a==="blocked"||a==="high"?"is-danger":a==="mid"?"is-warn":"is-success"}function R(){return`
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
      </div>`}function P(){let a=F.search.trim().toLowerCase(),e=F.records.slice();return a&&(e=e.filter(function(i){return String(i.nickname||"").toLowerCase().indexOf(a)!==-1||String(i.hash||"").toLowerCase().indexOf(a)!==-1})),e.sort(function(i,g){return F.sort==="last_seen"?(Number(g.last_seen)||0)-(Number(i.last_seen)||0):(Number(g.msgs)||0)-(Number(i.msgs)||0)}),F.filter==="all"?e:F.filter==="flagged"?e.filter(function(i){return i.state==="flagged"||i.state==="blocked"}):F.filter==="extension"?e.filter(function(i){return i.fingerprint&&(i.fingerprint.indexOf("slido")===0||i.fingerprint.indexOf("ext_")===0)}):e}function A(){let a=document.querySelector("[data-aud-stats]");if(!a)return;let e=F.records,i=e.length,g=e.filter(function(_){return _.state==="flagged"}).length,$=e.filter(function(_){return _.state==="blocked"}).length,E=e.reduce(function(_,V){return _+(Number(V.msgs)||0)},0),S=e.filter(function(_){let V=_.last_seen;if(!V)return!1;let O=typeof V=="number"?V*1e3:new Date(V).getTime();return(Date.now()-O)/1e3<300}).length;a.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${i}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${S}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${E}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${g}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${$}</div></div>`}function k(){let a=document.querySelector("[data-aud-filters]");if(!a)return;let e=F.records.length,i=F.records.filter(function(g){return g.state==="flagged"||g.state==="blocked"}).length;a.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:e})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:i})}</button>`}let h="__anon__";function C(a){let e=(a.nickname||"").trim();return!e||e==="\u533F\u540D"}function w(a){let e=a.hash||a.fingerprint||"";return e?e.length>9?e.slice(0,4)+"\u2026"+e.slice(-4):e:"\u2014"}function x(){let a=[],e=[];return P().forEach(function(i){C(i)?e.push(i):a.push(i)}),e.length&&a.push({_anonGroup:!0,_count:e.length,fingerprint:h,msgs:e.reduce(function(i,g){return i+(Number(g.msgs)||0)},0),blocked:e.reduce(function(i,g){return i+(Number(g.blocked)||0)},0),last_seen:Math.max.apply(null,e.map(function(i){return i.last_seen||0})),state:e.some(function(i){return i.state==="blocked"})?"blocked":"active"}),a}function B(){let a=document.querySelector("[data-aud-list]"),e=document.querySelector("[data-aud-summary]");if(!a)return;let i=x(),g=Math.min(i.length,F.shown);if(e&&(e.textContent=ServerI18n.t("audienceShownOfTotal",{n:g,total:i.length})),i.length===0){a.innerHTML="";let _=window.AdminEmpty.render("audience");_.dataset.emptyKind="audience",a.appendChild(_);return}let $=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,E=i.slice(0,g).map(function(_){let V=_.fingerprint||"\u2014",O=_.state==="blocked",U=_._anonGroup?ServerI18n.t("audienceAnonymous"):(_.nickname||"").trim(),q=_._anonGroup?"?":U.slice(0,1),K=D(V);return`
        <div class="admin-aud-row${F.selectedFp===V?" is-selected":""}" data-aud-row data-aud-fp="${y(V)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${K}">${y(q)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${y(U)}</span>
            ${_._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:_._count})}</span>`:""}
            ${O&&!_._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${_._anonGroup?"\u2014":y(w(_))}</span>
          <span class="col col-msgs">${Number(_.msgs)||0}</span>
          <span class="col col-blocked">${Number(_.blocked)||0}</span>
          <span class="col col-seen">${y(N(_.last_seen))}</span>
          <span class="col col-actions">
            ${_._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${y(V)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),S=i.length>g?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";a.innerHTML=$+E+S}function W(a){return a&&F.records.find(function(e){return e.fingerprint===a})||null}function I(a){if(!a)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let e=[],i=Number(a.msgs)||0,g=a.fingerprint||"";a.state==="blocked"&&e.push(ServerI18n.t("audienceRuleBlocked")),a.state==="flagged"&&e.push(ServerI18n.t("audienceRuleFlagged")),i>=25?e.push(ServerI18n.t("audienceRuleMsgOver",{n:i})):i>=15&&e.push(ServerI18n.t("audienceRuleMsgNear",{n:i}));let $=F.records.filter(function(V){return V.ip&&a.ip&&V.ip===a.ip}).length;$>=3&&e.push(ServerI18n.t("audienceRuleSameIp",{n:$})),(g.indexOf("slido")===0||g.indexOf("ext_")===0)&&e.push(ServerI18n.t("audienceRuleBridge")),(a.nickname==="\u533F\u540D"||!a.nickname)&&e.push(ServerI18n.t("audienceRuleNoNick"));let E="normal",S="var(--hud-lime)",_="NORMAL";return a.state==="blocked"?(E="blocked",S="var(--hud-crimson)",_="BLOCKED"):a.state==="flagged"||i>=25?(E="high",S="var(--hud-crimson)",_="HIGH RISK"):(i>=15||$>=3)&&(E="mid",S="var(--hud-amber)",_="MID"),{level:E,color:S,label:_,rules:e}}async function p(a){F.detailLoading=!0;try{let e=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!e.ok){F.detailMessages=[];return}let i=await e.json(),g=Array.isArray(i.records)?i.records:[],$=Date.now()-300*1e3;F.detailMessages=g.filter(function(E){return(E.fingerprint||"")!==a?!1:(E.timestamp?new Date(E.timestamp).getTime():0)>=$}).slice(0,8)}catch{F.detailMessages=[]}finally{F.detailLoading=!1}}function l(){let a=document.querySelector("[data-aud-detail]");if(!a)return;let e=F.selectedFp;if(!e){a.hidden=!0,a.innerHTML="";return}let i=W(e);if(!i){F.selectedFp=null,a.hidden=!0;return}a.hidden=!1;let g=I(i);a.dataset.riskLevel=g.level;let $=D(e),E=!i.nickname||i.nickname==="\u533F\u540D",S=E?ServerI18n.t("audienceAnonymous"):i.nickname,_=E?"?":S.slice(0,1),V="fp:"+(e||"").slice(0,8),O=g.rules.length?g.rules.map(function(q){return"<li>"+y(q)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",U="";F.detailLoading?U='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":F.detailMessages.length===0?U='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":U=F.detailMessages.map(function(q){let K=q.muted?"MASKED":q.banned?"BLOCKED":"SHOWN",M=q.muted?"var(--hud-amber)":q.banned?"var(--hud-crimson)":"var(--hud-lime)",H=q.timestamp?new Date(q.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+y(H)+'</span><span class="m">'+y(q.text||"")+'</span><span class="s" style="color:'+M+'">'+K+"</span></div>"}).join(""),a.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+L(g.level)+'">'+y(g.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+$+'">'+y(_)+'</span><div><div class="nick">'+y(S)+'</div><div class="fp">'+y(V)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+g.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:g.rules.length})+"</div><ul>"+O+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+U+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+y(e)+'">'+ServerI18n.t("audienceActionBanFp")+'</button><button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="detail-mask" data-aud-fp="'+y(e)+'">'+ServerI18n.t("audienceActionMask")+"</button>"+(i.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+y(e)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+y(e)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+y(e)+'" data-aud-flagged="'+(i.is_flagged?"true":"false")+'">'+(i.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+y(e)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function v(a){F.selectedFp=a,F.detailMessages=[],l(),p(a).then(l)}async function c(){try{let a=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!a.ok)return;let e=await a.json();F.records=Array.isArray(e.entries)?e.entries:[],F.serverStats=e&&e.stats||null,A(),k(),B(),F.selectedFp&&l()}catch{}}async function n(a,e,i){if(a)try{let g=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a,flagged:!!e,note:i||""})});if(!g.ok)throw new Error("HTTP "+g.status);window.showToast&&window.showToast(e?ServerI18n.t("audienceToastFlagged",{fp:a.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:a.slice(0,8)}),!0),c()}catch(g){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:g.message||""}),!1)}}async function s(a,e){if(!a||a==="\u2014")return;let i=e??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:a.slice(0,8)}),"")||"");if(i!==null)try{let g=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a,reason:i})});if(!g.ok)throw new Error("HTTP "+g.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:a.slice(0,8)}),!0),c()}catch(g){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:g.message||""}),!1)}}async function d(a){if(!(!a||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+y(a.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let i=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a})});if(!i.ok)throw new Error("HTTP "+i.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),c()}catch(i){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:i.message||""}),!1)}}async function r(a){if(!(!a||a==="\u2014"))try{let e=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",pattern:a,action:"block",priority:0,enabled:!0})});if(!e.ok)throw new Error("HTTP "+e.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastMasked",{fp:a.slice(0,8)}),!0),c()}catch(e){window.showToast&&window.showToast(ServerI18n.t("audienceToastMaskFailed",{msg:e.message||""}),!1)}}async function u(a){if(!(!a||a==="\u2014"))try{let e=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!e.ok)throw new Error("HTTP "+e.status);let i=await e.json(),$=(Array.isArray(i.rules)?i.rules:[]).filter(function(S){return S&&S.type==="fingerprint"&&S.pattern===a});if($.length===0){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let E=0;for(let S of $)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:S.rule_id||S.id})}).catch(function(){return{ok:!1}})).ok&&(E+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:E,fp:a.slice(0,8)}),!0),c()}catch(e){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:e.message||""}),!1)}}async function b(a){if(!(!a||a==="\u2014"||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("audienceBanTitle"),subtitle:ServerI18n.t("cfmSubBanFp"),severity:"danger",body:ServerI18n.t("audienceBanBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+y(a.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceBanConfirm")})))try{let i=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",value:a})});if(!i.ok)throw new Error("HTTP "+i.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastBanned",{fp:a.slice(0,8)}),!0),c()}catch(i){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:i.message||""}),!1)}}function o(){let a=document.getElementById(m);a&&(a.addEventListener("input",function(e){let i=e.target.closest("[data-aud-search]");i&&(F.search=i.value||"",F.shown=T,B())}),a.addEventListener("change",function(e){let i=e.target.closest("[data-aud-sort]");i&&(F.sort=i.value,B())}),a.addEventListener("click",function(e){let i=e.target.closest("[data-aud-filter]");if(i){F.filter=i.dataset.audFilter,F.shown=T,k(),B();return}let g=e.target.closest("[data-aud-action='ban']");if(g){e.stopPropagation(),b(g.dataset.audFp);return}if(e.target.closest("[data-aud-action='refresh']")){c();return}if(e.target.closest("[data-aud-action='more']")){F.shown+=T,B();return}if(e.target.closest("[data-aud-action='close-detail']")){F.selectedFp=null,l();return}let _=e.target.closest("[data-aud-action='detail-ban']");if(_){b(_.dataset.audFp);return}let V=e.target.closest("[data-aud-action='detail-mask']");if(V){r(V.dataset.audFp);return}let O=e.target.closest("[data-aud-action='detail-safe']");if(O){u(O.dataset.audFp);return}let U=e.target.closest("[data-aud-action='flag']");if(U){e.stopPropagation(),n(U.dataset.audFp,U.dataset.audFlagged!=="true");return}let q=e.target.closest("[data-aud-action='kick']");if(q){e.stopPropagation(),s(q.dataset.audFp);return}let K=e.target.closest("[data-aud-action='unkick']");if(K){e.stopPropagation(),d(K.dataset.audFp);return}let M=e.target.closest("[data-aud-row]");if(!(M&&M.dataset.audFp===h)&&M&&!e.target.closest("button")){v(M.dataset.audFp);return}}))}function t(){let a=document.getElementById("settings-grid");!a||document.getElementById(m)||(a.insertAdjacentHTML("beforeend",R()),o())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",t),t(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:15e3,tick:c}))})})()});var Zt=be(()=>{(function(){"use strict";let m=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],y={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},f=2500,T=0,F=0,D=null;function N(){if(D)return D;let k=document.createElement("div");return k.className="admin-konami-hud",k.setAttribute("aria-hidden","true"),k.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(k),D=k,k}function L(){if(T===0){D&&D.classList.remove("is-on");return}let k=N();k.classList.add("is-on");let h=k.querySelector(".admin-konami-hud-keys");h&&(h.innerHTML=m.map((w,x)=>`<span class="admin-konami-hud-key ${x<T?"is-filled":""}">${y[w]}</span>`).join(""));let C=k.querySelector(".admin-konami-hud-progress");if(C){let w=Math.round(T/m.length*100);C.style.width=w+"%"}}function R(k){T=0,F&&(clearTimeout(F),F=0),k||L()}function P(){F&&clearTimeout(F),F=setTimeout(()=>R(),f)}async function A(){try{let k=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!k.ok)throw new Error("HTTP "+k.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(k){console.warn("[konami] trigger failed:",k&&k.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",k=>{let h=k.target;if(h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA"||h.isContentEditable))return;let C=m[T];if(!(k.key===C||C==="b"&&k.key.toLowerCase()==="b"||C==="a"&&k.key.toLowerCase()==="a")){T=k.key===m[0]?1:0,L(),T>0?P():F&&(clearTimeout(F),F=0);return}if(T++,L(),T>=m.length){R(!0),A();return}P()}),window.AdminKonami={trigger:A}})()});var en=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function y(r){return r==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:r==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:r==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function f(){let r=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,u=r?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${r?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${m(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${u}`:""}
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
    `}var T=null,F=[];function D(r,u){var b=document.getElementById("adminFontEmptyStateHost");if(!b)return;if((r||[]).some(a=>a.type==="uploaded")){b.innerHTML="";return}b.innerHTML="";var t=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:u?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var a=document.getElementById("adminFontFileInput");a&&a.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});t.dataset.emptyKind="fonts",b.appendChild(t)}function N(r,u){let b=r.weight||"\u2014",o=r.sizeLabel||"\u2014",t=r.foundry||(r.type==="system"?"System":r.type==="default"?"Google / Noto":"Uploaded"),a=r.format||"\u2014",e=r.status||r.type,i=`font-family: "${m(r.name)}", sans-serif;`,g=y(e),$=[];if(u){if(e!=="default"&&$.push(`<button class="admin-font-default-btn hud-effect-chip" data-name="${m(r.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),e!=="default"){let E=e==="enabled"||e==="system",S=E?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");$.push(`<button class="admin-font-toggle-btn hud-effect-chip" data-name="${m(r.name)}" data-enabled="${E?"true":"false"}">${S}</button>`)}r.type==="uploaded"&&($.push(`<button class="admin-font-subset-btn hud-effect-chip" data-name="${m(r.name)}" title="${m(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),$.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${m(r.name)}">${m(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${m(r.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${i}" class="truncate">${m(r.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+($.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${$.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${m(t)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${m(b)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${m(o)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${m(a)}</span><div style="text-align:right">${g}</div></div>`}let L=null,R={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function P(){if(L)return L;try{let r=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return r.ok?(L=(await r.json()).presets||{},L):{}}catch{return{}}}function A(r){return!r||!Number.isFinite(r)?"\u2014":r<1024?r+" B":r<1024*1024?(r/1024).toFixed(1)+" KB":(r/(1024*1024)).toFixed(2)+" MB"}async function k(r){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let u=await P();if(!Object.keys(u).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let b=new Set(["cjk_common","latin"]),o="",t=document.createElement("div");t.className="admin-font-subset-modal-body";let a=()=>{let g=Object.keys(u).map(E=>{let S=R[E]||{label:E,glyphs:"\u2014",estSize:"\u2014"},_=S.labelKey?ServerI18n.t(S.labelKey):S.label,V=b.has(E);return`
          <label class="admin-font-subset-chip${V?" is-active":""}" data-subset-preset="${E}">
            <span class="admin-font-subset-chip-check">${V?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${m(_)}</span>
            <span class="admin-font-subset-chip-range">${m(u[E])}</span>
            <span class="admin-font-subset-chip-meta">${S.glyphs} glyphs \xB7 ${S.estSize}</span>
          </label>`}).join("");t.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${m(r)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${g}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${m(o)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,t.querySelectorAll("[data-subset-preset]").forEach(E=>{E.addEventListener("click",S=>{S.preventDefault();let _=E.dataset.subsetPreset;b.has(_)?b.delete(_):b.add(_),a()})});let $=t.querySelector("[data-subset-custom]");$&&$.addEventListener("input",()=>{o=$.value})};if(a(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:t,width:540}))return;let i=[];if(b.forEach(g=>{u[g]&&i.push(u[g])}),o.trim()&&i.push(o.trim()),!i.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await h(r,i.join(","))}async function h(r,u){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:r}),!0);let b=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(r)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:u})}),o=await b.json().catch(()=>({}));if(b.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!b.ok){window.showToast?.(o.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:b.status}),!1);return}let t=o.saved_bytes||0,a=Math.round((o.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:r,before:A(o.original_size),after:A(o.new_size),pct:a}),!0),x()}catch(b){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:b.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function C(r){try{let u=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:r})});if(!u.ok)throw new Error("HTTP "+u.status);T=r,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:r}),!0),x()}catch(u){console.error("[admin-fonts] set default failed:",u),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function w(r,u){try{let b=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(r)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!u})});if(!b.ok)throw new Error("HTTP "+b.status);window.showToast(ServerI18n.t(u?"fontsToggleOffToast":"fontsToggleOnToast",{name:r}),!0),x()}catch(b){console.error("[admin-fonts] toggle failed:",b),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function x(){var r=document.getElementById("adminFontList");if(!r)return;let u=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var b=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!b.ok)throw new Error("HTTP "+b.status);var o=await b.json(),t=o.fonts||[];if(F=t,window.AdminTabs?.setTabCount?.("assets","fonts",t.length||""),D(t,u),t.length===0){r.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,l(t);return}r.innerHTML=t.map(a=>N(a,u)).join(""),l(t),v()}catch(a){console.error("[admin-fonts] fetch failed:",a),r.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,D([],u)}}async function B(r){try{let u=await r.slice(0,4).arrayBuffer(),b=new Uint8Array(u);return b[0]===0&&b[1]===1&&b[2]===0&&b[3]===0?"TTF":b[0]===79&&b[1]===84&&b[2]===84&&b[3]===79?"OTF":b[0]===119&&b[1]===79&&b[2]===70&&b[3]===50?"WOFF2":b[0]===116&&b[1]===114&&b[2]===117&&b[3]===101?"TTF":b[0]===116&&b[1]===116&&b[2]===99&&b[3]===102?"TTC":null}catch{return null}}function W(r,u){let b=document.getElementById("adminFontDropStatus");if(b){if(!r){b.textContent="",b.hidden=!0,b.classList.remove("is-good","is-bad");return}b.hidden=!1,b.textContent=r,b.classList.toggle("is-good",u==="good"),b.classList.toggle("is-bad",u==="bad")}}function I(r){let u=document.getElementById("adminFontUploadError");if(!u)return;if(!r){u.hidden=!0,u.innerHTML="";return}u.hidden=!1,u.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${m(r)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let b=u.querySelector("[data-font-error-retry]");b&&b.addEventListener("click",function(){let o=document.getElementById("adminFontFileInput");o&&o.click()})}async function p(r){if(!r)return;I("");let u=r.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(u)){window.showToast(ServerI18n.t("invalidFileType"),!1),W(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),I(ServerI18n.t("fontsExtNotSupportedFull"));return}if(r.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),W(ServerI18n.t("fontsFileTooLarge"),"bad"),I(ServerI18n.t("fontsFileTooLargeFull"));return}let b=await B(r);if(!b){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),W(ServerI18n.t("fontsMagicInvalid"),"bad"),I(ServerI18n.t("fontsMagicValidationFailed"));return}W(ServerI18n.t("fontsUploadValidated",{magic:b,size:(r.size/1024).toFixed(1)}),"good");try{var o=new FormData;o.append("fontfile",r);var t=await window.csrfFetch("/admin/upload_font",{method:"POST",body:o}),a=await t.json();t.ok?(window.showToast(a.message||ServerI18n.t("fontUploadFallback")),W(ServerI18n.t("fontsUploadedStatus",{filename:r.name}),"good"),I(""),await x()):(window.showToast(a.error||ServerI18n.t("uploadFailed"),!1),W(a.error||ServerI18n.t("uploadFailed"),"bad"),I(a.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(e){console.error("[admin-fonts] upload error:",e),window.showToast(ServerI18n.t("uploadNetworkError"),!1),W(ServerI18n.t("fontsNetworkErrorShort"),"bad"),I(ServerI18n.t("fontsNetworkDisconnected"))}}function l(r){let u=document.getElementById("fontsTotalSize");u&&(u.textContent=ServerI18n.t("fontsTotalCount",{n:r.length}))}function v(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(r=>{r.addEventListener("click",u=>{if(u.target.closest(".admin-font-delete-btn"))return;let b=r.dataset.font,o=document.getElementById("fontsPreviewFamily"),t=document.getElementById("fontsPreviewHeadline"),a=document.getElementById("fontsPreviewLatin"),e=document.getElementById("fontsPreviewCJK");o&&(o.textContent=b);let i=`"${b}", sans-serif`;t&&(t.style.fontFamily=i),a&&(a.style.fontFamily=i),e&&(e.style.fontFamily=i)})})}async function c(){var r=document.getElementById("adminFontFileInput");if(r){var u=r.files&&r.files[0];if(!u){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await p(u),r.value=""}}function n(){let r=document.getElementById("adminFontDrop"),u=document.getElementById("adminFontFileInput");!r||!u||(r.addEventListener("click",b=>{b.target!==u&&u.click()}),r.addEventListener("keydown",b=>{(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),u.click())}),["dragenter","dragover"].forEach(b=>{r.addEventListener(b,o=>{o.preventDefault(),o.stopPropagation(),r.classList.add("is-drag")})}),["dragleave","drop"].forEach(b=>{r.addEventListener(b,o=>{o.preventDefault(),o.stopPropagation(),r.classList.remove("is-drag")})}),r.addEventListener("drop",async b=>{let o=b.dataTransfer&&b.dataTransfer.files;o&&o[0]&&await p(o[0])}))}async function s(r){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",r),confirmLabel:ServerI18n.t("deleteBtn")}))try{var b=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(r),{method:"DELETE"}),o=await b.json();b.ok?(window.showToast(o.message||ServerI18n.t("fontDeleteFallback")),await x()):window.showToast(o.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("[admin-fonts] delete error:",t),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function d(){var r=document.getElementById("assets-grid");if(!(!r||document.getElementById("sec-fonts"))){r.insertAdjacentHTML("beforeend",f());var u=document.getElementById("adminFontFileInput");u&&u.addEventListener("change",c),n();var b=document.getElementById("adminFontList");b&&b.addEventListener("click",function(o){var t=o.target.closest(".admin-font-delete-btn");if(t){o.stopPropagation(),s(t.dataset.name);return}var a=o.target.closest(".admin-font-default-btn");if(a){o.stopPropagation(),C(a.dataset.name);return}var e=o.target.closest(".admin-font-toggle-btn");if(e){o.stopPropagation();let g=e.dataset.enabled==="true";w(e.dataset.name,g);return}var i=o.target.closest(".admin-font-subset-btn");i&&(o.stopPropagation(),k(i.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(o=>o.ok?o.json():null).then(o=>{o&&Array.isArray(o.FontFamily)&&(T=o.FontFamily[3]||null)}).catch(()=>{}).finally(x)}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="assets"&&d()})})()});var tn=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let y="sec-scheduler",f=5e3,T=null;function F(n,s,d,r){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${n}">
        <input type="text" placeholder="${L(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${L(s)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${L(d||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${r||48}" />
        <button type="button" class="admin-ui-chip is-danger scheduler-remove-msg" title="Remove" aria-label="Remove message">${window.AdminUtils.closeIcon}</button>
      </div>`}function D(n){var s=n==="active"?"is-success":n==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+s+'" title="'+L(n)+'"></span>'}function N(n){let s=n.state==="paused",d=n.repeat_count===void 0?"\u2014":n.repeat_count===-1?"\u221E":String(n.repeat_count),r=n.repeat_count>0&&typeof n.remaining=="number"?String(n.repeat_count-n.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${L(n.id)}">
        ${D(n.state)}
        <div>
          <div class="admin-scheduler-job-title">#${m(n.id)}</div>
          <div class="admin-scheduler-job-meta">${m(ServerI18n.t("schedulerMessages"))} ${n.messages?n.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${n.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${m(r)}</span>
        <span class="admin-scheduler-job-val">${m(d)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-chip scheduler-job-toggle ${s?"is-active":"is-warn"}"
            data-job-id="${L(n.id)}" data-action="${s?"resume":"pause"}">
            ${m(ServerI18n.t(s?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-chip is-danger scheduler-job-cancel"
            data-job-id="${L(n.id)}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function L(n){return m(n)}function R(){let n=document.querySelectorAll("#schedulerMessages [data-msg-index]"),s=[];return n.forEach(function(d){let r=d.querySelector(".scheduler-msg-text").value.trim(),u=d.querySelector(".scheduler-msg-color").value,b=parseInt(d.querySelector(".scheduler-msg-size").value,10)||48;r&&s.push({text:r,color:u,size:b})}),s}function P(n,s,d){let r=document.getElementById("schedulerMessages");if(!r)return;let u=r.children.length;r.insertAdjacentHTML("beforeend",F(u,n||"",s||"#ffffff",d||48))}function A(n){let s=n.closest("[data-msg-index]");s&&s.remove();let d=document.getElementById("schedulerMessages");d&&d.querySelectorAll("[data-msg-index]").forEach(function(r,u){r.dataset.msgIndex=u})}async function k(){let n=R();if(n.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let s=parseInt(document.getElementById("schedulerInterval").value,10);if(!s||s<1||s>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let d=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(d)||d<-1||d>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let r=document.getElementById("schedulerCreateBtn");r&&(r.disabled=!0);try{let u=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:n,interval_sec:s,repeat_count:d})}),b=await u.json();u.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await p()):showToast(b.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(u){console.error("Scheduler create error:",u),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{r&&(r.disabled=!1)}}function h(n){return"msg"}function C(n){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[n]||"\u25C8"}function w(n){return n.next_run_at?new Date(n.next_run_at*1e3).getHours():new Date().getHours()}function x(n){if(n.next_run_at){let s=new Date(n.next_run_at*1e3);return String(s.getHours()).padStart(2,"0")+":"+String(s.getMinutes()).padStart(2,"0")}return"--:--"}function B(n){let s=n.id||"job",d=Array.isArray(n.messages)?n.messages.length:null;return"Job #"+s+(d!=null?" \xB7 "+d+" messages":"")}function W(n){let s=document.querySelector("[data-sch-timeline]");if(!s)return;let d=[],r=new Date().getHours();for(let b=0;b<24;b++){let o=b>=Math.max(0,r-1)&&b<=Math.min(23,r+2);d.push('<div class="admin-sch-timeline-hour'+(o?" is-peak":"")+'">'+String(b).padStart(2,"0")+"</div>")}let u=(n||[]).map(function(b){let o=h(b),t=C(o),a=b.state!=="paused";return'<div class="admin-sch-timeline-row'+(a?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+m(x(b))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+o+'">'+t+'</span><span class="admin-sch-evt-desc">'+m(B(b))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(a?" is-on":"")+'">'+ServerI18n.t(a?"uiOn":"uiOff")+"</span></div></div>"}).join("");s.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+d.join("")+"</div></div>"+(u||(window.AdminEmpty?window.AdminEmpty.renderCustom({icon:"\u25F7",title:ServerI18n.t("noActiveJobs")}).outerHTML:'<div style="padding:24px;text-align:center">'+m(ServerI18n.t("noActiveJobs"))+"</div>"))}function I(n){let s=document.querySelector("[data-sch-calendar]");if(!s)return;let d=[ServerI18n.t("schDayMon"),ServerI18n.t("schDayTue"),ServerI18n.t("schDayWed"),ServerI18n.t("schDayThu"),ServerI18n.t("schDayFri"),ServerI18n.t("schDaySat"),ServerI18n.t("schDaySun")],r=new Date,u=(r.getDay()+6)%7,b=new Date(r);b.setDate(r.getDate()-u);let o=d.map(function(a,e){let i=new Date(b);return i.setDate(b.getDate()+e),'<div class="admin-sch-calendar-day-head'+(e===u?" is-today":"")+'">'+m(a)+'<span class="date">'+i.getDate()+"</span></div>"}).join(""),t=[0,1,2,3,4,5,6].map(function(a){return'<div class="admin-sch-calendar-cell">'+(a===u?(n||[]).slice(0,5).map(function(i){let g=h(i),$=C(g);return'<span class="admin-sch-cal-chip is-'+g+'">'+m(x(i))+" "+$+"</span>"}).join(""):"")+"</div>"}).join("");s.innerHTML='<div class="admin-sch-calendar-head">'+o+'</div><div class="admin-sch-calendar-body">'+t+"</div>"}async function p(){let n=document.getElementById("schedulerJobsList"),s=document.getElementById("schedulerJobsCount");if(n)try{let d=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!d.ok){n.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadJobsFailed"))+"</div>",s&&(s.textContent="\u2014");return}let r=await d.json();if(!Array.isArray(r.jobs)){n.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadJobsFailed"))+"</div>",s&&(s.textContent="\u2014");return}s&&(s.textContent=ServerI18n.t("schItemCount",{n:r.jobs.length})),W(r.jobs),I(r.jobs);let u=document.querySelector("[data-sch-meta]");if(u){let b=new Date().toISOString().slice(0,10);u.textContent=ServerI18n.t("schTodayMeta",{date:b,n:r.jobs.length})}if(r.jobs.length===0){n.innerHTML="";let b=window.AdminEmpty.render("scheduler");b.dataset.emptyKind="scheduler",n.appendChild(b);return}n.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+m(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+m(ServerI18n.t("schColInterval"))+"</span><span>"+m(ServerI18n.t("schColSent"))+"</span><span>"+m(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+r.jobs.map(N).join("")}catch(d){console.error("Scheduler fetch error:",d),n.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadJobsError"))+"</div>"}}async function l(n,s){try{let d=await csrfFetch("/admin/scheduler/"+encodeURIComponent(s),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:n})}),r=await d.json();d.ok?(showToast(s==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await p()):showToast(r.error||ServerI18n.t("actionFailed"),!1)}catch(d){console.error("Scheduler toggle error:",d),showToast(ServerI18n.t("actionFailed"),!1)}}async function v(n){try{let s=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:n})}),d=await s.json();s.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await p()):showToast(d.error||ServerI18n.t("cancelFailed"),!1)}catch(s){console.error("Scheduler cancel error:",s),showToast(ServerI18n.t("cancelFailed"),!1)}}function c(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(y))return;n.insertAdjacentHTML("beforeend",`
      <details id="${y}" class="admin-dsp2-fold lg:col-span-2">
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
              <button type="button" id="schedulerAddMsg" class="admin-ui-action admin-sch-add-msg">+ ${m(ServerI18n.t("addMessageBtn"))}</button>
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
    `);let s=document.querySelectorAll("[data-sch-view]");s.forEach(o=>{o.addEventListener("click",()=>{let t=o.dataset.schView;s.forEach(i=>{i.classList.toggle("is-active",i===o),i.setAttribute("aria-selected",i===o?"true":"false")});let a=document.querySelector("[data-sch-timeline]"),e=document.querySelector("[data-sch-calendar]");a&&(a.hidden=t!=="timeline"),e&&(e.hidden=t!=="calendar")})}),P("","#ffffff",48);let d=document.getElementById("schedulerMessages");d&&d.addEventListener("click",function(o){let t=o.target.closest(".scheduler-remove-msg");t&&A(t)});let r=document.getElementById("schedulerAddMsg");r&&r.addEventListener("click",function(){P("","#ffffff",48)});let u=document.getElementById("schedulerCreateBtn");u&&u.addEventListener("click",k);let b=document.getElementById("schedulerJobsList");b&&b.addEventListener("click",function(o){let t=o.target.closest(".scheduler-job-toggle");if(t){l(t.dataset.jobId,t.dataset.action);return}let a=o.target.closest(".scheduler-job-cancel");a&&v(a.dataset.jobId)}),T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(y)},intervalMs:f,tick:p}),window.addEventListener("beforeunload",function(){T&&(T(),T=null)}))}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&c()})})()});var nn=be(()=>{(function(){"use strict";let m="admin-security-v2-page";var y=window.AdminUtils.escapeHtml;let f=null,T=!1,F=!1,D=0;function N(){let t=a=>ServerI18n.t(a);return`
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
            <span class="val"><a href="#/audit" class="admin-ui-action">${t("security2ViewFullLogLink")}</a></span>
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
            <span class="lbl">Methods<span class="sub" id="sec2-cors-methods-line">\u2014</span></span>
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
            <span class="lbl">HSTS Header</span>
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
      </div>`}function L(t){if(!t)return 0;let a=0;t.length>=8&&a++,t.length>=12&&a++;let e=(/[a-z]/.test(t)?1:0)+(/[A-Z]/.test(t)?1:0)+(/\d/.test(t)?1:0)+(/[^\w]/.test(t)?1:0);return e>=2&&a++,e>=3&&a++,Math.min(4,a)}function R(t){let a=document.getElementById("sec2-pw-meter"),e=document.getElementById("sec2-pw-label");if(!a||!e)return;let i=L(t),g=[0,25,50,75,100],$=["","is-bad","is-warn","is-warn","is-good"],E=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];a.style.width=g[i]+"%",a.className=$[i],e.textContent=E[i]}async function P(t){t.preventDefault();let a=document.getElementById("sec2-pw-current").value,e=document.getElementById("sec2-pw-new").value,i=document.getElementById("sec2-pw-confirm").value;if(!a||!e||!i){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(e.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(e!==i){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let g=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:a,new_password:e,confirm_password:i})}),$=await g.json().catch(()=>({}));g.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),R(""),$.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast($.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(g){console.error("Password change error:",g),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function A(){let t=++D,a=document.getElementById("sec2-wsa-status");F=!0,k(!0),a.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let e=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!e.ok)throw new Error(e.status);let i=await e.json();if(t!==D)return!1;f={require_token:!!i.require_token,token:i.token||""},document.getElementById("sec2-wsa-toggle").checked=!!i.require_token,document.getElementById("sec2-wsa-token").value=i.token||"",a.textContent=i.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),a.className="admin-ui-chip admin-sec-status-chip "+(i.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,w();let g=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=g?new Date(parseInt(g,10)).toLocaleString():"\u2014",!0}catch{return t!==D||(f=null,k(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,a.textContent=ServerI18n.t("security2LoadFailed"),a.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{t===D&&(F=!1,k(T||!f),T||w())}}function k(t){["toggle","token","save","rotate","copy","reveal"].forEach(a=>{document.getElementById("sec2-wsa-"+a).disabled=t}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",t)}function h(){return T||F||!f?!1:(T=!0,++D,k(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function C(){if(T=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,k(F||!f),f&&!F){let t=document.getElementById("sec2-wsa-status");t.textContent=ServerI18n.t(f.require_token?"security2StatusEnabled":"security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),w()}}function w(){if(T||F||!f)return;document.getElementById("sec2-wsa-disabled-warning").hidden=f.require_token;let t=document.getElementById("sec2-wsa-toggle").checked!==f.require_token||document.getElementById("sec2-wsa-token").value.trim()!==f.token;document.getElementById("sec2-wsa-draft-hint").hidden=!t}function x(t){return String(t||"").split(/\n+/).map(a=>a.trim()).filter(Boolean)}function B(t){return String(t||"").split(",").map(a=>a.trim().toUpperCase()).filter(Boolean)}function W(t,a){let e=document.getElementById(t);e&&(e.textContent=a==null||a===""?"\u2014":String(a))}async function I(){try{let t=await fetch("/admin/security/settings",{credentials:"same-origin"}),a=await t.json().catch(()=>({}));if(!t.ok)throw new Error(a.error||t.status);let e=a.ip_allowlist||{},i=a.cors||{},g=a.tls||{},$=!!e.enabled,E=Array.isArray(e.entries)?e.entries:[],S=document.getElementById("sec2-ip-dot"),_=document.getElementById("sec2-ip-status-chip"),V=document.getElementById("sec2-ip-toggle"),O=document.getElementById("sec2-ip-entries");S&&(S.classList.toggle("is-lime",$),S.classList.toggle("is-amber",!$)),_&&(_.textContent=$?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),_.className="admin-ui-chip admin-sec-status-chip "+($?"is-active":"is-warn")),V&&(V.checked=$),O&&(O.value=E.join(`
`)),W("sec2-ip-current",e.current_ip||"\u2014"),W("sec2-ip-status-line",$?ServerI18n.t("security2IpStatusEnabled",{n:E.length}):ServerI18n.t("security2IpStatusDisabled"));let U=Array.isArray(i.origins)?i.origins:["*"],q=Array.isArray(i.methods)?i.methods:[],K=document.getElementById("sec2-cors-origins"),M=document.getElementById("sec2-cors-credentials"),H=document.getElementById("sec2-cors-methods"),z=document.getElementById("sec2-cors-cred-dot");K&&(K.value=U.join(`
`)),M&&(M.checked=!!i.supports_credentials),H&&(H.value=q.join(", ")),z&&(z.classList.toggle("is-lime",!i.supports_credentials),z.classList.toggle("is-amber",!!i.supports_credentials)),W("sec2-cors-origins-line",U.join(", ")),W("sec2-cors-credentials-line",i.supports_credentials?"true":"false"),W("sec2-cors-methods-line",q.join(", "));let ae=g.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:g.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");W("sec2-hsts-status",ae)}catch(t){console.error("Security settings load error:",t);let a=document.getElementById("sec2-ip-status-chip");a&&(a.textContent=ServerI18n.t("security2LoadFailed"),a.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function p(t){let a={};if(t==="ip")a.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:x(document.getElementById("sec2-ip-entries")?.value||"")};else if(t==="cors"){let e=x(document.getElementById("sec2-cors-origins")?.value||"");a.cors={origins:e.length?e:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:B(document.getElementById("sec2-cors-methods")?.value||"")}}try{let e=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),i=await e.json().catch(()=>({}));if(!e.ok){window.showToast&&showToast(i.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await I()}catch(e){console.error("Security settings save error:",e),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function l(){if(T||F||!f)return;let t=document.getElementById("sec2-wsa-toggle").checked,a=document.getElementById("sec2-wsa-token").value.trim();if(t&&!a){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(h())try{let e=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:t,token:a})}),i=await e.json().catch(()=>({}));e.ok?await A()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(i.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{C()}}async function v(){if(!(T||F||!f||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&h())try{let a=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),e=await a.json().catch(()=>({}));if(a.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await A()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(e.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{C()}}function c(){let t=document.getElementById("sec2-wsa-token").value;if(!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>window.showToast&&showToast(ServerI18n.t("security2ToastCopied"),!0)).catch(()=>window.showToast&&showToast(ServerI18n.t("security2ToastCopyFailed"),!1)):window.showToast&&showToast(ServerI18n.t("security2ToastCopyFailed"),!1)}function n(){let t=document.getElementById("sec2-wsa-token");t.type=t.type==="password"?"text":"password";let a=t.type==="text",e=document.getElementById("sec2-wsa-reveal");e.setAttribute("aria-pressed",String(a)),e.textContent=ServerI18n.t(a?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),e.setAttribute("aria-label",e.textContent)}async function s(t){if(t==="reset-ws"&&(T||F||!f))return;let a={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:i=>ServerI18n.t("security2ToastApiTokensRevoked",{n:i.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[t];if(!(!a||!await window.HudConfirm?.open({icon:"\u26A0",title:a.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:a.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:a.severity||"warn",body:a.confirm,confirmLabel:a.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(t==="reset-ws"&&!h()))try{let i=await window.csrfFetch(a.url,{method:"POST"}),g=await i.json().catch(()=>({}));if(!i.ok){window.showToast&&showToast(g.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(t==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await A())return}window.showToast&&showToast(a.ok(g),!0)}catch(i){console.error("Security danger action error:",i),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{t==="reset-ws"&&C()}}function d(){let t=document.getElementById("sec2-session-self-line");if(t){let i=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),g=navigator.platform||navigator.userAgentData?.platform||"",$=i?i[0].split("/")[0]:"Browser";t.textContent=ServerI18n.t("security2SessionSelfLine",{browser:$,platform:g})}let a=document.getElementById("sec2-tls-dot"),e=document.getElementById("sec2-tls-status");if(a&&e){let i=location.protocol==="https:";a.classList.add(i?"is-lime":"is-crimson"),e.textContent=i?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function r(){let t=document.getElementById("sec2-pw-form");t&&t.addEventListener("submit",P);let a=document.getElementById("sec2-pw-new");a&&a.addEventListener("input",e=>R(e.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",l),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",v),document.getElementById("sec2-wsa-copy")?.addEventListener("click",c),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",n),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",w),document.getElementById("sec2-wsa-token")?.addEventListener("input",w),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>p("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>p("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(e=>{e.addEventListener("click",()=>{let i=document.querySelector(`[data-sec-disclosure="${e.dataset.secDisclose}"]`);i&&(i.hidden=!i.hidden,e.setAttribute("aria-expanded",i.hidden?"false":"true"),i.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(e=>{e.dataset.secBound!=="1"&&(e.dataset.secBound="1",e.addEventListener("click",()=>s(e.dataset.secDanger)))}),d(),A(),I()}function u(){let t=document.querySelector(".admin-dash-grid"),a=document.getElementById(m);if(!t||!a)return;let e=(t.dataset.activeLeaf||t.dataset.activeRoute)==="security";a.style.display=e?"":"none",!(!e||a.dataset.bound)&&(a.dataset.bound="1",r())}function b(){let t=document.getElementById("settings-grid");!t||document.getElementById(m)||(t.insertAdjacentHTML("beforeend",N()),u())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",b),document.addEventListener("admin-route-applied",u),b())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var an=be(()=>{(function(){"use strict";let m="admin-backup-v2-page";var y=window.AdminUtils.escapeHtml;function f(){let o=t=>ServerI18n.t(t);return`
      <div id="${m}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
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
      </div>`}async function T(){try{let o=await fetch("/get_settings",{credentials:"same-origin"});if(!o.ok)throw new Error(o.status);let t=await o.json(),a=["password","token","secret","hash"],e={};Object.keys(t||{}).forEach(S=>{a.some(_=>S.toLowerCase().includes(_))||(e[S]=t[S])});let i=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:e},null,2)],{type:"application/json"}),g=URL.createObjectURL(i),$=new Date().toISOString().replace(/[:.]/g,"-"),E=document.createElement("a");E.href=g,E.download="danmu-settings-"+$+".json",document.body.appendChild(E),E.click(),E.remove(),setTimeout(()=>URL.revokeObjectURL(g),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(o){console.error("Settings snapshot error:",o),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let F=null;function D(){F=null;let o=document.getElementById("bk2-settings-apply");o&&(o.disabled=!0,o.title=ServerI18n.t("backupApplyDisabledTitle"))}async function N(){let o=document.getElementById("bk2-settings-upload"),t=document.getElementById("bk2-settings-diff"),a=document.getElementById("bk2-settings-apply"),e=o&&o.files&&o.files[0];if(!e){D(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let i=await e.text(),g=JSON.parse(i),$=g.settings||g;if(!$||typeof $!="object"||Array.isArray($))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let E=await fetch("/get_settings",{credentials:"same-origin"}),S=E.ok?await E.json():{},_=[];new Set([...Object.keys(S),...Object.keys($)]).forEach(O=>{let U=JSON.stringify(S[O]),q=JSON.stringify($[O]);U!==q&&(U===void 0?_.push("+ "+O+": "+q):q===void 0?_.push("- "+O+": "+U):_.push("~ "+O+": "+U+" \u2192 "+q))}),t.textContent=_.length?_.join(`
`):ServerI18n.t("backupNoDiff"),t.hidden=!1,F=$,a&&(a.disabled=!1,a.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:_.length}),!0)}catch(i){console.error("Dry-run error:",i),D(),t.textContent=ServerI18n.t("backupParseFailedDetail",{msg:i&&i.message?i.message:String(i)}),t.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function L(){let o=document.getElementById("bk2-settings-diff"),t=document.getElementById("bk2-settings-apply");if(!F){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let e=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:F})}),i=await e.json().catch(()=>({}));if(!e.ok){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(i.details||i,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(i.applied||[]).length+" settings"),F=null,t&&(t.disabled=!0,t.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(e){o&&(o.hidden=!1,o.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:e&&e.message?e.message:String(e)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function R(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function P(){let o=document.getElementById("bk2-factory-confirm"),t=document.getElementById("bk2-factory-reset");!o||!t||(o.addEventListener("input",()=>{let a=o.value.trim()==="reset";t.classList.toggle("is-ready",a),t.disabled=!a}),t.addEventListener("click",A))}async function A(){let o=document.getElementById("bk2-factory-confirm"),t=document.getElementById("bk2-factory-reset");if((o?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{t&&(t.disabled=!0);let e=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),i=await e.json().catch(()=>({}));if(!e.ok||!i.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),t&&(t.disabled=!1);return}o&&(o.value=""),t&&(t.classList.remove("is-ready"),t.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),w()}catch{t&&(t.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function k(){document.getElementById("bk2-settings-download")?.addEventListener("click",T),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",N),document.getElementById("bk2-settings-apply")?.addEventListener("click",L),document.getElementById("bk2-clear-history")?.addEventListener("click",R),document.getElementById("bk2-pack-export")?.addEventListener("click",x),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",c),document.getElementById("bk2-pack-apply")?.addEventListener("click",n),document.getElementById("bk2-assets-export")?.addEventListener("click",W),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",s),document.getElementById("bk2-assets-apply")?.addEventListener("click",d),P(),w(),B()}let h=null,C=null;async function w(){let o=document.getElementById("bk2-pack-summary");if(o)try{let t=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!t.ok){o.textContent=ServerI18n.t("backupPreviewUnavailable");return}let a=await t.json(),e=(a.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:a.file_count||0,mb:e})}catch{o.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function x(){let o=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(o?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function B(){let o=document.getElementById("bk2-assets-summary");if(o)try{let t=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!t.ok){o.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let a=await t.json(),e=(a.total_bytes/(1024*1024)).toFixed(2);o.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:a.file_count||0,mb:e})}catch{o.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function W(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let I={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},p={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function l(o){return!o||!o.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(o.map(t=>{let a=t&&p[t.code];return"  "+t.path+" \u2014 "+(a?ServerI18n.t(a):t.reason)}))}function v(o){return(o||[]).map(t=>{let a=t&&I[t.code];return"  "+t.path+" \u2014 "+(a?ServerI18n.t(a):t.reason)})}async function c(){let t=document.getElementById("bk2-pack-upload")?.files?.[0];if(!t){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(t.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let a=new FormData;a.append("file",t);let e=document.getElementById("bk2-pack-diff"),i=document.getElementById("bk2-pack-apply");try{let g=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:a}),$=await g.json().catch(()=>({}));if(!g.ok||!$.ok){e&&(e.hidden=!1,e.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify($.errors||$,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),i&&(i.disabled=!0),h=null;return}if(e){e.hidden=!1;let E=[],S=$.manifest||{};E.push("manifest version: "+(S.version||"?")),E.push("generated_at: "+(S.generated_at?new Date(S.generated_at*1e3).toISOString():"\u2014")),$.credentials==="omitted"&&E.push(ServerI18n.t("backupCredentialsKept")),E.push(""),E.push("Will write "+($.members?.length||0)+" files:"),($.members||[]).forEach(_=>{E.push("  "+_.label+"/"+_.path.split("/").slice(1).join("/")+" ("+(_.size||0)+" B)")}),$.skipped?.length&&(E.push(""),E.push("Skipped "+$.skipped.length+" entries:"),E.push(...v($.skipped))),E.push(...l($.merged)),e.textContent=E.join(`
`)}h=t,i&&(i.disabled=!1,i.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:$.members?.length||0}),!0)}catch(g){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:g.message||""}),!1)}}async function n(){if(!h){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let t=new FormData;t.append("file",h);try{let e=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:t})).json().catch(()=>({})),i=document.getElementById("bk2-pack-diff");if(i){i.hidden=!1;let g=[];e.ok?(g.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),g.push(""),g.push("Applied "+(e.applied||0)+" files"),e.restart_required&&g.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),e.skipped?.length&&(g.push("Skipped "+e.skipped.length+" entries:"),g.push(...v(e.skipped))),g.push(...l(e.merged))):(g.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),e.restart_required&&g.push(ServerI18n.t("backupRestartRequired")),g.push(JSON.stringify(e.errors||e,null,2))),i.textContent=g.join(`
`)}if(e.ok){let g=e.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(g,{n:e.applied}),!0),h=null;let $=document.getElementById("bk2-pack-apply");$&&($.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(a){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:a.message||""}),!1)}}async function s(){let t=document.getElementById("bk2-assets-upload")?.files?.[0];if(!t){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(t.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let a=new FormData;a.append("file",t);let e=document.getElementById("bk2-assets-diff"),i=document.getElementById("bk2-assets-apply");try{let g=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:a}),$=await g.json().catch(()=>({}));if(!g.ok||!$.ok){e&&(e.hidden=!1,e.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify($.errors||$,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),i&&(i.disabled=!0),C=null;return}if(e){e.hidden=!1;let E=[],S=$.manifest||{};E.push("manifest version: "+(S.version||"?")),E.push("generated_at: "+(S.generated_at?new Date(S.generated_at*1e3).toISOString():"\u2014")),E.push(""),E.push("Will write "+($.members?.length||0)+" asset files:"),($.members||[]).forEach(_=>{E.push("  "+_.path+" ("+(_.size||0)+" B)")}),$.skipped?.length&&(E.push(""),E.push("Skipped "+$.skipped.length+" entries:"),$.skipped.forEach(_=>E.push("  "+_.path+" \u2014 "+_.reason))),e.textContent=E.join(`
`)}C=t,i&&(i.disabled=!1,i.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:$.members?.length||0}),!0)}catch(g){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:g.message||""}),!1)}}async function d(){if(!C){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let t=new FormData;t.append("file",C);try{let e=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:t})).json().catch(()=>({})),i=document.getElementById("bk2-assets-diff");if(i){i.hidden=!1;let g=[];e.ok?(g.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),g.push(""),g.push("Applied "+(e.applied||0)+" files"),e.skipped?.length&&g.push("Skipped "+e.skipped.length+" (see above)")):(g.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),g.push(JSON.stringify(e.errors||e,null,2))),i.textContent=g.join(`
`)}if(e.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:e.applied}),!0),C=null;let g=document.getElementById("bk2-assets-apply");g&&(g.disabled=!0),B()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(a){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:a.message||""}),!1)}}function r(){let o=document.querySelector(".admin-dash-grid"),t=document.getElementById(m);if(!o||!t)return;let a=(o.dataset.activeLeaf||o.dataset.activeRoute)==="backup";t.style.display=a?"":"none",!(!a||t.dataset.bound)&&(t.dataset.bound="1",k())}function u(){let o=document.getElementById("settings-grid");!o||document.getElementById(m)||(o.insertAdjacentHTML("beforeend",f()),r())}function b(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",u),document.addEventListener("admin-route-applied",r),u())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",b):b()})()});var sn=be(()=>{(function(){let m=f=>ServerI18n.t(f);function y(f,T,{act:F,order:D="votes",spotlight:N,liked:L=new Set,find:R="",unanswered:P=!1}){let A=N!==void 0,k=JSON.stringify([T,D,N,[...L],R,P,document.documentElement.lang]);if(f._snapshot===k)return;let h=f.contains(document.activeElement)&&document.activeElement.dataset.control;f._snapshot=k,f.replaceChildren();let C=T.filter(x=>A&&x.id===N||(!P||x.state!=="answered")&&(!R||x.text.toLowerCase().includes(R)));C.length||(f.textContent=T.length?ServerI18n.t("liveFeedNoMatches"):m("stageEmpty")),C.sort((x,B)=>A&&(B.id===N)-(x.id===N)||B.pinned-x.pinned||(x.state==="answered")-(B.state==="answered")||(D==="votes"?B.votes-x.votes:0)||B.created-x.created);for(let x of C){let l=function(v,c,n=!1){let s=document.createElement("button");s.type="button",s.dataset.control=x.id+c,s.textContent=v,s.disabled=n,s.onclick=()=>F(x.id,c,T),p.appendChild(s)};var w=l;let B=document.createElement("article"),W=document.createElement("strong");W.textContent=x.text;let I=document.createElement("small");A&&x.id===N&&(B.className="is-projected"),I.textContent=[A&&x.id===N&&m("stageOnAir"),x.pinned&&m("stagePinned"),x.source==="slido"&&"Slido",x.state!=="open"&&m("stage"+x.state),x.copies>1&&"\xD7 "+x.copies].filter(Boolean).join(" \xB7 "),B.append(W,I);let p=document.createElement("div");p.className="stage-line",A?(p.append(m("stageLikes")+" "+x.votes),l(m(x.pinned?"stageUnpin":"stagePin"),"pin"),l(m(N===x.id?"stageHide":"stageProject"),"project"),x.state!=="answered"&&l(m("stageanswered"),"answered"),x.state!=="later"&&l(m("stagelater"),"later"),x.state!=="open"&&l(m("stageReopen"),"open"),T.length>1&&l(m("stageMerge"),"merge")):l(m(L.has(x.id)?"stageLiked":"stageLike")+" \xB7 "+x.votes,"vote",L.has(x.id)||x.state==="answered"),B.append(p),f.append(B)}h&&Array.from(f.querySelectorAll("button")).find(x=>x.dataset.control===h)?.focus({preventScroll:!0})}window.StageBoard={render:y}})()});var on=be(()=>{(function(){let m=D=>ServerI18n.t(D),y=(D,N,L=!1)=>`<button type="button" data-stage="${D}" class="admin-ui-action${L?" is-danger":""}">${m("stage"+N)}</button>`,f=(D,N)=>`<details><summary><span>${m("stage"+D)}</span><small data-summary="${D}"></small></summary>${N}</details>`;function T(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${y("discard","Discard")}${y("stop","Stop",!0)}
      </div>
      ${f("Rehearsal",`<p data-practice-note>${m("stagePracticeNote")}</p>
        <div class="stage-line">${y("rehearse","Begin")}${y("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${m("stageSample")}" maxlength="120" value="${m("stageSample")}">
          <div class="stage-line">
            <label>${m("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${m("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${m("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${m("stageEffect")}</label>
            ${y("sample","SendTest")}
          </div>
        </div>`)}
      ${f("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${m("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${m("stageMode")}"><option value="scroll">${m("stageFollow")}</option>
            <option value="local">${m("stageLocal")}</option><option value="top_fixed">${m("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${y("notice","SendNow")}
        </div>`)}
      ${f("Board",`<label><input type="checkbox" data-stage="questions"> ${m("stageCollect")}</label>
        <p>${m("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${m("stageFind")}" placeholder="${m("stageFind")}">
            <select data-sort aria-label="${m("stageSort")}"><option value="votes">${m("stageLikes")}</option><option value="recent">${m("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${m("stageUnanswered")}</label>
          </div>
          <div class="stage-list"></div>
        </div>`)}
      ${f("Density",`<label><input type="checkbox" data-auto> ${m("stageAdaptive")}</label>
        <p>${m("stageDensityNote")}</p>
        <div class="stage-line"><label>${m("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${y("density","Apply")}</div>`)}
    </div>`}function F(D,N){let L=p=>D.querySelector(p),R=L("[data-notice]"),P=L('[data-stage="notice"]'),A=D.closest(".admin-broadcast-page").querySelector("[data-pressure]"),k,h=!1;function C(){L("[data-length]").textContent=R.value.length+" / 500",P.disabled=h||!k||k.stopped||k.stage.rehearsing||!R.value.trim()}R.addEventListener("input",C),C();async function w(p,l="control"){try{let v=await window.csrfFetch("/admin/broadcast/"+l,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});if(v.status===409)return window.showToast?.(m("stageChanged"),!1),N();if(!v.ok)throw new Error;l==="send"?(R.value.trim()===p.text&&(R.value=""),window.showToast?.(m("stageSent"),!0)):p.action==="density"&&window.showToast?.(m("stageDone"),!0)}catch{window.showToast?.(m("stageFailed"),!1)}await N()}async function x(p,l,v){let c=k?.control_version??null,n;if(l==="merge"){let s=document.createElement("select");if(s.className="admin-ui-select",s.setAttribute("aria-label",m("stageMergeInto")),v.filter(d=>d.id!==p).forEach(d=>s.add(new Option(d.text,d.id))),!await window.HudConfirm.open({title:m("stageMergeInto"),body:s,confirmLabel:m("stageMerge")}))return;n=s.value}return w({action:"question",id:p,operation:l,target:n,expected_version:c})}D.addEventListener("click",async p=>{let l=p.target.closest("[data-stage]");if(!l||!k)return;let v=l.dataset.stage,c=k?.control_version??null;if((v==="stop"||v==="discard")&&!await window.HudConfirm.open({titleText:l.textContent,severity:"danger",bodyText:m(v==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:l.textContent}))return;let n={action:v,expected_version:c};if(v==="notice"){let s=R.value.trim();if(!s||h)return;let d=L("[data-kind]").value;h=!0,C();try{await w({text:s,expected_version:c,layout:d==="local"?"scroll":d,localOnly:d==="local"},"send")}finally{h=!1,C()}return}v==="sample"&&Object.assign(n,{count:Number(L("[data-count]").value),size:Number(L("[data-size]").value),text:L("[data-sample-text]").value||m("stageSample"),color:L("[data-color]").value,effect:L("[data-effect]").checked}),v==="questions"&&(n.enabled=l.checked),v==="density"&&Object.assign(n,{enabled:L("[data-auto]").checked,seconds:Number(L("[data-age]").value)}),l.disabled=!0;try{await w(n)}finally{l.disabled=!1,k&&I(k)}});function B(){if(!k)return;let p=k.stage;window.StageBoard.render(L(".stage-list"),p.questions,{act:x,order:L("[data-sort]").value,spotlight:p.spotlight,find:L("[data-find]").value.trim().toLowerCase(),unanswered:L("[data-unanswered]").checked})}L("[data-sort]").onchange=B,L("[data-find]").oninput=B,L("[data-unanswered]").onchange=B;let W;function I(p){if(!p?.stage)return;k=p;let l=p.stage,v=l.pending,c=p.queue_size+v.count;A.textContent=[p.stopped?m("stageStopped"):l.rehearsing?m("stageRehearsal"):"",l.confirmed!=null?m("stageConfirmed")+" "+l.confirmed+" / "+p.overlay_count:"",m("stageWaiting")+" "+c,v.count>(v.expiring||0)?m("stageEstimate")+" "+v.seconds+" s":"",v.expiring?m("stageExpiring")+" "+v.expiring:"",m("stageActive")+" "+v.active+" / "+(v.cap||"\u221E")].filter(Boolean).join(" \xB7 "),L('[data-stage="discard"]').disabled=!c,L('[data-stage="stop"]').disabled=!!p.stopped,L('[data-stage="rehearse"]').hidden=l.rehearsing,L('[data-stage="rehearse"]').disabled=!!p.stopped||!p.overlay_count||p.session?.status==="live",L('[data-stage="finish"]').hidden=!l.rehearsing,L("[data-samples]").hidden=!l.rehearsing,C();let n=p.stopped?m("stageStopped"):p.session?.status==="live"?m("stageLiveNote"):p.overlay_count?"":ServerI18n.t("uiDisplayNoClients");L("[data-practice-note]").textContent=!l.rehearsing&&n||m("stagePracticeNote");let s=p.stopped?m("stageStopped"):l.rehearsing?m("stageRehearsal"):p.mode==="standby"?m("stageStandbyNotice"):"";L("[data-notice-note]").hidden=!s,L("[data-notice-note]").textContent=s,L('[data-summary="Board"]').textContent=l.questions_enabled?(l.spotlight?m("stageOnAir")+" \xB7 ":"")+l.questions.length:ServerI18n.t("notifStateDisabled"),L('[data-summary="Density"]').textContent=l.adaptive?l.max_age+" s":ServerI18n.t("notifStateDisabled"),L('[data-stage="questions"]').checked=l.questions_enabled,L("[data-questions]").hidden=!l.questions_enabled,W!==String(l.adaptive)+l.max_age&&(L("[data-auto]").checked=l.adaptive,L("[data-age]").value=l.max_age,W=String(l.adaptive)+l.max_age),B()}return I}window.AdminStage={template:T,bind:F}})()});var rn=be(()=>{(function(){"use strict";let m="admin-broadcast-v2-page",y="/admin/broadcast/status",f="/admin/broadcast/toggle",T={mode:null},F=0,D=null,N,L,R;async function P(){let u=++F;try{let b=await fetch(y,{credentials:"same-origin"});if(!b.ok)return!1;let o=await b.json();return u!==F||!["live","standby"].includes(o.mode)?!1:(D=o.session||null,T=o,N?.(o),Number.isInteger(o.overlay_count)&&o.overlay_count>=0?R=o.overlay_count:A(u),k(),c(),!0)}catch{return!1}}async function A(u){let b=null;try{let o=await fetch("/overlay_status",{credentials:"same-origin"});if(o.ok){let t=(await o.json()).overlay_count;Number.isInteger(t)&&t>=0&&(b=t)}}catch{}u===F&&(R=b,k(),c())}function k(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:D,live:T.mode==null?null:T.mode==="live",count:R}}))}async function h(u,b){try{let o=await window.csrfFetch(f,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:u,...b})});if(!o.ok){if(o.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let t=await o.json().catch(()=>({}));throw new Error(t&&t.error?t.error:`HTTP ${o.status}`)}return T={...T,...await o.json(),stopped:!1},N?.(T),F+=1,k(),!0}catch(o){return console.warn("[admin-broadcast] toggle failed:",o),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:o&&o.message||""}),!1),!1}}function C(u,b){let o=u==null?"uiDisplayUnknown":u?b>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",t=b==null?ServerI18n.t("uiDisplayCountUnknown"):b===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:b});return ServerI18n.t(o)+" \xB7 "+t}function w(u){return u?"broadcastBigPause":"broadcastBigResume"}async function x(u){let b=u?"standby":"live";if(!await P()||T.mode!==b||T.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let o={expected:b,expected_version:T.control_version},t=!!T.stopped,a=T.queue_size+(T.stage?.pending?.count||0);if(u&&(a||T.stopped)){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",ServerI18n.t("stageWaiting")),i.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+a,"play")),i.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:a?i:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;o.discard=i.value==="discard",o.resume=t}let e=await h(u?"live":"standby",o);return e||await P(),e&&window.showToast&&window.showToast(ServerI18n.t(u?"broadcastToastResumed":"broadcastToastPaused"),!0),c(),e}async function B(){return await P()?x(T.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function W(){if(!T.control_version&&!await P()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let u=T.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let o=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:u})});if(o.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await P();return}o.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:o.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:x,toggleDisplay:B,clearScreen:W,statusText:C,toggleKey:w};function I(){let u=b=>ServerI18n.t(b);return`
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
                    disabled data-i18n="loading">${u("loading")}</button>
          </div>
          ${window.AdminStage?.template()||""}
          <div class="admin-bc-v5__session-ctx" data-bc-session-ctx hidden>
            <div class="admin-bc-v5__session-row">
              <span class="admin-bc-v5__session-id" data-bc-session-id>\u2014</span>
              <span class="admin-bc-v5__spacer"></span>
              <a class="admin-bc-v5__session-link" href="#/sessions"
                 data-i18n="broadcastManageSessionsLink">${u("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`}let p=0,l=!1;async function v(){if(!l){l=!0;try{!await P()&&T.mode==null&&(R=null,c())}finally{l=!1}}}function c(){let u=document.getElementById(m);if(!u)return;let b=T.mode==null?null:T.mode==="live",o=b&&R>0?"live":b===!1?"standby":"unavailable",t=(S,_)=>{S&&S.textContent!==_&&(S.textContent=_)};u.dataset.bcState=o;let a=u.querySelector("[data-bc-statedot]");a&&(a.dataset.state=o);let e=u.querySelector("[data-bc-statelabel]");e&&(t(e,C(b,R)),e.dataset.state=o);let i=u.querySelector("[data-bc-big]");i&&(i.disabled=b==null||!!T.stage?.rehearsing,i.dataset.i18n=i.disabled?R===void 0?"loading":"uiDisplayRetrying":w(b),T.stage?.rehearsing&&(i.dataset.i18n="stageRehearsal"),T.stopped&&(i.dataset.i18n="stageResume"),t(i,ServerI18n.t(i.dataset.i18n)));let g=D||{},$=!!(g.id||g.name),E=u.querySelector("[data-bc-session-ctx]");E&&(E.hidden=!$),$&&t(u.querySelector("[data-bc-session-id]"),String(g.name||g.id))}function n(){let u=document.getElementById(m);u&&(N=window.AdminStage?.bind(u.querySelector("#stage-tools"),P),u.querySelector("[data-bc-big]")?.addEventListener("click",()=>x(T.mode!=="live")),u.querySelector("[data-bc-clear]")?.addEventListener("click",W))}function s(){let u=document.getElementById(m),b=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,o=b==="overlay"||b==="broadcast";if(!document.hidden&&u&&(o||b==="live")?!L&&window.EventSource&&(L=new EventSource("/admin/broadcast/events"),L.onmessage=v):L&&(L.close(),L=null),u&&(u.style.display=o?"":"none"),!o&&b!=="live"||!u||document.hidden){clearInterval(p),p=0;return}c(),!p&&(v(),p=setInterval(v,5e3))}function d(){let u=document.getElementById("settings-grid");!u||document.getElementById(m)||(u.insertAdjacentHTML("afterbegin",I()),n(),s())}function r(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",s),document.addEventListener("visibilitychange",s),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r()})()});var ln=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function y(ee,G){return window.ServerI18n?window.ServerI18n.t(ee,G):ee}let f=["keyword","regex","rate_limit","fingerprint"],T={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},F=["block","replace","allow","review"],D={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},N={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},L={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},R=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function P(ee){switch(ee.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:ee.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:ee.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:ee.action||"block"}}}function A(ee,G){return ee==="keyword"?G==="block"?"word":"keyword":ee==="regex"?G==="replace"?"replace":"regex":ee}function k(ee){return ee==="permanent"||ee==="session"?{lifetime:ee}:ee==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(ee,10)}}function h(ee){let G=new Date(ee*1e3),J=re=>String(re).padStart(2,"0"),Z=`${J(G.getHours())}:${J(G.getMinutes())}`,te=new Date;return G.toDateString()===te.toDateString()?Z:`${G.getMonth()+1}/${G.getDate()} ${Z}`}function C(ee){return ee.lifetime==="session"?y("blkLifeSession"):ee.lifetime==="timed"&&ee.expires_at?y("blkLifeUntil",{time:h(ee.expires_at)}):y("msgDrawerPermanent")}function w(ee){return ee.type==="rate_limit"?y("blkRateSummary",{n:ee.max_count||5,s:ee.window_sec||60}):ee.type==="replace"?`${ee.pattern}  \u2192  ${ee.replacement||""}`:ee.pattern}let x=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function B(ee,G){return G.find(J=>J.type==="regex"&&J.pattern===ee.pattern&&J.action===ee.action)}let W=[],I="all",p=null,l=!1,v=new Set,c=0,n=0,s=!0;function d(ee,G,J){return ee.map(Z=>`<option value="${m(Z)}"${Z===J?" selected":""}>${m(G(Z))}</option>`).join("")}function r(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(y("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${m(y("modAddWordPlaceholder"))}" aria-label="${m(y("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${m(y("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${m(y("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${m(y("blkMatchLabel"))}">
              ${d(f,ee=>y(T[ee]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${m(y("blkActionLabel"))}">
              ${d(F,ee=>y(D[ee]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${m(y("blkLifetimeLabel"))}">
              ${R.map(ee=>`<option value="${ee.value}">${m(y(ee.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${m(y("fltColReplacement"))}" aria-label="${m(y("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${m(y("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${m(y("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${x.map(ee=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${ee.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${m(y(ee.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(f).map(ee=>`
              <button type="button" class="seg-item${ee==="all"?" is-active":""}" data-scope="${ee}">
                ${m(y(ee==="all"?"fltChipAll":T[ee]))}
                <span class="admin-block-scope-count" data-scope-count="${ee}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${m(y("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${m(y("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${m(y("uiColPriority"))} \xB7 ${m(y("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${m(y("sampleText"))}" aria-label="${m(y("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${m(y("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${m(y("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function u(ee){let G=P(ee),J=m(ee.id);return`
      <div class="hud-rule-row admin-block-row${ee.enabled?"":" is-off"}" data-rule-id="${J}" data-rule-type="${m(ee.type)}"
        style="${ee.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${m(w(ee))}</span>
        <span class="admin-block-row__meta">
          <span>${m(y(T[G.match]))}</span>
          <span class="admin-block-row__action" data-action="${m(G.action)}">${m(y(D[G.action]||"fltActBlock"))}</span>
          <span>${m(C(ee))}</span>
        </span>
        <label class="admin-block-row__toggle" title="${m(ee.enabled?y("enabled"):y("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${J}" ${ee.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${ee.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${J}">${m(y("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${J}" title="${m(y("deleteRule"))}" aria-label="${m(y("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function b(){let ee=document.getElementById("blockRuleList");if(!ee)return;let G={all:W.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};W.forEach(re=>{G[P(re).match]+=1}),Object.keys(G).forEach(re=>{let le=document.querySelector(`[data-scope-count="${re}"]`);le&&(le.textContent=String(G[re]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",W.length||"");let J=W.filter(re=>re.lifetime==="session").length,Z=document.getElementById("blockRuleClearSession");Z&&(Z.hidden=J===0);let te=I==="all"?W:W.filter(re=>P(re).match===I);ee.innerHTML=te.map(u).join(""),o(te.length===0),t()}function o(ee){let G=document.querySelector("[data-block-list-group]"),J=document.querySelector("[data-block-empty]");if(!(!G||!J)&&(G.hidden=ee,J.hidden=!ee,J.innerHTML="",!!ee))if(window.AdminEmpty){let Z=window.AdminEmpty.renderCustom({icon:"\u2298",title:y("blkEmpty"),accent:"var(--color-ink-error)"});Z.dataset.emptyKind="filters",J.appendChild(Z)}else J.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${m(y("blkEmpty"))}</div>`}function t(){x.forEach(ee=>{let G=document.querySelector(`[data-flt-quick-id="${ee.id}"]`);if(!G)return;let J=B(ee,W),Z=!!J&&J.enabled!==!1;G.classList.toggle("is-active",Z),G.setAttribute("aria-pressed",Z?"true":"false")})}let a=0;async function e(){let ee=++a;try{let G=await window.csrfFetch("/admin/filters/list");if(!G.ok)throw new Error("HTTP "+G.status);let J=await G.json();if(ee!==a)return;W=Array.isArray(J.rules)?J.rules:[],s=J.session_live!==!1}catch(G){if(ee!==a)return;console.error("Failed to fetch block rules:",G),window.showToast(y("fetchFiltersFailed"),!1)}b(),i()}function i(){let ee=g("blockRuleLifetime");if(!ee)return;let G=ee.querySelector('option[value="session"]'),J=s||!!(p&&p.lifetime==="session");G&&(G.hidden=!J,G.disabled=!J),!J&&ee.value==="session"&&(ee.value="permanent")}function g(ee){return document.getElementById(ee)}function $(){let ee=g("blockRuleMatch").value,G=g("blockRuleAction"),J=N[ee];Array.from(G.options).forEach(Z=>{Z.disabled=J.indexOf(Z.value)===-1}),J.indexOf(G.value)===-1&&(G.value=J[0]),G.disabled=J.length===1,g("blockRuleInput").placeholder=y(L[ee]),g("blockRuleReplacement").hidden=G.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(Z=>{Z.hidden=ee!=="rate_limit"})}function E(){let ee=g("blockRuleMatch").value,G=g("blockRuleAction").value,J=g("blockRuleInput").value||"",Z={type:A(ee,G),pattern:ee==="regex"?J:J.trim(),action:G,priority:parseInt(g("blockRulePriority").value,10)||0};return p&&p.type===Z.type&&(Z.type==="fingerprint"||Z.type==="rate_limit")&&(Z.action=p.action||G),Z.type==="replace"&&(Z.replacement=g("blockRuleReplacement").value||""),Z.type==="rate_limit"&&(Z.max_count=parseInt(g("blockRuleMaxCount").value,10)||5,Z.window_sec=parseFloat(g("blockRuleWindowSec").value)||60),Object.assign(Z,k(g("blockRuleLifetime").value))}function S(ee,G){let J=ee&&ee.code;return y(J==="duplicate"?"blkErrDuplicate":J==="invalid_regex"?"blkErrRegex":J==="unsafe_regex"?"blkErrUnsafe":J==="regex_timeout"?"blkErrTimeout":J==="no_session"?"blkErrNoSession":J==="save_failed"?"blkErrNotSaved":J==="conflict"?"blkErrConflict":J==="regex_busy"?"blkErrBusy":G)}function _(){c+=1,p=null,g("blockRuleInput").value="",g("blockRuleReplacement").value="",g("blockRuleMatch").value="keyword",g("blockRuleAction").value="block";let ee=g("blockRuleLifetime"),G=ee.querySelector('option[value="keep"]');G&&G.remove(),ee.value="permanent",g("blockRulePriority").value="0",g("blockRuleSubmit").textContent=y("modAddWordBtn"),g("blockRuleCancel").hidden=!0,$(),i()}function V(ee){c+=1,p=ee;let G=P(ee);g("blockRuleMatch").value=G.match,$(),g("blockRuleAction").value=G.action,g("blockRuleInput").value=ee.pattern||"",g("blockRuleReplacement").value=ee.replacement||"",g("blockRuleMaxCount").value=String(ee.max_count||5),g("blockRuleWindowSec").value=String(ee.window_sec||60),g("blockRulePriority").value=String(ee.priority||0);let J=g("blockRuleLifetime"),Z=J.querySelector('option[value="keep"]');if(Z&&Z.remove(),ee.lifetime==="timed"&&ee.expires_at){let te=document.createElement("option");te.value="keep",te.textContent=C(ee),J.insertBefore(te,J.firstChild),J.value="keep"}else J.value=ee.lifetime==="session"?"session":"permanent";$(),i(),g("blockRuleSubmit").textContent=y("blkSave"),g("blockRuleCancel").hidden=!1,g("blockRuleInput").focus()}async function O(){if(l)return;let ee=E();if(!ee.pattern&&ee.type!=="rate_limit"){window.showToast(y("patternRequired"),!1),g("blockRuleInput").focus();return}let G=p,J=c,Z=()=>J===c,te=G?"/admin/filters/update":"/admin/filters/add",re=G?{rule_id:G.id,updates:ee}:ee,le=g("blockRuleSubmit"),ye=++n;l=!0,G&&v.add(G.id),le&&(le.disabled=!0);try{let Le=await window.csrfFetch(te,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(re)}),xe=await Le.json().catch(()=>({}));if(G&&Le.status===404){Z()&&_(),await e(),window.showToast(y("blkErrGone"),!1);return}if(!Le.ok){window.showToast(S(xe,G?"updateRuleFailed":"addRuleFailed"),!1);return}Z()&&_(),await e(),G?window.showToast(y("blkUpdated"),!0):window.AdminQuickAction&&xe.rule_id?window.AdminQuickAction.fire({label:y("blkAdded",{pattern:ee.pattern||w(ee)}),undo:{label:y("histUndo"),run:async()=>{if(!await U(xe.rule_id))throw new Error("remove failed")}}}):window.showToast(y("ruleAdded"),!0)}catch(Le){console.error("Save block rule error:",Le),window.showToast(y(G?"updateRuleFailed":"addRuleFailed"),!1)}finally{G&&v.delete(G.id),ye===n&&(l=!1),le&&(le.disabled=!1)}}async function U(ee){let G=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:ee})});return G.ok&&await e(),G.ok}async function q(ee){let G=W.find(Z=>Z.id===ee);if(await window.HudConfirm?.open({icon:"\u2298",title:y("filtersDeleteTitle"),severity:"danger",bodyText:G?w(G):"",confirmLabel:y("filtersDeleteConfirm")}))try{await U(ee)?(p&&p.id===ee&&_(),window.showToast(y("ruleDeleted"),!0)):window.showToast(y("deleteRuleFailed"),!1)}catch(Z){console.error("Delete block rule error:",Z),window.showToast(y("deleteRuleFailed"),!1)}}let K={};async function M(ee,G){try{let J=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:ee,updates:{enabled:G}})}),Z=await J.json().catch(()=>({}));if(!J.ok)return window.showToast(S(Z,"updateRuleFailed"),!1),!1;let te=W.find(re=>re.id===ee);return te&&(te.enabled=G),t(),!0}catch(J){return console.error("Toggle block rule error:",J),window.showToast(y("updateRuleFailed"),!1),!1}}function H(ee,G){let J=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(re=>re.dataset.ruleId===ee);if(!J)return;let Z=J.querySelector(".filter-toggle-cb");Z&&(Z.checked=G);let te=J.querySelector(".admin-filter-toggle-dot");te&&(te.classList.toggle("is-on",G),te.classList.toggle("is-off",!G)),J.classList.toggle("is-off",!G),J.style.opacity=G?"":"0.45"}async function z(ee,G){let J=K[ee]||(K[ee]={want:G,busy:!1});if(J.want=G,J.busy)return null;J.busy=!0;try{let Z;do if(Z=J.want,!await M(ee,Z))return await e(),!1;while(J.want!==Z);return H(ee,Z),!0}finally{delete K[ee]}}async function ae(){let ee=W.filter(J=>J.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:y("blkClearSessionTitle"),severity:"danger",bodyText:y("blkClearSessionBody",{n:ee}),confirmLabel:y("blkClearSession")}))try{let J=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),Z=await J.json().catch(()=>({}));if(!J.ok)throw new Error("HTTP "+J.status);window.showToast(y("blkClearedSession",{n:Z.removed||0}),!0),await e()}catch(J){console.error("Clear session rules error:",J),window.showToast(y("deleteRuleFailed"),!1)}}async function se(ee){let G=x.find(te=>te.id===ee);if(!G)return;let J=y(G.key),Z=B(G,W);if(Z&&Z.enabled===!1){await z(Z.id,!0)&&(window.showToast(y("filtersToastEnabled",{label:J}),!0),await e());return}if(Z){let te=await U(Z.id).catch(()=>!1);window.showToast(te?y("filtersToastDisabled",{label:J}):y("filtersToastDisableFailed"),te);return}try{let te=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:G.pattern,action:G.action,priority:50,lifetime:s?"session":"permanent"})});if(!te.ok){let re=await te.json().catch(()=>({}));window.showToast(y("filtersToastEnableFailed",{msg:S(re,"addRuleFailed")}),!1);return}window.showToast(y("filtersToastEnabled",{label:J}),!0),await e()}catch{window.showToast(y("filtersToastEnableFailed",{msg:""}),!1)}}async function ve(){let ee=g("filterTestText"),G=g("filterTestResult"),J=(ee.value||"").trim();if(!J){window.showToast(y("sampleTextRequired"),!1),ee.focus();return}let Z=E();if(!Z.pattern&&Z.type!=="rate_limit"){window.showToast(y("patternRequired"),!1),g("blockRuleInput").focus();return}G.textContent=y("testing");try{let te=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:Z,text:J})}),re=await te.json().catch(()=>({}));if(!te.ok){G.textContent=S(re,"testError");return}let le={block:y("blocked"),replace:y("replaced"),allow:y("allowed"),review:y("fltActReview")}[re.action]||y("noMatch");G.dataset.verdict=re.action||"pass",G.textContent=re.action==="replace"?`${le} \u2192 ${re.text||""}`:le}catch(te){console.error("Test block rule error:",te),G.textContent=y("testError")}}let ke=6,Ie=[],Te=0,he=null;function X(ee){let G=new Date(ee*1e3),J=Z=>String(Z).padStart(2,"0");return`${J(G.getHours())}:${J(G.getMinutes())}:${J(G.getSeconds())}`}let ne={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function oe(){let ee=g("filterLiveLog");if(ee){if(Ie.length===0){ee.innerHTML=`<div class="admin-block-empty">${m(y("fltNoEvents"))}</div>`;return}ee.innerHTML=Ie.map(G=>{let J=String(G.action||"").toUpperCase(),Z=ne[J]?y(ne[J]):J,te=String(G.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${m(J)}">
        <span class="admin-filter-log-row__time">${m(X(G.ts))}</span>
        <span class="admin-filter-log-row__action">${m(Z)}</span>
        <span class="admin-filter-log-row__text">\u300C${m(G.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${m(y("blkLogRule",{pattern:G.pattern||""}))}${te?" \xB7 "+m(te):""}</span></span>
      </div>`}).join("")}}async function de(){try{let ee=await fetch(`/admin/filters/events?since=${Te}`,{credentials:"same-origin"});if(!ee.ok)return;let G=await ee.json();if(!Array.isArray(G.events)||G.events.length===0)return;for(Ie.unshift(...G.events);Ie.length>ke;)Ie.pop();Te=G.latest_seq||Te,oe()}catch{}}function me(ee){g("blockRuleMatch").addEventListener("change",$),g("blockRuleAction").addEventListener("change",$),g("blockRuleSubmit").addEventListener("click",O),g("blockRuleCancel").addEventListener("click",_),g("blockRuleInput").addEventListener("keydown",Z=>{Z.key==="Enter"&&!Z.isComposing&&(Z.preventDefault(),O())}),g("filterTestBtn").addEventListener("click",ve),g("filterTestText").addEventListener("keydown",Z=>{Z.key==="Enter"&&!Z.isComposing&&(Z.preventDefault(),ve())}),g("blockRuleClearSession").addEventListener("click",ae),ee.querySelector("[data-flt-quick]").addEventListener("click",Z=>{let te=Z.target.closest("[data-flt-quick-id]");te&&se(te.dataset.fltQuickId)});let G=g("blockRuleScope");G.addEventListener("click",Z=>{let te=Z.target.closest("[data-scope]");te&&(I=te.dataset.scope,G.querySelectorAll("[data-scope]").forEach(re=>re.classList.toggle("is-active",re===te)),b())});let J=g("blockRuleList");J.addEventListener("change",Z=>{let te=Z.target.closest(".filter-toggle-cb");if(!te)return;z(te.dataset.ruleId,te.checked);let re=te.closest(".admin-block-row"),le=re?.querySelector(".admin-filter-toggle-dot");le&&(le.classList.toggle("is-on",te.checked),le.classList.toggle("is-off",!te.checked)),re&&(re.style.opacity=te.checked?"":"0.45")}),J.addEventListener("click",Z=>{let te=Z.target.closest(".filter-delete-btn");if(te)return q(te.dataset.ruleId);let re=Z.target.closest(".block-rule-edit");if(re){let le=W.find(ye=>ye.id===re.dataset.ruleId);le&&!v.has(le.id)&&V(le)}}),he&&he(),he=window.AdminUtils.pollWhileVisible({el:()=>g("filterLiveLog"),intervalMs:4e3,tick:de})}function pe(){let ee=document.getElementById("settings-grid");if(!ee)return;p=null,I="all",l=!1,n+=1,c+=1,ee.insertAdjacentHTML("beforeend",r());let G=document.getElementById("sec-blacklist");me(G),$(),oe(),e()}let _e=!1;document.addEventListener("admin-route-applied",ee=>{let G=!!(ee.detail&&ee.detail.route==="moderation"&&ee.detail.leaf==="blacklist");G&&!_e&&document.getElementById("blockRuleList")&&e(),_e=G});function Ae(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let ee=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{ee()&&pe()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),ee()&&pe()}window.AdminBlockRules={viewOf:P,typeFor:A,lifetimePayload:k,ACTIONS_FOR_MATCH:N,QUICK:x,refresh:e},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ae):Ae()})()});var dn=be(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function y(){return`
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
    `}function f(R){var P=ServerI18n.t("fingerprintState_"+R),A="";return R==="blocked"?A=" is-crimson":R==="flagged"?A=" is-amber":R==="active"?A=" is-cyan":A=" is-mute",'<span class="admin-fp-state'+A+'">'+m(P)+"</span>"}function T(R){if(!R)return"\u2014";try{var P=new Date(R*1e3);return P.toLocaleTimeString()}catch{return String(R)}}function F(R){var P=document.getElementById("adminFingerprintTableWrap");if(P){if(!R||R.length===0){P.innerHTML="";var A=window.AdminEmpty.render("audience");A.dataset.emptyKind="fingerprints",P.appendChild(A);return}var k='<div class="admin-fp-row admin-fp-row--head"><span>'+m(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",h=R.map(function(C){var w=C.blocked|0,x=C.hash||"",B=x.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+m(x)+'"><span class="admin-fp-hash admin-identity-fp" title="'+m(x)+'">fp:'+m(B)+'</span><span class="admin-fp-ip admin-identity-ip">'+m(C.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+m(C.ua||"")+'">'+m(C.ua||"\u2014")+'</span><span class="admin-fp-num">'+(C.msgs|0)+'</span><span class="admin-fp-num">'+(C.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(w>0?"is-crimson":"is-mute")+'">'+w+"</span><span>"+f(C.state||"active")+'</span><span class="admin-fp-ts">'+m(T(C.last_seen))+"</span></div>"}).join("");P.innerHTML=k+h}}async function D(){var R=document.getElementById("adminFingerprintCount");try{var P=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!P.ok)throw new Error("HTTP "+P.status);var A=await P.json(),k=A.records||[];if(F(k),R){var h=A.count||k.length,C=A.flagged!=null?A.flagged:k.filter(function(x){return x.state==="flagged"||x.state==="blocked"}).length;R.textContent=ServerI18n.t("fpCountSummary",{unique:h,flagged:C})}}catch(x){console.error("[admin-fingerprints] fetch failed:",x);var w=document.getElementById("adminFingerprintTableWrap");w&&(w.innerHTML='<span class="hud-pill is-danger">'+m(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function N(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var P=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(P.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await D();else{var A=await P.json().catch(function(){return{}});window.showToast(A.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(k){console.error("[admin-fingerprints] reset error:",k),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function L(){var R=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!R||document.getElementById("sec-fingerprints"))){R.insertAdjacentHTML("beforeend",y());var P=document.getElementById("adminFingerprintRefreshBtn");P&&P.addEventListener("click",D);var A=document.getElementById("adminFingerprintResetBtn");A&&A.addEventListener("click",N)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",L),L(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:D}))})})()});var cn=be(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var m=window.AdminUtils.escapeHtml;let y=(r,u)=>{let b=window.ServerI18n?.t?.(r);return b&&b!==r?b:u||r};document.addEventListener("admin-route-mount",({detail:r})=>{if(r.route!=="widgets"||document.getElementById("sec-widgets"))return;let u=document.getElementById("assets-grid");u&&f(u)});function f(r){let u=document.createElement("div");u.id="sec-widgets",u.className="admin-widgets-page hud-page-stack lg:col-span-2";let b=location.origin+"/overlay";u.dataset.tpl="B",u.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(y("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${m(y("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${m(y("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${m(y("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${m(y("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${m(y("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${m(y("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${m(y("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${m(y("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${m(y("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${m(y("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${m(b)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${m(y("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${m(y("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,r.appendChild(u);let o=document.getElementById("widget-add"),t=u.querySelector("[data-ow-addmenu]");o.addEventListener("click",a=>{a.stopPropagation(),t.hidden=!t.hidden}),t.addEventListener("click",a=>{let e=a.target.closest("[data-ow-add]")?.dataset.owAdd;e&&(t.hidden=!0,D(e))}),document.addEventListener("click",a=>{!t.hidden&&!a.target.closest(".admin-ui-page-actions")&&(t.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",P),u.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let a=u.querySelector("[data-ow-obs-url]")?.textContent||"";navigator.clipboard?.writeText(a).then(()=>window.showToast?.(ServerI18n.t("widgetsToastUrlCopied"),!0),()=>window.showToast?.(ServerI18n.t("widgetsToastCopyFailed"),!1))}),F()}async function T(r,u="GET",b=null){let o={method:u,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(b){let a=document.querySelector('meta[name="csrf-token"]');a&&(o.headers["X-CSRF-Token"]=a.content),o.body=JSON.stringify(b)}return(await fetch("/admin/widgets/"+r,o)).json()}async function F(){try{let r=await T("list");k(r.widgets||[])}catch(r){console.error("[admin-widgets] Load failed:",r)}}async function D(r){let u={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await T("create","POST",{type:r,config:u[r]||{}}),F()}catch(b){console.error("[admin-widgets] Create failed:",b)}}async function N(r){let u=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:u,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await T("delete","POST",{id:r}),F()}catch(o){console.error("[admin-widgets] Delete failed:",o)}}async function L(r,u){try{await T("update","POST",{id:r,config:u}),F()}catch(b){console.error("[admin-widgets] Update failed:",b)}}async function R(r,u,b){try{await T("score","POST",{id:r,team_index:u,delta:b}),F()}catch(o){console.error("[admin-widgets] Score update failed:",o)}}async function P(){let r=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:r,confirmLabel:ServerI18n.t("clearAll")}))try{await T("clear","POST",{}),F()}catch(b){console.error("[admin-widgets] Clear failed:",b)}}let A=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function k(r){let u=document.getElementById("widgets-list");if(u){if(u.innerHTML="",l(r),r.length===0){let b=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});b.dataset.emptyKind="widgets",u.appendChild(b);return}r.forEach(b=>{u.appendChild(B(b))})}}let h={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function C(r){return y("widgetPos_"+String(r||"top-left").replace("-","_"),r||"")}function w(r){let u=r.config||{},b="";r.type==="scoreboard"?b=(u.teams||[]).map(t=>`${t.name} ${t.score}`).join(" \xB7 "):r.type==="ticker"?(b=(u.messages||[])[0]||"",b&&(b=`\u300C${b}\u300D`)):r.type==="label"&&(b=u.text?`\u300C${u.text}\u300D`:"");let o=C(r.position);return b?`${b} \xB7 ${o}`:o}function x(r){return r==="scoreboard"?y("widgetScoreboard"):r==="ticker"?y("widgetTicker"):r==="label"?y("widgetLabel"):r}function B(r){let u=document.createElement("div");u.className="admin-widget-card",r.visible!==!1&&u.classList.add("is-on");let b=document.createElement("button");b.type="button",b.className="admin-widget-summary",b.setAttribute("aria-expanded","false"),b.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+m(h[r.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+m(x(r.type))+'</span><span class="admin-widget-summary-text">'+m(w(r))+"</span>"+(r.visible===!1?'<span class="admin-widget-summary-off">'+m(y("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',u.appendChild(b);let o=document.createElement("div");o.className="admin-widget-card-body",o.hidden=!0,b.addEventListener("click",()=>{o.hidden=!o.hidden,b.setAttribute("aria-expanded",o.hidden?"false":"true"),u.classList.toggle("is-open",!o.hidden)});let t=d(y("widgetPosition"),A,r.position,g=>L(r.id,{position:g}));o.appendChild(t),r.type==="scoreboard"?v(o,r):r.type==="ticker"?c(o,r):r.type==="label"&&n(o,r);let a=document.createElement("div");a.className="admin-widget-card-actions";let e=document.createElement("button");e.type="button",e.className="admin-ui-action admin-widget-card-action",e.textContent=r.visible?y("widgetHide"):y("widgetShow"),e.addEventListener("click",()=>L(r.id,{visible:!r.visible})),a.appendChild(e);let i=document.createElement("button");return i.type="button",i.className="admin-ui-action is-danger admin-widget-card-action",i.textContent=y("remove"),i.addEventListener("click",()=>N(r.id)),a.appendChild(i),o.appendChild(a),u.appendChild(o),u}let W={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function I(r,u){let b="top-left",o=1/0;for(let[t,[a,e]]of Object.entries(W)){let i=r-a/2,g=u-e/2,$=i*i+g*g;$<o&&(o=$,b=t)}return b}function p(r){let u=r.config||{};return r.type==="scoreboard"?(u.teams||[]).map(b=>`${b.name} ${b.score}`).join("  ")||y("widgetScoreboard"):r.type==="ticker"?(u.messages||[])[0]||y("widgetTicker"):r.type==="label"?u.text||y("widgetLabel"):r.type}function l(r){let u=document.querySelector("[data-ow-stage]");if(u){if(u.innerHTML="",!r.length){u.innerHTML='<span class="admin-ow-stage-empty">'+m(y("widgetsStageEmpty"))+"</span>";return}r.forEach(b=>{let o=document.createElement("div");o.className="admin-ow-box is-"+(b.position||"top-left"),b.visible===!1&&o.classList.add("is-off"),o.dataset.owBox=b.id,o.draggable=!0,o.textContent=p(b),o.title=x(b.type),o.addEventListener("dragend",t=>{let a=u.getBoundingClientRect();if(!a.width||!a.height)return;let e=(t.clientX-a.left)/a.width,i=(t.clientY-a.top)/a.height;if(e<0||e>1||i<0||i>1)return;let g=I(e,i);g!==b.position&&L(b.id,{position:g})}),u.appendChild(o)})}}function v(r,u){let b=u.config||{},o=s(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",b.title||"",t=>L(u.id,{title:t}));r.appendChild(o),(b.teams||[]).forEach((t,a)=>{let e=document.createElement("div");e.className="admin-widget-team";let i=document.createElement("input");i.type="color",i.value=t.color||"#38bdf8",i.className="admin-widget-team-color",i.addEventListener("change",()=>{let _=[...b.teams];_[a]={..._[a],color:i.value},L(u.id,{teams:_})}),e.appendChild(i);let g=document.createElement("input");g.type="text",g.value=t.name,g.className="admin-widget-input",g.addEventListener("change",()=>{let _=[...b.teams];_[a]={..._[a],name:g.value},L(u.id,{teams:_})}),e.appendChild(g);let $=document.createElement("span");$.className="admin-widget-team-score",$.textContent=t.score,e.appendChild($);let E=document.createElement("button");E.type="button",E.className="admin-widget-step",E.textContent="\u2212",E.addEventListener("click",()=>R(u.id,a,-1)),e.appendChild(E);let S=document.createElement("button");S.type="button",S.className="admin-widget-step",S.textContent="+",S.addEventListener("click",()=>R(u.id,a,1)),e.appendChild(S),r.appendChild(e)})}function c(r,u){let b=u.config||{},o=document.createElement("div");o.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=window.ServerI18n?.t?.("speed")||"SPEED",o.appendChild(t);let a=document.createElement("input");a.type="range",a.min="10",a.max="200",a.value=b.speed||60,a.style.flex="1",a.addEventListener("change",()=>{L(u.id,{speed:parseInt(a.value)})}),o.appendChild(a);let e=document.createElement("span");e.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",e.textContent=a.value,a.addEventListener("input",()=>{e.textContent=a.value}),o.appendChild(e),r.appendChild(o);let i=document.createElement("div");i.className="admin-widget-row",i.style.alignItems="flex-start";let g=document.createElement("span");g.className="lbl",g.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",i.appendChild(g);let $=document.createElement("textarea");$.className="admin-widget-textarea",$.value=(b.messages||[]).join(`
`),$.rows=3,$.placeholder=ServerI18n.t("widgetTickerPlaceholder"),$.addEventListener("change",()=>{let E=$.value.split(`
`).filter(S=>S.trim());L(u.id,{messages:E})}),i.appendChild($),r.appendChild(i)}function n(r,u){let b=u.config||{};r.appendChild(s(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",b.text||"",o=>L(u.id,{text:o}))),r.appendChild(s(window.ServerI18n?.t?.("size")||"SIZE",String(b.fontSize||24),o=>L(u.id,{fontSize:parseInt(o)||24}),"number"))}function s(r,u,b,o="text"){let t=document.createElement("div");t.className="admin-widget-row";let a=document.createElement("span");a.className="lbl",a.textContent=r,t.appendChild(a);let e=document.createElement("input");return e.type=o,e.value=u,e.className="admin-widget-input",e.addEventListener("change",()=>b(e.value)),t.appendChild(e),t}function d(r,u,b,o){let t=document.createElement("div");t.className="admin-widget-row";let a=document.createElement("span");a.className="lbl",a.textContent=r,t.appendChild(a);let e=document.createElement("select");return e.className="admin-widget-select",u.forEach(i=>{let g=document.createElement("option");g.value=i,g.textContent=i,i===b&&(g.selected=!0),e.appendChild(g)}),e.addEventListener("change",()=>o(e.value)),t.appendChild(e),t}})})()});var un=be(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let m=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function y(){let O=window.ADMIN_ROUTES||{},U={};return m.forEach(q=>{let K=O[q];K&&K.title&&(U[q]={title:K.title,kicker:K.kicker||q.toUpperCase()})}),U}let f=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation",tab:"ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"fingerprints",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],T=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function F(){let O=document.querySelector('meta[name="csrf-token"]');return O&&O.content||""}function D(O,U){if(typeof window.csrfFetch=="function")return window.csrfFetch(O,U);let q=Object.assign({credentials:"same-origin"},U||{}),K=new Headers(U&&U.headers||{});return K.set("X-CSRF-Token",F()),q.headers=K,fetch(O,q)}function N(O,U){typeof window.showToast=="function"&&window.showToast(O,U!==!1)}let L=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>D("/effects/reload",{method:"POST"}).then(O=>N(O.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),O.ok)).catch(()=>N(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>D("/admin/poll/reset",{method:"POST"}).then(O=>N(O.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),O.ok)).catch(()=>N(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return D("/admin/history/clear",{method:"POST"}).then(U=>N(U.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),U.ok)).catch(()=>N(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],R=null,P=null,A=null,k="",h=[],C=[],w=0,x=null,B=null,W=null,I=15e3;function p(O){return String(O??"").replace(/[&<>"']/g,U=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[U])}function l(O,U){if(!U)return 0;let q=String(O||"").toLowerCase(),K=U.toLowerCase(),M=0,H=0,z=0,ae=0;for(;M<q.length&&H<K.length;)q[M]===K[H]?(H++,ae++,z+=2+ae):ae=0,M++;return H<K.length?-1:(q.startsWith(K)&&(z+=10),z)}function v(){let O=document.createElement("div");O.className="admin-cmdk",O.setAttribute("hidden",""),O.setAttribute("aria-hidden","true"),O.innerHTML=`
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
    `,document.body.appendChild(O),R=O,P=O.querySelector(".admin-cmdk-input"),A=O.querySelector(".admin-cmdk-list"),O.addEventListener("click",U=>{U.target.matches("[data-cmdk-close]")&&_()}),P.addEventListener("input",U=>{k=U.target.value,$()}),P.addEventListener("keydown",c),A.addEventListener("click",U=>{let q=U.target.closest("[data-cmdk-idx]");q&&(w=parseInt(q.dataset.cmdkIdx,10)||0,s())})}function c(O){if(O.key==="Escape"){O.preventDefault(),_();return}if(O.key==="ArrowDown"){O.preventDefault(),n(1);return}if(O.key==="ArrowUp"){O.preventDefault(),n(-1);return}if(O.key==="Enter"){O.preventDefault(),s();return}}function n(O){if(!h.length)return;w=(w+O+h.length)%h.length,E();let U=A.querySelector(`[data-cmdk-idx="${w}"]`);U&&U.scrollIntoView({block:"nearest"})}function s(){let O=h[w];if(O){if(O.type==="route")window.location.hash="#/"+O.route,_();else if(O.type==="setting")window.location.hash="#/"+O.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let U=document.getElementById(O.section);U&&(U.scrollIntoView({behavior:"smooth",block:"start"}),U.tagName==="DETAILS"&&!U.open&&(U.open=!0))},80),_();else if(O.type==="message")window.location.hash="#/messages",_();else if(O.type==="user")window.location.hash="#/system",setTimeout(()=>{let U=document.getElementById("sec-fingerprints");U&&U.scrollIntoView({behavior:"smooth",block:"start"})},80),_();else if(O.type==="theme"){let U=window.AdminThemes;(U&&U.activate?U.activate(O.id):Promise.resolve({ok:!1})).then(q=>{q.ok?(N(ServerI18n.t("cmdkThemeApplied",{name:O.label}),!0),W=null):N(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>N(ServerI18n.t("cmdkThemeApplyFailed"),!1)),_()}else if(O.type==="action"){try{let U=O.action&&O.action();U&&typeof U.then=="function"&&U.catch(()=>{})}catch{}_()}}}let d={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function r(O){return Object.entries(y()).map(([U,q])=>{let K=Math.max(l(q.title,O),l(U,O)),M=d[U];return{type:"route",route:U,label:q.title,sub:M?ServerI18n.t(M):"",score:K}}).filter(U=>U.score>=0)}function u(O){let U=y()[O];if(!U)return"";let q="adminRouteTitle_"+O,K=ServerI18n.t(q);return K!==q?K:U.title}function b(O){return f.map(U=>{let q=U.labelKey?ServerI18n.t(U.labelKey):U.label;return{type:"setting",route:U.route,tab:U.tab,section:U.section,label:u(U.route.split("/")[0])?`${u(U.route.split("/")[0])} \u203A ${q}`:q,sub:"",score:l(q,O)}}).filter(U=>U.score>=0)}function o(O){return x?(x.records||[]).map(q=>{let K=q.text||q.message||"",M=q.nickname||q.user||"guest",H=(q.timestamp||"").slice(11,19)||"\u2014",z=(q.fingerprint||q.fp||"").slice(0,8);return{type:"message",label:`${K}  \xB7  @${M}`,sub:z?`${H} \xB7 fp:${z}`:H,score:Math.max(l(K,O),l(M,O))}}).filter(q=>q.score>=0):[]}function t(O){if(!W)return[];let U=W.records||[],q=W.active||"";return U.map(K=>{let M=K.label||K.display_name||K.name||"",H=K.description||ServerI18n.t("cmdkThemeDefaultDesc"),z=K.name===q;return{type:"theme",id:K.name,label:z?ServerI18n.t("cmdkThemeActive",{name:M}):M,sub:H,score:Math.max(l(M,O),l(K.name||"",O),l(H,O))}}).filter(K=>K.score>=0)}function a(O){return L.map(U=>{let q=ServerI18n.t(U.labelKey),K=U.subKey?ServerI18n.t(U.subKey):U.sub;return{type:"action",id:U.id,label:q,sub:K,action:U.action,score:Math.max(l(q,O),l(U.id,O),l(K,O))}}).filter(U=>U.score>=0)}function e(O){return B?(B.records||[]).map(q=>{let K=q.fingerprint||q.fp||q.id||"",M=q.ip||q.last_ip||"",H=q.nickname||"";return{type:"user",label:H?`@${H}  \xB7  ${K.slice(0,12)}\u2026`:`${K.slice(0,12)}\u2026`,sub:`user \xB7 ${M||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(l(K,O),l(M,O),l(H,O))}}).filter(q=>q.score>=0):[]}async function i(){let O=Date.now(),U=[];(!x||O-x.at>I)&&U.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(q=>q.ok?q.json():null).then(q=>{x={at:O,records:q&&q.records||[]}}).catch(()=>{x={at:O,records:[]}})),(!B||O-B.at>I)&&U.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(q=>q.ok?q.json():null).then(q=>{B={at:O,records:q&&q.records||[]}}).catch(()=>{B={at:O,records:[]}})),(!W||O-W.at>I)&&U.push(fetch("/admin/themes",{credentials:"same-origin"}).then(q=>q.ok?q.json():null).then(q=>{W={at:O,records:q&&q.themes||[],active:q&&q.active||""}}).catch(()=>{W={at:O,records:[],active:""}})),U.length&&await Promise.all(U)}let g={actions:5,pages:5,messages:4};async function $(){await i();let O=k.trim(),U={action:a(O),route:r(O),setting:b(O),theme:t(O),message:o(O),user:e(O)};h=[],C=[],T.forEach(q=>{let K=q.types.reduce((M,H)=>M.concat(U[H]||[]),[]).sort((M,H)=>H.score-M.score).slice(0,g[q.id]||5);K.length&&(C.push({id:q.id,labelKey:q.labelKey,from:h.length,count:K.length}),h=h.concat(K))}),w=0,E()}function E(){if(!h.length){A.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let O=[];C.forEach(U=>{O.push(`<li class="admin-cmdk-group" role="presentation">${p(ServerI18n.t(U.labelKey))}</li>`);for(let q=U.from;q<U.from+U.count;q++){let K=h[q],M=q===w;O.push(`
        <li class="admin-cmdk-row ${M?"is-active":""}"
            data-cmdk-idx="${q}" role="option" aria-selected="${M}">
          <span class="admin-cmdk-label">${p(K.label)}</span>
          <span class="admin-cmdk-sub">${p(K.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${M?"\u21B5":""}</span>
        </li>`)}}),A.innerHTML=O.join("")}function S(){R||v(),R.removeAttribute("hidden"),R.setAttribute("aria-hidden","false"),R.classList.add("is-open"),k="",P.value="",$(),setTimeout(()=>P.focus(),20)}function _(){R&&(R.setAttribute("hidden",""),R.setAttribute("aria-hidden","true"),R.classList.remove("is-open"))}function V(){return!!(R&&!R.hasAttribute("hidden"))}window.AdminCommandPalette={open:S,close:_,isOpen:V,toggle:()=>V()?_():S()}})()});var mn=be(()=>{(function(){"use strict";let m="sec-sessions-overview";var y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})},f={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function T(v){if(v=Number(v)||0,v<=0)return"\u2014";var c=Math.floor(v/3600),n=Math.floor(v%3600/60),s=v%60;return c>0?c+"h "+n+"m":n>0?n+"m":s+"s"}function F(v){if(!v)return"\u2014";try{var c=typeof v=="number"?new Date(v<1e12?v*1e3:v):new Date(v);return c.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(v)}}function D(){return'<div id="'+m+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function N(){return'<div class="admin-sessions-th"><span>'+y(ServerI18n.t("sessionsColSession"))+"</span><span>"+y(ServerI18n.t("sessionsColMessages"))+"</span><span>"+y(ServerI18n.t("sessionsColViewers"))+"</span><span>"+y(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function L(v){return v.name||ServerI18n.t("sessionsFallbackName",{id:(v.id||"").slice(0,12)})}function R(){var v=document.getElementById("admin-sessions-table-body");if(v){if(f.loading){window.AdminSkeletons?(v.innerHTML="",v.appendChild(window.AdminSkeletons.listRows({rows:5}))):v.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!f.sessions.length){v.innerHTML="";var c=window.AdminEmpty.render("sessions");c.dataset.emptyKind="sessions",v.appendChild(c);return}var n=f.sessions.map(function(s){var d=y(s.id||"");return'<div class="admin-sessions-tr'+(s.is_live?" is-live":"")+'" data-session-id="'+d+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(s.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+y(L(s))+'<span class="admin-sessions-td-sub">'+y(F(s.started_at))+'</span></span><span class="admin-sessions-td-num">'+(Number(s.msg_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+(Number(s.viewer_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+y(T(s.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+d+'">'+y(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");v.innerHTML=N()+n}}var P=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function A(){var v=document.querySelector("[data-sessions-export]");if(v){if(!f.exportId){v.hidden=!0,v.innerHTML="";return}var c=f.sessions.find(function(s){return s.id===f.exportId});if(!c){f.exportId=null,v.hidden=!0,v.innerHTML="";return}var n=P.map(function(s){return'<button type="button" class="admin-sx-export__seg'+(s.id===f.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+s.id+'" aria-pressed="'+(s.id===f.exportFormat?"true":"false")+'">'+y(ServerI18n.t(s.labelKey))+"</button>"}).join("");v.hidden=!1,v.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+y(ServerI18n.t("sessionsExportTitle",{name:L(c)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+y(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+n+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(f.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+y(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+y(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+y(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+y(ServerI18n.t("sessionsDownloadBtn",{fmt:f.exportFormat.toUpperCase()}))+"</button></div>"}}function k(){if(f.exportId){var v="/admin/sessions/"+encodeURIComponent(f.exportId)+"/export?format="+encodeURIComponent(f.exportFormat)+"&include_pii="+(f.exportPii?"1":"0"),c=document.createElement("a");c.href=v,c.rel="noopener",document.body.appendChild(c),c.click(),c.remove()}}async function h(){var v=f.exportId;if(v)try{var c=await fetch("/admin/sessions/"+encodeURIComponent(v)+"/export?format=json",{credentials:"same-origin"});if(!c.ok)throw new Error("HTTP "+c.status);var n=await c.json(),s=(n.records||[]).slice(0,500);if(!s.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var d=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:s,speedMultiplier:1})});if(d.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!d.ok)throw new Error("HTTP "+d.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function C(){R(),A()}async function w(){f.loading=!0,R();try{var[v,c]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),n=[],s=[];if(v.ok){var d=await v.json();n=Array.isArray(d.sessions)?d.sessions:[],n.forEach(function(e){e._explicit=!0})}if(c.ok){var r=await c.json();s=Array.isArray(r.sessions)?r.sessions:[]}var u=n.slice(),b=new Set(n.map(function(e){return e.id}));s.forEach(function(e){b.has(e.id)||u.push(e)}),u.sort(function(e,i){var g=typeof e.started_at=="number"?e.started_at:Date.parse(e.started_at||0),$=typeof i.started_at=="number"?i.started_at:Date.parse(i.started_at||0);return $-g});try{var o=await fetch("/admin/session/current",{credentials:"same-origin"});if(o.ok){var t=await o.json();if(t.status==="live"){var a=Object.assign({},t,{id:t.id,ended_at:null,is_live:!0,msg_count:0,viewer_count:0,_explicit:!0});u.unshift(a)}}}catch{}f.sessions=u,f.total=u.length}catch(e){console.error("[admin-sessions] fetch error:",e),f.sessions=[],f.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:e.message||""}),!1)}finally{f.loading=!1,C()}}function x(v){v&&(window.location.hash="#/session-detail?id="+encodeURIComponent(v))}function B(v){f.exportId=v,A();var c=document.querySelector("[data-sessions-export]");c&&c.scrollIntoView({block:"nearest"})}function W(){var v=document.getElementById(m);v&&(v.addEventListener("click",function(c){var n=c.target.closest("[data-sessions-export-open]");if(n){c.stopPropagation(),B(n.dataset.sessionsExportOpen);return}if(c.target.closest("[data-sessions-export-close]")){f.exportId=null,A();return}var s=c.target.closest("[data-sessions-export-fmt]");if(s){f.exportFormat=s.dataset.sessionsExportFmt,A();return}if(c.target.closest("[data-sessions-replay]")){h();return}if(c.target.closest("[data-sessions-download]")){k();return}var d=c.target.closest(".admin-sessions-tr");d&&x(d.dataset.sessionId||null)}),v.addEventListener("change",function(c){var n=c.target.closest("[data-sessions-export-pii]");n&&(f.exportPii=!!n.checked)}),v.addEventListener("keydown",function(c){if(!(c.key!=="Enter"&&c.key!==" ")){var n=c.target.closest(".admin-sessions-tr");n&&(c.preventDefault(),x(n.dataset.sessionId||null))}}))}function I(){let v=document.getElementById(m);if(!v)return;let c=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";v.style.display=c?"":"none",c&&!v.dataset.active&&w(),v.dataset.active=c?"1":""}function p(){let v=document.getElementById("settings-grid");!v||document.getElementById(m)||(v.insertAdjacentHTML("beforeend",D()),W(),I())}function l(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",p),document.addEventListener("admin-route-applied",I),p())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l()})()});var pn=be(()=>{(function(){"use strict";let m="sec-session-detail-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(S){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[S]})},f={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},T=!1,F={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function D(){let E=window.location.hash||"",S=E.indexOf("?");if(S===-1)return null;let _=E.slice(S+1);return new URLSearchParams(_).get("id")||null}function N(E){if(!E)return"\u2014";try{let S=new Date(E);if(isNaN(S.getTime()))return String(E);let _=V=>String(V).padStart(2,"0");return`${S.getFullYear()}-${_(S.getMonth()+1)}-${_(S.getDate())} ${_(S.getHours())}:${_(S.getMinutes())}:${_(S.getSeconds())}`}catch{return String(E)}}function L(E){if(!E||E<0)return"\u2014";let S=Math.round(Number(E)),_=Math.floor(S/3600),V=Math.floor(S%3600/60),O=S%60;return _>0?`${_}h ${V}m ${O}s`:V>0?`${V}m ${O}s`:`${O}s`}function R(E,S){if(!E||!S)return"";try{let _=Math.max(0,Math.round((new Date(E)-new Date(S))/1e3)),V=Math.floor(_/60),O=_%60;return`+${String(V).padStart(2,"0")}:${String(O).padStart(2,"0")}`}catch{return""}}function P(E){let S=Number(E);return isNaN(S)?"\u2014":S.toLocaleString()}function A(E){if(!E)return"#64748b";let S=0;for(let V=0;V<E.length;V++)S=S*31+E.charCodeAt(V)>>>0;return`hsl(${S%360}, 60%, 60%)`}function k(){return`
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
    `}async function h(E){if(!E){I(ServerI18n.t("sessionDetailErrMissingId"));return}W(!0);try{let S=await fetch(`/admin/sessions/${encodeURIComponent(E)}`,{credentials:"same-origin"});if(S.status===404&&(S=await fetch(`/admin/session/archive/${encodeURIComponent(E)}`,{credentials:"same-origin"})),!S.ok)throw new Error(`HTTP ${S.status}`);let _=await S.json();f.session=_.session||null,f.records=_.records||[],f.density=_.density||[],W(!1),p(),C()}catch(S){W(!1),I(ServerI18n.t("sessionDetailErrLoadFailed",{msg:S.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function C(){if(f.sessionId)try{let E=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(f.sessionId)}`,{credentials:"same-origin"});if(!E.ok)return;let S=await E.json();f.annotations=Array.isArray(S.annotations)?S.annotations:[],d()}catch{}}function w(){let E=f.session;if(!E)return 0;if(E.duration_s)return Math.round(E.duration_s*1e3);if(E.duration)return Math.round(E.duration*1e3);let S=E.started_at||E.start_time,_=E.ended_at||E.end_time;if(S&&_)try{return Math.max(0,new Date(_)-new Date(S))}catch{return 0}return f.density&&f.density.length?f.density.length*60*1e3:0}function x(E){let S=Date.parse(E||0);if(Number.isNaN(S))return"\u2014";let _=new Date(S),V=O=>String(O).padStart(2,"0");return`${V(_.getHours())}:${V(_.getMinutes())}:${V(_.getSeconds())}`}function B(E){let S=Math.floor(E/1e3),_=Math.floor(S/3600),V=Math.floor(S%3600/60),O=S%60,U=q=>String(q).padStart(2,"0");return _>0?`${U(_)}:${U(V)}:${U(O)}`:`${U(V)}:${U(O)}`}function W(E){f.loading=E;let S=document.querySelector("[data-sd-loading]"),_=document.querySelector("[data-sd-error]");S&&(S.hidden=!E),_&&E&&(_.hidden=!0);let V=document.querySelector("[data-sd-timeline-wrap]");if(V&&window.AdminSkeletons){let O=V.querySelector("[data-sd-timeline-skel]");E?(V.hidden=!1,O||(O=window.AdminSkeletons.chart(),O.setAttribute("data-sd-timeline-skel","1"),V.appendChild(O))):O&&O.remove()}}function I(E){f.error=E;let S=document.querySelector("[data-sd-error]"),_=document.querySelector("[data-sd-error-msg]");S&&(S.hidden=!1),_&&(_.textContent=E),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(V){let O=document.querySelector(`[${V}]`);O&&(O.hidden=!0)})}function p(){l(),v(),c(),s(),d();let E=document.querySelector("[data-sd-error]");E&&(E.hidden=!0)}function l(){let E=f.session,S=document.querySelector("[data-sd-session-header]");if(!S)return;S.hidden=!1;let _=document.querySelector("[data-sd-session-id]"),V=document.querySelector("[data-sd-meta-start]"),O=document.querySelector("[data-sd-meta-duration]"),U=document.querySelector("[data-sd-title]"),q=E&&(E.session_id||E.id)||f.sessionId||"\u2014";_&&(_.textContent=q),V&&(V.textContent=N(E&&(E.started_at||E.start_time))),O&&(O.textContent=L(E&&(E.duration_s||E.duration))),U&&(U.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(q).slice(-8)}))}function v(){let E=f.session;if(!E)return;let S=document.querySelector("[data-sd-kpis]");S&&(S.hidden=!1);let _=function(q,K,M){let H=document.querySelector(`[data-sd-stat="${q}"]`);H&&(H.textContent=K);let z=document.querySelector(`[data-sd-stat-sub="${q}"]`);z&&(z.textContent=M||"")};_("msg_count",P(E.msg_count)),_("viewer_count",P(E.viewer_count));let V=Array.isArray(f.density)?f.density:[];if(V.length){let q=0,K=0;V.forEach(function(z,ae){z>q&&(q=z,K=ae)});let M=Date.parse(E.started_at||E.start_time||0),H="";if(!Number.isNaN(M)){let z=new Date(M+K*6e4),ae=se=>String(se).padStart(2,"0");H=`${ae(z.getHours())}:${ae(z.getMinutes())}`}_("peak",P(q),H)}else _("peak","\u2014","");let O=Number(E.blocked_count)||0;_("blocked",P(O));let U=document.querySelector("[data-sd-blocked-btn]");U&&(U.textContent=ServerI18n.t("sessionDetailStatBlocked")+(O?" "+O:""),U.disabled=O===0)}function c(){let E=document.querySelector("[data-sd-timeline-wrap]"),S=document.querySelector("[data-sd-timeline]"),_=document.querySelector("[data-sd-timeline-axis]"),V=document.querySelector("[data-sd-peak-label]");if(!E||!S||!_)return;let O=f.density;if(!O||O.length===0){E.hidden=!0;return}E.hidden=!1;let U=Math.max(1,...O),q=0;O.forEach(function(se,ve){se>O[q]&&(q=ve)});let K=O.map(function(se,ve){let ke=Math.max(2,Math.round(se/U*100));return`<div class="admin-sd-bar${ve===q?" is-peak":""}" style="height:${ke}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:se,minute:ve+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:se})}"></div>`}).join("");S.innerHTML=K;let M=f.session,H=N(M&&(M.started_at||M.start_time)).slice(11,16)||"00:00",z=N(M&&(M.ended_at||M.end_time)).slice(11,16)||"",ae=O.length>2?`+${Math.round(O.length/2)}min`:"";_.innerHTML=`
      <span class="admin-sd-axis-label">${y(H)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${y(ae)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${y(z)}</span>
    `,V&&(V.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:O[q],minute:q}))}function n(){let E=(f.msgQuery||"").trim().toLowerCase();return f.records.filter(function(S){let _=(S.status||"shown")==="blocked";return f.msgFilter==="blocked"&&!_?!1:E?String(S.text||"").toLowerCase().indexOf(E)!==-1||String(S.nickname||"").toLowerCase().indexOf(E)!==-1:!0})}function s(){let E=document.querySelector("[data-sd-msgs-wrap]"),S=document.querySelector("[data-sd-msgs-list]");if(!E||!S)return;if(!f.records.length){E.hidden=!0;return}E.hidden=!1;let _=n().slice(0,300);if(!_.length){S.innerHTML='<div class="admin-sd-msgs-empty">'+y(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}S.innerHTML=_.map(function(V){let O=(V.status||"shown")==="blocked",U=A(V.fingerprint||V.fp||""),q=x(V.timestamp||V.created_at),K=String(V.nickname||"").trim();return`
        <div class="admin-sd-msg-row${O?" is-blocked":""}">
          <span class="admin-sd-msg-time">${y(q)}</span>
          <span class="admin-sd-msg-dot" style="background:${U}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${y(V.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${y(ServerI18n.t("deliveryStatus_"+(V.status||"shown")))}
            ${V.delivery_reason?`<span class="admin-sd-msg-rule">${y(ServerI18n.t("deliveryReason_"+V.delivery_reason))}</span>`:""}
            ${O&&V.blockedBy?`<span class="admin-sd-msg-rule">${y(ServerI18n.t("sessionDetailBlockedBy",{rule:V.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${y(K||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function d(){let E=f.annotations||[],S=w(),_=document.querySelector("[data-sd-ann-count]");_&&(_.textContent=E.length?`${E.length} ANNOTATIONS`:"");let V=document.querySelector("[data-sd-ann-head]");V&&(V.textContent=E.length?`ANNOTATIONS \xB7 ${E.length}`:"ANNOTATIONS");let O=document.querySelector("[data-sd-ann-layer]");O&&(!S||E.length===0?O.innerHTML="":O.innerHTML=E.map(function(K){let M=F[K.label]||F.note,H=Math.min(100,Math.max(0,K.ts_ms/S*100)),z=K.id===f.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${M.shape}${z?" is-active":""}"
              data-sd-ann-marker="${y(K.id)}"
              style="left:${H.toFixed(2)}%;--ann-color:${M.color}"
              title="${y(M.label)} \xB7 ${B(K.ts_ms)}"
              aria-label="${y(M.label)} at ${B(K.ts_ms)}: ${y(K.note||"")}">
              ${M.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${z?`<span class="admin-sd-ann-tip"><span style="color:${M.color}">${M.icon}</span> ${y((K.note||"").slice(0,40))}${(K.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let U=document.querySelector("[data-sd-ann-legend]");U&&(U.innerHTML=Object.keys(F).map(function(K){let M=F[K],H=M.shape==="square"?"2px":M.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${M.color};border-radius:${H}"></span>
          <span class="admin-sd-ann-legend-label">${M.label}</span>
        </span>`}).join(""));let q=document.querySelector("[data-sd-ann-list]");if(q){if(E.length===0){q.innerHTML="";let K=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});K.dataset.emptyKind="session-annotations",q.appendChild(K);return}q.innerHTML=E.map(function(K){let M=F[K.label]||F.note,H=K.id===f.activeAnnId,ae=(K.note||"").length>80?(K.note||"").slice(0,80)+"\u2026":K.note||"";return`
        <div class="admin-sd-ann-row${H?" is-active":""}" data-sd-ann-row="${y(K.id)}">
          <span class="admin-sd-ann-ts" style="color:${M.color}">${B(K.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${M.color}">${M.icon} ${M.label}</span>
          <span class="admin-sd-ann-note">${y(ae)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${y(K.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function r(E){if(!f.sessionId)return;let S=window.HudConfirm;if(!S){let M=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:B(E)}),"");M!=null&&M.trim()&&u(E,"note",M.trim());return}let V="highlight",O="",U=document.createElement("div");U.className="admin-sd-ann-modal-body",U.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${B(E)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(F).map(function(M){let H=F[M];return`
              <button type="button" class="admin-sd-ann-modal-lbl${M==="highlight"?" is-active":""}"
                data-ann-label="${M}" style="--ann-color:${H.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${H.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${H.label}</span>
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
      </div>`,U.addEventListener("click",function(M){let H=M.target.closest("[data-ann-label]");H&&(V=H.dataset.annLabel,U.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(z){z.classList.toggle("is-active",z===H)}))});let q=U.querySelector("[data-ann-modal-note]"),K=U.querySelector("[data-ann-modal-counter]");q.addEventListener("input",function(){O=q.value,K.textContent=`${O.length} / 280`}),setTimeout(function(){q&&q.focus()},50),S.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:U,width:460}).then(function(M){M&&u(E,V,q.value.trim())})}async function u(E,S,_){if(f.sessionId)try{let V=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:f.sessionId,ts_ms:Math.max(0,Math.round(E)),label:S||"note",note:_||""})});if(!V.ok)throw new Error(`HTTP ${V.status}`);let O=await V.json();O.annotation&&(f.annotations.push(O.annotation),f.annotations.sort(function(U,q){return U.ts_ms-q.ts_ms}),f.activeAnnId=O.annotation.id,d(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(V){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:V.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function b(E){if(E)try{let S=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(E)}`,{method:"DELETE",credentials:"same-origin"});if(!S.ok)throw new Error(`HTTP ${S.status}`);f.annotations=f.annotations.filter(function(_){return _.id!==E}),f.activeAnnId===E&&(f.activeAnnId=null),d(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(S){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:S.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function o(E){let S=document.querySelector("[data-sd-timeline-inner]"),_=document.querySelector("[data-sd-ann-hover]");if(!S||!_)return;let V=S.getBoundingClientRect();if(!V.width)return;let O=E.clientX-V.left,U=Math.min(1,Math.max(0,O/V.width)),q=w();if(!q){_.hidden=!0;return}let K=Math.round(U*q);f.hoverTsMs=K,_.hidden=!1,_.style.left=`${(U*100).toFixed(2)}%`,_.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:B(K)})}function t(){let E=document.querySelector("[data-sd-ann-hover]");E&&(E.hidden=!0),f.hoverTsMs=null}function a(E){if(E.target.closest("[data-sd-ann-marker]"))return;let S=document.querySelector("[data-sd-timeline-inner]");if(!S)return;let _=S.getBoundingClientRect();if(!_.width)return;let V=E.clientX-_.left,O=Math.min(1,Math.max(0,V/_.width)),U=w();U&&r(Math.round(O*U))}async function e(){if(f.sessionId)try{let E=f.records.slice(0,500);if(!E.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let S=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:E,speedMultiplier:1})});if(S.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!S.ok)throw new Error("HTTP "+S.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function i(E,S){if(E==="back")window.location.hash="#/history/sessions";else if(E==="retry")f.sessionId&&h(f.sessionId);else if(E==="export"){if(!f.sessionId)return;let _=document.createElement("a");_.href="/admin/sessions/"+encodeURIComponent(f.sessionId)+"/export?format=csv",_.rel="noopener",document.body.appendChild(_),_.click(),_.remove()}else if(E==="replay")e();else if(E==="add-annotation"){let _=w(),V=f.hoverTsMs!=null?f.hoverTsMs:Math.round(_/2);r(V)}}function g(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let S=D();if(!S){f.sessionId=null,I(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}f.sessionId=S,h(S)}function $(){let E=document.getElementById("settings-grid");if(!E)return;let S=document.getElementById(m);S||(E.insertAdjacentHTML("beforeend",k()),S=document.getElementById(m),d()),S&&S.dataset.sdBound!=="1"&&(S.dataset.sdBound="1",S.addEventListener("click",function(_){let V=_.target.closest("[data-sd-ann-del]");if(V){_.stopPropagation(),b(V.dataset.sdAnnDel);return}let O=_.target.closest("[data-sd-ann-marker]");if(O){_.stopPropagation(),f.activeAnnId=O.dataset.sdAnnMarker,d();let H=document.querySelector(`[data-sd-ann-row="${f.activeAnnId}"]`);H&&H.scrollIntoView&&H.scrollIntoView({block:"nearest",behavior:"smooth"});return}let U=_.target.closest("[data-sd-ann-row]");if(U){f.activeAnnId=U.dataset.sdAnnRow,d();return}if(_.target.closest("[data-sd-timeline-inner]")){a(_);return}let K=_.target.closest("[data-sd-action]");if(K){_.preventDefault(),i(K.dataset.sdAction,K);return}let M=_.target.closest("[data-sd-filter]");M&&(f.msgFilter=M.dataset.sdFilter,S.querySelectorAll("[data-sd-filter]").forEach(function(H){H.classList.toggle("is-active",H===M)}),s())}),S.addEventListener("input",function(_){let V=_.target.closest("[data-sd-search]");V&&(f.msgQuery=V.value||"",s())}),S.addEventListener("mousemove",function(_){_.target.closest("[data-sd-timeline-inner]")&&o(_)}),S.addEventListener("mouseleave",function(_){_.target.closest&&_.target.closest("[data-sd-timeline-inner]")&&t()},!0)),f.sessionId=D(),f.sessionId?h(f.sessionId):I(ServerI18n.t("sessionDetailErrNoSessionSelected")),T||(T=!0,window.addEventListener("hashchange",g))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&$()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let S=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(m)&&S.indexOf("/session-detail")!==-1&&$(),window.addEventListener("admin-route-changed",function(_){(_&&_.detail&&_.detail.route)==="session-detail"&&$()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&$()})})})()});var fn=be(()=>{(function(){"use strict";let m="sec-search-overview";var y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(s){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]})},f=20,T={query:"",scope:"session",blockedOnly:!1,who:"",shown:f,results:[],total:0,loading:!1,searched:!1},F=0;function D(){return'<div id="'+m+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+y(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+y(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+y(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+y(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+y(ServerI18n.t("searchWhoAria"))+'"><option value="">'+y(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+y(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+y(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function N(n){if(!n)return 200;for(var s=0,d=0;d<Math.min(n.length,6);d++)s=s*31+n.charCodeAt(d)&65535;return s%360}function L(n,s){if(!s||!n)return y(n||"");var d=y(n),r=y(s);try{var u=new RegExp("("+r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return d.replace(u,'<mark class="admin-search-hit">$1</mark>')}catch{return d}}function R(n){if(!n)return"\u2014";try{var s=new Date(n);return s.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return n}}function P(){var n=T.results;return T.blockedOnly&&(n=n.filter(function(s){return(s.status||"shown")==="blocked"})),T.who&&(n=n.filter(function(s){return(s.nickname||"")===T.who})),n}function A(){var n=document.getElementById("admin-search-count");if(n){if(!T.searched||!T.query.trim()){n.textContent="";return}n.textContent=ServerI18n.t("searchResultCount",{n:P().length})}}function k(){var n=document.querySelector("[data-search-who]");if(n){var s=[];T.results.forEach(function(r){var u=(r.nickname||"").trim();u&&s.indexOf(u)===-1&&s.push(u)}),s.sort();var d=T.who;n.innerHTML='<option value="">'+y(ServerI18n.t("searchWhoAnyone"))+"</option>"+s.map(function(r){return'<option value="'+y(r)+'"'+(r===d?" selected":"")+">"+y(r)+"</option>"}).join("")}}function h(){var n=document.getElementById("admin-search-results"),s=document.getElementById("admin-search-empty-state"),d=document.getElementById("admin-search-export-btn");if(n){n.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(a){a.remove()});var r=function(a){s&&(s.style.display="block",s.textContent=a),d&&(d.hidden=!0)};if(T.loading)return r(ServerI18n.t("searchSearching"));if(!T.searched)return r(ServerI18n.t("searchPromptStart"));var u=P();if(u.length===0)return r(ServerI18n.t("searchNoMatch"));s&&(s.style.display="none"),d&&(d.hidden=!1);var b=Math.min(u.length,T.shown),o=document.createDocumentFragment();if(u.slice(0,b).forEach(function(a){var e=document.createElement("div");e.className="admin-search-row",e.innerHTML='<span class="admin-search-row__ts">'+y(R(a.timestamp))+'</span><span class="admin-search-row__text">'+L(a.text||"",T.query)+'</span><span class="admin-search-row__nick">'+y((a.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+y(ServerI18n.t("deliveryStatus_"+(a.status||"shown")))+(a.delivery_reason?"<br>"+y(ServerI18n.t("deliveryReason_"+a.delivery_reason)):"")+"</span></span>",o.appendChild(e)}),n.appendChild(o),u.length>b){var t=document.createElement("button");t.type="button",t.className="admin-search-more",t.dataset.searchMore="1",t.textContent=ServerI18n.t("searchMoreLeft",{n:u.length-b}),n.appendChild(t)}}}function C(){A(),k(),h()}async function w(){var n=T.query.trim();if(!n){T.loading=!1,T.searched=!1,T.results=[],T.total=0,C();return}T.loading=!0,C();try{var s="/admin/search?q="+encodeURIComponent(n);if(T.scope==="session"){var d=await B();d&&(s+="&since="+encodeURIComponent(d))}var r=Date.now(),u=await fetch(s,{credentials:"same-origin"}),b=Date.now()-r;if(!u.ok)throw new Error("HTTP "+u.status);var o=await u.json();T.results=Array.isArray(o.results)?o.results:[],T.total=typeof o.total=="number"?o.total:T.results.length,T.shown=f}catch(t){console.error("[admin-search] fetch error:",t),T.results=[],T.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:t.message||""}),!1)}finally{T.loading=!1,T.searched=!0,C()}}var x=null;async function B(){if(x!==null)return x;try{var n=await fetch("/admin/session/current",{credentials:"same-origin"});if(n.ok){var s=await n.json();if(s.status==="live"&&s.started_at)return x=new Date(s.started_at*1e3).toISOString(),x}}catch{}return x="",""}function W(){clearTimeout(F),F=setTimeout(w,300)}function I(){if(T.results.length){var n=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];T.results.forEach(function(u){var b=[u.nickname||"",u.fingerprint||"",u.timestamp||"",u.status||"",u.text||"",u.delivery_reason||""].map(function(o){return'"'+window.AdminUtils.csvSafeText(o).replace(/"/g,'""')+'"'});n.push(b.join(","))});var s=new Blob(["\uFEFF"+n.join(`
`)],{type:"text/csv;charset=utf-8"}),d=URL.createObjectURL(s),r=document.createElement("a");r.href=d,r.download="danmu-search-"+(T.query||"export")+".csv",document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(d)}}function p(){var n=document.getElementById(m);if(n){var s=document.getElementById("admin-search-input");s&&(s.addEventListener("input",function(){T.query=s.value,W()}),s.addEventListener("keydown",function(r){r.key==="Enter"&&(clearTimeout(F),T.query=s.value,w())})),n.addEventListener("click",function(r){var u=r.target.closest("[data-search-scope]");if(u){T.scope=u.dataset.searchScope,n.querySelectorAll("[data-search-scope]").forEach(function(o){o.classList.toggle("is-active",o===u)}),T.query.trim()&&W();return}var b=r.target.closest("[data-search-blocked]");if(b){T.blockedOnly=!T.blockedOnly,b.classList.toggle("is-active",T.blockedOnly),T.shown=f,C();return}if(r.target.closest("[data-search-more]")){T.shown+=f,h();return}}),n.addEventListener("change",function(r){var u=r.target.closest("[data-search-who]");u&&(T.who=u.value||"",T.shown=f,C())});var d=document.getElementById("admin-search-export-btn");d&&d.addEventListener("click",I)}}function l(){var n=document.querySelector(".admin-dash-grid"),s=document.getElementById(m);if(!(!n||!s)){var d=n.dataset.activeLeaf||"dashboard";s.style.display=d==="search"?"":"none"}}function v(){var n=document.getElementById("settings-grid");!n||document.getElementById(m)||(n.insertAdjacentHTML("beforeend",D()),p(),l())}function c(){if(window.DANMU_CONFIG?.session?.logged_in){var n=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&v(),l()});n.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",l),document.addEventListener("admin-panel-rendered",function(){v(),l()}),v()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c()})()});var vn=be(()=>{(function(){"use strict";let m="sec-api-tokens-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},f=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],T=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],F={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function D(a){if(!a)return"\u2014";try{let e=new Date(a);if(isNaN(e.getTime()))return String(a);let i=g=>String(g).padStart(2,"0");return`${e.getFullYear()}-${i(e.getMonth()+1)}-${i(e.getDate())}`}catch{return String(a)}}function N(a){if(!a)return null;try{let e=new Date(a);if(isNaN(e.getTime()))return null;let i=g=>String(g).padStart(2,"0");return`${e.getFullYear()}-${i(e.getMonth()+1)}-${i(e.getDate())} ${i(e.getHours())}:${i(e.getMinutes())}`}catch{return null}}function L(a){let e=Number(a);return isNaN(e)?"0":e.toLocaleString()}function R(a){if(!a||a.enabled===!1)return"inactive";if(!a.expires_at)return"active";try{let e=new Date(a.expires_at).getTime(),i=Date.now();if(e<i)return"expired";if(e-i<168*3600*1e3)return"expiring"}catch{}return"active"}function P(a){if(!a)return 1/0;try{return Math.floor((Date.now()-new Date(a).getTime())/864e5)}catch{return 1/0}}function A(a){return!a||!a.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':a.map(function(e){let i="admin-ui-pill admin-at-scope-badge";return e==="admin:*"?i+=" is-danger":e.startsWith("fire:")?i+=" is-warn":e.startsWith("read:stats")?i+=" is-cyan":i+=" is-success",`<span class="${i}">${y(e)}</span>`}).join(" ")}function k(a){let e="admin-ui-dot admin-at-dot";return a==="active"?e+=" is-success":a==="expiring"?e+=" is-warn":a==="expired"?e+=" is-danger":e+=" is-muted",`<span class="${e}" aria-hidden="true"></span>`}function h(){let a=f.map(function(i){let g=i.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",E=`admin-ui-pill admin-at-scope-badge is-${i.badge==="red"?"danger":i.badge==="amber"?"warn":i.badge==="green"?"success":i.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${i.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${i.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${y(i.id)}"
          >
          <span class="${E}">${y(i.badgeTxt)}</span>
          <span class="admin-at-scope-label">${y(ServerI18n.t(i.labelKey))}</span>
          ${g}
        </label>
      `}).join(""),e=T.map(function(i){let g=i.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${i.days!==null?String(i.days):"null"}" ${g} class="sr-only">
          <span>${y(ServerI18n.t(i.labelKey))}</span>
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
                    ${a}
                  </div>
                </div>

                <!-- Expiry -->
                <div class="admin-at-field">
                  <div class="admin-ui-monolabel" style="margin-bottom:8px">${ServerI18n.t("uiExpiry")} \xB7 ${ServerI18n.t("apiTokensExpiryLabel")}</div>
                  <div class="admin-at-expiry-row" id="adminAtExpiryRow">
                    ${e}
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
    `}async function C(){W(!0);try{let a=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!a.ok)throw new Error(`HTTP ${a.status}`);let e=await a.json();F.tokens=e.tokens||e||[],p()}catch(a){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:a.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{W(!1)}}async function w(a){F.creating=!0,I(!0),s();try{let e=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(!e.ok){let $=await e.json().catch(()=>({}));throw new Error($.error||$.message||`HTTP ${e.status}`)}let i=await e.json(),g=i.token||i.raw_token||i.access_token||null;F.newTokenRaw=g,l(g),c(),await C(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(e){n(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:e.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:e.message||""}),!1)}finally{F.creating=!1,I(!1)}}async function x(a,e){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${y(e||a)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let g=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(a)}`,{method:"DELETE"});if(!g.ok){let $=await g.json().catch(()=>({}));throw new Error($.error||$.message||`HTTP ${g.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await C()}catch(g){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:g.message||""}),!1)}}async function B(a,e){try{let i=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(a)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:e})});if(!i.ok){let g=await i.json().catch(()=>({}));throw new Error(g.error||g.message||`HTTP ${i.status}`)}window.showToast&&window.showToast(e?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await C()}catch(i){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:i.message||""}),!1)}}function W(a){let e=document.querySelector("[data-at-list-loading]");e&&(e.hidden=!a)}function I(a){let e=document.getElementById("adminAtSubmitBtn");e&&(e.disabled=a,e.textContent=a?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function p(){let a=F.tokens,e=document.querySelector("[data-at-empty]"),i=document.querySelector("[data-at-table-wrap]"),g=document.querySelector("[data-at-tbody]");if(!(!e||!i||!g)){if(!a||a.length===0){if(!e.firstElementChild&&window.AdminEmpty){let $=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});$.dataset.emptyKind="api-tokens",e.appendChild($)}e.hidden=!1,i.hidden=!0;return}e.hidden=!0,i.hidden=!1,g.innerHTML=a.map(function($){let E=R($),S=k(E),_=$.scopes||$.scope||[],V=Array.isArray(_)?_:String(_).split(",").map(H=>H.trim()).filter(Boolean),U=P($.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",q=E==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",K=E==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",M=$.last_used_at?`${N($.last_used_at)||D($.last_used_at)}<br><span class="admin-at-ip">${y($.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${y($.id||$.token_id||"")}">
          <td class="admin-at-td-label">
            ${S}
            <span class="admin-at-label-text">${y($.label||$.name||"\u2014")}</span>
            ${U}${q}${K}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${y($.prefix||$.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${A(V)}</div>
          </td>
          <td class="admin-at-td-used">${M}</td>
          <td class="admin-at-td-usage">${L($.usage_count||$.use_count)}</td>
          <td class="admin-at-td-created">${D($.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${y($.id||$.token_id||"")}"
              data-token-enabled="${$.enabled===!1?"0":"1"}"
              title="${$.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${$.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${y($.id||$.token_id||"")}"
              data-token-label="${y($.label||$.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function l(a){let e=document.getElementById("adminAtSuccessBanner"),i=document.getElementById("adminAtTokenDisplay"),g=document.getElementById("adminAtCreateForm");e&&(e.hidden=!1),i&&a&&(i.value=a),g&&(g.style.opacity="0.5"),e&&e.scrollIntoView({behavior:"smooth",block:"nearest"})}function v(){let a=document.getElementById("adminAtSuccessBanner"),e=document.getElementById("adminAtCreateForm");a&&(a.hidden=!0),e&&(e.style.opacity=""),F.newTokenRaw=null}function c(){let a=document.getElementById("adminAtCreateForm");a&&a.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(g){g.classList.remove("is-active")});let e=document.querySelector("input[name='adminAtExpiry'][value='90']");if(e){e.checked=!0;let g=e.closest(".admin-at-expiry-btn");g&&g.classList.add("is-active")}let i=document.getElementById("adminAtAdminWarn");i&&(i.hidden=!0),s()}function n(a){let e=document.getElementById("adminAtFormError");e&&(e.hidden=!1,e.textContent=a)}function s(){let a=document.getElementById("adminAtFormError");a&&(a.hidden=!0,a.textContent="")}function d(){let a=document.getElementById("adminAtLabel"),e=a?a.value.trim():"",i=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(S){i.push(S.value)});let g=document.querySelector("input[name='adminAtExpiry']:checked"),$=g?g.value:"90",E=$==="null"?null:parseInt($,10);return{label:e,scopes:i,expiry_days:E}}function r(a){return a.label?a.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!a.scopes||a.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function u(a){if(a.preventDefault(),F.creating)return;s();let e=d(),i=r(e);if(i){n(i);return}w(e)}function b(){let a=F.newTokenRaw;if(!a)return;let e=document.getElementById("adminAtCopyBtn");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(a).then(function(){e&&(e.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){e.textContent=ServerI18n.t("apiTokensCopyBtn")},2500)),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCopied"),!0)}).catch(function(){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCopyFailed"),!1)});else{let i=document.getElementById("adminAtTokenDisplay");i&&(i.select(),document.execCommand("copy")),e&&(e.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){e.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))}}function o(){let a=document.getElementById(m);if(!a)return;a.addEventListener("click",function($){let E=$.target.closest("[data-at-action]");if(E){let _=E.dataset.atAction;if(_==="revoke"){let V=E.dataset.tokenId,O=E.dataset.tokenLabel;x(V,O)}else if(_==="toggle"){let V=E.dataset.tokenId,O=E.dataset.tokenEnabled==="1";B(V,!O)}else _==="copy-token"&&b();return}let S=$.target.closest(".admin-at-expiry-btn");S&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(_){_.classList.remove("is-active")}),S.classList.add("is-active"))});let e=document.getElementById("adminAtScope_admin__");e&&e.addEventListener("change",function(){let $=document.getElementById("adminAtAdminWarn");$&&($.hidden=!e.checked)});let i=document.getElementById("adminAtCreateForm");i&&i.addEventListener("submit",u);let g=document.querySelector("input[name='adminAtExpiry'][value='90']");if(g){let $=g.closest(".admin-at-expiry-btn");$&&$.classList.add("is-active")}}function t(){let a=document.getElementById("settings-grid");if(!a||document.getElementById(m))return;a.insertAdjacentHTML("beforeend",h()),o();let e=document.getElementById(m);e.addEventListener("toggle",()=>{e.open&&C()})}document.addEventListener("admin-route-mount",({detail:a})=>{a.route==="system"&&a.leaf==="integrations"&&t()})})()});var hn=be(()=>{(function(){"use strict";let m="sec-wcag-overview",y=window.AdminUtils&&window.AdminUtils.escapeHtml||function(c){return String(c).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})};function f(c){let n=c.replace(/^#/,""),s=n.length===3?n.split("").map(function(d){return d+d}).join(""):n;return[parseInt(s.slice(0,2),16)/255,parseInt(s.slice(2,4),16)/255,parseInt(s.slice(4,6),16)/255]}function T(c){return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}function F(c){let n=f(c);return .2126*T(n[0])+.7152*T(n[1])+.0722*T(n[2])}function D(c,n){let s=F(c),d=F(n),r=Math.max(s,d),u=Math.min(s,d);return(r+.05)/(u+.05)}function N(c){return c>=7?"AAA":c>=4.5?"AA":c>=3?"AA-large":"fail"}function L(c,n){let s=F(n),d=[],r=f(c);for(let u=.05;u<=.6&&d.length<3;u+=.05){let o="#"+r.map(function(a){return Math.min(1,a+u)}).map(function(a){return Math.round(a*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),t=D(o,n);t>=4.5&&d.push({hex:o,ratio:t})}return d}let R=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],P={fg:"#FB7185",bg:"#000000"},A="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",k={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function h(){let c=R.filter(function(d){return N(D(d.fg,d.bg))!=="fail"}).length,n=R.length-c,s=Math.round(c/R.length*100);return`
      <div id="${m}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${C("PASS AA+",c,ServerI18n.t("wcagStatPassLabel"))}
              ${C("BELOW AA",n,ServerI18n.t("wcagStatFailLabel"))}
              ${C("PAIRS",R.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${C("PASS RATE",s+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:s})}">
                <div class="admin-wcag-meter-fill" style="width:${s}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${A}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${R.map(function(d,r){return w(d,r)}).join("")}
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
      </div>`}function C(c,n,s){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${y(String(n))}</span>
        <span class="hud-stat-tile-label">${y(s)}</span>
      </div>`}function w(c,n){let s=D(c.fg,c.bg),d=N(s),r=k[d],u=ServerI18n.t(c.nameKey),b=r.labelKey?ServerI18n.t(r.labelKey):r.label,o=d==="fail"?ServerI18n.t("wcagWarnFail"):d==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${A}"
        data-wcag-pair-idx="${n}" role="button" tabindex="0"
        aria-label="${y(ServerI18n.t("wcagPairAriaLabel",{name:u,ratio:s.toFixed(2),level:b.slice(2)}))}">
        <span class="admin-wcag-pair-name">${y(u)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${y(c.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${y(c.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${y(c.fg)}">${y(c.fg)} / ${y(c.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${s.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${r.mod}">${b}</span>
        ${o?`<span class="admin-wcag-warn">\u26A0 ${o}</span>`:""}
      </div>`}function x(){let c=D(P.fg,P.bg),n=N(c),s=k[n],d=s.labelKey?ServerI18n.t(s.labelKey):s.label,r=L(P.fg,P.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${B(ServerI18n.t("wcagForegroundLabel"),P.fg,"fg")}
        ${B(ServerI18n.t("wcagBackgroundLabel"),P.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${y(P.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${y(P.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${y(P.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${y(P.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${c.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${s.mod}">${d}</span>
      </div>

      <div class="admin-wcag-levels">
        ${W(ServerI18n.t("wcagCheckAANormal"),c>=4.5)}
        ${W(ServerI18n.t("wcagCheckAALarge"),c>=3)}
        ${W(ServerI18n.t("wcagCheckAAANormal"),c>=7)}
        ${W(ServerI18n.t("wcagCheckAAALarge"),c>=4.5)}
      </div>

      ${r.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${r.map(function(u){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${y(u.hex)}"
                title="${y(ServerI18n.t("wcagSuggApplyTitle",{ratio:u.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${y(P.bg)};color:${y(u.hex)}">${y(u.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${u.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function B(c,n,s){let d="wcag-tester-"+s;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${d}">${y(c)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${y(n)}"></span>
          <input type="text" id="${d}" class="admin-ui-input" data-wcag-tester-${s}
            aria-label="${y(ServerI18n.t("wcagHexAria",{label:c}))}"
            value="${y(n)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function W(c,n){return`<div class="admin-wcag-level ${n?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${n?"\u2713":"\u2717"}</span>
      <span>${y(c)}</span>
    </div>`}function I(){let c=document.getElementById(m);c&&(c.addEventListener("click",function(n){let s=n.target.closest("[data-wcag-pair-idx]");if(s){p(s);return}let d=n.target.closest("[data-wcag-sugg]");d&&(P.fg=d.dataset.wcagSugg,l())}),c.addEventListener("keydown",function(n){if(n.key!=="Enter"&&n.key!==" "&&n.key!=="Spacebar")return;let s=n.target.closest("[data-wcag-pair-idx]");s&&(n.preventDefault(),p(s))}),c.addEventListener("input",function(n){let s=n.target.closest("[data-wcag-tester-fg]"),d=n.target.closest("[data-wcag-tester-bg]");s&&/^#[0-9A-Fa-f]{6}$/.test(s.value)&&(P.fg=s.value.toUpperCase(),l()),d&&/^#[0-9A-Fa-f]{6}$/.test(d.value)&&(P.bg=d.value.toUpperCase(),l())}))}function p(c){let n=R[parseInt(c.dataset.wcagPairIdx,10)];n&&(P.fg=n.fg,P.bg=n.bg,l())}function l(){let c=document.querySelector("[data-wcag-tester]");c&&(c.innerHTML=x())}function v(){let c=document.getElementById("settings-grid");!c||document.getElementById(m)||(c.insertAdjacentHTML("beforeend",h()),I())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&v()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(m)&&v()})})()});var gn=be(()=>{(function(){"use strict";let m="danmu.onboarding.done",y="admin-onboarding-root",F=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],D=0,N=!1,L=null;window.AdminOnboarding={start:h,isDone:function(){try{return!!localStorage.getItem(m)}catch{return!1}},reset:function(){try{localStorage.removeItem(m)}catch{}}};let R=new Set(["live","dashboard"]);function P(){if(N||window.AdminOnboarding.isDone()||!R.has(A()))return;let c=()=>!!document.querySelector(".admin-session-banner-live");c()||setTimeout(()=>{if(N||window.AdminOnboarding.isDone()||c()||!R.has(A())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let n=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(n).some(s=>s.getClientRects().length)||h()},1200)}function A(){let c=document.querySelector(".admin-dash-grid");return c&&c.dataset.activeRoute||"live"}function k(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&h()}function h(){N||(L=document.activeElement,N=!0,D=0,W())}function C(c){if(!N)return;N=!1,document.body.removeEventListener("click",x),document.removeEventListener("keydown",B),window.removeEventListener("resize",I);let n=document.getElementById(y);if(n&&n.remove(),L?.isConnected&&L.focus({preventScroll:!0}),L=null,c)try{localStorage.setItem(m,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function w(){D<F.length-1?(D++,I()):C(!0)}function x(c){let n=c.target.closest("[data-ob-action]");n&&(c.stopPropagation(),n.dataset.obAction==="next"?w():n.dataset.obAction==="skip"&&C(!1))}function B(c){N&&c.key==="Escape"&&(c.preventDefault(),C(!1))}function W(){let c=document.getElementById(y);c&&c.remove();let n=document.createElement("div");n.id=y,n.className="admin-ob-root",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","false"),n.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(n),document.body.addEventListener("click",x),document.addEventListener("keydown",B),window.addEventListener("resize",I),I()}function I(){let c=document.getElementById(y);if(!c)return;let n=F[D],s=F.length,d=l(n.target),r=window.innerWidth,u=window.innerHeight,b=Math.min(360,r-32),o="";d?o='<div class="admin-ob-spot" style="left:'+(d.left-8)+"px;top:"+(d.top-8)+"px;width:"+(d.width+16)+"px;height:"+(d.height+16)+'px;"></div>':o='<div class="admin-ob-scrim"></div>';let t=(r-b)/2,a=u/2-110,e="none";if(d){let _=d.left+d.width/2;n.side==="top"?(t=_-b/2,a=d.top-16,e="bottom"):n.side==="right"?(t=d.right+16+8,a=d.top,e="left"):(t=_-b/2,a=d.bottom+16+8,e="top"),t=Math.max(16,Math.min(r-b-16,t))}let i=F.map(function(_,V){return'<span class="admin-ob-progress-item'+(V===D?" is-current":"")+'">'+(V+1)+" "+v(ServerI18n.t(_.labelKey))+"</span>"+(V<s-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),g=c.contains(document.activeElement)?document.activeElement.dataset.obAction:null;c.innerHTML=o+'<div class="admin-ob-bubble" data-arrow="'+e+'" style="left:'+t+"px;top:"+a+'px"><div class="admin-ob-count">'+(D+1)+" / "+s+'</div><div class="admin-ob-title">'+v(ServerI18n.t(n.titleKey))+'</div><div class="admin-ob-body">'+v(ServerI18n.t(n.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+v(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+v(ServerI18n.t(D===s-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+i+"</div></div>";let $=c.querySelector(".admin-ob-bubble");if(!$)return;$.querySelector(g==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),$.scrollHeight>u-32&&($.style.maxHeight=u-32+"px",$.style.overflowY="auto");let S=$.offsetHeight;if(!d){$.style.top=Math.max(16,(u-S)/2)+"px";return}if(n.side==="top")$.style.top=Math.max(16,Math.min(u-16-S,d.top-16-8-S))+"px";else if(a+S>u-16){let _=d.top-16-8-S;_>=16?($.style.top=_+"px",$.setAttribute("data-arrow","bottom")):($.style.top=Math.max(16,u-S-16)+"px",$.setAttribute("data-arrow","none"))}p($,d)}function p(c,n){let s=c.getAttribute("data-arrow");if(s==="none")return;let d=c.getBoundingClientRect(),r=s==="top"||s==="bottom",u=r?n.left+n.width/2-d.left:n.top+n.height/2-d.top,b=r?d.width:d.height,o=Math.max(16,Math.min(b-32,u-8));c.style.setProperty("--ob-arrow",o+"px")}function l(c){if(!c)return null;let n=document.querySelector(c);if(!n)return null;let s=n.getBoundingClientRect();return s.width<8||s.height<8||s.bottom<0||s.top>window.innerHeight?null:s}function v(c){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(c):c==null?"":String(c).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",k),k(),window.addEventListener("hashchange",function(){R.has(A())&&setTimeout(P,600)}),setTimeout(P,800))})})()});var En=be(()=>{var is=Se(nt()),ss=Se(at()),os=Se(it()),rs=Se(st()),ls=Se(ot()),ds=Se(rt()),cs=Se(lt()),us=Se(dt()),ms=Se(ct()),ps=Se(ut()),fs=Se(mt()),vs=Se(pt()),hs=Se(ft()),gs=Se(vt()),bs=Se(ht()),ys=Se(gt()),ws=Se(bt()),Ss=Se(yt()),ks=Se(wt()),Is=Se(St()),Ts=Se(kt()),_s=Se(It()),Es=Se(Tt()),$s=Se(_t()),xs=Se(Et()),Ls=Se($t()),As=Se(xt()),Cs=Se(Lt()),Bs=Se(At()),Fs=Se(Ct()),Ds=Se(Bt()),Ms=Se(Ft()),Ns=Se(Dt()),Ps=Se(Mt()),Rs=Se(Nt()),Os=Se(Pt()),qs=Se(Rt()),Hs=Se(Ot()),js=Se(qt()),Us=Se(Ht()),Ks=Se(jt()),Ws=Se(Ut()),Gs=Se(Kt()),Vs=Se(Wt()),zs=Se(Gt()),Js=Se(Vt()),Ys=Se(zt()),Qs=Se(Jt()),Xs=Se(Yt()),Zs=Se(Qt()),eo=Se(Xt()),to=Se(Zt()),no=Se(en()),ao=Se(tn()),io=Se(nn()),so=Se(an()),oo=Se(sn()),ro=Se(on()),lo=Se(rn()),co=Se(ln()),uo=Se(dn()),mo=Se(cn()),po=Se(un()),fo=Se(mn()),vo=Se(pn()),ho=Se(fn()),go=Se(vn()),bo=Se(hn()),yo=Se(gn())});En();})();
