/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var wn=Object.create;var tt=Object.defineProperty;var Sn=Object.getOwnPropertyDescriptor;var kn=Object.getOwnPropertyNames;var In=Object.getPrototypeOf,Tn=Object.prototype.hasOwnProperty;var Se=(m,v)=>()=>{try{return v||m((v={exports:{}}).exports,v),v.exports}catch(p){throw v=0,p}};var _n=(m,v,p,T)=>{if(v&&typeof v=="object"||typeof v=="function")for(let F of kn(v))!Tn.call(m,F)&&F!==p&&tt(m,F,{get:()=>v[F],enumerable:!(T=Sn(v,F))||T.enumerable});return m};var Ie=(m,v,p)=>(p=m!=null?wn(In(m)):{},_n(v||!m||!m.__esModule?tt(p,"default",{value:m,enumerable:!0}):p,m));var nt=Se(()=>{(function(){"use strict";var m=4,v=2500,p=3e3,T=Object.create(null);function F(){return Date.now()}function L(w,A){return(A?"ok:":"err:")+w}function G(w,A){return"var("+w+", "+A+")"}function B(w){return w?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function P(w){for(var A=Array.prototype.slice.call(w.children);A.length>m;){var D=A.shift();D&&D.parentNode&&D.parentNode.removeChild(D)}}function N(w,A){w.remaining=A,w.startedAt=F(),w.timer=setTimeout(function(){h(w)},A)}function C(w){w.timer&&(clearTimeout(w.timer),w.timer=null,w.remaining=Math.max(600,w.remaining-(F()-w.startedAt)))}function I(w){w.timer||!w.el.parentNode||N(w,w.remaining)}function h(w){clearTimeout(w.timer),w.timer=null,w.key&&T[w.key]===w&&delete T[w.key];var A=w.el;!A||!A.parentNode||(A.style.opacity="0",A.style.transform="translateX(8px)",setTimeout(function(){A.parentNode&&A.parentNode.removeChild(A)},180))}function $(w,A){var D=document.getElementById("toast-container");if(D){A=A!==!1;var W=L(String(w),A),k=T[W];if(k&&k.el.parentNode&&F()-k.startedAt<v){k.count+=1,k.countEl&&(k.countEl.textContent="\xD7"+k.count,k.countEl.hidden=!1),C(k),I(k);return}var g=A?G("--color-ink-success","#639922"):G("--color-ink-error","#e24b4a"),u=G("--color-surface","#ffffff"),b=G("--color-text-primary","#1a1a1a"),o=G("--color-border-soft","rgba(0,0,0,.12)"),e=document.createElement("div");e.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+u,"color:"+b,"border:1px solid "+o,"border-left:3px solid "+g,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var r=document.createElement("span");r.style.cssText="display:inline-flex;color:"+g+";flex:0 0 auto",r.innerHTML=B(A);var c=document.createElement("span");c.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",c.textContent=w;var l=document.createElement("span");l.hidden=!0,l.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",e.appendChild(r),e.appendChild(c),e.appendChild(l),D.appendChild(e),P(D),requestAnimationFrame(function(){e.style.opacity="1",e.style.transform="translateX(0)"});var d={key:W,el:e,countEl:l,count:1,timer:null,remaining:p,startedAt:F()};T[W]=d,N(d,p),e.addEventListener("mouseenter",function(){C(d)}),e.addEventListener("mouseleave",function(){I(d)}),e.addEventListener("focusin",function(){C(d)}),e.addEventListener("focusout",function(){I(d)})}}window.showToast=$})()});var at=Se(()=>{(function(){"use strict";var m="admin-details-open-state";function v(){try{return JSON.parse(localStorage.getItem(m))||{}}catch{return{}}}function p(k){try{localStorage.setItem(m,JSON.stringify(k))}catch{}}var T={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function F(k){return k==null?"":String(k).replace(/[&<>"']/g,function(g){return T[g]})}function L(){var k=document.querySelector("script[nonce]");return k&&k.nonce||""}function G(k,g){var u=L();return"<style"+(k?' id="'+F(k)+'"':"")+(u?' nonce="'+F(u)+'"':"")+">"+(g||"")+"</style>"}var B='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',P=[],N=null;function C(k){if(!k)return!1;for(var g=k,u=null;g&&g!==document.documentElement;u=g,g=g.parentElement)if(g.style&&g.style.display==="none"||g.tagName==="DETAILS"&&!g.open&&!(u&&u.tagName==="SUMMARY"))return!1;return!!(k.offsetParent||k.getClientRects().length)}function I(){var k=document.hidden;P.forEach(function(g){var u=typeof g.el=="function"?g.el():g.el,b=!k&&C(u);if(b&&!g.timer){if(g.immediate!==!1)try{g.tick()}catch{}g.timer=setInterval(g.tick,g.intervalMs)}else!b&&g.timer&&(clearInterval(g.timer),g.timer=0)})}function h(k){var g={el:k.el,intervalMs:k.intervalMs,tick:k.tick,immediate:k.immediate,timer:0};return P.push(g),N||(N=new MutationObserver(function(){I()}),N.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",I),document.addEventListener("visibilitychange",I),document.addEventListener("admin-panel-rendered",I)),I(),function(){g.timer&&clearInterval(g.timer);var b=P.indexOf(g);b!==-1&&P.splice(b,1)}}function $(k){let g=document.createElement("textarea");g.value=k,g.setAttribute("readonly",""),g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select();let u=!1;try{u=!!document.execCommand("copy")}catch{u=!1}return document.body.removeChild(g),u}function w(k,g){let u=e=>window.ServerI18n?window.ServerI18n.t(e):e,b=e=>(window.showToast&&window.showToast(e?g||u("sohCopied"):u("sohCopyFailed"),e),e);if(!k)return Promise.resolve(b(!1));let o=navigator.clipboard;return o&&typeof o.writeText=="function"?o.writeText(k).then(()=>b(!0),()=>b($(k))):Promise.resolve(b($(k)))}let A=/^[=+\-@\t\r\n]/;function D(k){let g=k==null?"":String(k);return typeof k=="string"&&A.test(g)?"'"+g:g}function W(k){let g=D(k);return/[",\r\n]/.test(g)?'"'+g.replace(/"/g,'""')+'"':g}window.AdminUtils={csvCell:W,csvSafeText:D,copyText:w,DETAILS_STATE_KEY:m,loadDetailsState:v,saveDetailsState:p,escapeHtml:F,cspNonce:L,styleTag:G,closeIcon:B,pollWhileVisible:h}})()});var it=Se(()=>{(function(){"use strict";function m(v,p,T,F){let L=v.querySelector("[data-route-breadcrumb]");if(!L)return;let G=Array.from(v.querySelectorAll(".admin-dash-nav-row[data-route]")),B=G.find(D=>D.dataset.route===p)||G.find(D=>D.dataset.route===T);if(!B){L.replaceChildren(),L.hidden=!0;return}let P="",N=B.previousElementSibling;for(;N;){if(N.classList.contains("admin-dash-nav-label")){P=(N.querySelector("[data-i18n]")||N).textContent.trim();break}N=N.previousElementSibling}let I=(B.querySelector("[data-i18n]")||B.querySelector("span:nth-child(2)")||B).textContent.trim(),h=F?v.querySelector("[data-admin-tabs-host] .is-active, [data-admin-tabs-host] [aria-selected='true']"):null,$=h?(h.querySelector(".admin-tabs-btn-label")||h).textContent.trim():"",w=[P===I?"":P,I,$].filter(Boolean),A=document.createDocumentFragment();w.forEach((D,W)=>{if(W){let u=document.createElement("span");u.className="admin-dash-breadcrumb-sep",u.setAttribute("aria-hidden","true"),u.textContent="\u203A",A.appendChild(u)}let k=document.createElement("span"),g=W===w.length-1;k.className="admin-dash-breadcrumb-item"+(g?" is-current":""),g&&k.setAttribute("aria-current","page"),k.textContent=D,A.appendChild(k)}),L.replaceChildren(A),L.hidden=w.length===0}window.AdminBreadcrumb={render:m}})()});var st=Se(()=>{(function(m){"use strict";let v={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function p($){return Array.isArray($.sections)?$.sections:$.section?[$.section]:[]}function T($){return!!v[$]}function F($){return v[$]||null}let L={moderation:{filters:"blacklist",fingerprints:"bans"}},G={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function B($,w){if(!w)return null;let A=G[$]&&G[$][w];if(A)return{tab:null,section:A};let D=v[$];if(!D)return null;let W=D.tabs.find(k=>k.folds&&k.folds[w]);return W?{tab:W.slug,section:W.folds[w]}:null}function P($,w){let A=v[$];if(!A)return null;let D=u=>A.tabs.some(b=>b.slug===u),W=B($,w);if(W)return W.tab;let k=L[$]?.[w];if(k&&D(k))return k;if(w&&D(w))return w;let g=m.AdminRouter?.tabMemory?.get?.($);return g&&D(g)?g:A.defaultTab}function N($,w,A){let D=v[$];if(!D)return null;let W=document.createElement("div");return W.className="admin-tabs-strip",W.dataset.nav=$,W.setAttribute("role","tablist"),W.setAttribute("aria-label",$+" tabs"),D.tabs.forEach(k=>{let g=document.createElement("button");g.type="button",g.className="admin-tabs-btn"+(k.slug===w?" is-active":""),g.dataset.nav=$,g.dataset.tab=k.slug,g.tabIndex=k.slug===w?0:-1,g.setAttribute("role","tab"),g.setAttribute("aria-selected",k.slug===w?"true":"false");let u=document.createElement("span");u.className="admin-tabs-btn-label",u.textContent=k.labelKey?ServerI18n.t(k.labelKey):k.label,g.appendChild(u);let b=document.createElement("span");b.className="admin-tabs-btn-count",b.dataset.tabCount=k.slug,b.textContent=C[$]&&C[$][k.slug]?C[$][k.slug]:"",g.appendChild(b),g.addEventListener("click",()=>{typeof A?.onSelect=="function"&&A.onSelect(k.slug)}),W.appendChild(g)}),W.addEventListener("keydown",k=>{let g=Array.from(W.querySelectorAll('[role="tab"]')),u=g.indexOf(k.target);if(u<0)return;let b={ArrowLeft:(u+g.length-1)%g.length,ArrowRight:(u+1)%g.length,Home:0,End:g.length-1}[k.key];Number.isInteger(b)&&(k.preventDefault(),g[b].click())}),W}let C={};function I($,w,A){if(!v[$])return;C[$]=C[$]||{},C[$][w]=A==null?"":String(A);let D=document.querySelector('.admin-tabs-strip[data-nav="'+$+'"] [data-tab-count="'+w+'"]');D&&(D.textContent=C[$][w])}function h($,w,A){let D=v[$];!D||!A||D.tabs.forEach(W=>{let k=W.slug===w,g=new Map;p(W).forEach(u=>{let b=A.querySelector("#"+u);if(!b)return;b.style.display=k?"":"none";let o=g.get(b.parentElement);k&&W.folds&&o&&o.nextElementSibling!==b&&o.after(b),g.set(b.parentElement,b)})})}m.AdminTabs={hasTabsFor:T,getConfig:F,foldFor:B,resolveActiveTab:P,renderTabStrip:N,applyTabSectionVisibility:h,setTabCount:I}})(window)});var ot=Se(()=>{(function(m,v){"use strict";let p="data-quick-action-host",T="admin-quick-action-bar";function F(N){if(N?.host instanceof HTMLElement)return N.host;let C=v.querySelector(".admin-dash-main");if(!C)return v.body;let I=C.querySelector(`[${p}]`);if(!I){I=v.createElement("div"),I.setAttribute(p,"");let h=C.querySelector(".admin-dash-topbar"),w=C.querySelector("[data-admin-tabs-host]")||h;w&&w.parentNode?w.insertAdjacentElement("afterend",I):C.prepend(I)}return I}function L(N,C){typeof m.showToast=="function"&&m.showToast(N,C!==!1)}function G({label:N,undoLabel:C,onUndo:I,windowMs:h}){let $=F(),w=$.querySelector("."+T);w&&w.remove();let A=v.createElement("div");A.className=T,A.setAttribute("role","status"),A.setAttribute("aria-live","polite");let D=v.createElement("span");D.className=T+"-text",D.textContent="\u2713 "+N,A.appendChild(D);let W=v.createElement("button");W.type="button",W.className=T+"-undo",W.textContent="\u21B6 "+(C||ServerI18n.t("qaUndoLabel")),A.appendChild(W);let k=()=>{A.classList.add("is-leaving"),setTimeout(()=>A.remove(),200)},g=setTimeout(k,h||5e3);return W.addEventListener("click",async()=>{clearTimeout(g),W.disabled=!0,W.textContent=ServerI18n.t("qaUndoing");try{await I(),L(ServerI18n.t("qaUndone"),!0)}catch(u){L(ServerI18n.t("qaUndoFailed",{msg:u?.message||String(u)}),!1)}finally{k()}}),$.appendChild(A),requestAnimationFrame(()=>A.classList.add("is-entering")),A}function B(N){if(!N||typeof N!="object")return;let C=N.label||ServerI18n.t("qaDone");N.toast!==!1&&L(C,!0),N.undo&&typeof N.undo.run=="function"&&G({label:C,undoLabel:N.undo.label,onUndo:N.undo.run,windowMs:N.undo.window})}function P(){v.querySelectorAll("."+T).forEach(N=>N.remove())}m.AdminQuickAction={fire:B,dismissAll:P}})(window,document)});var rt=Se(()=>{(function(){"use strict";let m="admin-hud-modal-root",v=null,p=null,T='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function F(){let P=document.getElementById(m);return P?Array.prototype.slice.call(P.querySelectorAll(T)).filter(N=>N.offsetParent!==null||N===document.activeElement):[]}function L(P){let N=document.getElementById(m);if(N&&N.remove(),v&&(v(P),v=null),document.removeEventListener("keydown",G),p&&typeof p.focus=="function")try{p.focus()}catch{}p=null}function G(P){if(P.key==="Escape"){P.preventDefault(),L(!1);return}if(P.key==="Tab"){let N=F();if(!N.length){P.preventDefault();return}let C=N[0],I=N[N.length-1],h=document.activeElement;P.shiftKey?(h===C||!N.includes(h))&&(P.preventDefault(),I.focus()):(h===I||!N.includes(h))&&(P.preventDefault(),C.focus())}}function B(P){return new Promise(N=>{v&&L(!1),v=N,p=document.activeElement;let{icon:C="\u26A0",title:I=ServerI18n.t("hudConfirmTitle"),subtitle:h="",severity:$="warn",body:w="",titleText:A,bodyText:D,confirmLabel:W=ServerI18n.t("hudConfirmLabel"),cancelLabel:k=ServerI18n.t("cancel"),width:g=480}=P||{},u=document.createElement("div");u.id=m,u.className=`admin-hud-modal admin-hud-modal--${$}`,u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-labelledby","admin-hud-modal-title");let b=h?`<div class="admin-hud-modal__subtitle">${h}</div>`:"",o=typeof w=="string"?w:"",e=typeof w!="string"&&w&&w.nodeType;if(u.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${g}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${C}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${I}</div>
              ${b}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${o}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${k}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${W}</button>
          </div>
        </div>`,A!=null){let c=u.querySelector(".admin-hud-modal__title");c&&(c.textContent=String(A))}if(D!=null){let c=u.querySelector("[data-modal-body]");c&&(c.textContent=String(D))}if(e){let c=u.querySelector("[data-modal-body]");c.innerHTML="",c.appendChild(w)}u.addEventListener("click",function(c){let l=c.target.closest("[data-modal-action]");l&&(c.stopPropagation(),L(l.dataset.modalAction==="confirm"))}),document.body.appendChild(u),document.addEventListener("keydown",G);let r=$==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{u.querySelector(`.admin-hud-modal__btn--${r}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:B}})()});var lt=Se(()=>{(function(){"use strict";var m=8,v=30;function p($,w){return window.ServerI18n?window.ServerI18n.t($,w):$}function T($,w){return $?$.length>w?$.slice(0,w)+"\u2026":$:""}function F($){return p($==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function L($,w){return $==="keyword"?T(w,v):w.slice(0,m)}async function G($,w,A){if(!w)return{ok:!1,error:"empty-value"};try{var D={type:$==="keyword"?"keyword":"fingerprint",value:w};A&&(D.reason=A);var W=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(D)});return W.ok?{ok:!0}:{ok:!1,error:"HTTP "+W.status}}catch(k){return{ok:!1,error:k&&k.message||"network"}}}async function B($,w,A){if(!$)return{ok:!1,error:"empty-fingerprint"};var D=parseInt(w||0,10)||0;try{var W=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:$,duration_s:D,reason:A||"",kind:"ban"})});return W.ok?{ok:!0}:{ok:!1,error:"HTTP "+W.status}}catch(k){return{ok:!1,error:k&&k.message||"network"}}}async function P($){if(!$)return{ok:!1,error:"empty-message-id"};try{var w=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:$})});return w.ok?{ok:!0}:{ok:!1,error:"HTTP "+w.status}}catch(A){return{ok:!1,error:A&&A.message||"network"}}}function N($,w){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:p("lfBlockTitle"),subtitle:p("cfmSubBlockFuture"),severity:"danger",bodyText:p("blockConfirm").replace("{label}",F($)).replace("{display}",L($,w)),confirmLabel:p("lfBlockTitle")}):(window.showToast&&window.showToast(p("blockFailed"),!1),Promise.resolve(!1))}function C($,w,A){window.showToast&&window.showToast($?p(w,A||{}):p("blockFailed"),!!$)}async function I($,w){if(!$||(w=w||{},!w.skipConfirm&&!await N("keyword",$)))return!1;var A=await G("keyword",$);return C(A.ok,"blockFallback",{label:F("keyword"),display:L("keyword",$)}),A.ok}async function h($,w){if(!$||(w=w||{},!w.skipConfirm&&!await N("fingerprint",$)))return!1;var A=await G("fingerprint",$,w.reason);return C(A.ok,"blockFallback",{label:F("fingerprint"),display:L("fingerprint",$)}),A.ok}window.AdminModeration={callBlock:G,banFingerprint:B,recall:P,blockKeyword:I,blockFingerprint:h}})()});var dt=Se(()=>{(function(){"use strict";function v(B){let P=document.createElement("div");return P.className="admin-skel-slow",P.hidden=!0,P.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",B.appendChild(P),setTimeout(function(){P.isConnected&&(P.hidden=!1)},3e3),B}function p(B,P){let N=document.createElement("div");if(N.className="admin-skel "+(B||""),P)for(let C in P)N.style[C]=P[C];return N}function T({rows:B=8}={}){let P=document.createElement("div");P.className="admin-skel-card admin-skel-list";let N=document.createElement("div");N.className="admin-skel-list__head",[60,80,140,200,80].forEach(C=>{N.appendChild(p("admin-skel-bar",{width:C+"px",height:"10px"}))}),P.appendChild(N);for(let C=0;C<B;C++){let I=document.createElement("div");I.className="admin-skel-list__row",I.appendChild(p("admin-skel-circle",{width:"24px",height:"24px"}));let h=document.createElement("div");h.className="admin-skel-list__col",h.appendChild(p("admin-skel-bar",{width:50+C*13%40+"%",height:"10px"})),h.appendChild(p("admin-skel-bar",{width:30+C*7%30+"%",height:"8px"})),I.appendChild(h),I.appendChild(p("admin-skel-bar",{width:"60px",height:"10px"})),P.appendChild(I)}return v(P)}function F({cols:B=4}={}){let P=document.createElement("div");P.className="admin-skel-stats",P.style.gridTemplateColumns=`repeat(${B}, 1fr)`;for(let N=0;N<B;N++){let C=document.createElement("div");C.className="admin-skel-card admin-skel-tile",C.appendChild(p("admin-skel-bar",{width:"60px",height:"8px"})),C.appendChild(p("admin-skel-bar",{width:"80px",height:"28px"})),C.appendChild(p("admin-skel-bar",{width:"100%",height:"18px"})),C.appendChild(p("admin-skel-bar",{width:"90px",height:"8px"})),P.appendChild(C)}return v(P)}function L(){let B=document.createElement("div");B.className="admin-skel-card admin-skel-chart";let P=document.createElement("div");P.className="admin-skel-chart__head",P.appendChild(p("admin-skel-bar",{width:"120px",height:"10px"}));let N=document.createElement("span");N.style.flex="1",P.appendChild(N),P.appendChild(p("admin-skel-bar",{width:"80px",height:"10px"})),B.appendChild(P);let C=document.createElement("div");C.className="admin-skel-chart__body";let I=document.createElement("div");I.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>I.appendChild(p("admin-skel-bar",{width:"24px",height:"6px"}))),C.appendChild(I);let h=document.createElement("div");return h.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(w=>h.appendChild(p("admin-skel-bar admin-skel-chart__bar",{height:w+"%"}))),C.appendChild(h),B.appendChild(C),v(B)}function G(B,P){let N={listRows:T,statsTiles:F,chart:L}[B];return N?N(P||{}).outerHTML:""}window.AdminSkeletons={listRows:T,statsTiles:F,chart:L,html:G}})()});var ct=Se(()=>{(function(){"use strict";let m={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},v={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:m.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:m.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:m.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:m.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:m.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:m.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:m.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:m.cyan}};function p(F){let{icon:L="\xB7",title:G="",desc:B="",accent:P=m.cyan,ctaAccent:N,actionLabel:C,action:I,extra:h}=F||{},$=document.createElement("div");$.className="admin-empty",$.dataset.empty="1",$.style.setProperty("--admin-empty-accent",P),N&&$.style.setProperty("--admin-empty-cta",N);let w=document.createElement("div");if(w.className="admin-empty__icon",w.textContent=L,$.appendChild(w),G){let A=document.createElement("div");A.className="admin-empty__title",A.textContent=G,$.appendChild(A)}if(B){let A=document.createElement("div");A.className="admin-empty__desc",A.textContent=B,$.appendChild(A)}if(C){let A=document.createElement("button");A.type="button",A.className="admin-empty__btn",A.textContent=C,typeof I=="function"&&A.addEventListener("click",I),$.appendChild(A)}if(h){let A=document.createElement("div");A.className="admin-empty__extra",typeof h=="string"?A.innerHTML=h:A.appendChild(h),$.appendChild(A)}return $}function T(F){let L=v[F];if(!L)return p({title:ServerI18n.t("emptyNoData"),desc:""});let G=Object.assign({},L,{title:L.titleKey?ServerI18n.t(L.titleKey):L.title,desc:L.descKey?ServerI18n.t(L.descKey):L.desc,actionLabel:L.actionLabelKey?ServerI18n.t(L.actionLabelKey):L.actionLabel});return p(G)}window.AdminEmpty={render:T,renderCustom:p,PRESETS:v}})()});var ut=Se(()=>{(function(){"use strict";var m=8;function v(G){return G?String(G).slice(0,m):""}function p(G){if(!G||typeof G!="object")return{nickname:"",fp:"",ip:""};var B=G.fingerprint||G.fp||G.hash||"",P=G.clientIp||G.client_ip||G.ip||"",N=G.nickname||G.nick||"";return{nickname:String(N||""),fp:String(B||""),ip:String(P||"")}}function T(G){if(!G||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var B=new TextEncoder().encode(String(G));return window.crypto.subtle.digest("SHA-256",B).then(function(P){var N=Array.from(new Uint8Array(P));return N.map(function(C){return C.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function F(G){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var B=document.getElementById("sec-fingerprints");if(B&&!B.open&&(B.open=!0),B)try{B.scrollIntoView({behavior:"smooth",block:"start"})}catch{}T(G).then(function(P){if(P)var N=0,C=setInterval(function(){N+=1;var I=document.querySelector('[data-fp-hash="'+P+'"]');if(I){clearInterval(C),I.classList.add("admin-identity-flash"),setTimeout(function(){I.classList.remove("admin-identity-flash")},2e3);try{I.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else N>12&&clearInterval(C)},250)})}function L(G){G=G||{};var B=G.nickname||"",P=G.fp||"",N=G.ip||"",C=!!G.compact,I=typeof G.onNicknameClick=="function"?G.onNicknameClick:null,h=typeof G.onFpClick=="function"?G.onFpClick:F,$=document.createElement("span");$.className="admin-identity-row";var w;if(I?(w=document.createElement("button"),w.type="button",w.className="admin-identity-nick is-clickable",w.addEventListener("click",function(u){u.stopPropagation(),I(B)})):(w=document.createElement("span"),w.className="admin-identity-nick"),B)w.textContent="@"+B;else{var A="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var D=ServerI18n.t("anonymousPlaceholder");D&&D!=="anonymousPlaceholder"&&(A=D)}}catch{}w.textContent="@"+A,w.classList.add("is-guest")}if(B&&(w.title=B),$.appendChild(w),P){var W;if(h?(W=document.createElement("button"),W.type="button",W.className="admin-identity-fp is-clickable",W.addEventListener("click",function(u){u.stopPropagation(),h(P)})):(W=document.createElement("span"),W.className="admin-identity-fp"),P==="new"){var k=document.createElement("span");k.className="admin-identity-dot",W.appendChild(k),W.appendChild(document.createTextNode("fp:new"))}else W.textContent="fp:"+v(P);W.title=P,$.appendChild(W)}if(N&&!C){var g=document.createElement("span");g.className="admin-identity-ip",g.textContent=N,g.title=N,$.appendChild(g)}return $}window.AdminIdentity={render:L,parse:p,focusFingerprint:F,hashFp:T,FP_DISPLAY_LEN:m}})()});var mt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function v(t,i){return window.csrfFetch(t,i)}function p(t,i){return window.showToast(t,i)}let T="default",F=[],L={},G=null,B=!1,P="sec-themes";function N(){let t=i=>m(ServerI18n.t(i));return`
      <div id="${P}" class="admin-style-themes lg:col-span-2">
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
              <span class="theme-pack-sample-nick">${m(A)}</span>${m(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function C(){if(document.getElementById(P))return!1;let t=document.getElementById("settings-grid");return t?(t.insertAdjacentHTML("beforeend",N()),!0):!1}function I(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:T}}))}function h(){let t=document.getElementById("themesList");t&&window.AdminSkeletons&&(t.innerHTML="",t.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function $(t){t&&B||h();try{let i=await v("/admin/themes");if(!i.ok)return!1;let f=await i.json();return T=f.active||"default",F=f.themes||[],L=f.overrides||{},G=f.style_defaults||null,B=!0,b(F,T),r(),I(),!0}catch(i){return console.warn("[Themes] Failed to fetch themes:",i),!1}}async function w(t){let i;try{i=await v("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t})})}catch{return{ok:!1,error:""}}return i.ok?(T=t,await $(!0)||(G=null,b(F,t),r(),I()),{ok:!0,error:""}):{ok:!1,error:(await i.json().catch(()=>({}))).error||""}}var A="guest";function D(t,i){var f=String(t||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(f)?f:i}function W(t){var i=String(t||"").trim(),f=i.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return f&&(i="#"+f[1]+f[1]+f[2]+f[2]+f[3]+f[3]),/^[0-9a-fA-F]{6}$/.test(i)&&(i="#"+i),/^#[0-9a-fA-F]{6}$/.test(i)?i.toLowerCase():null}function k(t){var i=L[t.name]||{},f=G&&G.Color&&G.Color.global;return W(i.color)||W(f)||"#ffffff"}function g(t){var i=t.styles||{},f=k(t),x=["color:"+f];if(i.textStroke){var E=Math.max(0,Math.min(6,Number(i.strokeWidth)||0));x.push("-webkit-text-stroke:"+E+"px "+D(i.strokeColor,"#000000")),x.push("paint-order:stroke fill")}if(i.textShadow){var S=Math.max(0,Math.min(40,Number(i.shadowBlur)||0));x.push("text-shadow:0 0 "+S+"px "+f)}var _=(L[t.name]||{}).font_family||G&&G.FontFamily&&G.FontFamily.global;return _&&/^[\w\s-]{1,40}$/.test(_)&&x.push("font-family:'"+_+"', var(--font-sans)"),t.font&&Number(t.font.weight)&&x.push("font-weight:"+Math.max(100,Math.min(900,Number(t.font.weight)))),x.join(";")}function u(t){var i=t.bg&&t.bg.gradient;return i&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(i).trim())?"background:"+String(i).trim():""}function b(t,i){let f=document.getElementById("themesList");if(f){if(f.innerHTML="",t.length===0){f.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}t.forEach(x=>{let E=x.name===i,S=m(ServerI18n.t("theme_"+x.name)!=="theme_"+x.name?ServerI18n.t("theme_"+x.name):x.label||x.name),_=document.createElement("div");_.className=`theme-pack-card${E?" is-active":""}`,_.innerHTML=`
        <div class="theme-pack-name">${S}</div>
        <div class="theme-pack-sample" style="${m(u(x))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${m(g(x))}">
            <span class="theme-pack-sample-nick">${m(A)}</span>
            ${m(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${x.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${m(x.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${E?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${m(x.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,f.appendChild(_)}),f.querySelectorAll(".theme-delete-btn").forEach(x=>{x.addEventListener("click",async()=>{let E=x.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let _=await v("/admin/themes/"+encodeURIComponent(E),{method:"DELETE"});if(!_.ok)throw new Error("HTTP "+_.status);p(ServerI18n.t("themeDeleted"),!0),$()}catch{p(ServerI18n.t("themesDeleteFailed"),!1)}})}),f.querySelectorAll(".theme-activate-btn").forEach(x=>{x.addEventListener("click",async()=>{let E=await w(x.dataset.theme);E.ok?p(ServerI18n.t("themeActivated"),!0):p(E.error||ServerI18n.t("setThemeFailed"),!1)})})}}function o(){return F.find(t=>t.name===T)||null}function e(t,i){let f=L[T]||{};if(f[t])return f[t];let x=i&&i.styles||{};return t==="stroke"?x.textStroke?Number(x.strokeWidth)>=3?"thick":"thin":"none":x.textShadow?Number(x.shadowBlur)>=10?"strong":"soft":"none"}function r(){let t=document.getElementById("themeDetail"),i=document.getElementById("themeDetailLabel");if(!t||!i)return;let f=o();if(!f)return;let x=ServerI18n.t("theme_"+f.name)!=="theme_"+f.name?ServerI18n.t("theme_"+f.name):f.label||f.name;i.textContent=ServerI18n.t("themeDetailGroup",{name:x});let E=L[T]||{},S=t.querySelector('[data-theme-ov="color"]');S&&(S.value=W(E.color)||k(f));let _=t.querySelector('[data-theme-ov-clear="color"]');_&&(_.hidden=!E.color),l(),d(f)}var c=[];function l(){let t=document.getElementById("themeOvFont");if(!t)return;let f=(L[T]||{}).font_family||"";t.innerHTML=`<option value="">${m(ServerI18n.t("themeDetailFontInherit"))}</option>`+c.map(x=>{let E=String(x.name||x);return`<option value="${m(E)}"${E===f?" selected":""}>${m(E)}</option>`}).join("")}function d(t){let i=document.querySelector("[data-theme-preview-line]");i&&i.setAttribute("style",g(t))}async function y(t){try{let i=await v("/admin/themes/"+encodeURIComponent(T)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!i.ok)throw new Error("HTTP "+i.status);p(ServerI18n.t("themeDetailSaved"),!0),await $(!0)}catch{p(ServerI18n.t("themeDetailSaveFailed"),!1)}}function s(){let t=document.getElementById("themeDetail");t&&(t.addEventListener("change",i=>{let f=i.target.closest("[data-theme-ov]");f&&y({[f.getAttribute("data-theme-ov")]:f.value})}),t.addEventListener("click",i=>{let f=i.target.closest("[data-theme-ov-clear]");f&&y({[f.getAttribute("data-theme-ov-clear")]:""})}))}function n(){let t=document.getElementById("themeNewBtn");t&&t.addEventListener("click",async()=>{let i=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!i||!i.trim()))try{let f=await v("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:i.trim(),base:T})});if(!f.ok)throw new Error("HTTP "+f.status);p(ServerI18n.t("themeCreated"),!0),$()}catch{p(ServerI18n.t("themesNewFailed"),!1)}})}function a(){let t=C();if($(),!t)return;s(),n();let i=document.getElementById("themeReloadBtn");i&&i.addEventListener("click",async()=>{try{(await v("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(p(ServerI18n.t("themesReloaded")),$()):p(ServerI18n.t("themesReloadFailed"),!1)}catch{p(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:a,setFontOptions(t){c=t,l()},segOf(t){let i=o();return B&&i?e(t,i):null},activeStyles(){let t=o();return t&&t.styles||{}},styleDefaults(){return G},activate:w,refresh(){return $(!0)},setSeg(t,i){return t!=="stroke"&&t!=="shadow"?Promise.resolve():y({[t]:i})}}})()});var pt=Se(()=>{(function(){"use strict";function m(S,_){return window.csrfFetch(S,_)}function v(S,_){return window.showToast(S,_)}var p=window.ServerI18n;function T(S,_){return window.AdminUtils.styleTag(S,_)}let F=null;function L(){let S=document.getElementById("effectEditModal");return S?Array.from(S.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(_=>!_.hasAttribute("disabled")&&_.getAttribute("aria-hidden")!=="true"):[]}function G(S){let _=document.getElementById("effectEditModal");if(!_||_.classList.contains("hidden"))return;if(S.key==="Escape"){S.preventDefault(),B();return}if(S.key!=="Tab")return;let V=L();if(V.length===0){S.preventDefault();return}let R=V[0],j=V[V.length-1],O=document.activeElement;S.shiftKey&&O===R?(S.preventDefault(),j.focus()):!S.shiftKey&&O===j&&(S.preventDefault(),R.focus())}function B(){let S=document.getElementById("effectEditModal");S&&(S.classList.add("hidden"),S.classList.remove("flex"),S.removeEventListener("keydown",G),F&&(F.focus(),F=null))}let P={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(S){return!!P[S]}};let N=new Map,C=new Map;function I(S){if(!S||!S.styleId||!S.keyframes)return;let _="dme-user-"+S.styleId;if(document.getElementById(_))return;let V=document.createElement("style");V.id=_,V.textContent=S.keyframes,document.head.appendChild(V)}async function h(S){if(N.has(S))return N.get(S);if(C.has(S))return C.get(S);let _=(async()=>{try{let V=await m(`/admin/effects/${encodeURIComponent(S)}/content`);if(!V.ok)throw new Error("content fetch failed");let R=await V.json(),j=R&&R.content||"";if(!j)throw new Error("empty content");let O=await m("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:j,params:{}})});if(!O.ok)throw new Error("preview failed");let K=await O.json();if(!K||!K.animation)throw new Error("no animation");return I(K),N.set(S,K),K}catch{return N.set(S,"failed"),null}finally{C.delete(S)}})();return C.set(S,_),_}function $(S,_){let V=S.querySelector(".effect-demo-text");if(!V)return;V.style.animation=_.animation||"",_.animationComposition&&(V.style.animationComposition=_.animationComposition),V.style.animationPlayState="paused";let R=A();R&&R.observe(S)}let w=null;function A(){return w||(typeof IntersectionObserver>"u"?null:(w=new IntersectionObserver(S=>{S.forEach(_=>{let V=_.target.querySelector(".effect-demo-text");V&&(V.style.animationPlayState=_.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),w))}let D=null;function W(S){let _=document.getElementById("effectPreviewParams");if(!_)return{};let V;try{let j=S.split(`
`),O=!1,K=0,M=null,q=0,J={};for(let ne of j){let oe=ne.trimStart(),be=ne.length-oe.length;if(oe.startsWith("params:")){O=!0,K=be;continue}if(!O||oe===""||oe.startsWith("#"))continue;if(be<=K&&!oe.startsWith("params:")){O=!1;continue}let Te=oe.match(/^([a-zA-Z0-9_]+):\s*$/);if(Te&&be===K+2){M=Te[1],q=be,J[M]={};continue}if(M&&be>q){let _e=oe.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(_e){let Ee=_e[1],ye=_e[2].trim();if((ye.startsWith('"')&&ye.endsWith('"')||ye.startsWith("'")&&ye.endsWith("'"))&&(ye=ye.slice(1,-1)),Ee!=="options"){let X=Number(ye);J[M][Ee]=isNaN(X)?ye:X}}if(oe.startsWith("- value:")){J[M].options||(J[M].options=[]);let Ee=oe.match(/^- value:\s*(.+)$/);if(Ee){let ye=Ee[1].trim();(ye.startsWith('"')&&ye.endsWith('"')||ye.startsWith("'")&&ye.endsWith("'"))&&(ye=ye.slice(1,-1)),J[M].options.push({value:ye,label:ye})}}if(oe.startsWith("label:")&&J[M].options&&J[M].options.length>0){let Ee=oe.match(/^label:\s*(.+)$/);if(Ee){let ye=Ee[1].trim();(ye.startsWith('"')&&ye.endsWith('"')||ye.startsWith("'")&&ye.endsWith("'"))&&(ye=ye.slice(1,-1)),J[M].options[J[M].options.length-1].label=ye}}}}V=J}catch{V={}}_.innerHTML="";let R={};for(let[j,O]of Object.entries(V||{})){let K=O.type||"float",M=document.createElement("div");M.className="flex flex-col gap-0.5";let q=document.createElement("label");if(q.className="font-mono",q.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",q.textContent=`${j} (${K})`,M.appendChild(q),K==="select"&&Array.isArray(O.options)){let J=document.createElement("select");J.className="admin-ui-select",J.style.cssText="font-size:13px;padding:4px 8px",J.dataset.paramKey=j;for(let ne of O.options){let oe=document.createElement("option");oe.value=ne.value,oe.textContent=ne.label||ne.value,ne.value===String(O.default)&&(oe.selected=!0),J.appendChild(oe)}R[j]=String(O.default||O.options[0]&&O.options[0].value||""),J.addEventListener("change",()=>{u()}),M.appendChild(J)}else{let J=O.min!=null?O.min:0,ne=O.max!=null?O.max:10,oe=O.step!=null?O.step:K==="int"?1:.1,be=O.default!=null?O.default:J,Te=document.createElement("div");Te.className="flex items-center gap-2";let _e=document.createElement("input");_e.type="range",_e.min=J,_e.max=ne,_e.step=oe,_e.value=be,_e.dataset.paramKey=j,_e.className="flex-1",_e.style.accentColor="var(--color-primary)";let Ee=document.createElement("span");Ee.className="font-mono",Ee.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",Ee.textContent=String(be),_e.addEventListener("input",()=>{Ee.textContent=_e.value,u()}),Te.appendChild(_e),Te.appendChild(Ee),M.appendChild(Te),R[j]=be}_.appendChild(M)}return R}function k(){let S=document.getElementById("effectPreviewParams");if(!S)return{};let _={};return S.querySelectorAll("[data-param-key]").forEach(V=>{_[V.dataset.paramKey]=V.type==="range"?Number(V.value):V.value}),_}async function g(){let S=document.getElementById("effectEditModalTextarea"),_=document.getElementById("effectPreviewText"),V=document.getElementById("effectPreviewStyle"),R=document.getElementById("effectPreviewError");if(!S||!_||!V)return;let j=S.value;if(!j||j===p.t("effectLoadContent")||j===p.t("effectsNetworkError"))return;let O=k();R?.classList.add("hidden");try{let K=await m("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:j,params:O})}),M=await K.json().catch(()=>({}));K.ok?(V.textContent=M.keyframes||"",_.style.animation=M.animation||"none",_.style.animationComposition=M.animationComposition||""):(_.style.animation="none",V.textContent="",R&&(R.textContent=M.error||p.t("previewFailed"),R.classList.remove("hidden")))}catch{_.style.animation="none",V.textContent="",R&&(R.textContent=p.t("effectsNetworkError"),R.classList.remove("hidden"))}}function u(){clearTimeout(D),D=setTimeout(()=>g(),500)}async function b(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
                ${T("effectPreviewStyle","")}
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",B),document.getElementById("effectEditModalCancel").addEventListener("click",B),document.getElementById("effectEditModal").addEventListener("click",j=>{j.target===j.currentTarget&&B()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let j=document.getElementById("effectEditModalTextarea");j&&(W(j.value),u())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{g()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let j=document.getElementById("effectEditModal"),O=document.getElementById("effectEditModalTextarea"),K=document.getElementById("effectEditModalSave"),M=j?.dataset.effectName;if(!(!M||!O)){K.disabled=!0;try{let q=await m("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:M,content:O.value})}),J=await q.json().catch(()=>({}));q.ok?(v(J.message||p.t("effectSaveFallback"),!0),B(),await r()):v(J.error||p.t("saveFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{K.disabled=!1}}})),await r(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let j=document.getElementById("effectReloadBtn");j&&(j.disabled=!0);try{let O=await m("/admin/effects/reload",{method:"POST"}),K=await O.json().catch(()=>({}));O.ok?(v(K.message||p.t("effectsReloadFallback")),await r()):v(K.error||p.t("reloadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}finally{j&&(j.disabled=!1)}});async function S(j){if(!j)return;let O=new FormData;O.append("effectfile",j);try{let K=await m("/admin/effects/upload",{method:"POST",body:O}),M=await K.json().catch(()=>({}));K.ok?(v(M.message||p.t("effectUploadFallback")),await r()):v(M.error||p.t("uploadFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}}let _=document.getElementById("effectUploadInput"),V=_&&!_.dataset.uploadWired;V&&(_.dataset.uploadWired="1"),(V?_:null)?.addEventListener("change",async j=>{await S(j.target.files?.[0]),j.target.value=""});let R=document.getElementById("sec-effects-mgmt");if(R){let j=0,O=J=>{J.preventDefault(),j++,R.classList.add("is-drag")},K=J=>{J.preventDefault()},M=J=>{J.preventDefault(),j=Math.max(0,j-1),j===0&&R.classList.remove("is-drag")},q=async J=>{J.preventDefault(),j=0,R.classList.remove("is-drag");let ne=J.dataTransfer?.files?.[0];if(ne){if(!/\.(dme|dme\.zip)$/i.test(ne.name)){v(p.t("fxToastBadExt"),!1);return}await S(ne)}};R.addEventListener("dragenter",O),R.addEventListener("dragover",K),R.addEventListener("dragleave",M),R.addEventListener("drop",q)}}function o(S){let _=(S||"").toLowerCase();return _.startsWith("glow")||_.includes("neon")?"GLOW":_.startsWith("shake")?"SHAKE":_.startsWith("wave")||_.startsWith("spin")||_.startsWith("bounce")||_.startsWith("zoom")||_.startsWith("fire")||_.includes("motion")?"MOTION":_.startsWith("rainbow")||_.startsWith("blink")||_.includes("color")?"COLOR":_.startsWith("type")||_.includes("text")?"TEXT":"MISC"}let e={all:[],filter:"ALL",selected:null};async function r(){let S=document.getElementById("effectsList");if(S)try{let _=await m("/admin/effects");if(!_.ok){S.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsLoadFailed")+"</span>";return}let V=await _.json();e.all=V.effects||[],c(),d()}catch{S.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+p.t("effectsNetworkError")+"</span>"}}function c(){let S=document.getElementById("effectsFilterRow");if(!S)return;let _={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};e.all.forEach(K=>{_[o(K.name)]+=1});let V=e.all.length,R=[["ALL",p.t("fxChipAll"),V],["GLOW",p.t("fxCatGlow"),_.GLOW],["MOTION",p.t("fxCatMotion"),_.MOTION],["COLOR",p.t("fxCatColor"),_.COLOR],["SHAKE",p.t("fxCatShake"),_.SHAKE],["TEXT",p.t("fxCatText"),_.TEXT]];_.MISC>0&&R.push(["MISC",p.t("fxCatMisc"),_.MISC]);let j=R.map(([K,M,q])=>`<span class="hud-filter-chip ${e.filter===K?"is-active":""}" data-effect-filter="${K}">${M} ${q}</span>`).join(""),O=S.querySelector("[data-toolbar-spacer]");O?(S.querySelectorAll("[data-effect-filter]").forEach(K=>K.remove()),O.insertAdjacentHTML("beforebegin",j)):S.innerHTML=j,S.querySelectorAll("[data-effect-filter]").forEach(K=>{K.addEventListener("click",()=>{e.filter=K.dataset.effectFilter,c(),d()})})}function l(S){let _=(K,M)=>{let q=document.querySelector(K);q&&(q.textContent=M==null?"\u2014":String(M))},V=S.length,R=S.filter(K=>K.enabled!==!1).length,j=new Set(S.map(K=>o(K.name))),O=S.filter(K=>!P[K.name]).length;_("[data-eflib-total]",V),_("[data-eflib-active]",R),_("[data-eflib-cats]",j.size),_("[data-eflib-user]",O)}function d(){let S=document.getElementById("effectsList");if(!S)return;let _=e.all;l(_);let V=e.filter==="ALL"?_:_.filter(R=>o(R.name)===e.filter);if(!V.length){S.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(_.length?p.t("fxNoFilterMatch"):p.t("noEffectsLoaded"))+"</span>";return}w&&w.disconnect(),S.innerHTML="",V.forEach(R=>{let j=o(R.name),O=j==="GLOW"?"is-glow":j==="COLOR"?"is-color":j==="TEXT"?"is-text":"",K=P[R.name]||"",M=!!K,q=document.createElement("div");q.className="hud-effect-card"+(e.selected===R.name?" is-selected":""),q.dataset.effectName=R.name,q.title=[R.description,`file: ${R.filename}`].filter(Boolean).join(`
`);var J="effect_"+R.name;let ne=p.t(J)!==J?p.t(J):R.label||R.name,oe=M?"built-in":"user",be=K?`animation:${K};animation-play-state:paused;`:"";if(q.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${O}"><span class="effect-demo-text" style="${be}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${y(ne)}</div>
          <div class="hud-effect-card-meta">${y(p.t("fxCat"+j.charAt(0)+j.slice(1).toLowerCase())||j)} \xB7 ${y(oe)} \xB7 ${y(R.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="hud-effect-chip" data-role="fire">${p.t("effectBroadcastNow")}</button>
          <button type="button" class="hud-effect-chip" data-role="edit">${p.t("lbEdit")}</button>
          <button type="button" class="hud-effect-chip is-danger" data-role="delete" style="margin-left:auto">${p.t("lbDelete")}</button>
        </div>
      `,S.appendChild(q),K){let ye=A();ye&&ye.observe(q)}else{let ye=N.get(R.name);ye&&ye!=="failed"?(I(ye),$(q,ye)):ye!=="failed"&&h(R.name).then(X=>{if(!X)return;let ee=S.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(R.name)}"]`);ee&&$(ee,X)})}q.addEventListener("click",ye=>{ye.target.closest("[data-role]")||f(R)});let Te=q.querySelector('[data-role="fire"]');Te.addEventListener("click",async()=>{if(!Te.disabled){Te.disabled=!0;try{let ye=await m("/admin/effects/"+encodeURIComponent(R.name)+"/fire",{method:"POST"}),X=await ye.json();if(!ye.ok||!X.fired)throw new Error(X.error||p.t("updateFailed"));v(p.t("effectBroadcastSent"),!0)}catch(ye){v(ye.message||p.t("effectsNetworkError"),!1)}finally{Te.disabled=!1}}});let _e=q.querySelector('[data-role="edit"]'),Ee=q.querySelector('[data-role="delete"]');_e.addEventListener("click",async()=>{let ye=document.getElementById("effectEditModal"),X=document.getElementById("effectEditModalTitle"),ee=document.getElementById("effectEditModalFile"),re=document.getElementById("effectEditModalTextarea"),le=document.getElementById("effectEditModalSave");if(!ye)return;F=document.activeElement instanceof HTMLElement?document.activeElement:null,X.textContent=R.label||R.name,ee.textContent=R.filename,re.value=p.t("effectLoadContent"),re.disabled=!0,le.disabled=!0,ye.dataset.effectName=R.name,ye.classList.remove("hidden"),ye.classList.add("flex"),ye.addEventListener("keydown",G),re.focus();let ce=document.getElementById("effectPreviewText"),fe=document.getElementById("effectPreviewStyle"),$e=document.getElementById("effectPreviewError"),te=document.getElementById("effectPreviewParams");ce&&(ce.style.animation="none"),fe&&(fe.textContent=""),$e&&$e.classList.add("hidden"),te&&(te.innerHTML="");try{let U=await m(`/admin/effects/${encodeURIComponent(R.name)}/content`),z=await U.json().catch(()=>({}));U.ok?(re.value=z.content||"",re.disabled=!1,le.disabled=!1,re.focus(),W(re.value),g()):(re.value=z.error||p.t("effectLoadContentFailed"),v(z.error||p.t("effectLoadContentFailed"),!1))}catch{re.value=p.t("effectsNetworkError"),v(p.t("effectsNetworkError"),!1)}}),Ee.addEventListener("click",async()=>{let ye=R.label||R.name;if(await window.HudConfirm?.open({icon:"\u2297",title:p.t("fxDeleteTitle"),subtitle:p.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${p.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${ye}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${p.t("fxDeleteWarn")}
                </div>`,confirmLabel:p.t("fxDeleteConfirm"),cancelLabel:p.t("cancel"),width:400}))try{let ee=await m("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:R.name})}),re=await ee.json().catch(()=>({}));ee.ok?(v(re.message||p.t("effectDeleteFallback"),!0),await r()):v(re.error||p.t("deleteFailed"),!1)}catch{v(p.t("effectsNetworkError"),!1)}})})}function y(S){return String(S??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function s(S){let _={name:"",label:"",description:"",params:[]};if(!S)return _;let V=S.split(`
`),R="top",j=null;for(let O of V){let K=O.replace(/\r$/,""),M=K.trimStart();if(!M||M.startsWith("#"))continue;let q=K.length-M.length;if(q===0){if(R="top",j&&(_.params.push(j),j=null),M==="params:"){R="params";continue}let J=M.match(/^([a-z_]+):\s*(.+)$/);J&&(J[1]==="name"?_.name=J[2].trim():J[1]==="label"?_.label=J[2].trim():J[1]==="description"&&(_.description=J[2].trim()));continue}if(!(R!=="params"&&R!=="param-fields"&&R!=="options")){if(q===2&&(R==="params"||R==="param-fields"||R==="options")){j&&(_.params.push(j),j=null);let J=M.match(/^(\w+):$/);J&&(j={key:J[1]},R="param-fields");continue}if(q===4&&R==="param-fields"&&j){let J=M.match(/^(\w+):\s*(.*)$/);if(J){let ne=J[1],oe=J[2].trim();ne==="label"?j.label=oe:ne==="type"?j.type=oe:ne==="default"?j.default=oe:ne==="min"?j.min=parseFloat(oe):ne==="max"?j.max=parseFloat(oe):ne==="step"?j.step=parseFloat(oe):ne==="options"&&(j.options=[],R="options")}continue}if(R==="options"&&j&&q>=6){let J=M.match(/^-\s*value:\s*(.+)$/);J&&(j.options||(j.options=[]),j.options.push({value:J[1].trim(),label:J[1].trim()}));let ne=M.match(/^label:\s*(.+)$/);ne&&j.options&&j.options.length>0&&(j.options[j.options.length-1].label=ne[1].trim())}}}return j&&_.params.push(j),_}function n(S,_){let V=S.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),R=V?V[1]:"",j=S.match(/^animation:\s*["']?(.+?)["']?\s*$/m),O=j?j[1].trim():"";for(let K of _.params){let M=K.default!==void 0?K.default:"",q=new RegExp(`\\{${K.key}\\}`,"g");R=R.replace(q,M),O=O.replace(q,M)}return{keyframes:R,animation:O}}function a(S,_){if(S==="COLOR"){let V=_.find(R=>R.key==="duration");if(V&&V.default){let R=parseFloat(V.default);if(R<.25)return"crimson";if(R<.33)return"amber"}}if(S==="MOTION"){let V=_.find(R=>R.key==="height");if(V&&V.default){let R=parseFloat(V.default);if(R>30)return"crimson";if(R>24)return"amber"}}return"lime"}function t(S,_){return S==="COLOR"?_==="crimson"?p.t("fxHintFlashBlock"):_==="amber"?p.t("fxHintFlashWarn"):p.t("fxHintFlashOk"):_==="crimson"?p.t("fxHintAmpBlock"):_==="amber"?p.t("fxHintAmpWarn"):p.t("fxHintAmpOk")}function i(S,_){let V=s(_),{keyframes:R,animation:j}=n(_,V),O=o(S.name),K=V.params.filter(ee=>ee.type!=="select"),M=V.params.filter(ee=>ee.type==="select"),q=a(O,V.params),J=q==="crimson"?"BLOCK":q==="amber"?"WARN":"OK",ne=t(O,q),oe="fx-anim-"+S.name.replace(/[^a-z0-9]/gi,"-"),be=R&&j?T(oe,R):"",Te=j?`animation:${j};animation-play-state:running;`:"",_e=K.map(ee=>{let re=parseFloat(ee.default)||0,le=ee.min??0,ce=ee.max??100,fe=Math.max(0,Math.min(100,(re-le)/(ce-le)*100)),$e=(ee.label||"").match(/\(([^)]+)\)$/),te=$e?$e[1]:"",U=ee.label||ee.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${y(U)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${re}<span style="color:var(--color-text-muted);margin-left:2px">${y(te)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${fe}%"></div>
          <div class="fx-slider-knob" style="left:${fe}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${le}${y(te)}</span><span>${ce}${y(te)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${p.t("fxNoNumericParams")}</span>`,Ee=M.map(ee=>{let re=ee.options||[],le=String(ee.default||""),ce=re.map(fe=>`<span class="fx-radio-btn${fe.value===le||fe.label===le?" is-active":""}">${y(fe.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${y(ee.label||ee.key)}</div>
        <div class="fx-radio-group">${ce||"<span>\u2014</span>"}</div>
      </div>`}).join(""),ye=["dark","light","photo"].map(ee=>{let re=ee==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${ee}">
        <span class="fx-preview-bg-label">${ee.toUpperCase()}</span>
        <span class="fx-preview-text" style="${Te}color:${re}">ABC</span>
      </div>`}).join(""),X=`${be}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${p.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${_e}</div>
      </div>`;return Ee&&(X+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${Ee}</div>
      </div>`),X+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${p.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${ye}</div>
      </div>
      <div class="fx-warn-box${q!=="lime"?" is-"+q:""}">
        <span class="fx-warn-chip${q!=="lime"?" is-"+q:""}">${J}</span>
        <span class="fx-warn-text">${y(ne)}</span>
      </div>
    </div>`,X}async function f(S){e.selected=S.name;let _=document.getElementById("effectsInspector"),V=document.getElementById("effectsInspectorTitle"),R=document.getElementById("effectsInspectorKicker"),j=document.getElementById("effectsInspectorBody");if(_){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),V&&(V.textContent=S.label||S.name),R&&(R.textContent="LOADING"),j&&(j.className="hud-inspector-body",j.textContent="# "+p.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(O=>{O.classList.toggle("is-selected",O.dataset.effectName===S.name)});try{let O=await m(`/admin/effects/${encodeURIComponent(S.name)}/content`),K=await O.json().catch(()=>({}));if(O.ok){let M=K.content||"";j&&(j.className="hud-inspector-body has-param-panel",j.innerHTML=i(S,M)),R&&(R.textContent=o(S.name))}else j&&(j.className="hud-inspector-body",j.textContent="# "+(K.error||p.t("effectLoadContentFailed"))),R&&(R.textContent="ERROR")}catch{j&&(j.className="hud-inspector-body",j.textContent="# "+p.t("effectsNetworkError")),R&&(R.textContent="NETWORK")}}}function x(){let S=document.getElementById("effectsInspectorReload"),_=document.getElementById("effectsInspectorEdit");S?.addEventListener("click",async()=>{if(!e.selected){v(p.t("fxSelectFirst"),!1);return}let V=e.all.find(R=>R.name===e.selected);V&&await f(V)}),_?.addEventListener("click",()=>{if(!e.selected){v(p.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(e.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",x())}).observe(document.body,{childList:!0,subtree:!0}),window.AdminEffects={init:b}})()});var ft=Se(()=>{(function(){"use strict";var m={};window.DanmuEvents={on:function(v,p){m[v]||(m[v]=[]),m[v].push(p)},off:function(v,p){m[v]=(m[v]||[]).filter(function(T){return T!==p})},emit:function(v,p){(m[v]||[]).forEach(function(T){T(p)})}}})()});var vt=Se(()=>{(function(){"use strict";let m="sec-events",v="/admin/audit?limit=200",T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},F={events:[],filterSev:"all",filterCat:"all",timer:0};function L(k){let g=(k.source||k.kind||"").toLowerCase(),u=(k.action||"").toLowerCase();return g.includes("plugin")||u.includes("plugin")?"plugin":g.includes("webhook")||u.includes("webhook")?"webhook":g.includes("rate")||u.includes("rate")||u.includes("limit")?"rate":g.includes("filter")||u.includes("filter")?"filter":g.includes("overlay")||u.includes("overlay")||g==="broadcast"?"overlay":g.includes("backup")||u.includes("backup")?"backup":g.includes("msg")||g==="messaging"?"msg":g.includes("ws")||g==="websocket"?"ws":"system"}let G=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,B=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function P(k){let g=(k.action||k.kind||"").toLowerCase();return k.severity?k.severity:G.test(g)?"error":B.test(g)?"warn":"info"}function N(k){let g=k.source||"system",u=k.action||k.kind||"";return u?`${g.toUpperCase()}_${u.toUpperCase()}`:g.toUpperCase()}function C(k){if(!k)return"\u2014";let g=new Date(k*1e3),u=b=>String(b).padStart(2,"0");return`${u(g.getHours())}:${u(g.getMinutes())}:${u(g.getSeconds())}`}function I(k){if(k.message)return k.message;let g=k.meta||{},u=[];if(g.from&&g.to)u.push(`${g.from} \u2192 ${g.to}`);else if(g.text_preview)u.push(`"${g.text_preview.slice(0,60)}"`);else if(Object.keys(g).length){let b=Object.keys(g).slice(0,3);for(let o of b)u.push(`${o}=${JSON.stringify(g[o]).slice(0,30)}`)}return u.length?u.join(" \xB7 "):`${k.source||"system"}.${k.action||k.kind||"?"}`}function h(){return`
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
      </div>`}function $(){let k=document.querySelector("[data-ev-rows]");if(!k)return;let g=F.events,u=g.filter(e=>!(F.filterSev!=="all"&&P(e)!==F.filterSev||F.filterCat!=="all"&&L(e)!==F.filterCat));u.length===0?(k.innerHTML="",window.AdminEmpty?k.appendChild(window.AdminEmpty.render("events")):k.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):k.innerHTML=u.map(e=>{let r=P(e);return`
          <div class="admin-ev-v4__row" data-sev="${r}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${T(C(e.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${r}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${r}">${T(N(e))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${T(e.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${T(I(e))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let b={all:g.length,info:0,warn:0,error:0};for(let e of g)b[P(e)]+=1;Object.keys(b).forEach(e=>{let r=document.querySelector(`[data-ev-cnt="${e}"]`);r&&(r.textContent=String(b[e]))});let o=document.querySelector("[data-ev-total]");o&&(o.textContent=`${u.length} / ${g.length}`)}async function w(){try{let k=await fetch(v,{credentials:"same-origin"});if(!k.ok)return;let g=await k.json();F.events=Array.isArray(g.events)?g.events:[],$()}catch{}}function A(){let k=document.getElementById(m);k&&k.addEventListener("click",g=>{let u=g.target.closest("[data-ev-sev]");if(u){k.querySelectorAll("[data-ev-sev]").forEach(e=>e.classList.toggle("is-active",e===u)),F.filterSev=u.dataset.evSev,$();return}let b=g.target.closest("[data-ev-cat]");if(b){k.querySelectorAll("[data-ev-cat]").forEach(e=>e.classList.toggle("is-active",e===b)),F.filterCat=b.dataset.evCat,$();return}let o=g.target.closest("[data-ev-action]");if(o){if(o.dataset.evAction==="refresh")w();else if(o.dataset.evAction==="export"){let e=new Blob([JSON.stringify(F.events,null,2)],{type:"application/json"}),r=URL.createObjectURL(e),c=document.createElement("a");c.href=r,c.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(c),c.click(),c.remove(),URL.revokeObjectURL(r),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function D(){let k=document.querySelector(".admin-dash-grid"),g=document.getElementById(m);if(!g)return;let b=(k?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";g.style.display=b?"":"none",b?(w(),F.timer||(F.timer=setInterval(w,15e3))):F.timer&&(clearInterval(F.timer),F.timer=0)}function W(){let k=document.getElementById("settings-grid");!k||document.getElementById(m)||(k.insertAdjacentHTML("beforeend",h()),A(),D())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&W(),D()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",D),document.addEventListener("admin-panel-rendered",()=>{W(),D()}),W()})})()});var ht=Se(()=>{(function(){"use strict";let m="sec-modqueue",v="/admin/modqueue/list",F=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},L={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},G={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},B={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function P(o){let e=0,r=String(o||"");for(let c=0;c<r.length;c++)e=e*31+r.charCodeAt(c)&65535;return e%360}function N(o){let e=o.created_at_ms??o.created_at*1e3;if(!Number.isFinite(e))return null;let r=(Date.now()-e)/1e3,c=Math.max(0,L.autoRejectSec-r);return Math.ceil(c)}function C(o,e){let r=(o.severity||"low").toLowerCase(),c=G[r]||G.low,l=P(o.fp),d=String(o.fp||"\u2014").slice(0,8),y=o.nick||o.nickname||ServerI18n.t("audienceAnonymous"),s=(y||"?").slice(0,2).toUpperCase(),n=e==="pending"?N(o):null,a=e==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${F(o.id||"")}">${F(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${F(o.id||"")}">${F(ServerI18n.t("modqueueRejectBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--more" data-mq-action="more" data-mq-id="${F(o.id||"")}" aria-label="More">\u22EF</button>
      </div>`:"",t=e==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${F(ServerI18n.t("modqueueStampApproved"))} \xB7 ${F(o.resolved_by||"admin")} \xB7 ${F(o.resolved_ago||"")}
        </div>`:e==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${o.auto_rejected?`${F(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${F(ServerI18n.t("modqueueAutoRejectTimeout",{n:L.autoRejectSec}))}`:`${F(ServerI18n.t("modqueueStampRejected"))} \xB7 ${F(o.resolved_by||"admin")} \xB7 ${F(o.resolved_ago||"")}`}
        </div>`:"",i=e==="pending"&&n!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span>${n}s
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${F(o.id||"")}" data-mq-sev="${F(r)}" style="--mq-sev:${c}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${l})">${F(s)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${F(y)}</div>
            <div class="admin-mq-card__fp">fp:${F(d)}</div>
          </div>
          <div class="admin-mq-card__time">${F(o.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${F(o.content||o.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${c}">${F(ServerI18n.t(B[r]||B.low))}</span>
          <span class="admin-mq-card__rule">${F(ServerI18n.t("modqueueRuleLabel"))}: ${F(o.rule||o.matched_rule||"?")}</span>
          ${i}
        </div>
        ${a}
        ${t}
      </div>`}function I(o,e,r){o&&(o.innerHTML=e.map(c=>C(c,r)).join(""))}function h(){let o=document.getElementById(m);if(!o)return;o.querySelectorAll("[data-mq-bulk]").forEach(r=>{r.disabled=!0}),o.querySelector(".admin-mq__body").hidden=!0;let e=o.querySelector("[data-mq-empty]");e&&window.AdminEmpty&&(e.hidden=!1,e.innerHTML="",e.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function $(){let o=document.getElementById(m);if(!o)return;let e=L.pending.length+L.approved.length+L.rejected.length,r=o.querySelector("[data-mq-status]"),c=L.readFailed?L.lastUpdated?ServerI18n.t("mqReadStale",{time:L.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(L.lastUpdated?"mqQueueHealthy":"loading");if(r.textContent!==c&&(r.textContent=c),r.classList.toggle("is-stale",L.readFailed),e===0&&(L.readFailed||!L.lastUpdated)){L.lastUpdated||o.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(a=>{a.textContent!=="\u2014"&&(a.textContent="\u2014")}),o.querySelector("[data-mq-empty]").hidden=!0,o.querySelector(".admin-mq__body").hidden=!0,o.querySelectorAll("[data-mq-bulk]").forEach(a=>{a.disabled=!0});return}o.querySelector(".admin-mq__body").hidden=!1;let l=o.querySelector("[data-mq-empty]");l&&(l.hidden=!0),I(o.querySelector("[data-mq-col-pending]"),L.pending,"pending"),I(o.querySelector("[data-mq-col-approved]"),L.approved,"approved"),I(o.querySelector("[data-mq-col-rejected]"),L.rejected,"rejected");let d=(a,t)=>{o.querySelectorAll(a).forEach(i=>{i.textContent=String(t)})};d("[data-mq-cnt-pending]",L.pending.length),d("[data-mq-cnt-approved]",L.approved.length),d("[data-mq-cnt-rejected]",L.rejected.length);let y=L.readFailed||L.pending.length===0;L.readFailed&&o.querySelectorAll("[data-mq-action]").forEach(a=>{a.disabled=!0}),o.querySelectorAll("[data-mq-bulk]").forEach(a=>{a.disabled=y});let s=L.pending[0],n=o.querySelector("[data-mq-oldest]");if(n){let a=s?N(s):null;n.textContent=a!=null?`oldest: ${a}s`:""}d("[data-mq-throughput]",L.stats.throughput.toFixed?L.stats.throughput.toFixed(1):L.stats.throughput),d("[data-mq-avg-review]",L.stats.avg_review_sec.toFixed?L.stats.avg_review_sec.toFixed(1):L.stats.avg_review_sec),d("[data-mq-auto-rate]",Math.round(L.stats.auto_reject_pct||0)+"%"),e===0&&h()}let w=0,A=0;async function D(){let o=++w;try{let e=await fetch(v,{credentials:"same-origin"});if(!e.ok)throw new Error("HTTP "+e.status);let r=await e.json();if(![r.pending,r.approved,r.rejected].every(Array.isArray))throw new Error("Invalid queue");if(o<A)return;L.version=r.control_version,L.pending=r.pending,L.approved=r.approved,L.rejected=r.rejected,L.lastUpdated=new Date,L.readFailed=!1,Object.assign(L.stats,r.stats),typeof r.auto_reject_sec=="number"&&(L.autoRejectSec=r.auto_reject_sec)}catch{if(o<A)return;L.readFailed=!0}A=o,$()}async function W(o,e,r){if(window.csrfFetch)try{let c=await window.csrfFetch("/admin/modqueue/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:o,...r||{}})});if(c.ok){let l=(r?.action||e)==="approve",d=e==="bulk"?ServerI18n.t(l?"mqBulkApproved":"mqBulkRejected",{n:(await c.json()).applied}):ServerI18n.t(l?"modqueueToastApproved":"modqueueToastRejected");window.showToast?.(d,!0),D()}else{if(c.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),D();let l=await c.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:l.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function k(){return`
      <div id="${m}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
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
      </div>`}function g(){let o=document.getElementById(m);o&&o.addEventListener("click",async e=>{let r=e.target.closest("[data-mq-action]");if(r){let l=r.dataset.mqId,d=r.dataset.mqAction;(d==="approve"||d==="reject")&&W(l,d);return}let c=e.target.closest("[data-mq-bulk]");if(c){let l=L.version??null,d=c.dataset.mqBulk,y=d==="approve-low";if(!await window.HudConfirm?.open({icon:y?"\u2713":"\u2298",title:y?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:y?"warn":"danger",body:y?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:y?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||L.readFailed)return;let n=d.startsWith("approve")?"approve":"reject",a=d.endsWith("low")?"low":"high";W(null,"bulk",{action:n,severity:a,expected_version:l})}})}function u(){let o=document.querySelector(".admin-dash-grid"),e=document.getElementById(m);if(!e)return;let r=(location.hash||"").replace("#/","").split("/"),c=o?.dataset.activeRoute||r[0]||"",l=o?.dataset.activeLeaf||r[1]||"",d=c==="modqueue"||c==="moderation"&&(l==="queue"||l===""||l==="moderation");e.style.display=d?"":"none",d?(L.timer||(D(),L.timer=setInterval(D,4e3)),L.countdownTimer||(L.countdownTimer=setInterval($,1e3))):(L.timer&&(clearInterval(L.timer),L.timer=0),L.countdownTimer&&(clearInterval(L.countdownTimer),L.countdownTimer=0))}function b(){let o=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!o||document.getElementById(m)||(o.insertAdjacentHTML("beforeend",k()),g(),$(),u())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(m)&&b(),u()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",u),document.addEventListener("admin-panel-rendered",()=>{b(),u()}),b()})})()});var gt=Se(()=>{(function(){"use strict";let m="sec-modbans-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(A){return String(A).replace(/[&<>"']/g,function(D){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[D]})},p=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],T={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},F={fingerprint:"FP",ip:"IP",nick:"NICK"};async function L(){try{let A=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!A.ok)return;let D=await A.json();P(Array.isArray(D.bans)?D.bans:[])}catch{}}function G(A){if(!A||A<=0)return"\u2014";let D=Math.floor(A/86400),W=Math.floor(A%86400/3600),k=Math.floor(A%3600/60);return D>0?`${D}d ${W}h`:W>0?`${W}h ${k}m`:`${k}m`}function B(A){let D=A.target_kind;return D==="fingerprint"?`fp:${(A.target||"").slice(0,8)}`:D==="nick"?`@${A.target}`:A.target||"\u2014"}function P(A){let D=document.querySelector("[data-modbans-list]");if(!D)return;let W=document.querySelector("[data-modbans-count]");if(W&&(W.textContent=String(A.length)),A.length===0){D.innerHTML="";let k=window.AdminEmpty.render("blacklist");k.dataset.emptyKind="modbans",D.appendChild(k);return}D.innerHTML=A.map(function(k){let g=k.status==="expired",u=k.status==="permanent",b="admin-modbans-chip is-"+k.status,o=u?ServerI18n.t("modbansPermanent"):g?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:G(k.remaining_s)}),e=encodeURIComponent(k.target_kind)+"|"+encodeURIComponent(k.target);return`
        <div class="admin-modbans-row ${g?"is-expired":""}">
          <span class="admin-modbans-target">${v(B(k))}</span>
          <span class="admin-modbans-kind">${v(F[k.target_kind]||k.target_kind)}</span>
          <span class="admin-modbans-reason">${v(k.reason||"\u2014")}</span>
          <span class="${b}">
            ${k.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${v(o)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${e}"
            ${g?"disabled":""}
            title="${g?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${g?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function N(A){let D=A||{},W=D.kind||"ban",k=window.HudConfirm,g=!D.target,u=D.target_kind||"fingerprint",b=D.target||"";return new Promise(function(o){if(!k){o(!1);return}let e=86400,r=!1,c=12,l="hour",d=document.createElement("div");d.className="admin-modbans-modal-body",d.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${v(T[u]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${v(F[u]||"?")} ${v((W||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${v(b?B({target_kind:u,target:b}):"\u2014")}</div>
          </div>
        </div>
        ${g?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(q){return`<button type="button" class="admin-modbans-modal-preset${q===u?" is-active":""}"
                data-modbans-target-kind="${q}">${v(T[q])} ${v(F[q])}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let y=d.querySelector("[data-modbans-custom-row]"),s=d.querySelector("[data-modbans-custom-input]"),n=d.querySelector("[data-modbans-custom-seconds]"),a=d.querySelector("[data-modbans-when]"),t=d.querySelector("[data-modbans-custom]"),i=d.querySelector("[data-modbans-target]"),f=d.querySelector("[data-modbans-target-icon]"),x=d.querySelector("[data-modbans-target-label]"),E=d.querySelector("[data-modbans-target-val]"),S=function(){f.textContent=T[u]||"?",x.textContent=`${F[u]||"?"} ${(W||"ban").toUpperCase()}`,E.textContent=b?B({target_kind:u,target:b}):"\u2014"},_=function(){return Math.max(1,parseInt(s.value,10)||1)*(l==="day"?86400:3600)},V=function(){if(e===0){a.textContent=ServerI18n.t("modbansWhenPermanent"),a.classList.remove("is-custom");return}let q=new Date(Date.now()+e*1e3),J=oe=>String(oe).padStart(2,"0"),ne=`${q.getFullYear()}-${J(q.getMonth()+1)}-${J(q.getDate())} ${J(q.getHours())}:${J(q.getMinutes())}`;r?(a.textContent=ServerI18n.t("modbansWhenCustom",{n:c,unit:ServerI18n.t(l==="day"?"modbansDay":"modbansHour"),stamp:ne}),a.classList.add("is-custom")):(a.textContent=ServerI18n.t("modbansWhenPreset",{dur:G(e),stamp:ne}),a.classList.remove("is-custom"))},R=function(){let q=_();n.textContent=`= ${q.toLocaleString()}s`,r&&(c=Math.max(1,parseInt(s.value,10)||1),e=q,V())},j=d.querySelector("[data-modbans-presets]"),O=function(){r=!0,y.hidden=!1,j.querySelectorAll(".admin-modbans-modal-preset").forEach(function(q){q.classList.toggle("is-active",q===t)}),R()},K=function(q){r=!1,y.hidden=!0,j.querySelectorAll(".admin-modbans-modal-preset").forEach(function(J){J.classList.toggle("is-active",J===q)})};S(),V(),R(),d.addEventListener("click",function(q){let J=q.target.closest("[data-modbans-target-kind]");if(J){u=J.dataset.modbansTargetKind,J.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(be){be.classList.toggle("is-active",be===J)}),S();return}if(q.target.closest("[data-modbans-custom]")){O();return}let ne=q.target.closest("[data-modbans-custom-unit]");if(ne){l=ne.dataset.modbansCustomUnit||"hour",d.querySelectorAll("[data-modbans-custom-unit]").forEach(function(be){be.classList.toggle("is-active",be===ne)}),R();return}let oe=q.target.closest("[data-modbans-duration]");oe&&(e=parseInt(oe.dataset.modbansDuration,10)||0,K(oe),V())}),s.addEventListener("input",R),i&&i.addEventListener("input",function(){b=i.value.trim(),S()});let M=d.querySelector("[data-modbans-reason]");k.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:d,width:480}).then(function(q){if(!q){o(!1);return}if(!b){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),o(!1);return}e===0?k.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${v(B({target_kind:u,target:b}))}</b>`})}).then(function(J){if(!J){o(!1);return}C(u,b,e,M.value.trim(),W).then(o)}):C(u,b,e,M.value.trim(),W).then(o)})})}async function C(A,D,W,k,g){try{let u=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:A,target:D,duration_s:W,reason:k||"",kind:g||"ban"})});if(!u.ok)throw new Error(`HTTP ${u.status}`);return window.showToast&&window.showToast(W===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:G(W)}),!0),L(),!0}catch(u){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:u.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function I(A){let D=(A||"").split("|");if(D.length!==2)return;let W=decodeURIComponent(D[0]),k=decodeURIComponent(D[1]);try{let g=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:W,target:k})});if(!g.ok)throw new Error(`HTTP ${g.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),L()}catch(g){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:g.message||ServerI18n.t("modbansUnknownError")}),!1)}}function h(){return`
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
      </div>`}function $(){let A=document.getElementById(m);if(!A||A.dataset.modbansBound==="1")return;A.dataset.modbansBound="1",A.addEventListener("click",function(W){if(W.target.closest("[data-modbans-add]")){N({kind:"ban"});return}let k=W.target.closest("[data-modbans-unban]");k&&!k.disabled&&I(k.dataset.modbansUnban)});let D=A.querySelector("[data-modbans-list]");D&&window.AdminSkeletons&&!D.children.length&&D.appendChild(window.AdminSkeletons.listRows({rows:4}))}function w(){let A=document.getElementById("settings-grid");!A||document.getElementById(m)||(A.insertAdjacentHTML("beforeend",h()),$())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",w),w(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:L}))}),window.ModBans={openPicker:N,refreshList:L,formatTarget:B,formatRemaining:G}})()});var bt=Se(()=>{(function(){"use strict";let m="admin-mobile-nav-root",v=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],p=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],T={dashboard:"live",messages:"live",broadcast:"overlay","viewer-config":"viewer",display:"viewer",themes:"viewer",appearance:"viewer",security:"system",backup:"system",integrations:"system",extensions:"system",firetoken:"system",webhooks:"system",plugins:"system","api-tokens":"system",scheduler:"system",automation:"system",modqueue:"moderation",modbans:"moderation",fingerprints:"moderation",ratelimit:"moderation",audit:"history",replay:"history",fonts:"assets"},F=!1;function L(){return`
      <nav id="${m}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${p.map(h=>`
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
          ${v.map(h=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${h.id}" data-mn-route="${h.route||""}" ${h.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${h.icon}</span>
              <span class="admin-mobile-nav__label" ${h.labelKey?`data-i18n="${h.labelKey}"`:""}>${h.labelKey?ServerI18n.t(h.labelKey):h.label}</span>
              ${h.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${h.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function G(){let h=(location.hash||"").replace(/^#\//,"").split("/")[0]||"",$=T[h]||h;return v.some(w=>w.id===$)?$:p.some(w=>w.route===$)?"more":""}function B(){let h=document.getElementById(m);if(!h)return;let $=G();h.querySelectorAll("[data-mn-tab]").forEach(w=>{w.classList.toggle("is-active",w.dataset.mnTab===$),w.dataset.mnTab!=="more"&&w.setAttribute("aria-current",w.dataset.mnTab===$?"page":"false")})}function P(h){let $=document.getElementById(m);if(!$)return;F=h,$.dataset.overflow=h?"open":"closed",$.querySelector("[data-mn-overflow]").hidden=!h,$.querySelector("[data-mn-backdrop]").hidden=!h;let w=$.querySelector("[data-mn-tab='more']");w?.classList.toggle("is-active",h),w?.setAttribute("aria-expanded",h?"true":"false")}function N(h){if(h.target.closest("[data-mn-backdrop]")){P(!1);return}if(h.target.closest("[data-mn-logout]")){P(!1);let A=document.getElementById("logoutButton");A&&A.click();return}let $=h.target.closest("[data-mn-tab]");if($){if($.dataset.mnTab==="more"){P(!F);return}P(!1),$.dataset.mnRoute&&(location.hash="#/"+$.dataset.mnRoute);return}let w=h.target.closest("[data-mn-route]");w&&w.classList.contains("admin-mobile-nav__o-row")&&(P(!1),location.hash="#/"+w.dataset.mnRoute)}function C(){if(window.matchMedia?.("(min-width: 769px)").matches)return;let h=0;function $(){let w=document.activeElement,A=w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA"||w.isContentEditable);document.body.classList.toggle("admin-mobile-nav--hidden",!!A)}document.addEventListener("focusin",()=>{cancelAnimationFrame(h),h=requestAnimationFrame($)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(h),h=requestAnimationFrame(()=>setTimeout($,50))})}function I(){document.getElementById(m)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",L()),document.addEventListener("click",N),window.addEventListener("hashchange",()=>{P(!1),B()}),B(),C())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",I):I()})()});var yt=Se(()=>{(function(){"use strict";var m="admin-session-expired-root",v=!1,p=null;function T(P,N){try{var C=window.ServerI18n&&ServerI18n.t(P);return C&&C!==P?C:N}catch{return N}}function F(){var P=document.getElementById(m);if(P&&P.remove(),document.body.classList.remove("is-session-expired"),v=!1,p&&p.focus)try{p.focus()}catch{}p=null}function L(P){if(P.key==="Tab"){var N=document.getElementById(m);if(N){var C=N.querySelectorAll("input, button");if(C.length){var I=C[0],h=C[C.length-1];P.shiftKey&&document.activeElement===I?(P.preventDefault(),h.focus()):!P.shiftKey&&document.activeElement===h&&(P.preventDefault(),I.focus())}}}}function G(){if(!(v||document.getElementById(m))){v=!0,p=document.activeElement,document.body.classList.add("is-session-expired");var P=document.createElement("div");P.id=m,P.className="admin-sx",P.setAttribute("role","alertdialog"),P.setAttribute("aria-modal","true"),P.setAttribute("aria-labelledby","admin-sx-title"),P.setAttribute("aria-describedby","admin-sx-body"),P.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+T("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+T("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+T("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+T("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+T("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+T("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(P),document.addEventListener("keydown",L,!0);var N=P.querySelector("#admin-sx-password");setTimeout(function(){try{N.focus()}catch{}},30),P.querySelector("[data-sx-form]").addEventListener("submit",function(C){C.preventDefault(),B(P,N)})}}function B(P,N){var C=P.querySelector("[data-sx-error]"),I=P.querySelector(".admin-sx__submit");C.hidden=!0,I.disabled=!0;var h=new URLSearchParams;h.set("password",N.value),P.querySelector("#admin-sx-remember").checked&&h.set("remember","1");var $=window.__adminRawFetch||window.fetch;$.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:h.toString()}).then(function(w){return w.json().then(function(A){return{status:w.status,data:A}},function(){return{status:w.status,data:{}}})}).then(function(w){if(I.disabled=!1,w.status===200&&w.data&&w.data.ok){var A=document.querySelector('meta[name="csrf-token"]');A&&w.data.csrf_token&&(A.content=w.data.csrf_token),document.removeEventListener("keydown",L,!0),F(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(T("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}w.status===429?C.textContent=T("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):C.textContent=T("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),C.hidden=!1,N.select()}).catch(function(){I.disabled=!1,C.textContent=T("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),C.hidden=!1})}window.AdminSessionExpired={open:G,close:F,isOpen:function(){return v}}})()});var wt=Se(()=>{(function(){"use strict";let m="admin-reconnect-banner",F=0,L=0,G="ok",B=0,P=5e3,N=!1,C=0;function I(o){if(G!==o){if(G=o,o==="ok"||o==="dismissed"){$(),o==="ok"&&(F=0,L=0,P=5e3);return}h()}}function h(){let o=document.getElementById(m);o||(o=document.createElement("div"),o.id=m,o.className="admin-rcb",o.setAttribute("role","status"),o.setAttribute("aria-live","polite"),document.body.insertBefore(o,document.body.firstChild)),o.dataset.state=G;let e=G==="exhausted",r=e?"admin-rcb--crimson":"admin-rcb--amber";o.className=`admin-rcb ${r}`,o.innerHTML=e?A():w(),o.querySelector("[data-rcb-action='retry']")?.addEventListener("click",W),o.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>I("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",e),C||(C=setInterval(D,250))}function $(){let o=document.getElementById(m);o&&o.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),C&&(clearInterval(C),C=0)}function w(){let o=Math.max(0,(B-Date.now())/1e3),e=P/1e3,r=Math.min(100,(e-o)/e*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:L})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${r}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function A(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function D(){if(G!=="reconnecting")return;let o=document.getElementById(m);if(!o)return;let e=Math.max(0,(B-Date.now())/1e3),r=P/1e3,c=Math.min(100,(r-e)/r*100),l=o.querySelector(".admin-rcb__progress-fill");l&&(l.style.width=c+"%")}function W(){L=0,F=0,P=5e3,I("reconnecting"),k()}async function k(){try{let o=await fetch("/admin/bootstrap",{credentials:"same-origin"});o.ok?g():o.status===401||o.status===403?I("ok"):u()}catch{u()}}function g(){I("ok")}function u(){if(F+=1,L+=1,L>=10){I("exhausted");return}F>=3&&(P=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,L-1))),B=Date.now()+P,I("reconnecting"),setTimeout(k,P))}function b(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let o=window.csrfFetch,e=window.fetch;window.__adminRawFetch=e,document.addEventListener("admin:session-restored",()=>{N=!1,g()});async function r(c){try{let l=await c;return l&&l.ok?G!=="ok"&&G!=="dismissed"&&g():l&&l.status===401&&!N?(N=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):l&&l.status>=500&&u(),l}catch(l){throw u(),l}}typeof o=="function"&&(window.csrfFetch=function(){return r(o.apply(this,arguments))}),window.fetch=function(c,l){let d=typeof c=="string"?c:c&&c.url||"",y=e.call(this,c,l);return d.startsWith("/admin/")||d.indexOf("//")===-1&&d.startsWith("admin/")?r(y):y}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",b):b()})()});var St=Se(()=>{(function(){"use strict";let m="admin-help-drawer-root",v={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},p=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],T=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function F(w){return w==null?"":String(w).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})}function L(){let w=(location.hash||"").replace("#/","").split("/")[0]||"";return v[w]?w:"_default"}function G(){return`
      <div id="${m}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function B(){let w=v[L()],A=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",D=w.titleKey?ServerI18n.t(w.titleKey):w.title,W=w.tipKeys.map(b=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${F(typeof b=="string"?ServerI18n.t(b):b.literal)}</span>
      </div>`).join(""),k=w.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${F(ServerI18n.t(w.fieldTipKey))}</span>
      </div>`:"",g=p.map(b=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${F(b.term)}</div>
        <div class="admin-help__glossary-def">${F(ServerI18n.t(b.defKey))}</div>
      </div>`).join(""),u=T.map(b=>`
      <a class="admin-help__resource" href="${F(b.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${F(b.label)}</span>
        <span class="admin-help__resource-url">${F(b.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${F(D)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${W}</div>
          ${k}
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
          <div class="admin-help__resources">${u}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${A?"v"+F(A):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function P(){let w=document.getElementById(m);w||(document.body.insertAdjacentHTML("beforeend",G()),w=document.getElementById(m),w.addEventListener("click",A=>{if(A.target.closest("[data-help-close]")){N();return}A.target.closest("[data-help-shortcuts]")&&(N(),window.AdminShortcuts&&window.AdminShortcuts.open())})),w.querySelector("[data-help-body]").innerHTML=B(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",I)}function N(){let w=document.getElementById(m);w&&w.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",I)}function C(){document.getElementById(m)?N():P()}function I(w){w.key==="Escape"&&(w.preventDefault(),N())}function h(w){let A=w.target;A&&(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)||w.key==="F1"&&(w.preventDefault(),C())}function $(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",h)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$):$(),window.AdminHelp={open:P,close:N,toggle:C}})()});var kt=Se(()=>{(function(){"use strict";var m="admin-shortcuts-root",v=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function p(u,b){try{var o=window.ServerI18n&&ServerI18n.t(u);return o&&o!==u?o:b}catch{return b}}function T(u,b){window.showToast&&window.showToast(u,b!==!1)}function F(u,b){return(window.csrfFetch||window.fetch)(u,b||{})}function L(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function G(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function B(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function P(){var u="idle";try{var b=await fetch("/admin/poll/status",{credentials:"same-origin"});b.ok&&(u=(await b.json()).state||"idle")}catch{}if(u==="idle"){location.hash="#/polls",T(p("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var o=u==="active";try{var e=await F(o?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!e.ok)throw new Error("HTTP "+e.status);T(p(o?"ksToastPollEnded":"ksToastPollStarted",o?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{T(p("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function N(u){return v?u.metaKey:u.ctrlKey}var C=v?"\u2318":"Ctrl",I=[{group:"global",keys:[C,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(u){return N(u)&&(u.key==="k"||u.key==="K")},run:L},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(u){return u.key==="?"&&!N(u)&&!u.altKey||u.key==="/"&&N(u)},run:function(){W()}},{group:"global",keys:[C,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(u){return N(u)&&u.shiftKey&&(u.key==="d"||u.key==="D")},run:G},{group:"global",keys:[C,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(u){return N(u)&&u.shiftKey&&u.key==="Backspace"},run:B},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(u){return!N(u)&&"jkJK".indexOf(u.key)>=0},run:function(u){window.AdminLiveFeed.moveFocus(u.key==="j"||u.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(u){return!N(u)&&(u.key==="b"||u.key==="B")},run:function(u){window.AdminLiveFeed.blockFocused(u.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(u){return!N(u)&&u.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(u){return!N(u)&&(u.key==="p"||u.key==="P")},run:P}];function h(u){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(u):u==null?"":String(u).replace(/[&<>"']/g,function(b){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[b]})}function $(u){return I.filter(function(b){return b.group===u}).map(function(b){var o=b.keys.map(function(e){return e==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+h(e)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+h(p(b.labelKey,b.fallback))+'</span><span class="admin-ks__keys">'+o+"</span></div>"}).join("")}function w(){var u=document.getElementById(m);u&&u.remove(),document.removeEventListener("keydown",A,!0)}function A(u){(u.key==="Escape"||u.key==="?")&&(u.preventDefault(),w())}function D(){if(!document.getElementById(m)){var u=document.createElement("div");u.id=m,u.className="admin-ks",u.setAttribute("role","dialog"),u.setAttribute("aria-modal","true"),u.setAttribute("aria-labelledby","admin-ks-title"),u.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+h(p("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+h(p("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+$("global")+'</div><div class="admin-ks__group-label">'+h(p("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+$("feed")+'</div><p class="admin-ks__note">'+h(p("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+h(p("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(u),u.addEventListener("click",function(o){o.target.closest("[data-ks-close]")&&w()}),document.addEventListener("keydown",A,!0);var b=u.querySelector(".admin-ks__close");b&&setTimeout(function(){try{b.focus()}catch{}},30)}}function W(){document.getElementById(m)?w():D()}function k(u){if(!u)return!1;if(u.isContentEditable)return!0;var b=(u.tagName||"").toLowerCase();return b==="input"||b==="textarea"||b==="select"}function g(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(u){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var b=k(document.activeElement),o=0;o<I.length;o++){var e=I[o];if(e.group==="feed"){if(b||!g())continue}else if(b&&!N(u))continue;if(e.match(u)){u.preventDefault(),e.run(u);return}}}),window.AdminShortcuts={open:D,close:w,toggle:W,list:function(){return I.slice()}}})()});var It=Se(()=>{(function(){"use strict";let m="theme-mode",v="admin-theme-mode",p="admin-theme-toggle";(function(){try{if(localStorage.getItem(m)!=null)return;let h=localStorage.getItem(v);(h==="light"||h==="dark"||h==="auto")&&(localStorage.setItem(m,h),localStorage.removeItem(v))}catch{}})();function F(){try{let I=localStorage.getItem(m);if(I==="light"||I==="dark"||I==="auto")return I}catch{}return"auto"}function L(I){try{localStorage.setItem(m,I)}catch{}}function G(I){let h=document.documentElement;I==="auto"?h.removeAttribute("data-theme"):h.setAttribute("data-theme",I),P(I)}function B(I){return I==="light"||I==="dark"?I:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function P(I){let h=document.getElementById(p);if(!h)return;let $=B(I);h.dataset.mode=I,h.dataset.effective=$,h.textContent=I==="auto"?"\u25D0":$==="light"?"\u2600":"\u263E",h.title=I==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:$==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):I==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function N(){let I=F(),h=I==="auto"?"light":I==="light"?"dark":"auto";L(h),G(h)}function C(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let I=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,h=document.getElementById(p);if(h){I&&h.classList.contains("admin-theme-toggle--floating")&&I.parentNode&&!I.parentNode.contains(h)&&(h.classList.remove("admin-theme-toggle--floating"),I.parentNode.insertBefore(h,I));return}let $=document.createElement("button");$.id=p,$.type="button",$.className="admin-theme-toggle",$.addEventListener("click",N),I&&I.parentNode?I.parentNode.insertBefore($,I):($.classList.add("admin-theme-toggle--floating"),document.body.appendChild($)),P(F())}if(G(F()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{F()==="auto"&&P("auto")})}catch{}window.addEventListener("storage",I=>{I.key===m&&G(F())}),window.AdminThemeSwitcher={getMode:F,setMode:function(I){I!=="auto"&&I!=="light"&&I!=="dark"||(L(I),G(I),P(I),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:I}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{C(),new MutationObserver(C).observe(document.body,{childList:!0,subtree:!0})}):(C(),new MutationObserver(C).observe(document.body,{childList:!0,subtree:!0}))})()});var Tt=Se(()=>{(function(){"use strict";var m={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},v=[];window.DanmuStore={get:function(p){return m[p]},set:function(p,T){m[p]=T,v.forEach(function(F){F(p,T)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+p,T)},subscribe:function(p){v.push(p)},getAll:function(){return Object.assign({},m)}}})()});var _t=Se(()=>{(function(){"use strict";let m=window.DANMU_CONFIG||{},v=Number(m.loginLimit)>0?Number(m.loginLimit):5,p=Number(m.loginWindow)>0?Number(m.loginWindow):300,T=0;function F(){return window.__adminCtx||{}}function L(){let N=F();return typeof N.getSettings=="function"?N.getSettings()||{}:{}}function G(){let N=L();if(N&&typeof N.OpsContact<"u"){let C=N.OpsContact;if(Array.isArray(C))return C[3]||C[0]||null;if(typeof C=="string")return C}return null}function B(){let N=F().appContainer||document.getElementById("app-container");if(!N)return;let C=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";N.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${C?` \xB7 v${C}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let I=N.querySelector("[data-login-reveal]");I&&I.addEventListener("click",()=>{let A=document.getElementById("password");if(!A)return;let D=A.type==="text";A.type=D?"password":"text",I.textContent=ServerI18n.t(D?"adminLoginReveal":"adminLoginHide");try{A.focus()}catch{}});let h=document.getElementById("loginForm"),$=document.getElementById("password"),w=document.getElementById("loginAttemptsHint");if(h){try{let A=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite(A)&&A>0){T=A;let D=Math.max(0,v-T);if(w&&T>0&&D>0){w.hidden=!1;let W=document.getElementById("password");W&&W.classList.add("is-error"),w.textContent=ServerI18n.t("loginAttemptsRemaining",{n:D,min:Math.max(1,Math.ceil(p/60))})}}}catch{}h.addEventListener("submit",async A=>{if(A.preventDefault(),!$)return;let D=new URLSearchParams;D.set("password",$.value),document.getElementById("admin-login-remember")?.checked&&D.set("remember","1");try{let W=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:D.toString(),redirect:"manual"});if(W.status===429){let k=W.headers.get("Retry-After"),g=parseInt(k,10),u=Number.isFinite(g)&&g>0?g:p;P(u);return}T+=1;try{sessionStorage.setItem("admin_login_attempts",String(T))}catch{}window.location.reload()}catch(W){console.error("Login submit failed:",W),w&&(w.hidden=!1,w.textContent=ServerI18n.t("networkError"))}})}}function P(N){let C=document.getElementById("adminLoginCard");if(!C)return;let I=G(),h=I?`<a class="admin-lockout-contact" href="${I}" target="_blank" rel="noopener noreferrer">${ServerI18n.t("lockoutContactAdmin")}</a>`:"";C.classList.add("admin-lockout-card"),C.innerHTML=`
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
    `;let $=document.getElementById("lockoutCountdown"),w=N,A=W=>{let k=Math.floor(W/60),g=W%60;return`${String(k).padStart(2,"0")}:${String(g).padStart(2,"0")}`};$&&($.textContent=A(w));let D=setInterval(()=>{w-=1,$&&($.textContent=A(Math.max(0,w))),w<=0&&(clearInterval(D),T=0,B(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:B,renderLockout:P}})()});var Et=Se(()=>{(function(){"use strict";function m(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function v(i){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(i):String(i??"").replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f])}async function p(){let i=document.querySelector('[data-kpi="peak"]');if(!(!i||i.dataset.loaded)){i.dataset.loaded="1";try{let f=m();await f.prime();let x=f.get("history_stats"),[E,S]=await Promise.all([x?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!S.ok){delete i.dataset.loaded;return}let _=x||(E&&E.ok?await E.json():null);if(!_){delete i.dataset.loaded;return}let R=((await S.json()).distribution||[]).reduce((K,M)=>M.count>(K?.count||-1)?M:K,null),j=R?R.count:0;i.querySelector("[data-kpi-value]").textContent=j.toLocaleString();let O=document.querySelector('[data-kpi="unique-fp"]');if(O){let K=new Set;(_.records||[]).forEach(M=>{let q=M.fingerprint||M.fp||M.user_fingerprint;q&&K.add(q)}),O.querySelector("[data-kpi-value]").textContent=K.size.toLocaleString()}}catch{delete i.dataset.loaded}}}let T=null,F=null,L=0;function G(){return++L}function B(i){return i===L}function P(){let i=T?w(T):"\u2014";for(let f of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))f.textContent!==i&&(f.textContent=i)}function N(i){let f=!!(i&&i.status==="live"&&i.started_at),x=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(x){let E=f&&typeof i.message_count=="number"?i.message_count.toLocaleString():"\u2014";x.textContent!==E&&(x.textContent=E)}T=f?i.started_at:null,P(),f&&!document.hidden&&!F?F=setInterval(P,1e3):!f&&F&&(clearInterval(F),F=null)}function C(i,f){let x=document.querySelector(i);if(x){if(typeof f!="number"||f<=0){x.hidden=!0;return}x.hidden=!1,x.textContent=f>999?"999+":String(f)}}async function I(){try{let i=m();await i.prime();let f=i.get("blacklist"),x=i.get("history_stats"),E=i.get("effects");C("[data-count-blacklist]",Array.isArray(f)?f.length:0),C("[data-count-messages]",x?.stats?.last_24h||0),C("[data-count-effects]",Array.isArray(E?.effects)?E.effects.length:0)}catch{}}let h=null,$=null;function w(i){let f=Math.max(0,Math.floor(Date.now()/1e3-i)),x=Math.floor(f/3600),E=Math.floor(f%3600/60),S=f%60;return x>0?`${x}:${String(E).padStart(2,"0")}:${String(S).padStart(2,"0")}`:`${String(E).padStart(2,"0")}:${String(S).padStart(2,"0")}`}function A(i){let f=document.getElementById("admin-session-banner"),x=document.getElementById("sec-live-feed");if(x&&x.classList.toggle("is-idle-collapsed",!(i&&i.status==="live")),f&&f.classList.toggle("is-hero",!(i&&i.status==="live")),!f)return;let E=i&&i.status==="live",S=h;h=i,!(!E&&f.querySelector("[data-sess-name]"))&&(E&&S?.status==="live"&&S.id===i.id&&S.started_at===i.started_at&&S.name===i.name&&S.viewer_end_behavior===i.viewer_end_behavior&&f.querySelector("[data-sess-timer]")||(E?(f.hidden=!1,f.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${v(i.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
        </div>`):(f.hidden=!1,f.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),f.dataset.bound||(f.dataset.bound="1",f.addEventListener("click",D),f.addEventListener("keydown",_=>{_.key!=="Enter"||_.isComposing||_.keyCode===229||!_.target.matches("[data-sess-name]")||(_.preventDefault(),f.querySelector('[data-sess-action="open"]')?.click())}))))}async function D(i){let f=i.target.closest("[data-sess-action]");if(!f)return;let x=f.dataset.sessAction;if(x==="open"){let E=document.querySelector("[data-sess-name]"),S=(E?E.value:"").trim();if(!S){E&&E.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}f.disabled=!0;try{let _=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:S})}),V=await _.json();if(!_.ok){window.showToast&&window.showToast(V.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:S}),!0),G(),A(V.session),l(),N(Object.assign({message_count:0},V.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{f.disabled=!1}}else if(x==="close"){let E=h?.id,S=f.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",_=(j,O)=>`<option value="${j}"${j===S?" selected":""}>${O}</option>`,V=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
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
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),R=document.getElementById("sessCloseBehavior");if(!await V)return;f.disabled=!0;try{let j=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:E,viewer_end_behavior:R?.value})}),O=await j.json();if(!j.ok){window.showToast&&window.showToast(O.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),G(),A({status:"idle",viewer_end_behavior:O.archived&&O.archived.viewer_end_behavior||"continue"}),N(null),l()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{f.disabled=!1}}}async function W(){try{let i=G(),f=await fetch("/admin/session/current",{credentials:"same-origin"});if(!f.ok)return;let x=await f.json();if(!B(i))return;A(x),N(x)}catch{}}function k(){$||(W(),$=setInterval(W,1e4))}function g(){G(),clearInterval($),clearInterval(F),$=F=null}let u=null,b=null,o=0;function e(){let i=document.querySelector("[data-overlay-pill]"),f=b;if(!i||!f)return;let x=f.live&&f.count>0;i.classList.toggle("is-on",!!x),i.classList.toggle("is-off",!x);let E=i.querySelector("[data-overlay-pill-state]");if(E){let S=f.live==null?"uiDisplayUnavailable":f.live?f.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",_=ServerI18n.t(S);E.dataset.i18n=S,E.textContent!==_&&(E.textContent=_)}}async function r(){document.querySelector("[data-overlay-pill]")&&await y(!1)}function c(){e();let i=document.querySelector("[data-cockpit-overlay]"),f=window.AdminOverlayControl,x=b;if(!i||!f||!x)return;i.classList.toggle("is-on",x.live&&x.count>0);let E=(V,R)=>{V.textContent!==R&&(V.textContent=R)},S=i.querySelector("[data-cockpit-status]");S&&E(S,f.statusText(x.live,x.count));let _=i.querySelector('[data-cockpit-action="toggle"]');_&&(_.disabled=x.live==null,_.dataset.i18n=_.disabled?"uiDisplayRetrying":f.toggleKey(x.live),E(_,ServerI18n.t(_.dataset.i18n)),_.dataset.next=_.disabled?"":x.live?"standby":"live")}async function l(){let i=document.querySelector("[data-cockpit-overlay]");!i||i.offsetParent===null||await y()}let d=0;async function y(i=!0){let f=o,x=++d,E=null,S;try{let V=await fetch("/overlay_status",{credentials:"same-origin"});if(V.ok){let R=await V.json();Number.isInteger(R.overlay_count)&&R.overlay_count>=0&&(E=R.overlay_count),S=R.mode}}catch{}if(i&&S!=="live"&&S!=="standby")try{let V=await fetch("/admin/broadcast/status",{credentials:"same-origin"});V.ok&&(S=(await V.json()).mode)}catch{}if(f!==o||x!==d)return;let _=S==="live"||S==="standby";b={live:_?S==="live":b?.live??null,count:_?E:E??b?.count??null},c()}document.addEventListener("admin-overlay-state",i=>{let f=i&&i.detail||{};f.session&&f.session.id!==h?.id&&(G(),A(f.session),W()),o+=1,b={live:f.live??null,count:f.count===void 0?b?.count??null:f.count},c()});let s=null;function n(i){if(i!==s&&(s=i,g(),clearInterval(u),u=null,!!i)){if(i!=="live"&&i!=="dashboard"){i!=="overlay"&&r();return}a(),p(),document.getElementById("admin-session-banner")&&k(),l(),u=setInterval(l,5e3)}}document.addEventListener("admin-panel-rendered",()=>n(null)),document.addEventListener("admin-route-applied",i=>{n(document.hidden?null:i.detail.route),(i.detail.route==="live"||i.detail.route==="dashboard")&&c()}),document.addEventListener("visibilitychange",()=>{let i=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;n(document.hidden?null:i)});function a(){let i=document.querySelector("[data-cockpit-overlay]");if(!i||i.dataset.bound)return;i.dataset.bound="1",i.addEventListener("click",async E=>{let S=E.target.closest("[data-cockpit-action]");if(!S)return;let _=S.dataset.cockpitAction;if(_==="clear"){window.AdminOverlayControl?.clearScreen();return}_==="toggle"&&(await window.AdminOverlayControl?.setDisplay(S.dataset.next==="live"),l())});let f=i.parentElement&&i.parentElement.querySelector('[data-cockpit-action="idle-qr"]');f&&f.addEventListener("click",t);let x=i.parentElement&&i.parentElement.querySelector('[data-cockpit-action="poll"]');x&&x.addEventListener("click",()=>{location.hash="#/polls"})}async function t(){let i;try{let S=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!S.ok)throw new Error("HTTP "+S.status);i=await S.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let f=document.createElement("div"),x=document.createElement("div");if(x.className="admin-soh-qr",x.innerHTML=i.svg,f.appendChild(x),i.source==="unavailable"){let S=document.createElement("p");S.className="admin-soh-urlwarn",S.textContent=i.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:i.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),f.appendChild(S)}await window.HudConfirm?.open({icon:"\u25A6",titleText:i.url,body:f,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(i.url)}window.AdminDashboard={refreshSidebarBadges:I,refreshSessionBanner:W,startSessionPolling:k,stopSessionPolling:g,refreshCockpitOverlay:l,renderCockpitOverlay:c}})()});var $t=Se(()=>{(function(){"use strict";let m="sec-viewer-config-defaults",v="sec-overlay-layout",p="sec-viewer-config-limits",T=["sec-themes",m,"sec-viewer-theme",p],F=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],L=window.AdminUtils&&window.AdminUtils.escapeHtml||function(H){return String(H).replace(/[&<>"']/g,function(Y){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[Y]})},G=window.DANMU_CONFIG?.settingRanges||{},B=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([H,Y])=>{let Q=G[H]||{};return[H,{...Y,min:Number.isFinite(Number(Q.min))?Number(Q.min):Y.min,max:Number.isFinite(Number(Q.max))?Number(Q.max):Y.max}]})),P=[14,20,32,44,64],N=window.DANMU_CONFIG?.defaultColorPalette||[],C=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],I={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function h(H,Y){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Q=window.ServerI18n.t(H,Y);if(Q&&Q!==H)return Q}return H}let $={};function w(H){if($[H]!=null)return $[H];let Y=B[H];return Y?Y.step:1}function A(H,Y){$[H]=Number(Y)||w(H)}let D={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},W=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],k=["Color","FontFamily","Layout"];function g(H){return k.indexOf(H)!==-1}function u(H){let Y=D.options&&D.options[H],Q=Y&&Y[1];return Array.isArray(Q)?Q.slice():[]}function b(H){return H==="Color"?N.map(Y=>Y.replace(/^#/,"").toUpperCase()):H==="Layout"?C.map(Y=>Y.value):H==="FontFamily"?(D.fonts&&D.fonts.length?D.fonts:["NotoSansTC","Inter"]).map(Q=>typeof Q=="string"?Q:Q.name||Q.family||"").filter(Boolean):[]}function o(H,Y){return H==="Color"?String(Y||"").replace(/^#/,"").toUpperCase():String(Y||"")}function e(){return`
      <div id="${m}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${L(h("displayColParam"))}</span>
              <span>${L(h("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${L(h("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):L(h("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${L(h("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${L(h("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${L(h("displayPreviewSample2"))}</span>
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
                \u21BA ${L(h("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${L(h("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${L(h("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${L(h("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${L(h("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${L(h("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${L(h("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${W.map(H=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${H.value}" />
                  <span>${H.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function r(){return`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${L(h("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${L(h("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(h("dlMaxTracks"))}
                <span class="sub">${L(h("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(h("dlAvoidOverlap"))}
                <span class="sub">${L(h("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${L(h("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(h("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(h("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${L(h("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(h("dlSafeArea"))}
                <span class="sub">${L(h("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${L(h("dlStrokeMode"))}
                <span class="sub">${L(h("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${L(h("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${L(h("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${L(h("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${L(h("dlDimPollVotes"))}
                <span class="sub">${L(h("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${L(h("dlPollVoteOpacity"))}
                <span class="sub">${L(h("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let c=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:H=>`${Math.round(H)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:H=>`${H}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:H=>`${(+H).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:H=>`#${String(H||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:H=>H||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:H=>l(H)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function l(H){let Y=C.find(Q=>Q.value===H);return Y?h(Y.labelKey):H||"\u2014"}function d(H){let Y=window.AdminThemes;return Y&&typeof Y.segOf=="function"?Y.segOf(H):null}function y(H){let Y=D.options||{};if(H.kind==="theme")return!1;if(H.kind==="effects")return!Y.Effects||Y.Effects[0]!==!1;let Q=Y[H.key];return!!(Q&&Q[0]!==!1)}function s(H){let Y=window.AdminThemes,Q=Y&&typeof Y.styleDefaults=="function"?Y.styleDefaults():null;return Q&&Q[H]||null}function n(H){let Y=s(H);return Y&&Y.source==="theme"?Y.value:(D.options&&D.options[H]||[])[3]}function a(H){if(H.key!=="Color"&&H.key!=="FontFamily")return"";let Y=s(H.key);return Y?Y.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${L(h("styleFromTheme"))}</span>`:Y.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${L(String(Y.theme_value||""))}">${L(h("styleThemeValueUnused"))}</span>`:"":""}function t(H){let Y=y(H),Q=i(H);return(Q?`<div class="admin-dsp2-value-badge ${Y?"is-on":""}" data-value-badge>${L(Q)}</div>`:"")+a(H)}function i(H){if(H.key==="Color"||H.key==="FontFamily")return H.fmt(n(H.key));if(H.kind==="theme"){let ie=d(H.key),ue=I[H.key].find(me=>me.value===ie);return ue?h(ue.labelKey):"\u2014"}if(H.kind==="effects")return"";let Q=(D.options&&D.options[H.key]||[])[3];return H.fmt?H.fmt(Q):Q!=null?String(Q):"\u2014"}function f(H,Y){let Q=Y[3],ie=B[H.key],ue=y(H);if(H.kind==="slider"){let me=ie,ve=Q!=null?Number(Q):me.min,we=isFinite(ve)?ve:me.min,Ae=(we-me.min)/Math.max(1e-6,me.max-me.min)*100,Le=L(h(H.labelKey));return`
        <div class="admin-dsp2-track" data-track="${H.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${H.key}" data-num-index="3"
            aria-label="${Le}"
            min="${me.min}" max="${me.max}" step="${w(H.key)}" value="${L(String(we))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ae.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ae.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${H.key}" aria-label="${Le}"
              min="${me.min}" max="${me.max}" step="${w(H.key)}" value="${L(String(we))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${me.min}${me.unit}</span><span>${me.max}${me.unit}</span>
            </div>
          </div>
        </div>`}if(H.kind==="size"){let me=Number(Q);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${P.map(ve=>{let we=me===ve;return`<button type="button" class="admin-dsp2-fchip ${we?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${ve}" aria-pressed="${we}">${ve}</button>`}).join("")}
        </div>`}if(H.kind==="color"){let me="#"+String(Q||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${j().map(ve=>{let we=ve.slice(1),Ae=ve.toUpperCase()===me;return`<button type="button" class="admin-dsp2-swatch ${Ae?"is-active":""}"
              data-chip-key="Color" data-chip-value="${we}"
              style="background:${ve}" aria-label="${ve}" aria-pressed="${Ae}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${L(h("specificColor"))}">
            <span class="sr-only">${L(h("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${L(me)}" />
          </label>
        </div>
      `}if(H.key==="FontFamily"){let me=(D.fonts&&D.fonts.length?D.fonts:["NotoSansTC","Inter"]).map(ke=>{let Be=typeof ke=="string"?ke:ke.name||ke.family||"",Me=typeof ke=="string"?ke:ke.label||ke.name||ke.family||"";return{value:Be,label:Me}}).filter(ke=>ke.value),ve=String(Q||""),we=ue&&!!D.allowlistEdit.FontFamily,Ae=we?D.allowlistEdit.FontFamily:new Set(u("FontFamily").map(ke=>o("FontFamily",ke))),Le=!we&&Ae.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${me.map(ke=>{let Be=ke.value===ve,Me=we?Ae.has(ke.value):Le||Ae.has(ke.value),Pe=["admin-dsp2-tchip",Be?"is-active":"",we?"is-editing":"",ue&&!Me?"is-blocked":""].filter(Boolean).join(" "),Ge=we?`data-allow-key="FontFamily" data-allow-value="${L(ke.value)}"`:`data-chip-key="FontFamily" data-chip-value="${L(ke.value)}"`;return`<button type="button" class="${Pe}" ${Ge}
              aria-pressed="${we?Me?"true":"false":Be?"true":"false"}">
              ${we?`<span class="admin-dsp2-allow-mark">${Me?"\u2713 ":""}</span>`:""}${L(ke.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${L(h("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${x(H)}
      `}if(H.key==="Layout"){let me=String(Q||"scroll"),ve=ue&&!!D.allowlistEdit.Layout,we=ve?D.allowlistEdit.Layout:new Set(u("Layout").map(Le=>o("Layout",Le))),Ae=!ve&&we.size===0;return`
        <div class="admin-dsp2-tiles">
          ${C.map(Le=>{let ke=Le.value===me,Be=ve?we.has(Le.value):Ae||we.has(Le.value),Me=["admin-dsp2-tile",ke?"is-active":"",ve?"is-editing":"",ue&&!Be?"is-blocked":""].filter(Boolean).join(" "),Pe=ve?`data-allow-key="Layout" data-allow-value="${Le.value}"`:`data-chip-key="Layout" data-chip-value="${Le.value}"`;return`<button type="button" class="${Me}" ${Pe}
              aria-pressed="${ve?Be?"true":"false":ke?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${Le.icon}</span>
              <span class="admin-dsp2-tile-label">${h(Le.labelKey)}</span>
              ${ve?`<span class="admin-dsp2-allow-mark">${Be?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${x(H)}
      `}if(H.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${L(h("adminNavEffects"))} \u203A</a>`;if(H.kind==="theme"){let me=d(H.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${H.key}" role="group"
              aria-label="${L(h(H.labelKey))}">
          ${I[H.key].map(ve=>{let we=ve.value===me;return`<button type="button" data-theme-opt="${ve.value}" class="${we?"is-active":""}"
              aria-pressed="${we?"true":"false"}">${L(h(ve.labelKey))}</button>`}).join("")}
        </span>`}return""}function x(H){if(!g(H.key)||!y(H))return"";let Y=!!D.allowlistEdit[H.key],Q=u(H.key),ie=b(H.key).length||0,ue=Q.length>0?h("displayAllowSummaryPartial",{n:Q.length,total:ie,label:E(H.key)}):h("displayAllowSummaryAll",{total:ie});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${H.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${H.key}">${L(ue)}</span>
        ${Y?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${H.key}">${L(h("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${H.key}">${L(h("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${H.key}">${L(h("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${H.key}">${L(h("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function E(H){return h(H==="Color"?"displayLabelColor":H==="FontFamily"?"displayLabelFontFamily":H==="Layout"?"displayLabelLayout":"displayLabelOption")}function S(H,Y){if(H.kind!=="slider"&&H.kind!=="size"||!y(H))return"";let Q=B[H.key],ie=Y[1]!=null?Y[1]:Q.min,ue=Y[2]!=null?Y[2]:Q.max,me=w(H.key),ve=(we,Ae,Le,ke)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${L(h(we))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${H.key}" data-num-index="${Ae}" ${ke}
              value="${L(String(Le))}" />
            ${Q.unit?`<span>${Q.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${ve("displayMinAudience",1,ie,`min="${Q.min}" max="${Q.max}" step="${me}"`)}
        ${ve("displayMaxAudience",2,ue,`min="${Q.min}" max="${Q.max}" step="${me}"`)}
        ${ve("mlStep","step",me,'min="0.1" step="0.1"')}
      </div>`}function _(H){let Y=y(H),Q=L(h(H.labelKey)+" \xB7 "+h("displayColAudience")),ie=L(h(Y?"displayCustomizable":"displayLocked")),ue=H.fixed?`disabled aria-disabled="true" data-fixed-toggle="${H.key}"`:`data-toggle-key="${H.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${Y?"is-on":""}" ${ue}
        aria-pressed="${Y?"true":"false"}" aria-label="${Q}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ie}</span>
      </button>`}function V(H){let Y=D.options&&D.options[H.key]||[!1,"","",""],Q=y(H),ie=H.kind==="color"&&Q?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Q?"is-on":"is-off"} ${H.fixed?"is-fixed":""}" data-row-key="${H.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${L(h(H.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${t(H)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${f(H,Y)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${S(H,Y)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${_(H)}</div>
      </div>${ie}`}function R(){let H=document.getElementById("dsp2-rows");if(H){if(!D.options){H.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):L(h("loading"))}`;return}H.innerHTML=c.map(V).join(""),q(),oe()}}function j(){let H=u("Color");return[...new Set((H.length?H:N).map(Y=>"#"+String(Y).replace(/^#/,"").toUpperCase()).filter(Y=>/^#[0-9A-F]{6}$/.test(Y)))]}function O(H){let Y=H.slice(1).match(/.{2}/g).map(Q=>{let ie=parseInt(Q,16)/255;return ie<=.04045?ie/12.92:((ie+.055)/1.055)**2.4});return Y[0]*.2126+Y[1]*.7152+Y[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function K(H,Y="error"){D.paletteNotice={message:H,type:Y};let Q=document.querySelector("[data-palette-feedback]");Q&&(Q.textContent=H,Q.classList.toggle("is-error",Y==="error"))}function M(H,Y=!0){let Q=document.querySelector("[data-admin-color-palette]"),ie=Q?.querySelector("[data-palette-preview-text]");!ie||!/^#[0-9A-F]{6}$/i.test(H)||(D.palettePreview=H.toUpperCase(),ie.style.color=H,Q.querySelector("[data-palette-preview-code]").textContent=H.toUpperCase(),Q.querySelectorAll("[data-palette-preview]").forEach(ue=>{let me=ue.dataset.palettePreview===H.toUpperCase();ue.setAttribute("aria-pressed",String(me)),ue.closest(".admin-color-palette-chip").classList.toggle("is-previewing",me)}),Y&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ie.getAnimations().forEach(ue=>ue.cancel()),ie.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function q(){let H=document.querySelector("[data-admin-color-palette]");if(!H||!D.options)return;let Y=j(),Q=(D.options.ViewerColorPicker||[!0])[0]!==!1,ie=D.paletteBusy?"disabled":"",ue=D.palettePreview||Y[0],me=L(D.paletteDraft),ve=D.paletteNotice;H.setAttribute("aria-busy",String(D.paletteBusy)),H.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${L(h("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${L(h("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${Y.length}</strong><span>${L(h("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${Y.map((we,Ae)=>`<div class="admin-color-palette-chip" style="--palette-color:${we};--palette-ink:${O(we)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${we}"
                aria-label="${L(h("viewerPalettePreviewColor",{color:we}))}" aria-pressed="${we===ue}" ${ie}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ae+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${we}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${we}" ${Y.length<=1?"disabled":ie}
                aria-label="${L(h("viewerPaletteRemove",{color:we}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${L(h("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${L(h("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(D.paletteDraft)?me:"#38bdf8"}" data-palette-picker ${ie} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${me}"
                ${D.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ie} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${Y.length>=64?"disabled":ie}>
                <span aria-hidden="true">\uFF0B</span> ${L(h("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${L(h(Y.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${ve?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${ve?L(ve.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${L(h("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${L(h("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${ue}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${L(h("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${L(h("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${L(h("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Q?"checked":""} ${ie} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${L(h("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,M(ue,!1)}async function J(H,Y){if(D.paletteBusy)return;let Q=document.querySelector("[data-admin-color-palette]");D.paletteBusy=!0,Q.setAttribute("aria-busy","true"),Q.querySelector("[data-palette-sync-status]").textContent=h("viewerPaletteSaving"),Q.querySelectorAll("input, button").forEach(me=>{me.disabled=!0});let ie=await ye("Color",H);D.paletteBusy=!1,D.paletteNotice={type:ie?"success":"error",message:h(ie?"viewerPaletteSaved":"updateFailed")},ie&&Y&&(D.palettePreview=Y),q(),(Y&&ie?Q.querySelector(`[data-palette-preview="${Y}"]`):Q.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function ne(H,Y){let Q=D.options&&D.options[H];return Q&&Q[3]!=null?Q[3]:Y}function oe(){let H=document.querySelector("[data-preview-stage]"),Y=document.querySelector("[data-preview-pill='1']"),Q=document.querySelector("[data-preview-pill='2']"),ie=document.querySelector("[data-preview-foot-l]"),ue=document.querySelector("[data-preview-foot-r]");if(!H||!Y||!Q||!D.options)return;let me=Number(ne("FontSize",32)),ve=Number(ne("Opacity",92)),we=Number(ne("Speed",1)),Ae="#"+String(n("Color")||ne("Color","7DD3FC")).replace(/^#/,""),Le=String(n("FontFamily")||ne("FontFamily","NotoSansTC")),ke=String(ne("Layout","scroll")),Be=Math.min(me,36),Me=Math.max(0,Math.min(100,ve))/100,Pe=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},Ge=Pe.textStroke?Math.max(0,Math.min(6,Number(Pe.strokeWidth)||0)):0,Ye=/^#[0-9a-fA-F]{3,8}$/.test(String(Pe.strokeColor||""))?Pe.strokeColor:"#000000",et=Pe.textShadow?Math.max(0,Math.min(40,Number(Pe.shadowBlur)||0)):0;Y.style.fontSize=Be+"px",Y.style.color=Ae,Y.style.opacity=Me.toFixed(2),Y.style.fontFamily=Le+", system-ui, sans-serif",Y.style.webkitTextStroke=Ge?`${Ge}px ${Ye}`:"",Y.style.paintOrder=Ge?"stroke fill":"",Y.style.textShadow=et?`0 0 ${et}px ${Ae}`:"none",Q.style.fontSize=(Be*.78).toFixed(0)+"px",Q.style.opacity=(Me*.9).toFixed(2),Q.style.fontFamily=Le+", system-ui, sans-serif",H.dataset.layout=ke,ie&&(ie.textContent=`${l(ke)} \xB7 ${me}px \xB7 ${(+we).toFixed(1)}\xD7`),ue&&(ue.textContent=h("displayOpacitySuffix",{n:Math.round(ve)}))}let be=["Color","ViewerColorPicker","FontFamily"];function Te(H){be.includes(H)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function _e(H,Y){try{let Q=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:H,enabled:!!Y})});if(!Q.ok)throw new Error("toggle "+Q.status);Array.isArray(D.options[H])||(D.options[H]=[!1,"","",""]),D.options[H][0]=!!Y,Y||delete D.allowlistEdit[H],R(),Te(H),H==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${H}"]`)?.focus({preventScroll:!0});let ie=c.find(me=>me.key===H),ue=H==="ViewerColorPicker"?h("viewerPaletteAllowPicker"):ie?h(ie.labelKey):H;window.showToast&&window.showToast(`${ue} ${h("settingsUpdated")}`,!0)}catch(Q){console.warn("[admin-display] toggle failed:",Q),window.showToast&&window.showToast(h("updateFailed"),!1),await ee(),R()}}async function Ee(H,Y,Q){try{let ie=Q;if(H==="Color"){let me=String(ie).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(me)){window.showToast&&window.showToast(h("colorFormatError"),!1);return}ie=me.toUpperCase()}else if(H==="Opacity"||H==="FontSize"||H==="Speed"){ie=H==="Speed"?parseFloat(ie):parseInt(ie,10);let me=B[H];if(Number.isNaN(ie)||me&&(ie<me.min||ie>me.max)){window.showToast&&window.showToast(`${H} ${me.min}\u2013${me.max}`,!1);return}}let ue=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:H,value:ie,index:Y})});if(!ue.ok)throw new Error("update "+ue.status);Array.isArray(D.options[H])||(D.options[H]=[!1,"","",""]),D.options[H][Y]=ie,X(H),oe(),Te(H)}catch(ie){console.warn("[admin-display] update failed:",ie),window.showToast&&window.showToast(h("updateFailed"),!1)}}async function ye(H,Y){try{let Q=await window.csrfFetch(`/admin/options/${encodeURIComponent(H)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:Y})});if(!Q.ok)throw new Error("allowlist "+Q.status);let ie=await Q.json().catch(()=>({}));ie&&Array.isArray(ie.option)?D.options[H]=ie.option:Array.isArray(D.options[H])&&(D.options[H][1]=Y.slice()),X(H),oe(),Te(H);let ue=b(H).length||0,me=H==="Color"?h("settingsUpdated"):Y.length>0?h("displayAllowlistToastPartial",{key:H,n:Y.length,total:ue}):h("displayAllowlistToastAll",{key:H});return H!=="Color"&&window.showToast&&window.showToast(me,!0),!0}catch(Q){return console.warn("[admin-display] allowlist failed:",Q),H!=="Color"&&window.showToast&&window.showToast(h("updateFailed"),!1),!1}}function X(H){let Y=document.querySelector(`#${m} [data-row-key="${H}"]`);if(!Y||!D.options)return;let Q=c.find(ve=>ve.key===H);if(!Q)return;let ie=D.options[H]||[!1,"","",""],ue=ie[3],me=Y.querySelector("[data-row-badges]");if(me&&(me.innerHTML=t(Q)),g(H)||Q.kind==="theme"){let ve=Y.querySelector("[data-picker-host]");ve&&(ve.innerHTML=f(Q,ie));return}if(H==="FontSize"){Y.querySelectorAll(`[data-chip-key="${H}"]`).forEach(we=>{let Ae=String(we.getAttribute("data-chip-value"))===String(ue??"");we.classList.toggle("is-active",Ae),we.setAttribute("aria-pressed",Ae?"true":"false")});let ve=Y.querySelector("[data-band-host]");ve&&!ve.contains(document.activeElement)&&(ve.innerHTML=S(Q,ie))}if(Q.kind==="slider"){let ve=B[H],we=Number(ue??ve.min),Ae=(we-ve.min)/Math.max(1e-6,ve.max-ve.min)*100,Le=Y.querySelector(".admin-dsp2-slider-fill"),ke=Y.querySelector(".admin-dsp2-slider-thumb");Le&&(Le.style.width=Ae.toFixed(2)+"%"),ke&&(ke.style.left=`calc(${Ae.toFixed(2)}% - 8px)`);let Be=Y.querySelector(".admin-dsp2-range");Be&&document.activeElement!==Be&&(Be.value=String(we));let Me=Y.querySelector(".admin-dsp2-num");Me&&document.activeElement!==Me&&(Me.value=String(we));let Pe=Y.querySelector("[data-band-host]");Pe&&!Pe.contains(document.activeElement)&&(Pe.innerHTML=S(Q,ie))}}async function ee(){try{let H=await fetch("/get_settings",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);D.options=await H.json()}catch(H){console.warn("[admin-display] /get_settings failed:",H),D.options=D.options||{}}}async function re(){try{let H=await fetch("/fonts",{credentials:"same-origin"});if(!H.ok)throw new Error(H.status);let Y=await H.json();D.fonts=Array.isArray(Y)?Y:Y.fonts||[],window.AdminThemes?.setFontOptions?.(D.fonts)}catch{D.fonts=["NotoSansTC","Inter"]}}function le(){if(!D.options){window.showToast&&window.showToast(h("loading"),!1);return}let H={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:D.options},Y=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),Q=URL.createObjectURL(Y),ie=document.createElement("a");ie.href=Q,ie.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ie),ie.click(),document.body.removeChild(ie),URL.revokeObjectURL(Q),window.showToast&&window.showToast(h("displayExportDone"),!0)}let ce=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],fe=["Color","FontFamily","Layout"];function $e(){let H=window.DANMU_CONFIG?.settingDefaults||{},Y=window.DANMU_CONFIG?.settingRanges||{},Q=[];for(let ie of ce){let ue=H[ie];if(!Array.isArray(ue)||ue.length<4)return null;if(Q.push({url:"/admin/Set",body:{key:ie,enabled:!!ue[0]}}),fe.includes(ie)){if(ue[3]!==""&&ue[3]!=null){let me=ie==="Color"?String(ue[3]).replace(/^#/,"").toUpperCase():ue[3];Q.push({url:"/admin/update",body:{type:ie,value:me,index:3}})}}else{let me=Y[ie];if(!me)return null;let ve=we=>Math.min(me.max,Math.max(me.min,Number(we)));Q.push({url:"/admin/update",body:{type:ie,value:me.min,index:1}}),Q.push({url:"/admin/update",body:{type:ie,value:me.max,index:2}}),Q.push({url:"/admin/update",body:{type:ie,value:ve(ue[3]),index:3}})}}return Q}async function te(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:h("displayRevertConfirmTitle"),subtitle:h("cfmSubRevertDefaults"),severity:"danger",body:h("displayRevertConfirm"),confirmLabel:h("displayDeployRevert")}))return;let Y=!1;try{let Q=$e();if(!Q)throw new Error("server defaults unavailable");for(let ie of Q){let ue=await window.csrfFetch(ie.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ie.body)});if(!ue||!ue.ok)throw new Error(`${ie.url} ${ue?ue.status:"?"}`)}}catch(Q){Y=!0,console.warn("[admin-display] revert failed:",Q)}await ee(),R(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(h(Y?"updateFailed":"displayRevertDone"),!Y)}function U(H){H.addEventListener("click",Y=>{let Q=Y.target.closest("[data-palette-preview]");if(Q){M(Q.dataset.palettePreview);return}let ie=Y.target.closest("[data-palette-remove]");if(ie){let Le=j();if(Le.length>1){let ke=Le.filter(Be=>Be!==ie.dataset.paletteRemove);J(ke,ke.includes(D.palettePreview)?D.palettePreview:ke[0])}return}if(Y.target.closest("[data-palette-add]")){let Le=H.querySelector("[data-palette-hex]"),ke=String(Le.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(ke)){D.paletteInvalid=!0,Le.setAttribute("aria-invalid","true"),K(h("colorFormatError"));return}let Be=j();if(Be.includes("#"+ke)){K(h("viewerPaletteDuplicate"));return}Be.length<64&&J([...Be,"#"+ke],"#"+ke);return}let ue=Y.target.closest("[data-toggle-key]");if(ue){let Le=ue.getAttribute("data-toggle-key"),ke=!!(D.options[Le]||[])[0];_e(Le,!ke);return}let me=Y.target.closest("[data-theme-opt]");if(me){let Le=me.closest("[data-theme-seg]");Le&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(Le.getAttribute("data-theme-seg"),me.getAttribute("data-theme-opt"));return}let ve=Y.target.closest("[data-allow-action]");if(ve){let Le=ve.getAttribute("data-allow-action"),ke=ve.getAttribute("data-allow-key");if(!ke)return;if(Le==="edit"){let Be=u(ke).map(Me=>o(ke,Me));D.allowlistEdit[ke]=new Set(Be.length?Be:b(ke)),X(ke);return}if(Le==="cancel"){delete D.allowlistEdit[ke],X(ke);return}if(Le==="clear"){delete D.allowlistEdit[ke],ye(ke,[]);return}if(Le==="apply"){let Be=D.allowlistEdit[ke]||new Set,Me=b(ke),Pe=Array.from(Be),Ge=Me.length>0&&Pe.length===Me.length&&Me.every(Ye=>Be.has(Ye));delete D.allowlistEdit[ke],ye(ke,Ge?[]:Pe);return}}let we=Y.target.closest("[data-allow-key][data-allow-value]");if(we){let Le=we.getAttribute("data-allow-key"),ke=D.allowlistEdit[Le];if(ke){let Be=o(Le,we.getAttribute("data-allow-value"));ke.has(Be)?ke.delete(Be):ke.add(Be),X(Le)}return}let Ae=Y.target.closest("[data-chip-key]");if(Ae){let Le=Ae.getAttribute("data-chip-key"),ke=Ae.getAttribute("data-chip-value");H.querySelectorAll(`[data-chip-key="${Le}"]`).forEach(Be=>Be.classList.remove("is-active")),Ae.classList.add("is-active"),Ee(Le,3,ke);return}if(Y.target.closest("#dsp2-revert")){te();return}if(Y.target.closest("#dsp2-export")){le();return}}),H.addEventListener("keydown",Y=>{Y.key==="Enter"&&Y.target.matches("[data-palette-hex]")&&!Y.isComposing&&(Y.preventDefault(),H.querySelector("[data-palette-add]")?.click())}),H.addEventListener("change",Y=>{let Q=Y.target;if(!Q)return;if(Q.matches("[data-viewer-color-picker]")){Q.disabled=!0,_e("ViewerColorPicker",Q.checked);return}if(Q.closest("[data-vi-toggle]")){je({enabled:Q.checked});return}if(Q.closest("[data-vi-ext]")){let we=Array.from(H.querySelectorAll("[data-vi-ext]")).filter(Ae=>Ae.checked).map(Ae=>Ae.getAttribute("data-vi-ext"));je({extensions:we});return}if(Q.id==="viewer-images-hosts"){je({hosts:Q.value.split(/[\s,]+/).filter(Boolean)});return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){Ee(Q.getAttribute("data-range-key"),3,Q.value);return}let ie=Q.getAttribute("data-num-key");if(!ie)return;let ue=Q.getAttribute("data-num-index");if(ue==="step"){A(ie,Q.value);let we=Q.closest("[data-row-key]"),Ae=c.find(ke=>ke.key===ie),Le=we&&we.querySelector("[data-band-host]");Le&&Ae&&(Le.innerHTML=S(Ae,D.options[ie]||[])),X(ie);return}let me=parseInt(ue,10);if(Number.isNaN(me))return;let ve=Q.value;ie==="Color"&&(ve=String(ve).replace(/^#/,"").toUpperCase()),Ee(ie,me,ve)}),H.addEventListener("input",Y=>{let Q=Y.target;if(Q){if(Q.matches("[data-palette-picker]")){D.paletteDraft=Q.value.toUpperCase(),D.paletteInvalid=!1;let ie=H.querySelector("[data-palette-hex]");ie.value=D.paletteDraft,ie.removeAttribute("aria-invalid"),K("","success"),M(D.paletteDraft);return}if(Q.matches("[data-palette-hex]")){D.paletteDraft=Q.value,D.paletteInvalid=!1;let ie=Q.value.replace(/^#/,"");Q.removeAttribute("aria-invalid"),K("","success"),/^[0-9a-fA-F]{6}$/.test(ie)&&(H.querySelector("[data-palette-picker]").value="#"+ie,M("#"+ie));return}if(Q.classList&&Q.classList.contains("admin-dsp2-range")){let ie=Q.getAttribute("data-range-key"),ue=B[ie],me=Number(Q.value),ve=(me-ue.min)/Math.max(1e-6,ue.max-ue.min)*100,we=Q.closest("[data-row-key]");if(we){let Ae=we.querySelector(".admin-dsp2-slider-fill"),Le=we.querySelector(".admin-dsp2-slider-thumb");Ae&&(Ae.style.width=ve.toFixed(2)+"%"),Le&&(Le.style.left=`calc(${ve.toFixed(2)}% - 8px)`);let ke=we.querySelector(".admin-dsp2-num");ke&&(ke.value=String(me))}Array.isArray(D.options[ie])&&(D.options[ie][3]=me),oe();return}if(Q.classList&&Q.classList.contains("admin-dsp2-num")){let ie=Q.getAttribute("data-num-key"),ue=parseInt(Q.getAttribute("data-num-index"),10);if(Number.isNaN(ue)||!Array.isArray(D.options[ie]))return;D.options[ie][ue]=Q.type==="number"?Number(Q.value):Q.value,oe()}}})}function z(H){H.addEventListener("click",Y=>{let Q=Y.target.closest("[data-dl-step]");if(Q){let ue=Q.closest("[data-dl-stepper]");if(!ue)return;let me=ue.getAttribute("data-dl-stepper"),ve=Number(Ce[me]??0);Ke(me,ve+Number(Q.getAttribute("data-dl-step")));return}let ie=Y.target.closest("[data-dl-opt]");if(ie){let ue=ie.closest("[data-dl-seg]");if(!ue)return;let me=ue.getAttribute("data-dl-seg"),ve=ie.getAttribute("data-dl-opt");Ke(me,["safe_area","poll_vote_opacity"].indexOf(me)!==-1?Number(ve):ve)}}),H.addEventListener("change",Y=>{let Q=Y.target.closest("[data-dl-toggle]");if(Q){Ke(Q.getAttribute("data-dl-toggle"),Q.checked);return}let ie=Y.target.closest("[data-dl-range]");ie&&Ke(ie.getAttribute("data-dl-range"),Number(ie.value))}),H.addEventListener("input",Y=>{let Q=Y.target.closest("[data-dl-range]");if(!Q)return;let ie=Q.getAttribute("data-dl-range"),ue=H.querySelector(`[data-dl-value="${ie}"]`);ue&&(ue.textContent=Q.value+"%")})}let Z=null,ae=null,se={},pe=0,de="",he=H=>(H&&H.hosts||[]).join(`
`);function xe(){return Object.assign({},Z||{},ae||{},se)}function ge(){let H=document.getElementById(m);if(!H||!Z)return;let Y=xe(),Q=H.querySelector("[data-vi-toggle]");Q&&(Q.checked=!!Y.enabled),Fe(H,!!Y.enabled);let ie=H.querySelector("#viewer-images-hosts"),ue=ae&&"hosts"in ae||"hosts"in se;ie&&!ue&&document.activeElement!==ie&&ie.value===de&&(ie.value=he(Z),de=ie.value);let me=Y.extensions||[];H.querySelectorAll("[data-vi-ext]").forEach(ve=>{ve.checked=me.indexOf(ve.getAttribute("data-vi-ext"))!==-1})}function Fe(H,Y){H.querySelectorAll("[data-vi-row]").forEach(Q=>{Q.style.display=Y?"":"none"})}async function De(H){try{let Y=await H(),Q=null;try{Q=await Y.json()}catch{Q=null}return{ok:!!(Y.ok&&Q),body:Q}}catch(Y){return console.warn("[admin-display] viewer-images request failed:",Y),{ok:!1,body:null}}}async function Ue(){let H=pe,Y=await De(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Q=!ae&&!Object.keys(se).length;Y.ok&&Q&&H===pe&&(Z=Y.body,ge())}function He(H){let Y=H&&H.code;return Y==="invalid_host"?h("viErrInvalidHost",{host:String(H.detail||"")}):Y==="too_many_hosts"?h("viErrTooManyHosts",{max:H.max}):h("updateFailed")}function je(H){pe+=1;let Y=document.getElementById("viewer-images-hosts");if("hosts"in H&&Y&&(de=Y.value),"enabled"in H){let Q=document.getElementById(m);Q&&Fe(Q,!!H.enabled)}Object.assign(se,H),ae||Re()}async function Re(){if(ae||!Object.keys(se).length)return;let H=se;se={},ae=H;let Y=await De(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)}));if(ae=null,Y.ok){Z=Y.body,ge(),Re();return}let Q=se;se={},window.showToast&&window.showToast(He(Y.body),!1),("hosts"in H||"hosts"in Q)&&(de=null),ge(),Ue()}let Ce={};function Ne(){let H=document.getElementById(v);H&&Object.entries(Ce).forEach(([Y,Q])=>{let ie=H.querySelector(`[data-dl-value="${Y}"]`);ie&&(ie.textContent=Y==="max_tracks"?Number(Q)===0?h("dlMaxTracksAuto"):String(Q):String(Q)+"%");let ue=H.querySelector(`[data-dl-range="${Y}"]`);ue&&document.activeElement!==ue&&(ue.value=String(Q));let me=H.querySelector(`[data-dl-toggle="${Y}"]`);me&&(me.checked=!!Q);let ve=H.querySelector(`[data-dl-seg="${Y}"]`);ve&&ve.querySelectorAll("[data-dl-opt]").forEach(we=>{let Ae=we.getAttribute("data-dl-opt")===String(Q);we.classList.toggle("is-active",Ae),we.setAttribute("aria-pressed",Ae?"true":"false")})})}async function Oe(){try{let H=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!H.ok)throw new Error("HTTP "+H.status);Ce=await H.json(),Ne()}catch(H){let Y=document.getElementById(v);Y&&delete Y.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",H)}}async function Ke(H,Y){let Q=Ce[H];Ce[H]=Y,Ne();try{let ie=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[H]:Y})});if(!ie.ok)throw new Error("display-layer "+ie.status);Ce=await ie.json(),Ne()}catch(ie){Ce[H]=Q,Ne(),console.warn("[admin-display] display-layer update failed:",ie),window.showToast&&window.showToast(h("updateFailed"),!1)}}let We=!1;async function qe(){let H=document.getElementById("sec-viewer-config-limits");if(!H||We)return;We=!0;let Y=(Q,ie)=>{let ue=H.querySelector(Q);ue&&(ue.textContent=ie==null?"\u2014":String(ie))};try{let Q=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Q.ok)return;let ie=await Q.json(),ue=ie.rate_limits&&ie.rate_limits.fire||{},me=ie.rate_limits&&ie.rate_limits.totals||{},ve=Math.max(1,(ie.server_time||0)-(ie.server_started_at||0));Y("[data-vc-msg-len]",100),Y("[data-vc-nick-len]","\u2014"),Y("[data-vc-dedup]","\u2014");let we=(ue.hits||0)/ve;Y("[data-vc-avg-rate]",we.toFixed(2)+"/s"),Y("[data-vc-throttled]",ue.violations||0),Y("[data-vc-blocked]",me.locked_sources||0),Y("[data-vc-deduped]",0)}catch{}finally{We=!1}}function Ve(){F.forEach(H=>{let Y=document.getElementById(H);Y&&Y.setAttribute("data-admin-ui-replaced","1")})}function Qe(){let H=null;T.forEach(Y=>{let Q=document.getElementById(Y);Q&&(H&&H.parentElement===Q.parentElement&&H.nextElementSibling!==Q&&H.after(Q),H=Q)})}let ze=null;function bn(){let H=window.ServerI18n&&window.ServerI18n.currentLang;if(!H||H===ze)return;let Y=ze===null;if(ze=H,Y)return;let Q=document.createElement("div"),ie=document.getElementById(m);ie&&(Q.innerHTML=e(),ie.replaceChildren(...Q.firstElementChild.childNodes),R(),de="",ge());let ue=document.getElementById(v);if(ue){let me=ue.open;Q.innerHTML=r(),ue.replaceChildren(...Q.firstElementChild.childNodes),ue.open=me,Ne()}}function yn(){if(document.getElementById(p))return;let H=document.getElementById("settings-grid");if(!H)return;function Y(ie,ue,me,ve,we,Ae){let Le=Ae?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ie+'</div></div><div class="admin-vc-limit-row__value" style="color:'+Le+'">'+me+'<span class="admin-vc-limit-row__unit">'+(ve||"")+"</span></div>"+(we?'<div class="admin-vc-limit-row__hint">'+we+"</div>":"")+"</div>"}let Q=document.createElement("details");Q.id=p,Q.className="admin-dsp2-fold lg:col-span-2",Q.innerHTML='<summary class="admin-ui-page-title">'+L(h("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+Y(L(h("displayMsgLenLabel")),"MAX LENGTH","<span data-vc-msg-len>\u2014</span>",L(h("displayMsgLenUnit")),L(h("displayMsgLenHint")))+Y(L(h("displayNickLenLabel")),"NICK MAX","<span data-vc-nick-len>\u2014</span>",L(h("displayNickLenUnit")),L(h("displayNickLenHint")))+Y(L(h("displayDedupLabel")),"DEDUP WINDOW","<span data-vc-dedup>\u2014</span>","s",L(h("displayDedupHint")))+Y(L(h("displayProfanityLabel")),"PROFANITY ACTION","<span data-vc-profanity>"+L(h("displayProfanityDefaultValue"))+"</span>","",L(h("displayProfanityHint")))+'<div class="admin-vc-limit-card__deferred"><div class="admin-vc-limit-card__deferred-row"><span>'+L(h("displayAttachmentLimitLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+L(h("displayComingSoonTag"))+'</span></div><div class="admin-vc-limit-card__deferred-row"><span>'+L(h("displayLinkDetectionLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+L(h("displayComingSoonTag"))+'</span></div></div></div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+ServerI18n.t("lbCurrentSession")+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-mute" data-vc-deduped>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/audit" class="admin-vc-limit-status__detail">'+L(h("displayAuditLogLink"))+"</a></div></div>",H.appendChild(Q),Qe()}let Je=!1;function Xe(H){let Y=document.getElementById("settings-grid");if(!Y)return;let Q=H==="viewer"&&!Je;if(Je=H==="viewer",!(!Je&&H!=="overlay")){if(bn(),document.getElementById(v)||(Y.insertAdjacentHTML("beforeend",r()),z(document.getElementById(v))),H==="overlay"){let ie=document.getElementById(v);ie.dataset.loaded||(ie.dataset.loaded="1",Oe());return}!Q&&document.getElementById(m)||(document.getElementById(m)||(Y.insertAdjacentHTML("beforeend",e()),U(document.getElementById(m)),yn(),Ve(),Ue()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Qe(),qe(),Promise.all([ee(),re()]).then(R))}}function Ze(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:Y})=>Xe(Y.route)),document.addEventListener("admin-themes-changed",()=>{X("stroke"),X("shadow"),X("Color"),X("FontFamily"),oe()});let H=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&Xe(H?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ze):Ze()})()});var xt=Se(()=>{document.addEventListener("DOMContentLoaded",()=>{function m(){let M=document.querySelector('meta[name="csrf-token"]');return M&&M.content||""}let v=window.DANMU_CONFIG||{},p=v.session||{logged_in:!1},T=v.settingRanges||{};function F(M,q={}){let J={credentials:"same-origin",...q},ne=new Headers(q.headers||{});return ne.set("X-CSRF-Token",m()),J.headers=ne,fetch(M,J)}window.csrfFetch=F;let L=5e3,G={at:0,data:null,promise:null};function B(){return G.data&&Date.now()-G.at<L}function P(){return B()?Promise.resolve(G.data):(G.promise||(G.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(M=>M.ok?M.json():null).then(M=>(M&&(G.data=M,G.at=Date.now()),G.promise=null,M)).catch(()=>(G.promise=null,null))),G.promise)}function N(M){if(!B())return null;let q=G.data[M];return q&&typeof q=="object"&&"_error"in q?null:q}window.__danmuAdminBootstrap={prime:P,get:N},P();let C={},I=null,h=null,$=Object.create(null);Object.assign($,{dashboard:"live",messages:"live",display:{nav:"viewer",tab:"defaults"},ratelimit:{nav:"moderation",tab:"ratelimit"},blacklist:{nav:"moderation",tab:"blacklist"},filters:{nav:"moderation",tab:"blacklist"},audit:{nav:"history",tab:"audit"},fonts:{nav:"assets",tab:"fonts"},webhooks:{nav:"system",tab:"webhooks"},plugins:{nav:"system",tab:"plugins"},"api-tokens":{nav:"system",tab:"api-tokens"},scheduler:{nav:"system",tab:"scheduler"},security:{nav:"system",tab:"security"},firetoken:{nav:"system",tab:"firetoken"}});let w=Object.create(null);Object.assign(w,{fingerprints:{nav:"moderation",tab:"fingerprints"},modqueue:{nav:"moderation",tab:"queue"},modbans:{nav:"moderation",tab:"bans"},broadcast:{nav:"overlay"},"viewer-config":{nav:"viewer"},automation:{nav:"system",tab:"scheduler"},appearance:{nav:"viewer",tab:"themes"},themes:{nav:"viewer",tab:"themes"},scheduler:{nav:"system",tab:"scheduler"},replay:{nav:"history",tab:"replay"},extensions:{nav:"system",tab:"integrations"},integrations:{nav:"system",tab:"integrations"},backup:{nav:"system",tab:"backup"},mobile:{nav:"system",tab:"system"}});let A={_key:M=>"admin:tab:"+M,get(M){try{return sessionStorage.getItem(this._key(M))||null}catch{return null}},set(M,q){try{q?sessionStorage.setItem(this._key(M),q):sessionStorage.removeItem(this._key(M))}catch{}}};function D(M){let q=(M||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);if(!q)return null;let J=q[1],ne=q[2]||null,oe=null;if(!ne){let Ee=$[J];typeof Ee=="string"?J=Ee:Ee&&typeof Ee=="object"&&(J=Ee.nav||J,oe=Ee.tab||null)}let be=w[J],Te=J,_e=null;if(typeof be=="string"?Te=be:be&&typeof be=="object"&&(Te=be.nav||J,_e=be.tab||null),q[1]!==Te&&(D._warned||(D._warned=new Set),!D._warned.has(q[1]))){D._warned.add(q[1]);try{console.info("[admin] legacy route #/"+q[1]+" \u2192 #/"+Te+(ne||_e||oe?"/"+(ne||_e||oe):"")+" \u2014 update your bookmark; redirects are scheduled for removal.")}catch{}}return{nav:Te,tab:ne||_e||oe,raw:J}}function W(M,q){return q?"#/"+M+"/"+q:"#/"+M}let k={system:{nav:"system",tab:"overview"},sessions:{nav:"history",tab:"sessions"},search:{nav:"history",tab:"search"},audit:{nav:"history",tab:"audit"},replay:{nav:"history",tab:"replay"},audience:{nav:"history",tab:"audience"}};function g(M,q,J){if(J=J||M,!V[M]){let _e=$[M];if(typeof _e=="string")M=_e;else if(_e&&typeof _e=="object")_e.nav&&(M=_e.nav),!q&&_e.tab&&(q=_e.tab);else{let Ee=w[M];typeof Ee=="string"?M=Ee:Ee&&typeof Ee=="object"&&(Ee.nav&&(M=Ee.nav),!q&&Ee.tab&&(q=Ee.tab))}}if(M==="system"&&q&&k[q]){let _e=k[q];M=_e.nav,q=_e.tab||null,J=M}let ne=V[M]?M:"live",oe=window.AdminTabs,be=oe?.hasTabsFor?.(ne)?oe.resolveActiveTab(ne,q):null,Te=oe?.foldFor?oe.foldFor(ne,q):null;return{route:ne,tab:be,rawName:J,fold:Te?q:null,foldSection:Te?Te.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{aliases:w,tabMemory:A,parseHash:D,buildHash:W,resolve(M){let q=D(M);return q?g(q.nav,q.tab,M.match(/^#\/([\w-]+)/)[1]):null}});var u=window.AdminUtils.loadDetailsState,b=window.AdminUtils.saveDetailsState,o=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:P,bootstrapSection:N};async function e(){try{let M=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!M.ok)throw new Error("get_settings "+M.status);C=await M.json()}catch(M){console.error("Get settings failed:",M),showToast(ServerI18n.t("getSettingsFailed"),!1)}}function r(M){return/^#[0-9A-Fa-f]{6}$/.test(M)}function c(M){return r(M)?M:/^[0-9A-Fa-f]{6}$/.test(M)?"#"+M:(M.startsWith("#")||(M="#"+M),r(M)?M:"#38bdf8")}function l(M,q){if(T[M]){let J=parseInt(q);if(isNaN(J)||J<T[M].min||J>T[M].max)return showToast(ServerI18n.t("settingRangeError",{key:M,min:T[M].min,max:T[M].max}),!1),!1}return!0}function d(M,q,J){if(!J||!Array.isArray(C[M]))return;let ne=C[M][q];M==="Color"&&typeof ne=="string"&&(ne=c(`#${ne}`)),ne!=null&&(J.value=String(ne))}let y={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function s(){Object.values(y).forEach(M=>{let q=document.getElementById(M.containerId);q&&M.orderedIds.forEach(J=>{let ne=document.getElementById(J);ne&&ne.parentElement!==q&&q.appendChild(ne)})})}async function n(M,q,J,ne=null){try{if(M==="Color"){if(!r(q)){showToast(ServerI18n.t("colorFormatError"),!1),d(M,J,ne);return}q=q.replace("#","")}else if((M==="Speed"||M==="Opacity"||M==="FontSize")&&!l(M,q)){d(M,J,ne);return}if((await F("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:M,value:q,index:J})})).ok){Array.isArray(C[M])||(C[M]=[!1,"","",""]),C[M][J]=q,showToast(`${M} ${ServerI18n.t("settingsUpdated")}`,!0);return}showToast(ServerI18n.t("updateFailed"),!1)}catch(oe){console.error("Error:",oe),showToast(`Update Error: ${oe.message}`,!1)}await e(),_()}async function a(M,q){try{let J=await F("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:M,enabled:q})}),ne=await J.json().catch(()=>({}));if(J.ok)Array.isArray(C[M])||(C[M]=[!1,"","",""]),C[M][0]=q,showToast(`${M} ${ServerI18n.t("settingsUpdated")}`),_();else{let oe=document.getElementById(`toggle-${M}`);oe&&(oe.checked=!q),showToast(ne.error||ServerI18n.t("updateFailed"),!1)}}catch(J){console.error("Error:",J);let ne=document.getElementById(`toggle-${M}`);ne&&(ne.checked=!q),showToast(`Update Error: ${J.message}`,!1)}}let t=document.getElementById("app-container"),i=document.getElementById("toast-container"),f=(M,q=500)=>"requestIdleCallback"in window?window.requestIdleCallback(M,{timeout:q}):setTimeout(M,q);async function x(){let M=parseInt(document.getElementById("historyHours")?.value||"24");try{let[q,J]=await Promise.all([fetch(`/admin/stats/hourly?hours=${M}`,{credentials:"same-origin"}),fetch(`/admin/stats/top-text?hours=${M}&limit=10`,{credentials:"same-origin"})]);if(!q.ok||!J.ok)return;let ne=await q.json(),oe=await J.json(),be=document.getElementById("statsDashboard");if(!be)return;let Te=ne.distribution||[],_e=oe.topTexts||[],Ee=Math.max(1,...Te.map(le=>le.count)),ye=Te.reduce((le,ce)=>le+(ce.count||0),0),X=Te.filter(le=>le.count>0).length,ee=Te.map(le=>`<div class="chart-bar" style="height: ${Math.round(le.count/Ee*100)}%" title="${o(le.hour)}: ${le.count}"><span class="chart-label">${o(le.hour.slice(-5,-3))}</span></div>`).join(""),re=_e.map((le,ce)=>`<tr class="history-toptext-row"><td class="py-1 pr-3 history-toptext-rank">${ce+1}</td><td class="py-1 pr-3 text-sm history-toptext-text">${o(le.text)}</td><td class="py-1 font-mono text-sm history-toptext-count">${le.count}</td></tr>`).join("");be.innerHTML=`
        <div class="history-dashboard-grid">
          <div class="history-dashboard-card">
            <div class="history-dashboard-meta">
              <span class="history-dashboard-label">${ServerI18n.t("total")}</span>
              <strong class="history-dashboard-value">${ye}</strong>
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
            <div class="stats-chart">${ee||`<span class="text-xs history-nodata">${ServerI18n.t("noData")}</span>`}</div>
          </div>
          <div class="history-dashboard-card history-dashboard-card--table">
            <div class="history-dashboard-title-row">
              <h4 class="history-dashboard-title">${ServerI18n.t("topTexts")}</h4>
              <span class="history-dashboard-caption">Top 10</span>
            </div>
            ${_e.length?`<table class="w-full text-xs"><tbody>${re}</tbody></table>`:`<span class="text-xs history-nodata">${ServerI18n.t("noData")}</span>`}
          </div>
        </div>`}catch(q){console.error("Load stats error:",q)}}window._loadStats=x,window.csrfFetch=F,window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=t,window.__adminCtx.getSettings=()=>C;function E(){t&&(t.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">Sign in</button>
        </form>
      </div></div>`)}function S(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():E()}function _(){let M=u(),q=(Ee,ye=!1)=>M[Ee]!==void 0?M[Ee]:ye,J=["Color","Opacity","FontSize","Speed","FontFamily","Layout","Effects"].filter(Ee=>Array.isArray(C[Ee])&&C[Ee][0]===!0).length,ne=C.FontFamily&&C.FontFamily[3]?o(String(C.FontFamily[3])):"NotoSansTC",oe=Ee=>Ee.map(ye=>`<span style="height:${ye*10}%;opacity:${.3+ye*.08}"></span>`).join(""),be=window.location.port||(window.location.protocol==="https:"?"443":"80");t.innerHTML=`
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
                                         aria-label="${o(ServerI18n.t("adminSearchHint"))}"
                                         title="${o(ServerI18n.t("adminSearchHint"))} \u2318K">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/></svg>
                                    </button>
                                    <!-- \u8A2D\u8A08\u7A3F 15 \xB7 HD1\uFF1A\u8AAA\u660E\u62BD\u5C5C\u7531\u300C?\u300D\u6309\u9215\u958B\u3002
                                         \u5728\u9019\u4E4B\u524D\u62BD\u5C5C\u53EA\u6709\u9375\u76E4\uFF08F1\uFF09\u80FD\u958B\uFF0C\u7B49\u65BC\u5C0D\u6ED1\u9F20\u4F7F\u7528\u8005
                                         \u4E0D\u5B58\u5728\u3002\u9375\u76E4\u7684 ? \u5DF2\u6539\u6210\u53EB\u300C\u5FEB\u901F\u9375\u4E00\u89BD\u300D\uFF08KS1\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${o(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${o(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4M12 17h.01"/></svg>
                                    </button>
                                    <!-- \u8AA0\u5BE6\u7684\u72C0\u614B\u71C8\uFF0B\u6377\u5F91\uFF1A\u5B83\u662F\u5C0E\u822A\uFF08\u524D\u5F80\u986F\u793A\u5C64\u9801\uFF09\uFF0C
                                         \u4E0D\u662F\u958B\u95DC\u3002 -->
                                    <button class="admin-dash-broadcast" type="button" aria-live="polite"
                                        title="${o(ServerI18n.t("adminRouteTitle_overlay"))}" data-i18n-title="adminRouteTitle_overlay" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        <span data-i18n="adminRouteTitle_overlay">${o(ServerI18n.t("adminRouteTitle_overlay"))}</span> \xB7 <span data-overlay-pill-state>\u2014</span>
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
                                                data-i18n="loading">${o(ServerI18n.t("loading"))}</button>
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
                `;let Te=document.getElementById("settings-grid"),_e=C.Effects?C.Effects[0]!==!1:!0;Te.insertAdjacentHTML("beforeend",`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${ServerI18n.t("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${_e}">${_e?ServerI18n.t("effectsEnabledMsg"):ServerI18n.t("effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${_e}" aria-label="Toggle ${ServerI18n.t("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${_e?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`),Te.insertAdjacentHTML("beforeend",`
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
    `),j(),f(K),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),s(),R(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}let V={live:{title:"\u63A7\u5236\u53F0",kicker:"LIVE \xB7 \u64CD\u4F5C\u8259 \xB7 \u5373\u6642\u72C0\u614B",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",kicker:"VIEWER \xB7 \u89C0\u773E\u7AEF\u8A2D\u5B9A",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},dashboard:{title:"\u63A7\u5236\u53F0",kicker:"DASHBOARD \xB7 \u6D3B\u52D5\u9032\u884C\u4E2D",sections:[],showKpi:!0},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",kicker:"RECORDS \xB7 \u5834\u6B21\u8CC7\u6599\u5207\u7247",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",kicker:"POLLS \xB7 2\u20136 \u9078\u9805",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",kicker:"OBS \u5C0F\u5DE5\u5177 \xB7 \u5206\u6578\u677F \xB7 \u8DD1\u99AC\u71C8",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",kicker:"ASSETS LIBRARY \xB7 \u7D71\u4E00\u7D20\u6750\u7E3D\u89BD",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",kicker:"MODERATION \xB7 \u5BE9\u6838\u8207\u9632\u8B77",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",kicker:"EFFECTS LIBRARY \xB7 \u71B1\u91CD\u8F09",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",kicker:"SYSTEM \xB7 \u5065\u5EB7\u5EA6\u8207\u7D44\u614B",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",kicker:"AUDIENCE \xB7 \u5373\u6642\u6307\u7D0B\u805A\u5408",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",kicker:"SYSTEM \xB7 EVENTS \xB7 AUTO-EMITTED",sections:["sec-events"]},about:{title:"\u95DC\u65BC",kicker:"ABOUT \xB7 \u7248\u672C \xB7 CHANGELOG \xB7 \u958B\u6E90\u8CC7\u8A0A",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",kicker:"SETUP WIZARD \xB7 \u521D\u6B21\u8A2D\u5B9A \xB7 \u53EF\u91CD\u8DD1",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",kicker:"POLL ANALYTICS \xB7 \u9078\u9805\u5206\u4F48 \xB7 \u8AA0\u4FE1\u6AA2\u67E5",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",kicker:"DESKTOP \xB7 ON / OFF / PAUSED",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",kicker:"SESSIONS \xB7 \u5834\u6B21\u5217\u8868 \xB7 \u5373\u6642 / \u6B77\u53F2",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",kicker:"SESSION DETAIL \xB7 \u5BC6\u5EA6\u6642\u9593\u8EF8 \xB7 \u8A0A\u606F\u56DE\u9867",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",kicker:"SEARCH \xB7 \u5168\u6587\u641C\u5C0B \xB7 \u8DE8\u5834\u6B21",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",kicker:"A11Y \xB7 WCAG 2.1 CONTRAST CHECKER",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",kicker:"ONBOARDING \xB7 5 \u6B65\u9A5F\u5FEB\u901F\u4E0A\u624B",sections:[]}};window.ADMIN_ROUTES=V;function R(){let M=document.querySelector(".admin-dash-grid");if(!M)return;let q="dashboard",J=null;function ne(se){return y.moderation.orderedIds.indexOf(se)!==-1?"moderation-grid":y.assets.orderedIds.indexOf(se)!==-1?"assets-grid":"settings-grid"}function oe(){let se=M.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),pe=M.querySelector("[data-route-note]"),de=M.querySelector("[data-route-action]"),he=de?Array.prototype.slice.call(de.children):[],xe=Ce=>Ce.querySelector(".admin-ui-page-actions")||he.find(Ne=>Ne._adminHomeHead===Ce)||null,ge=(Ce,Ne)=>{de&&(he.forEach(Oe=>{Oe!==Ce&&(Oe._adminHomeHead?Oe._adminHomeHead.appendChild(Oe):Oe.remove())}),Ce&&Ce.parentNode!==de&&(Ce._adminHomeHead=Ne,de.appendChild(Ce)))};if(!se){ge(null,null);return}let Fe=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(q)),De=Array.prototype.slice.call(M.querySelectorAll(".admin-ui-page-head"));De.forEach(Ce=>Ce.classList.remove("is-merged-into-topbar"));let Ue=(V[q]?.title||"").trim().replace(/\s+/g," "),He=null,je=null,Re=null;if(De.forEach(Ce=>{let Ne=Ce.querySelector(".admin-ui-page-title"),Oe=Ne&&Ne.textContent.trim().replace(/\s+/g," ");if(Oe&&(Fe||Oe===se||Oe===Ue)){if(Ce.offsetParent!==null){He===null&&(He=Ce.querySelector(".admin-ui-page-note")?.innerHTML||"");let We=xe(Ce);We&&!je&&(je=We,Re=Ce)}Ce.classList.add("is-merged-into-topbar")}}),ge(je,Re),pe){let Ce=He||"";pe.innerHTML!==Ce&&(pe.innerHTML=Ce),pe.toggleAttribute("hidden",!He)}}function be(){let se=V[q],pe=new Set((se.sections||[]).map(ne)),de=he=>Array.from(he.children).some(xe=>getComputedStyle(xe).display!=="none");M.querySelectorAll(".admin-route-sections").forEach(he=>{if(!pe.has(he.id)){he.style.display="none";return}he.style.display="",he.style.display=de(he)?"":"none"})}let Te=()=>{let se=V[q],pe=new Set(se.sections);M.querySelectorAll('[id^="sec-"]').forEach(de=>{de.id&&(de.style.display=pe.has(de.id)?"":"none")}),J&&window.AdminTabs?.hasTabsFor?.(q)&&window.AdminTabs.applyTabSectionVisibility(q,J,M),be(),oe()},_e=null,Ee=null;function ye(){let se=Ee&&document.getElementById(Ee);!se||!se.getClientRects().length||(Ee=null,se.tagName==="DETAILS"&&(se.open=!0),se.scrollIntoView({block:"start"}))}function X(se){let pe=window.location.hash||"",de=pe.indexOf("?");if(de===-1)return"";let he=D(pe);if(!he)return"";let xe=pe.match(/^#\/([\w-]+)/),ge=g(he.nav,he.tab,xe&&xe[1]||he.raw);return ge.route===se.route&&(ge.tab||null)===(se.tab||null)&&(ge.fold||null)===(se.fold||null)?pe.slice(de):""}let ee=(se,pe,de)=>{let he=g(se,pe,de);de=he.rawName,q=he.route,M.dataset.activeRoute=q;let xe=he.tab,ge=(he.fold?W(q,he.fold):de&&de!==q?"#/"+de:W(q,xe))+X(he);if(window.location.hash!==ge){try{history.replaceState(null,"",ge)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let Fe=V[q],De=Array.from(M.querySelectorAll(".admin-dash-nav-row[data-route]")),Ue=de!==q?De.find(qe=>qe.dataset.route===de):null;De.forEach(qe=>{let Ve=Ue?qe===Ue:qe.dataset.route===q;qe.classList.toggle("is-active",Ve),qe.setAttribute("aria-selected",Ve?"true":"false")});let He=M.querySelector("[data-route-kicker]"),je=M.querySelector("[data-route-title]");var Re=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(qe){return qe},Ce="adminRouteTitle_"+q,Ne="adminRouteKicker_"+q,Oe=Re(Ce),Ke=Re(Ne);He&&(He.textContent=Ke!==Ne?Ke:Fe.kicker),je&&(je.textContent=Oe!==Ce?Oe:Fe.title);let We=q==="dashboard"||q==="live";M.querySelectorAll('[data-route-view="dashboard"]').forEach(qe=>{qe.style.display=We?"":"none"}),J=xe,xe&&window.AdminRouter?.tabMemory?.set?.(q,xe),M.dataset.activeLeaf=xe||q,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:q,leaf:xe}})),Te(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:q,leaf:xe}})),be(),oe(),le(q,xe),re(de,q,xe),he.fold!==_e&&(_e=he.fold,Ee=he.foldSection),ye();try{history.replaceState(null,"",ge)}catch{}};function re(se,pe,de){window.AdminBreadcrumb?.render(M,se,pe,de)}function le(se,pe){let de=M.querySelector("[data-admin-tabs-host]");if(!de){let xe=M.querySelector(".admin-dash-topbar");if(!xe)return;de=document.createElement("div"),de.dataset.adminTabsHost="",xe.insertAdjacentElement("afterend",de)}let he=de.contains(document.activeElement);if(de.innerHTML="",window.AdminTabs?.hasTabsFor?.(se)&&pe){de.hidden=!1;let xe=window.AdminTabs.renderTabStrip(se,pe,{onSelect:ge=>ee(se,ge)});if(xe){de.appendChild(xe);let ge=xe.querySelector('[aria-selected="true"]');if(ge){he&&ge.focus({preventScroll:!0});let Fe=ge.getBoundingClientRect(),De=xe.getBoundingClientRect();(Fe.right>De.right||Fe.left<De.left)&&(xe.scrollLeft+=Fe.left-De.left-(De.width-Fe.width)/2)}}de.classList.remove("admin-tabs-host--accordion");return}de.classList.remove("admin-tabs-host--accordion"),de.hidden=!0}h&&window.removeEventListener("hashchange",h),h=()=>{if(!M.isConnected)return;let se=D(window.location.hash),pe=(window.location.hash||"").match(/^#\/([\w-]+)/),de=pe?pe[1]:null;se&&ee(se.nav,se.tab,de||se.raw)},window.addEventListener("hashchange",h),M.querySelectorAll("[data-route]").forEach(se=>{se.addEventListener("click",pe=>{pe.preventDefault(),ee(se.dataset.route)})});let ce=D(window.location.hash),fe=(window.location.hash||"").match(/^#\/([\w-]+)/),$e=fe?fe[1]:ce?.raw||ce?.nav||"live";ee(ce?.nav||"live",ce?.tab||null,$e),window._adminNavigateTo=()=>ee(q,_e||J);let te=!1,U=0,z=0;function Z(){if(te)return;te=!0;let se=()=>{te&&(te=!1,U&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(U),clearTimeout(z),U=0,z=0,M.isConnected&&(Te(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:q,leaf:J}})),ye()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(U=requestAnimationFrame(se),z=setTimeout(se,100)):z=setTimeout(se,0)}let ae=M.querySelector(".admin-dash-main");ae&&typeof MutationObserver=="function"&&(I?.disconnect(),I=new MutationObserver(se=>{let pe=se.some(({target:de})=>de.matches(".admin-route-sections"));pe&&s(),(pe||se.some(({target:de})=>de.closest(".admin-ui-page-head")||de.parentElement?.matches(".admin-route-sections")))&&Z()}),I.observe(ae,{childList:!0,subtree:!0}),Z())}function j(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let M=document.querySelector("[data-open-help]");M&&M.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let q=document.querySelector("[data-open-palette]");if(q){let ne=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};q.addEventListener("click",ne),q.addEventListener("keydown",oe=>{(oe.key==="Enter"||oe.key===" ")&&(oe.preventDefault(),ne())})}let J=document.getElementById("logoutButton");J&&J.addEventListener("click",async()=>{try{let ne=await F("/logout",{method:"POST"});ne.redirected&&(window.location.href=ne.url),showToast(ServerI18n.t("logoutSuccess"))}catch(ne){console.error("Logout Failed:",ne),showToast(ServerI18n.t("logoutFailed"),!1)}}),document.querySelectorAll(".toggle-checkbox").forEach(ne=>{ne.name&&ne.addEventListener("change",async function(){let oe=this.name,be=this.checked;await a(oe,be)})}),document.querySelectorAll("details[id^='sec-']").forEach(ne=>{ne.addEventListener("toggle",()=>{let oe=u();oe[ne.id]=ne.open,b(oe)})}),document.querySelectorAll(".setting-input").forEach(ne=>{ne.addEventListener("change",async function(){let oe=this.dataset.key,be=parseInt(this.dataset.index),Te=this.value;this.type==="number"&&(Te=parseInt(Te)),await n(oe,Te,be,this)})})}async function O(){if(p.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await e(),_()}else S();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}function K(){window.AdminEffects&&window.AdminEffects.init()}window.addEventListener("beforeunload",()=>{I&&(I.disconnect(),I=null)}),O()},{once:!0})});var Lt=Se(()=>{(function(){"use strict";var m=null,v=null;function p(C){return window.csrfFetch("/admin/poll/"+C,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:v})})}async function T(){var C=(document.getElementById("pollQuestion")?.value||"").trim(),I=document.querySelectorAll(".poll-option-input"),h=Array.from(I).map(function(A){return A.value.trim()}).filter(Boolean);if(!C){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(h.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var $=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:C,options:h})}),w=await $.json();if(!$.ok){window.showToast(w.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),P(w),G()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function F(){try{var C=await p("end"),I=await C.json();if(!C.ok){window.showToast(I.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),P(I),m&&(clearInterval(m),m=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function L(){try{var C=await p("reset"),I=await C.json();if(!C.ok){window.showToast(I.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),P(I),m&&(clearInterval(m),m=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function G(){m&&(clearInterval(m),m=null);var C=async function(){try{var I=await fetch("/admin/poll/status",{credentials:"same-origin"});if(I.ok){var h=await I.json(),$=document.getElementById("sec-polls");h.active&&$&&$.dispatchEvent(new CustomEvent("admin-poll-active",{detail:h})),$?.dataset.pollView==="builder"&&P(h),(h.state!=="active"||$?.dataset.pollView==="live")&&m&&(clearInterval(m),m=null)}}catch{}};C(),m=setInterval(C,2e3)}function B(){var C=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var I=document.querySelector('#sec-polls [data-poll-action="add"]');I&&I.click()},extra:`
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
      </div>`});return C.dataset.emptyKind="poll",C}function P(C){v=C?.poll_id??null;var I=document.getElementById("pollStatusDisplay");if(I){if(I.textContent="",!C||C.state==="idle"){I.appendChild(B());return}var h=C.total_votes||0,$=Math.max(1,...C.options.map(function(u){return u.count})),w=document.createElement("div");w.className="admin-poll-status-card";var A=document.createElement("div");A.className="admin-poll-status-header";var D=document.createElement("span");D.className="admin-poll-status-dot"+(C.state==="active"?" is-active":" is-ended"),A.appendChild(D);var W=document.createElement("span");W.className="admin-poll-status-question",W.textContent=C.question||"",A.appendChild(W);var k=document.createElement("span");k.className="admin-poll-status-state",k.textContent=C.state,A.appendChild(k),w.appendChild(A),C.options.forEach(function(u){var b=document.createElement("div");b.className="admin-poll-status-row";var o=document.createElement("div");o.className="admin-poll-status-label";var e=document.createElement("span"),r=document.createElement("b");r.textContent=u.key+".",e.appendChild(r),e.appendChild(document.createTextNode(" "+u.text));var c=document.createElement("span");c.textContent=u.count+" ("+u.percentage+"%)",o.appendChild(e),o.appendChild(c);var l=document.createElement("div");l.className="admin-poll-status-bar";var d=document.createElement("div");d.className="admin-poll-status-bar-fill",d.style.width=u.count/$*100+"%",l.appendChild(d),b.appendChild(o),b.appendChild(l),w.appendChild(b)});var g=document.createElement("div");g.className="admin-poll-status-footer",g.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",h),w.appendChild(g),I.appendChild(w)}}function N(){var C=document.getElementById("sec-polls");if(C&&C.dataset.pollLegacyBound!=="1"){C.dataset.pollLegacyBound="1";var I=document.getElementById("pollCreateBtn");I&&I.addEventListener("click",T);var h=document.getElementById("pollEndBtn");h&&h.addEventListener("click",F);var $=document.getElementById("pollResetBtn");$&&$.addEventListener("click",L);var w=document.getElementById("pollAddOptionBtn");w&&w.addEventListener("click",function(){var W=document.getElementById("pollOptionsContainer");if(W){var k=W.querySelectorAll(".poll-option-input").length;if(k>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var g=document.createElement("input");g.type="text",g.className="poll-option-input admin-ui-input",g.placeholder=String.fromCharCode(65+k)+". Option "+(k+1),g.maxLength=100,W.appendChild(g)}});var A=document.getElementById("pollRemoveOptionBtn");A&&A.addEventListener("click",function(){var W=document.getElementById("pollOptionsContainer");if(W){var k=W.querySelectorAll(".poll-option-input");if(k.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}k[k.length-1].remove()}});var D=C;D&&(D.addEventListener("toggle",function(){D.open&&G()}),G()),window.addEventListener("beforeunload",function(){m&&(clearInterval(m),m=null)})}}document.addEventListener("admin-poll-ready",N),document.addEventListener("admin-panel-rendered",function(){N()}),document.addEventListener("DOMContentLoaded",function(){N()}),window.addEventListener("hashchange",function(){var C=window.location.hash||"";C.indexOf("/polls")!==-1&&N()})})()});var At=Se(()=>{(function(){"use strict";var m="sec-timeline-export",v="danmu.adminHistoryExports.v1",p=10,T={rawText:!0,polls:!0,masked:!1,metadata:!1},F=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],L=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],G={range:"24h",filters:Object.assign({},T),format:"JSON"};function B(){return document.getElementById(m)}function P(){try{return JSON.parse(localStorage.getItem(v)||"[]")}catch{return[]}}function N(n){try{localStorage.setItem(v,JSON.stringify(n.slice(0,p)))}catch{}}function C(n){var a=P();a.unshift(n),N(a)}function I(n){return n?n<1024?n+" B":n<1024*1024?(n/1024).toFixed(1)+" KB":(n/1024/1024).toFixed(1)+" MB":"0 B"}function h(n){try{var a=new Date(n),t=new Date,i=a.toDateString()===t.toDateString();if(i)return ServerI18n.t("historyV2TodayAt",{time:String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")});var f=new Date(t);return f.setDate(t.getDate()-1),a.toDateString()===f.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}):a.getMonth()+1+"-"+String(a.getDate()).padStart(2,"0")+" "+String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0")}catch{return n||""}}function $(){var n=new URLSearchParams({format:G.format.toLowerCase()});if(Object.entries(G.filters).forEach(function([f,x]){n.set(f,x?"1":"0")}),G.range==="live")return n.set("range","live"),n;var a=new Date,t;if(G.range==="custom"){if(t=new Date(document.getElementById("histv2-from").value),a=new Date(document.getElementById("histv2-until").value),!(t<a))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(G.range==="today"||G.range==="yest")t=new Date(a.getFullYear(),a.getMonth(),a.getDate()),G.range==="yest"&&(a=new Date(t),t.setDate(t.getDate()-1));else{var i=F.find(function(f){return f.k===G.range});t=new Date(a.getTime()-i.hours*36e5)}return n.set("since",t.toISOString()),n.set("until",a.toISOString()),n}async function w(n){var a=await fetch("/admin/history/selection?"+n,{credentials:"same-origin",cache:"no-store"});if(!a.ok){var t=await a.json().catch(function(){return{}});throw new Error(t.error&&t.error.startsWith("historyV2")?ServerI18n.t(t.error):"HTTP "+a.status)}return a}function A(n,a){var t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=a,i.click(),URL.revokeObjectURL(t)}async function D(){var n=document.getElementById("histv2-go"),a=G.format;n.disabled=!0;try{var t=await w($()),i=await t.blob(),f=Number(t.headers.get("X-Record-Count")),x="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+a.toLowerCase();A(i,x),C({name:x,fmt:a,size:i.size,when:new Date().toISOString(),count:f}),W(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:f}),!0)}catch(E){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:E.message}),!1)}finally{n.disabled=!1}}function W(){var n=document.getElementById("histv2-recent-list");if(n){var a=P();if(a.length===0){n.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}n.innerHTML=a.map(function(t){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+t.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+k(t.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+k(h(t.when))+" \xB7 "+I(t.size)+"</div></div></div>"}).join("")}}function k(n){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(n):n==null?"":String(n).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}function g(){return F.map(function(n){var a=G.range===n.k;return'<button type="button" class="histv2-chip'+(a?" is-active":"")+'" data-histv2-range="'+n.k+'">'+k(ServerI18n.t(n.labelKey))+"</button>"}).join("")}function u(){var n=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return n.map(function(a){var t=!!G.filters[a.k];return'<button type="button" class="histv2-toggle'+(t?" is-on":"")+'" aria-pressed="'+t+'" data-histv2-toggle="'+a.k+'"><span class="histv2-toggle-mark">'+(t?"\u2713":"\u25CB")+"</span><span>"+k(ServerI18n.t(a.labelKey))+"</span></button>"}).join("")}function b(){return L.map(function(n){var a=G.format===n.k;return'<button type="button" class="histv2-fmt'+(a?" is-selected":"")+'" data-histv2-fmt="'+n.k+'">'+(a?'<span class="histv2-fmt-check">\u2713</span>':"")+(n.badgeKey?'<span class="histv2-fmt-badge">'+k(ServerI18n.t(n.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+n.k+'</div><div class="histv2-fmt-desc">'+k(ServerI18n.t(n.descKey))+"</div></button>"}).join("")}function o(){var n=B();n&&(n.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+g()+'</div><div id="histv2-custom" hidden><label>'+k(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+k(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+u()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+b()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",n.addEventListener("click",e),n.addEventListener("input",s),document.getElementById("histv2-custom").hidden=G.range!=="custom",W(),s())}function e(n){var a=n.target.closest("[data-histv2-range]");if(a){G.range=a.dataset.histv2Range,document.getElementById("histv2-custom").hidden=G.range!=="custom",r(),s();return}var t=n.target.closest("[data-histv2-toggle]");if(t){var i=t.dataset.histv2Toggle;G.filters[i]=!G.filters[i],c(),s();return}var f=n.target.closest("[data-histv2-fmt]");if(f){G.format=f.dataset.histv2Fmt,l(),s();return}var x=n.target.closest("#histv2-go");if(x&&!x.disabled){D();return}}function r(){var n=document.getElementById("histv2-chips");n&&(n.innerHTML=g())}function c(){var n=document.getElementById("histv2-toggles");n&&(n.innerHTML=u())}function l(){var n=document.getElementById("histv2-formats");n&&(n.innerHTML=b())}var d=0,y;function s(){var n=++d,a=document.getElementById("histv2-estimate");a&&(clearTimeout(y),a.textContent="",y=setTimeout(async function(){try{var t=$();t.set("preview","1");var i=await w(t),f=await i.json();if(n!==d)return;a.textContent=f.count?ServerI18n.t("historyV2Coverage",{count:f.count,first:new Date(f.first).toLocaleString(),last:new Date(f.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(x){n===d&&(a.textContent=x.message)}},250))}document.addEventListener("admin-route-mount",({detail:n})=>{if(n.route!=="system"||n.leaf!=="backup"||B())return;let a=document.getElementById("admin-backup-v2-page");if(!a)return;let t=document.createElement("div");t.id=m,t.className="admin-ui-card lg:col-span-2 history-v2-section",a.after(t),o()}),window.AdminHistoryV2={refresh:s,state:G}})()});var Ct=Se(()=>{(function(){"use strict";let m="admin-replay-bar";function v(){let T=document.getElementById(m);return T||(document.body?(T=document.createElement("div"),T.id=m,T.className="admin-replay-bar",T.hidden=!0,T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(T,document.body.firstChild),T):null)}function p(T){let F=v();F&&(F.hidden=!T)}window.AdminReplayBar={ensure:v,setActive:p},document.addEventListener("admin-panel-rendered",v)})()});var Bt=Se(()=>{(function(){"use strict";let m=null;function v(h){window.AdminReplayBar&&window.AdminReplayBar.ensure();let $=document.getElementById("replayPauseBtn"),w=document.getElementById("replayResumeBtn"),A=document.getElementById("replayStopBtn"),D=document.getElementById("replayProgress"),W=(u,b)=>{u&&u.classList.toggle("hidden",!b)},k=h==="playing",g=h==="paused";W($,k),W(w,g),W(A,k||g),W(D,k||g),!k&&!g&&D&&(D.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(k||g)}function p(){m&&clearInterval(m),m=setInterval(async()=>{try{let h=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!h.ok)return;let $=await h.json(),w=document.getElementById("replayProgress");w&&(w.textContent=ServerI18n.t("replayingProgress").replace("{sent}",$.sent).replace("{total}",$.total)),v($.state),$.state==="stopped"&&(clearInterval(m),m=null)}catch{}},500)}async function T(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),v("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function F(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),v("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function L(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),v("stopped"),m&&(clearInterval(m),m=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let G=null,B=null,P=0,N=null;function C(){[["replayPauseBtn",T],["replayResumeBtn",F],["replayStopBtn",L]].forEach(function([$,w]){let A=document.getElementById($);A&&!A.dataset.replayCtrlsBound&&(A.addEventListener("click",w),A.dataset.replayCtrlsBound="1")})}async function I(){try{let h=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!h.ok)return;let $=await h.json();($.state==="playing"||$.state==="paused")&&(v($.state),p())}catch{}}window.AdminReplayControls={notifyStarted:function(){v("playing"),p()}},document.addEventListener("admin-panel-rendered",function(){C(),I()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(C,800)})})()});var Ft=Se(()=>{(function(){"use strict";let m="sec-ratelimit",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(I){return String(I).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})},p=(I,h)=>ServerI18n.t(I,h),T=(I,h)=>{typeof showToast=="function"&&showToast(I,h)},F={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},L={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},G=[10,30,60,300,3600];function B(I){return I>=3600&&I%3600===0?p("rlHours",{n:I/3600}):I>60&&I%60===0?p("rlMinutes",{n:I/60}):p("rlSeconds",{n:I})}function P(I){let h=F[I];return`
            <div class="admin-ratelimit-form" data-rl-form="${I}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${p("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${h.targets.map($=>`<option value="${$}">${v(p(L[$]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p(h.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${p("rlPer")}</span>
                  <select data-rl-window>
                    ${G.map($=>`<option value="${$}">${v(B($))}</option>`).join("")}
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
            </div>`}function N(){return`
      <div id="${m}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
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
      </div>`}function C(I){let h={},$={},w=!1,A=0,D=Array.from(I.querySelectorAll("[data-rl-form]")),W=O=>({target:O.querySelector("[data-rl-target]"),limit:O.querySelector("[data-rl-limit]"),window:O.querySelector("[data-rl-window]"),current:O.querySelector("[data-rl-current]"),barWrap:O.querySelector("[data-rl-bar-wrap]"),bar:O.querySelector("[data-rl-bar]"),spark:O.querySelector("[data-rl-spark]")}),k=O=>p(L[O]||O);function g(O){let K=W(O);K.window.disabled=K.limit.value.trim()!==""&&Number(K.limit.value)===0}function u(O){let K=W(O),M=h[K.target.value];if(M){if(K.limit.min=M.min,K.limit.max=M.max,K.limit.value=M.limit,K.window.querySelectorAll("option[data-rl-custom]").forEach(q=>q.remove()),!K.window.querySelector(`option[value="${M.window}"]`)){let q=document.createElement("option");q.value=String(M.window),q.textContent=B(M.window),q.dataset.rlCustom="1",K.window.appendChild(q)}K.window.value=String(M.window),g(O)}}function b(O){let K=W(O),M=$[K.target.value],q=M&&M.hits||0,J=M&&M.violations||0;K.current.textContent=M?p("ratelimitHitsViolations",{hits:q.toLocaleString(),viol:J.toLocaleString()}):"\u2014",K.barWrap.hidden=q+J===0,K.bar.style.width=q+J===0?"0":(J/(q+J)*100).toFixed(1)+"%",o(K.spark,M&&(M.bucket_history||M.history))}function o(O,K){if(!O)return;let M=96,q=24,J=Array.isArray(K)&&K.length?K.slice(-24):new Array(24).fill(0),ne=Math.max(1,...J),oe=M/Math.max(1,J.length-1),be=J.map((_e,Ee)=>`${(Ee*oe).toFixed(1)},${(q-2-_e/ne*(q-4)).toFixed(1)}`).join(" "),Te=O.querySelector("polyline");Te&&Te.setAttribute("points",be)}async function e(){let O=A;try{let K=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!K.ok)return;let M=await K.json();if(O!==A){await e();return}h=M&&M.scopes||{},D.forEach(u)}catch{}}let r=!1;async function c(){if(r)return;r=!0;let O=null;try{let ne=await fetch("/admin/metrics",{credentials:"same-origin"});ne.ok&&(O=await ne.json())}catch{}finally{r=!1}let K=O&&O.rate_limits;if($=K||{},D.forEach(b),!O)return;y(),d(O.recent_violations);let M=I.querySelector("[data-rl-sum-viol]"),q=I.querySelector("[data-rl-sum-viol-rate]"),J=I.querySelector("[data-rl-sum-locked]");if(K&&K.totals){let ne=K.totals.hits||0,oe=K.totals.violations||0;M&&(M.textContent=oe.toLocaleString()),q&&(q.textContent=ne+oe>0?p("ratelimitBlockRateValue",{rate:(oe/(ne+oe)*100).toFixed(1)}):"\u2014"),J&&(J.textContent=p("ratelimitLockedSources",{n:(K.totals.locked_sources||0).toLocaleString()}))}else M&&(M.textContent="\u2014"),q&&(q.textContent="\u2014"),J&&(J.textContent="\u2014")}async function l(){try{let O=window.AdminBootstrap;O&&typeof O.primeBootstrap=="function"&&await O.primeBootstrap();let K=O&&O.bootstrapSection?O.bootstrapSection("history_stats"):null,M=O&&O.bootstrapSection?O.bootstrapSection("blacklist"):null,[q,J]=await Promise.all([K?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),M?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),ne=K||(q&&q.ok?await q.json():null);if(ne){let be=I.querySelector("[data-rl-sum-hits]"),Te=I.querySelector("[data-rl-sum-hits-delta]");be&&(be.textContent=(ne.stats&&ne.stats.last_24h||0).toLocaleString()),Te&&(Te.textContent=p("ratelimitSumTotal",{n:(ne.stats&&ne.stats.total||0).toLocaleString()}))}let oe=M||(J&&J.ok?await J.json():null);if(oe){let be=Array.isArray(oe)?oe:oe.entries||oe.keywords||[],Te=I.querySelector("[data-rl-sum-black]");Te&&(Te.textContent=be.length?p("ratelimitCountUnit",{n:be.length}):"0")}}catch{}}function d(O){let K=I.querySelector("[data-rl-vbody]"),M=I.querySelector("[data-rl-vcount]");if(!K)return;let q=Array.isArray(O)?O:[];if(M&&(M.textContent=q.length?String(q.length):""),q.length===0){K.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${p("ratelimitNoViolationsYet")}</div>`;return}let J=oe=>String(oe).padStart(2,"0"),ne=oe=>{let be=new Date(oe*1e3);return`${J(be.getHours())}:${J(be.getMinutes())}:${J(be.getSeconds())}`};K.innerHTML=q.slice(0,30).map(oe=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${ne(oe.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${v(k(oe.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${v(oe.ip||"")}</span>
        </div>
      `).join("")}function y(){let O=I.querySelector("[data-rl-suggestions]");if(O&&(O.innerHTML=Object.keys(L).map(K=>{let M=$[K],q=M&&M.suggestion;if(!q)return"";let J=p("ratelimitSuggestDetail",{p95:Number(q.p95_per_second||0).toFixed(2),limit:M.limit||"\u2014",window:M.window||"\u2014",suggLimit:q.suggested_limit,suggWindow:q.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${K}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${v(k(K))}</span>
              <span class="admin-ratelimit-suggest-detail">${v(J)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${K}" data-rl-suggest-limit="${Number(q.suggested_limit)}" data-rl-suggest-window="${Number(q.suggested_window)}">${p("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),O.children.length&&!w)){w=!0;let K=O.closest("details");K&&(K.open=!0)}}async function s(O,K,M,q){O.disabled=!0;try{let J=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:K,limit:M,window:q})});if(J.ok){let oe=await J.json();return A+=1,h[K]=Object.assign({},h[K],{limit:oe.limit,window:oe.window,saved:!0}),oe.persisted===!1?T(p("rlNotPersisted"),!1):T(p("ratelimitPaceSavedToast"),!0),!0}let ne=await J.clone().json().catch(()=>({}));T(p("ratelimitApplyFailedToast",{msg:ne&&ne.error||`HTTP ${J.status}`}),!1)}catch{T(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{O.disabled=!1}return!1}let n={cooldown:I.querySelector("[data-rl-cooldown]"),max:I.querySelector("[data-rl-onscreen-max]"),mode:I.querySelector("[data-rl-onscreen-mode]")};async function a(){try{let O=await fetch("/get_settings",{credentials:"same-origin"});if(O.ok){let K=(await O.json()).ViewerFireCooldownSec;n.cooldown&&Array.isArray(K)&&(n.cooldown.value=K[1])}}catch{}try{let O=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(O.ok){let K=await O.json();n.max&&(n.max.value=K.max_onscreen_danmu),n.mode&&(n.mode.value=K.overflow_mode),t()}}catch{}}function t(){!n.max||!n.mode||(n.mode.disabled=Number(n.max.value)===0)}n.max&&n.max.addEventListener("input",t);async function i(O,K,M){O.disabled=!0;try{let q=await window.csrfFetch(K,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(M)});if(q.ok)T(p("ratelimitPaceSavedToast"),!0);else{let J=await q.clone().json().catch(()=>({}));T(p("ratelimitApplyFailedToast",{msg:J&&J.error||`HTTP ${q.status}`}),!1)}}catch{T(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{O.disabled=!1}}I.addEventListener("click",async O=>{let K=O.target.closest("[data-rl-action]");if(!K)return;let M=K.dataset.rlAction;if(M==="save"){let q=K.closest("[data-rl-form]"),J=W(q),ne=J.limit.value.trim(),oe=Number(ne),be=parseInt(J.window.value,10);if(ne===""||!Number.isInteger(oe)||oe<0||!Number.isFinite(be)){T(p("ratelimitInvalidInputToast"),!1);return}let Te=h[J.target.value];if(Te&&(oe<Te.min||oe>Te.max)){T(p("rlOutOfRange",{min:Te.min,max:Te.max}),!1);return}await s(K,J.target.value,oe,be)&&(u(q),c());return}if(M==="apply-suggest"){let q=K.dataset.rlApply,J=parseInt(K.dataset.rlSuggestLimit,10),ne=parseInt(K.dataset.rlSuggestWindow,10);if(!q||!Number.isFinite(J)||!Number.isFinite(ne))return;let oe=h[q];if(oe&&(J<oe.min||J>oe.max)){T(p("rlOutOfRange",{min:oe.min,max:oe.max}),!1);return}await s(K,q,J,ne)&&(D.forEach(be=>{W(be).target.value===q&&u(be)}),c());return}if(M==="save-cooldown"){let q=parseFloat(n.cooldown&&n.cooldown.value);if(!Number.isFinite(q)||q<0||q>10){T(p("ratelimitInvalidInputToast"),!1);return}await i(K,"/admin/update",{type:"ViewerFireCooldownSec",value:q,index:1});return}if(M==="save-onscreen"){let q=n.max?n.max.value.trim():"",J=Number(q);if(q===""||!Number.isInteger(J)||J<0||J>200){T(p("ratelimitInvalidInputToast"),!1);return}await i(K,"/admin/api/onscreen-limits",{max_onscreen_danmu:J,overflow_mode:n.mode&&n.mode.value==="queue"?"queue":"drop"});return}if(M==="reset"){K.disabled=!0;try{let q=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(q.ok){let J=await q.json();A+=1,h=J&&J.scopes||h,D.forEach(u),c(),J&&J.persisted===!1?T(p("rlNotPersisted"),!1):T(p("ratelimitResetDoneToast"),!0)}else T(p("ratelimitApplyFailedToast",{msg:`HTTP ${q.status}`}),!1)}catch{T(p("ratelimitApplyFailedToast",{msg:p("ratelimitNetworkError")}),!1)}finally{K.disabled=!1}}}),I.addEventListener("change",O=>{let K=O.target.closest&&O.target.closest("[data-rl-form]");!K||!O.target.matches("[data-rl-target]")||(u(K),b(K),c())}),I.addEventListener("input",O=>{let K=O.target.closest&&O.target.closest("[data-rl-form]");K&&O.target.matches("[data-rl-limit]")&&g(K)});let f=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,x={allowlist:[],denylist:[]},E={input:I.querySelector("[data-rl-ip-input]"),select:I.querySelector("[data-rl-ip-select]"),addBtn:I.querySelector("[data-rl-ip-add]"),summary:I.querySelector("[data-rl-ip-summary]"),error:I.querySelector("[data-rl-ip-error]"),allowCount:I.querySelector("[data-rl-ip-allow-count]"),denyCount:I.querySelector("[data-rl-ip-deny-count]"),allowBody:I.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:I.querySelector('[data-rl-ip-body="denylist"]')};function S(O){if(E.error){if(!O){E.error.hidden=!0,E.error.textContent="";return}E.error.hidden=!1,E.error.textContent=O}}function _(O){let K=O==="allowlist"?E.allowBody:E.denyBody,M=O==="allowlist"?E.allowCount:E.denyCount;if(!K||!M)return;let q=Array.isArray(x[O])?x[O]:[];if(M.textContent=String(q.length),q.length===0){let J=ServerI18n.t(O==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");K.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:J})}</div>`;return}K.innerHTML=q.map(J=>{let ne=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:v(J)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${v(J)}">
          <span class="admin-ratelimit-ip-chip-cidr">${v(J)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${v(J)}" data-rl-ip-remove-kind="${O}" title="${ne}" aria-label="${ne}">\xD7</button>
        </div>
      `}).join("")}function V(){if(_("allowlist"),_("denylist"),E.summary){let O=(x.allowlist||[]).length,K=(x.denylist||[]).length;E.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:O,deny:K})}}async function R(){try{let O=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!O.ok){E.summary&&(E.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:O.status}));return}let K=await O.json();K&&typeof K=="object"&&(x={allowlist:Array.isArray(K.allowlist)?K.allowlist:[],denylist:Array.isArray(K.denylist)?K.denylist:[]},V())}catch{E.summary&&(E.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function j(O,{toastLabel:K}={}){try{let M=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(O)});if(M.ok){let ne=await M.json();return x={allowlist:Array.isArray(ne.allowlist)?ne.allowlist:[],denylist:Array.isArray(ne.denylist)?ne.denylist:[]},V(),S(""),K&&typeof showToast=="function"&&showToast(K,!0),!0}let q=await M.json().catch(()=>({})),J=q&&q.error||`HTTP ${M.status}`;return S(J),!1}catch{return S(ServerI18n.t("ratelimitNetworkError")),!1}}E.addBtn&&E.addBtn.addEventListener("click",async()=>{if(!E.input||!E.select)return;let O=(E.input.value||"").trim();if(!O){S(ServerI18n.t("ratelimitIpRequiredError"));return}if(!f.test(O)){S(ServerI18n.t("ratelimitIpFormatError"));return}let K=E.select.value==="denylist"?"denylist":"allowlist",M=Array.from(new Set([...x[K]||[],O]));await j({[K]:M},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(K==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:O})})&&(E.input.value="")}),E.input&&(E.input.addEventListener("keydown",O=>{O.key==="Enter"&&(O.preventDefault(),E.addBtn&&E.addBtn.click())}),E.input.addEventListener("input",()=>{E.error&&!E.error.hidden&&S("")})),I.addEventListener("click",async O=>{let K=O.target.closest("[data-rl-ip-remove]");if(!K)return;let M=K.dataset.rlIpRemove,q=K.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",J=(x[q]||[]).filter(ne=>ne!==M);await j({[q]:J},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(q==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:M})})}),R(),e(),a(),c(),l()}document.addEventListener("admin-panel-rendered",()=>{let I=document.getElementById("settings-grid");I&&!document.getElementById(m)&&I.insertAdjacentHTML("beforeend",N())}),document.addEventListener("admin-route-applied",({detail:I})=>{if(I.route!=="moderation"||I.leaf!=="ratelimit")return;let h=document.getElementById(m);!h||h.dataset.bound||(h.dataset.bound="1",C(h))})})()});var Dt=Se(()=>{(function(){"use strict";let m="sec-viewer-theme",v="danmu.viewerTheme.v1",p=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function T(){return`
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
      </details>`}let F=/^#[0-9a-f]{6}$/i,L=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function G(C){return String(C??"").replace(/[&<>"']/g,I=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[I])}function B(C){let I={};return!C||typeof C!="object"||(["bg","primary","hero"].forEach(h=>{typeof C[h]=="string"&&F.test(C[h])&&(I[h]=C[h])}),(C.mode==="dark"||C.mode==="light")&&(I.mode=C.mode),typeof C.font=="string"&&/^[\w .-]{1,64}$/.test(C.font)&&(I.font=C.font),(C.logo===null||typeof C.logo=="string"&&L.test(C.logo))&&(I.logo=C.logo)),I}function P(C){let I={...p[0],logo:null};try{let i=localStorage.getItem(v);i&&(I={...I,...B(JSON.parse(i))})}catch{}let h=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,$=!1,w="default";function A(){try{localStorage.setItem(v,JSON.stringify(I))}catch{}}function D(i){let f=/^#?([0-9a-f]{6})$/i.exec(i);if(!f)return[0,0,0];let x=parseInt(f[1],16);return[x>>16&255,x>>8&255,x&255]}function W([i,f,x]){let E=[i,f,x].map(S=>(S/=255,S<=.03928?S/12.92:Math.pow((S+.055)/1.055,2.4)));return .2126*E[0]+.7152*E[1]+.0722*E[2]}function k(i,f){let x=W(D(i)),E=W(D(f)),[S,_]=x>E?[x,E]:[E,x];return(S+.05)/(_+.05)}function g(i){return i>=7?{label:"AAA",cls:"is-good"}:i>=4.5?{label:"AA",cls:"is-ok"}:i>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function u(){let i=C.querySelector("[data-vt-presets]");i.innerHTML="",p.forEach(f=>{let x=document.createElement("button");x.type="button",x.className="admin-vt-preset"+(w===f.id?" is-active":""),x.innerHTML=`
          <div class="swatch" style="background:${f.bg}">
            <span style="background:${f.primary}"></span>
            <span style="background:${f.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(f.nameKey)}</div>
          <div class="mode">${ServerI18n.t(f.mode==="dark"?"lbDark":"lbLight")}</div>
        `,x.addEventListener("click",()=>{I={...I,...f},w=f.id,A(),t()}),i.appendChild(x)})}function b(){C.querySelectorAll("[data-vt-mode-btn]").forEach(i=>{i.classList.toggle("is-active",I.mode===i.dataset.vtModeBtn)})}function o(){let i=C.querySelector("[data-vt-colors]"),f=I.mode==="dark"?"#F8FAFC":"#0F172A",x=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:f,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:I.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:I.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];i.innerHTML=x.map(E=>{let S=k(I[E.key],E.vs),_=g(S),V=G(I[E.key]);return`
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
          </div>`}).join("")}function e(){let i=C.querySelector("[data-vt-logo-preview]"),f=C.querySelector(".hint-empty"),x=C.querySelector("[data-vt-logo-actions]");C.querySelector("[data-vt-logo-publish]").hidden=!I.logo,C.querySelector("[data-vt-logo-input]").disabled=$,x.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(I.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),x.querySelectorAll("button").forEach(E=>{E.disabled=$}),I.logo||h?(i.src=I.logo||h,i.hidden=!1,f.style.display="none",x.hidden=!1):(i.hidden=!0,f.style.display="",x.hidden=!0)}function r(){let i=C.querySelector("[data-vt-font]");i.value=I.font;let f=C.querySelector("[data-vt-font-specimen]");f.style.fontFamily=I.font}function c(){let i=I.mode==="dark"?"#F8FAFC":"#0F172A",f=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(i,I.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(I.primary,I.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:k(I.hero,I.bg)}];C.querySelector("[data-vt-contrast]").innerHTML=f.map(x=>{let E=g(x.ratio);return`<span class="vt-contrast-chip ${E.cls}">${x.lbl} \xB7 ${E.label} ${x.ratio.toFixed(1)}</span>`}).join("")}function l(){let i=C.querySelector("[data-vt-stage]"),f=I.mode==="dark"?"#F8FAFC":"#0F172A";i.style.setProperty("--vt-bg",I.bg),i.style.setProperty("--vt-primary",I.primary),i.style.setProperty("--vt-hero",I.hero),i.style.setProperty("--vt-fg",f),i.style.fontFamily=I.font;let x=C.querySelector("[data-vt-preview-logo]");if(I.logo||h){let E=document.createElement("img");E.src=I.logo||h,E.style.maxHeight="40px",x.replaceChildren(E)}else x.textContent="Danmu Fire"}let d=window.__adminCtx?.getSettings?.(),y=d?.ViewerThemeMode?.[1]||"auto",s=d?.ViewerLangMode?.[1]||"auto";function n(){C.querySelectorAll("[data-vt-theme-btn]").forEach(i=>{i.classList.toggle("is-active",i.dataset.vtThemeBtn===y)}),C.querySelectorAll("[data-vt-lang-btn]").forEach(i=>{i.classList.toggle("is-active",i.dataset.vtLangBtn===s)})}async function a(i,f){if(window.csrfFetch)try{let x=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:i,value:f,index:1})});if(!x.ok)throw new Error(x.status);window.showToast&&window.showToast(`${i} = ${f}`,!0)}catch(x){console.warn("[admin-viewer-theme] force-mode update failed:",x),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:i}),!1)}}function t(){u(),b(),o(),e(),r(),c(),l(),n()}C.addEventListener("input",i=>{if(i.target.matches("[data-vt-color]")){let f=i.target.dataset.vtColor;F.test(i.target.value)&&(I[f]=i.target.value,w="custom",A(),t())}else if(i.target.matches("[data-vt-hex]")){let f=i.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(i.target.value)&&(I[f]=i.target.value,w="custom",A(),t())}else i.target.matches("[data-vt-font]")&&(I.font=i.target.value,A(),t())}),C.addEventListener("change",i=>{if(i.target.matches("[data-vt-logo-input]")){let f=i.target.files&&i.target.files[0];if(!f)return;if(f.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let x=new FileReader;x.onload=()=>{i.target.files?.[0]===f&&(I.logo=String(x.result||""),A(),t())},x.readAsDataURL(f)}}),C.addEventListener("click",async i=>{let f=i.target.closest("[data-vt-mode-btn]");if(f){I.mode=f.dataset.vtModeBtn,w="custom",A(),t();return}let x=i.target.closest("[data-vt-theme-btn]");if(x){y=x.dataset.vtThemeBtn,n(),a("ViewerThemeMode",y);return}let E=i.target.closest("[data-vt-lang-btn]");if(E){s=E.dataset.vtLangBtn,n(),a("ViewerLangMode",s);return}let S=i.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(S){if($)return;let R=S.hasAttribute("data-vt-logo-publish");if(!R&&I.logo){I.logo=null,C.querySelector("[data-vt-logo-input]").value="",A(),t();return}$=!0,e();try{let j={method:R?"POST":"DELETE"};if(R){let[M,q]=I.logo.split(","),J=M.slice(5,M.indexOf(";")),ne=Uint8Array.from(atob(q),oe=>oe.charCodeAt(0));j.body=new FormData,j.body.append("logo",new Blob([ne],{type:J}),"logo")}let O=await window.csrfFetch("/admin/logo",j),K=await O.json();if(!O.ok)throw new Error(K.error||ServerI18n.t("updateFailed"));h=R?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=R,I.logo=null,C.querySelector("[data-vt-logo-input]").value="",A(),window.showToast(ServerI18n.t(R?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(j){window.showToast(j.message||ServerI18n.t("updateFailed"),!1)}finally{$=!1,t()}return}let _=i.target.closest("[data-vt-device-btn]");if(_){C.querySelectorAll("[data-vt-device-btn]").forEach(R=>R.classList.toggle("is-active",R===_)),C.querySelector("[data-vt-frame]").dataset.device=_.dataset.vtDeviceBtn;return}let V=i.target.closest("[data-vt-action]");V&&V.dataset.vtAction==="reset"&&(I={...p[0],logo:null},w="default",A(),t())}),t()}document.addEventListener("click",function(C){let I=C.target.closest("[data-vt-jump]");if(!I)return;let h=I.dataset.vtJump;if(h){C.preventDefault();try{location.hash="#/"+h}catch{}}});function N(){let C=document.getElementById("settings-grid");if(!C||document.getElementById(m))return;C.insertAdjacentHTML("beforeend",T());let I=document.getElementById(m);I&&P(I)}document.addEventListener("admin-route-mount",({detail:C})=>{C.route==="viewer"&&N()})})()});var Mt=Se(()=>{(function(){"use strict";let m="sec-system-overview";function v(){return`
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
          ${[{id:"uptime",label:ServerI18n.t("sohMetricUptime")},{id:"conn",label:ServerI18n.t("sohMetricConnected")},{id:"ram",label:ServerI18n.t("sohMetricMemory")},{id:"ver",label:ServerI18n.t("sohMetricVersion")}].map(N=>`
            <div class="admin-soh-kpi" data-m="${N.id}">
              <div class="admin-soh-kpi__label">${N.label}</div>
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
      </div>`}function p(N){let C=Math.floor(N/86400),I=Math.floor(N%86400/3600),h=Math.floor(N%3600/60);return C>0?`${C}d ${String(I).padStart(2,"0")}h ${String(h).padStart(2,"0")}m`:I>0?`${I}h ${String(h).padStart(2,"0")}m`:`${h}m ${String(N%60).padStart(2,"0")}s`}function T(N,C,I){let h=document.querySelector(`[data-m="${N}"]`);if(!h)return;let $=h.querySelector("[data-m-v]");$&&($.textContent=C);let w=h.querySelector("[data-m-sub]");w&&(w.textContent=I||"")}function F(N){let C=document.querySelector("[data-soh-banner-dot]"),I=document.querySelector("[data-soh-banner-title]"),h=document.querySelector("[data-soh-chip]"),w=!(N.queue_size!=null&&N.queue_capacity!=null&&N.queue_size>=N.queue_capacity);h&&h.classList.toggle("is-warn",!w),C&&C.classList.toggle("is-warn",!w),I&&(I.textContent=w?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function L(){(async()=>{try{let I=await window.csrfFetch("/admin/metrics");if(!I.ok)return;let h=await I.json(),$=u=>Array.isArray(u)&&u.length?u[u.length-1]:null,w=h.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-h.server_started_at)):0;T("uptime",w>0?p(w):"\u2014","");let A=null;try{let u=await fetch("/admin/audience/stats",{credentials:"same-origin"});u.ok&&(A=(await u.json()).total_live)}catch{}let D=h.ws_clients??0;T("conn",String(D+(A||0)),A==null?ServerI18n.t("sohConnOverlaysOnly",{n:D}):ServerI18n.t("sohConnBreakdown",{overlays:D,viewers:A}));let W=$(h.mem_series||[]),k=h.mem_total_mb?(h.mem_total_mb/1024).toFixed(0):null;T("ram",W!=null?`${Number(W).toFixed(0)}%`:"\u2014",k?ServerI18n.t("sohMemorySub",{total:k}):"");let g=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";T("ver",`v${g}`,ServerI18n.t("sohVersionSub")),F(h)}catch{}})();let N=document.getElementById(m);if(!N)return;let C=()=>{let I=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";N.querySelectorAll("[data-soh-mode]").forEach(h=>{let $=h.dataset.sohMode===I;h.classList.toggle("is-active",$),h.setAttribute("aria-pressed",$?"true":"false")})};C(),document.addEventListener("admin:theme-mode",C),N.addEventListener("click",function(I){let h=I.target.closest("[data-soh-mode]");if(h){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(h.dataset.sohMode),C();return}let $=I.target.closest("[data-soh-action]");if(!(!$||$.disabled)){if($.dataset.sohAction==="copy-url"){let w=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(w);return}if($.dataset.sohAction==="show-qr"){let w=N.querySelector("[data-soh-qr]");if(!w)return;if(!w.hidden){w.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then(A=>A.ok?A.json():Promise.reject(A)).then(A=>{G(N,A),w.innerHTML=A.svg,w.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),B(N)}function G(N,C){let I=N.querySelector("#sysoPublicUrl"),h=N.querySelector("[data-soh-urlwarn]");I&&C&&C.url&&(I.textContent=C.url),h&&(h.hidden=!(C&&C.source==="unavailable"),h.textContent=C&&C.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:C.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function B(N){fetch("/admin/qr/public",{credentials:"same-origin"}).then(C=>C.ok?C.json():null).then(C=>{C&&G(N,C)}).catch(()=>{})}function P(){let N=document.getElementById("settings-grid");!N||document.getElementById(m)||(N.insertAdjacentHTML("beforeend",v()),window.ServerI18n.bindLanguageSelector(),L())}document.addEventListener("admin-route-applied",({detail:N})=>{N.route==="system"&&N.leaf==="overview"&&P()})})()});var Nt=Se(()=>{(function(){"use strict";let m="sec-polls",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(L){return String(L).replace(/[&<>"']/g,function(G){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[G]})};function p(){return`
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
  `}function T(){let L=document.getElementById("sec-polls");if(!L)return;let G=L.querySelector("[data-poll-queue]"),B=L.querySelector("[data-poll-editor]"),P=L.querySelector("[data-poll-view-builder]"),N=L.querySelector("[data-poll-view-live]"),C=L.querySelector("[data-poll-view-results]"),I="danmu.adminPollQueue.v2";function h(){return"q_"+Math.random().toString(36).slice(2,8)}function $(){return"o_"+Math.random().toString(36).slice(2,6)}function w(X){return{id:$(),label:""}}function A(){return{id:h(),text:"",timer:90,image_url:"",server_q_id:"",options:[w("A"),w("B")]}}let D=null,W="builder",k=null,g=0,u=!1,b="danmu.poll.autoAdvance";function o(X){u=X;try{X?sessionStorage.setItem(b,n.pollId):sessionStorage.removeItem(b)}catch{}}let e=!1,r=null,c=[];try{let X=localStorage.getItem(I);if(X){let ee=JSON.parse(X);Array.isArray(ee)?c=ee:ee&&Array.isArray(ee.queue)&&(c=ee.queue)}}catch{}(!Array.isArray(c)||c.length===0)&&(c=[A()]),c.forEach(X=>{typeof X.image_url!="string"&&(X.image_url=""),typeof X.server_q_id!="string"&&(X.server_q_id="")});let l=c[0].id,d="manual",y=null,s=null,n={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function a(){try{localStorage.setItem(I,JSON.stringify({queue:c,activeId:l,mode:d}))}catch{}}function t(X){return c.find(ee=>ee.id===X)}function i(X,ee){let re=t(X);re&&Object.assign(re,ee)}function f(X,ee,re){let le=X.slice(),[ce]=le.splice(ee,1);return le.splice(re,0,ce),le}function x(){G.innerHTML="",c.forEach((X,ee)=>{let re=document.createElement("div");re.className="admin-poll-qrow",X.id===l&&re.classList.add("is-active");let le=n.active&&n.currentIndex===ee;le&&re.classList.add("is-running"),re.dataset.qid=X.id,re.draggable=!0;let ce=!!X.image_url;re.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${ee+1}</span>
            <div class="info">
              <div class="text">${v(X.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:X.options.length})} \xB7 ${X.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):X.timer+"s"} \xB7 ${ce?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${le?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":X.id===l?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,G.appendChild(re)})}function E(){let X=t(l)||c[0];if(!X){B.innerHTML="";return}let ee=c.indexOf(X);B.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${ee+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:ee+1})}</span>
            </div>
            <span class="progress">Q${ee+1} / ${c.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${v(X.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${X.image_url?`
              <img class="admin-poll-q-image-thumb" src="${v(X.image_url)}" alt="" />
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
            ${X.options.map((re,le)=>`
              <div class="admin-poll-opt" data-oid="${re.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+le)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${re.id}" value="${v(re.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+le)})}" maxlength="100" />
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
        `}function S(){D&&D.active?W="live":k?W="results":W="builder",L.dataset.pollView=W;let X=L.querySelector("#pollStatusDisplay");X&&(X.hidden=W!=="builder"),P.hidden=W!=="builder",N.hidden=W!=="live",C.hidden=W!=="results",x(),E(),ne(),W==="live"?O():W==="results"&&M(),W==="live"?_():V()}function _(){r||(r=setInterval(()=>{W!=="live"||!D||!D.active||K()},1e3))}function V(){r&&(clearInterval(r),r=null)}function R(X,ee){if(!X||!X.time_limit_seconds)return null;if(!ee)return X.time_limit_seconds;let re=Date.now()/1e3-ee;return Math.max(0,Math.ceil(X.time_limit_seconds-Math.max(0,re)))}function j(X){if(X==null)return"\u221E";let ee=String(Math.floor(X/60)).padStart(2,"0"),re=String(X%60).padStart(2,"0");return`${ee}:${re}`}function O(){if(!D||!D.questions||D.questions.length===0){N.innerHTML="";return}let X=D.current_index>=0?D.current_index:0,ee=D.questions.length,re=D.questions[X],le=R(re,D.question_started_at??D.started_at),ce=re.time_limit_seconds||0,fe=ce>0&&le!=null?Math.max(0,Math.min(1,le/ce)):1,$e=ce>0&&le!=null&&le<=Math.max(5,ce*.15),te=re.options.reduce((he,xe)=>he+(xe.count||0),0),U=[...re.options].sort((he,xe)=>(xe.count||0)-(he.count||0)),z=U[0]?U[0].count:0,Z=D.questions[X+1],ae=110,se=ae/2-6,pe=2*Math.PI*se,de=pe*fe;N.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${v((D.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${X+1}</strong>`,total:ee})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${ae} ${ae}" width="56" height="56">
                      <circle cx="${ae/2}" cy="${ae/2}" r="${se}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${ae/2}" cy="${ae/2}" r="${se}" fill="none"
                        stroke="${$e?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${de} ${pe}" stroke-linecap="round"
                        transform="rotate(-90 ${ae/2} ${ae/2})"
                        style="filter: drop-shadow(0 0 4px ${$e?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${$e?"is-low":""}" data-live-mmss>${le==null?ServerI18n.t("pollBuilderNoTimeLimit"):j(le)}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${v(re.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${U.map(he=>{let xe=te>0?he.count/te*100:0,ge=(he.count||0)>0&&he.count===z;return`
                    <div class="admin-polls-live-bar ${ge?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${v(he.key)}</span>
                        <span class="lbl">${v(he.text||"")}</span>
                        ${ge?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${xe.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:he.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${xe.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${te}</strong>`})}</span>
                ${Z?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${v(Z.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${X>=ee-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${X+1}/${ee}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${D.questions.map((he,xe)=>{let ge=xe<X?"done":xe===X?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${ge}">
                        <span class="idx">${ge==="done"?"\u2713":xe+1}</span>
                        <span class="t">${v(he.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${ge==="active"?'<span class="dot"></span>':""}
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
        `}function K(){if(!D||!D.active)return;let X=D.current_index>=0?D.current_index:0,ee=D.questions[X];if(!ee)return;let re=R(ee,D.question_started_at??D.started_at),le=ee.time_limit_seconds||0,ce=N.querySelector("[data-live-mmss]"),fe=N.querySelector("[data-live-ring]");if(ce&&(ce.textContent=re==null?ServerI18n.t("pollBuilderNoTimeLimit"):j(re),ce.classList.toggle("is-low",le>0&&re!=null&&re<=Math.max(5,le*.15))),fe&&le>0&&re!=null){let $e=+fe.getAttribute("r"),te=2*Math.PI*$e,U=Math.max(0,Math.min(1,re/le));fe.setAttribute("stroke-dasharray",`${te*U} ${te}`);let z=re<=Math.max(5,le*.15);fe.setAttribute("stroke",z?"var(--hud-crimson)":"var(--color-primary)")}u&&le>0&&re===0&&(X>=D.questions.length-1?Ee():_e())}function M(){let X=k;if(!X||!X.questions||X.questions.length===0){C.innerHTML="";return}let ee=X.questions.length,re=Math.max(0,Math.min(g,ee-1)),le=X.questions[re],ce=le.options.reduce((de,he)=>de+(he.count||0),0),fe=[...le.options].sort((de,he)=>(he.count||0)-(de.count||0)),$e=fe[0]||{key:"-",text:"\u2014",count:0},te=fe.filter(de=>de.count>0&&de.count===$e.count),U=fe[1],z=ce>0?$e.count/ce*100:0,Z=U?Math.max(0,$e.count-U.count):$e.count,ae=X.started_at||0,se=X.ended_at||Date.now()/1e3,pe=Math.max(0,Math.round(se-ae));C.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${ee>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${X.questions.map((de,he)=>`
                    <button type="button" aria-pressed="${he===re}" class="${he===re?"is-active":""}" data-results-tab="${he}">
                      Q${he+1}<span class="t">${v((de.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${re+1}/${ee} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:j(pe),n:ce})}</span>
                </div>
                <div class="text">${v(le.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${te.length===1?`<div class="badge">${v($e.key)}</div>
                <div class="info">
                  <div class="lbl">${v($e.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:$e.count})} \xB7 ${z.toFixed(1)}% ${U?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:Z}):""}</div>
                </div>
                <div class="pct">${z.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(te.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${te.length?`<div class="sub">${te.map(de=>v(de.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:ce})}</span>
                </div>
                ${fe.map(de=>{let he=ce>0?de.count/ce*100:0,xe=te.includes(de),ge=fe.findIndex(Fe=>Fe.count===de.count)+1;return`
                    <div class="admin-polls-results-bar ${xe?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${ce?"#"+ge:"\u2014"}</span>
                        <span class="tag">${v(de.key)}</span>
                        <span class="lbl">${v(de.text||"")}</span>
                        <span class="pct">${he.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:de.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${he.toFixed(1)}%"></div></div>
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
                  <span class="big">${ce}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:le.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${le.time_limit_seconds?j(le.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${X.started_at?new Date(X.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${X.ended_at?new Date(X.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${j(pe)}</span></div>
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
        `}function q(X){let ee=[["question_index","question","option_key","option_text","count","percentage"]];return X.questions.forEach((re,le)=>{let ce=re.options.reduce((fe,$e)=>fe+($e.count||0),0);re.options.forEach(fe=>{let $e=ce>0?(fe.count/ce*100).toFixed(1):"0";ee.push([le+1,re.text,fe.key,fe.text,fe.count,$e])})}),ee.map(re=>re.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function J(X,ee,re){let le=new Blob([re],{type:ee}),ce=document.createElement("a");ce.href=URL.createObjectURL(le),ce.download=X,document.body.appendChild(ce),ce.click(),setTimeout(()=>{URL.revokeObjectURL(ce.href),ce.remove()},0)}L.addEventListener("click",X=>{let ee=X.target.closest("[data-live-action]");if(ee){let fe=ee.dataset.liveAction;fe==="advance"?_e():fe==="end"?Ee():fe==="pause"&&(o(!1),O());return}let re=X.target.closest("[data-live-toggle]");if(re){o(!u),re.classList.toggle("is-on",u),re.setAttribute("aria-checked",String(u));return}let le=X.target.closest("[data-results-tab]");if(le){g=+le.dataset.resultsTab||0,M(),C.querySelector(`[data-results-tab="${g}"]`)?.focus({preventScroll:!0});return}let ce=X.target.closest("[data-results-action]");if(ce){let fe=ce.dataset.resultsAction,$e=k;if(!$e)return;if(fe==="copy"){let te=$e.questions.map((U,z)=>{let Z=U.options.reduce((se,pe)=>se+(pe.count||0),0),ae=U.options.map(se=>{let pe=Z>0?(se.count/Z*100).toFixed(1):"0.0";return`  ${se.key}. ${se.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:se.count})} (${pe}%)`});return`Q${z+1}: ${U.text}
${ae.join(`
`)}`}).join(`

`);(navigator.clipboard?.writeText(te)||Promise.resolve()).then(()=>showToast&&showToast(ServerI18n.t("pollBuilderToastResultsCopied"),!0)).catch(()=>showToast&&showToast(ServerI18n.t("pollBuilderToastCopyFailed"),!1))}else fe==="csv"?J(`poll_${($e.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",q($e)):fe==="json"?J(`poll_${($e.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify($e,null,2)):fe==="reset"&&(k=null,g=0,S());return}}),G.addEventListener("dragstart",X=>{let ee=X.target.closest(".admin-poll-qrow");ee&&(y=ee.dataset.qid,ee.classList.add("is-dragging"))}),G.addEventListener("dragend",X=>{let ee=X.target.closest(".admin-poll-qrow");ee&&ee.classList.remove("is-dragging"),y=null,G.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over"))}),G.addEventListener("dragover",X=>{X.preventDefault();let ee=X.target.closest(".admin-poll-qrow");!ee||!y||ee.dataset.qid===y||(G.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),ee.classList.add("is-drag-over"))}),G.addEventListener("drop",X=>{X.preventDefault();let ee=X.target.closest(".admin-poll-qrow");if(!ee||!y)return;let re=c.findIndex(ce=>ce.id===y),le=c.findIndex(ce=>ce.id===ee.dataset.qid);re<0||le<0||re===le||(c=f(c,re,le),a(),S())}),G.addEventListener("click",X=>{let ee=X.target.closest(".admin-poll-qrow");ee&&(l=ee.dataset.qid,a(),S())}),B.addEventListener("input",X=>{let ee=t(l);if(ee){if(X.target.matches("[data-ed-text]")){ee.text=X.target.value,a(),x();return}if(X.target.matches("[data-ed-opt-text]")){let re=X.target.dataset.edOptText,le=ee.options.find(ce=>ce.id===re);le&&(le.label=X.target.value,a(),x())}}}),B.addEventListener("change",X=>{let ee=t(l);ee&&X.target.matches("[data-ed-timer]")&&(ee.timer=+X.target.value,a(),x())}),B.addEventListener("click",async X=>{let ee=t(l);if(!ee)return;let re=X.target.closest("[data-ed-opt-remove]");if(re){let ce=re.dataset.edOptRemove;ee.options.length>2&&(ee.options=ee.options.filter(fe=>fe.id!==ce),a(),E(),x());return}if(X.target.closest("[data-ed-opt-add]")){ee.options.length<6&&(ee.options.push(w()),a(),E(),x());return}let le=X.target.closest("[data-ed-action]");if(le)if(le.dataset.edAction==="remove-q"){if(c.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let fe=c.findIndex($e=>$e.id===l);c=c.filter($e=>$e.id!==l),l=c[Math.min(fe,c.length-1)].id,a(),S()}}else if(le.dataset.edAction==="upload-q-image"){let ce=B.querySelector("[data-ed-q-image-input]");ce&&ce.click()}else le.dataset.edAction==="remove-q-image"&&(ee.image_url="",a(),E(),x())}),B.addEventListener("change",async X=>{if(!X.target.matches("[data-ed-q-image-input]"))return;let ee=X.target.files&&X.target.files[0];if(!ee)return;let re=t(l);if(!re)return;if(!n.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),X.target.value="";return}if(!re.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),X.target.value="";return}if(ee.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),X.target.value="";return}let le=new FormData;le.append("file",ee);try{let ce=await csrfFetch(`/admin/poll/${encodeURIComponent(n.pollId)}/upload-image/${encodeURIComponent(re.server_q_id)}`,{method:"POST",body:le}),fe=await ce.json().catch(()=>({}));if(!ce.ok)throw new Error(fe.error||"upload failed");re.image_url=fe.image_url,a(),E(),x(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(ce){showToast&&showToast(String(ce.message||ce),!1)}finally{X.target.value=""}}),B.addEventListener("dragstart",X=>{let ee=X.target.closest(".admin-poll-opt");ee&&(s=ee.dataset.oid,ee.classList.add("is-dragging"))}),B.addEventListener("dragend",X=>{B.querySelectorAll(".is-dragging, .is-drag-over").forEach(ee=>ee.classList.remove("is-dragging","is-drag-over")),s=null}),B.addEventListener("dragover",X=>{let ee=X.target.closest(".admin-poll-opt");!ee||!s||ee.dataset.oid===s||(X.preventDefault(),B.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),ee.classList.add("is-drag-over"))}),B.addEventListener("drop",X=>{X.preventDefault();let ee=X.target.closest(".admin-poll-opt"),re=t(l);if(!ee||!s||!re)return;let le=re.options.findIndex(fe=>fe.id===s),ce=re.options.findIndex(fe=>fe.id===ee.dataset.oid);le<0||ce<0||le===ce||(re.options=f(re.options,le,ce),a(),E())}),L.addEventListener("click",X=>{if(X.target.closest("[data-poll-action='add']")){let fe=A();c.push(fe),l=fe.id,a(),S();return}let re=X.target.closest("[data-poll-template]");if(re){let fe=A(),$e=re.dataset.pollTemplate,te=["A","B","C","D","E"],U=z=>z.map((Z,ae)=>{let se=w(te[ae]);return se.label=Z,se});$e==="yesno"?(fe.text="",fe.options=U([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):$e==="stars"?(fe.timer=60,fe.options=U(["1","2","3","4","5"])):$e==="four"&&(fe.options=U(["","","",""])),c.push(fe),l=fe.id,a(),S();return}let le=X.target.closest("[data-poll-mode]");le&&(d=le.dataset.pollMode,L.querySelectorAll("[data-poll-mode]").forEach(fe=>fe.classList.toggle("is-active",fe===le)),a());let ce=X.target.closest("[data-poll-session-action]");if(ce){let fe=ce.dataset.pollSessionAction;fe==="start"?Te():fe==="advance"?_e():fe==="end"&&Ee()}});function ne(){let X=L.querySelector("[data-poll-session]");if(!X)return;let ee=X.querySelector("[data-poll-session-status]"),re=X.querySelector("[data-poll-session-action='start']"),le=X.querySelector("[data-poll-session-action='advance']"),ce=X.querySelector("[data-poll-session-action='end']");if(!n.pollId||!n.active){ee.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,re.hidden=!1,le.hidden=!0,ce.hidden=!0;return}let fe=D?.questions.length??c.length,$e=n.currentIndex+1,te=n.currentIndex>=fe-1;ee.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${$e} / ${fe}</span>`,re.hidden=!0,le.hidden=te,ce.hidden=!1}function oe(X,ee){n.pollId=X.poll_id,n.active=!0,n.currentIndex=X.current_index,D=X,k=null,o(ee),S(),ye()}L.addEventListener("admin-poll-active",({detail:X})=>{if(e||n.active||k||!X.poll_id||!X.questions?.[X.current_index])return;let ee=!1;try{ee=sessionStorage.getItem(b)===X.poll_id}catch{}oe(X,ee)});function be(X){return csrfFetch("/admin/poll/"+X,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:n.pollId})})}async function Te(){if(!e){e=!0;try{let X=c.map(($e,te)=>{let U=($e.text||"").trim(),z=$e.options.map(Z=>(Z.label||"").trim()).filter(Boolean);if(!U)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:te+1}));if(z.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:te+1}));return{text:U,options:z,time_limit_seconds:$e.timer&&$e.timer>0?$e.timer:null}});if(!X.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let ee=(()=>{let $e=c.map(te=>Number(te.timer)||0).filter(te=>te>0);return $e.length?Math.round($e.reduce((te,U)=>te+U,0)/$e.length):null})(),re=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:X,mode:d||"manual",default_duration_s:ee})}),le=await re.json().catch(()=>({}));if(!re.ok)throw new Error(le.error||ServerI18n.t("pollBuilderErrCreateFailed"));n.pollId=le.poll_id,(le.questions||[]).forEach(($e,te)=>{c[te]&&(c[te].server_q_id=$e.id)}),a();let ce=await be("start"),fe=await ce.json().catch(()=>({}));if(!ce.ok)throw new Error(fe.error||ServerI18n.t("pollBuilderErrStartFailed"));oe(fe,fe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{e=!1}}}async function _e(){if(!e){e=!0;try{let X=await be("advance"),ee=await X.json().catch(()=>({}));if(!X.ok)throw new Error(ee.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));n.currentIndex=ee.current_index,n.active=!!ee.active,D=ee,S(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:n.currentIndex+1}),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{e=!1}}}async function Ee(){if(!e){e=!0;try{let X=await be("end"),ee=await X.json();if(!X.ok)throw new Error(ee.error||ServerI18n.t("pollBuilderErrEndFailed"));ee.questions&&(k=ee,g=Math.max(0,ee.current_index??0)),o(!1),n.active=!1,n.pollId="",n.currentIndex=-1,D=null,n.statusTimer&&(clearInterval(n.statusTimer),n.statusTimer=null),S(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(X){showToast&&showToast(String(X.message||X),!1)}finally{e=!1}}}function ye(){n.statusTimer&&clearInterval(n.statusTimer),n.statusTimer=setInterval(async()=>{if(n.pollId)try{let X=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!X.ok)return;let ee=await X.json();if(!n.active||e)return;if(ee.state==="idle"){clearInterval(n.statusTimer),n.statusTimer=null,o(!1),n.active=!1,n.pollId="",n.currentIndex=-1,D=null,S();return}if(ee.poll_id!==n.pollId||ee.current_index<n.currentIndex)return;n.active=!!ee.active,n.currentIndex=ee.current_index??-1;let re=D,le=!!re?.active;if(D=ee,ee.active||(o(!1),clearInterval(n.statusTimer),n.statusTimer=null,le&&ee.questions&&!k&&(k=ee,g=ee.current_index>=0?ee.current_index:0),D=null),W==="live"&&ee.active){if(re?.current_index===ee.current_index&&re?.total_votes===ee.total_votes)return;let ce=N.contains(document.activeElement)?document.activeElement:null;O(),ce?.dataset.liveToggle&&N.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),ce?.dataset.liveAction&&N.querySelector(`[data-live-action="${ce.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else S()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{n.statusTimer&&(clearInterval(n.statusTimer),n.statusTimer=null),V()}),S(),document.dispatchEvent(new Event("admin-poll-ready"))}function F(){let L=document.getElementById("settings-grid");!L||document.getElementById(m)||(L.insertAdjacentHTML("beforeend",p()),document.getElementById(m)&&T())}document.addEventListener("admin-panel-rendered",F),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&F()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()})})()});var Pt=Se(()=>{(function(){"use strict";let T="sec-live-feed",F={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},L=[],G=[],B=!1,P="",N="all",C=0,I=0,h=null,$=null,w=null;function A(te){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(te):String(te??"").replace(/[&<>"']/g,function(U){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[U]})}function D(te,U){return te?te.length>U?te.slice(0,U)+"\u2026":te:""}function W(te){let U=new Date(te),z=Z=>String(Z).padStart(2,"0");return`${z(U.getHours())}:${z(U.getMinutes())}:${z(U.getSeconds())}`}function k(te){if(!P)return!0;let U=P.toLowerCase(),z=te.data;return z.text&&z.text.toLowerCase().includes(U)||z.nickname&&z.nickname.toLowerCase().includes(U)||z.fingerprint&&z.fingerprint.toLowerCase().includes(U)||z.layout&&z.layout.toLowerCase().includes(U)}function g(te){return N==="muted"?!!te.muted:!0}function u(){N="all",document.querySelectorAll(".admin-live-feed-tab").forEach(te=>te.classList.toggle("is-active",te.dataset.tab==="all"))}function b(){P="",w&&(w.value=""),u()}function o(te,U){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let Z;return te==="paused"?Z=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:U||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):te==="no-result"?Z=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:U||ServerI18n.t("lfNoMatchDesc")}):Z=window.AdminEmpty.render("messages"),Z.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),Z.setAttribute("data-empty-kind","live-feed"),Z}let z=document.createElement("div");return z.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",z.setAttribute("data-empty-kind","live-feed"),z.innerHTML=`<div class="admin-proto-placeholder-title">${A(te)}</div><div class="admin-proto-placeholder-body">${A(U||"")}</div>`,z}function e(te){let U=te.data,z=document.createElement("div");z.className="admin-live-feed-row"+(te.muted?" is-muted":""),z.dataset.id=te.id,z.tabIndex=-1;let Z=document.createElement("span");if(Z.className="admin-live-feed-time",Z.textContent=W(te.ts),z.appendChild(Z),(U.layout||"scroll").toLowerCase()!=="scroll"){let ge=document.createElement("span");ge.className="admin-ui-chip admin-live-feed-tag",ge.textContent=U.layout,z.appendChild(ge)}let se=F[U.integration];if(se){let ge=document.createElement("span");ge.className="admin-ui-chip admin-live-feed-tag",ge.textContent=se,z.appendChild(ge)}let pe=document.createElement("span");pe.className="admin-live-feed-text",pe.textContent=D(U.text||"",80),pe.title=U.text||"",z.appendChild(pe);let de=document.createElement("span");de.className="admin-live-feed-identity",window.AdminIdentity&&de.appendChild(AdminIdentity.render({nickname:U.nickname||"",fp:"",onNicknameClick:function(ge){!ge||!w||(w.value=ge,w.dispatchEvent(new Event("input",{bubbles:!0})),w.focus())}})),z.appendChild(de);let he=document.createElement("span");if(he.className="admin-live-feed-actions is-hover-reveal",U.message_id){let ge=document.createElement("button");ge.type="button",ge.className="admin-ui-chip admin-live-feed-action",ge.textContent=ServerI18n.t("lfRecallBtn"),ge.title=ServerI18n.t("lfRecallTitle"),ge.addEventListener("click",Fe=>{Fe.stopPropagation(),c(te)}),he.appendChild(ge)}let xe=document.createElement("button");if(xe.type="button",xe.className="admin-ui-chip is-danger admin-live-feed-action",xe.textContent=ServerI18n.t("blockKeywordBtn"),xe.title=ServerI18n.t("blockKeywordTitle"),xe.addEventListener("click",ge=>{ge.stopPropagation(),l("keyword",U.text,te.id)}),he.appendChild(xe),U.fingerprint){let ge=document.createElement("button");ge.type="button",ge.className="admin-ui-chip is-warn admin-live-feed-action",ge.textContent=ServerI18n.t("blockFpBtn"),ge.title=ServerI18n.t("blockFpTitle").replace("{fp}",U.fingerprint),ge.addEventListener("click",Fe=>{Fe.stopPropagation(),l("fingerprint",U.fingerprint,te.id)}),he.appendChild(ge)}return z.appendChild(he),z.classList.add("is-clickable"),z.addEventListener("click",ge=>{ge.target.closest(".admin-live-feed-actions")||r(te)}),z.addEventListener("keydown",ge=>{ge.key!=="Enter"||ge.target.closest("button")||(ge.preventDefault(),r(te))}),z}function r(te){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(te)}async function c(te){let U=te&&te.data&&te.data.message_id;if(!U)return;let z=await window.AdminModeration.recall(U);if(!z.ok){console.error("[LiveFeed] Recall failed:",z.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}te.recalled=!0;let Z=d(te.id);Z&&Z.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function l(te,U,z){if(!(!U||!await(te==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,U))){if(z){let se=L.find(pe=>pe.id===z);se&&(se.muted=!0)}else L.forEach(se=>{te==="keyword"&&se.data.text===U&&(se.muted=!0),te==="fingerprint"&&se.data.fingerprint===U&&(se.muted=!0)});n()}}function d(te){if(!h||!te)return null;let U=h.children;for(let z=0;z<U.length;z++)if(U[z].dataset&&U[z].dataset.id===te)return U[z];return null}function y(){let te=document.activeElement,U=te&&te.closest?te.closest(".admin-live-feed-row"):null;return U?U.dataset.id:null}function s(te){if(!te)return;let U=d(te);U&&document.activeElement!==U&&U.focus({preventScroll:!0})}function n(){if(!h)return;let te=y(),U=document.createDocumentFragment(),z=L.filter(Z=>k(Z)&&g(Z));for(let Z=z.length-1;Z>=0;Z--)U.appendChild(e(z[Z]));if(h.textContent="",U.childNodes.length===0){let Z=B?o("paused"):L.length===0?o("empty"):o("no-result");h.appendChild(Z)}else h.appendChild(U);i(),s(te)}function a(te){if(!h||!k(te)||!g(te))return null;let U=h.querySelector("[data-empty-kind='live-feed']");U&&U.remove();let z=h.scrollTop<=8,Z=e(te);if(z)h.insertBefore(Z,h.firstChild);else{let ae=h.scrollHeight;h.insertBefore(Z,h.firstChild),h.scrollTop+=h.scrollHeight-ae,I+=1}return Z}function t(){let te=L.length-200;if(te<=0)return;L.splice(0,te).forEach(z=>{let Z=d(z.id);Z&&Z.remove()})}function i(){S(),_(),x()}function f(te,U){let z={ts:typeof U=="number"&&U>0?U*1e3:Date.now(),data:te,id:te&&te.message_id?"m"+te.message_id:"e"+ ++C};if(te&&te.status==="blocked"&&(z.muted=!0),B){G.push(z),_(),x();return}L.push(z),a(z),t(),i()}function x(){let te=document.querySelector("[data-lf-jump]"),U=document.querySelector("[data-lf-jump-n]");if(!te||!U)return;let z=G.length,Z=z>0?z:I;Z>0?(te.hidden=!1,U.textContent=String(Z)):te.hidden=!0}function E(){B&&V(),I=0,h&&(h.scrollTop=0),x()}function S(){let te=document.querySelector("[data-lf-state]");te&&(te.className=B?"ui-status is-warning":"ui-status is-success",te.textContent=B?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function _(){let te=document.getElementById(T)||document,U=(z,Z)=>{let ae=te.querySelector(z);ae&&(ae.textContent=String(Z))};U("[data-cnt-all]",L.length),U("[data-cnt-mut]",L.filter(z=>z.muted).length)}function V(){if(B=!B,h&&h.setAttribute("aria-live",B?"off":"polite"),$&&($.textContent=B?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),$.classList.toggle("is-primary",B),$.classList.toggle("is-ghost",!B)),B)_(),x();else{for(let te of G)L.push(te);G=[],L.length>200&&L.splice(0,L.length-200),I=0,n()}}function R(){let te=document.getElementById("settings-grid");if(!te)return!1;let U=`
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
      </div>`;return te.insertAdjacentHTML("beforeend",U),!0}let j=!1,O=null,K=0,M=1500,q=15e3,J=null,ne=!1;async function oe(){if(!ne){ne=!0;try{let te=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(K),{credentials:"same-origin"});if(!te.ok)return;let U=await te.json();if(Array.isArray(U.entries)){for(let z of U.entries)if(!(!z||!z.data)){if(typeof z.seq=="number"){if(z.seq<=K)continue;K=z.seq}f(z.data,z.ts)}}typeof U.next_since=="number"&&U.next_since>K&&(K=U.next_since)}catch{}finally{ne=!1}}}function be(){let te=document.getElementById("admin-mobile-nav-root");return te&&getComputedStyle(te).display!=="none"}let Te=null,_e=!1;async function Ee(){if(!(_e||document.hidden||!(J||be()))){_e=!0;try{let te=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!te.ok)return;let U=await te.json(),z=Array.isArray(U.pending)?U.pending.length:0,Z=document.querySelector("[data-mn-badge='pending']");Z&&(Z.textContent!==String(z)&&(Z.textContent=String(z)),Z.toggleAttribute("hidden",z===0));let ae=document.getElementById(T);if(!ae)return;let se=ae.querySelector("[data-cnt-q]");se&&se.textContent!==String(z)&&(se.textContent=String(z));let pe=ae.querySelector("[data-lf-pending-link]");pe&&pe.classList.toggle("has-pending",z>0)}catch{}finally{_e=!1}}}function ye(){if(j)return;j=!0;function te(){clearInterval(O),clearInterval(Te)}function U(){clearInterval(Te),!(document.hidden||!(J||be()))&&(Ee(),Te=setInterval(Ee,J?5e3:8e3))}function z(ae=!1){te(),!document.hidden&&((J||ae)&&oe(),O=setInterval(oe,J?M:q),U())}function Z(ae){if(J===ae)return;let se=J===null;J=ae,z(se)}document.addEventListener("admin-route-applied",({detail:ae})=>{Z(ae.route==="live"||ae.route==="dashboard")}),queueMicrotask(()=>{J===null&&Z(!0)}),document.addEventListener("visibilitychange",()=>z()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",U),window.addEventListener("beforeunload",te)}function X(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(T)&&R()&&(ee(),n())}function ee(){h=document.getElementById("liveFeedList"),$=document.getElementById("liveFeedPauseBtn"),w=document.getElementById("liveFeedSearch");let te=document.getElementById("liveFeedClearBtn"),U=document.querySelectorAll(".admin-live-feed-tab");$&&$.addEventListener("click",V),te&&te.addEventListener("click",()=>{L=[],G=[],I=0,n()});let z=document.querySelector("[data-lf-jump-btn]");if(z&&z.addEventListener("click",E),h&&h.addEventListener("scroll",()=>{h.scrollTop<=8&&I>0&&(I=0,x())},{passive:!0}),U.forEach(Z=>{Z.addEventListener("click",()=>{U.forEach(ae=>ae.classList.remove("is-active")),Z.classList.add("is-active"),N=Z.dataset.tab||"all",n()})}),w){let Z=null;w.addEventListener("input",()=>{clearTimeout(Z),Z=setTimeout(()=>{P=w.value.trim(),n()},200)})}ye()}function re(te){if(!("ontouchstart"in window))return;let U=0,z=0,Z=0,ae=null,se=null,pe=!1;function de(he){if(he.querySelector(".admin-live-feed-row__swipe-actions"))return;let xe=he.dataset.id,ge=L.find(Ue=>Ue.id===xe),Fe=!!(ge&&ge.data&&ge.data.message_id),De=document.createElement("div");De.className="admin-live-feed-row__swipe-actions",De.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Fe?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,De.addEventListener("click",function(Ue){let He=Ue.target.closest("[data-swipe-act]");if(!He||He.disabled)return;let je=he.dataset.id,Re=L.find(Ne=>Ne.id===je);if(!Re||!Re.data)return;let Ce=He.dataset.swipeAct;Ce==="ban"?Re.data.fingerprint&&l("fingerprint",Re.data.fingerprint,je):Ce==="recall"&&c(Re),he.classList.remove("is-swiped")}),he.appendChild(De)}te.addEventListener("touchstart",function(he){let xe=he.target.closest(".admin-live-feed-row");xe&&(he.target.closest(".admin-live-feed-row__swipe-actions")||(ae=xe,pe=!1,U=he.touches[0].clientX,z=he.touches[0].clientY,Z=0))},{passive:!0}),te.addEventListener("touchmove",function(he){if(!ae||pe)return;let xe=he.touches[0],ge=xe.clientX-U,Fe=xe.clientY-z;if(Math.abs(Fe)>Math.abs(ge)&&Math.abs(Fe)>12){pe=!0;return}if(Z=ge,ge<-10){de(ae),se=ae,ae.classList.add("is-swiping");let De=Math.max(-180,ge);ae.style.transform=`translateX(${De}px)`}else ge>10&&ae.classList.contains("is-swiped")&&(ae.style.transform="")},{passive:!0}),te.addEventListener("touchend",function(){ae&&(ae.classList.remove("is-swiping"),ae.style.transform="",Z<=-60?ae.classList.add("is-swiped"):ae.classList.remove("is-swiped"),ae=null,se=null,Z=0)},{passive:!0})}function le(){return h?Array.from(h.querySelectorAll(".admin-live-feed-row")):[]}function ce(){let te=le(),U=document.activeElement;for(let z of te)if(z===U||z.contains(U))return z;return null}function fe(te){let U=le();if(!U.length)return!1;let z=ce(),Z=z?U.indexOf(z)+te:te>0?0:U.length-1;return Z=Math.max(0,Math.min(U.length-1,Z)),U[Z].focus(),U[Z].scrollIntoView({block:"nearest"}),!0}function $e(te){let U=ce();if(!U)return!1;let z=L.find(ae=>ae.id===U.dataset.id);if(!z)return!1;let Z=te==="keyword"?z.data.text:z.data.fingerprint;return Z?(l(te,Z,z.id),!0):!1}window.AdminLiveFeed={getEntries:function(){return L.slice()},isVisible:function(){return!!(h&&h.offsetParent!==null)},isPaused:function(){return B},moveFocus:fe,blockFocused:$e,togglePause:function(){V()}},document.addEventListener("admin-panel-rendered",X),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",X):X()})()});var Rt=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var m=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:r})=>{if(r.route!=="system"||r.leaf!=="integrations")return;let c=document.getElementById("settings-grid");c&&!document.getElementById("sec-plugins")&&v(c)});function v(r){let c=`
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
      `;r.insertAdjacentHTML("beforeend",c);let l=document.querySelector("[data-console-filters]");l&&l.addEventListener("click",y=>{let s=y.target.closest("[data-console-filter]");s&&(l.querySelectorAll("[data-console-filter]").forEach(n=>n.classList.toggle("is-active",n===s)),F=s.dataset.consoleFilter,N())}),document.getElementById("pluginsReloadBtn").addEventListener("click",e);let d=document.getElementById("sec-plugins");d.addEventListener("toggle",()=>{d.open&&h()}),I()}let p=0,T=0,F="all",L=[],G=80;function B(r){let c=(r||"INFO").toUpperCase();return c==="ERROR"?"is-error":c==="WARN"?"is-warn":c==="DEBUG"?"is-debug":"is-info"}function P(r){let c=new Date(r*1e3),l=d=>String(d).padStart(2,"0");return`${l(c.getHours())}:${l(c.getMinutes())}:${l(c.getSeconds())}`}function N(){let r=document.getElementById("pluginsConsoleBody");if(!r)return;let c=F==="all"?L:L.filter(l=>(l.level||"INFO").toUpperCase()===F);if(c.length===0){let l=F==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${F} lines yet \xB7 waiting\u2026`;r.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${l}</span>
          </div>`;return}r.innerHTML=c.map(l=>{let d=P(l.ts),y=(l.msg||"").replace(/[<>&"]/g,a=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[a]),s=(l.plugin||"\u2014").replace(/[<>&"]/g,a=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[a]),n=(l.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${d}</span>
          <span class="lv ${B(l.level)}">${n}</span>
          <span class="plg">${s}</span>
          <span class="msg">${y}</span>
        </div>`}).join("")}async function C(){try{let r=await fetch(`/admin/plugins/console?since=${p}`,{credentials:"same-origin"});if(!r.ok)return;let c=await r.json();if(!Array.isArray(c.events)||c.events.length===0)return;for(L.unshift(...c.events);L.length>G;)L.pop();p=c.latest_seq||p,N()}catch{}}function I(){T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:C}))}async function h(){let r=document.getElementById("pluginsList");if(r)try{let c=await csrfFetch("/admin/plugins/list");if(!c.ok)throw new Error(`HTTP ${c.status}`);let l=await c.json(),d=l.plugins||[];if($(l.upload_allowed!==!1),d.length===0){r.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",w([]);return}r.innerHTML=d.map(A).join(""),b(r),w(d)}catch(c){console.error("Failed to load plugins:",c),r.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function $(r){let c=document.getElementById("pluginsUploadBtn");c&&(c.disabled=!r,c.toggleAttribute("data-upload-disabled",!r),c.textContent=ServerI18n.t(r?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),r?c.removeAttribute("title"):c.title="ALLOW_PLUGIN_UPLOAD")}function w(r){let c=r.length,l=r.filter(a=>a.enabled).length,d=c-l,y=r.map(a=>a.priority).filter(a=>typeof a=="number"),s=y.length?Math.round(y.reduce((a,t)=>a+t,0)/y.length):null,n=(a,t)=>{document.querySelectorAll(`[data-plugins-stat="${a}"]`).forEach(i=>{i.textContent=t})};n("loaded",c),n("running",l),n("paused",d),n("priority",s??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(a=>{a.textContent=c})}function A(r){let{name:c,version:l,description:d,priority:y,enabled:s,is_user:n,file:a}=r,t=`plugin-toggle-${c}`,i=k(y),f=u(y),x=W(r),E=n&&a?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${m(a)}"
            data-plugin-name="${m(c)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${m(c)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${m(c)}">
          <span class="admin-plugins-dot ${s?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${m(c)}</div>
            ${d?`<div class="desc">${m(d)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${l?"v"+m(l):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${i}">${y??"\u2014"}${f?" \xB7 "+f:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${g(x)}">${x}</span>
          <div class="admin-plugins-toggle-cell">
            ${E}
            <label class="admin-plugins-switch" for="${t}">
              <input type="checkbox" id="${t}" role="switch"
                aria-checked="${!!s}" aria-label="Toggle plugin ${m(c)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${m(c)}"
                ${s?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function D(r,c){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:r}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:c}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let d=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:c})}),y=await d.json().catch(()=>({}));if(!d.ok){showToast(y.error||ServerI18n.t("pluginsToastRemoveFailed",{status:d.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:r}),!0),await h()}catch(d){showToast(ServerI18n.t("pluginsToastNetError",{msg:d.message||""}),!1)}}function W(r){let c=r.file||r.path||r.source||"";if(typeof c=="string"){if(c.endsWith(".py"))return"PY";if(c.endsWith(".js"))return"JS"}return(r.language||"PY").toUpperCase()}function k(r){return r==null?"is-muted":r<=10?"is-danger":r<=50?"is-warn":"is-cyan"}function g(r){return r==="JS"?"is-cyan":r==="PY"?"is-warn":"is-muted"}function u(r){return r==null?"":r<=10?"CRITICAL":r<=50?"HIGH":"NORMAL"}function b(r){r.querySelectorAll(".plugin-toggle").forEach(c=>{c.addEventListener("change",async function(){let l=this.dataset.pluginName,d=this.checked;await o(l,d,this)})}),r.querySelectorAll(".plugin-uninstall").forEach(c=>{c.addEventListener("click",function(){D(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function o(r,c,l){let d=c?"/admin/plugins/enable":"/admin/plugins/disable";try{let y=await csrfFetch(d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:r})});if(!y.ok){let s=await y.json().catch(()=>({}));throw new Error(s.error||`HTTP ${y.status}`)}showToast(c?ServerI18n.t("pluginEnabled").replace("{name}",r):ServerI18n.t("pluginDisabled").replace("{name}",r),!0)}catch(y){console.error(`Failed to ${c?"enable":"disable"} plugin:`,y),showToast(y.message||ServerI18n.t("operationFailed"),!1),l&&(l.checked=!c)}}async function e(){let r=document.getElementById("pluginsReloadBtn");r&&(r.disabled=!0);try{let c=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!c.ok){let l=await c.json().catch(()=>({}));throw new Error(l.error||`HTTP ${c.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await h()}catch(c){console.error("Failed to reload plugins:",c),showToast(c.message||ServerI18n.t("reloadFailed"),!1)}finally{r&&(r.disabled=!1)}}})})()});var Ot=Se(()=>{(function(){"use strict";let m=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(r){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[r]})},v={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},p=null,T=null;function F(){return p||(p=document.createElement("div"),p.className="admin-pu-backdrop",p.hidden=!0,p.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(p),p.addEventListener("click",e=>{(e.target.matches("[data-pu-close]")||e.target===p)&&o()}),p)}function L(e){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((c,l)=>{let d=l+1,y=d<e,n=y?"is-done":d===e?"is-active":"";return(l>0?`<span class="admin-pu-step-line ${y?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${n}">
          <span class="circle">${y?"\u2713":d}</span>
          <span class="label">${c}</span>
        </div>`}).join("")}function G(e,r){T.step=e;let c=p.querySelector("[data-pu-steps]");c&&(c.innerHTML=L(e));let l=p.querySelector("[data-pu-body]");l&&(l.innerHTML=r)}function B(e){let r=e==="error-type"?ServerI18n.t("pluginsUploadErrorType"):e==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):e==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):e==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),c=(e||"").startsWith("error")?"\u2715":e==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(e||"").startsWith("error")?"is-error":e==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${c}</div>
          <div class="admin-pu-dropzone-msg">${m(r)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function P(){let e=p.querySelector("[data-pu-dropzone]"),r=p.querySelector("[data-pu-file]"),c=p.querySelector("[data-pu-browse]");c&&c.addEventListener("click",()=>r&&r.click()),r&&r.addEventListener("change",()=>{r.files&&r.files[0]&&N(r.files[0])}),e&&(e.addEventListener("click",()=>r&&r.click()),e.addEventListener("dragover",l=>{l.preventDefault(),e.classList.add("is-over")}),e.addEventListener("dragleave",()=>e.classList.remove("is-over")),e.addEventListener("drop",l=>{l.preventDefault(),e.classList.remove("is-over");let d=l.dataTransfer&&l.dataTransfer.files;if(!(!d||d.length===0)){if(d.length>1){G(1,B("error-multi")),P();return}N(d[0])}}))}function N(e){if(!e.name.match(/\.py$/i)){G(1,B("error-type")),P();return}if(e.size>256*1024){G(1,B("error-size")),P();return}T.file=e,G(2,C(e.name)),I(e)}function C(e){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${m(e)}</div>
      </div>`}async function I(e){try{let r=new FormData;r.append("file",e);let c=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:r}),l=await c.json().catch(()=>({}));if(!c.ok&&!l.validation){window.showToast?.(l.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:c.status}),!1),G(1,B()),P();return}T.manifest=l.manifest||{},T.validation=l.validation||{},T.filename=l.filename||e.name,h(T)}catch(r){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:r.message||""}),!1),G(1,B()),P()}}function h(e){let r=e.manifest||{},c=e.validation||{},l="";if(!c.syntax_ok)l=$(c.syntax_err,e);else if(Object.keys(r).length===0)l=w(e);else{let d=(c.deps||[]).some(y=>y.status==="missing");l=W(r,c,e,d)}G(2,`<div class="admin-pu-step2">${l}</div>`),k()}function $(e,r){let c=e&&e.line?e.line:"?",l=e&&e.msg?e.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${c}</span>
        </div>
        <pre class="admin-pu-syntax-body">${m(`>>> ${r.filename}
${l}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function w(e){return`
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
      </footer>`}function A(e){return e==null?"is-muted":e<=10?"is-danger":e<=50?"is-warn":"is-cyan"}function D(e){if(e==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let r=A(e),c=e<=10?"CRITICAL":e<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${r}">${e} \xB7 ${c}</span>`}function W(e,r,c,l){let d=e.name||c.filename.replace(/\.(py|js)$/i,""),y=e.version?`v${m(e.version)}`:"\u2014",s=e.author?`@${m(e.author.replace(/^@/,""))}`:"\u2014",n=e.description||ServerI18n.t("pluginsUploadNoDescription"),a="PY",t="is-warn",i=Array.isArray(e.permissions)?e.permissions:[],f=Object.keys(v).map(V=>{let R=i.includes(V);return`
        <div class="admin-pu-perm-row ${R?"is-req":"is-not"}">
          <span class="dot">${R?"\u25CF":"\u25CB"}</span>
          <span class="key">${m(V)}</span>
          <span class="label">${m(ServerI18n.t(v[V]))}</span>
        </div>`}).join(""),x=r.deps||[],E=x.map(V=>{let R=V.status==="ok"?"is-ok":V.status==="warn"?"is-warn":"is-err",j=V.status==="ok"?"\u2713":V.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${R}">
          <span class="dot">${j}</span>
          <span class="name">${m(V.name)}</span>
          <span class="note">${m(V.note||"")}</span>
        </div>`}).join(""),S=r.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${m(d)}</span>`})}
      </div>`:"",_=x.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${E}</div>
      </section>`;return`
      ${S}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${m(d)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${y}</span>
          <span class="author">${s}</span>
          <span class="admin-ui-pill admin-pu-pill ${t}" style="margin-left:auto">${a}</span>
        </div>
        <div class="admin-pu-manifest-desc">${m(n)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${D(e.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${f}</div>
        </section>
        ${_}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${l?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${l?"disabled":""} data-pu-confirm>${l?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function k(){let e=p.querySelector("[data-pu-back]");e&&e.addEventListener("click",()=>{T.file=null,T.manifest=null,T.validation=null,G(1,B()),P()});let r=p.querySelector("[data-pu-confirm]");r&&r.addEventListener("click",()=>g());let c=p.querySelector("[data-pu-no-manifest-ack]");c&&r&&c.addEventListener("change",()=>{r.disabled=!c.checked})}function g(){let e=T.manifest||{},r=e.name||(T.filename||"").replace(/\.(py|js)$/i,""),c=e.version?`v${m(e.version)}`:"\u2014",l=Array.isArray(e.permissions)?e.permissions:[],d=l.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:l.map(n=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${m(n)}</span></div>`).join("");G(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${m(r)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${c}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${d}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${m(T.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:e.priority!=null?e.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let y=p.querySelector("[data-pu-install]");y&&y.addEventListener("click",u);let s=p.querySelector("[data-pu-back]");s&&s.addEventListener("click",()=>h(T))}async function u(){G(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let e=new FormData;e.append("file",T.file);let r=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:e}),c=await r.json().catch(()=>({}));if(!r.ok){window.showToast?.(c.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:r.status}),!1),h(T);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:c.name||T.filename}),!0),o();let l=document.getElementById("pluginsReloadBtn");l&&l.click()}catch(e){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:e.message||""}),!1),h(T)}}function b(){F(),T={step:1,file:null,manifest:null,validation:null,filename:null},G(1,B()),P(),p.hidden=!1,document.body.classList.add("admin-pu-open")}function o(){p&&(p.hidden=!0,document.body.classList.remove("admin-pu-open"),T=null)}window.AdminPluginUpload={open:b,close:o},document.addEventListener("click",e=>{let r=e.target.closest("#pluginsUploadBtn");r&&!r.disabled&&(e.preventDefault(),b())})})()});var qt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let v="sec-webhooks",p=12e3,T=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function F(d,y){return d?d.length>y?d.slice(0,y)+"\u2026":d:""}function L(d){if(!d)return"\u2014";try{let y=new Date(d),s=Math.max(0,(Date.now()-y.getTime())/1e3);return s<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(s)}):s<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(s/60)}):s<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(s/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(s/86400)})}catch{return"\u2014"}}function G(d){if(!d)return"\u2014";try{return new URL(d).hostname}catch{return F(d,30)}}function B(d){return d==="active"?"is-success":d==="degraded"?"is-warn":"is-muted"}let P={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:T,eventCatalogLoaded:!1};function N(){let d=document.getElementById("settings-grid");!d||document.getElementById(v)||(d.insertAdjacentHTML("beforeend",`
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
    `),C())}function C(){let d=document.getElementById(v);if(!d)return;let y=document.getElementById("wh-register-form");y&&y.addEventListener("submit",async s=>{s.preventDefault();let n=document.getElementById("wh-url").value.trim();if(!n)return;let a=Array.from(y.querySelectorAll('input[name="wh-event"]:checked')).map(x=>x.value);if(a.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let t=document.getElementById("wh-format").value,i=document.getElementById("wh-secret").value.trim(),f={url:n,events:a,format:t};i&&(f.secret=i);try{let x=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)}),E=await x.json();x.ok&&E.hook_id?(showToast(ServerI18n.t("webhookRegistered")),y.reset(),D(),y.hidden=!0,await I()):showToast(E.error||ServerI18n.t("registrationFailed"),!1)}catch(x){console.error("Webhook register error:",x),showToast(ServerI18n.t("registrationFailed"),!1)}}),d.addEventListener("click",s=>{if(s.target.closest("[data-wh-action='show-add']")){y&&(y.hidden=!1);return}if(s.target.closest("[data-wh-action='hide-add']")){y&&(y.hidden=!0);return}let t=s.target.closest("[data-wh-log-filter]");if(t){P.deliveryFilter=t.dataset.whLogFilter,d.querySelectorAll("[data-wh-log-filter]").forEach(R=>{R.classList.toggle("is-active",R.dataset.whLogFilter===P.deliveryFilter)}),b();return}let i=s.target.closest("[data-wh-action='test']");if(i){s.stopPropagation(),r(i.dataset.whHookId);return}let f=s.target.closest("[data-wh-action='settings']");if(f){s.stopPropagation(),o(f.dataset.whHookId);return}if(s.target.closest("[data-wh-action='close-detail']")){P.selectedHookId=null,e(),g();return}let E=s.target.closest("[data-wh-action='detail-ping']");if(E){r(E.dataset.whHookId);return}let S=s.target.closest("[data-wh-action='detail-toggle']");if(S){c(S.dataset.whHookId,S.dataset.whNextEnabled==="1");return}let _=s.target.closest("[data-wh-action='detail-delete']");if(_){l(_.dataset.whHookId);return}let V=s.target.closest("[data-wh-hook-row]");if(V&&!s.target.closest("button")){o(V.dataset.whHookId);return}}),P.stopPoll||(P.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:I}))}async function I(){await w(),await Promise.all([h(),$()]),W(),g(),b(),e()}async function h(){try{let y=await(await csrfFetch("/admin/webhooks/list")).json();P.hooks=Array.isArray(y.webhooks)?y.webhooks:[]}catch{P.hooks=[]}}async function $(){try{let d=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!d.ok)return;let y=await d.json();P.deliveries=Array.isArray(y.deliveries)?y.deliveries:[],P.stats=y.stats||null}catch{}}async function w(){if(!P.eventCatalogLoaded)try{let d=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(d.ok){let y=await d.json(),s=Array.isArray(y.events)?y.events:[];s.length&&(P.eventCatalog=s)}}catch{}finally{P.eventCatalogLoaded=!0,D()}}function A(d){let y=d&&d.slug?String(d.slug):"";if(d&&d.labelKey){let i=ServerI18n.t(d.labelKey);return{slug:y,label:i?i+" \xB7 "+y:y,title:i}}let s=d&&d.zh?String(d.zh):"",n=d&&d.en?String(d.en):"",a=window.ServerI18n&&ServerI18n.currentLang||"zh",t=(d&&d[a]?String(d[a]):"")||n||s;return{slug:y,label:t?t+" \xB7 "+y:y,title:s&&n?s+" \xB7 "+n:s||n}}function D(){let d=document.querySelector("[data-wh-register-events]");d&&(d.innerHTML=P.eventCatalog.map(function(y){let s=A(y);if(!s.slug)return"";let n=s.slug==="on_danmu"?" checked":"";return'<label title="'+m(s.title)+'"><input type="checkbox" name="wh-event" value="'+m(s.slug)+'"'+n+" /> "+m(s.label)+"</label>"}).join(""))}function W(){let d=document.querySelector("[data-wh-stats]");if(!d)return;let y=P.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};d.innerHTML=`
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatEnabledLabel")}</div>
        <div class="v">${y.endpoints_enabled} / ${y.endpoints_total}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDeliveries24hLabel")}</div>
        <div class="v" style="color: var(--color-ink-success)">${y.deliveries_24h.toLocaleString?y.deliveries_24h.toLocaleString():y.deliveries_24h}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatFailedLabel")}</div>
        <div class="v" style="color:${y.failed_pending_retry>0?"var(--hud-amber)":"var(--color-text-secondary)"}">${y.failed_pending_retry}</div>
      </div>
      <div class="admin-wh-stat">
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:k()})}</div>
        <div class="v" style="color:${y.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${y.dropped_24h}</div>
      </div>`}function k(){return P.hooks.length&&P.hooks[0].retry_count||3}function g(){let d=document.getElementById("wh-list"),y=document.querySelector("[data-wh-count]");if(d){if(y&&(y.textContent=String(P.hooks.length)),P.hooks.length===0){d.innerHTML="";let s=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let n=document.getElementById("wh-register-form");n&&(n.hidden=!1),document.getElementById("wh-url")?.focus()}});s.dataset.emptyKind="webhooks",d.appendChild(s);return}d.innerHTML=P.hooks.map(u).join("")}}function u(d){let y=m(d.id||""),s=Number(d.success_count)||0,n=Number(d.fail_count)||0,a=s+n,t=a>0?Math.round(s/a*1e3)/10:100,i=d.enabled!==!1,f=Number(d.last_status)||null,x=i?f&&f>=400||d.last_error?"degraded":"active":"paused",E=x==="active"?"var(--hud-lime)":x==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",S=x==="active"?"ACTIVE":x==="degraded"?"DEGRADED":"PAUSED",_=P.selectedHookId===d.id?" is-selected":"",V=B(x),R=(d.events||[]).map(function(O){return'<span class="admin-ui-pill admin-wh-evt-chip">'+m(O)+"</span>"}).join(""),j=d.last_error?'<div class="admin-wh-card-warn">\u26A0 '+m(F(d.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${_}" data-wh-hook-row data-wh-hook-id="${y}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${E};box-shadow:${i?"0 0 6px "+E:"none"}"></span>
          <span class="name">${m(G(d.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${V}">${S}</span>
          <span class="last">last \xB7 ${m(L(d.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${m(d.url)}</div>
        <div class="admin-wh-card-events">${R}</div>
        ${j}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${t}%;background:${E}"></div></div>
            <span class="pct" style="color:${E}">${t}%</span>
          </div>
          <span class="counter ok">\u2713 ${s.toLocaleString()}</span>
          <span class="counter ${n>0?"fail":"fail-zero"}">\u2717 ${n}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${y}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${y}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function b(){let d=document.getElementById("wh-log-list");if(!d)return;let y=P.deliveries.filter(function(s){return P.deliveryFilter==="all"?!0:P.deliveryFilter==="failed"?!s.ok:P.deliveryFilter==="2xx"?s.code&&s.code>=200&&s.code<300:P.deliveryFilter==="5xx"?s.code&&s.code>=500:!0});if(y.length===0){d.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}d.innerHTML=y.map(function(s){let n=s.ts?new Date(s.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",a=s.code?String(s.code):"\u2014",t=s.ok?"var(--hud-lime)":"var(--hud-crimson)",i=s.duration_ms?s.duration_ms>=1e3?(s.duration_ms/1e3).toFixed(1)+"s":s.duration_ms+"ms":"\u2014",f=s.ok?"var(--color-text-strong)":"var(--hud-amber)",x=m(G(s.hook_url||"")),E=(s.retries||0)===0?"\u2014":"\xD7"+s.retries,S=(s.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${s.dropped?" is-dropped":""}">
          <span class="time">${m(n)}</span>
          <span class="code" style="color:${t};border-color:${t}55;background:${t}15;">${a}</span>
          <span class="dur" style="color:${f}">${m(i)}</span>
          <span class="ep">${x}</span>
          <span class="evt">${m(s.event||"")}</span>
          <span class="retry" style="color:${S}">${E}</span>
        </div>`}).join("")}function o(d){P.selectedHookId=d,g(),e()}function e(){let d=document.querySelector("[data-wh-detail]");if(!d)return;let y=P.hooks.find(function(x){return x.id===P.selectedHookId});if(!y){d.hidden=!0,d.innerHTML="";return}d.hidden=!1;let s=y.enabled!==!1,n=Number(y.last_status)||null,a=s?n&&n>=400||y.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",t=new Set(y.events||[]),i=P.eventCatalog.map(function(x){let E=A(x),S=t.has(E.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(S?"is-active is-on":"")+'" title="'+m(E.title)+'"><span aria-hidden="true">'+(S?"\u2713":"\u25CB")+"</span><span>"+m(E.label)+"</span></label>"}).join(""),f={event:y.events&&y.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:y.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};d.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+a+";box-shadow:0 0 6px "+a+'"></span><span class="name">'+m(G(y.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+i+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(y.retry_count!=null?y.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(y.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+m(JSON.stringify(f,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+m(y.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+m(y.id)+'" data-wh-next-enabled="'+(s?"0":"1")+'">'+(s?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+m(y.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function r(d){if(d)try{let y=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:d})}),s=await y.json();y.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(s.error||ServerI18n.t("testFailed"),!1),setTimeout(I,1500)}catch(y){console.error("Webhook test error:",y),showToast(ServerI18n.t("testFailed"),!1)}}async function c(d,y){if(d)try{let s=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:d,enabled:y})}),n=await s.json();if(!s.ok){showToast(n.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let a=P.hooks.find(function(t){return t.id===d});a&&(a.enabled=n.enabled),showToast(n.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),W(),g(),e()}catch(s){console.error("Webhook toggle error:",s),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function l(d){if(!(!d||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let s=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:d})}),n=await s.json();s.ok?(showToast(ServerI18n.t("webhookDeleted")),P.selectedHookId===d&&(P.selectedHookId=null),I()):showToast(n.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("Webhook delete error:",s),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:d})=>{d.route==="system"&&d.leaf==="integrations"&&N()})})()});var Ht=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let v="sec-sounds",p=null,T=[],F=[];async function L(){try{let u=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!u.ok)throw new Error(await u.text());let b=await u.json();T=b.sounds||[],F=b.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",T.length||"")}catch(u){console.error("Failed to fetch sounds:",u),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),T=[],F=[]}}async function G(u,b){let o=new FormData;o.append("file",u),o.append("name",b);let e=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:o}),r=await e.json();if(!e.ok)throw new Error(r.error||"Upload failed");return r}async function B(u){let b=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:u})}),o=await b.json();if(!b.ok)throw new Error(o.error||"Delete failed");return o}async function P(u){let b=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),o=await b.json();if(!b.ok)throw new Error(o.error||"Failed to add rule");return o}async function N(u){let b=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:u})}),o=await b.json();if(!b.ok)throw new Error(o.error||"Failed to delete rule");return o}function C(){let u=document.getElementById("soundsList");if(u){if(T.length===0){u.innerHTML="";var b=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});b.dataset.emptyKind="sounds",b.style.gridColumn="1 / -1",u.appendChild(b);return}u.innerHTML=T.map(function(e){var r=m(e.name),c=Math.round((e.volume!=null?e.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+m(e.name)+'"><div class="name" title="'+r+'">'+r+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+m(e.name)+'" min="0" max="100" step="1" value="'+c+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+m(e.name)+'" style="min-width:32px;text-align:right">'+c+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+m(e.name)+'">'+m(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+m(e.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),u.querySelectorAll(".sound-play-btn").forEach(function(e){e.addEventListener("click",function(){var r=e.dataset.name,c=T.find(function(l){return l.name===r});c&&(p&&(p.pause(),p=null),p=new Audio(c.url),p.volume=.5,p.play().catch(function(l){console.warn("Audio preview failed:",l)}))})}),u.querySelectorAll(".sound-delete-btn").forEach(function(e){e.addEventListener("click",async function(){var r=e.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",r),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await B(r),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",r),!0),await L(),C(),h()}catch(l){window.showToast(l.message,!1)}})});var o={};u.querySelectorAll(".sound-volume-slider").forEach(function(e){var r=e.dataset.name,c=u.querySelector('.sound-volume-label[data-name="'+CSS.escape(r)+'"]');e.addEventListener("input",function(){c&&(c.textContent=e.value+"%"),clearTimeout(o[r]),o[r]=setTimeout(function(){I(r,Number(e.value)/100)},300)}),e.addEventListener("change",function(){clearTimeout(o[r]),I(r,Number(e.value)/100)})})}}async function I(u,b){try{var o=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(u)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:b})}),e=await o.json();if(!o.ok){window.showToast(e.error||"Volume update failed",!1);return}var r=T.find(function(c){return c.name===u});r&&(r.volume=b),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(b*100)}),!0)}catch(c){console.warn("[admin-sounds] volume save failed:",c),window.showToast("Network error",!1)}}function h(){let u=document.getElementById("ruleSoundName");if(!u)return;let b=u.value;if(u.innerHTML="",T.length===0){let o=document.createElement("option");o.value="",o.textContent=ServerI18n.t("noSoundsAvailable"),o.disabled=!0,u.appendChild(o);return}T.forEach(o=>{let e=document.createElement("option");e.value=o.name,e.textContent=o.name,u.appendChild(e)}),b&&[...u.options].some(o=>o.value===b)&&(u.value=b)}function $(){let u=document.getElementById("rulesList");if(u){if(F.length===0){u.innerHTML="";var b=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});b.dataset.emptyKind="sound-rules",u.appendChild(b);return}u.innerHTML=F.map(function(o){var e=o.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):o.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",o.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",o.trigger_value),r=Math.round((o.volume!=null?o.volume:1)*100),c=ServerI18n.t("soundDetailLine").replace("{sound}",o.sound_name).replace("{vol}",r).replace("{cd}",o.cooldown!=null?o.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+m(String(o.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+m(e)+'</div><div class="admin-sounds-rule-detail">'+m(c)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+m(String(o.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),u.querySelectorAll(".sound-rule-del-btn").forEach(function(o){o.addEventListener("click",async function(){try{await N(o.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await L(),$()}catch(e){window.showToast(e.message,!1)}})})}}function w(){let u=document.getElementById("soundUploadBtn");u&&u.addEventListener("click",async()=>{let b=document.getElementById("soundFileInput"),o=document.getElementById("soundNameInput"),e=b.files[0];if(!e){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let r=o.value.trim();if(!r){window.showToast(ServerI18n.t("enterSoundName"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{await G(e,r),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",r),!0),b.value="",o.value="",await L(),C(),h()}catch(c){window.showToast(c.message,!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("soundsUploadIdle")}})}function A(){let u=document.getElementById("addRuleBtn");u&&u.addEventListener("click",async()=>{let b=document.getElementById("ruleTriggerType").value,o=document.getElementById("ruleTriggerValue").value.trim(),e=document.getElementById("ruleSoundName").value,r=document.getElementById("ruleVolume"),c=document.getElementById("ruleCooldown");if(b!=="all"&&!o){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!e){window.showToast(ServerI18n.t("selectSound"),!1);return}let l=parseInt(r.value,10)/100,d=parseInt(c.value,10)||0,y={trigger_type:b,trigger_value:b==="all"?"":o,sound_name:e,volume:Math.max(0,Math.min(1,l)),cooldown:Math.max(0,d)};u.disabled=!0;try{await P(y),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await L(),$()}catch(s){window.showToast(s.message,!1)}finally{u.disabled=!1}})}function D(){let u=document.getElementById("ruleTriggerType"),b=document.getElementById("ruleTriggerValue");if(!u||!b)return;function o(){u.value==="all"?(b.disabled=!0,b.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),b.value=""):u.value==="keyword"?(b.disabled=!1,b.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):u.value==="effect"&&(b.disabled=!1,b.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}u.addEventListener("change",o),o()}function W(){let u=document.getElementById("ruleVolume"),b=document.getElementById("ruleVolumeLabel");!u||!b||u.addEventListener("input",()=>{b.textContent=u.value+"%"})}function k(){return`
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
    `}async function g(){let u=document.getElementById("assets-grid");if(!(!u||document.getElementById(v))){if(u.insertAdjacentHTML("beforeend",k()),window.AdminSkeletons){let b=document.getElementById("soundsList");b&&(b.innerHTML="",b.appendChild(window.AdminSkeletons.listRows({rows:3})));let o=document.getElementById("rulesList");o&&(o.innerHTML="",o.appendChild(window.AdminSkeletons.listRows({rows:3})))}await L(),C(),h(),$(),w(),A(),D(),W()}}document.addEventListener("admin-route-mount",({detail:u})=>{u.route==="assets"&&g()})})()});var jt=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let v=/^[a-zA-Z0-9_]{1,32}$/,p=".png,.gif,.webp",T="sec-emojis",F=[];function L(){return`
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
    `}function G(k){let g=":"+k.name+":",u=Number(k.used)||0,b=u>0?ServerI18n.t("emojisUsedCount",{n:u}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+N(k.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+N(k.url)+'" alt="'+N(g)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+m(g)+'</div><div class="admin-em-v4__tile-meta">'+m(b)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+N(g)+'" title="'+N(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+N(k.name)+'" title="'+N(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function B(k){let g=document.querySelector("[data-em-quota-label]"),u=document.querySelector("[data-em-quota-fill]");if(!g||!u)return;let b=k.length,o=100;g.textContent=ServerI18n.t("emojisQuotaUsed",{n:b,max:o}),u.style.width=Math.min(100,b/o*100)+"%"}function P(k){let g=document.querySelector("[data-em-preview-body]");if(!g)return;if(!k||k.length===0){g.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let b=k.slice(0,3).map(o=>`<span class="admin-em-v4__preview-pair"><code>:${m(o.name)}:</code> \u2192 <img src="${N(o.url)}" alt=":${N(o.name)}:" /></span>`);g.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:b.join(" \xB7 ")})}function N(k){return m(k)}function C(k){var g=document.getElementById("emojiGrid"),u=document.getElementById("emojiCount");g&&(!k||k.length===0?(window.AdminEmpty?(g.innerHTML="",g.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var b=document.getElementById("emojiFileInput");b&&b.click()}}))):g.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("noEmojisUploaded"))+"</div>",u&&(u.textContent="0")):(g.innerHTML=k.map(G).join(""),u&&(u.textContent=String(k.length))),B(F),P(F))}function I(){var k=document.getElementById("emojiGrid");if(k)if(window.AdminSkeletons){k.innerHTML="";for(var g=0;g<8;g++){var u=document.createElement("div");u.className="admin-em-v4__tile admin-em-v4__tile--skel";var b=document.createElement("div");b.className="admin-em-v4__tile-thumb";var o=document.createElement("div");o.className="admin-skel",o.style.width="100%",o.style.height="100%",b.appendChild(o),u.appendChild(b);var e=document.createElement("div");e.className="admin-skel admin-skel-bar",e.style.width="60%",e.style.height="8px",e.style.margin="6px auto",u.appendChild(e),k.appendChild(u)}}else k.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadingEmojis"))+"</div>"}async function h(){try{var k=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!k.ok)throw new Error("HTTP "+k.status);var g=await k.json();F=g.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",F.length||""),$()}catch(b){console.error("[admin-emojis] fetch failed:",b);var u=document.getElementById("emojiGrid");u&&(u.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function $(){var k=document.getElementById("emojiSearchInput"),g=(k&&k.value||"").trim().toLowerCase(),u=g?F.filter(function(b){return(b.name||"").toLowerCase().includes(g)}):F;C(u)}async function w(){var k=document.getElementById("emojiNameInput"),g=document.getElementById("emojiFileInput"),u=document.getElementById("emojiUploadBtn");if(!(!k||!g||!u)){var b=k.value.trim(),o=g.files&&g.files[0];if(!b){showToast(ServerI18n.t("emojiNameRequired"),!1),k.focus();return}if(!v.test(b)){showToast(ServerI18n.t("emojiNameInvalid"),!1),k.focus();return}if(!o){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var e=o.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(e)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}u.disabled=!0,u.textContent=ServerI18n.t("uploadingStatus");try{var r=new FormData;r.append("name",b),r.append("emojifile",o);var c=await csrfFetch("/admin/emojis/upload",{method:"POST",body:r}),l=await c.json();c.ok?(showToast(l.message||ServerI18n.t("emojiUploadFallback")),k.value="",g.value="",await h()):showToast(l.error||ServerI18n.t("uploadFailed"),!1)}catch(d){console.error("[admin-emojis] upload error:",d),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{u.disabled=!1,u.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function A(k){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",k),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var u=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:k})}),b=await u.json();u.ok?(showToast(b.message||ServerI18n.t("emojiDeleteFallback")),await h()):showToast(b.error||ServerI18n.t("deleteFailed"),!1)}catch(o){console.error("[admin-emojis] delete error:",o),showToast(ServerI18n.t("deleteNetworkError"),!1)}}async function D(k){try{await navigator.clipboard.writeText(k),showToast(ServerI18n.t("copiedLabel").replace("{label}",k))}catch{var g=document.createElement("textarea");g.value=k,g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select(),document.execCommand("copy"),document.body.removeChild(g),showToast(ServerI18n.t("copiedLabel").replace("{label}",k))}}function W(){var k=document.getElementById("assets-grid");if(!(!k||document.getElementById(T))){k.insertAdjacentHTML("beforeend",L());var g=document.getElementById("emojiUploadBtn");g&&g.addEventListener("click",w);var u=document.getElementById("emojiNameInput");u&&u.addEventListener("keydown",function(c){c.key==="Enter"&&(c.preventDefault(),w())});var b=document.getElementById("emojiSearchInput");b&&b.addEventListener("input",$);var o=document.getElementById("emojiGrid");o&&o.addEventListener("click",function(c){var l=c.target.closest(".emoji-copy-btn");if(l){D(l.dataset.label);return}var d=c.target.closest(".emoji-delete-btn");d&&A(d.dataset.name)});var e=document.querySelector("[data-em-dropzone]"),r=document.getElementById("emojiFileInput");e&&r&&(["dragenter","dragover"].forEach(function(c){e.addEventListener(c,function(l){l.preventDefault(),e.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(c){e.addEventListener(c,function(l){l.preventDefault(),e.classList.remove("is-dragover")})}),e.addEventListener("drop",function(c){var l=c.dataTransfer&&c.dataTransfer.files&&c.dataTransfer.files[0];if(l){var d=new DataTransfer;d.items.add(l),r.files=d.files;var y=document.getElementById("emojiNameInput");if(y&&!y.value){var s=l.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");y.value=s.slice(0,32),y.focus()}e.classList.add("is-dropping"),setTimeout(function(){e.classList.remove("is-dropping")},1200)}})),I(),h()}}document.addEventListener("admin-route-mount",({detail:k})=>{k.route==="assets"&&W()})})()});var Ut=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml,v="sec-stickers",p=["png","gif","webp"],T=".gif,.png,.webp",F="__all__",L=[],G=[],B=F;function P(b){return m(b)}function N(){var b=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,o=b?`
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
            ${b?`<div class="admin-ui-card">${o}</div>`:""}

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
    `}function C(b){return b===F?L.length:L.filter(function(o){return o.pack_id===b}).length}function I(){var b=document.getElementById("stickerPackList");if(b){var o='<button type="button" class="admin-stickers-pack'+(B===F?" is-active":"")+'" data-pack="'+F+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+C(F)+"</span></button>";G.forEach(function(e){var r=e.enabled?"is-success":"is-muted",c="admin-stickers-pack"+(e.id===B?" is-active":""),l=e.id==="default",d=l?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+P(e.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+P(e.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+P(e.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+P(e.id)+'" title="'+(e.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(e.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+P(e.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";o+='<div class="'+c+'" data-pack="'+P(e.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+P(e.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+r+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+m(e.name)+'</span><span class="admin-stickers-pack-count">'+C(e.id)+"</span></button>"+d+"</div>"}),b.innerHTML=o}}function h(b){var o=":"+b.name+":";return'<div class="admin-stickers-tile"><img src="'+P(b.url)+'" alt="'+P(o)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+P(o)+'">'+m(o)+"</span>"+(G.length>1?"<label>"+m(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+P(b.name)+'">'+G.map(e=>'<option value="'+P(e.id)+'"'+(e.id===b.pack_id?" selected":"")+">"+m(e.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+P(o)+'" title="'+P(ServerI18n.t("copyToClipboard"))+'">'+m(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+P(b.name)+'" title="'+P(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function $(){var b=document.getElementById("stickerGrid"),o=document.getElementById("stickerCount");if(b){var e=document.getElementById("stickerSearchInput"),r=(e&&e.value||"").trim().toLowerCase(),c=L.filter(function(d){return!(B!==F&&d.pack_id!==B||r&&!(d.name||"").toLowerCase().includes(r))});if(c.length===0){b.innerHTML="";var l=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});l.dataset.emptyKind="stickers",l.style.gridColumn="1 / -1",b.appendChild(l),o&&(o.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}b.innerHTML=c.map(h).join(""),o&&(o.textContent=ServerI18n.t("stickersItemCount",{n:c.length}))}}async function w(){var b=document.getElementById("stickerGrid");if(b)try{var[o,e]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!o.ok)throw new Error("HTTP "+o.status);L=(await o.json()).stickers||[],G=e.ok?(await e.json()).packs||[]:[],B!==F&&!G.some(function(r){return r.id===B})&&(B=F),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",G.length?ServerI18n.t("tabCountPacks",{n:G.length}):""),I(),$()}catch(r){console.error("[admin-stickers] fetch failed:",r),b.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function A(b,o){if(b==="select"){B=o,I(),$();return}if(b==="rename"){var e=G.find(function(x){return x.id===o}),r=prompt(ServerI18n.t("stickersPackNamePrompt"),e?e.name:"");if(!r)return;try{var c=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(o)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:r})}),l=await c.json();c.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await w()):window.showToast(l.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(b==="toggle"){try{var d=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(o)+"/toggle",{method:"POST"});d.ok&&await w()}catch{}return}if(b==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var y=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(o),{method:"DELETE"}),s=await y.json();y.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),B===o&&(B=F),await w()):window.showToast(s.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(b==="up"||b==="down"){var n=G.slice().sort(function(x,E){return(x.order||0)-(E.order||0)}),a=n.findIndex(function(x){return x.id===o});if(a<0)return;var t=b==="up"?a-1:a+1;if(t<0||t>=n.length)return;var i=n[a],f=n[t];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(i.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:f.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(f.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:i.order||0})})]),await w()}catch{}}}async function D(){var b=prompt(ServerI18n.t("stickersNewPackPrompt"));if(b)try{var o=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:b})}),e=await o.json();o.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),B=e.pack&&e.pack.id?e.pack.id:B,await w()):window.showToast(e.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function W(){var b=document.getElementById("stickerFileInput"),o=document.getElementById("stickerUploadBtn");if(!(!b||!o)){var e=b.files&&b.files[0];if(!e){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var r=e.name.split(".").pop().toLowerCase();if(p.indexOf(r)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}o.disabled=!0;var c=o.textContent;o.textContent=ServerI18n.t("uploadingStatus");try{var l=new FormData;l.append("file",e),B&&B!==F&&l.append("pack_id",B);var d=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:l}),y=await d.json();d.ok?(window.showToast(y.message||ServerI18n.t("stickerUploadFallback")),b.value="",await w()):window.showToast(y.error||ServerI18n.t("uploadFailed"),!1)}catch(s){console.error("[admin-stickers] upload error:",s),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{o.disabled=!1,o.textContent=c}}}async function k(b){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",b),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var e=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(b),{method:"DELETE"}),r=await e.json();e.ok?(window.showToast(r.message||ServerI18n.t("stickerDeleteFallback")),await w()):window.showToast(r.error||ServerI18n.t("deleteFailed"),!1)}catch(c){console.error("[admin-stickers] delete error:",c),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}async function g(b){try{await navigator.clipboard.writeText(b),window.showToast(ServerI18n.t("copiedLabel").replace("{label}",b))}catch{var o=document.createElement("textarea");o.value=b,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o),window.showToast(ServerI18n.t("copiedLabel").replace("{label}",b))}}function u(){var b=document.getElementById("assets-grid");if(!(!b||document.getElementById(v))){b.insertAdjacentHTML("beforeend",N());var o=document.getElementById("stickerUploadBtn");o&&o.addEventListener("click",W);var e=document.getElementById("stickerPackAddBtn");e&&e.addEventListener("click",D);var r=document.getElementById("stickerSearchInput");r&&r.addEventListener("input",$);var c=document.getElementById("stickerPackList");c&&c.addEventListener("click",function(d){var y=d.target.closest("[data-pack-action]");if(!y){var s=d.target.closest("[data-pack]");s&&A("select",s.dataset.pack);return}var n=y.dataset.packAction,a=y.dataset.packId;n==="select"&&!a&&(a=y.closest("[data-pack]")&&y.closest("[data-pack]").dataset.pack),A(n,a)});var l=document.getElementById("stickerGrid");l&&(l.addEventListener("change",async d=>{let y=d.target.closest("[data-move-sticker]");if(!y||y.disabled)return;y.disabled=!0;let s=y.dataset.moveSticker;try{let n=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(s)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:y.value})});if(!n.ok)throw new Error((await n.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await w()}catch(n){y.value=L.find(a=>a.name===s)?.pack_id||"default",window.showToast(n.message||ServerI18n.t("updateFailed"),!1)}finally{y.disabled=!1}}),l.addEventListener("click",function(d){var y=d.target.closest(".sticker-copy-btn");if(y){g(y.dataset.label);return}var s=d.target.closest(".sticker-delete-btn");s&&k(s.dataset.name)})),w()}}document.addEventListener("admin-route-mount",({detail:b})=>{b.route==="assets"&&u()})})()});var Kt=Se(()=>{(function(){"use strict";let m="sec-extensions-overview",v=window.AdminUtils.escapeHtml,p=15e3,T=[{id:"slido",name:"Slido Extension",version:"\u2014",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],F={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},L=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function G(g){let u=g&&!g.stale?g.report:null;if(!u&&g&&g.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!u)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(u.state==="error"){let b=L.includes(u.error)?u.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+b)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:u.sent||0,queued:u.queued||0,held:u.held||0,blocked:u.blocked||0,skipped:u.late_skipped||0})}}function B(){return`
      <div id="${m}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${T.map(P).join("")}
        </div>
      </div>`}function P(g){let u=g.status==="ready",b="is-cold",o=u?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,e=u&&g.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${g.install.steps.map(c=>{if(c.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${v(ServerI18n.t(c.labelKey))} \u2193</a></li>`;let l=c.showOrigin?` <code class="admin-ext-step-code">${v(window.location.origin)}</code>`:"";return`<li>${v(ServerI18n.t(c.labelKey))}${l}</li>`}).join("")}
          </ol>
        </div>`:"",r=g.hasFireTokenUI?`<div class="admin-ext-token" data-ext-token>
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
      <article class="admin-ext-card ${u?"is-ready":"is-soon"}" data-ext="${g.id}">
        <div class="admin-ext-head">
          <span class="admin-ext-status-dot ${b}" data-ext-dot></span>
          <div class="admin-ext-title">
            <div class="name">${v(g.name)}</div>
            ${u?`<span class="meta" data-ext-version>${v(g.version)}</span>`:""}
          </div>
          ${o}
        </div>
        <p class="admin-ext-desc">${v(ServerI18n.t(g.descKey))}</p>
        ${g.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${v(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${e}
        ${r}
      </article>`}async function N(){try{let g=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!g.ok)return;F.fireToken=await g.json(),A()}catch{}}async function C(){try{let g=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!g.ok)return;let u=await g.json();F.sources=Array.isArray(u.sources)?u.sources:[],D()}catch{}}async function I(){try{let g=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!g.ok)return;F.slidoStatus=await g.json(),W()}catch{}}function h(){C(),I()}async function $(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);let b=await u.json();F.fireToken={enabled:b.enabled,prefix:b.prefix,has_token:!0,rotated_at:b.rotated_at},F.plainToken=b.token,A(),window.AdminUtils.copyText(b.token,ServerI18n.t("extToastTokenGenerated"))}catch(u){console.warn("[ext] regen failed:",u),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function w(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);F.fireToken=await u.json(),F.plainToken=null,A(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(u){console.warn("[ext] revoke failed:",u),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function A(){let g=document.querySelector("[data-fire-token-display]"),u=document.querySelector('[data-fire-token-action="copy"]'),b=document.querySelector('[data-fire-token-action="regen"]'),o=document.querySelector('[data-fire-token-action="revoke"]');if(!g)return;let e=F.fireToken;F.plainToken?(g.textContent=F.plainToken,g.classList.add("is-plain")):e&&e.has_token?(g.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:e.prefix||""}),g.classList.remove("is-plain")):(g.textContent=ServerI18n.t("extTokenNotSetHint"),g.classList.remove("is-plain")),u&&(u.disabled=!F.plainToken),b&&(b.textContent=e&&e.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),o&&(o.disabled=!(e&&e.has_token))}function D(){let g=new Set(F.sources.map(u=>u.source));document.querySelectorAll(".admin-ext-card").forEach(u=>{let b=T.find(r=>r.id===u.dataset.ext);if(!b)return;let o=u.querySelector("[data-ext-dot]");if(!o)return;let e=b.sourceMatch&&g.has(b.sourceMatch);o.classList.toggle("is-live",!!e),o.classList.toggle("is-cold",!e)})}function W(){let g=document.querySelector("[data-slido-status]");if(!g)return;let u=G(F.slidoStatus);g.textContent!==u.text&&(g.textContent=u.text),g.classList.toggle("is-live",u.tone==="is-live"),g.classList.toggle("is-error",u.tone==="is-error");let b=F.slidoStatus&&F.slidoStatus.extension,o=g.closest(".admin-ext-card"),e=o&&o.querySelector("[data-ext-download-step]"),r=o&&o.querySelector("[data-ext-download]"),c=o&&o.querySelector("[data-ext-version]");b&&b.download_url&&b.version?(r&&r.getAttribute("href")!==b.download_url&&r.setAttribute("href",b.download_url),e&&e.hidden&&(e.hidden=!1),c&&c.textContent!=="v"+b.version&&(c.textContent="v"+b.version)):e&&!e.hidden&&(e.hidden=!0)}function k(){let g=document.getElementById("settings-grid");if(!g||document.getElementById(m))return;g.insertAdjacentHTML("beforeend",B());let u=document.getElementById(m);u&&u.addEventListener("click",b=>{let o=b.target.closest("[data-fire-token-action]");if(!o)return;let e=o.dataset.fireTokenAction;e==="regen"?$():e==="revoke"?w():e==="copy"&&F.plainToken&&window.AdminUtils.copyText(F.plainToken,ServerI18n.t("firetokenToastCopied"))}),N(),F.stopPoll||(F.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(m)},intervalMs:p,tick:h}))}window.AdminExtensions={slidoStatusView:G},document.addEventListener("admin-route-mount",({detail:g})=>{g.route==="system"&&g.leaf==="integrations"&&k()})})()});var Wt=Se(()=>{(function(){"use strict";let m="sec-firetoken-overview",v=window.AdminUtils.escapeHtml,p=15e3,T={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function F(){return`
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
    `}async function L(){await Promise.all([G(),B(),P()])}async function G(){try{let g=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!g.ok)return;T.token=await g.json(),$()}catch{}}async function B(){try{let g=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!g.ok)return;let u=await g.json();T.usage24h=Array.isArray(u.usage_24h)?u.usage_24h:[],T.ceilingPerMin=Number(u.ceiling_per_min)||0;let b=document.querySelector("[data-ft-ceiling]");b&&(b.textContent=T.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:T.ceilingPerMin}):""),T.ips=Array.isArray(u.ips)?u.ips:[],A(),D(),w()}catch{}}async function P(){try{let g=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!g.ok)return;let u=await g.json();T.audit=Array.isArray(u.events)?u.events:[],W()}catch{}}async function N(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);let b=await u.json();T.token={enabled:b.enabled,prefix:b.prefix,has_token:!0,rotated_at:b.rotated_at,created_at:b.created_at||b.rotated_at},T.plainToken=b.token,$(),window.AdminUtils.copyText(b.token,ServerI18n.t("firetokenToastGenerated")),P()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function C(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let u=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!u.ok)throw new Error("HTTP "+u.status);T.token=await u.json(),T.plainToken=null,$(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),P()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function I(g){if(!g)return"\u2014";let u=Date.now()/1e3-g;return u<60?ServerI18n.t("firetokenJustNow"):u<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(u/60)}):u<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(u/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(u/86400)})}function h(g){if(!g)return"\u2014";try{return new Date(g*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function $(){let g=T.token,u=document.querySelector("[data-ft-token-display]"),b=document.querySelector("[data-ft-status]"),o=document.querySelector('[data-ft-action="copy"]'),e=document.querySelector('[data-ft-action="regen"]'),r=document.querySelector('[data-ft-action="revoke"]'),c=document.querySelector('[data-ft-stat="created"]'),l=document.querySelector('[data-ft-stat="rotated"]'),d=document.getElementById("adminFtCurl");if(u&&(T.plainToken?(u.textContent=T.plainToken,u.classList.add("is-plain")):g&&g.has_token?(u.textContent=(g.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",u.classList.remove("is-plain")):(u.textContent=ServerI18n.t("firetokenNotSetHint"),u.classList.remove("is-plain")),b&&(g&&g.enabled&&g.has_token?(b.textContent=ServerI18n.t("firetokenStatusHealthy"),b.className="admin-ft-status is-good"):g&&g.has_token?(b.textContent=ServerI18n.t("firetokenStatusDisabled"),b.className="admin-ft-status is-warn"):(b.textContent=ServerI18n.t("firetokenStatusUnset"),b.className="admin-ft-status is-muted")),o&&(o.disabled=!T.plainToken),r&&(r.disabled=!(g&&g.has_token)),e&&(e.textContent=g&&g.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),c&&(c.textContent=g?h(g.created_at):"\u2014"),l&&(l.textContent=g?I(g.rotated_at):"\u2014"),d)){let y=T.plainToken?T.plainToken:g&&g.prefix?g.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";d.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${y}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function w(){let g=T.usage24h.map(c=>Number(c)||0),u=g.reduce((c,l)=>c+l,0),b=g.length?Math.max(...g):0,o=document.querySelector('[data-ft-stat="hits"]'),e=document.querySelector('[data-ft-stat="peak"]'),r=document.querySelector("[data-ft-peak-meta]");o&&(o.textContent=u.toLocaleString()),e&&(e.textContent=b.toLocaleString()),r&&(r.textContent=ServerI18n.t("firetokenPeakMeta",{peak:b.toLocaleString()}))}function A(){let g=document.getElementById("adminFtChart24h");if(!g)return;let u=T.usage24h.map(r=>Number(r)||0);if(!u.length){g.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let b=Math.max(...u),o=(T.ceilingPerMin||0)*60,e=b>0?Math.min(100,o/Math.max(b,o)*100):100;g.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${u.map((r,c)=>{let l=b>0?Math.max(2,r/b*100):2;return`<div class="bar ${b>0&&r===b?"is-peak":""}" style="height:${l}%" title="${c.toString().padStart(2,"0")}:00 \u2014 ${r}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(r=>`<span>${String(r).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function D(){let g=document.getElementById("adminFtIps"),u=document.querySelector("[data-ft-ip-count]");if(!g)return;let b=T.ips||[];if(u&&(u.textContent=b.length?`${b.length} IP`:"\u2014"),!b.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let o=b[0]?.ip;g.innerHTML=b.map((e,r)=>{let c=r===0,l=e.source==="web"&&(e.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${c?"is-top":""}">
          <span class="ip">${v(e.ip||"?")}</span>
          ${c?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${l?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${v(e.source||"\u2014")}</span>
          <span class="cnt">${e.count||0} hits</span>
          <span class="when">${I(e.last_seen)}</span>
        </div>`}).join("")}function W(){let g=document.getElementById("adminFtAudit");if(!g)return;let u=T.audit||[];if(!u.length){g.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let b={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},o={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};g.innerHTML=u.map(e=>{let r=o[e.kind]||"is-info",c=b[e.kind]||e.kind,l=e.meta||{},d=l.prefix?` \xB7 prefix=${v(l.prefix)}`:l.enabled!=null?` \xB7 enabled=${l.enabled}`:"";return`
        <div class="admin-ft-audit-row ${r}">
          <span class="ts">${h(e.ts)}</span>
          <span class="kind">${v(c)}</span>
          <span class="detail">${d}</span>
        </div>`}).join("")}function k(){let g=document.getElementById("settings-grid");if(!g||document.getElementById(m))return;g.insertAdjacentHTML("beforeend",F());let u=document.getElementById(m);u&&u.addEventListener("click",b=>{let o=b.target.closest("[data-ft-action]");if(!o)return;let e=o.dataset.ftAction;e==="regen"?N():e==="revoke"?C():e==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))}),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:p,tick:L}))}document.addEventListener("admin-route-mount",({detail:g})=>{g.route==="system"&&g.leaf==="firetoken"&&k()})})()});var Gt=Se(()=>{(function(){"use strict";let m="sec-about-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(g){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[g]})},p="Danmu Fire",T="https://github.com/guan4tou2/danmu-desktop",F=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],L=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],G="danmu.about.lastUpdateCheck",B={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function P(){return`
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
              <a class="admin-about-changelog-more" href="${T}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${F.slice(0,4).map(k=>`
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
      </div>`}function N(k){if(!k||k<0)return"\u2014";let g=Math.floor(k/86400),u=Math.floor(k%86400/3600),b=Math.floor(k%3600/60);return g>0?`${g}d ${u}h`:u>0?`${u}h ${b}m`:`${b}m`}function C(){let k=document.querySelector("[data-about-tag]"),g=document.querySelector("[data-about-build]"),u=document.querySelector("[data-about-uptime]"),b=document.querySelector("[data-about-update]"),o=document.querySelector("[data-about-checked]"),e=document.querySelector("[data-about-env]"),r=document.querySelector("[data-about-ws-path]");if(k&&(k.textContent=`v${B.appVersion}`),g){let c=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";g.textContent=`BUILD \xB7 ${c} \xB7 stable channel`,e&&(e.textContent=c)}if(u){let c=B.serverStartedAt?B.serverTime-B.serverStartedAt:0;u.textContent=N(c)}if(b&&(B.isLatest===!0?b.textContent=ServerI18n.t("aboutIsLatestYes"):B.isLatest===!1?b.textContent=ServerI18n.t("aboutHasNewVersion",{v:B.latestVersion||""}):b.textContent="\u2014",b.style.color=B.isLatest===!0?"var(--hud-lime)":B.isLatest===!1?"var(--hud-amber)":""),o&&(o.textContent=B.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:I(B.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),r){let c=window.DANMU_CONFIG||{};r.textContent=c.wsPath||"/ws"}}function I(k){let g=Number(k)||0;if(!g)return"\u2014";let u=String(g).length>12?g:g*1e3,b=(Date.now()-u)/1e3;return b<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(b)}):b<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(b/60)}):b<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(b/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(b/86400)})}function h(k,g){let u=r=>String(r||"").replace(/^v/i,"").split("-")[0].split(".").map(function(c){return parseInt(c,10)||0}),b=u(k),o=u(g),e=Math.max(b.length,o.length);for(let r=0;r<e;r++){let c=b[r]||0,l=o[r]||0;if(c>l)return!0;if(c<l)return!1}return!1}async function $({silent:k}={}){k||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let g=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!g.ok)throw new Error("HTTP "+g.status);let b=((await g.json()).tag_name||"").replace(/^v/i,"");B.latestVersion=b,B.lastCheckedAt=Date.now(),B.isLatest=!h(b,B.appVersion);try{localStorage.setItem(G,JSON.stringify({ts:B.lastCheckedAt,latest:b,isLatest:B.isLatest}))}catch{}C(),k||window.showToast&&window.showToast(B.isLatest?ServerI18n.t("aboutToastLatest",{v:B.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:b}),!0)}catch(g){k||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:g.message||""}),!1)}}function w(){try{let k=localStorage.getItem(G);if(!k)return;let g=JSON.parse(k);B.latestVersion=g.latest,B.lastCheckedAt=Number(g.ts)||0,B.isLatest=!!g.isLatest}catch{}}async function A(){try{let k=await fetch("/admin/metrics",{credentials:"same-origin"});if(!k.ok)return;let g=await k.json();B.serverStartedAt=Number(g.server_started_at)||0,B.serverTime=Number(g.server_time)||Date.now()/1e3,C()}catch{}}function D(){let k=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",g=B.serverStartedAt?B.serverTime-B.serverStartedAt:0,u=(navigator.userAgent||"").slice(0,200),b=[`${p} v${B.appVersion}`,`Channel: ${k}`,`Uptime: ${N(g)}`,`User-Agent: ${u}`,`URL: ${location.origin}`].join(`
`);navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(b).then(()=>{window.showToast&&window.showToast(ServerI18n.t("aboutToastCopied"),!0)}).catch(()=>{window.showToast&&window.showToast(ServerI18n.t("aboutToastCopyDenied"),!1)}):window.showToast&&window.showToast(ServerI18n.t("aboutToastNoClipboard"),!1)}function W(){let k=document.getElementById("settings-grid");if(!k||document.getElementById(m))return;k.insertAdjacentHTML("beforeend",P()),B.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",w(),C();let g=document.getElementById(m);g&&g.addEventListener("click",function(u){let b=u.target.closest("[data-about-action]");if(!b)return;let o=b.dataset.aboutAction;o==="copy"?D():o==="check-update"?$({silent:!1}):o==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():o==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",W),W(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:A}))})})()});var Vt=Se(()=>{(function(){"use strict";let m="admin-setup-wizard-root",v="danmu.setupWizard.completed",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},T=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],F=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function L(s){return s?s.label?s.label:s.labelKey?ServerI18n.t(s.labelKey):s.name||s.id||"\u2014":"\u2014"}function G(s){return s?s.descriptionKey?ServerI18n.t(s.descriptionKey):s.description||"":""}let B={open:!1,step:0,themes:F.slice(),activeTheme:F[0].name,selectedTheme:F[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function P(){B.publicUrl||(B.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(s=>s.ok?s.json():null).then(s=>{if(!s||!s.url)return;let n=s.url+"/",a="";s.source==="unavailable"&&(a=s.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:s.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(n===B.publicUrl&&a===B.publicUrlWarning)&&(B.publicUrl=n,B.publicUrlWarning=a,B.open&&w())}).catch(()=>{})}function N(){let s=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";s==="setup"&&!B.open?I():s!=="setup"&&B.open&&h({silent:!0})}let C;function I(){B.open||(C=document.activeElement),B.open=!0,B.step=0,P(),document.body.dataset.setupWizardOpen="1",document.getElementById(m)||(document.body.insertAdjacentHTML("beforeend",$()),o()),r(),D(),w(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function h(s){let n=s&&s.silent;B.open=!1,document.body.dataset.setupWizardOpen="";let a=document.getElementById(m);if(a&&a.remove(),C?.isConnected&&C.focus({preventScroll:!0}),C=null,!n&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/dashboard")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function $(){return`
      <div id="${m}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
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
            ${T.map(function(s,n){return`
                <div class="admin-setup-step" data-step-index="${n}">
                  <span class="bullet">${n+1}</span>
                  <span class="lbl">${p(ServerI18n.t(s.labelKey))}</span>
                </div>
                ${n<T.length-1?'<span class="admin-setup-step-sep"></span>':""}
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
      </div>`}function w(){let s=document.getElementById(m);if(!s)return;s.querySelectorAll(".admin-setup-step").forEach(function(S,_){S.classList.toggle("is-done",_<B.step),S.classList.toggle("is-active",_===B.step),_===B.step?S.setAttribute("aria-current","step"):S.removeAttribute("aria-current")}),s.querySelectorAll(".admin-setup-step-sep").forEach(function(S,_){S.classList.toggle("is-done",_<B.step)});let n=s.querySelector("[data-setup-meta]");n&&(n.textContent=ServerI18n.t("setupWizardStepMeta",{current:B.step+1,total:T.length}));let a=s.querySelector('[data-setup-action="prev"]');a&&(a.disabled=B.step===0);let t=s.querySelector('[data-setup-action="next"]');if(t){let S=T[B.step].id;t.textContent=ServerI18n.t("setupWizardNext")}let i=s.querySelector("[data-setup-foot]");i&&(i.hidden=T[B.step].id==="done");let f=s.querySelector("[data-setup-content]");if(!f)return;let x=T[B.step].id,E=f.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");x==="server"?f.innerHTML=A():x==="moderation"?f.innerHTML=W():x==="theme"?f.innerHTML=u():f.innerHTML=b(),e(x),E&&f.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),x==="done"&&f.querySelector("[data-setup-complete-cta]")?.focus()}function A(){let s=B.readiness,n=s?Number(s.overlay_count)||0:null,a=n!==null&&n>0,i=[{ok:!B.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:B.publicUrlWarning||B.publicUrl},{ok:a,unknown:n===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:a?ServerI18n.t("setupWizardReadyDisplayOk",{n}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(B.activeTheme||B.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:L(B.themes.filter(function(f){return(f.name||f.id)===(B.selectedTheme||B.activeTheme)})[0]||B.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(f){let x=f.unknown?"is-unknown":f.ok?"is-done":"is-pending",E=f.unknown?"?":f.ok?"\u2713":"!",S='<span class="admin-setup-ready-title">'+p(f.title)+'</span><span class="admin-setup-ready-value">'+p(f.value||"")+"</span>",_=f.goto?'<a class="admin-setup-ready-go" href="'+f.goto+'" data-setup-goto="'+f.goto+'">'+p(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+x+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+E+"</span>"+S+_+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${i}</div>
      </div>`}async function D(){try{let s=await fetch("/overlay_status",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let n=await s.json();B.readiness={overlay_count:Number(n.overlay_count)||0,mode:n.mode||""}}catch{B.readiness=null}B.open&&T[B.step].id==="server"&&w()}function W(){let s=B.moderationRules.map(function(n){return`
        <a class="admin-setup-mod-row" href="#/${n.route}" data-setup-goto="#/${n.route}">
          <span class="admin-setup-mod-body">
            <span class="admin-setup-mod-title">${p(ServerI18n.t(n.labelKey))}</span>
            <span class="admin-setup-mod-desc">${p(ServerI18n.t(n.descKey))}</span>
          </span>
          <span class="admin-setup-mod-go">${p(ServerI18n.t("setupWizardModGo"))}<span aria-hidden="true">\u203A</span></span>
        </a>`}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${p(ServerI18n.t("setupWizardStepModeration"))}</h2>
        <p class="admin-setup-step-desc">${p(ServerI18n.t("setupWizardModerationDesc"))}</p>
        <div class="admin-setup-mod-list">${s}</div>
      </div>`}let k=["default","neon","retro","cinema"];function g(){let s={};return(B.themes||[]).forEach(function(n){s[n.name||n.id]=n}),k.map(function(n){let a=F.filter(function(i){return i.name===n})[0],t=s[n];return a?{name:n,label:t&&t.label,labelKey:a.labelKey,descriptionKey:a.descriptionKey,colors:a.colors}:t}).filter(Boolean)}function u(){let s=g();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${s.map(function(n){let a=n.name||n.id||"",t=(B.selectedTheme||B.activeTheme)===a,i=(n.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${t?" is-selected":""}" aria-pressed="${t}" data-setup-theme="${p(a)}">
                ${t?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${i.map(function(f,x){let E=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${p(f)};font-size:${10+x*2}px;text-shadow:0 0 6px ${p(f)}66;">${E[x]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${p(L(n))}</div>
                <div class="admin-setup-theme-sub">${p(G(n))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function b(){let s=(function(){for(let n=0;n<B.themes.length;n+=1){let a=B.themes[n];if((a.name||a.id)===(B.selectedTheme||B.activeTheme))return L(a)}return B.selectedTheme||B.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${p(B.publicUrlWarning||B.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${p(s)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${p(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${p(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function o(){let s=document.getElementById(m);s&&(s.addEventListener("keydown",function(n){if(n.key==="Escape"){n.preventDefault(),n.stopPropagation(),h();return}if(n.key!=="Tab")return;let a=[...s.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(f=>f.getClientRects().length&&f.tabIndex>=0),t=a[0],i=a[a.length-1];(n.shiftKey&&n.target===t||!n.shiftKey&&n.target===i)&&(n.preventDefault(),(n.shiftKey?i:t).focus())}),s.addEventListener("click",function(n){if(n.target===s){h();return}let a=n.target.closest("[data-setup-action]");if(a){if(a.dataset.setupAction==="close"){h();return}if(a.dataset.setupAction==="prev"&&B.step>0){B.step-=1,w();return}a.dataset.setupAction==="next"&&l()}}))}function e(s){let n=document.getElementById(m);if(n){if(s==="moderation"||s==="done"||s==="server"){if(n.querySelectorAll("[data-setup-goto]").forEach(function(a){a.addEventListener("click",function(){h();let t=a.dataset.setupGoto;t&&(window.location.hash=t)})}),s==="done"){let a=n.querySelector("[data-setup-complete-cta]");a&&a.addEventListener("click",d)}return}if(s==="theme"){n.querySelectorAll("[data-setup-theme]").forEach(function(a){a.addEventListener("click",function(){B.selectedTheme=a.dataset.setupTheme||B.selectedTheme,w()})});return}}}async function r(){try{let s=await fetch("/admin/themes",{credentials:"same-origin"});if(!s.ok)return;let n=await s.json(),a=Array.isArray(n.themes)?n.themes:[];if(!a.length)return;B.themes=a.map(function(t){return{name:t.name||t.id||"",label:t.label||t.display_name||t.name||"",description:t.description||"",colors:t.preview_colors||t.colors||t.palette||F[0].colors}}),B.activeTheme=n.active||B.themes[0]&&B.themes[0].name||B.activeTheme,B.selectedTheme||(B.selectedTheme=B.activeTheme),B.open&&T[B.step].id==="theme"&&w()}catch{}}async function c(){if(!B.selectedTheme||B.selectedTheme===B.activeTheme)return!0;try{let s=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:B.selectedTheme})});if(!s.ok)throw new Error("HTTP "+s.status);return B.activeTheme=B.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function l(){if(!(T[B.step].id==="theme"&&!await c())){if(B.step<T.length-1){B.step+=1,w();return}d()}}function d(){try{localStorage.setItem(v,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),h()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}I()},close:function(){h()},isCompleted:function(){try{return!!localStorage.getItem(v)}catch{return!1}},__setCapabilityForTest:function(){}};function y(){window.addEventListener("hashchange",N),N()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&y()})})()});var zt=Se(()=>{(function(){"use strict";let m="sec-poll-deepdive-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(w){return String(w).replace(/[&<>"']/g,function(A){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[A]})},p=null;function T(){return`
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
      </div>`}function F(w){if(w.innerHTML="",!window.AdminEmpty){w.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let A=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});A.classList.add("lg:col-span-2"),A.dataset.emptyKind="poll-deepdive",w.appendChild(A)}let L=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function G(w){return w?new Date(w*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function B(w){if(!w||w.length<2)return"";let A=Math.max.apply(null,w.map(function(u){return u.n}).concat([1])),D=100,W=32,k=D/(w.length-1),g=w.map(function(u,b){let o=(b*k).toFixed(2),e=(W-u.n/A*(W-2)-1).toFixed(2);return o+","+e});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+D+" "+W+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+g.join(" ")+'" /></svg>'}function P(w){let A=w.state||(w.active?"active":"ended"),D=w.question||"\u2014",W=Array.isArray(w.options)?w.options:[],k=function(s){return Number(s.votes!=null?s.votes:s.count)||0},g=W.reduce(function(s,n){return s+k(n)},0),u=A==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:G(w.ended_at)}),b=(function(){let s=Number(w.started_at)||0;if(!s)return"\u2014";let n=A==="active"?Date.now()/1e3:Number(w.ended_at)||s,a=Math.max(0,Math.floor(n-s));return Math.floor(a/60)+":"+String(a%60).padStart(2,"0")})(),o=Number(window._lastOverlayCount)||0,e=o>0?Math.round(g/o*100)+"%":"\u2014",r=o>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:g,audience:o}):ServerI18n.t("pollDeepdiveParticipationUnknown"),c=(function(){let s=Array.isArray(w.questions)?w.questions:[],n=0;for(let a of s)n+=Number(a.duplicate_attempts)||0;return s.length||(n=Number(w.duplicate_attempts)||0),n})(),l=W.map(function(s,n){let a=k(s),t=g>0?a/g*100:0,i=L[n%L.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${v(s.label||s.text||s.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:n+1}))}</span>
            <span class="votes">${a} \xB7 ${t.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${t.toFixed(2)}%;background:${i}"></div>
          </div>
        </div>`}).join(""),d=Array.isArray(w.vote_timeline)?w.vote_timeline:[],y=d.length>=2?B(d):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${v(D)}</div>
          <div class="admin-pdd-state">${v(u)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${g}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${e}</div><div class="sub">${v(r)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${v(b)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${c}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${W.length?l:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${y}</div>
        </article>
      </div>`}function N(){let w=document.querySelector("[data-pdd-grid]");if(w){if(!p||!p.poll_id){F(w);return}w.innerHTML=P(p)}}async function C(){try{let w=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!w.ok)return;p=await w.json(),N()}catch{}}function I(){if(!p||!Array.isArray(p.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let w=[["option_label","votes","percentage"]],A=p.options.reduce(function(u,b){return u+(Number(b.votes!=null?b.votes:b.count)||0)},0);p.options.forEach(function(u,b){let o=Number(u.votes!=null?u.votes:u.count)||0,e=A>0?(o/A*100).toFixed(2):"0.00";w.push([u.label||"option_"+(b+1),o,e])});let D=w.map(function(u){return u.map(window.AdminUtils.csvCell).join(",")}).join(`
`),W=new Blob([D],{type:"text/csv;charset=utf-8"}),k=URL.createObjectURL(W),g=document.createElement("a");g.href=k,g.download="poll-"+(p.poll_id||"current")+".csv",document.body.appendChild(g),g.click(),document.body.removeChild(g),setTimeout(function(){URL.revokeObjectURL(k)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function h(){try{let w=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!w.ok)throw new Error("HTTP "+w.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function $(){let w=document.getElementById("settings-grid");if(!w||document.getElementById(m))return;w.insertAdjacentHTML("beforeend",T());let A=document.getElementById(m);A&&A.addEventListener("click",function(D){let W=D.target.closest("[data-pdd-action]");W&&(W.dataset.pddAction==="export-csv"?I():W.dataset.pddAction==="push"&&h())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",$),$(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:5e3,tick:C}))})})()});var Jt=Se(()=>{(function(){"use strict";let m="admin-message-drawer-root",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(r){return String(r).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})},T={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},F=null;function L(r){let c=r.detail&&r.detail.entry;c&&(T.open||(F=document.activeElement),T.entry=c,G(),c.data&&c.data.fingerprint&&C(c.data.fingerprint),I(c))}function G(){T.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(m)||(document.body.insertAdjacentHTML("beforeend",h()),$()),w();let r=document.querySelector("#"+m+" .admin-msgd-v4__close")||document.querySelector("#"+m+" button");if(r)try{r.focus({preventScroll:!0})}catch{}}function B(){T.open=!1,document.body.dataset.messageDrawerOpen="";let r=document.getElementById(m);if(r&&r.remove(),F&&typeof F.focus=="function"&&document.contains(F))try{F.focus({preventScroll:!0})}catch{}F=null}function P(r){if(!T.open)return;if(r.key==="Escape"){B();return}let c=document.activeElement,l=c?(c.tagName||"").toLowerCase():"";if(!(c&&(c.isContentEditable||l==="input"||l==="textarea"||l==="select"))){if(r.key==="ArrowLeft"||r.key==="k"){N(-1),r.preventDefault();return}if(r.key==="ArrowRight"||r.key==="j"){N(1),r.preventDefault();return}}}function N(r){if(!T.entry)return;let c=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(c=window.AdminLiveFeed.getEntries()),!c.length)return;let l=c.findIndex(function(s){return s.id===T.entry.id});if(l<0)return;let d=l+-r;if(d<0||d>=c.length){window.showToast&&window.showToast(r<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let y=c[d];T.entry=y,T.fingerprintRecord=null,I(y),w(),y.data&&y.data.fingerprint&&C(y.data.fingerprint)}async function C(r){try{let c=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!c.ok)return;let l=await c.json(),y=(Array.isArray(l.records)?l.records:[]).find(function(s){return s.fingerprint===r});T.fingerprintRecord=y||null,w()}catch{}}function I(r){let c=r.data&&r.data.fingerprint;if(!c){T.sameFpEntries=[];return}let l=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(l=window.AdminLiveFeed.getEntries()),T.sameFpEntries=l.filter(function(d){return(d.data&&d.data.fingerprint||d.fingerprint||"")===c}).slice(0,8)}function h(){return`
      <div id="${m}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function $(){let r=document.getElementById(m);r&&r.addEventListener("click",function(c){let l=c.target.closest("[data-msgd-action]");if(!l)return;c.stopPropagation();let d=l.dataset.msgdAction;d==="close"?B():d==="ban-fp"?g():d==="ban-fp-quick"?k():d==="recall-msg"?b():d==="blacklist-kw"?o():d==="reply"?e():d==="prev"?N(-1):d==="next"&&N(1)})}function w(){let r=document.getElementById(m);if(!r)return;let c=r.querySelector("[data-msgd-body]");c&&(c.innerHTML=A())}function A(){let r=T.entry;if(!r)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let c=r.data||{},l=c.fingerprint||"\u2014",d=l==="\u2014"?"\u2014":l.slice(0,8),y=l==="\u2014"?"\u2014":l.slice(0,12),s=r.ts?D(r.ts):"\u2014",n=c.nickname||ServerI18n.t("msgDrawerAnonymous"),a=T.fingerprintRecord||{},t=Number(a.message_count)||0,i=Number(a.violation_count)||0,f=T.sameFpEntries||[],x=f.length?Math.round(f.reduce((S,_)=>S+((_.data||_).text||"").length,0)/f.length):(c.text||"").length,E=0;for(let S=0;S<l.length;S++)E=E*31+l.charCodeAt(S)&65535;return E=E%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${E})">${p((n||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${p(n)}</div>
          <div class="admin-msgd-v4__fp">fp:${p(y)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${p(s)}</span>
      </div>

      <div class="admin-msgd-v4__body">${p(c.text||"")}</div>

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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${t||f.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${x}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${i>0?"warn":"good"}">${i}</div></div>
        </div>
        <div class="admin-msgd-v4__sender-meta">
          IP \xB7 ${p(c.ip||"\u2014")}<br/>
          UA \xB7 ${p(c.user_agent||c.ua||"\u2014")}
        </div>
      </section>

      <section class="admin-msgd-v4__section">
        <!-- D-4 i18n: same deferred EN\xB7\u4E2D\u6587 bilingual monolabel pattern as
             SENDER PROFILE above \u2014 left untouched. -->
        <div class="admin-msgd-v4__seclabel">${ServerI18n.t("msgDrawerSecModeration")}</div>
        <div class="admin-msgd-v4__mod-buttons">
          <button type="button" class="admin-msgd-v4__modbtn is-ban" data-msgd-action="ban-fp" ${l==="\u2014"?"disabled":""}>${p(ServerI18n.t("msgdBanFpBtn"))}</button>
          <!-- 2026-10-29\uFF1A\u539F\u672C\u9019\u88E1\u662F\u300C\u975C\u97F3\u6307\u7D0B\u300D\uFF0B\u300C\u25D1 Mask\u300D\u5169\u9846\u3002
               \u975C\u97F3\u8207\u5C01\u7981\u6253\u7684\u662F\u540C\u4E00\u652F API\uFF08\u540C\u4E00\u500B\u6C38\u4E45\u6548\u679C\uFF09\uFF0C\u800C Mask \u5176\u5BE6\u662F
               \u628A\u6574\u53E5\u6587\u672C\u52A0\u9032\u9ED1\u540D\u55AE\u2014\u2014\u5169\u9846\u90FD\u5728\u627F\u8AFE\u4E00\u500B\u4E0D\u5B58\u5728\u7684\u9078\u9805\u3002
               \u63DB\u6210\u771F\u7684\u505A\u5F97\u5230\u7684\u4E8B\uFF1A\u628A\u9019\u4E00\u5247\u5F9E\u5927\u87A2\u5E55\u64A4\u4E0B\u3002 -->
          <button type="button" class="admin-msgd-v4__modbtn is-mask" data-msgd-action="recall-msg" ${c.message_id?"":"disabled"}>${p(ServerI18n.t("lfRecallBtn"))}</button>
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
    `}function D(r){try{let c=new Date(r),l=String(c.getHours()).padStart(2,"0"),d=String(c.getMinutes()).padStart(2,"0"),y=String(c.getSeconds()).padStart(2,"0");return l+":"+d+":"+y}catch{return"\u2014"}}function W(r){let c;if(typeof r=="number")c=r*1e3;else if(typeof r=="string")c=new Date(r).getTime();else return"\u2014";if(!c)return"\u2014";let l=(Date.now()-c)/1e3;return l<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(l)}):l<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(l/60)}):l<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(l/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(l/86400)})}async function k(r,c,l){let d=T.entry&&T.entry.data&&T.entry.data.fingerprint;if(!d)return;let y=parseInt(c||0,10)||0,s=y>0?await window.AdminModeration.banFingerprint(d,y,r):await window.AdminModeration.callBlock("fingerprint",d,r);if(!s.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:s.error||""}),!1);return}let n=l||(y>0?ServerI18n.t("msgDrawerSecondsLabel",{n:y}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:d.slice(0,8),label:n}),!0),B()}async function g(){let r=T.entry&&T.entry.data||{},c=r.fingerprint||"\u2014";if(c==="\u2014")return;let l=c.slice(0,12),d=r.nickname||ServerI18n.t("msgDrawerAnonymous"),y=0;for(let E=0;E<c.length;E++)y=y*31+c.charCodeAt(E)&65535;y=y%360;let s=document.createElement("div");s.innerHTML=`
      <div class="admin-bancfm-target">
        <span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 ${y})">${p((d||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-bancfm-meta">
          <div class="nick">@${p(d)}</div>
          <div class="fp">fp:${p(l)}</div>
          <div class="ip">IP \xB7 ${p(r.ip||"\u2014")} \xB7 ${p(r.user_agent||r.ua||"\u2014")}</div>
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
      <div class="admin-bancfm-warn">${ServerI18n.t("msgDrawerBanWarn")}</div>`;let n=E=>{s.querySelectorAll(".admin-bancfm-dchip").forEach(S=>S.classList.remove("is-active")),E.classList.add("is-active")};if(s.addEventListener("click",E=>{let S=E.target.closest("[data-ban-duration]");S&&n(S)}),s.addEventListener("keydown",E=>{if(E.key!=="Enter"&&E.key!==" ")return;let S=E.target.closest("[data-ban-duration]");S&&(E.preventDefault(),n(S))}),!window.HudConfirm||!await window.HudConfirm.open({icon:"\u2298",title:ServerI18n.t("msgDrawerBanConfirmTitle"),subtitle:ServerI18n.t("cfmSubBanConfirm"),severity:"danger",body:s,confirmLabel:ServerI18n.t("msgDrawerConfirmBan"),cancelLabel:ServerI18n.t("cancel"),width:480}))return;let t=(s.querySelector("[data-ban-reason]")||{}).value||"",i=s.querySelector(".admin-bancfm-dchip.is-active"),f=i&&parseInt(i.dataset.banDuration||"0",10)||0,x=i?i.textContent.trim():ServerI18n.t("msgDrawerPermanent");return k(t.trim(),f,x)}function u(){}async function b(){let r=T.entry,c=r&&r.data&&r.data.message_id;if(!c)return;if(!(await window.AdminModeration.recall(c)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),B()}async function o(){let r=T.entry&&T.entry.data&&T.entry.data.text;if(!r)return;await window.AdminModeration.blockKeyword(r)&&B()}async function e(){let r=document.querySelector("[data-msgd-reply]"),c=r?r.value.trim():"";if(c)try{let l=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:c})});if(!l.ok)throw new Error("HTTP "+l.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),r&&(r.value="")}catch(l){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:l.message||""}),!1)}}window.AdminMessageDrawer={open:function(r){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:r}}))},close:B},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",L),document.addEventListener("keydown",P))})})()});var Yt=Se(()=>{(function(){"use strict";let m="danmu.notifications.read",v="danmu.notifications.archived",p=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},T={items:[],refreshTimer:0};function F(s){try{let n=localStorage.getItem(s);if(!n)return new Set;let a=JSON.parse(n);return new Set(Array.isArray(a)?a:[])}catch{return new Set}}function L(s,n){try{localStorage.setItem(s,JSON.stringify(Array.from(n)))}catch{}}function G(s){let n=F(m);n.add(s),L(m,n)}async function B(){let s=[P().catch(function(){return[]}),I().catch(function(){return[]}),h().catch(function(){return[]}),$().catch(function(){return[]})],a=(await Promise.all(s)).flat();a.sort(function(t,i){return(i.ts||0)-(t.ts||0)}),T.items=a,k(),b()&&g()}async function P(){let s=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!s.ok)return[];let n=await s.json();return(Array.isArray(n.events)?n.events:[]).map(function(t,i){let f=(Number(t.ts)||0)*1e3,x="tok-"+(t.ts||i)+"-"+(t.kind||"x"),E=t.kind||"?",S="info",_=ServerI18n.t("notifTitleFireTokenEvent");if(E==="rotated")S="info",_=ServerI18n.t("notifTitleFireTokenRotated");else if(E==="revoked")S="warn",_=ServerI18n.t("notifTitleFireTokenRevoked");else if(E==="toggled"){let V=t.meta&&t.meta.enabled;S=V?"good":"warn",_=ServerI18n.t("notifTitleFireTokenToggled",{state:V?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:x,sev:S,src:"Fire Token",ts:f,title:_,desc:ServerI18n.t("notifDescEventType",{kind:E})+(t.meta?" \xB7 "+JSON.stringify(t.meta):""),raw:t}})}function N(s){let n=typeof s=="string"?s:JSON.stringify(s||""),a=5381;for(let t=0;t<n.length;t++)a=(a<<5)+a+n.charCodeAt(t)>>>0;return a.toString(36)}function C(s,n,a){return s+(n.id?String(n.id):a)}async function I(){let s=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!s.ok)return[];let n=await s.json();return(Array.isArray(n.events)?n.events:[]).map(function(t,i){let f=(Number(t.ts)||0)*1e3,x="flt-"+(t.ts||0)+"-"+(t.seq!=null?"s"+t.seq:(t.action||"x")+"-"+N([t.rule_id,t.text_excerpt])),E=t.action||"match";return{id:x,sev:E==="drop"?"warn":"info",src:"Moderation",ts:f,title:ServerI18n.t("notifTitleFilterHit",{action:E}),desc:ServerI18n.t("notifDescFilterHit",{rule:t.rule_id||"?",text:(t.text_excerpt||"").slice(0,60)}),raw:t}})}async function h(){let s=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!s.ok)return[];let n=await s.json();return(Array.isArray(n.events)?n.events:[]).map(function(t,i){let f=(Number(t.ts)||0)*1e3,x=String(t.kind||"?");return{id:C("wh-",t,(t.ts||0)+"-"+x+"-"+N([t.actor,t.meta])),sev:x==="unregister"?"warn":"info",src:"Webhooks",ts:f,title:ServerI18n.t("notifTitleWebhookEvent",{kind:x}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:t.actor||"system"})+(t.meta?" \xB7 "+JSON.stringify(t.meta):""),raw:t}})}async function $(){let s=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!s.ok)return[];let n=await s.json(),a=Array.isArray(n.events)?n.events:[],t=new Set(["auth","broadcast","system","session","sessions"]);return a.filter(function(i){return t.has(String(i.source||""))?!(String(i.source)==="auth"&&(i.kind==="login"||i.kind==="logout")):!1}).map(function(i){let f=(Number(i.ts)||0)*1e3,x=String(i.kind||"?"),E=C("sys-",i,(i.ts||0)+"-"+(i.source||"x")+"-"+x+"-"+N([i.actor,i.meta])),S=x==="login_failed"?"warn":"info",_=i.source==="broadcast"&&x==="mode_changed"?i.meta?.to:null;return{id:E,sev:S,src:"System",ts:f,title:_==="live"?ServerI18n.t("uiDisplayEnabled"):_==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:x}),desc:ServerI18n.t("notifDescSystemEvent",{source:i.source||"?",actor:i.actor||"system"}),raw:i}})}let w="admin-notif-panel",A={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function D(s){let n=A[s];return n?ServerI18n.t(n.key):s}function W(){let s=F(m),n=F(v);return T.items.filter(a=>!s.has(a.id)&&!n.has(a.id))}function k(){let s=document.querySelector("[data-notif-badge]");if(!s)return;let n=W().length;s.textContent=n>99?"99+":String(n),s.hidden=n===0}function g(){let s=document.getElementById(w);if(!s)return;let n=s.contains(document.activeElement)?document.activeElement:null,a=W().slice(0,20),t=a.length?a.map(i=>{let f=A[i.src];return'<li class="admin-notif__item" data-sev="'+p(i.sev)+'"><div class="admin-notif__text">'+p(i.title)+'</div><div class="admin-notif__meta">'+p(D(i.src))+" \xB7 "+p(u(i.ts))+"</div>"+(f?'<button type="button" class="admin-notif__action" data-notif-go="'+p(f.hash)+'" data-notif-id="'+p(i.id)+'">'+p(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+p(ServerI18n.t("notifEmpty"))+"</li>";s.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+p(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+p(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+t+"</ul>",n&&(Array.from(s.querySelectorAll("[data-notif-id]")).find(f=>f.dataset.notifId===n.dataset.notifId)||s.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function u(s){if(!s)return"\u2014";let n=(Date.now()-s)/1e3;return n<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(n)}):n<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(n/60)}):n<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(n/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(n/86400)})}function b(){let s=document.getElementById(w);return!!s&&!s.hidden}function o(){let s=document.getElementById(w);s&&(g(),s.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),s.querySelector("[data-notif-readall]").focus({preventScroll:!0}),T.refreshTimer||(T.refreshTimer=setInterval(B,3e4)))}function e(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&o()}function r(){let s=document.getElementById(w),n=document.getElementById("admin-notif-bell");n?.setAttribute("aria-expanded","false"),s?.contains(document.activeElement)&&n?.focus({preventScroll:!0}),s&&(s.hidden=!0),T.refreshTimer&&(clearInterval(T.refreshTimer),T.refreshTimer=0)}function c(){b()?r():o()}function l(){let s=document.querySelector(".admin-dash-topbar-actions");if(!s||document.getElementById("admin-notif-bell"))return;let n=document.createElement("button");if(n.id="admin-notif-bell",n.type="button",n.className="admin-dash-search is-icon-only admin-notif-bell",n.setAttribute("aria-haspopup","dialog"),n.setAttribute("aria-controls",w),n.setAttribute("aria-expanded",String(b())),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.title=ServerI18n.t("adminRouteTitle_notifications"),n.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',s.insertBefore(n,s.firstChild),!document.getElementById(w)){let a=document.createElement("div");a.id=w,a.className="admin-notif",a.setAttribute("role","dialog"),a.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),a.hidden=!0,document.body.appendChild(a)}k(),e()}function d(){document.addEventListener("click",s=>{if(s.target.closest("#admin-notif-bell")){s.preventDefault(),c();return}let n=s.target.closest("[data-notif-go]");if(n){G(n.dataset.notifId),r(),location.hash=n.dataset.notifGo,k();return}if(s.target.closest("[data-notif-readall]")){W().forEach(a=>G(a.id)),g(),k();return}b()&&!s.target.closest("#"+w)&&r()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&b()&&r()}),window.addEventListener("hashchange",e),e()}function y(){l(),B()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(l).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),d(),y()})})()});var Qt=Se(()=>{(function(){"use strict";let m="sec-audit-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},p={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},T={events:[],filterActor:"all",filterSeverity:"all"};function F(){return`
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
      </div>`}function L(o){if(!o)return"\u2014";try{let e=new Date(Number(o)*1e3),r=String(e.getHours()).padStart(2,"0"),c=String(e.getMinutes()).padStart(2,"0"),l=String(e.getSeconds()).padStart(2,"0");return`${r}:${c}:${l}`}catch{return"\u2014"}}function G(o){let e=String(o.action||o.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(e)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(e)?"warn":"info"}function B(o){return o==="danger"?"var(--hud-crimson, #f87171)":o==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function P(o){return T.filterActor==="all"||String(o.actor||"").toLowerCase()===T.filterActor}function N(o){return T.filterSeverity==="all"||G(o)===T.filterSeverity}function C(){return T.events.filter(function(o){return P(o)&&N(o)})}function I(o){let e=o&&o.meta&&typeof o.meta=="object"?o.meta:{};return e.target||e.keyword||e.fp||e.fingerprint||e.name||e.mode||e.session||e.hook_id||o.target||""}function h(o,e){let r=o!=null,c=e!=null;if(!r&&!c)return"";let l=r?v(JSON.stringify(o)):"",d=c?v(JSON.stringify(e)):"";return r?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${l}</span> \u2192 <span class="admin-audit-diff-a">${d}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${d}</span></span>`}function $(o){let e=o&&o.meta&&typeof o.meta=="object"?o.meta:{},r=[];o.detail&&r.push(`<span>${v(String(o.detail))}</span>`);let c=h(o.before,o.after);c&&r.push(c);let l=Object.assign({},e);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(y){delete l[y]}),Object.keys(l).length&&r.push(`<code class="admin-ui-code admin-audit-meta-extra">${v(JSON.stringify(l))}</code>`),!r.length){let y=p[o.source]&&p[o.source].label||o.source||"system";r.push(`<span>${v(String(y))}</span>`)}return r.join(" ")}function w(o){return o==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":o==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function A(){let o=document.querySelector("[data-audit-rows]");if(!o)return;let e=C();if(!e.length){o.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}o.innerHTML=e.map(function(r){let c=G(r),l=B(c),d=String(r.actor||"system"),y=I(r);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${c}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${v(L(r.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${l};box-shadow:0 0 6px ${l}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${w(d)}">${v(d)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${v(String(r.action||r.kind||"\u2014"))}</span>
              ${y?`<span class="admin-ui-target admin-audit-target">\u2192 ${v(String(y))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${$(r)}</div>
          </div>
        </div>`}).join("")}function D(){let o=document.querySelector("[data-audit-summary]");if(!o)return;let e=C().length,r=T.filterActor==="all"?ServerI18n.t("auditAllRoles"):T.filterActor,c=T.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):T.filterSeverity.toUpperCase();o.textContent=ServerI18n.t("auditSummaryLine",{n:e,actor:r,sev:c})}function W(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(o){o.classList.toggle("is-active",o.dataset.auditActorFilter===T.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(o){o.classList.toggle("is-active",o.dataset.auditSeverityFilter===T.filterSeverity)})}async function k(){try{let o=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!o.ok)return;let e=await o.json(),r=Array.isArray(e.events)?e.events.slice():[];r.sort(function(c,l){return Number(l.ts||0)-Number(c.ts||0)}),T.events=r,W(),A(),D()}catch{}}function g(){let o=C();if(!o.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let e=new Blob([JSON.stringify(o,null,2)],{type:"application/json;charset=utf-8"}),r=URL.createObjectURL(e),c=document.createElement("a");c.href=r,c.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(c),c.click(),document.body.removeChild(c),setTimeout(function(){URL.revokeObjectURL(r)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:o.length}),!0)}function u(){let o=document.getElementById(m);o&&o.addEventListener("click",function(e){let r=e.target.closest("[data-audit-actor-filter]");if(r){T.filterActor=r.dataset.auditActorFilter||"all",W(),A(),D();return}let c=e.target.closest("[data-audit-severity-filter]");if(c){let l=c.dataset.auditSeverityFilter||"all";T.filterSeverity=T.filterSeverity===l?"all":l,W(),A(),D();return}if(e.target.closest("[data-audit-export]")){g();return}e.target.closest("[data-audit-refresh]")&&k()})}function b(){let o=document.getElementById("settings-grid");!o||document.getElementById(m)||(o.insertAdjacentHTML("beforeend",F()),u())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",b),b(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:3e4,tick:k}))})})()});var Xt=Se(()=>{(function(){"use strict";let m="sec-audience-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},p=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],T=20,F={records:[],filter:"all",shown:T,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function L(a){if(!a)return p[0];let t=0;for(let i=0;i<a.length;i++)t=t*31+a.charCodeAt(i)>>>0;return p[t%p.length]}function G(a){if(!a)return"\u2014";let t=typeof a=="number"?a*1e3:new Date(a).getTime();if(!t)return"\u2014";let i=Math.max(0,(Date.now()-t)/1e3);return i<60?Math.floor(i)+"s":i<3600?Math.floor(i/60)+"m":i<86400?Math.floor(i/3600)+"h":Math.floor(i/86400)+"d"}function B(a){return a==="blocked"||a==="high"?"is-danger":a==="mid"?"is-warn":"is-success"}function P(){return`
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
      </div>`}function N(){let a=F.search.trim().toLowerCase(),t=F.records.slice();return a&&(t=t.filter(function(i){return String(i.nickname||"").toLowerCase().indexOf(a)!==-1||String(i.hash||"").toLowerCase().indexOf(a)!==-1})),t.sort(function(i,f){return F.sort==="last_seen"?(Number(f.last_seen)||0)-(Number(i.last_seen)||0):(Number(f.msgs)||0)-(Number(i.msgs)||0)}),F.filter==="all"?t:F.filter==="flagged"?t.filter(function(i){return i.state==="flagged"||i.state==="blocked"}):F.filter==="extension"?t.filter(function(i){return i.fingerprint&&(i.fingerprint.indexOf("slido")===0||i.fingerprint.indexOf("ext_")===0)}):t}function C(){let a=document.querySelector("[data-aud-stats]");if(!a)return;let t=F.records,i=t.length,f=t.filter(function(_){return _.state==="flagged"}).length,x=t.filter(function(_){return _.state==="blocked"}).length,E=t.reduce(function(_,V){return _+(Number(V.msgs)||0)},0),S=t.filter(function(_){let V=_.last_seen;if(!V)return!1;let R=typeof V=="number"?V*1e3:new Date(V).getTime();return(Date.now()-R)/1e3<300}).length;a.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${i}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${S}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${E}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${f}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${x}</div></div>`}function I(){let a=document.querySelector("[data-aud-filters]");if(!a)return;let t=F.records.length,i=F.records.filter(function(f){return f.state==="flagged"||f.state==="blocked"}).length;a.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:t})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:i})}</button>`}let h="__anon__";function $(a){let t=(a.nickname||"").trim();return!t||t==="\u533F\u540D"}function w(a){let t=a.hash||a.fingerprint||"";return t?t.length>9?t.slice(0,4)+"\u2026"+t.slice(-4):t:"\u2014"}function A(){let a=[],t=[];return N().forEach(function(i){$(i)?t.push(i):a.push(i)}),t.length&&a.push({_anonGroup:!0,_count:t.length,fingerprint:h,msgs:t.reduce(function(i,f){return i+(Number(f.msgs)||0)},0),blocked:t.reduce(function(i,f){return i+(Number(f.blocked)||0)},0),last_seen:Math.max.apply(null,t.map(function(i){return i.last_seen||0})),state:t.some(function(i){return i.state==="blocked"})?"blocked":"active"}),a}function D(){let a=document.querySelector("[data-aud-list]"),t=document.querySelector("[data-aud-summary]");if(!a)return;let i=A(),f=Math.min(i.length,F.shown);if(t&&(t.textContent=ServerI18n.t("audienceShownOfTotal",{n:f,total:i.length})),i.length===0){a.innerHTML="";let _=window.AdminEmpty.render("audience");_.dataset.emptyKind="audience",a.appendChild(_);return}let x=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,E=i.slice(0,f).map(function(_){let V=_.fingerprint||"\u2014",R=_.state==="blocked",j=_._anonGroup?ServerI18n.t("audienceAnonymous"):(_.nickname||"").trim(),O=_._anonGroup?"?":j.slice(0,1),K=L(V);return`
        <div class="admin-aud-row${F.selectedFp===V?" is-selected":""}" data-aud-row data-aud-fp="${v(V)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${K}">${v(O)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${v(j)}</span>
            ${_._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:_._count})}</span>`:""}
            ${R&&!_._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${_._anonGroup?"\u2014":v(w(_))}</span>
          <span class="col col-msgs">${Number(_.msgs)||0}</span>
          <span class="col col-blocked">${Number(_.blocked)||0}</span>
          <span class="col col-seen">${v(G(_.last_seen))}</span>
          <span class="col col-actions">
            ${_._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${v(V)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),S=i.length>f?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";a.innerHTML=x+E+S}function W(a){return a&&F.records.find(function(t){return t.fingerprint===a})||null}function k(a){if(!a)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let t=[],i=Number(a.msgs)||0,f=a.fingerprint||"";a.state==="blocked"&&t.push(ServerI18n.t("audienceRuleBlocked")),a.state==="flagged"&&t.push(ServerI18n.t("audienceRuleFlagged")),i>=25?t.push(ServerI18n.t("audienceRuleMsgOver",{n:i})):i>=15&&t.push(ServerI18n.t("audienceRuleMsgNear",{n:i}));let x=F.records.filter(function(V){return V.ip&&a.ip&&V.ip===a.ip}).length;x>=3&&t.push(ServerI18n.t("audienceRuleSameIp",{n:x})),(f.indexOf("slido")===0||f.indexOf("ext_")===0)&&t.push(ServerI18n.t("audienceRuleBridge")),(a.nickname==="\u533F\u540D"||!a.nickname)&&t.push(ServerI18n.t("audienceRuleNoNick"));let E="normal",S="var(--hud-lime)",_="NORMAL";return a.state==="blocked"?(E="blocked",S="var(--hud-crimson)",_="BLOCKED"):a.state==="flagged"||i>=25?(E="high",S="var(--hud-crimson)",_="HIGH RISK"):(i>=15||x>=3)&&(E="mid",S="var(--hud-amber)",_="MID"),{level:E,color:S,label:_,rules:t}}async function g(a){F.detailLoading=!0;try{let t=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!t.ok){F.detailMessages=[];return}let i=await t.json(),f=Array.isArray(i.records)?i.records:[],x=Date.now()-300*1e3;F.detailMessages=f.filter(function(E){return(E.fingerprint||"")!==a?!1:(E.timestamp?new Date(E.timestamp).getTime():0)>=x}).slice(0,8)}catch{F.detailMessages=[]}finally{F.detailLoading=!1}}function u(){let a=document.querySelector("[data-aud-detail]");if(!a)return;let t=F.selectedFp;if(!t){a.hidden=!0,a.innerHTML="";return}let i=W(t);if(!i){F.selectedFp=null,a.hidden=!0;return}a.hidden=!1;let f=k(i);a.dataset.riskLevel=f.level;let x=L(t),E=!i.nickname||i.nickname==="\u533F\u540D",S=E?ServerI18n.t("audienceAnonymous"):i.nickname,_=E?"?":S.slice(0,1),V="fp:"+(t||"").slice(0,8),R=f.rules.length?f.rules.map(function(O){return"<li>"+v(O)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",j="";F.detailLoading?j='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":F.detailMessages.length===0?j='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":j=F.detailMessages.map(function(O){let K=O.muted?"MASKED":O.banned?"BLOCKED":"SHOWN",M=O.muted?"var(--hud-amber)":O.banned?"var(--hud-crimson)":"var(--hud-lime)",q=O.timestamp?new Date(O.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+v(q)+'</span><span class="m">'+v(O.text||"")+'</span><span class="s" style="color:'+M+'">'+K+"</span></div>"}).join(""),a.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+B(f.level)+'">'+v(f.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+x+'">'+v(_)+'</span><div><div class="nick">'+v(S)+'</div><div class="fp">'+v(V)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+f.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:f.rules.length})+"</div><ul>"+R+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+j+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionBanFp")+'</button><button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="detail-mask" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionMask")+"</button>"+(i.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+v(t)+'" data-aud-flagged="'+(i.is_flagged?"true":"false")+'">'+(i.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+v(t)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function b(a){F.selectedFp=a,F.detailMessages=[],u(),g(a).then(u)}async function o(){try{let a=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!a.ok)return;let t=await a.json();F.records=Array.isArray(t.entries)?t.entries:[],F.serverStats=t&&t.stats||null,C(),I(),D(),F.selectedFp&&u()}catch{}}async function e(a,t,i){if(a)try{let f=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a,flagged:!!t,note:i||""})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(t?ServerI18n.t("audienceToastFlagged",{fp:a.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:a.slice(0,8)}),!0),o()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:f.message||""}),!1)}}async function r(a,t){if(!a||a==="\u2014")return;let i=t??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:a.slice(0,8)}),"")||"");if(i!==null)try{let f=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a,reason:i})});if(!f.ok)throw new Error("HTTP "+f.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:a.slice(0,8)}),!0),o()}catch(f){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:f.message||""}),!1)}}async function c(a){if(!(!a||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+v(a.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let i=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:a})});if(!i.ok)throw new Error("HTTP "+i.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),o()}catch(i){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:i.message||""}),!1)}}async function l(a){if(!(!a||a==="\u2014"))try{let t=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",pattern:a,action:"block",priority:0,enabled:!0})});if(!t.ok)throw new Error("HTTP "+t.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastMasked",{fp:a.slice(0,8)}),!0),o()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastMaskFailed",{msg:t.message||""}),!1)}}async function d(a){if(!(!a||a==="\u2014"))try{let t=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json(),x=(Array.isArray(i.rules)?i.rules:[]).filter(function(S){return S&&S.type==="fingerprint"&&S.pattern===a});if(x.length===0){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let E=0;for(let S of x)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:S.rule_id||S.id})}).catch(function(){return{ok:!1}})).ok&&(E+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:E,fp:a.slice(0,8)}),!0),o()}catch(t){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:t.message||""}),!1)}}async function y(a){if(!(!a||a==="\u2014"||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("audienceBanTitle"),subtitle:ServerI18n.t("cfmSubBanFp"),severity:"danger",body:ServerI18n.t("audienceBanBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+v(a.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceBanConfirm")})))try{let i=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",value:a})});if(!i.ok)throw new Error("HTTP "+i.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastBanned",{fp:a.slice(0,8)}),!0),o()}catch(i){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:i.message||""}),!1)}}function s(){let a=document.getElementById(m);a&&(a.addEventListener("input",function(t){let i=t.target.closest("[data-aud-search]");i&&(F.search=i.value||"",F.shown=T,D())}),a.addEventListener("change",function(t){let i=t.target.closest("[data-aud-sort]");i&&(F.sort=i.value,D())}),a.addEventListener("click",function(t){let i=t.target.closest("[data-aud-filter]");if(i){F.filter=i.dataset.audFilter,F.shown=T,I(),D();return}let f=t.target.closest("[data-aud-action='ban']");if(f){t.stopPropagation(),y(f.dataset.audFp);return}if(t.target.closest("[data-aud-action='refresh']")){o();return}if(t.target.closest("[data-aud-action='more']")){F.shown+=T,D();return}if(t.target.closest("[data-aud-action='close-detail']")){F.selectedFp=null,u();return}let _=t.target.closest("[data-aud-action='detail-ban']");if(_){y(_.dataset.audFp);return}let V=t.target.closest("[data-aud-action='detail-mask']");if(V){l(V.dataset.audFp);return}let R=t.target.closest("[data-aud-action='detail-safe']");if(R){d(R.dataset.audFp);return}let j=t.target.closest("[data-aud-action='flag']");if(j){t.stopPropagation(),e(j.dataset.audFp,j.dataset.audFlagged!=="true");return}let O=t.target.closest("[data-aud-action='kick']");if(O){t.stopPropagation(),r(O.dataset.audFp);return}let K=t.target.closest("[data-aud-action='unkick']");if(K){t.stopPropagation(),c(K.dataset.audFp);return}let M=t.target.closest("[data-aud-row]");if(!(M&&M.dataset.audFp===h)&&M&&!t.target.closest("button")){b(M.dataset.audFp);return}}))}function n(){let a=document.getElementById("settings-grid");!a||document.getElementById(m)||(a.insertAdjacentHTML("beforeend",P()),s())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",n),n(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(m),intervalMs:15e3,tick:o}))})})()});var Zt=Se(()=>{(function(){"use strict";let m=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],v={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},p=2500,T=0,F=0,L=null;function G(){if(L)return L;let I=document.createElement("div");return I.className="admin-konami-hud",I.setAttribute("aria-hidden","true"),I.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(I),L=I,I}function B(){if(T===0){L&&L.classList.remove("is-on");return}let I=G();I.classList.add("is-on");let h=I.querySelector(".admin-konami-hud-keys");h&&(h.innerHTML=m.map((w,A)=>`<span class="admin-konami-hud-key ${A<T?"is-filled":""}">${v[w]}</span>`).join(""));let $=I.querySelector(".admin-konami-hud-progress");if($){let w=Math.round(T/m.length*100);$.style.width=w+"%"}}function P(I){T=0,F&&(clearTimeout(F),F=0),I||B()}function N(){F&&clearTimeout(F),F=setTimeout(()=>P(),p)}async function C(){try{let I=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!I.ok)throw new Error("HTTP "+I.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(I){console.warn("[konami] trigger failed:",I&&I.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",I=>{let h=I.target;if(h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA"||h.isContentEditable))return;let $=m[T];if(!(I.key===$||$==="b"&&I.key.toLowerCase()==="b"||$==="a"&&I.key.toLowerCase()==="a")){T=I.key===m[0]?1:0,B(),T>0?N():F&&(clearTimeout(F),F=0);return}if(T++,B(),T>=m.length){P(!0),C();return}N()}),window.AdminKonami={trigger:C}})()});var en=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function v(l){return l==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:l==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:l==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function p(){let l=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,d=l?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${l?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${m(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${d}`:""}
                <span id="fontsTotalSize" style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted);letter-spacing:0.12em">${ServerI18n.t("fontsTotalPlaceholder")}</span>
              </div>
            </div>
            <div id="adminFontEmptyStateHost"></div>
            ${l?`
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
    `}var T=null,F=[];function L(l,d){var y=document.getElementById("adminFontEmptyStateHost");if(!y)return;if((l||[]).some(a=>a.type==="uploaded")){y.innerHTML="";return}y.innerHTML="";var n=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:d?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var a=document.getElementById("adminFontFileInput");a&&a.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});n.dataset.emptyKind="fonts",y.appendChild(n)}function G(l,d){let y=l.weight||"\u2014",s=l.sizeLabel||"\u2014",n=l.foundry||(l.type==="system"?"System":l.type==="default"?"Google / Noto":"Uploaded"),a=l.format||"\u2014",t=l.status||l.type,i=`font-family: "${m(l.name)}", sans-serif;`,f=v(t),x=[];if(d){if(t!=="default"&&x.push(`<button class="admin-font-default-btn hud-effect-chip" data-name="${m(l.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),t!=="default"){let E=t==="enabled"||t==="system",S=E?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");x.push(`<button class="admin-font-toggle-btn hud-effect-chip" data-name="${m(l.name)}" data-enabled="${E?"true":"false"}">${S}</button>`)}l.type==="uploaded"&&(x.push(`<button class="admin-font-subset-btn hud-effect-chip" data-name="${m(l.name)}" title="${m(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),x.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${m(l.name)}">${m(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${m(l.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${i}" class="truncate">${m(l.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(x.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${x.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${m(n)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${m(y)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${m(s)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${m(a)}</span><div style="text-align:right">${f}</div></div>`}let B=null,P={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function N(){if(B)return B;try{let l=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return l.ok?(B=(await l.json()).presets||{},B):{}}catch{return{}}}function C(l){return!l||!Number.isFinite(l)?"\u2014":l<1024?l+" B":l<1024*1024?(l/1024).toFixed(1)+" KB":(l/(1024*1024)).toFixed(2)+" MB"}async function I(l){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let d=await N();if(!Object.keys(d).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let y=new Set(["cjk_common","latin"]),s="",n=document.createElement("div");n.className="admin-font-subset-modal-body";let a=()=>{let f=Object.keys(d).map(E=>{let S=P[E]||{label:E,glyphs:"\u2014",estSize:"\u2014"},_=S.labelKey?ServerI18n.t(S.labelKey):S.label,V=y.has(E);return`
          <label class="admin-font-subset-chip${V?" is-active":""}" data-subset-preset="${E}">
            <span class="admin-font-subset-chip-check">${V?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${m(_)}</span>
            <span class="admin-font-subset-chip-range">${m(d[E])}</span>
            <span class="admin-font-subset-chip-meta">${S.glyphs} glyphs \xB7 ${S.estSize}</span>
          </label>`}).join("");n.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${m(l)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${f}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${m(s)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,n.querySelectorAll("[data-subset-preset]").forEach(E=>{E.addEventListener("click",S=>{S.preventDefault();let _=E.dataset.subsetPreset;y.has(_)?y.delete(_):y.add(_),a()})});let x=n.querySelector("[data-subset-custom]");x&&x.addEventListener("input",()=>{s=x.value})};if(a(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:n,width:540}))return;let i=[];if(y.forEach(f=>{d[f]&&i.push(d[f])}),s.trim()&&i.push(s.trim()),!i.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await h(l,i.join(","))}async function h(l,d){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:l}),!0);let y=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(l)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:d})}),s=await y.json().catch(()=>({}));if(y.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!y.ok){window.showToast?.(s.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:y.status}),!1);return}let n=s.saved_bytes||0,a=Math.round((s.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:l,before:C(s.original_size),after:C(s.new_size),pct:a}),!0),A()}catch(y){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:y.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function $(l){try{let d=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:l})});if(!d.ok)throw new Error("HTTP "+d.status);T=l,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:l}),!0),A()}catch(d){console.error("[admin-fonts] set default failed:",d),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function w(l,d){try{let y=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(l)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!d})});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast(ServerI18n.t(d?"fontsToggleOffToast":"fontsToggleOnToast",{name:l}),!0),A()}catch(y){console.error("[admin-fonts] toggle failed:",y),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function A(){var l=document.getElementById("adminFontList");if(!l)return;let d=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var y=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!y.ok)throw new Error("HTTP "+y.status);var s=await y.json(),n=s.fonts||[];if(F=n,window.AdminTabs?.setTabCount?.("assets","fonts",n.length||""),L(n,d),n.length===0){l.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,u(n);return}l.innerHTML=n.map(a=>G(a,d)).join(""),u(n),b()}catch(a){console.error("[admin-fonts] fetch failed:",a),l.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,L([],d)}}async function D(l){try{let d=await l.slice(0,4).arrayBuffer(),y=new Uint8Array(d);return y[0]===0&&y[1]===1&&y[2]===0&&y[3]===0?"TTF":y[0]===79&&y[1]===84&&y[2]===84&&y[3]===79?"OTF":y[0]===119&&y[1]===79&&y[2]===70&&y[3]===50?"WOFF2":y[0]===116&&y[1]===114&&y[2]===117&&y[3]===101?"TTF":y[0]===116&&y[1]===116&&y[2]===99&&y[3]===102?"TTC":null}catch{return null}}function W(l,d){let y=document.getElementById("adminFontDropStatus");if(y){if(!l){y.textContent="",y.hidden=!0,y.classList.remove("is-good","is-bad");return}y.hidden=!1,y.textContent=l,y.classList.toggle("is-good",d==="good"),y.classList.toggle("is-bad",d==="bad")}}function k(l){let d=document.getElementById("adminFontUploadError");if(!d)return;if(!l){d.hidden=!0,d.innerHTML="";return}d.hidden=!1,d.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${m(l)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let y=d.querySelector("[data-font-error-retry]");y&&y.addEventListener("click",function(){let s=document.getElementById("adminFontFileInput");s&&s.click()})}async function g(l){if(!l)return;k("");let d=l.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(d)){window.showToast(ServerI18n.t("invalidFileType"),!1),W(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),k(ServerI18n.t("fontsExtNotSupportedFull"));return}if(l.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),W(ServerI18n.t("fontsFileTooLarge"),"bad"),k(ServerI18n.t("fontsFileTooLargeFull"));return}let y=await D(l);if(!y){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),W(ServerI18n.t("fontsMagicInvalid"),"bad"),k(ServerI18n.t("fontsMagicValidationFailed"));return}W(ServerI18n.t("fontsUploadValidated",{magic:y,size:(l.size/1024).toFixed(1)}),"good");try{var s=new FormData;s.append("fontfile",l);var n=await window.csrfFetch("/admin/upload_font",{method:"POST",body:s}),a=await n.json();n.ok?(window.showToast(a.message||ServerI18n.t("fontUploadFallback")),W(ServerI18n.t("fontsUploadedStatus",{filename:l.name}),"good"),k(""),await A()):(window.showToast(a.error||ServerI18n.t("uploadFailed"),!1),W(a.error||ServerI18n.t("uploadFailed"),"bad"),k(a.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(t){console.error("[admin-fonts] upload error:",t),window.showToast(ServerI18n.t("uploadNetworkError"),!1),W(ServerI18n.t("fontsNetworkErrorShort"),"bad"),k(ServerI18n.t("fontsNetworkDisconnected"))}}function u(l){let d=document.getElementById("fontsTotalSize");d&&(d.textContent=ServerI18n.t("fontsTotalCount",{n:l.length}))}function b(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(l=>{l.addEventListener("click",d=>{if(d.target.closest(".admin-font-delete-btn"))return;let y=l.dataset.font,s=document.getElementById("fontsPreviewFamily"),n=document.getElementById("fontsPreviewHeadline"),a=document.getElementById("fontsPreviewLatin"),t=document.getElementById("fontsPreviewCJK");s&&(s.textContent=y);let i=`"${y}", sans-serif`;n&&(n.style.fontFamily=i),a&&(a.style.fontFamily=i),t&&(t.style.fontFamily=i)})})}async function o(){var l=document.getElementById("adminFontFileInput");if(l){var d=l.files&&l.files[0];if(!d){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await g(d),l.value=""}}function e(){let l=document.getElementById("adminFontDrop"),d=document.getElementById("adminFontFileInput");!l||!d||(l.addEventListener("click",y=>{y.target!==d&&d.click()}),l.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),d.click())}),["dragenter","dragover"].forEach(y=>{l.addEventListener(y,s=>{s.preventDefault(),s.stopPropagation(),l.classList.add("is-drag")})}),["dragleave","drop"].forEach(y=>{l.addEventListener(y,s=>{s.preventDefault(),s.stopPropagation(),l.classList.remove("is-drag")})}),l.addEventListener("drop",async y=>{let s=y.dataTransfer&&y.dataTransfer.files;s&&s[0]&&await g(s[0])}))}async function r(l){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",l),confirmLabel:ServerI18n.t("deleteBtn")}))try{var y=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(l),{method:"DELETE"}),s=await y.json();y.ok?(window.showToast(s.message||ServerI18n.t("fontDeleteFallback")),await A()):window.showToast(s.error||ServerI18n.t("deleteFailed"),!1)}catch(n){console.error("[admin-fonts] delete error:",n),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function c(){var l=document.getElementById("assets-grid");if(!(!l||document.getElementById("sec-fonts"))){l.insertAdjacentHTML("beforeend",p());var d=document.getElementById("adminFontFileInput");d&&d.addEventListener("change",o),e();var y=document.getElementById("adminFontList");y&&y.addEventListener("click",function(s){var n=s.target.closest(".admin-font-delete-btn");if(n){s.stopPropagation(),r(n.dataset.name);return}var a=s.target.closest(".admin-font-default-btn");if(a){s.stopPropagation(),$(a.dataset.name);return}var t=s.target.closest(".admin-font-toggle-btn");if(t){s.stopPropagation();let f=t.dataset.enabled==="true";w(t.dataset.name,f);return}var i=s.target.closest(".admin-font-subset-btn");i&&(s.stopPropagation(),I(i.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(s=>s.ok?s.json():null).then(s=>{s&&Array.isArray(s.FontFamily)&&(T=s.FontFamily[3]||null)}).catch(()=>{}).finally(A)}}document.addEventListener("admin-route-mount",({detail:l})=>{l.route==="assets"&&c()})})()});var tn=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;let v="sec-scheduler",p=5e3,T=null;function F(e,r,c,l){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${e}">
        <input type="text" placeholder="${B(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${B(r)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${B(c||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${l||48}" />
        <button type="button" class="admin-ui-chip is-danger scheduler-remove-msg" title="Remove" aria-label="Remove message">${window.AdminUtils.closeIcon}</button>
      </div>`}function L(e){var r=e==="active"?"is-success":e==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+r+'" title="'+B(e)+'"></span>'}function G(e){let r=e.state==="paused",c=e.repeat_count===void 0?"\u2014":e.repeat_count===-1?"\u221E":String(e.repeat_count),l=e.repeat_count>0&&typeof e.remaining=="number"?String(e.repeat_count-e.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${B(e.id)}">
        ${L(e.state)}
        <div>
          <div class="admin-scheduler-job-title">#${m(e.id)}</div>
          <div class="admin-scheduler-job-meta">${m(ServerI18n.t("schedulerMessages"))} ${e.messages?e.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${e.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${m(l)}</span>
        <span class="admin-scheduler-job-val">${m(c)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-chip scheduler-job-toggle ${r?"is-active":"is-warn"}"
            data-job-id="${B(e.id)}" data-action="${r?"resume":"pause"}">
            ${m(ServerI18n.t(r?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-chip is-danger scheduler-job-cancel"
            data-job-id="${B(e.id)}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function B(e){return m(e)}function P(){let e=document.querySelectorAll("#schedulerMessages [data-msg-index]"),r=[];return e.forEach(function(c){let l=c.querySelector(".scheduler-msg-text").value.trim(),d=c.querySelector(".scheduler-msg-color").value,y=parseInt(c.querySelector(".scheduler-msg-size").value,10)||48;l&&r.push({text:l,color:d,size:y})}),r}function N(e,r,c){let l=document.getElementById("schedulerMessages");if(!l)return;let d=l.children.length;l.insertAdjacentHTML("beforeend",F(d,e||"",r||"#ffffff",c||48))}function C(e){let r=e.closest("[data-msg-index]");r&&r.remove();let c=document.getElementById("schedulerMessages");c&&c.querySelectorAll("[data-msg-index]").forEach(function(l,d){l.dataset.msgIndex=d})}async function I(){let e=P();if(e.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let r=parseInt(document.getElementById("schedulerInterval").value,10);if(!r||r<1||r>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let c=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(c)||c<-1||c>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let l=document.getElementById("schedulerCreateBtn");l&&(l.disabled=!0);try{let d=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:e,interval_sec:r,repeat_count:c})}),y=await d.json();d.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await g()):showToast(y.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(d){console.error("Scheduler create error:",d),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{l&&(l.disabled=!1)}}function h(e){return"msg"}function $(e){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[e]||"\u25C8"}function w(e){return e.next_run_at?new Date(e.next_run_at*1e3).getHours():new Date().getHours()}function A(e){if(e.next_run_at){let r=new Date(e.next_run_at*1e3);return String(r.getHours()).padStart(2,"0")+":"+String(r.getMinutes()).padStart(2,"0")}return"--:--"}function D(e){let r=e.id||"job",c=Array.isArray(e.messages)?e.messages.length:null;return"Job #"+r+(c!=null?" \xB7 "+c+" messages":"")}function W(e){let r=document.querySelector("[data-sch-timeline]");if(!r)return;let c=[],l=new Date().getHours();for(let y=0;y<24;y++){let s=y>=Math.max(0,l-1)&&y<=Math.min(23,l+2);c.push('<div class="admin-sch-timeline-hour'+(s?" is-peak":"")+'">'+String(y).padStart(2,"0")+"</div>")}let d=(e||[]).map(function(y){let s=h(y),n=$(s),a=y.state!=="paused";return'<div class="admin-sch-timeline-row'+(a?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+m(A(y))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+s+'">'+n+'</span><span class="admin-sch-evt-desc">'+m(D(y))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(a?" is-on":"")+'">'+ServerI18n.t(a?"uiOn":"uiOff")+"</span></div></div>"}).join("");r.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+c.join("")+"</div></div>"+(d||(window.AdminEmpty?window.AdminEmpty.renderCustom({icon:"\u25F7",title:ServerI18n.t("noActiveJobs")}).outerHTML:'<div style="padding:24px;text-align:center">'+m(ServerI18n.t("noActiveJobs"))+"</div>"))}function k(e){let r=document.querySelector("[data-sch-calendar]");if(!r)return;let c=[ServerI18n.t("schDayMon"),ServerI18n.t("schDayTue"),ServerI18n.t("schDayWed"),ServerI18n.t("schDayThu"),ServerI18n.t("schDayFri"),ServerI18n.t("schDaySat"),ServerI18n.t("schDaySun")],l=new Date,d=(l.getDay()+6)%7,y=new Date(l);y.setDate(l.getDate()-d);let s=c.map(function(a,t){let i=new Date(y);return i.setDate(y.getDate()+t),'<div class="admin-sch-calendar-day-head'+(t===d?" is-today":"")+'">'+m(a)+'<span class="date">'+i.getDate()+"</span></div>"}).join(""),n=[0,1,2,3,4,5,6].map(function(a){return'<div class="admin-sch-calendar-cell">'+(a===d?(e||[]).slice(0,5).map(function(i){let f=h(i),x=$(f);return'<span class="admin-sch-cal-chip is-'+f+'">'+m(A(i))+" "+x+"</span>"}).join(""):"")+"</div>"}).join("");r.innerHTML='<div class="admin-sch-calendar-head">'+s+'</div><div class="admin-sch-calendar-body">'+n+"</div>"}async function g(){let e=document.getElementById("schedulerJobsList"),r=document.getElementById("schedulerJobsCount");if(e)try{let c=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!c.ok){e.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadJobsFailed"))+"</div>",r&&(r.textContent="\u2014");return}let l=await c.json();if(!Array.isArray(l.jobs)){e.innerHTML='<div class="admin-emojis-empty">'+m(ServerI18n.t("loadJobsFailed"))+"</div>",r&&(r.textContent="\u2014");return}r&&(r.textContent=ServerI18n.t("schItemCount",{n:l.jobs.length})),W(l.jobs),k(l.jobs);let d=document.querySelector("[data-sch-meta]");if(d){let y=new Date().toISOString().slice(0,10);d.textContent=ServerI18n.t("schTodayMeta",{date:y,n:l.jobs.length})}if(l.jobs.length===0){e.innerHTML="";let y=window.AdminEmpty.render("scheduler");y.dataset.emptyKind="scheduler",e.appendChild(y);return}e.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+m(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+m(ServerI18n.t("schColInterval"))+"</span><span>"+m(ServerI18n.t("schColSent"))+"</span><span>"+m(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+l.jobs.map(G).join("")}catch(c){console.error("Scheduler fetch error:",c),e.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+m(ServerI18n.t("loadJobsError"))+"</div>"}}async function u(e,r){try{let c=await csrfFetch("/admin/scheduler/"+encodeURIComponent(r),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:e})}),l=await c.json();c.ok?(showToast(r==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await g()):showToast(l.error||ServerI18n.t("actionFailed"),!1)}catch(c){console.error("Scheduler toggle error:",c),showToast(ServerI18n.t("actionFailed"),!1)}}async function b(e){try{let r=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:e})}),c=await r.json();r.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await g()):showToast(c.error||ServerI18n.t("cancelFailed"),!1)}catch(r){console.error("Scheduler cancel error:",r),showToast(ServerI18n.t("cancelFailed"),!1)}}function o(){let e=document.getElementById("settings-grid");if(!e||document.getElementById(v))return;e.insertAdjacentHTML("beforeend",`
      <details id="${v}" class="admin-dsp2-fold lg:col-span-2">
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
    `);let r=document.querySelectorAll("[data-sch-view]");r.forEach(s=>{s.addEventListener("click",()=>{let n=s.dataset.schView;r.forEach(i=>{i.classList.toggle("is-active",i===s),i.setAttribute("aria-selected",i===s?"true":"false")});let a=document.querySelector("[data-sch-timeline]"),t=document.querySelector("[data-sch-calendar]");a&&(a.hidden=n!=="timeline"),t&&(t.hidden=n!=="calendar")})}),N("","#ffffff",48);let c=document.getElementById("schedulerMessages");c&&c.addEventListener("click",function(s){let n=s.target.closest(".scheduler-remove-msg");n&&C(n)});let l=document.getElementById("schedulerAddMsg");l&&l.addEventListener("click",function(){N("","#ffffff",48)});let d=document.getElementById("schedulerCreateBtn");d&&d.addEventListener("click",I);let y=document.getElementById("schedulerJobsList");y&&y.addEventListener("click",function(s){let n=s.target.closest(".scheduler-job-toggle");if(n){u(n.dataset.jobId,n.dataset.action);return}let a=s.target.closest(".scheduler-job-cancel");a&&b(a.dataset.jobId)}),T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(v)},intervalMs:p,tick:g}),window.addEventListener("beforeunload",function(){T&&(T(),T=null)}))}document.addEventListener("admin-route-mount",({detail:e})=>{e.route==="system"&&e.leaf==="integrations"&&o()})})()});var nn=Se(()=>{(function(){"use strict";let m="admin-security-v2-page";var v=window.AdminUtils.escapeHtml;let p=null,T=!1,F=!1,L=0;function G(){let n=a=>ServerI18n.t(a);return`
        <div id="${m}" class="admin-security-page hud-page-stack lg:col-span-2" data-tpl="C">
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
      </div>`}function B(n){if(!n)return 0;let a=0;n.length>=8&&a++,n.length>=12&&a++;let t=(/[a-z]/.test(n)?1:0)+(/[A-Z]/.test(n)?1:0)+(/\d/.test(n)?1:0)+(/[^\w]/.test(n)?1:0);return t>=2&&a++,t>=3&&a++,Math.min(4,a)}function P(n){let a=document.getElementById("sec2-pw-meter"),t=document.getElementById("sec2-pw-label");if(!a||!t)return;let i=B(n),f=[0,25,50,75,100],x=["","is-bad","is-warn","is-warn","is-good"],E=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];a.style.width=f[i]+"%",a.className=x[i],t.textContent=E[i]}async function N(n){n.preventDefault();let a=document.getElementById("sec2-pw-current").value,t=document.getElementById("sec2-pw-new").value,i=document.getElementById("sec2-pw-confirm").value;if(!a||!t||!i){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(t.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(t!==i){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let f=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:a,new_password:t,confirm_password:i})}),x=await f.json().catch(()=>({}));f.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),P(""),x.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(x.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(f){console.error("Password change error:",f),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function C(){let n=++L,a=document.getElementById("sec2-wsa-status");F=!0,I(!0),a.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let t=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!t.ok)throw new Error(t.status);let i=await t.json();if(n!==L)return!1;p={require_token:!!i.require_token,token:i.token||""},document.getElementById("sec2-wsa-toggle").checked=!!i.require_token,document.getElementById("sec2-wsa-token").value=i.token||"",a.textContent=i.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),a.className="admin-ui-chip admin-sec-status-chip "+(i.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,w();let f=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=f?new Date(parseInt(f,10)).toLocaleString():"\u2014",!0}catch{return n!==L||(p=null,I(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,a.textContent=ServerI18n.t("security2LoadFailed"),a.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{n===L&&(F=!1,I(T||!p),T||w())}}function I(n){["toggle","token","save","rotate","copy","reveal"].forEach(a=>{document.getElementById("sec2-wsa-"+a).disabled=n}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",n)}function h(){return T||F||!p?!1:(T=!0,++L,I(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function $(){if(T=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,I(F||!p),p&&!F){let n=document.getElementById("sec2-wsa-status");n.textContent=ServerI18n.t(p.require_token?"security2StatusEnabled":"security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(p.require_token?"is-active":""),w()}}function w(){if(T||F||!p)return;document.getElementById("sec2-wsa-disabled-warning").hidden=p.require_token;let n=document.getElementById("sec2-wsa-toggle").checked!==p.require_token||document.getElementById("sec2-wsa-token").value.trim()!==p.token;document.getElementById("sec2-wsa-draft-hint").hidden=!n}function A(n){return String(n||"").split(/\n+/).map(a=>a.trim()).filter(Boolean)}function D(n){return String(n||"").split(",").map(a=>a.trim().toUpperCase()).filter(Boolean)}function W(n,a){let t=document.getElementById(n);t&&(t.textContent=a==null||a===""?"\u2014":String(a))}async function k(){try{let n=await fetch("/admin/security/settings",{credentials:"same-origin"}),a=await n.json().catch(()=>({}));if(!n.ok)throw new Error(a.error||n.status);let t=a.ip_allowlist||{},i=a.cors||{},f=a.tls||{},x=!!t.enabled,E=Array.isArray(t.entries)?t.entries:[],S=document.getElementById("sec2-ip-dot"),_=document.getElementById("sec2-ip-status-chip"),V=document.getElementById("sec2-ip-toggle"),R=document.getElementById("sec2-ip-entries");S&&(S.classList.toggle("is-lime",x),S.classList.toggle("is-amber",!x)),_&&(_.textContent=x?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),_.className="admin-ui-chip admin-sec-status-chip "+(x?"is-active":"is-warn")),V&&(V.checked=x),R&&(R.value=E.join(`
`)),W("sec2-ip-current",t.current_ip||"\u2014"),W("sec2-ip-status-line",x?ServerI18n.t("security2IpStatusEnabled",{n:E.length}):ServerI18n.t("security2IpStatusDisabled"));let j=Array.isArray(i.origins)?i.origins:["*"],O=Array.isArray(i.methods)?i.methods:[],K=document.getElementById("sec2-cors-origins"),M=document.getElementById("sec2-cors-credentials"),q=document.getElementById("sec2-cors-methods"),J=document.getElementById("sec2-cors-cred-dot");K&&(K.value=j.join(`
`)),M&&(M.checked=!!i.supports_credentials),q&&(q.value=O.join(", ")),J&&(J.classList.toggle("is-lime",!i.supports_credentials),J.classList.toggle("is-amber",!!i.supports_credentials)),W("sec2-cors-origins-line",j.join(", ")),W("sec2-cors-credentials-line",i.supports_credentials?"true":"false"),W("sec2-cors-methods-line",O.join(", "));let ne=f.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:f.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");W("sec2-hsts-status",ne)}catch(n){console.error("Security settings load error:",n);let a=document.getElementById("sec2-ip-status-chip");a&&(a.textContent=ServerI18n.t("security2LoadFailed"),a.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function g(n){let a={};if(n==="ip")a.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:A(document.getElementById("sec2-ip-entries")?.value||"")};else if(n==="cors"){let t=A(document.getElementById("sec2-cors-origins")?.value||"");a.cors={origins:t.length?t:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:D(document.getElementById("sec2-cors-methods")?.value||"")}}try{let t=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),i=await t.json().catch(()=>({}));if(!t.ok){window.showToast&&showToast(i.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await k()}catch(t){console.error("Security settings save error:",t),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function u(){if(T||F||!p)return;let n=document.getElementById("sec2-wsa-toggle").checked,a=document.getElementById("sec2-wsa-token").value.trim();if(n&&!a){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(h())try{let t=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:n,token:a})}),i=await t.json().catch(()=>({}));t.ok?await C()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(i.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{$()}}async function b(){if(!(T||F||!p||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&h())try{let a=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),t=await a.json().catch(()=>({}));if(a.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await C()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(t.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{$()}}function o(){let n=document.getElementById("sec2-wsa-token").value;if(!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(n).then(()=>window.showToast&&showToast(ServerI18n.t("security2ToastCopied"),!0)).catch(()=>window.showToast&&showToast(ServerI18n.t("security2ToastCopyFailed"),!1)):window.showToast&&showToast(ServerI18n.t("security2ToastCopyFailed"),!1)}function e(){let n=document.getElementById("sec2-wsa-token");n.type=n.type==="password"?"text":"password";let a=n.type==="text",t=document.getElementById("sec2-wsa-reveal");t.setAttribute("aria-pressed",String(a)),t.textContent=ServerI18n.t(a?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),t.setAttribute("aria-label",t.textContent)}async function r(n){if(n==="reset-ws"&&(T||F||!p))return;let a={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:i=>ServerI18n.t("security2ToastApiTokensRevoked",{n:i.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[n];if(!(!a||!await window.HudConfirm?.open({icon:"\u26A0",title:a.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:a.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:a.severity||"warn",body:a.confirm,confirmLabel:a.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(n==="reset-ws"&&!h()))try{let i=await window.csrfFetch(a.url,{method:"POST"}),f=await i.json().catch(()=>({}));if(!i.ok){window.showToast&&showToast(f.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(n==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await C())return}window.showToast&&showToast(a.ok(f),!0)}catch(i){console.error("Security danger action error:",i),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{n==="reset-ws"&&$()}}function c(){let n=document.getElementById("sec2-session-self-line");if(n){let i=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),f=navigator.platform||navigator.userAgentData?.platform||"",x=i?i[0].split("/")[0]:"Browser";n.textContent=ServerI18n.t("security2SessionSelfLine",{browser:x,platform:f})}let a=document.getElementById("sec2-tls-dot"),t=document.getElementById("sec2-tls-status");if(a&&t){let i=location.protocol==="https:";a.classList.add(i?"is-lime":"is-crimson"),t.textContent=i?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function l(){let n=document.getElementById("sec2-pw-form");n&&n.addEventListener("submit",N);let a=document.getElementById("sec2-pw-new");a&&a.addEventListener("input",t=>P(t.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",u),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",b),document.getElementById("sec2-wsa-copy")?.addEventListener("click",o),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",e),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",w),document.getElementById("sec2-wsa-token")?.addEventListener("input",w),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>g("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>g("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(t=>{t.addEventListener("click",()=>{let i=document.querySelector(`[data-sec-disclosure="${t.dataset.secDisclose}"]`);i&&(i.hidden=!i.hidden,t.setAttribute("aria-expanded",i.hidden?"false":"true"),i.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(t=>{t.dataset.secBound!=="1"&&(t.dataset.secBound="1",t.addEventListener("click",()=>r(t.dataset.secDanger)))}),c(),C(),k()}function d(){let n=document.querySelector(".admin-dash-grid"),a=document.getElementById(m);if(!n||!a)return;let t=(n.dataset.activeLeaf||n.dataset.activeRoute)==="security";a.style.display=t?"":"none",!(!t||a.dataset.bound)&&(a.dataset.bound="1",l())}function y(){let n=document.getElementById("settings-grid");!n||document.getElementById(m)||(n.insertAdjacentHTML("beforeend",G()),d())}function s(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",y),document.addEventListener("admin-route-applied",d),y())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})()});var an=Se(()=>{(function(){"use strict";let m="admin-backup-v2-page";var v=window.AdminUtils.escapeHtml;function p(){let s=n=>ServerI18n.t(n);return`
      <div id="${m}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${s("backupPageTitle")}</h2>
          <p class="admin-ui-page-note">${s("backupPageNote")}</p>
          <!-- 2026-09-07\uFF1A\u642C\u56DE\u9801\u9996\u88E1\u3002\u9801\u9996\u88AB\u4F75\u9032 topbar \u6642\uFF0Cshell \u7684
               [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB\uFF08\u898B admin.js \u7684
               _dedupSectionTitles\uFF09\uFF0C\u4E0D\u6703\u518D\u8DDF\u8457\u6D88\u5931\u3002 -->
          <div class="admin-ui-inline-toolbar admin-ui-page-actions">
            <button type="button" id="bk2-pack-export" class="admin-ui-action is-primary">${s("backupPackExportBtn")}</button>
          </div>
        </div>

        <div class="admin-ui-group-label">${s("backupGroupDownload")}</div>
        <div class="admin-ui-group" data-zone="export">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecFullState")}
              <span class="sub" id="bk2-pack-summary">${s("backupCalculatingSize")}</span>
              <span class="sub" id="bk2-pack-detail">${s("backupPackContentList")}</span>
            </span>
          </div>
          <label class="admin-ui-group-row" for="bk2-pack-include-credentials">
            <span class="lbl">${s("backupIncludeCredentials")}</span>
            <span class="val">
              <input type="checkbox" class="admin-ui-checkbox" id="bk2-pack-include-credentials" />
            </span>
          </label>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecSettingsSnap")}
              <span class="sub">${s("backupSettingsSnapshotDesc")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-settings-download" class="admin-ui-action is-primary">${s("backupDownloadBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecAssetPack")}
              <span class="sub" id="bk2-assets-summary">${s("backupCalculatingAssetSize")}</span>
              <span class="sub" id="bk2-assets-detail">${s("backupAssetContentList")}</span>
            </span>
            <span class="val">
              <button type="button" id="bk2-assets-export" class="admin-ui-action is-primary">${s("backupAssetsExportBtn")}</button>
            </span>
          </div>

        </div>

        <div class="admin-ui-group-label">${s("backupGroupRestore")}</div>
        <div class="admin-ui-group" data-zone="restore">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecRestoreSettings")}
              <span class="sub">${s("backupSettingsRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-settings-upload" type="file" accept="application/json,.json" class="admin-ui-input" />
              <button type="button" id="bk2-settings-dryrun" class="admin-ui-action">${s("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-settings-apply" class="admin-ui-danger-btn" disabled title="${s("backupApplyDisabledTitle")}">${s("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-settings-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecRestoreFull")}
              <span class="sub">${s("backupFullPackRestoreNote")}</span>
              <span class="sub">${s("backupRestoreBeforeApplyHint")}</span>
            </span>
            <span class="val">
              <input id="bk2-pack-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-pack-dryrun" class="admin-ui-action">${s("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-pack-apply" class="admin-ui-danger-btn" disabled title="${s("backupApplyDisabledTitle")}">${s("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-pack-diff" class="admin-backup-diff" hidden></pre></div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecRestoreAssets")}
              <span class="sub">${s("backupAssetRestoreNote")}</span>
            </span>
            <span class="val">
              <input id="bk2-assets-upload" type="file" accept=".tar.gz,application/gzip,application/x-gzip" class="admin-ui-input" />
              <button type="button" id="bk2-assets-dryrun" class="admin-ui-action">${s("backupDryRunBtn")}\u2026</button>
              <button type="button" id="bk2-assets-apply" class="admin-ui-danger-btn" disabled title="${s("backupApplyDisabledTitle")}">${s("backupApplyBtn")}</button>
            </span>
          </div>
          <div class="admin-ui-group-row"><pre id="bk2-assets-diff" class="admin-backup-diff" hidden></pre></div>
        </div>

        <div class="admin-ui-danger-label">${s("backupGroupDanger")}</div>
        <div class="admin-ui-group is-danger" data-zone="danger">
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecClearHistory")}
              <span class="sub">${s("backupClearHistoryDesc")}</span>
            </span>
            <span class="val">
              <select id="bk2-clear-scope" class="admin-ui-select">
                <option value="all" selected>${s("backupClearScopeAll")}</option>
              </select>
              <button type="button" id="bk2-clear-history" class="admin-ui-danger-btn">${s("backupClearBtn")}\u2026</button>
            </span>
          </div>
          <div class="admin-ui-group-row is-tall">
            <span class="lbl">${s("backupSecFactoryReset")}
              <span class="sub">${s("backupFactoryResetDesc")}</span>
            </span>
            <span class="val">
              <input id="bk2-factory-confirm" type="text" class="admin-ui-input" placeholder="reset" autocomplete="off" spellcheck="false" />
              <button type="button" id="bk2-factory-reset" class="admin-ui-danger-btn" disabled>${s("backupFactoryResetBtn")}\u2026</button>
            </span>
          </div>
        </div>
      </div>`}async function T(){try{let s=await fetch("/get_settings",{credentials:"same-origin"});if(!s.ok)throw new Error(s.status);let n=await s.json(),a=["password","token","secret","hash"],t={};Object.keys(n||{}).forEach(S=>{a.some(_=>S.toLowerCase().includes(_))||(t[S]=n[S])});let i=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:t},null,2)],{type:"application/json"}),f=URL.createObjectURL(i),x=new Date().toISOString().replace(/[:.]/g,"-"),E=document.createElement("a");E.href=f,E.download="danmu-settings-"+x+".json",document.body.appendChild(E),E.click(),E.remove(),setTimeout(()=>URL.revokeObjectURL(f),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(s){console.error("Settings snapshot error:",s),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let F=null;function L(){F=null;let s=document.getElementById("bk2-settings-apply");s&&(s.disabled=!0,s.title=ServerI18n.t("backupApplyDisabledTitle"))}async function G(){let s=document.getElementById("bk2-settings-upload"),n=document.getElementById("bk2-settings-diff"),a=document.getElementById("bk2-settings-apply"),t=s&&s.files&&s.files[0];if(!t){L(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let i=await t.text(),f=JSON.parse(i),x=f.settings||f;if(!x||typeof x!="object"||Array.isArray(x))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let E=await fetch("/get_settings",{credentials:"same-origin"}),S=E.ok?await E.json():{},_=[];new Set([...Object.keys(S),...Object.keys(x)]).forEach(R=>{let j=JSON.stringify(S[R]),O=JSON.stringify(x[R]);j!==O&&(j===void 0?_.push("+ "+R+": "+O):O===void 0?_.push("- "+R+": "+j):_.push("~ "+R+": "+j+" \u2192 "+O))}),n.textContent=_.length?_.join(`
`):ServerI18n.t("backupNoDiff"),n.hidden=!1,F=x,a&&(a.disabled=!1,a.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:_.length}),!0)}catch(i){console.error("Dry-run error:",i),L(),n.textContent=ServerI18n.t("backupParseFailedDetail",{msg:i&&i.message?i.message:String(i)}),n.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function B(){let s=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply");if(!F){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let t=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:F})}),i=await t.json().catch(()=>({}));if(!t.ok){s&&(s.hidden=!1,s.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(i.details||i,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}s&&(s.hidden=!1,s.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(i.applied||[]).length+" settings"),F=null,n&&(n.disabled=!0,n.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(t){s&&(s.hidden=!1,s.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:t&&t.message?t.message:String(t)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function P(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function N(){let s=document.getElementById("bk2-factory-confirm"),n=document.getElementById("bk2-factory-reset");!s||!n||(s.addEventListener("input",()=>{let a=s.value.trim()==="reset";n.classList.toggle("is-ready",a),n.disabled=!a}),n.addEventListener("click",C))}async function C(){let s=document.getElementById("bk2-factory-confirm"),n=document.getElementById("bk2-factory-reset");if((s?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{n&&(n.disabled=!0);let t=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),i=await t.json().catch(()=>({}));if(!t.ok||!i.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),n&&(n.disabled=!1);return}s&&(s.value=""),n&&(n.classList.remove("is-ready"),n.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),w()}catch{n&&(n.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function I(){document.getElementById("bk2-settings-download")?.addEventListener("click",T),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",G),document.getElementById("bk2-settings-apply")?.addEventListener("click",B),document.getElementById("bk2-clear-history")?.addEventListener("click",P),document.getElementById("bk2-pack-export")?.addEventListener("click",A),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",o),document.getElementById("bk2-pack-apply")?.addEventListener("click",e),document.getElementById("bk2-assets-export")?.addEventListener("click",W),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",r),document.getElementById("bk2-assets-apply")?.addEventListener("click",c),N(),w(),D()}let h=null,$=null;async function w(){let s=document.getElementById("bk2-pack-summary");if(s)try{let n=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!n.ok){s.textContent=ServerI18n.t("backupPreviewUnavailable");return}let a=await n.json(),t=(a.total_bytes/(1024*1024)).toFixed(2);s.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:a.file_count||0,mb:t})}catch{s.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function A(){let s=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(s?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function D(){let s=document.getElementById("bk2-assets-summary");if(s)try{let n=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!n.ok){s.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let a=await n.json(),t=(a.total_bytes/(1024*1024)).toFixed(2);s.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:a.file_count||0,mb:t})}catch{s.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function W(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let k={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},g={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function u(s){return!s||!s.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(s.map(n=>{let a=n&&g[n.code];return"  "+n.path+" \u2014 "+(a?ServerI18n.t(a):n.reason)}))}function b(s){return(s||[]).map(n=>{let a=n&&k[n.code];return"  "+n.path+" \u2014 "+(a?ServerI18n.t(a):n.reason)})}async function o(){let n=document.getElementById("bk2-pack-upload")?.files?.[0];if(!n){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(n.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let a=new FormData;a.append("file",n);let t=document.getElementById("bk2-pack-diff"),i=document.getElementById("bk2-pack-apply");try{let f=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:a}),x=await f.json().catch(()=>({}));if(!f.ok||!x.ok){t&&(t.hidden=!1,t.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(x.errors||x,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),i&&(i.disabled=!0),h=null;return}if(t){t.hidden=!1;let E=[],S=x.manifest||{};E.push("manifest version: "+(S.version||"?")),E.push("generated_at: "+(S.generated_at?new Date(S.generated_at*1e3).toISOString():"\u2014")),x.credentials==="omitted"&&E.push(ServerI18n.t("backupCredentialsKept")),E.push(""),E.push("Will write "+(x.members?.length||0)+" files:"),(x.members||[]).forEach(_=>{E.push("  "+_.label+"/"+_.path.split("/").slice(1).join("/")+" ("+(_.size||0)+" B)")}),x.skipped?.length&&(E.push(""),E.push("Skipped "+x.skipped.length+" entries:"),E.push(...b(x.skipped))),E.push(...u(x.merged)),t.textContent=E.join(`
`)}h=n,i&&(i.disabled=!1,i.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:x.members?.length||0}),!0)}catch(f){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:f.message||""}),!1)}}async function e(){if(!h){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let n=new FormData;n.append("file",h);try{let t=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:n})).json().catch(()=>({})),i=document.getElementById("bk2-pack-diff");if(i){i.hidden=!1;let f=[];t.ok?(f.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),f.push(""),f.push("Applied "+(t.applied||0)+" files"),t.restart_required&&f.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),t.skipped?.length&&(f.push("Skipped "+t.skipped.length+" entries:"),f.push(...b(t.skipped))),f.push(...u(t.merged))):(f.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),t.restart_required&&f.push(ServerI18n.t("backupRestartRequired")),f.push(JSON.stringify(t.errors||t,null,2))),i.textContent=f.join(`
`)}if(t.ok){let f=t.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(f,{n:t.applied}),!0),h=null;let x=document.getElementById("bk2-pack-apply");x&&(x.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(a){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:a.message||""}),!1)}}async function r(){let n=document.getElementById("bk2-assets-upload")?.files?.[0];if(!n){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(n.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let a=new FormData;a.append("file",n);let t=document.getElementById("bk2-assets-diff"),i=document.getElementById("bk2-assets-apply");try{let f=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:a}),x=await f.json().catch(()=>({}));if(!f.ok||!x.ok){t&&(t.hidden=!1,t.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(x.errors||x,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),i&&(i.disabled=!0),$=null;return}if(t){t.hidden=!1;let E=[],S=x.manifest||{};E.push("manifest version: "+(S.version||"?")),E.push("generated_at: "+(S.generated_at?new Date(S.generated_at*1e3).toISOString():"\u2014")),E.push(""),E.push("Will write "+(x.members?.length||0)+" asset files:"),(x.members||[]).forEach(_=>{E.push("  "+_.path+" ("+(_.size||0)+" B)")}),x.skipped?.length&&(E.push(""),E.push("Skipped "+x.skipped.length+" entries:"),x.skipped.forEach(_=>E.push("  "+_.path+" \u2014 "+_.reason))),t.textContent=E.join(`
`)}$=n,i&&(i.disabled=!1,i.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:x.members?.length||0}),!0)}catch(f){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:f.message||""}),!1)}}async function c(){if(!$){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let n=new FormData;n.append("file",$);try{let t=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:n})).json().catch(()=>({})),i=document.getElementById("bk2-assets-diff");if(i){i.hidden=!1;let f=[];t.ok?(f.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),f.push(""),f.push("Applied "+(t.applied||0)+" files"),t.skipped?.length&&f.push("Skipped "+t.skipped.length+" (see above)")):(f.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),f.push(JSON.stringify(t.errors||t,null,2))),i.textContent=f.join(`
`)}if(t.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:t.applied}),!0),$=null;let f=document.getElementById("bk2-assets-apply");f&&(f.disabled=!0),D()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(a){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:a.message||""}),!1)}}function l(){let s=document.querySelector(".admin-dash-grid"),n=document.getElementById(m);if(!s||!n)return;let a=(s.dataset.activeLeaf||s.dataset.activeRoute)==="backup";n.style.display=a?"":"none",!(!a||n.dataset.bound)&&(n.dataset.bound="1",I())}function d(){let s=document.getElementById("settings-grid");!s||document.getElementById(m)||(s.insertAdjacentHTML("beforeend",p()),l())}function y(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",d),document.addEventListener("admin-route-applied",l),d())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y):y()})()});var sn=Se(()=>{(function(){let m=p=>ServerI18n.t("stage"+p);function v(p,T,{act:F,order:L="votes",spotlight:G,liked:B=new Set}){let P=G!==void 0,N=JSON.stringify([T,L,G,[...B],document.documentElement.lang]);if(p._snapshot===N)return;let C=p.contains(document.activeElement)&&document.activeElement.dataset.control;p._snapshot=N,p.replaceChildren(),T.length||(p.textContent=m("Empty"));let I=T.slice().sort(($,w)=>w.pinned-$.pinned||($.state==="answered")-(w.state==="answered")||(L==="votes"?w.votes-$.votes:0)||w.created-$.created);for(let $ of I){let k=function(g,u,b=!1){let o=document.createElement("button");o.type="button",o.dataset.control=$.id+u,o.textContent=g,o.disabled=b,o.onclick=()=>F($.id,u,T),W.appendChild(o)};var h=k;let w=document.createElement("article"),A=document.createElement("strong");A.textContent=$.text;let D=document.createElement("small");D.textContent=[$.pinned&&m("Pinned"),$.source==="slido"&&"Slido",$.state!=="open"&&m($.state),$.copies>1&&"\xD7 "+$.copies].filter(Boolean).join(" \xB7 "),w.append(A,D);let W=document.createElement("div");W.className="stage-line",P?(W.append(m("Likes")+" "+$.votes),k(m($.pinned?"Unpin":"Pin"),"pin"),k(m(G===$.id?"Hide":"Project"),"project"),$.state!=="answered"&&k(m("answered"),"answered"),$.state!=="later"&&k(m("later"),"later"),$.state!=="open"&&k(m("Reopen"),"open"),T.length>1&&k(m("Merge"),"merge")):k(m(B.has($.id)?"Liked":"Like")+" \xB7 "+$.votes,"vote",B.has($.id)||$.state==="answered"),w.append(W),p.append(w)}C&&Array.from(p.querySelectorAll("button")).find($=>$.dataset.control===C)?.focus({preventScroll:!0})}window.StageBoard={render:v}})()});var on=Se(()=>{(function(){let m=L=>ServerI18n.t("stage"+L),v=(L,G,B=!1)=>`<button type="button" data-stage="${L}" class="admin-ui-action${B?" is-danger":""}">${m(G)}</button>`,p=(L,G)=>`<details><summary>${m(L)}</summary>${G}</details>`;function T(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line">${v("discard","Discard")}${v("stop","Stop",!0)}</div>
      <output data-pressure></output>
      ${p("Rehearsal",`<p>${m("PracticeNote")}</p>
        <div class="stage-line">${v("rehearse","Begin")}${v("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${m("Sample")}" maxlength="120" value="${m("Sample")}">
          <div class="stage-line">
            <label>${m("Crowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${m("Size")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${m("Color")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${m("Effect")}</label>
            ${v("sample","SendTest")}
          </div>
        </div>`)}
      ${p("Announce",`<textarea data-notice maxlength="500" rows="2" aria-label="${m("Announce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${m("Mode")}"><option value="scroll">${m("Follow")}</option>
            <option value="local">${m("Local")}</option><option value="top_fixed">${m("Fixed")}</option></select>
          ${v("notice","SendNow")}
        </div>`)}
      ${p("Board",`<label><input type="checkbox" data-stage="questions"> ${m("Collect")}</label>
        <p>${m("BoardNote")}</p>
        <div data-questions hidden>
          <select data-sort aria-label="${m("Sort")}"><option value="votes">${m("Likes")}</option><option value="recent">${m("Latest")}</option></select>
          <div class="stage-list"></div>
        </div>`)}
      ${p("Density",`<label><input type="checkbox" data-auto> ${m("Adaptive")}</label>
        <p>${m("DensityNote")}</p>
        <div class="stage-line"><label>${m("Expiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${v("density","Apply")}</div>`)}
    </div>`}function F(L,G){let B=$=>L.querySelector($),P;async function N($,w="control"){try{let A=await window.csrfFetch("/admin/broadcast/"+w,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify($)});if(A.status===409)return window.showToast?.(m("Changed"),!1),G();if(!A.ok)throw new Error;(w==="send"||$.action==="density")&&window.showToast?.(m("Done"),!0),w==="send"&&(B("[data-notice]").value="")}catch{window.showToast?.(m("Failed"),!1)}await G()}async function C($,w,A){let D=P?.control_version??null,W;if(w==="merge"){let k=document.createElement("select");if(k.className="admin-ui-select",k.setAttribute("aria-label",m("MergeInto")),A.filter(g=>g.id!==$).forEach(g=>k.add(new Option(g.text,g.id))),!await window.HudConfirm.open({title:m("MergeInto"),body:k,confirmLabel:m("Merge")}))return;W=k.value}return N({action:"question",id:$,operation:w,target:W,expected_version:D})}L.addEventListener("click",async $=>{let w=$.target.closest("[data-stage]");if(!w)return;let A=w.dataset.stage,D=P?.control_version??null;if((A==="stop"||A==="discard")&&!await window.HudConfirm.open({titleText:w.textContent,severity:"danger",bodyText:m(A==="stop"?"StopNote":"DiscardNote"),confirmLabel:w.textContent}))return;let W={action:A,expected_version:D};if(A==="notice"){let k=B("[data-notice]").value.trim();if(!k)return B("[data-notice]").focus();let g=B("[data-kind]").value;return N({text:k,expected_version:D,layout:g==="local"?"scroll":g,localOnly:g==="local"},"send")}A==="sample"&&Object.assign(W,{count:Number(B("[data-count]").value),size:Number(B("[data-size]").value),text:B("[data-sample-text]").value||m("Sample"),color:B("[data-color]").value,effect:B("[data-effect]").checked}),A==="questions"&&(W.enabled=w.checked),A==="density"&&Object.assign(W,{enabled:B("[data-auto]").checked,seconds:Number(B("[data-age]").value)}),w.disabled=!0;try{await N(W)}finally{w.disabled=!1,P&&h(P)}}),B("[data-sort]").onchange=()=>h(P);let I;function h($){if(!$?.stage)return;P=$;let w=$.stage,A=w.pending,D=$.queue_size+A.count;B("[data-pressure]").textContent=[$.stopped?m("Stopped"):w.rehearsing?m("Rehearsal"):"",w.confirmed!=null?m("Confirmed")+" "+w.confirmed+" / "+$.overlay_count:"",m("Waiting")+" "+D,A.count>(A.expiring||0)?m("Estimate")+" "+A.seconds+" s":"",A.expiring?m("Expiring")+" "+A.expiring:"",m("Active")+" "+A.active+" / "+(A.cap||"\u221E")].filter(Boolean).join(" \xB7 "),B('[data-stage="discard"]').disabled=!D,B('[data-stage="stop"]').disabled=!!$.stopped,B('[data-stage="rehearse"]').hidden=w.rehearsing,B('[data-stage="rehearse"]').disabled=!!$.stopped||!$.overlay_count||$.session?.status==="live",B('[data-stage="finish"]').hidden=!w.rehearsing,B("[data-samples]").hidden=!w.rehearsing,B('[data-stage="notice"]').disabled=!!$.stopped||w.rehearsing,B('[data-stage="questions"]').checked=w.questions_enabled,B("[data-questions]").hidden=!w.questions_enabled,I!==String(w.adaptive)+w.max_age&&(B("[data-auto]").checked=w.adaptive,B("[data-age]").value=w.max_age,I=String(w.adaptive)+w.max_age),window.StageBoard.render(B(".stage-list"),w.questions,{act:C,order:B("[data-sort]").value,spotlight:w.spotlight})}return h}window.AdminStage={template:T,bind:F}})()});var rn=Se(()=>{(function(){"use strict";let m="admin-broadcast-v2-page",v="/admin/broadcast/status",p="/admin/broadcast/toggle",T={mode:null},F=0,L=null,G,B,P;async function N(){let d=++F;try{let y=await fetch(v,{credentials:"same-origin"});if(!y.ok)return!1;let s=await y.json();return d!==F||!["live","standby"].includes(s.mode)?!1:(L=s.session||null,T=s,G?.(s),Number.isInteger(s.overlay_count)&&s.overlay_count>=0?P=s.overlay_count:C(d),I(),o(),!0)}catch{return!1}}async function C(d){let y=null;try{let s=await fetch("/overlay_status",{credentials:"same-origin"});if(s.ok){let n=(await s.json()).overlay_count;Number.isInteger(n)&&n>=0&&(y=n)}}catch{}d===F&&(P=y,I(),o())}function I(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:L,live:T.mode==null?null:T.mode==="live",count:P}}))}async function h(d,y){try{let s=await window.csrfFetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:d,...y})});if(!s.ok){if(s.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let n=await s.json().catch(()=>({}));throw new Error(n&&n.error?n.error:`HTTP ${s.status}`)}return T={...T,...await s.json(),stopped:!1},G?.(T),F+=1,I(),!0}catch(s){return console.warn("[admin-broadcast] toggle failed:",s),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:s&&s.message||""}),!1),!1}}function $(d,y){let s=d==null?"uiDisplayUnknown":d?y>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",n=y==null?ServerI18n.t("uiDisplayCountUnknown"):y===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n:y});return ServerI18n.t(s)+" \xB7 "+n}function w(d){return d?"broadcastBigPause":"broadcastBigResume"}async function A(d){let y=d?"standby":"live";if(!await N()||T.mode!==y||T.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let s={expected:y,expected_version:T.control_version},n=!!T.stopped,a=T.queue_size+(T.stage?.pending?.count||0);if(d&&(a||T.stopped)){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",ServerI18n.t("stageWaiting")),i.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+a,"play")),i.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:a?i:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;s.discard=i.value==="discard",s.resume=n}let t=await h(d?"live":"standby",s);return t||await N(),t&&window.showToast&&window.showToast(ServerI18n.t(d?"broadcastToastResumed":"broadcastToastPaused"),!0),o(),t}async function D(){return await N()?A(T.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function W(){if(!T.control_version&&!await N()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let d=T.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let s=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:d})});if(s.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await N();return}s.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:s.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:A,toggleDisplay:D,clearScreen:W,statusText:$,toggleKey:w};function k(){let d=y=>ServerI18n.t(y);return`
      <div id="${m}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="unknown">
        <div class="admin-bc-v4__body">
          <div class="admin-bc-v5__status-row" role="status" aria-live="polite">
            <span class="admin-bc-v4__statedot" data-bc-statedot></span>
            <span class="admin-bc-v5__status-label" data-bc-statelabel>\u2014</span>
          </div>

          <!-- \u9019\u9801\u552F\u4E00\u7684\u4E3B\u52D5\u4F5C\u3002\u6E05\u7A7A\u756B\u9762\u4E0D\u53EF\u5FA9\u539F\uFF0C\u9694\u8457\u5206\u9694\u7DDA\u653E\u5728\u4E0B\u9762\u3002 -->
          <button type="button" class="admin-ui-action is-primary admin-bc-v4__big" data-bc-big
                  disabled data-i18n="loading">${d("loading")}</button>
          <div class="admin-bc-v4__secondary">
            <button type="button" class="admin-ui-action is-danger" data-bc-clear
                    data-i18n="broadcastClearScreenBtn">${d("broadcastClearScreenBtn")}</button>
          </div>

          ${window.AdminStage?.template()||""}
          <div class="admin-bc-v5__session-ctx" data-bc-session-ctx hidden>
            <div class="admin-bc-v5__session-row">
              <span class="admin-bc-v5__session-id" data-bc-session-id>\u2014</span>
              <span class="admin-bc-v5__spacer"></span>
              <a class="admin-bc-v5__session-link" href="#/sessions"
                 data-i18n="broadcastManageSessionsLink">${d("broadcastManageSessionsLink")}</a>
            </div>
          </div>
        </div>
      </div>`}let g=0,u=!1;async function b(){if(!u){u=!0;try{!await N()&&T.mode==null&&(P=null,o())}finally{u=!1}}}function o(){let d=document.getElementById(m);if(!d)return;let y=T.mode==null?null:T.mode==="live",s=y&&P>0?"live":y===!1?"standby":"unavailable",n=(S,_)=>{S&&S.textContent!==_&&(S.textContent=_)};d.dataset.bcState=s;let a=d.querySelector("[data-bc-statedot]");a&&(a.dataset.state=s);let t=d.querySelector("[data-bc-statelabel]");t&&(n(t,$(y,P)),t.dataset.state=s);let i=d.querySelector("[data-bc-big]");i&&(i.disabled=y==null||!!T.stage?.rehearsing,i.dataset.i18n=i.disabled?P===void 0?"loading":"uiDisplayRetrying":w(y),T.stage?.rehearsing&&(i.dataset.i18n="stageRehearsal"),T.stopped&&(i.dataset.i18n="stageResume"),n(i,ServerI18n.t(i.dataset.i18n)));let f=L||{},x=!!(f.id||f.name),E=d.querySelector("[data-bc-session-ctx]");E&&(E.hidden=!x),x&&n(d.querySelector("[data-bc-session-id]"),String(f.name||f.id))}function e(){let d=document.getElementById(m);d&&(G=window.AdminStage?.bind(d.querySelector("#stage-tools"),N),d.querySelector("[data-bc-big]")?.addEventListener("click",()=>A(T.mode!=="live")),d.querySelector("[data-bc-clear]")?.addEventListener("click",W))}function r(){let d=document.getElementById(m),y=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,s=y==="overlay"||y==="broadcast";if(!document.hidden&&d&&(s||y==="live")?!B&&window.EventSource&&(B=new EventSource("/admin/broadcast/events"),B.onmessage=b):B&&(B.close(),B=null),d&&(d.style.display=s?"":"none"),!s&&y!=="live"||!d||document.hidden){clearInterval(g),g=0;return}o(),!g&&(b(),g=setInterval(b,5e3))}function c(){let d=document.getElementById("settings-grid");!d||document.getElementById(m)||(d.insertAdjacentHTML("afterbegin",k()),e(),r())}function l(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",c),document.addEventListener("admin-route-applied",r),document.addEventListener("visibilitychange",r),c())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l()})()});var ln=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function v(U,z){return window.ServerI18n?window.ServerI18n.t(U,z):U}let p=["keyword","regex","rate_limit","fingerprint"],T={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},F=["block","replace","allow","review"],L={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},G={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},B={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},P=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function N(U){switch(U.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:U.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:U.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:U.action||"block"}}}function C(U,z){return U==="keyword"?z==="block"?"word":"keyword":U==="regex"?z==="replace"?"replace":"regex":U}function I(U){return U==="permanent"||U==="session"?{lifetime:U}:U==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(U,10)}}function h(U){let z=new Date(U*1e3),Z=pe=>String(pe).padStart(2,"0"),ae=`${Z(z.getHours())}:${Z(z.getMinutes())}`,se=new Date;return z.toDateString()===se.toDateString()?ae:`${z.getMonth()+1}/${z.getDate()} ${ae}`}function $(U){return U.lifetime==="session"?v("blkLifeSession"):U.lifetime==="timed"&&U.expires_at?v("blkLifeUntil",{time:h(U.expires_at)}):v("msgDrawerPermanent")}function w(U){return U.type==="rate_limit"?v("blkRateSummary",{n:U.max_count||5,s:U.window_sec||60}):U.type==="replace"?`${U.pattern}  \u2192  ${U.replacement||""}`:U.pattern}let A=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function D(U,z){return z.find(Z=>Z.type==="regex"&&Z.pattern===U.pattern&&Z.action===U.action)}let W=[],k="all",g=null,u=!1,b=new Set,o=0,e=0,r=!0;function c(U,z,Z){return U.map(ae=>`<option value="${m(ae)}"${ae===Z?" selected":""}>${m(z(ae))}</option>`).join("")}function l(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(v("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${m(v("modAddWordPlaceholder"))}" aria-label="${m(v("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${m(v("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${m(v("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${m(v("blkMatchLabel"))}">
              ${c(p,U=>v(T[U]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${m(v("blkActionLabel"))}">
              ${c(F,U=>v(L[U]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${m(v("blkLifetimeLabel"))}">
              ${P.map(U=>`<option value="${U.value}">${m(v(U.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${m(v("fltColReplacement"))}" aria-label="${m(v("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${m(v("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${m(v("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${A.map(U=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${U.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${m(v(U.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(p).map(U=>`
              <button type="button" class="seg-item${U==="all"?" is-active":""}" data-scope="${U}">
                ${m(v(U==="all"?"fltChipAll":T[U]))}
                <span class="admin-block-scope-count" data-scope-count="${U}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${m(v("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${m(v("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${m(v("uiColPriority"))} \xB7 ${m(v("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${m(v("sampleText"))}" aria-label="${m(v("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${m(v("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${m(v("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function d(U){let z=N(U),Z=m(U.id);return`
      <div class="hud-rule-row admin-block-row${U.enabled?"":" is-off"}" data-rule-id="${Z}" data-rule-type="${m(U.type)}"
        style="${U.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${m(w(U))}</span>
        <span class="admin-block-row__meta">
          <span>${m(v(T[z.match]))}</span>
          <span class="admin-block-row__action" data-action="${m(z.action)}">${m(v(L[z.action]||"fltActBlock"))}</span>
          <span>${m($(U))}</span>
        </span>
        <label class="admin-block-row__toggle" title="${m(U.enabled?v("enabled"):v("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${Z}" ${U.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${U.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${Z}">${m(v("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${Z}" title="${m(v("deleteRule"))}" aria-label="${m(v("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function y(){let U=document.getElementById("blockRuleList");if(!U)return;let z={all:W.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};W.forEach(pe=>{z[N(pe).match]+=1}),Object.keys(z).forEach(pe=>{let de=document.querySelector(`[data-scope-count="${pe}"]`);de&&(de.textContent=String(z[pe]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",W.length||"");let Z=W.filter(pe=>pe.lifetime==="session").length,ae=document.getElementById("blockRuleClearSession");ae&&(ae.hidden=Z===0);let se=k==="all"?W:W.filter(pe=>N(pe).match===k);U.innerHTML=se.map(d).join(""),s(se.length===0),n()}function s(U){let z=document.querySelector("[data-block-list-group]"),Z=document.querySelector("[data-block-empty]");if(!(!z||!Z)&&(z.hidden=U,Z.hidden=!U,Z.innerHTML="",!!U))if(window.AdminEmpty){let ae=window.AdminEmpty.renderCustom({icon:"\u2298",title:v("blkEmpty"),accent:"var(--color-ink-error)"});ae.dataset.emptyKind="filters",Z.appendChild(ae)}else Z.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${m(v("blkEmpty"))}</div>`}function n(){A.forEach(U=>{let z=document.querySelector(`[data-flt-quick-id="${U.id}"]`);if(!z)return;let Z=D(U,W),ae=!!Z&&Z.enabled!==!1;z.classList.toggle("is-active",ae),z.setAttribute("aria-pressed",ae?"true":"false")})}let a=0;async function t(){let U=++a;try{let z=await window.csrfFetch("/admin/filters/list");if(!z.ok)throw new Error("HTTP "+z.status);let Z=await z.json();if(U!==a)return;W=Array.isArray(Z.rules)?Z.rules:[],r=Z.session_live!==!1}catch(z){if(U!==a)return;console.error("Failed to fetch block rules:",z),window.showToast(v("fetchFiltersFailed"),!1)}y(),i()}function i(){let U=f("blockRuleLifetime");if(!U)return;let z=U.querySelector('option[value="session"]'),Z=r||!!(g&&g.lifetime==="session");z&&(z.hidden=!Z,z.disabled=!Z),!Z&&U.value==="session"&&(U.value="permanent")}function f(U){return document.getElementById(U)}function x(){let U=f("blockRuleMatch").value,z=f("blockRuleAction"),Z=G[U];Array.from(z.options).forEach(ae=>{ae.disabled=Z.indexOf(ae.value)===-1}),Z.indexOf(z.value)===-1&&(z.value=Z[0]),z.disabled=Z.length===1,f("blockRuleInput").placeholder=v(B[U]),f("blockRuleReplacement").hidden=z.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(ae=>{ae.hidden=U!=="rate_limit"})}function E(){let U=f("blockRuleMatch").value,z=f("blockRuleAction").value,Z=f("blockRuleInput").value||"",ae={type:C(U,z),pattern:U==="regex"?Z:Z.trim(),action:z,priority:parseInt(f("blockRulePriority").value,10)||0};return g&&g.type===ae.type&&(ae.type==="fingerprint"||ae.type==="rate_limit")&&(ae.action=g.action||z),ae.type==="replace"&&(ae.replacement=f("blockRuleReplacement").value||""),ae.type==="rate_limit"&&(ae.max_count=parseInt(f("blockRuleMaxCount").value,10)||5,ae.window_sec=parseFloat(f("blockRuleWindowSec").value)||60),Object.assign(ae,I(f("blockRuleLifetime").value))}function S(U,z){let Z=U&&U.code;return v(Z==="duplicate"?"blkErrDuplicate":Z==="invalid_regex"?"blkErrRegex":Z==="unsafe_regex"?"blkErrUnsafe":Z==="regex_timeout"?"blkErrTimeout":Z==="no_session"?"blkErrNoSession":Z==="save_failed"?"blkErrNotSaved":Z==="conflict"?"blkErrConflict":Z==="regex_busy"?"blkErrBusy":z)}function _(){o+=1,g=null,f("blockRuleInput").value="",f("blockRuleReplacement").value="",f("blockRuleMatch").value="keyword",f("blockRuleAction").value="block";let U=f("blockRuleLifetime"),z=U.querySelector('option[value="keep"]');z&&z.remove(),U.value="permanent",f("blockRulePriority").value="0",f("blockRuleSubmit").textContent=v("modAddWordBtn"),f("blockRuleCancel").hidden=!0,x(),i()}function V(U){o+=1,g=U;let z=N(U);f("blockRuleMatch").value=z.match,x(),f("blockRuleAction").value=z.action,f("blockRuleInput").value=U.pattern||"",f("blockRuleReplacement").value=U.replacement||"",f("blockRuleMaxCount").value=String(U.max_count||5),f("blockRuleWindowSec").value=String(U.window_sec||60),f("blockRulePriority").value=String(U.priority||0);let Z=f("blockRuleLifetime"),ae=Z.querySelector('option[value="keep"]');if(ae&&ae.remove(),U.lifetime==="timed"&&U.expires_at){let se=document.createElement("option");se.value="keep",se.textContent=$(U),Z.insertBefore(se,Z.firstChild),Z.value="keep"}else Z.value=U.lifetime==="session"?"session":"permanent";x(),i(),f("blockRuleSubmit").textContent=v("blkSave"),f("blockRuleCancel").hidden=!1,f("blockRuleInput").focus()}async function R(){if(u)return;let U=E();if(!U.pattern&&U.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),f("blockRuleInput").focus();return}let z=g,Z=o,ae=()=>Z===o,se=z?"/admin/filters/update":"/admin/filters/add",pe=z?{rule_id:z.id,updates:U}:U,de=f("blockRuleSubmit"),he=++e;u=!0,z&&b.add(z.id),de&&(de.disabled=!0);try{let xe=await window.csrfFetch(se,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(pe)}),ge=await xe.json().catch(()=>({}));if(z&&xe.status===404){ae()&&_(),await t(),window.showToast(v("blkErrGone"),!1);return}if(!xe.ok){window.showToast(S(ge,z?"updateRuleFailed":"addRuleFailed"),!1);return}ae()&&_(),await t(),z?window.showToast(v("blkUpdated"),!0):window.AdminQuickAction&&ge.rule_id?window.AdminQuickAction.fire({label:v("blkAdded",{pattern:U.pattern||w(U)}),undo:{label:v("histUndo"),run:async()=>{if(!await j(ge.rule_id))throw new Error("remove failed")}}}):window.showToast(v("ruleAdded"),!0)}catch(xe){console.error("Save block rule error:",xe),window.showToast(v(z?"updateRuleFailed":"addRuleFailed"),!1)}finally{z&&b.delete(z.id),he===e&&(u=!1),de&&(de.disabled=!1)}}async function j(U){let z=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:U})});return z.ok&&await t(),z.ok}async function O(U){let z=W.find(ae=>ae.id===U);if(await window.HudConfirm?.open({icon:"\u2298",title:v("filtersDeleteTitle"),severity:"danger",bodyText:z?w(z):"",confirmLabel:v("filtersDeleteConfirm")}))try{await j(U)?(g&&g.id===U&&_(),window.showToast(v("ruleDeleted"),!0)):window.showToast(v("deleteRuleFailed"),!1)}catch(ae){console.error("Delete block rule error:",ae),window.showToast(v("deleteRuleFailed"),!1)}}let K={};async function M(U,z){try{let Z=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:U,updates:{enabled:z}})}),ae=await Z.json().catch(()=>({}));if(!Z.ok)return window.showToast(S(ae,"updateRuleFailed"),!1),!1;let se=W.find(pe=>pe.id===U);return se&&(se.enabled=z),n(),!0}catch(Z){return console.error("Toggle block rule error:",Z),window.showToast(v("updateRuleFailed"),!1),!1}}function q(U,z){let Z=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(pe=>pe.dataset.ruleId===U);if(!Z)return;let ae=Z.querySelector(".filter-toggle-cb");ae&&(ae.checked=z);let se=Z.querySelector(".admin-filter-toggle-dot");se&&(se.classList.toggle("is-on",z),se.classList.toggle("is-off",!z)),Z.classList.toggle("is-off",!z),Z.style.opacity=z?"":"0.45"}async function J(U,z){let Z=K[U]||(K[U]={want:z,busy:!1});if(Z.want=z,Z.busy)return null;Z.busy=!0;try{let ae;do if(ae=Z.want,!await M(U,ae))return await t(),!1;while(Z.want!==ae);return q(U,ae),!0}finally{delete K[U]}}async function ne(){let U=W.filter(Z=>Z.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:v("blkClearSessionTitle"),severity:"danger",bodyText:v("blkClearSessionBody",{n:U}),confirmLabel:v("blkClearSession")}))try{let Z=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),ae=await Z.json().catch(()=>({}));if(!Z.ok)throw new Error("HTTP "+Z.status);window.showToast(v("blkClearedSession",{n:ae.removed||0}),!0),await t()}catch(Z){console.error("Clear session rules error:",Z),window.showToast(v("deleteRuleFailed"),!1)}}async function oe(U){let z=A.find(se=>se.id===U);if(!z)return;let Z=v(z.key),ae=D(z,W);if(ae&&ae.enabled===!1){await J(ae.id,!0)&&(window.showToast(v("filtersToastEnabled",{label:Z}),!0),await t());return}if(ae){let se=await j(ae.id).catch(()=>!1);window.showToast(se?v("filtersToastDisabled",{label:Z}):v("filtersToastDisableFailed"),se);return}try{let se=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:z.pattern,action:z.action,priority:50,lifetime:r?"session":"permanent"})});if(!se.ok){let pe=await se.json().catch(()=>({}));window.showToast(v("filtersToastEnableFailed",{msg:S(pe,"addRuleFailed")}),!1);return}window.showToast(v("filtersToastEnabled",{label:Z}),!0),await t()}catch{window.showToast(v("filtersToastEnableFailed",{msg:""}),!1)}}async function be(){let U=f("filterTestText"),z=f("filterTestResult"),Z=(U.value||"").trim();if(!Z){window.showToast(v("sampleTextRequired"),!1),U.focus();return}let ae=E();if(!ae.pattern&&ae.type!=="rate_limit"){window.showToast(v("patternRequired"),!1),f("blockRuleInput").focus();return}z.textContent=v("testing");try{let se=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:ae,text:Z})}),pe=await se.json().catch(()=>({}));if(!se.ok){z.textContent=S(pe,"testError");return}let de={block:v("blocked"),replace:v("replaced"),allow:v("allowed"),review:v("fltActReview")}[pe.action]||v("noMatch");z.dataset.verdict=pe.action||"pass",z.textContent=pe.action==="replace"?`${de} \u2192 ${pe.text||""}`:de}catch(se){console.error("Test block rule error:",se),z.textContent=v("testError")}}let Te=6,_e=[],Ee=0,ye=null;function X(U){let z=new Date(U*1e3),Z=ae=>String(ae).padStart(2,"0");return`${Z(z.getHours())}:${Z(z.getMinutes())}:${Z(z.getSeconds())}`}let ee={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function re(){let U=f("filterLiveLog");if(U){if(_e.length===0){U.innerHTML=`<div class="admin-block-empty">${m(v("fltNoEvents"))}</div>`;return}U.innerHTML=_e.map(z=>{let Z=String(z.action||"").toUpperCase(),ae=ee[Z]?v(ee[Z]):Z,se=String(z.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${m(Z)}">
        <span class="admin-filter-log-row__time">${m(X(z.ts))}</span>
        <span class="admin-filter-log-row__action">${m(ae)}</span>
        <span class="admin-filter-log-row__text">\u300C${m(z.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${m(v("blkLogRule",{pattern:z.pattern||""}))}${se?" \xB7 "+m(se):""}</span></span>
      </div>`}).join("")}}async function le(){try{let U=await fetch(`/admin/filters/events?since=${Ee}`,{credentials:"same-origin"});if(!U.ok)return;let z=await U.json();if(!Array.isArray(z.events)||z.events.length===0)return;for(_e.unshift(...z.events);_e.length>Te;)_e.pop();Ee=z.latest_seq||Ee,re()}catch{}}function ce(U){f("blockRuleMatch").addEventListener("change",x),f("blockRuleAction").addEventListener("change",x),f("blockRuleSubmit").addEventListener("click",R),f("blockRuleCancel").addEventListener("click",_),f("blockRuleInput").addEventListener("keydown",ae=>{ae.key==="Enter"&&!ae.isComposing&&(ae.preventDefault(),R())}),f("filterTestBtn").addEventListener("click",be),f("filterTestText").addEventListener("keydown",ae=>{ae.key==="Enter"&&!ae.isComposing&&(ae.preventDefault(),be())}),f("blockRuleClearSession").addEventListener("click",ne),U.querySelector("[data-flt-quick]").addEventListener("click",ae=>{let se=ae.target.closest("[data-flt-quick-id]");se&&oe(se.dataset.fltQuickId)});let z=f("blockRuleScope");z.addEventListener("click",ae=>{let se=ae.target.closest("[data-scope]");se&&(k=se.dataset.scope,z.querySelectorAll("[data-scope]").forEach(pe=>pe.classList.toggle("is-active",pe===se)),y())});let Z=f("blockRuleList");Z.addEventListener("change",ae=>{let se=ae.target.closest(".filter-toggle-cb");if(!se)return;J(se.dataset.ruleId,se.checked);let pe=se.closest(".admin-block-row"),de=pe?.querySelector(".admin-filter-toggle-dot");de&&(de.classList.toggle("is-on",se.checked),de.classList.toggle("is-off",!se.checked)),pe&&(pe.style.opacity=se.checked?"":"0.45")}),Z.addEventListener("click",ae=>{let se=ae.target.closest(".filter-delete-btn");if(se)return O(se.dataset.ruleId);let pe=ae.target.closest(".block-rule-edit");if(pe){let de=W.find(he=>he.id===pe.dataset.ruleId);de&&!b.has(de.id)&&V(de)}}),ye&&ye(),ye=window.AdminUtils.pollWhileVisible({el:()=>f("filterLiveLog"),intervalMs:4e3,tick:le})}function fe(){let U=document.getElementById("settings-grid");if(!U)return;g=null,k="all",u=!1,e+=1,o+=1,U.insertAdjacentHTML("beforeend",l());let z=document.getElementById("sec-blacklist");ce(z),x(),re(),t()}let $e=!1;document.addEventListener("admin-route-applied",U=>{let z=!!(U.detail&&U.detail.route==="moderation"&&U.detail.leaf==="blacklist");z&&!$e&&document.getElementById("blockRuleList")&&t(),$e=z});function te(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let U=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{U()&&fe()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),U()&&fe()}window.AdminBlockRules={viewOf:N,typeFor:C,lifetimePayload:I,ACTIONS_FOR_MATCH:G,QUICK:A,refresh:t},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",te):te()})()});var dn=Se(()=>{(function(){"use strict";var m=window.AdminUtils.escapeHtml;function v(){return`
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
    `}function p(P){var N=ServerI18n.t("fingerprintState_"+P),C="";return P==="blocked"?C=" is-crimson":P==="flagged"?C=" is-amber":P==="active"?C=" is-cyan":C=" is-mute",'<span class="admin-fp-state'+C+'">'+m(N)+"</span>"}function T(P){if(!P)return"\u2014";try{var N=new Date(P*1e3);return N.toLocaleTimeString()}catch{return String(P)}}function F(P){var N=document.getElementById("adminFingerprintTableWrap");if(N){if(!P||P.length===0){N.innerHTML="";var C=window.AdminEmpty.render("audience");C.dataset.emptyKind="fingerprints",N.appendChild(C);return}var I='<div class="admin-fp-row admin-fp-row--head"><span>'+m(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+m(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+m(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",h=P.map(function($){var w=$.blocked|0,A=$.hash||"",D=A.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+m(A)+'"><span class="admin-fp-hash admin-identity-fp" title="'+m(A)+'">fp:'+m(D)+'</span><span class="admin-fp-ip admin-identity-ip">'+m($.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+m($.ua||"")+'">'+m($.ua||"\u2014")+'</span><span class="admin-fp-num">'+($.msgs|0)+'</span><span class="admin-fp-num">'+($.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(w>0?"is-crimson":"is-mute")+'">'+w+"</span><span>"+p($.state||"active")+'</span><span class="admin-fp-ts">'+m(T($.last_seen))+"</span></div>"}).join("");N.innerHTML=I+h}}async function L(){var P=document.getElementById("adminFingerprintCount");try{var N=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!N.ok)throw new Error("HTTP "+N.status);var C=await N.json(),I=C.records||[];if(F(I),P){var h=C.count||I.length,$=C.flagged!=null?C.flagged:I.filter(function(A){return A.state==="flagged"||A.state==="blocked"}).length;P.textContent=ServerI18n.t("fpCountSummary",{unique:h,flagged:$})}}catch(A){console.error("[admin-fingerprints] fetch failed:",A);var w=document.getElementById("adminFingerprintTableWrap");w&&(w.innerHTML='<span class="hud-pill is-danger">'+m(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function G(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var N=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(N.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await L();else{var C=await N.json().catch(function(){return{}});window.showToast(C.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(I){console.error("[admin-fingerprints] reset error:",I),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function B(){var P=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!P||document.getElementById("sec-fingerprints"))){P.insertAdjacentHTML("beforeend",v());var N=document.getElementById("adminFingerprintRefreshBtn");N&&N.addEventListener("click",L);var C=document.getElementById("adminFingerprintResetBtn");C&&C.addEventListener("click",G)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",B),B(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:L}))})})()});var cn=Se(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var m=window.AdminUtils.escapeHtml;let v=(l,d)=>{let y=window.ServerI18n?.t?.(l);return y&&y!==l?y:d||l};document.addEventListener("admin-route-mount",({detail:l})=>{if(l.route!=="widgets"||document.getElementById("sec-widgets"))return;let d=document.getElementById("assets-grid");d&&p(d)});function p(l){let d=document.createElement("div");d.id="sec-widgets",d.className="admin-widgets-page hud-page-stack lg:col-span-2";let y=location.origin+"/overlay";d.dataset.tpl="B",d.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${m(v("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${m(v("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${m(v("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${m(v("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${m(v("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${m(v("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${m(v("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${m(v("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${m(v("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${m(v("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${m(v("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${m(y)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${m(v("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${m(v("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,l.appendChild(d);let s=document.getElementById("widget-add"),n=d.querySelector("[data-ow-addmenu]");s.addEventListener("click",a=>{a.stopPropagation(),n.hidden=!n.hidden}),n.addEventListener("click",a=>{let t=a.target.closest("[data-ow-add]")?.dataset.owAdd;t&&(n.hidden=!0,L(t))}),document.addEventListener("click",a=>{!n.hidden&&!a.target.closest(".admin-ui-page-actions")&&(n.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",N),d.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let a=d.querySelector("[data-ow-obs-url]")?.textContent||"";navigator.clipboard?.writeText(a).then(()=>window.showToast?.(ServerI18n.t("widgetsToastUrlCopied"),!0),()=>window.showToast?.(ServerI18n.t("widgetsToastCopyFailed"),!1))}),F()}async function T(l,d="GET",y=null){let s={method:d,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(y){let a=document.querySelector('meta[name="csrf-token"]');a&&(s.headers["X-CSRF-Token"]=a.content),s.body=JSON.stringify(y)}return(await fetch("/admin/widgets/"+l,s)).json()}async function F(){try{let l=await T("list");I(l.widgets||[])}catch(l){console.error("[admin-widgets] Load failed:",l)}}async function L(l){let d={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await T("create","POST",{type:l,config:d[l]||{}}),F()}catch(y){console.error("[admin-widgets] Create failed:",y)}}async function G(l){let d=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:d,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await T("delete","POST",{id:l}),F()}catch(s){console.error("[admin-widgets] Delete failed:",s)}}async function B(l,d){try{await T("update","POST",{id:l,config:d}),F()}catch(y){console.error("[admin-widgets] Update failed:",y)}}async function P(l,d,y){try{await T("score","POST",{id:l,team_index:d,delta:y}),F()}catch(s){console.error("[admin-widgets] Score update failed:",s)}}async function N(){let l=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:l,confirmLabel:ServerI18n.t("clearAll")}))try{await T("clear","POST",{}),F()}catch(y){console.error("[admin-widgets] Clear failed:",y)}}let C=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function I(l){let d=document.getElementById("widgets-list");if(d){if(d.innerHTML="",u(l),l.length===0){let y=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});y.dataset.emptyKind="widgets",d.appendChild(y);return}l.forEach(y=>{d.appendChild(D(y))})}}let h={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function $(l){return v("widgetPos_"+String(l||"top-left").replace("-","_"),l||"")}function w(l){let d=l.config||{},y="";l.type==="scoreboard"?y=(d.teams||[]).map(n=>`${n.name} ${n.score}`).join(" \xB7 "):l.type==="ticker"?(y=(d.messages||[])[0]||"",y&&(y=`\u300C${y}\u300D`)):l.type==="label"&&(y=d.text?`\u300C${d.text}\u300D`:"");let s=$(l.position);return y?`${y} \xB7 ${s}`:s}function A(l){return l==="scoreboard"?v("widgetScoreboard"):l==="ticker"?v("widgetTicker"):l==="label"?v("widgetLabel"):l}function D(l){let d=document.createElement("div");d.className="admin-widget-card",l.visible!==!1&&d.classList.add("is-on");let y=document.createElement("button");y.type="button",y.className="admin-widget-summary",y.setAttribute("aria-expanded","false"),y.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+m(h[l.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+m(A(l.type))+'</span><span class="admin-widget-summary-text">'+m(w(l))+"</span>"+(l.visible===!1?'<span class="admin-widget-summary-off">'+m(v("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',d.appendChild(y);let s=document.createElement("div");s.className="admin-widget-card-body",s.hidden=!0,y.addEventListener("click",()=>{s.hidden=!s.hidden,y.setAttribute("aria-expanded",s.hidden?"false":"true"),d.classList.toggle("is-open",!s.hidden)});let n=c(v("widgetPosition"),C,l.position,f=>B(l.id,{position:f}));s.appendChild(n),l.type==="scoreboard"?b(s,l):l.type==="ticker"?o(s,l):l.type==="label"&&e(s,l);let a=document.createElement("div");a.className="admin-widget-card-actions";let t=document.createElement("button");t.type="button",t.className="admin-ui-action admin-widget-card-action",t.textContent=l.visible?v("widgetHide"):v("widgetShow"),t.addEventListener("click",()=>B(l.id,{visible:!l.visible})),a.appendChild(t);let i=document.createElement("button");return i.type="button",i.className="admin-ui-action is-danger admin-widget-card-action",i.textContent=v("remove"),i.addEventListener("click",()=>G(l.id)),a.appendChild(i),s.appendChild(a),d.appendChild(s),d}let W={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function k(l,d){let y="top-left",s=1/0;for(let[n,[a,t]]of Object.entries(W)){let i=l-a/2,f=d-t/2,x=i*i+f*f;x<s&&(s=x,y=n)}return y}function g(l){let d=l.config||{};return l.type==="scoreboard"?(d.teams||[]).map(y=>`${y.name} ${y.score}`).join("  ")||v("widgetScoreboard"):l.type==="ticker"?(d.messages||[])[0]||v("widgetTicker"):l.type==="label"?d.text||v("widgetLabel"):l.type}function u(l){let d=document.querySelector("[data-ow-stage]");if(d){if(d.innerHTML="",!l.length){d.innerHTML='<span class="admin-ow-stage-empty">'+m(v("widgetsStageEmpty"))+"</span>";return}l.forEach(y=>{let s=document.createElement("div");s.className="admin-ow-box is-"+(y.position||"top-left"),y.visible===!1&&s.classList.add("is-off"),s.dataset.owBox=y.id,s.draggable=!0,s.textContent=g(y),s.title=A(y.type),s.addEventListener("dragend",n=>{let a=d.getBoundingClientRect();if(!a.width||!a.height)return;let t=(n.clientX-a.left)/a.width,i=(n.clientY-a.top)/a.height;if(t<0||t>1||i<0||i>1)return;let f=k(t,i);f!==y.position&&B(y.id,{position:f})}),d.appendChild(s)})}}function b(l,d){let y=d.config||{},s=r(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",y.title||"",n=>B(d.id,{title:n}));l.appendChild(s),(y.teams||[]).forEach((n,a)=>{let t=document.createElement("div");t.className="admin-widget-team";let i=document.createElement("input");i.type="color",i.value=n.color||"#38bdf8",i.className="admin-widget-team-color",i.addEventListener("change",()=>{let _=[...y.teams];_[a]={..._[a],color:i.value},B(d.id,{teams:_})}),t.appendChild(i);let f=document.createElement("input");f.type="text",f.value=n.name,f.className="admin-widget-input",f.addEventListener("change",()=>{let _=[...y.teams];_[a]={..._[a],name:f.value},B(d.id,{teams:_})}),t.appendChild(f);let x=document.createElement("span");x.className="admin-widget-team-score",x.textContent=n.score,t.appendChild(x);let E=document.createElement("button");E.type="button",E.className="admin-widget-step",E.textContent="\u2212",E.addEventListener("click",()=>P(d.id,a,-1)),t.appendChild(E);let S=document.createElement("button");S.type="button",S.className="admin-widget-step",S.textContent="+",S.addEventListener("click",()=>P(d.id,a,1)),t.appendChild(S),l.appendChild(t)})}function o(l,d){let y=d.config||{},s=document.createElement("div");s.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=window.ServerI18n?.t?.("speed")||"SPEED",s.appendChild(n);let a=document.createElement("input");a.type="range",a.min="10",a.max="200",a.value=y.speed||60,a.style.flex="1",a.addEventListener("change",()=>{B(d.id,{speed:parseInt(a.value)})}),s.appendChild(a);let t=document.createElement("span");t.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",t.textContent=a.value,a.addEventListener("input",()=>{t.textContent=a.value}),s.appendChild(t),l.appendChild(s);let i=document.createElement("div");i.className="admin-widget-row",i.style.alignItems="flex-start";let f=document.createElement("span");f.className="lbl",f.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",i.appendChild(f);let x=document.createElement("textarea");x.className="admin-widget-textarea",x.value=(y.messages||[]).join(`
`),x.rows=3,x.placeholder=ServerI18n.t("widgetTickerPlaceholder"),x.addEventListener("change",()=>{let E=x.value.split(`
`).filter(S=>S.trim());B(d.id,{messages:E})}),i.appendChild(x),l.appendChild(i)}function e(l,d){let y=d.config||{};l.appendChild(r(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",y.text||"",s=>B(d.id,{text:s}))),l.appendChild(r(window.ServerI18n?.t?.("size")||"SIZE",String(y.fontSize||24),s=>B(d.id,{fontSize:parseInt(s)||24}),"number"))}function r(l,d,y,s="text"){let n=document.createElement("div");n.className="admin-widget-row";let a=document.createElement("span");a.className="lbl",a.textContent=l,n.appendChild(a);let t=document.createElement("input");return t.type=s,t.value=d,t.className="admin-widget-input",t.addEventListener("change",()=>y(t.value)),n.appendChild(t),n}function c(l,d,y,s){let n=document.createElement("div");n.className="admin-widget-row";let a=document.createElement("span");a.className="lbl",a.textContent=l,n.appendChild(a);let t=document.createElement("select");return t.className="admin-widget-select",d.forEach(i=>{let f=document.createElement("option");f.value=i,f.textContent=i,i===y&&(f.selected=!0),t.appendChild(f)}),t.addEventListener("change",()=>s(t.value)),n.appendChild(t),n}})})()});var un=Se(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let m=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function v(){let R=window.ADMIN_ROUTES||{},j={};return m.forEach(O=>{let K=R[O];K&&K.title&&(j[O]={title:K.title,kicker:K.kicker||O.toUpperCase()})}),j}let p=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation",tab:"ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"fingerprints",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],T=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function F(){let R=document.querySelector('meta[name="csrf-token"]');return R&&R.content||""}function L(R,j){if(typeof window.csrfFetch=="function")return window.csrfFetch(R,j);let O=Object.assign({credentials:"same-origin"},j||{}),K=new Headers(j&&j.headers||{});return K.set("X-CSRF-Token",F()),O.headers=K,fetch(R,O)}function G(R,j){typeof window.showToast=="function"&&window.showToast(R,j!==!1)}let B=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>L("/effects/reload",{method:"POST"}).then(R=>G(R.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),R.ok)).catch(()=>G(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>L("/admin/poll/reset",{method:"POST"}).then(R=>G(R.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),R.ok)).catch(()=>G(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return L("/admin/history/clear",{method:"POST"}).then(j=>G(j.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),j.ok)).catch(()=>G(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],P=null,N=null,C=null,I="",h=[],$=[],w=0,A=null,D=null,W=null,k=15e3;function g(R){return String(R??"").replace(/[&<>"']/g,j=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[j])}function u(R,j){if(!j)return 0;let O=String(R||"").toLowerCase(),K=j.toLowerCase(),M=0,q=0,J=0,ne=0;for(;M<O.length&&q<K.length;)O[M]===K[q]?(q++,ne++,J+=2+ne):ne=0,M++;return q<K.length?-1:(O.startsWith(K)&&(J+=10),J)}function b(){let R=document.createElement("div");R.className="admin-cmdk",R.setAttribute("hidden",""),R.setAttribute("aria-hidden","true"),R.innerHTML=`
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
    `,document.body.appendChild(R),P=R,N=R.querySelector(".admin-cmdk-input"),C=R.querySelector(".admin-cmdk-list"),R.addEventListener("click",j=>{j.target.matches("[data-cmdk-close]")&&_()}),N.addEventListener("input",j=>{I=j.target.value,x()}),N.addEventListener("keydown",o),C.addEventListener("click",j=>{let O=j.target.closest("[data-cmdk-idx]");O&&(w=parseInt(O.dataset.cmdkIdx,10)||0,r())})}function o(R){if(R.key==="Escape"){R.preventDefault(),_();return}if(R.key==="ArrowDown"){R.preventDefault(),e(1);return}if(R.key==="ArrowUp"){R.preventDefault(),e(-1);return}if(R.key==="Enter"){R.preventDefault(),r();return}}function e(R){if(!h.length)return;w=(w+R+h.length)%h.length,E();let j=C.querySelector(`[data-cmdk-idx="${w}"]`);j&&j.scrollIntoView({block:"nearest"})}function r(){let R=h[w];if(R){if(R.type==="route")window.location.hash="#/"+R.route,_();else if(R.type==="setting")window.location.hash="#/"+R.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let j=document.getElementById(R.section);j&&(j.scrollIntoView({behavior:"smooth",block:"start"}),j.tagName==="DETAILS"&&!j.open&&(j.open=!0))},80),_();else if(R.type==="message")window.location.hash="#/messages",_();else if(R.type==="user")window.location.hash="#/system",setTimeout(()=>{let j=document.getElementById("sec-fingerprints");j&&j.scrollIntoView({behavior:"smooth",block:"start"})},80),_();else if(R.type==="theme"){let j=window.AdminThemes;(j&&j.activate?j.activate(R.id):Promise.resolve({ok:!1})).then(O=>{O.ok?(G(ServerI18n.t("cmdkThemeApplied",{name:R.label}),!0),W=null):G(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>G(ServerI18n.t("cmdkThemeApplyFailed"),!1)),_()}else if(R.type==="action"){try{let j=R.action&&R.action();j&&typeof j.then=="function"&&j.catch(()=>{})}catch{}_()}}}let c={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function l(R){return Object.entries(v()).map(([j,O])=>{let K=Math.max(u(O.title,R),u(j,R)),M=c[j];return{type:"route",route:j,label:O.title,sub:M?ServerI18n.t(M):"",score:K}}).filter(j=>j.score>=0)}function d(R){let j=v()[R];if(!j)return"";let O="adminRouteTitle_"+R,K=ServerI18n.t(O);return K!==O?K:j.title}function y(R){return p.map(j=>{let O=j.labelKey?ServerI18n.t(j.labelKey):j.label;return{type:"setting",route:j.route,tab:j.tab,section:j.section,label:d(j.route.split("/")[0])?`${d(j.route.split("/")[0])} \u203A ${O}`:O,sub:"",score:u(O,R)}}).filter(j=>j.score>=0)}function s(R){return A?(A.records||[]).map(O=>{let K=O.text||O.message||"",M=O.nickname||O.user||"guest",q=(O.timestamp||"").slice(11,19)||"\u2014",J=(O.fingerprint||O.fp||"").slice(0,8);return{type:"message",label:`${K}  \xB7  @${M}`,sub:J?`${q} \xB7 fp:${J}`:q,score:Math.max(u(K,R),u(M,R))}}).filter(O=>O.score>=0):[]}function n(R){if(!W)return[];let j=W.records||[],O=W.active||"";return j.map(K=>{let M=K.label||K.display_name||K.name||"",q=K.description||ServerI18n.t("cmdkThemeDefaultDesc"),J=K.name===O;return{type:"theme",id:K.name,label:J?ServerI18n.t("cmdkThemeActive",{name:M}):M,sub:q,score:Math.max(u(M,R),u(K.name||"",R),u(q,R))}}).filter(K=>K.score>=0)}function a(R){return B.map(j=>{let O=ServerI18n.t(j.labelKey),K=j.subKey?ServerI18n.t(j.subKey):j.sub;return{type:"action",id:j.id,label:O,sub:K,action:j.action,score:Math.max(u(O,R),u(j.id,R),u(K,R))}}).filter(j=>j.score>=0)}function t(R){return D?(D.records||[]).map(O=>{let K=O.fingerprint||O.fp||O.id||"",M=O.ip||O.last_ip||"",q=O.nickname||"";return{type:"user",label:q?`@${q}  \xB7  ${K.slice(0,12)}\u2026`:`${K.slice(0,12)}\u2026`,sub:`user \xB7 ${M||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(u(K,R),u(M,R),u(q,R))}}).filter(O=>O.score>=0):[]}async function i(){let R=Date.now(),j=[];(!A||R-A.at>k)&&j.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(O=>O.ok?O.json():null).then(O=>{A={at:R,records:O&&O.records||[]}}).catch(()=>{A={at:R,records:[]}})),(!D||R-D.at>k)&&j.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(O=>O.ok?O.json():null).then(O=>{D={at:R,records:O&&O.records||[]}}).catch(()=>{D={at:R,records:[]}})),(!W||R-W.at>k)&&j.push(fetch("/admin/themes",{credentials:"same-origin"}).then(O=>O.ok?O.json():null).then(O=>{W={at:R,records:O&&O.themes||[],active:O&&O.active||""}}).catch(()=>{W={at:R,records:[],active:""}})),j.length&&await Promise.all(j)}let f={actions:5,pages:5,messages:4};async function x(){await i();let R=I.trim(),j={action:a(R),route:l(R),setting:y(R),theme:n(R),message:s(R),user:t(R)};h=[],$=[],T.forEach(O=>{let K=O.types.reduce((M,q)=>M.concat(j[q]||[]),[]).sort((M,q)=>q.score-M.score).slice(0,f[O.id]||5);K.length&&($.push({id:O.id,labelKey:O.labelKey,from:h.length,count:K.length}),h=h.concat(K))}),w=0,E()}function E(){if(!h.length){C.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let R=[];$.forEach(j=>{R.push(`<li class="admin-cmdk-group" role="presentation">${g(ServerI18n.t(j.labelKey))}</li>`);for(let O=j.from;O<j.from+j.count;O++){let K=h[O],M=O===w;R.push(`
        <li class="admin-cmdk-row ${M?"is-active":""}"
            data-cmdk-idx="${O}" role="option" aria-selected="${M}">
          <span class="admin-cmdk-label">${g(K.label)}</span>
          <span class="admin-cmdk-sub">${g(K.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${M?"\u21B5":""}</span>
        </li>`)}}),C.innerHTML=R.join("")}function S(){P||b(),P.removeAttribute("hidden"),P.setAttribute("aria-hidden","false"),P.classList.add("is-open"),I="",N.value="",x(),setTimeout(()=>N.focus(),20)}function _(){P&&(P.setAttribute("hidden",""),P.setAttribute("aria-hidden","true"),P.classList.remove("is-open"))}function V(){return!!(P&&!P.hasAttribute("hidden"))}window.AdminCommandPalette={open:S,close:_,isOpen:V,toggle:()=>V()?_():S()}})()});var mn=Se(()=>{(function(){"use strict";let m="sec-sessions-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(b){return String(b).replace(/[&<>"']/g,function(o){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[o]})},p={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function T(b){if(b=Number(b)||0,b<=0)return"\u2014";var o=Math.floor(b/3600),e=Math.floor(b%3600/60),r=b%60;return o>0?o+"h "+e+"m":e>0?e+"m":r+"s"}function F(b){if(!b)return"\u2014";try{var o=typeof b=="number"?new Date(b<1e12?b*1e3:b):new Date(b);return o.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(b)}}function L(){return'<div id="'+m+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function G(){return'<div class="admin-sessions-th"><span>'+v(ServerI18n.t("sessionsColSession"))+"</span><span>"+v(ServerI18n.t("sessionsColMessages"))+"</span><span>"+v(ServerI18n.t("sessionsColViewers"))+"</span><span>"+v(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function B(b){return b.name||ServerI18n.t("sessionsFallbackName",{id:(b.id||"").slice(0,12)})}function P(){var b=document.getElementById("admin-sessions-table-body");if(b){if(p.loading){window.AdminSkeletons?(b.innerHTML="",b.appendChild(window.AdminSkeletons.listRows({rows:5}))):b.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!p.sessions.length){b.innerHTML="";var o=window.AdminEmpty.render("sessions");o.dataset.emptyKind="sessions",b.appendChild(o);return}var e=p.sessions.map(function(r){var c=v(r.id||"");return'<div class="admin-sessions-tr'+(r.is_live?" is-live":"")+'" data-session-id="'+c+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(r.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+v(B(r))+'<span class="admin-sessions-td-sub">'+v(F(r.started_at))+'</span></span><span class="admin-sessions-td-num">'+(Number(r.msg_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+(Number(r.viewer_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+v(T(r.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+c+'">'+v(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");b.innerHTML=G()+e}}var N=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function C(){var b=document.querySelector("[data-sessions-export]");if(b){if(!p.exportId){b.hidden=!0,b.innerHTML="";return}var o=p.sessions.find(function(r){return r.id===p.exportId});if(!o){p.exportId=null,b.hidden=!0,b.innerHTML="";return}var e=N.map(function(r){return'<button type="button" class="admin-sx-export__seg'+(r.id===p.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+r.id+'" aria-pressed="'+(r.id===p.exportFormat?"true":"false")+'">'+v(ServerI18n.t(r.labelKey))+"</button>"}).join("");b.hidden=!1,b.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+v(ServerI18n.t("sessionsExportTitle",{name:B(o)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+v(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+e+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(p.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+v(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+v(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+v(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+v(ServerI18n.t("sessionsDownloadBtn",{fmt:p.exportFormat.toUpperCase()}))+"</button></div>"}}function I(){if(p.exportId){var b="/admin/sessions/"+encodeURIComponent(p.exportId)+"/export?format="+encodeURIComponent(p.exportFormat)+"&include_pii="+(p.exportPii?"1":"0"),o=document.createElement("a");o.href=b,o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}}async function h(){var b=p.exportId;if(b)try{var o=await fetch("/admin/sessions/"+encodeURIComponent(b)+"/export?format=json",{credentials:"same-origin"});if(!o.ok)throw new Error("HTTP "+o.status);var e=await o.json(),r=(e.records||[]).slice(0,500);if(!r.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var c=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:r,speedMultiplier:1})});if(c.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!c.ok)throw new Error("HTTP "+c.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function $(){P(),C()}async function w(){p.loading=!0,P();try{var[b,o]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),e=[],r=[];if(b.ok){var c=await b.json();e=Array.isArray(c.sessions)?c.sessions:[],e.forEach(function(t){t._explicit=!0})}if(o.ok){var l=await o.json();r=Array.isArray(l.sessions)?l.sessions:[]}var d=e.slice(),y=new Set(e.map(function(t){return t.id}));r.forEach(function(t){y.has(t.id)||d.push(t)}),d.sort(function(t,i){var f=typeof t.started_at=="number"?t.started_at:Date.parse(t.started_at||0),x=typeof i.started_at=="number"?i.started_at:Date.parse(i.started_at||0);return x-f});try{var s=await fetch("/admin/session/current",{credentials:"same-origin"});if(s.ok){var n=await s.json();if(n.status==="live"){var a=Object.assign({},n,{id:n.id,ended_at:null,is_live:!0,msg_count:0,viewer_count:0,_explicit:!0});d.unshift(a)}}}catch{}p.sessions=d,p.total=d.length}catch(t){console.error("[admin-sessions] fetch error:",t),p.sessions=[],p.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:t.message||""}),!1)}finally{p.loading=!1,$()}}function A(b){b&&(window.location.hash="#/session-detail?id="+encodeURIComponent(b))}function D(b){p.exportId=b,C();var o=document.querySelector("[data-sessions-export]");o&&o.scrollIntoView({block:"nearest"})}function W(){var b=document.getElementById(m);b&&(b.addEventListener("click",function(o){var e=o.target.closest("[data-sessions-export-open]");if(e){o.stopPropagation(),D(e.dataset.sessionsExportOpen);return}if(o.target.closest("[data-sessions-export-close]")){p.exportId=null,C();return}var r=o.target.closest("[data-sessions-export-fmt]");if(r){p.exportFormat=r.dataset.sessionsExportFmt,C();return}if(o.target.closest("[data-sessions-replay]")){h();return}if(o.target.closest("[data-sessions-download]")){I();return}var c=o.target.closest(".admin-sessions-tr");c&&A(c.dataset.sessionId||null)}),b.addEventListener("change",function(o){var e=o.target.closest("[data-sessions-export-pii]");e&&(p.exportPii=!!e.checked)}),b.addEventListener("keydown",function(o){if(!(o.key!=="Enter"&&o.key!==" ")){var e=o.target.closest(".admin-sessions-tr");e&&(o.preventDefault(),A(e.dataset.sessionId||null))}}))}function k(){let b=document.getElementById(m);if(!b)return;let o=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";b.style.display=o?"":"none",o&&!b.dataset.active&&w(),b.dataset.active=o?"1":""}function g(){let b=document.getElementById("settings-grid");!b||document.getElementById(m)||(b.insertAdjacentHTML("beforeend",L()),W(),k())}function u(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",g),document.addEventListener("admin-route-applied",k),g())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})()});var pn=Se(()=>{(function(){"use strict";let m="sec-session-detail-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(S){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[S]})},p={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},T=!1,F={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function L(){let E=window.location.hash||"",S=E.indexOf("?");if(S===-1)return null;let _=E.slice(S+1);return new URLSearchParams(_).get("id")||null}function G(E){if(!E)return"\u2014";try{let S=new Date(E);if(isNaN(S.getTime()))return String(E);let _=V=>String(V).padStart(2,"0");return`${S.getFullYear()}-${_(S.getMonth()+1)}-${_(S.getDate())} ${_(S.getHours())}:${_(S.getMinutes())}:${_(S.getSeconds())}`}catch{return String(E)}}function B(E){if(!E||E<0)return"\u2014";let S=Math.round(Number(E)),_=Math.floor(S/3600),V=Math.floor(S%3600/60),R=S%60;return _>0?`${_}h ${V}m ${R}s`:V>0?`${V}m ${R}s`:`${R}s`}function P(E,S){if(!E||!S)return"";try{let _=Math.max(0,Math.round((new Date(E)-new Date(S))/1e3)),V=Math.floor(_/60),R=_%60;return`+${String(V).padStart(2,"0")}:${String(R).padStart(2,"0")}`}catch{return""}}function N(E){let S=Number(E);return isNaN(S)?"\u2014":S.toLocaleString()}function C(E){if(!E)return"#64748b";let S=0;for(let V=0;V<E.length;V++)S=S*31+E.charCodeAt(V)>>>0;return`hsl(${S%360}, 60%, 60%)`}function I(){return`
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
    `}async function h(E){if(!E){k(ServerI18n.t("sessionDetailErrMissingId"));return}W(!0);try{let S=await fetch(`/admin/sessions/${encodeURIComponent(E)}`,{credentials:"same-origin"});if(S.status===404&&(S=await fetch(`/admin/session/archive/${encodeURIComponent(E)}`,{credentials:"same-origin"})),!S.ok)throw new Error(`HTTP ${S.status}`);let _=await S.json();p.session=_.session||null,p.records=_.records||[],p.density=_.density||[],W(!1),g(),$()}catch(S){W(!1),k(ServerI18n.t("sessionDetailErrLoadFailed",{msg:S.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function $(){if(p.sessionId)try{let E=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(p.sessionId)}`,{credentials:"same-origin"});if(!E.ok)return;let S=await E.json();p.annotations=Array.isArray(S.annotations)?S.annotations:[],c()}catch{}}function w(){let E=p.session;if(!E)return 0;if(E.duration_s)return Math.round(E.duration_s*1e3);if(E.duration)return Math.round(E.duration*1e3);let S=E.started_at||E.start_time,_=E.ended_at||E.end_time;if(S&&_)try{return Math.max(0,new Date(_)-new Date(S))}catch{return 0}return p.density&&p.density.length?p.density.length*60*1e3:0}function A(E){let S=Date.parse(E||0);if(Number.isNaN(S))return"\u2014";let _=new Date(S),V=R=>String(R).padStart(2,"0");return`${V(_.getHours())}:${V(_.getMinutes())}:${V(_.getSeconds())}`}function D(E){let S=Math.floor(E/1e3),_=Math.floor(S/3600),V=Math.floor(S%3600/60),R=S%60,j=O=>String(O).padStart(2,"0");return _>0?`${j(_)}:${j(V)}:${j(R)}`:`${j(V)}:${j(R)}`}function W(E){p.loading=E;let S=document.querySelector("[data-sd-loading]"),_=document.querySelector("[data-sd-error]");S&&(S.hidden=!E),_&&E&&(_.hidden=!0);let V=document.querySelector("[data-sd-timeline-wrap]");if(V&&window.AdminSkeletons){let R=V.querySelector("[data-sd-timeline-skel]");E?(V.hidden=!1,R||(R=window.AdminSkeletons.chart(),R.setAttribute("data-sd-timeline-skel","1"),V.appendChild(R))):R&&R.remove()}}function k(E){p.error=E;let S=document.querySelector("[data-sd-error]"),_=document.querySelector("[data-sd-error-msg]");S&&(S.hidden=!1),_&&(_.textContent=E),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(V){let R=document.querySelector(`[${V}]`);R&&(R.hidden=!0)})}function g(){u(),b(),o(),r(),c();let E=document.querySelector("[data-sd-error]");E&&(E.hidden=!0)}function u(){let E=p.session,S=document.querySelector("[data-sd-session-header]");if(!S)return;S.hidden=!1;let _=document.querySelector("[data-sd-session-id]"),V=document.querySelector("[data-sd-meta-start]"),R=document.querySelector("[data-sd-meta-duration]"),j=document.querySelector("[data-sd-title]"),O=E&&(E.session_id||E.id)||p.sessionId||"\u2014";_&&(_.textContent=O),V&&(V.textContent=G(E&&(E.started_at||E.start_time))),R&&(R.textContent=B(E&&(E.duration_s||E.duration))),j&&(j.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(O).slice(-8)}))}function b(){let E=p.session;if(!E)return;let S=document.querySelector("[data-sd-kpis]");S&&(S.hidden=!1);let _=function(O,K,M){let q=document.querySelector(`[data-sd-stat="${O}"]`);q&&(q.textContent=K);let J=document.querySelector(`[data-sd-stat-sub="${O}"]`);J&&(J.textContent=M||"")};_("msg_count",N(E.msg_count)),_("viewer_count",N(E.viewer_count));let V=Array.isArray(p.density)?p.density:[];if(V.length){let O=0,K=0;V.forEach(function(J,ne){J>O&&(O=J,K=ne)});let M=Date.parse(E.started_at||E.start_time||0),q="";if(!Number.isNaN(M)){let J=new Date(M+K*6e4),ne=oe=>String(oe).padStart(2,"0");q=`${ne(J.getHours())}:${ne(J.getMinutes())}`}_("peak",N(O),q)}else _("peak","\u2014","");let R=Number(E.blocked_count)||0;_("blocked",N(R));let j=document.querySelector("[data-sd-blocked-btn]");j&&(j.textContent=ServerI18n.t("sessionDetailStatBlocked")+(R?" "+R:""),j.disabled=R===0)}function o(){let E=document.querySelector("[data-sd-timeline-wrap]"),S=document.querySelector("[data-sd-timeline]"),_=document.querySelector("[data-sd-timeline-axis]"),V=document.querySelector("[data-sd-peak-label]");if(!E||!S||!_)return;let R=p.density;if(!R||R.length===0){E.hidden=!0;return}E.hidden=!1;let j=Math.max(1,...R),O=0;R.forEach(function(oe,be){oe>R[O]&&(O=be)});let K=R.map(function(oe,be){let Te=Math.max(2,Math.round(oe/j*100));return`<div class="admin-sd-bar${be===O?" is-peak":""}" style="height:${Te}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:oe,minute:be+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:oe})}"></div>`}).join("");S.innerHTML=K;let M=p.session,q=G(M&&(M.started_at||M.start_time)).slice(11,16)||"00:00",J=G(M&&(M.ended_at||M.end_time)).slice(11,16)||"",ne=R.length>2?`+${Math.round(R.length/2)}min`:"";_.innerHTML=`
      <span class="admin-sd-axis-label">${v(q)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${v(ne)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${v(J)}</span>
    `,V&&(V.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:R[O],minute:O}))}function e(){let E=(p.msgQuery||"").trim().toLowerCase();return p.records.filter(function(S){let _=(S.status||"shown")==="blocked";return p.msgFilter==="blocked"&&!_?!1:E?String(S.text||"").toLowerCase().indexOf(E)!==-1||String(S.nickname||"").toLowerCase().indexOf(E)!==-1:!0})}function r(){let E=document.querySelector("[data-sd-msgs-wrap]"),S=document.querySelector("[data-sd-msgs-list]");if(!E||!S)return;if(!p.records.length){E.hidden=!0;return}E.hidden=!1;let _=e().slice(0,300);if(!_.length){S.innerHTML='<div class="admin-sd-msgs-empty">'+v(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}S.innerHTML=_.map(function(V){let R=(V.status||"shown")==="blocked",j=C(V.fingerprint||V.fp||""),O=A(V.timestamp||V.created_at),K=String(V.nickname||"").trim();return`
        <div class="admin-sd-msg-row${R?" is-blocked":""}">
          <span class="admin-sd-msg-time">${v(O)}</span>
          <span class="admin-sd-msg-dot" style="background:${j}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${v(V.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${v(ServerI18n.t("deliveryStatus_"+(V.status||"shown")))}
            ${V.delivery_reason?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("deliveryReason_"+V.delivery_reason))}</span>`:""}
            ${R&&V.blockedBy?`<span class="admin-sd-msg-rule">${v(ServerI18n.t("sessionDetailBlockedBy",{rule:V.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${v(K||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function c(){let E=p.annotations||[],S=w(),_=document.querySelector("[data-sd-ann-count]");_&&(_.textContent=E.length?`${E.length} ANNOTATIONS`:"");let V=document.querySelector("[data-sd-ann-head]");V&&(V.textContent=E.length?`ANNOTATIONS \xB7 ${E.length}`:"ANNOTATIONS");let R=document.querySelector("[data-sd-ann-layer]");R&&(!S||E.length===0?R.innerHTML="":R.innerHTML=E.map(function(K){let M=F[K.label]||F.note,q=Math.min(100,Math.max(0,K.ts_ms/S*100)),J=K.id===p.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${M.shape}${J?" is-active":""}"
              data-sd-ann-marker="${v(K.id)}"
              style="left:${q.toFixed(2)}%;--ann-color:${M.color}"
              title="${v(M.label)} \xB7 ${D(K.ts_ms)}"
              aria-label="${v(M.label)} at ${D(K.ts_ms)}: ${v(K.note||"")}">
              ${M.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${J?`<span class="admin-sd-ann-tip"><span style="color:${M.color}">${M.icon}</span> ${v((K.note||"").slice(0,40))}${(K.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let j=document.querySelector("[data-sd-ann-legend]");j&&(j.innerHTML=Object.keys(F).map(function(K){let M=F[K],q=M.shape==="square"?"2px":M.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${M.color};border-radius:${q}"></span>
          <span class="admin-sd-ann-legend-label">${M.label}</span>
        </span>`}).join(""));let O=document.querySelector("[data-sd-ann-list]");if(O){if(E.length===0){O.innerHTML="";let K=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});K.dataset.emptyKind="session-annotations",O.appendChild(K);return}O.innerHTML=E.map(function(K){let M=F[K.label]||F.note,q=K.id===p.activeAnnId,ne=(K.note||"").length>80?(K.note||"").slice(0,80)+"\u2026":K.note||"";return`
        <div class="admin-sd-ann-row${q?" is-active":""}" data-sd-ann-row="${v(K.id)}">
          <span class="admin-sd-ann-ts" style="color:${M.color}">${D(K.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${M.color}">${M.icon} ${M.label}</span>
          <span class="admin-sd-ann-note">${v(ne)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${v(K.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function l(E){if(!p.sessionId)return;let S=window.HudConfirm;if(!S){let M=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:D(E)}),"");M!=null&&M.trim()&&d(E,"note",M.trim());return}let V="highlight",R="",j=document.createElement("div");j.className="admin-sd-ann-modal-body",j.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${D(E)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(F).map(function(M){let q=F[M];return`
              <button type="button" class="admin-sd-ann-modal-lbl${M==="highlight"?" is-active":""}"
                data-ann-label="${M}" style="--ann-color:${q.color}">
                <span class="admin-sd-ann-modal-lbl-icon">${q.icon}</span>
                <span class="admin-sd-ann-modal-lbl-text">${q.label}</span>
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
      </div>`,j.addEventListener("click",function(M){let q=M.target.closest("[data-ann-label]");q&&(V=q.dataset.annLabel,j.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(J){J.classList.toggle("is-active",J===q)}))});let O=j.querySelector("[data-ann-modal-note]"),K=j.querySelector("[data-ann-modal-counter]");O.addEventListener("input",function(){R=O.value,K.textContent=`${R.length} / 280`}),setTimeout(function(){O&&O.focus()},50),S.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:j,width:460}).then(function(M){M&&d(E,V,O.value.trim())})}async function d(E,S,_){if(p.sessionId)try{let V=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:p.sessionId,ts_ms:Math.max(0,Math.round(E)),label:S||"note",note:_||""})});if(!V.ok)throw new Error(`HTTP ${V.status}`);let R=await V.json();R.annotation&&(p.annotations.push(R.annotation),p.annotations.sort(function(j,O){return j.ts_ms-O.ts_ms}),p.activeAnnId=R.annotation.id,c(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(V){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:V.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function y(E){if(E)try{let S=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(E)}`,{method:"DELETE",credentials:"same-origin"});if(!S.ok)throw new Error(`HTTP ${S.status}`);p.annotations=p.annotations.filter(function(_){return _.id!==E}),p.activeAnnId===E&&(p.activeAnnId=null),c(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(S){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:S.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function s(E){let S=document.querySelector("[data-sd-timeline-inner]"),_=document.querySelector("[data-sd-ann-hover]");if(!S||!_)return;let V=S.getBoundingClientRect();if(!V.width)return;let R=E.clientX-V.left,j=Math.min(1,Math.max(0,R/V.width)),O=w();if(!O){_.hidden=!0;return}let K=Math.round(j*O);p.hoverTsMs=K,_.hidden=!1,_.style.left=`${(j*100).toFixed(2)}%`,_.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:D(K)})}function n(){let E=document.querySelector("[data-sd-ann-hover]");E&&(E.hidden=!0),p.hoverTsMs=null}function a(E){if(E.target.closest("[data-sd-ann-marker]"))return;let S=document.querySelector("[data-sd-timeline-inner]");if(!S)return;let _=S.getBoundingClientRect();if(!_.width)return;let V=E.clientX-_.left,R=Math.min(1,Math.max(0,V/_.width)),j=w();j&&l(Math.round(R*j))}async function t(){if(p.sessionId)try{let E=p.records.slice(0,500);if(!E.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let S=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:E,speedMultiplier:1})});if(S.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!S.ok)throw new Error("HTTP "+S.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function i(E,S){if(E==="back")window.location.hash="#/history/sessions";else if(E==="retry")p.sessionId&&h(p.sessionId);else if(E==="export"){if(!p.sessionId)return;let _=document.createElement("a");_.href="/admin/sessions/"+encodeURIComponent(p.sessionId)+"/export?format=csv",_.rel="noopener",document.body.appendChild(_),_.click(),_.remove()}else if(E==="replay")t();else if(E==="add-annotation"){let _=w(),V=p.hoverTsMs!=null?p.hoverTsMs:Math.round(_/2);l(V)}}function f(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let S=L();if(!S){p.sessionId=null,k(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}p.sessionId=S,h(S)}function x(){let E=document.getElementById("settings-grid");if(!E)return;let S=document.getElementById(m);S||(E.insertAdjacentHTML("beforeend",I()),S=document.getElementById(m),c()),S&&S.dataset.sdBound!=="1"&&(S.dataset.sdBound="1",S.addEventListener("click",function(_){let V=_.target.closest("[data-sd-ann-del]");if(V){_.stopPropagation(),y(V.dataset.sdAnnDel);return}let R=_.target.closest("[data-sd-ann-marker]");if(R){_.stopPropagation(),p.activeAnnId=R.dataset.sdAnnMarker,c();let q=document.querySelector(`[data-sd-ann-row="${p.activeAnnId}"]`);q&&q.scrollIntoView&&q.scrollIntoView({block:"nearest",behavior:"smooth"});return}let j=_.target.closest("[data-sd-ann-row]");if(j){p.activeAnnId=j.dataset.sdAnnRow,c();return}if(_.target.closest("[data-sd-timeline-inner]")){a(_);return}let K=_.target.closest("[data-sd-action]");if(K){_.preventDefault(),i(K.dataset.sdAction,K);return}let M=_.target.closest("[data-sd-filter]");M&&(p.msgFilter=M.dataset.sdFilter,S.querySelectorAll("[data-sd-filter]").forEach(function(q){q.classList.toggle("is-active",q===M)}),r())}),S.addEventListener("input",function(_){let V=_.target.closest("[data-sd-search]");V&&(p.msgQuery=V.value||"",r())}),S.addEventListener("mousemove",function(_){_.target.closest("[data-sd-timeline-inner]")&&s(_)}),S.addEventListener("mouseleave",function(_){_.target.closest&&_.target.closest("[data-sd-timeline-inner]")&&n()},!0)),p.sessionId=L(),p.sessionId?h(p.sessionId):k(ServerI18n.t("sessionDetailErrNoSessionSelected")),T||(T=!0,window.addEventListener("hashchange",f))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&x()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let S=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(m)&&S.indexOf("/session-detail")!==-1&&x(),window.addEventListener("admin-route-changed",function(_){(_&&_.detail&&_.detail.route)==="session-detail"&&x()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&x()})})})()});var fn=Se(()=>{(function(){"use strict";let m="sec-search-overview";var v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(e){return String(e).replace(/[&<>"']/g,function(r){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[r]})},p=20,T={query:"",scope:"session",blockedOnly:!1,who:"",shown:p,results:[],total:0,loading:!1,searched:!1},F=0;function L(){return'<div id="'+m+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+v(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+v(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+v(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+v(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+v(ServerI18n.t("searchWhoAria"))+'"><option value="">'+v(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+v(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+v(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function G(e){if(!e)return 200;for(var r=0,c=0;c<Math.min(e.length,6);c++)r=r*31+e.charCodeAt(c)&65535;return r%360}function B(e,r){if(!r||!e)return v(e||"");var c=v(e),l=v(r);try{var d=new RegExp("("+l.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return c.replace(d,'<mark class="admin-search-hit">$1</mark>')}catch{return c}}function P(e){if(!e)return"\u2014";try{var r=new Date(e);return r.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return e}}function N(){var e=T.results;return T.blockedOnly&&(e=e.filter(function(r){return(r.status||"shown")==="blocked"})),T.who&&(e=e.filter(function(r){return(r.nickname||"")===T.who})),e}function C(){var e=document.getElementById("admin-search-count");if(e){if(!T.searched||!T.query.trim()){e.textContent="";return}e.textContent=ServerI18n.t("searchResultCount",{n:N().length})}}function I(){var e=document.querySelector("[data-search-who]");if(e){var r=[];T.results.forEach(function(l){var d=(l.nickname||"").trim();d&&r.indexOf(d)===-1&&r.push(d)}),r.sort();var c=T.who;e.innerHTML='<option value="">'+v(ServerI18n.t("searchWhoAnyone"))+"</option>"+r.map(function(l){return'<option value="'+v(l)+'"'+(l===c?" selected":"")+">"+v(l)+"</option>"}).join("")}}function h(){var e=document.getElementById("admin-search-results"),r=document.getElementById("admin-search-empty-state"),c=document.getElementById("admin-search-export-btn");if(e){e.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(a){a.remove()});var l=function(a){r&&(r.style.display="block",r.textContent=a),c&&(c.hidden=!0)};if(T.loading)return l(ServerI18n.t("searchSearching"));if(!T.searched)return l(ServerI18n.t("searchPromptStart"));var d=N();if(d.length===0)return l(ServerI18n.t("searchNoMatch"));r&&(r.style.display="none"),c&&(c.hidden=!1);var y=Math.min(d.length,T.shown),s=document.createDocumentFragment();if(d.slice(0,y).forEach(function(a){var t=document.createElement("div");t.className="admin-search-row",t.innerHTML='<span class="admin-search-row__ts">'+v(P(a.timestamp))+'</span><span class="admin-search-row__text">'+B(a.text||"",T.query)+'</span><span class="admin-search-row__nick">'+v((a.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+v(ServerI18n.t("deliveryStatus_"+(a.status||"shown")))+(a.delivery_reason?"<br>"+v(ServerI18n.t("deliveryReason_"+a.delivery_reason)):"")+"</span></span>",s.appendChild(t)}),e.appendChild(s),d.length>y){var n=document.createElement("button");n.type="button",n.className="admin-search-more",n.dataset.searchMore="1",n.textContent=ServerI18n.t("searchMoreLeft",{n:d.length-y}),e.appendChild(n)}}}function $(){C(),I(),h()}async function w(){var e=T.query.trim();if(!e){T.loading=!1,T.searched=!1,T.results=[],T.total=0,$();return}T.loading=!0,$();try{var r="/admin/search?q="+encodeURIComponent(e);if(T.scope==="session"){var c=await D();c&&(r+="&since="+encodeURIComponent(c))}var l=Date.now(),d=await fetch(r,{credentials:"same-origin"}),y=Date.now()-l;if(!d.ok)throw new Error("HTTP "+d.status);var s=await d.json();T.results=Array.isArray(s.results)?s.results:[],T.total=typeof s.total=="number"?s.total:T.results.length,T.shown=p}catch(n){console.error("[admin-search] fetch error:",n),T.results=[],T.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:n.message||""}),!1)}finally{T.loading=!1,T.searched=!0,$()}}var A=null;async function D(){if(A!==null)return A;try{var e=await fetch("/admin/session/current",{credentials:"same-origin"});if(e.ok){var r=await e.json();if(r.status==="live"&&r.started_at)return A=new Date(r.started_at*1e3).toISOString(),A}}catch{}return A="",""}function W(){clearTimeout(F),F=setTimeout(w,300)}function k(){if(T.results.length){var e=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];T.results.forEach(function(d){var y=[d.nickname||"",d.fingerprint||"",d.timestamp||"",d.status||"",d.text||"",d.delivery_reason||""].map(function(s){return'"'+window.AdminUtils.csvSafeText(s).replace(/"/g,'""')+'"'});e.push(y.join(","))});var r=new Blob(["\uFEFF"+e.join(`
`)],{type:"text/csv;charset=utf-8"}),c=URL.createObjectURL(r),l=document.createElement("a");l.href=c,l.download="danmu-search-"+(T.query||"export")+".csv",document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(c)}}function g(){var e=document.getElementById(m);if(e){var r=document.getElementById("admin-search-input");r&&(r.addEventListener("input",function(){T.query=r.value,W()}),r.addEventListener("keydown",function(l){l.key==="Enter"&&(clearTimeout(F),T.query=r.value,w())})),e.addEventListener("click",function(l){var d=l.target.closest("[data-search-scope]");if(d){T.scope=d.dataset.searchScope,e.querySelectorAll("[data-search-scope]").forEach(function(s){s.classList.toggle("is-active",s===d)}),T.query.trim()&&W();return}var y=l.target.closest("[data-search-blocked]");if(y){T.blockedOnly=!T.blockedOnly,y.classList.toggle("is-active",T.blockedOnly),T.shown=p,$();return}if(l.target.closest("[data-search-more]")){T.shown+=p,h();return}}),e.addEventListener("change",function(l){var d=l.target.closest("[data-search-who]");d&&(T.who=d.value||"",T.shown=p,$())});var c=document.getElementById("admin-search-export-btn");c&&c.addEventListener("click",k)}}function u(){var e=document.querySelector(".admin-dash-grid"),r=document.getElementById(m);if(!(!e||!r)){var c=e.dataset.activeLeaf||"dashboard";r.style.display=c==="search"?"":"none"}}function b(){var e=document.getElementById("settings-grid");!e||document.getElementById(m)||(e.insertAdjacentHTML("beforeend",L()),g(),u())}function o(){if(window.DANMU_CONFIG?.session?.logged_in){var e=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&b(),u()});e.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",u),document.addEventListener("admin-panel-rendered",function(){b(),u()}),b()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var vn=Se(()=>{(function(){"use strict";let m="sec-api-tokens-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},p=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],T=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],F={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function L(a){if(!a)return"\u2014";try{let t=new Date(a);if(isNaN(t.getTime()))return String(a);let i=f=>String(f).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())}`}catch{return String(a)}}function G(a){if(!a)return null;try{let t=new Date(a);if(isNaN(t.getTime()))return null;let i=f=>String(f).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())} ${i(t.getHours())}:${i(t.getMinutes())}`}catch{return null}}function B(a){let t=Number(a);return isNaN(t)?"0":t.toLocaleString()}function P(a){if(!a||a.enabled===!1)return"inactive";if(!a.expires_at)return"active";try{let t=new Date(a.expires_at).getTime(),i=Date.now();if(t<i)return"expired";if(t-i<168*3600*1e3)return"expiring"}catch{}return"active"}function N(a){if(!a)return 1/0;try{return Math.floor((Date.now()-new Date(a).getTime())/864e5)}catch{return 1/0}}function C(a){return!a||!a.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':a.map(function(t){let i="admin-ui-pill admin-at-scope-badge";return t==="admin:*"?i+=" is-danger":t.startsWith("fire:")?i+=" is-warn":t.startsWith("read:stats")?i+=" is-cyan":i+=" is-success",`<span class="${i}">${v(t)}</span>`}).join(" ")}function I(a){let t="admin-ui-dot admin-at-dot";return a==="active"?t+=" is-success":a==="expiring"?t+=" is-warn":a==="expired"?t+=" is-danger":t+=" is-muted",`<span class="${t}" aria-hidden="true"></span>`}function h(){let a=p.map(function(i){let f=i.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",E=`admin-ui-pill admin-at-scope-badge is-${i.badge==="red"?"danger":i.badge==="amber"?"warn":i.badge==="green"?"success":i.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${i.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${i.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${v(i.id)}"
          >
          <span class="${E}">${v(i.badgeTxt)}</span>
          <span class="admin-at-scope-label">${v(ServerI18n.t(i.labelKey))}</span>
          ${f}
        </label>
      `}).join(""),t=T.map(function(i){let f=i.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${i.days!==null?String(i.days):"null"}" ${f} class="sr-only">
          <span>${v(ServerI18n.t(i.labelKey))}</span>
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
    `}async function $(){W(!0);try{let a=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!a.ok)throw new Error(`HTTP ${a.status}`);let t=await a.json();F.tokens=t.tokens||t||[],g()}catch(a){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:a.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{W(!1)}}async function w(a){F.creating=!0,k(!0),r();try{let t=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(!t.ok){let x=await t.json().catch(()=>({}));throw new Error(x.error||x.message||`HTTP ${t.status}`)}let i=await t.json(),f=i.token||i.raw_token||i.access_token||null;F.newTokenRaw=f,u(f),o(),await $(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(t){e(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:t.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:t.message||""}),!1)}finally{F.creating=!1,k(!1)}}async function A(a,t){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${v(t||a)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let f=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(a)}`,{method:"DELETE"});if(!f.ok){let x=await f.json().catch(()=>({}));throw new Error(x.error||x.message||`HTTP ${f.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await $()}catch(f){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:f.message||""}),!1)}}async function D(a,t){try{let i=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(a)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:t})});if(!i.ok){let f=await i.json().catch(()=>({}));throw new Error(f.error||f.message||`HTTP ${i.status}`)}window.showToast&&window.showToast(t?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await $()}catch(i){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:i.message||""}),!1)}}function W(a){let t=document.querySelector("[data-at-list-loading]");t&&(t.hidden=!a)}function k(a){let t=document.getElementById("adminAtSubmitBtn");t&&(t.disabled=a,t.textContent=a?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function g(){let a=F.tokens,t=document.querySelector("[data-at-empty]"),i=document.querySelector("[data-at-table-wrap]"),f=document.querySelector("[data-at-tbody]");if(!(!t||!i||!f)){if(!a||a.length===0){if(!t.firstElementChild&&window.AdminEmpty){let x=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});x.dataset.emptyKind="api-tokens",t.appendChild(x)}t.hidden=!1,i.hidden=!0;return}t.hidden=!0,i.hidden=!1,f.innerHTML=a.map(function(x){let E=P(x),S=I(E),_=x.scopes||x.scope||[],V=Array.isArray(_)?_:String(_).split(",").map(q=>q.trim()).filter(Boolean),j=N(x.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",O=E==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",K=E==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",M=x.last_used_at?`${G(x.last_used_at)||L(x.last_used_at)}<br><span class="admin-at-ip">${v(x.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${v(x.id||x.token_id||"")}">
          <td class="admin-at-td-label">
            ${S}
            <span class="admin-at-label-text">${v(x.label||x.name||"\u2014")}</span>
            ${j}${O}${K}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${v(x.prefix||x.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${C(V)}</div>
          </td>
          <td class="admin-at-td-used">${M}</td>
          <td class="admin-at-td-usage">${B(x.usage_count||x.use_count)}</td>
          <td class="admin-at-td-created">${L(x.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${v(x.id||x.token_id||"")}"
              data-token-enabled="${x.enabled===!1?"0":"1"}"
              title="${x.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${x.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${v(x.id||x.token_id||"")}"
              data-token-label="${v(x.label||x.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function u(a){let t=document.getElementById("adminAtSuccessBanner"),i=document.getElementById("adminAtTokenDisplay"),f=document.getElementById("adminAtCreateForm");t&&(t.hidden=!1),i&&a&&(i.value=a),f&&(f.style.opacity="0.5"),t&&t.scrollIntoView({behavior:"smooth",block:"nearest"})}function b(){let a=document.getElementById("adminAtSuccessBanner"),t=document.getElementById("adminAtCreateForm");a&&(a.hidden=!0),t&&(t.style.opacity=""),F.newTokenRaw=null}function o(){let a=document.getElementById("adminAtCreateForm");a&&a.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(f){f.classList.remove("is-active")});let t=document.querySelector("input[name='adminAtExpiry'][value='90']");if(t){t.checked=!0;let f=t.closest(".admin-at-expiry-btn");f&&f.classList.add("is-active")}let i=document.getElementById("adminAtAdminWarn");i&&(i.hidden=!0),r()}function e(a){let t=document.getElementById("adminAtFormError");t&&(t.hidden=!1,t.textContent=a)}function r(){let a=document.getElementById("adminAtFormError");a&&(a.hidden=!0,a.textContent="")}function c(){let a=document.getElementById("adminAtLabel"),t=a?a.value.trim():"",i=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(S){i.push(S.value)});let f=document.querySelector("input[name='adminAtExpiry']:checked"),x=f?f.value:"90",E=x==="null"?null:parseInt(x,10);return{label:t,scopes:i,expiry_days:E}}function l(a){return a.label?a.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!a.scopes||a.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function d(a){if(a.preventDefault(),F.creating)return;r();let t=c(),i=l(t);if(i){e(i);return}w(t)}function y(){let a=F.newTokenRaw;if(!a)return;let t=document.getElementById("adminAtCopyBtn");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(a).then(function(){t&&(t.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){t.textContent=ServerI18n.t("apiTokensCopyBtn")},2500)),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCopied"),!0)}).catch(function(){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCopyFailed"),!1)});else{let i=document.getElementById("adminAtTokenDisplay");i&&(i.select(),document.execCommand("copy")),t&&(t.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){t.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))}}function s(){let a=document.getElementById(m);if(!a)return;a.addEventListener("click",function(x){let E=x.target.closest("[data-at-action]");if(E){let _=E.dataset.atAction;if(_==="revoke"){let V=E.dataset.tokenId,R=E.dataset.tokenLabel;A(V,R)}else if(_==="toggle"){let V=E.dataset.tokenId,R=E.dataset.tokenEnabled==="1";D(V,!R)}else _==="copy-token"&&y();return}let S=x.target.closest(".admin-at-expiry-btn");S&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(_){_.classList.remove("is-active")}),S.classList.add("is-active"))});let t=document.getElementById("adminAtScope_admin__");t&&t.addEventListener("change",function(){let x=document.getElementById("adminAtAdminWarn");x&&(x.hidden=!t.checked)});let i=document.getElementById("adminAtCreateForm");i&&i.addEventListener("submit",d);let f=document.querySelector("input[name='adminAtExpiry'][value='90']");if(f){let x=f.closest(".admin-at-expiry-btn");x&&x.classList.add("is-active")}}function n(){let a=document.getElementById("settings-grid");if(!a||document.getElementById(m))return;a.insertAdjacentHTML("beforeend",h()),s();let t=document.getElementById(m);t.addEventListener("toggle",()=>{t.open&&$()})}document.addEventListener("admin-route-mount",({detail:a})=>{a.route==="system"&&a.leaf==="integrations"&&n()})})()});var hn=Se(()=>{(function(){"use strict";let m="sec-wcag-overview",v=window.AdminUtils&&window.AdminUtils.escapeHtml||function(o){return String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})};function p(o){let e=o.replace(/^#/,""),r=e.length===3?e.split("").map(function(c){return c+c}).join(""):e;return[parseInt(r.slice(0,2),16)/255,parseInt(r.slice(2,4),16)/255,parseInt(r.slice(4,6),16)/255]}function T(o){return o<=.04045?o/12.92:Math.pow((o+.055)/1.055,2.4)}function F(o){let e=p(o);return .2126*T(e[0])+.7152*T(e[1])+.0722*T(e[2])}function L(o,e){let r=F(o),c=F(e),l=Math.max(r,c),d=Math.min(r,c);return(l+.05)/(d+.05)}function G(o){return o>=7?"AAA":o>=4.5?"AA":o>=3?"AA-large":"fail"}function B(o,e){let r=F(e),c=[],l=p(o);for(let d=.05;d<=.6&&c.length<3;d+=.05){let s="#"+l.map(function(a){return Math.min(1,a+d)}).map(function(a){return Math.round(a*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),n=L(s,e);n>=4.5&&c.push({hex:s,ratio:n})}return c}let P=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],N={fg:"#FB7185",bg:"#000000"},C="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",I={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function h(){let o=P.filter(function(c){return G(L(c.fg,c.bg))!=="fail"}).length,e=P.length-o,r=Math.round(o/P.length*100);return`
      <div id="${m}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${$("PASS AA+",o,ServerI18n.t("wcagStatPassLabel"))}
              ${$("BELOW AA",e,ServerI18n.t("wcagStatFailLabel"))}
              ${$("PAIRS",P.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${$("PASS RATE",r+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:r})}">
                <div class="admin-wcag-meter-fill" style="width:${r}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${C}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${P.map(function(c,l){return w(c,l)}).join("")}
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
      </div>`}function $(o,e,r){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${v(String(e))}</span>
        <span class="hud-stat-tile-label">${v(r)}</span>
      </div>`}function w(o,e){let r=L(o.fg,o.bg),c=G(r),l=I[c],d=ServerI18n.t(o.nameKey),y=l.labelKey?ServerI18n.t(l.labelKey):l.label,s=c==="fail"?ServerI18n.t("wcagWarnFail"):c==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${C}"
        data-wcag-pair-idx="${e}" role="button" tabindex="0"
        aria-label="${v(ServerI18n.t("wcagPairAriaLabel",{name:d,ratio:r.toFixed(2),level:y.slice(2)}))}">
        <span class="admin-wcag-pair-name">${v(d)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${v(o.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${v(o.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${v(o.fg)}">${v(o.fg)} / ${v(o.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${r.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${l.mod}">${y}</span>
        ${s?`<span class="admin-wcag-warn">\u26A0 ${s}</span>`:""}
      </div>`}function A(){let o=L(N.fg,N.bg),e=G(o),r=I[e],c=r.labelKey?ServerI18n.t(r.labelKey):r.label,l=B(N.fg,N.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${D(ServerI18n.t("wcagForegroundLabel"),N.fg,"fg")}
        ${D(ServerI18n.t("wcagBackgroundLabel"),N.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${v(N.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${v(N.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${v(N.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${v(N.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${o.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${r.mod}">${c}</span>
      </div>

      <div class="admin-wcag-levels">
        ${W(ServerI18n.t("wcagCheckAANormal"),o>=4.5)}
        ${W(ServerI18n.t("wcagCheckAALarge"),o>=3)}
        ${W(ServerI18n.t("wcagCheckAAANormal"),o>=7)}
        ${W(ServerI18n.t("wcagCheckAAALarge"),o>=4.5)}
      </div>

      ${l.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${l.map(function(d){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${v(d.hex)}"
                title="${v(ServerI18n.t("wcagSuggApplyTitle",{ratio:d.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${v(N.bg)};color:${v(d.hex)}">${v(d.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${d.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function D(o,e,r){let c="wcag-tester-"+r;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${c}">${v(o)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${v(e)}"></span>
          <input type="text" id="${c}" class="admin-ui-input" data-wcag-tester-${r}
            aria-label="${v(ServerI18n.t("wcagHexAria",{label:o}))}"
            value="${v(e)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function W(o,e){return`<div class="admin-wcag-level ${e?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${e?"\u2713":"\u2717"}</span>
      <span>${v(o)}</span>
    </div>`}function k(){let o=document.getElementById(m);o&&(o.addEventListener("click",function(e){let r=e.target.closest("[data-wcag-pair-idx]");if(r){g(r);return}let c=e.target.closest("[data-wcag-sugg]");c&&(N.fg=c.dataset.wcagSugg,u())}),o.addEventListener("keydown",function(e){if(e.key!=="Enter"&&e.key!==" "&&e.key!=="Spacebar")return;let r=e.target.closest("[data-wcag-pair-idx]");r&&(e.preventDefault(),g(r))}),o.addEventListener("input",function(e){let r=e.target.closest("[data-wcag-tester-fg]"),c=e.target.closest("[data-wcag-tester-bg]");r&&/^#[0-9A-Fa-f]{6}$/.test(r.value)&&(N.fg=r.value.toUpperCase(),u()),c&&/^#[0-9A-Fa-f]{6}$/.test(c.value)&&(N.bg=c.value.toUpperCase(),u())}))}function g(o){let e=P[parseInt(o.dataset.wcagPairIdx,10)];e&&(N.fg=e.fg,N.bg=e.bg,u())}function u(){let o=document.querySelector("[data-wcag-tester]");o&&(o.innerHTML=A())}function b(){let o=document.getElementById("settings-grid");!o||document.getElementById(m)||(o.insertAdjacentHTML("beforeend",h()),k())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(m)&&b()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(m)&&b()})})()});var gn=Se(()=>{(function(){"use strict";let m="danmu.onboarding.done",v="admin-onboarding-root",F=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],L=0,G=!1,B=null;window.AdminOnboarding={start:h,isDone:function(){try{return!!localStorage.getItem(m)}catch{return!1}},reset:function(){try{localStorage.removeItem(m)}catch{}}};let P=new Set(["live","dashboard"]);function N(){if(G||window.AdminOnboarding.isDone()||!P.has(C()))return;let o=()=>!!document.querySelector(".admin-session-banner-live");o()||setTimeout(()=>{if(G||window.AdminOnboarding.isDone()||o()||!P.has(C())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let e=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(e).some(r=>r.getClientRects().length)||h()},1200)}function C(){let o=document.querySelector(".admin-dash-grid");return o&&o.dataset.activeRoute||"live"}function I(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&h()}function h(){G||(B=document.activeElement,G=!0,L=0,W())}function $(o){if(!G)return;G=!1,document.body.removeEventListener("click",A),document.removeEventListener("keydown",D),window.removeEventListener("resize",k);let e=document.getElementById(v);if(e&&e.remove(),B?.isConnected&&B.focus({preventScroll:!0}),B=null,o)try{localStorage.setItem(m,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function w(){L<F.length-1?(L++,k()):$(!0)}function A(o){let e=o.target.closest("[data-ob-action]");e&&(o.stopPropagation(),e.dataset.obAction==="next"?w():e.dataset.obAction==="skip"&&$(!1))}function D(o){G&&o.key==="Escape"&&(o.preventDefault(),$(!1))}function W(){let o=document.getElementById(v);o&&o.remove();let e=document.createElement("div");e.id=v,e.className="admin-ob-root",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","false"),e.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(e),document.body.addEventListener("click",A),document.addEventListener("keydown",D),window.addEventListener("resize",k),k()}function k(){let o=document.getElementById(v);if(!o)return;let e=F[L],r=F.length,c=u(e.target),l=window.innerWidth,d=window.innerHeight,y=Math.min(360,l-32),s="";c?s='<div class="admin-ob-spot" style="left:'+(c.left-8)+"px;top:"+(c.top-8)+"px;width:"+(c.width+16)+"px;height:"+(c.height+16)+'px;"></div>':s='<div class="admin-ob-scrim"></div>';let n=(l-y)/2,a=d/2-110,t="none";if(c){let _=c.left+c.width/2;e.side==="top"?(n=_-y/2,a=c.top-16,t="bottom"):e.side==="right"?(n=c.right+16+8,a=c.top,t="left"):(n=_-y/2,a=c.bottom+16+8,t="top"),n=Math.max(16,Math.min(l-y-16,n))}let i=F.map(function(_,V){return'<span class="admin-ob-progress-item'+(V===L?" is-current":"")+'">'+(V+1)+" "+b(ServerI18n.t(_.labelKey))+"</span>"+(V<r-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),f=o.contains(document.activeElement)?document.activeElement.dataset.obAction:null;o.innerHTML=s+'<div class="admin-ob-bubble" data-arrow="'+t+'" style="left:'+n+"px;top:"+a+'px"><div class="admin-ob-count">'+(L+1)+" / "+r+'</div><div class="admin-ob-title">'+b(ServerI18n.t(e.titleKey))+'</div><div class="admin-ob-body">'+b(ServerI18n.t(e.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+b(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+b(ServerI18n.t(L===r-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+i+"</div></div>";let x=o.querySelector(".admin-ob-bubble");if(!x)return;x.querySelector(f==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),x.scrollHeight>d-32&&(x.style.maxHeight=d-32+"px",x.style.overflowY="auto");let S=x.offsetHeight;if(!c){x.style.top=Math.max(16,(d-S)/2)+"px";return}if(e.side==="top")x.style.top=Math.max(16,Math.min(d-16-S,c.top-16-8-S))+"px";else if(a+S>d-16){let _=c.top-16-8-S;_>=16?(x.style.top=_+"px",x.setAttribute("data-arrow","bottom")):(x.style.top=Math.max(16,d-S-16)+"px",x.setAttribute("data-arrow","none"))}g(x,c)}function g(o,e){let r=o.getAttribute("data-arrow");if(r==="none")return;let c=o.getBoundingClientRect(),l=r==="top"||r==="bottom",d=l?e.left+e.width/2-c.left:e.top+e.height/2-c.top,y=l?c.width:c.height,s=Math.max(16,Math.min(y-32,d-8));o.style.setProperty("--ob-arrow",s+"px")}function u(o){if(!o)return null;let e=document.querySelector(o);if(!e)return null;let r=e.getBoundingClientRect();return r.width<8||r.height<8||r.bottom<0||r.top>window.innerHeight?null:r}function b(o){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(o):o==null?"":String(o).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",I),I(),window.addEventListener("hashchange",function(){P.has(C())&&setTimeout(N,600)}),setTimeout(N,800))})})()});var En=Se(()=>{var is=Ie(nt()),ss=Ie(at()),os=Ie(it()),rs=Ie(st()),ls=Ie(ot()),ds=Ie(rt()),cs=Ie(lt()),us=Ie(dt()),ms=Ie(ct()),ps=Ie(ut()),fs=Ie(mt()),vs=Ie(pt()),hs=Ie(ft()),gs=Ie(vt()),bs=Ie(ht()),ys=Ie(gt()),ws=Ie(bt()),Ss=Ie(yt()),ks=Ie(wt()),Is=Ie(St()),Ts=Ie(kt()),_s=Ie(It()),Es=Ie(Tt()),$s=Ie(_t()),xs=Ie(Et()),Ls=Ie($t()),As=Ie(xt()),Cs=Ie(Lt()),Bs=Ie(At()),Fs=Ie(Ct()),Ds=Ie(Bt()),Ms=Ie(Ft()),Ns=Ie(Dt()),Ps=Ie(Mt()),Rs=Ie(Nt()),Os=Ie(Pt()),qs=Ie(Rt()),Hs=Ie(Ot()),js=Ie(qt()),Us=Ie(Ht()),Ks=Ie(jt()),Ws=Ie(Ut()),Gs=Ie(Kt()),Vs=Ie(Wt()),zs=Ie(Gt()),Js=Ie(Vt()),Ys=Ie(zt()),Qs=Ie(Jt()),Xs=Ie(Yt()),Zs=Ie(Qt()),eo=Ie(Xt()),to=Ie(Zt()),no=Ie(en()),ao=Ie(tn()),io=Ie(nn()),so=Ie(an()),oo=Ie(sn()),ro=Ie(on()),lo=Ie(rn()),co=Ie(ln()),uo=Ie(dn()),mo=Ie(cn()),po=Ie(un()),fo=Ie(mn()),vo=Ie(pn()),ho=Ie(fn()),go=Ie(vn()),bo=Ie(hn()),yo=Ie(gn())});En();})();
