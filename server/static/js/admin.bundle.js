/* AUTO-GENERATED — do NOT edit. Source: the <script> list in templates/admin.html
 * Regenerate: npm run build:admin-js  (see scripts/build-admin-bundle.mjs) */
(()=>{var kn=Object.create;var Ze=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var _n=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,En=Object.prototype.hasOwnProperty;var be=(u,g)=>()=>{try{return g||u((g={exports:{}}).exports,g),g.exports}catch(f){throw g=0,f}};var $n=(u,g,f,T)=>{if(g&&typeof g=="object"||typeof g=="function")for(let F of _n(g))!En.call(u,F)&&F!==f&&Ze(u,F,{get:()=>g[F],enumerable:!(T=In(g,F))||T.enumerable});return u};var ye=(u,g,f)=>(f=u!=null?kn(Tn(u)):{},$n(g||!u||!u.__esModule?Ze(f,"default",{value:u,enumerable:!0}):f,u));var et=be(()=>{(function(){"use strict";var u=4,g=2500,f=3e3,T=Object.create(null);function F(){return Date.now()}function P(S,$){return($?"ok:":"err:")+S}function R(S,$){return"var("+S+", "+$+")"}function x(S){return S?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>'}function D(S){for(var $=Array.prototype.slice.call(S.children);$.length>u;){var M=$.shift();M&&M.parentNode&&M.parentNode.removeChild(M)}}function L(S,$){S.remaining=$,S.startedAt=F(),S.timer=setTimeout(function(){v(S)},$)}function _(S){S.timer&&(clearTimeout(S.timer),S.timer=null,S.remaining=Math.max(600,S.remaining-(F()-S.startedAt)))}function k(S){S.timer||!S.el.parentNode||L(S,S.remaining)}function v(S){clearTimeout(S.timer),S.timer=null,S.key&&T[S.key]===S&&delete T[S.key];var $=S.el;!$||!$.parentNode||($.style.opacity="0",$.style.transform="translateX(8px)",setTimeout(function(){$.parentNode&&$.parentNode.removeChild($)},180))}function B(S,$){var M=document.getElementById("toast-container");if(M){$=$!==!1;var j=P(String(S),$),E=T[j];if(E&&E.el.parentNode&&F()-E.startedAt<g){E.count+=1,E.countEl&&(E.countEl.textContent="\xD7"+E.count,E.countEl.hidden=!1),_(E),k(E);return}var p=$?R("--color-ink-success","#639922"):R("--color-ink-error","#e24b4a"),o=R("--color-surface","#ffffff"),h=R("--color-text-primary","#1a1a1a"),c=R("--color-border-soft","rgba(0,0,0,.12)"),a=document.createElement("div");a.style.cssText=["display:flex","align-items:center","gap:10px","min-width:220px","max-width:340px","padding:10px 12px","background:"+o,"color:"+h,"border:1px solid "+c,"border-left:3px solid "+p,"border-radius:10px","box-shadow:0 8px 24px rgba(0,0,0,.18)","font-size:13px","line-height:1.45","opacity:0","transform:translateX(8px)","transition:opacity 180ms ease-out, transform 180ms ease-out","pointer-events:auto"].join(";");var i=document.createElement("span");i.style.cssText="display:inline-flex;color:"+p+";flex:0 0 auto",i.innerHTML=x($);var d=document.createElement("span");d.style.cssText="flex:1 1 auto;min-width:0;overflow-wrap:anywhere",d.textContent=S;var r=document.createElement("span");r.hidden=!0,r.style.cssText="flex:0 0 auto;font-variant-numeric:tabular-nums;font-size:12px;opacity:.65",a.appendChild(i),a.appendChild(d),a.appendChild(r),M.appendChild(a),D(M),requestAnimationFrame(function(){a.style.opacity="1",a.style.transform="translateX(0)"});var m={key:j,el:a,countEl:r,count:1,timer:null,remaining:f,startedAt:F()};T[j]=m,L(m,f),a.addEventListener("mouseenter",function(){_(m)}),a.addEventListener("mouseleave",function(){k(m)}),a.addEventListener("focusin",function(){_(m)}),a.addEventListener("focusout",function(){k(m)})}}window.showToast=B})()});var tt=be(()=>{(function(){"use strict";var u="admin-details-open-state";function g(){try{return JSON.parse(localStorage.getItem(u))||{}}catch{return{}}}function f(E){try{localStorage.setItem(u,JSON.stringify(E))}catch{}}var T={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function F(E){return E==null?"":String(E).replace(/[&<>"']/g,function(p){return T[p]})}function P(){var E=document.querySelector("script[nonce]");return E&&E.nonce||""}function R(E,p){var o=P();return"<style"+(E?' id="'+F(E)+'"':"")+(o?' nonce="'+F(o)+'"':"")+">"+(p||"")+"</style>"}var x='<svg class="admin-icon-close" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:middle" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',D=[],L=null;function _(E){if(!E)return!1;for(var p=E,o=null;p&&p!==document.documentElement;o=p,p=p.parentElement)if(p.style&&p.style.display==="none"||p.tagName==="DETAILS"&&!p.open&&!(o&&o.tagName==="SUMMARY"))return!1;return!!(E.offsetParent||E.getClientRects().length)}function k(){var E=document.hidden;D.forEach(function(p){var o=typeof p.el=="function"?p.el():p.el,h=!E&&_(o);if(h&&!p.timer){if(p.immediate!==!1)try{p.tick()}catch{}p.timer=setInterval(p.tick,p.intervalMs)}else!h&&p.timer&&(clearInterval(p.timer),p.timer=0)})}function v(E){var p={el:E.el,intervalMs:E.intervalMs,tick:E.tick,immediate:E.immediate,timer:0};return D.push(p),L||(L=new MutationObserver(function(){k()}),L.observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style","class","hidden","open"]}),window.addEventListener("hashchange",k),document.addEventListener("visibilitychange",k),document.addEventListener("admin-panel-rendered",k)),k(),function(){p.timer&&clearInterval(p.timer);var h=D.indexOf(p);h!==-1&&D.splice(h,1)}}function B(E){let p=document.createElement("textarea");p.value=E,p.setAttribute("readonly",""),p.style.position="fixed",p.style.opacity="0",document.body.appendChild(p),p.select();let o=!1;try{o=!!document.execCommand("copy")}catch{o=!1}return document.body.removeChild(p),o}function S(E,p){let o=a=>window.ServerI18n?window.ServerI18n.t(a):a,h=a=>(window.showToast&&window.showToast(a?p||o("sohCopied"):o("sohCopyFailed"),a),a);if(!E)return Promise.resolve(h(!1));let c=navigator.clipboard;return c&&typeof c.writeText=="function"?c.writeText(E).then(()=>h(!0),()=>h(B(E))):Promise.resolve(h(B(E)))}let $=/^[=+\-@\t\r\n]/;function M(E){let p=E==null?"":String(E);return typeof E=="string"&&$.test(p)?"'"+p:p}function j(E){let p=M(E);return/[",\r\n]/.test(p)?'"'+p.replace(/"/g,'""')+'"':p}window.AdminUtils={csvCell:j,csvSafeText:M,copyText:S,DETAILS_STATE_KEY:u,loadDetailsState:g,saveDetailsState:f,escapeHtml:F,cspNonce:P,styleTag:R,closeIcon:x,pollWhileVisible:v}})()});var nt=be(()=>{(function(u){"use strict";let g={moderation:{defaultTab:"blacklist",tabs:[{slug:"queue",labelKey:"tabModQueue",en:"QUEUE",section:"sec-modqueue"},{slug:"blacklist",labelKey:"tabModBlockedWords",en:"WORDS",section:"sec-blacklist"},{slug:"bans",labelKey:"tabModBlockedViewers",en:"VIEWERS",sections:["sec-modbans-overview","sec-fingerprints"]},{slug:"ratelimit",labelKey:"tabModSendLimits",en:"LIMITS",section:"sec-ratelimit"}]},assets:{defaultTab:"emojis",tabs:[{slug:"emojis",labelKey:"tabAssetsEmojis",en:"EMOJIS",section:"sec-emojis"},{slug:"stickers",labelKey:"tabAssetsStickers",en:"STICKERS",section:"sec-stickers"},{slug:"fonts",labelKey:"tabAssetsFonts",en:"FONTS",section:"sec-fonts"},{slug:"sounds",labelKey:"tabAssetsSounds",en:"SOUNDS",section:"sec-sounds"}]},system:{defaultTab:"overview",tabs:[{slug:"overview",labelKey:"tabSystemOverview",en:"OVERVIEW",section:"sec-system-overview"},{slug:"security",labelKey:"tabSystemSecurity",en:"SECURITY",section:"admin-security-v2-page"},{slug:"backup",labelKey:"adminNavBackup",sections:["admin-backup-v2-page","sec-timeline-export"]},{slug:"integrations",labelKey:"adminNavIntegrations",sections:["sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler"],folds:{webhooks:"sec-webhooks",plugins:"sec-plugins","api-tokens":"sec-api-tokens-overview",scheduler:"sec-scheduler"}},{slug:"firetoken",label:"Fire Token",en:"FIRETOKEN",section:"sec-firetoken-overview"},{slug:"wcag",labelKey:"tabSystemWcag",en:"WCAG",section:"sec-wcag-overview"},{slug:"about",labelKey:"tabSystemAbout",en:"ABOUT",section:"sec-about-overview"}]},history:{defaultTab:"sessions",tabs:[{slug:"sessions",labelKey:"tabHistorySessions",en:"SESSIONS",section:"sec-sessions-overview"},{slug:"audience",labelKey:"tabHistoryAudience",en:"AUDIENCE",section:"sec-audience-overview"},{slug:"search",labelKey:"tabHistorySearch",en:"SEARCH",section:"sec-search-overview"},{slug:"audit",labelKey:"tabHistoryAudit",en:"AUDIT",section:"sec-audit-overview"}]}};function f(B){return Array.isArray(B.sections)?B.sections:B.section?[B.section]:[]}function T(B){return!!g[B]}function F(B){return g[B]||null}let P={moderation:{filters:"blacklist",fingerprints:"bans"}},R={viewer:{themes:"sec-themes",defaults:"sec-viewer-config-defaults",fields:"sec-viewer-config-defaults",page:"sec-viewer-theme",limits:"sec-viewer-config-limits"}};function x(B,S){if(!S)return null;let $=R[B]&&R[B][S];if($)return{tab:null,section:$};let M=g[B];if(!M)return null;let j=M.tabs.find(E=>E.folds&&E.folds[S]);return j?{tab:j.slug,section:j.folds[S]}:null}function D(B,S){let $=g[B];if(!$)return null;let M=o=>$.tabs.some(h=>h.slug===o),j=x(B,S);if(j)return j.tab;let E=P[B]?.[S];if(E&&M(E))return E;if(S&&M(S))return S;let p=u.AdminRouter?.tabMemory?.get?.(B);return p&&M(p)?p:$.defaultTab}function L(B,S,$){let M=g[B];if(!M)return null;let j=document.createElement("div");return j.className="admin-tabs-strip",j.dataset.nav=B,j.setAttribute("role","tablist"),j.setAttribute("aria-label",B+" tabs"),M.tabs.forEach(E=>{let p=document.createElement("button");p.type="button",p.className="admin-tabs-btn"+(E.slug===S?" is-active":""),p.dataset.nav=B,p.dataset.tab=E.slug,p.tabIndex=E.slug===S?0:-1,p.setAttribute("role","tab"),p.setAttribute("aria-selected",E.slug===S?"true":"false");let o=document.createElement("span");o.className="admin-tabs-btn-label",o.textContent=E.labelKey?ServerI18n.t(E.labelKey):E.label,p.appendChild(o);let h=document.createElement("span");h.className="admin-tabs-btn-count",h.dataset.tabCount=E.slug,h.textContent=_[B]&&_[B][E.slug]?_[B][E.slug]:"",p.appendChild(h),p.addEventListener("click",()=>{typeof $?.onSelect=="function"&&$.onSelect(E.slug)}),j.appendChild(p)}),j.addEventListener("keydown",E=>{let p=Array.from(j.querySelectorAll('[role="tab"]')),o=p.indexOf(E.target);if(o<0)return;let h={ArrowLeft:(o+p.length-1)%p.length,ArrowRight:(o+1)%p.length,Home:0,End:p.length-1}[E.key];Number.isInteger(h)&&(E.preventDefault(),p[h].click())}),j}let _={};function k(B,S,$){if(!g[B])return;_[B]=_[B]||{},_[B][S]=$==null?"":String($);let M=document.querySelector('.admin-tabs-strip[data-nav="'+B+'"] [data-tab-count="'+S+'"]');M&&(M.textContent=_[B][S])}function v(B,S,$){let M=g[B];!M||!$||M.tabs.forEach(j=>{let E=j.slug===S,p=new Map;f(j).forEach(o=>{let h=$.querySelector("#"+o);if(!h)return;h.style.display=E?"":"none";let c=p.get(h.parentElement);E&&j.folds&&c&&c.nextElementSibling!==h&&c.after(h),p.set(h.parentElement,h)})})}u.AdminTabs={hasTabsFor:T,getConfig:F,foldFor:x,resolveActiveTab:D,renderTabStrip:L,applyTabSectionVisibility:v,setTabCount:k}})(window)});var at=be(()=>{(function(){"use strict";let u={live:{title:"\u63A7\u5236\u53F0",sections:["sec-live-feed"],showKpi:!0},viewer:{title:"\u5F48\u5E55\u6A23\u5F0F",sections:["sec-themes","sec-viewer-config-defaults","sec-viewer-theme","sec-viewer-config-limits"]},dashboard:{title:"\u63A7\u5236\u53F0",sections:[],showKpi:!0},history:{title:"\u7D00\u9304\u8207\u532F\u51FA",sections:["sec-sessions-overview","sec-search-overview","sec-audit-overview","sec-audience-overview"]},polls:{title:"\u6295\u7968",sections:["sec-polls"]},widgets:{title:"\u5C0F\u5DE5\u5177",sections:["sec-widgets"]},assets:{title:"\u7D20\u6750",sections:["sec-emojis","sec-stickers","sec-sounds","sec-fonts"]},moderation:{title:"\u5BE9\u6838",sections:["sec-modqueue","sec-modbans-overview","sec-blacklist","sec-ratelimit","sec-fingerprints"]},effects:{title:"\u52D5\u756B\u6548\u679C",sections:["sec-effects","sec-effects-mgmt"]},system:{title:"\u7CFB\u7D71",sections:["sec-system-overview","admin-security-v2-page","admin-backup-v2-page","sec-timeline-export","sec-extensions-overview","sec-webhooks","sec-plugins","sec-api-tokens-overview","sec-scheduler","sec-firetoken-overview","sec-wcag-overview","sec-about-overview"]},notifications:{title:"\u901A\u77E5",sections:[]},audience:{title:"\u89C0\u773E",sections:["sec-audience-overview"]},events:{title:"\u7CFB\u7D71\u4E8B\u4EF6",sections:["sec-events"]},about:{title:"\u95DC\u65BC",sections:["sec-about-overview"]},setup:{title:"\u8A2D\u5B9A\u7CBE\u9748",sections:[]},"poll-deepdive":{title:"\u6295\u7968\u6DF1\u5EA6\u5206\u6790",sections:["sec-poll-deepdive-overview"]},overlay:{title:"\u986F\u793A\u5C64",sections:["admin-broadcast-v2-page","sec-overlay-layout"]},sessions:{title:"\u5834\u6B21",sections:["sec-sessions-overview"]},"session-detail":{title:"\u5834\u6B21\u8A73\u60C5",sections:["sec-session-detail-overview"]},search:{title:"\u641C\u5C0B",sections:["sec-search-overview"]},wcag:{title:"WCAG \u5C0D\u6BD4\u5EA6",sections:["sec-wcag-overview"]},"onboarding-tour":{title:"\u65B0\u624B\u5C0E\u89BD",sections:[]}};window.ADMIN_ROUTES=u;let g=Object.create(null);Object.assign(g,{dashboard:"live",messages:"live",display:{nav:"viewer",tab:"defaults"},ratelimit:{nav:"moderation",tab:"ratelimit"},blacklist:{nav:"moderation",tab:"blacklist"},filters:{nav:"moderation",tab:"blacklist"},audit:{nav:"history",tab:"audit"},fonts:{nav:"assets",tab:"fonts"},webhooks:{nav:"system",tab:"webhooks"},plugins:{nav:"system",tab:"plugins"},"api-tokens":{nav:"system",tab:"api-tokens"},scheduler:{nav:"system",tab:"scheduler"},security:{nav:"system",tab:"security"},firetoken:{nav:"system",tab:"firetoken"}});let f=Object.create(null);Object.assign(f,{fingerprints:{nav:"moderation",tab:"fingerprints"},modqueue:{nav:"moderation",tab:"queue"},modbans:{nav:"moderation",tab:"bans"},broadcast:{nav:"overlay"},"viewer-config":{nav:"viewer"},automation:{nav:"system",tab:"scheduler"},appearance:{nav:"viewer",tab:"themes"},themes:{nav:"viewer",tab:"themes"},scheduler:{nav:"system",tab:"scheduler"},replay:{nav:"history",tab:"replay"},extensions:{nav:"system",tab:"integrations"},integrations:{nav:"system",tab:"integrations"},backup:{nav:"system",tab:"backup"},mobile:{nav:"system",tab:"system"}});let T={_key:D=>"admin:tab:"+D,get(D){try{return sessionStorage.getItem(this._key(D))||null}catch{return null}},set(D,L){try{L?sessionStorage.setItem(this._key(D),L):sessionStorage.removeItem(this._key(D))}catch{}}};function F(D){let L=(D||"").match(/^#\/([\w-]+)(?:\/([\w-]+))?/);if(!L)return null;let _=L[1],k=L[2]||null,v=null;if(!k){let M=g[_];typeof M=="string"?_=M:M&&typeof M=="object"&&(_=M.nav||_,v=M.tab||null)}let B=f[_],S=_,$=null;if(typeof B=="string"?S=B:B&&typeof B=="object"&&(S=B.nav||_,$=B.tab||null),L[1]!==S&&(F._warned||(F._warned=new Set),!F._warned.has(L[1]))){F._warned.add(L[1]);try{console.info("[admin] legacy route #/"+L[1]+" \u2192 #/"+S+(k||$||v?"/"+(k||$||v):"")+" \u2014 update your bookmark; redirects are scheduled for removal.")}catch{}}return{nav:S,tab:k||$||v,raw:_}}function P(D,L){return L?"#/"+D+"/"+L:"#/"+D}let R={system:{nav:"system",tab:"overview"},sessions:{nav:"history",tab:"sessions"},search:{nav:"history",tab:"search"},audit:{nav:"history",tab:"audit"},replay:{nav:"history",tab:"replay"},audience:{nav:"history",tab:"audience"}};function x(D,L,_){if(_=_||D,!u[D]){let $=g[D];if(typeof $=="string")D=$;else if($&&typeof $=="object")$.nav&&(D=$.nav),!L&&$.tab&&(L=$.tab);else{let M=f[D];typeof M=="string"?D=M:M&&typeof M=="object"&&(M.nav&&(D=M.nav),!L&&M.tab&&(L=M.tab))}}if(D==="system"&&L&&R[L]){let $=R[L];D=$.nav,L=$.tab||null,_=D}let k=u[D]?D:"live",v=window.AdminTabs,B=v?.hasTabsFor?.(k)?v.resolveActiveTab(k,L):null,S=v?.foldFor?v.foldFor(k,L):null;return{route:k,tab:B,rawName:_,fold:S?L:null,foldSection:S?S.section:null}}window.AdminRouter=window.AdminRouter||{},Object.assign(window.AdminRouter,{aliases:f,tabMemory:T,parseHash:F,buildHash:P,resolveRoute:x,resolve(D){let L=F(D);return L?x(L.nav,L.tab,D.match(/^#\/([\w-]+)/)[1]):null}})})()});var it=be(()=>{(function(){"use strict";let u=window.ADMIN_ROUTES,g=window.AdminRouter.parseHash,f=window.AdminRouter.buildHash,T=window.AdminRouter.resolveRoute,F=null,P=null,R={moderation:{containerId:"moderation-grid",orderedIds:["sec-live-feed","sec-modqueue","sec-modbans-overview","sec-blacklist","sec-polls","sec-security","sec-ws-auth"]},assets:{containerId:"assets-grid",orderedIds:["sec-emojis","sec-stickers","sec-sounds","sec-widgets"]}};function x(){Object.values(R).forEach(L=>{let _=document.getElementById(L.containerId);_&&L.orderedIds.forEach(k=>{let v=document.getElementById(k);v&&v.parentElement!==_&&_.appendChild(v)})})}function D(){let L=document.querySelector(".admin-dash-grid");if(!L)return;let _="dashboard",k=null;function v(t){return R.moderation.orderedIds.indexOf(t)!==-1?"moderation-grid":R.assets.orderedIds.indexOf(t)!==-1?"assets-grid":"settings-grid"}function B(){let t=L.querySelector("[data-route-title]")?.textContent?.trim().replace(/\s+/g," "),n=L.querySelector("[data-route-note]"),e=L.querySelector("[data-route-action]"),l=e?Array.prototype.slice.call(e.children):[],w=I=>I.querySelector(".admin-ui-page-actions")||l.find(N=>N._adminHomeHead===I)||null,A=(I,N)=>{e&&(l.forEach(K=>{K!==I&&(K._adminHomeHead?K._adminHomeHead.appendChild(K):K.remove())}),I&&I.parentNode!==e&&(I._adminHomeHead=N,e.appendChild(I)))};if(!t){A(null,null);return}let b=!!(window.AdminTabs&&window.AdminTabs.hasTabsFor&&window.AdminTabs.hasTabsFor(_)),C=Array.prototype.slice.call(L.querySelectorAll(".admin-ui-page-head"));C.forEach(I=>I.classList.remove("is-merged-into-topbar"));let O=(u[_]?.title||"").trim().replace(/\s+/g," "),Q=null,U=null,z=null;if(C.forEach(I=>{let N=I.querySelector(".admin-ui-page-title"),K=N&&N.textContent.trim().replace(/\s+/g," ");if(K&&(b||K===t||K===O)){if(I.offsetParent!==null){Q===null&&(Q=I.querySelector(".admin-ui-page-note")?.innerHTML||"");let G=w(I);G&&!U&&(U=G,z=I)}I.classList.add("is-merged-into-topbar")}}),A(U,z),n){let I=Q||"";n.innerHTML!==I&&(n.innerHTML=I),n.toggleAttribute("hidden",!Q)}}function S(){let t=u[_],n=new Set((t.sections||[]).map(v)),e=l=>Array.from(l.children).some(w=>getComputedStyle(w).display!=="none");L.querySelectorAll(".admin-route-sections").forEach(l=>{if(!n.has(l.id)){l.style.display="none";return}l.style.display="",l.style.display=e(l)?"":"none"})}let $=()=>{let t=u[_],n=new Set(t.sections);L.querySelectorAll('[id^="sec-"]').forEach(e=>{e.id&&(e.style.display=n.has(e.id)?"":"none")}),k&&window.AdminTabs?.hasTabsFor?.(_)&&window.AdminTabs.applyTabSectionVisibility(_,k,L),S(),B()},M=null,j=null;function E(){let t=j&&document.getElementById(j);!t||!t.getClientRects().length||(j=null,t.tagName==="DETAILS"&&(t.open=!0),t.scrollIntoView({block:"start"}))}function p(t){let n=window.location.hash||"",e=n.indexOf("?");if(e===-1)return"";let l=g(n);if(!l)return"";let w=n.match(/^#\/([\w-]+)/),A=T(l.nav,l.tab,w&&w[1]||l.raw);return A.route===t.route&&(A.tab||null)===(t.tab||null)&&(A.fold||null)===(t.fold||null)?n.slice(e):""}let o=(t,n,e)=>{let l=T(t,n,e);e=l.rawName,_=l.route,L.dataset.activeRoute=_;let w=l.tab,A=(l.fold?f(_,l.fold):e&&e!==_?"#/"+e:f(_,w))+p(l);if(window.location.hash!==A){try{history.replaceState(null,"",A)}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}let b=u[_],C=Array.from(L.querySelectorAll(".admin-dash-nav-row[data-route]")),O=e!==_?C.find(K=>K.dataset.route===e):null;C.forEach(K=>{let H=O?K===O:K.dataset.route===_;K.classList.toggle("is-active",H),K.setAttribute("aria-selected",H?"true":"false")});let Q=L.querySelector("[data-route-title]");var U=window.ServerI18n?window.ServerI18n.t.bind(window.ServerI18n):function(K){return K},z="adminRouteTitle_"+_,I=U(z);Q&&(Q.textContent=I!==z?I:b.title);let N=_==="dashboard"||_==="live";L.querySelectorAll('[data-route-view="dashboard"]').forEach(K=>{K.style.display=N?"":"none"}),k=w,w&&window.AdminRouter?.tabMemory?.set?.(_,w),L.dataset.activeLeaf=w||_,document.dispatchEvent(new CustomEvent("admin-route-mount",{detail:{route:_,leaf:w}})),$(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:_,leaf:w}})),S(),B(),h(_,w),l.fold!==M&&(M=l.fold,j=l.foldSection),E();try{history.replaceState(null,"",A)}catch{}};function h(t,n){let e=L.querySelector("[data-admin-tabs-host]");if(!e){let w=L.querySelector(".admin-dash-topbar");if(!w)return;e=document.createElement("div"),e.dataset.adminTabsHost="",w.insertAdjacentElement("afterend",e)}let l=e.contains(document.activeElement);if(e.innerHTML="",window.AdminTabs?.hasTabsFor?.(t)&&n){e.hidden=!1;let w=window.AdminTabs.renderTabStrip(t,n,{onSelect:A=>o(t,A)});if(w){e.appendChild(w);let A=w.querySelector('[aria-selected="true"]');if(A){l&&A.focus({preventScroll:!0});let b=A.getBoundingClientRect(),C=w.getBoundingClientRect();(b.right>C.right||b.left<C.left)&&(w.scrollLeft+=b.left-C.left-(C.width-b.width)/2)}}e.classList.remove("admin-tabs-host--accordion");return}e.classList.remove("admin-tabs-host--accordion"),e.hidden=!0}P&&window.removeEventListener("hashchange",P),P=()=>{if(!L.isConnected)return;let t=g(window.location.hash),n=(window.location.hash||"").match(/^#\/([\w-]+)/),e=n?n[1]:null;t&&o(t.nav,t.tab,e||t.raw)},window.addEventListener("hashchange",P),L.querySelectorAll("[data-route]").forEach(t=>{t.addEventListener("click",n=>{n.preventDefault(),o(t.dataset.route)})});let c=g(window.location.hash),a=(window.location.hash||"").match(/^#\/([\w-]+)/),i=a?a[1]:c?.raw||c?.nav||"live";o(c?.nav||"live",c?.tab||null,i),window._adminNavigateTo=()=>o(_,M||k);let d=!1,r=0,m=0;function y(){if(d)return;d=!0;let t=()=>{d&&(d=!1,r&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(r),clearTimeout(m),r=0,m=0,L.isConnected&&($(),document.dispatchEvent(new CustomEvent("admin-route-applied",{detail:{route:_,leaf:k}})),E()))};typeof requestAnimationFrame=="function"&&document.visibilityState!=="hidden"?(r=requestAnimationFrame(t),m=setTimeout(t,100)):m=setTimeout(t,0)}let s=L.querySelector(".admin-dash-main");s&&typeof MutationObserver=="function"&&(F?.disconnect(),F=new MutationObserver(t=>{let n=t.some(({target:e})=>e.matches(".admin-route-sections"));n&&x(),(n||t.some(({target:e})=>e.closest(".admin-ui-page-head")||e.parentElement?.matches(".admin-route-sections")))&&y()}),F.observe(s,{childList:!0,subtree:!0}),y())}window.addEventListener("beforeunload",()=>{F&&(F.disconnect(),F=null)}),Object.assign(window.AdminRouter,{init:D,syncSectionLayout:x})})()});var st=be(()=>{(function(u,g){"use strict";let f="data-quick-action-host",T="admin-quick-action-bar";function F(L){if(L?.host instanceof HTMLElement)return L.host;let _=g.querySelector(".admin-dash-main");if(!_)return g.body;let k=_.querySelector(`[${f}]`);if(!k){k=g.createElement("div"),k.setAttribute(f,"");let v=_.querySelector(".admin-dash-topbar"),S=_.querySelector("[data-admin-tabs-host]")||v;S&&S.parentNode?S.insertAdjacentElement("afterend",k):_.prepend(k)}return k}function P(L,_){typeof u.showToast=="function"&&u.showToast(L,_!==!1)}function R({label:L,undoLabel:_,onUndo:k,windowMs:v}){let B=F(),S=B.querySelector("."+T);S&&S.remove();let $=g.createElement("div");$.className=T,$.setAttribute("role","status"),$.setAttribute("aria-live","polite");let M=g.createElement("span");M.className=T+"-text",M.textContent="\u2713 "+L,$.appendChild(M);let j=g.createElement("button");j.type="button",j.className=T+"-undo",j.textContent="\u21B6 "+(_||ServerI18n.t("qaUndoLabel")),$.appendChild(j);let E=()=>{$.classList.add("is-leaving"),setTimeout(()=>$.remove(),200)},p=setTimeout(E,v||5e3);return j.addEventListener("click",async()=>{clearTimeout(p),j.disabled=!0,j.textContent=ServerI18n.t("qaUndoing");try{await k(),P(ServerI18n.t("qaUndone"),!0)}catch(o){P(ServerI18n.t("qaUndoFailed",{msg:o?.message||String(o)}),!1)}finally{E()}}),B.appendChild($),requestAnimationFrame(()=>$.classList.add("is-entering")),$}function x(L){if(!L||typeof L!="object")return;let _=L.label||ServerI18n.t("qaDone");L.toast!==!1&&P(_,!0),L.undo&&typeof L.undo.run=="function"&&R({label:_,undoLabel:L.undo.label,onUndo:L.undo.run,windowMs:L.undo.window})}function D(){g.querySelectorAll("."+T).forEach(L=>L.remove())}u.AdminQuickAction={fire:x,dismissAll:D}})(window,document)});var ot=be(()=>{(function(){"use strict";let u="admin-hud-modal-root",g=null,f=null,T='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function F(){let D=document.getElementById(u);return D?Array.prototype.slice.call(D.querySelectorAll(T)).filter(L=>L.offsetParent!==null||L===document.activeElement):[]}function P(D){let L=document.getElementById(u);if(L&&L.remove(),g&&(g(D),g=null),document.removeEventListener("keydown",R),f&&typeof f.focus=="function")try{f.focus()}catch{}f=null}function R(D){if(D.key==="Escape"){D.preventDefault(),P(!1);return}if(D.key==="Tab"){let L=F();if(!L.length){D.preventDefault();return}let _=L[0],k=L[L.length-1],v=document.activeElement;D.shiftKey?(v===_||!L.includes(v))&&(D.preventDefault(),k.focus()):(v===k||!L.includes(v))&&(D.preventDefault(),_.focus())}}function x(D){return new Promise(L=>{g&&P(!1),g=L,f=document.activeElement;let{icon:_="\u26A0",title:k=ServerI18n.t("hudConfirmTitle"),subtitle:v="",severity:B="warn",body:S="",titleText:$,bodyText:M,confirmLabel:j=ServerI18n.t("hudConfirmLabel"),cancelLabel:E=ServerI18n.t("cancel"),width:p=480}=D||{},o=document.createElement("div");o.id=u,o.className=`admin-hud-modal admin-hud-modal--${B}`,o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","admin-hud-modal-title");let h=v?`<div class="admin-hud-modal__subtitle">${v}</div>`:"",c=typeof S=="string"?S:"",a=typeof S!="string"&&S&&S.nodeType;if(o.innerHTML=`
        <div class="admin-hud-modal__backdrop" data-modal-action="cancel"></div>
        <div class="admin-hud-modal__panel" style="width:${p}px;max-width:calc(100% - 32px)">
          <div class="admin-hud-modal__head">
            <span class="admin-hud-modal__icon">${_}</span>
            <div>
              <div class="admin-hud-modal__title" id="admin-hud-modal-title">${k}</div>
              ${h}
            </div>
          </div>
          <div class="admin-hud-modal__body" data-modal-body>${c}</div>
          <div class="admin-hud-modal__foot">
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--cancel" data-modal-action="cancel">${E}</button>
            <button type="button" class="admin-hud-modal__btn admin-hud-modal__btn--confirm" data-modal-action="confirm">${j}</button>
          </div>
        </div>`,$!=null){let d=o.querySelector(".admin-hud-modal__title");d&&(d.textContent=String($))}if(M!=null){let d=o.querySelector("[data-modal-body]");d&&(d.textContent=String(M))}if(a){let d=o.querySelector("[data-modal-body]");d.innerHTML="",d.appendChild(S)}o.addEventListener("click",function(d){let r=d.target.closest("[data-modal-action]");r&&(d.stopPropagation(),P(r.dataset.modalAction==="confirm"))}),document.body.appendChild(o),document.addEventListener("keydown",R);let i=B==="danger"?"cancel":"confirm";requestAnimationFrame(()=>{o.querySelector(`.admin-hud-modal__btn--${i}`)?.focus({focusVisible:!0})})})}window.HudConfirm={open:x}})()});var rt=be(()=>{(function(){"use strict";var u=8,g=30;function f(B,S){return window.ServerI18n?window.ServerI18n.t(B,S):B}function T(B,S){return B?B.length>S?B.slice(0,S)+"\u2026":B:""}function F(B){return f(B==="keyword"?"blockLabelKeyword":"blockLabelFingerprint")}function P(B,S){return B==="keyword"?T(S,g):S.slice(0,u)}async function R(B,S,$){if(!S)return{ok:!1,error:"empty-value"};try{var M={type:B==="keyword"?"keyword":"fingerprint",value:S};$&&(M.reason=$);var j=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(M)});return j.ok?{ok:!0}:{ok:!1,error:"HTTP "+j.status}}catch(E){return{ok:!1,error:E&&E.message||"network"}}}async function x(B,S,$){if(!B)return{ok:!1,error:"empty-fingerprint"};var M=parseInt(S||0,10)||0;try{var j=await window.csrfFetch("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({target_kind:"fingerprint",target:B,duration_s:M,reason:$||"",kind:"ban"})});return j.ok?{ok:!0}:{ok:!1,error:"HTTP "+j.status}}catch(E){return{ok:!1,error:E&&E.message||"network"}}}async function D(B){if(!B)return{ok:!1,error:"empty-message-id"};try{var S=await window.csrfFetch("/admin/overlay/recall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message_id:B})});return S.ok?{ok:!0}:{ok:!1,error:"HTTP "+S.status}}catch($){return{ok:!1,error:$&&$.message||"network"}}}function L(B,S){return window.HudConfirm?window.HudConfirm.open({icon:"\u2298",title:f("lfBlockTitle"),subtitle:f("cfmSubBlockFuture"),severity:"danger",bodyText:f("blockConfirm").replace("{label}",F(B)).replace("{display}",P(B,S)),confirmLabel:f("lfBlockTitle")}):(window.showToast&&window.showToast(f("blockFailed"),!1),Promise.resolve(!1))}function _(B,S,$){window.showToast&&window.showToast(B?f(S,$||{}):f("blockFailed"),!!B)}async function k(B,S){if(!B||(S=S||{},!S.skipConfirm&&!await L("keyword",B)))return!1;var $=await R("keyword",B);return _($.ok,"blockFallback",{label:F("keyword"),display:P("keyword",B)}),$.ok}async function v(B,S){if(!B||(S=S||{},!S.skipConfirm&&!await L("fingerprint",B)))return!1;var $=await R("fingerprint",B,S.reason);return _($.ok,"blockFallback",{label:F("fingerprint"),display:P("fingerprint",B)}),$.ok}window.AdminModeration={callBlock:R,banFingerprint:x,recall:D,blockKeyword:k,blockFingerprint:v}})()});var lt=be(()=>{(function(){"use strict";function g(x){let D=document.createElement("div");return D.className="admin-skel-slow",D.hidden=!0,D.textContent=window.ServerI18n&&ServerI18n.t("skeletonSlowHint")||"\u9023\u7DDA\u8F03\u6162\u2026",x.appendChild(D),setTimeout(function(){D.isConnected&&(D.hidden=!1)},3e3),x}function f(x,D){let L=document.createElement("div");if(L.className="admin-skel "+(x||""),D)for(let _ in D)L.style[_]=D[_];return L}function T({rows:x=8}={}){let D=document.createElement("div");D.className="admin-skel-card admin-skel-list";let L=document.createElement("div");L.className="admin-skel-list__head",[60,80,140,200,80].forEach(_=>{L.appendChild(f("admin-skel-bar",{width:_+"px",height:"10px"}))}),D.appendChild(L);for(let _=0;_<x;_++){let k=document.createElement("div");k.className="admin-skel-list__row",k.appendChild(f("admin-skel-circle",{width:"24px",height:"24px"}));let v=document.createElement("div");v.className="admin-skel-list__col",v.appendChild(f("admin-skel-bar",{width:50+_*13%40+"%",height:"10px"})),v.appendChild(f("admin-skel-bar",{width:30+_*7%30+"%",height:"8px"})),k.appendChild(v),k.appendChild(f("admin-skel-bar",{width:"60px",height:"10px"})),D.appendChild(k)}return g(D)}function F({cols:x=4}={}){let D=document.createElement("div");D.className="admin-skel-stats",D.style.gridTemplateColumns=`repeat(${x}, 1fr)`;for(let L=0;L<x;L++){let _=document.createElement("div");_.className="admin-skel-card admin-skel-tile",_.appendChild(f("admin-skel-bar",{width:"60px",height:"8px"})),_.appendChild(f("admin-skel-bar",{width:"80px",height:"28px"})),_.appendChild(f("admin-skel-bar",{width:"100%",height:"18px"})),_.appendChild(f("admin-skel-bar",{width:"90px",height:"8px"})),D.appendChild(_)}return g(D)}function P(){let x=document.createElement("div");x.className="admin-skel-card admin-skel-chart";let D=document.createElement("div");D.className="admin-skel-chart__head",D.appendChild(f("admin-skel-bar",{width:"120px",height:"10px"}));let L=document.createElement("span");L.style.flex="1",D.appendChild(L),D.appendChild(f("admin-skel-bar",{width:"80px",height:"10px"})),x.appendChild(D);let _=document.createElement("div");_.className="admin-skel-chart__body";let k=document.createElement("div");k.className="admin-skel-chart__y",[100,75,50,25,0].forEach(()=>k.appendChild(f("admin-skel-bar",{width:"24px",height:"6px"}))),_.appendChild(k);let v=document.createElement("div");return v.className="admin-skel-chart__bars",[38,55,22,70,48,33,62,45,78,28,52,41,67,31,58,49,73,36,51,64,29,47,56,39].forEach(S=>v.appendChild(f("admin-skel-bar admin-skel-chart__bar",{height:S+"%"}))),_.appendChild(v),x.appendChild(_),g(x)}function R(x,D){let L={listRows:T,statsTiles:F,chart:P}[x];return L?L(D||{}).outerHTML:""}window.AdminSkeletons={listRows:T,statsTiles:F,chart:P,html:R}})()});var dt=be(()=>{(function(){"use strict";let u={cyan:"var(--color-ink-accent)",amber:"var(--color-ink-warning)",lime:"var(--color-ink-success)",crimson:"var(--color-ink-error)",textDim:"var(--color-text-muted)"},g={sessions:{icon:"\u25F7",titleKey:"emptySessionsTitle",descKey:"emptySessionsDesc",actionLabelKey:"emptySessionsAction",action:()=>{location.hash="#/overlay"},accent:u.cyan},polls:{icon:"\u22B7",titleKey:"emptyPollsTitle",descKey:"emptyPollsDesc",actionLabelKey:"emptyPollsAction",action:()=>{location.hash="#/polls"},accent:u.amber},audience:{icon:"\u25C9",titleKey:"emptyAudienceTitle",descKey:"emptyAudienceDesc",accent:u.lime},events:{icon:"\u2299",titleKey:"emptyEventsTitle",descKey:"emptyEventsDesc",accent:u.lime},messages:{icon:"\u2261",titleKey:"emptyMessagesTitle",descKey:"emptyMessagesDesc",accent:u.cyan},blacklist:{icon:"\u2298",titleKey:"emptyBlacklistTitle",descKey:"emptyBlacklistDesc",actionLabelKey:"emptyBlacklistAction",action:()=>{location.hash="#/moderation/blacklist"},accent:u.crimson},filters:{icon:"\u26A1",titleKey:"emptyFiltersTitle",descKey:"emptyFiltersDesc",actionLabelKey:"emptyFiltersAction",action:()=>{location.hash="#/moderation"},accent:u.amber},scheduler:{icon:"\u25F7",titleKey:"emptySchedulerTitle",descKey:"emptySchedulerDesc",actionLabelKey:"emptySchedulerAction",action:()=>{location.hash="#/system/scheduler"},accent:u.cyan}};function f(F){let{icon:P="\xB7",title:R="",desc:x="",accent:D=u.cyan,ctaAccent:L,actionLabel:_,action:k,extra:v}=F||{},B=document.createElement("div");B.className="admin-empty",B.dataset.empty="1",B.style.setProperty("--admin-empty-accent",D),L&&B.style.setProperty("--admin-empty-cta",L);let S=document.createElement("div");if(S.className="admin-empty__icon",S.textContent=P,B.appendChild(S),R){let $=document.createElement("div");$.className="admin-empty__title",$.textContent=R,B.appendChild($)}if(x){let $=document.createElement("div");$.className="admin-empty__desc",$.textContent=x,B.appendChild($)}if(_){let $=document.createElement("button");$.type="button",$.className="admin-empty__btn",$.textContent=_,typeof k=="function"&&$.addEventListener("click",k),B.appendChild($)}if(v){let $=document.createElement("div");$.className="admin-empty__extra",typeof v=="string"?$.innerHTML=v:$.appendChild(v),B.appendChild($)}return B}function T(F){let P=g[F];if(!P)return f({title:ServerI18n.t("emptyNoData"),desc:""});let R=Object.assign({},P,{title:P.titleKey?ServerI18n.t(P.titleKey):P.title,desc:P.descKey?ServerI18n.t(P.descKey):P.desc,actionLabel:P.actionLabelKey?ServerI18n.t(P.actionLabelKey):P.actionLabel});return f(R)}window.AdminEmpty={render:T,renderCustom:f,PRESETS:g}})()});var ct=be(()=>{(function(){"use strict";var u=8;function g(R){return R?String(R).slice(0,u):""}function f(R){if(!R||typeof R!="object")return{nickname:"",fp:"",ip:""};var x=R.fingerprint||R.fp||R.hash||"",D=R.clientIp||R.client_ip||R.ip||"",L=R.nickname||R.nick||"";return{nickname:String(L||""),fp:String(x||""),ip:String(D||"")}}function T(R){if(!R||!window.crypto||!window.crypto.subtle||!window.TextEncoder)return Promise.resolve(null);try{var x=new TextEncoder().encode(String(R));return window.crypto.subtle.digest("SHA-256",x).then(function(D){var L=Array.from(new Uint8Array(D));return L.map(function(_){return _.toString(16).padStart(2,"0")}).join("").slice(0,12)}).catch(function(){return null})}catch{return Promise.resolve(null)}}function F(R){if(location.hash!=="#/system")try{location.hash="#/system"}catch{}var x=document.getElementById("sec-fingerprints");if(x&&!x.open&&(x.open=!0),x)try{x.scrollIntoView({behavior:"smooth",block:"start"})}catch{}T(R).then(function(D){if(D)var L=0,_=setInterval(function(){L+=1;var k=document.querySelector('[data-fp-hash="'+D+'"]');if(k){clearInterval(_),k.classList.add("admin-identity-flash"),setTimeout(function(){k.classList.remove("admin-identity-flash")},2e3);try{k.scrollIntoView({behavior:"smooth",block:"center"})}catch{}}else L>12&&clearInterval(_)},250)})}function P(R){R=R||{};var x=R.nickname||"",D=R.fp||"",L=R.ip||"",_=!!R.compact,k=typeof R.onNicknameClick=="function"?R.onNicknameClick:null,v=typeof R.onFpClick=="function"?R.onFpClick:F,B=document.createElement("span");B.className="admin-identity-row";var S;if(k?(S=document.createElement("button"),S.type="button",S.className="admin-identity-nick is-clickable",S.addEventListener("click",function(o){o.stopPropagation(),k(x)})):(S=document.createElement("span"),S.className="admin-identity-nick"),x)S.textContent="@"+x;else{var $="guest";try{if(typeof ServerI18n<"u"&&ServerI18n.t){var M=ServerI18n.t("anonymousPlaceholder");M&&M!=="anonymousPlaceholder"&&($=M)}}catch{}S.textContent="@"+$,S.classList.add("is-guest")}if(x&&(S.title=x),B.appendChild(S),D){var j;if(v?(j=document.createElement("button"),j.type="button",j.className="admin-identity-fp is-clickable",j.addEventListener("click",function(o){o.stopPropagation(),v(D)})):(j=document.createElement("span"),j.className="admin-identity-fp"),D==="new"){var E=document.createElement("span");E.className="admin-identity-dot",j.appendChild(E),j.appendChild(document.createTextNode("fp:new"))}else j.textContent="fp:"+g(D);j.title=D,B.appendChild(j)}if(L&&!_){var p=document.createElement("span");p.className="admin-identity-ip",p.textContent=L,p.title=L,B.appendChild(p)}return B}window.AdminIdentity={render:P,parse:f,focusFingerprint:F,hashFp:T,FP_DISPLAY_LEN:u}})()});var ut=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;function g(e,l){return window.csrfFetch(e,l)}function f(e,l){return window.showToast(e,l)}let T="default",F=[],P={},R=null,x=!1,D="sec-themes";function L(){let e=l=>u(ServerI18n.t(l));return`
      <div id="${D}" class="admin-style-themes lg:col-span-2">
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
              <span class="theme-pack-sample-nick">${u($)}</span>${u(ServerI18n.t("viewerPreviewSample"))}
            </span>
          </div>
        </details>
      </div>`}function _(){if(document.getElementById(D))return!1;let e=document.getElementById("settings-grid");return e?(e.insertAdjacentHTML("beforeend",L()),!0):!1}function k(){document.dispatchEvent(new CustomEvent("admin-themes-changed",{detail:{active:T}}))}function v(){let e=document.getElementById("themesList");e&&window.AdminSkeletons&&(e.innerHTML="",e.appendChild(window.AdminSkeletons.listRows({rows:4})))}async function B(e){e&&x||v();try{let l=await g("/admin/themes");if(!l.ok)return!1;let w=await l.json();return T=w.active||"default",F=w.themes||[],P=w.overrides||{},R=w.style_defaults||null,x=!0,h(F,T),i(),k(),!0}catch(l){return console.warn("[Themes] Failed to fetch themes:",l),!1}}async function S(e){let l;try{l=await g("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e})})}catch{return{ok:!1,error:""}}return l.ok?(T=e,await B(!0)||(R=null,h(F,e),i(),k()),{ok:!0,error:""}):{ok:!1,error:(await l.json().catch(()=>({}))).error||""}}var $="guest";function M(e,l){var w=String(e||"").trim();return/^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\))$/.test(w)?w:l}function j(e){var l=String(e||"").trim(),w=l.match(/^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/);return w&&(l="#"+w[1]+w[1]+w[2]+w[2]+w[3]+w[3]),/^[0-9a-fA-F]{6}$/.test(l)&&(l="#"+l),/^#[0-9a-fA-F]{6}$/.test(l)?l.toLowerCase():null}function E(e){var l=P[e.name]||{},w=R&&R.Color&&R.Color.global;return j(l.color)||j(w)||"#ffffff"}function p(e){var l=e.styles||{},w=E(e),A=["color:"+w];if(l.textStroke){var b=Math.max(0,Math.min(6,Number(l.strokeWidth)||0));A.push("-webkit-text-stroke:"+b+"px "+M(l.strokeColor,"#000000")),A.push("paint-order:stroke fill")}if(l.textShadow){var C=Math.max(0,Math.min(40,Number(l.shadowBlur)||0));A.push("text-shadow:0 0 "+C+"px "+w)}var O=(P[e.name]||{}).font_family||R&&R.FontFamily&&R.FontFamily.global;return O&&/^[\w\s-]{1,40}$/.test(O)&&A.push("font-family:'"+O+"', var(--font-sans)"),e.font&&Number(e.font.weight)&&A.push("font-weight:"+Math.max(100,Math.min(900,Number(e.font.weight)))),A.join(";")}function o(e){var l=e.bg&&e.bg.gradient;return l&&/^linear-gradient\([^;"'<>]{1,200}\)$/.test(String(l).trim())?"background:"+String(l).trim():""}function h(e,l){let w=document.getElementById("themesList");if(w){if(w.innerHTML="",e.length===0){w.innerHTML='<span class="theme-pack-muted" style="padding:14px">'+ServerI18n.t("noThemesFound")+"</span>";return}e.forEach(A=>{let b=A.name===l,C=u(ServerI18n.t("theme_"+A.name)!=="theme_"+A.name?ServerI18n.t("theme_"+A.name):A.label||A.name),O=document.createElement("div");O.className=`theme-pack-card${b?" is-active":""}`,O.innerHTML=`
        <div class="theme-pack-name">${C}</div>
        <div class="theme-pack-sample" style="${u(o(A))}">
          <span class="theme-pack-sample-label">${ServerI18n.t("themesSampleLabel")}</span>
          <span class="theme-pack-sample-line" style="${u(p(A))}">
            <span class="theme-pack-sample-nick">${u($)}</span>
            ${u(ServerI18n.t("viewerPreviewSample"))}
          </span>
        </div>
        <div class="theme-pack-actions">
          ${A.custom?`<button class="admin-ui-action theme-delete-btn" data-theme="${u(A.name)}">${ServerI18n.t("themesDeleteBtn")}</button>`:""}
          ${b?'<span class="admin-ui-chip admin-theme-pack-status is-active">'+ServerI18n.t("themesActiveChip")+"</span>":`<button class="admin-ui-action is-primary admin-theme-pack-action theme-activate-btn" data-theme="${u(A.name)}">${ServerI18n.t("themesActivateBtn")}</button>`}
        </div>
      `,w.appendChild(O)}),w.querySelectorAll(".theme-delete-btn").forEach(A=>{A.addEventListener("click",async()=>{let b=A.dataset.theme;if(await window.HudConfirm.open({title:ServerI18n.t("themesDeleteBtn"),severity:"danger",body:ServerI18n.t("themesDeleteConfirm"),confirmLabel:ServerI18n.t("themesDeleteBtn"),cancelLabel:ServerI18n.t("cancel")}))try{let O=await g("/admin/themes/"+encodeURIComponent(b),{method:"DELETE"});if(!O.ok)throw new Error("HTTP "+O.status);f(ServerI18n.t("themeDeleted"),!0),B()}catch{f(ServerI18n.t("themesDeleteFailed"),!1)}})}),w.querySelectorAll(".theme-activate-btn").forEach(A=>{A.addEventListener("click",async()=>{let b=await S(A.dataset.theme);b.ok?f(ServerI18n.t("themeActivated"),!0):f(b.error||ServerI18n.t("setThemeFailed"),!1)})})}}function c(){return F.find(e=>e.name===T)||null}function a(e,l){let w=P[T]||{};if(w[e])return w[e];let A=l&&l.styles||{};return e==="stroke"?A.textStroke?Number(A.strokeWidth)>=3?"thick":"thin":"none":A.textShadow?Number(A.shadowBlur)>=10?"strong":"soft":"none"}function i(){let e=document.getElementById("themeDetail"),l=document.getElementById("themeDetailLabel");if(!e||!l)return;let w=c();if(!w)return;let A=ServerI18n.t("theme_"+w.name)!=="theme_"+w.name?ServerI18n.t("theme_"+w.name):w.label||w.name;l.textContent=ServerI18n.t("themeDetailGroup",{name:A});let b=P[T]||{},C=e.querySelector('[data-theme-ov="color"]');C&&(C.value=j(b.color)||E(w));let O=e.querySelector('[data-theme-ov-clear="color"]');O&&(O.hidden=!b.color),r(),m(w)}var d=[];function r(){let e=document.getElementById("themeOvFont");if(!e)return;let w=(P[T]||{}).font_family||"";e.innerHTML=`<option value="">${u(ServerI18n.t("themeDetailFontInherit"))}</option>`+d.map(A=>{let b=String(A.name||A);return`<option value="${u(b)}"${b===w?" selected":""}>${u(b)}</option>`}).join("")}function m(e){let l=document.querySelector("[data-theme-preview-line]");l&&l.setAttribute("style",p(e))}async function y(e){try{let l=await g("/admin/themes/"+encodeURIComponent(T)+"/overrides",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!l.ok)throw new Error("HTTP "+l.status);f(ServerI18n.t("themeDetailSaved"),!0),await B(!0)}catch{f(ServerI18n.t("themeDetailSaveFailed"),!1)}}function s(){let e=document.getElementById("themeDetail");e&&(e.addEventListener("change",l=>{let w=l.target.closest("[data-theme-ov]");w&&y({[w.getAttribute("data-theme-ov")]:w.value})}),e.addEventListener("click",l=>{let w=l.target.closest("[data-theme-ov-clear]");w&&y({[w.getAttribute("data-theme-ov-clear")]:""})}))}function t(){let e=document.getElementById("themeNewBtn");e&&e.addEventListener("click",async()=>{let l=window.prompt(ServerI18n.t("themesNewPrompt"),"");if(!(!l||!l.trim()))try{let w=await g("/admin/themes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({label:l.trim(),base:T})});if(!w.ok)throw new Error("HTTP "+w.status);f(ServerI18n.t("themeCreated"),!0),B()}catch{f(ServerI18n.t("themesNewFailed"),!1)}})}function n(){let e=_();if(B(),!e)return;s(),t();let l=document.getElementById("themeReloadBtn");l&&l.addEventListener("click",async()=>{try{(await g("/admin/themes/reload",{method:"POST",headers:{"Content-Type":"application/json"}})).ok?(f(ServerI18n.t("themesReloaded")),B()):f(ServerI18n.t("themesReloadFailed"),!1)}catch{f(ServerI18n.t("themesReloadFailed"),!1)}})}window.AdminThemes={init:n,setFontOptions(e){d=e,r()},segOf(e){let l=c();return x&&l?a(e,l):null},activeStyles(){let e=c();return e&&e.styles||{}},styleDefaults(){return R},activate:S,refresh(){return B(!0)},setSeg(e,l){return e!=="stroke"&&e!=="shadow"?Promise.resolve():y({[e]:l})}}})()});var mt=be(()=>{(function(){"use strict";function u(I,N){return window.csrfFetch(I,N)}function g(I,N){return window.showToast(I,N)}var f=window.ServerI18n;function T(I,N){return window.AdminUtils.styleTag(I,N)}let F=null;function P(){let I=document.getElementById("effectEditModal");return I?Array.from(I.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(N=>!N.hasAttribute("disabled")&&N.getAttribute("aria-hidden")!=="true"):[]}function R(I){let N=document.getElementById("effectEditModal");if(!N||N.classList.contains("hidden"))return;if(I.key==="Escape"){I.preventDefault(),x();return}if(I.key!=="Tab")return;let K=P();if(K.length===0){I.preventDefault();return}let H=K[0],G=K[K.length-1],ie=document.activeElement;I.shiftKey&&ie===H?(I.preventDefault(),G.focus()):!I.shiftKey&&ie===G&&(I.preventDefault(),H.focus())}function x(){let I=document.getElementById("effectEditModal");I&&(I.classList.add("hidden"),I.classList.remove("flex"),I.removeEventListener("keydown",R),F&&(F.focus(),F=null))}let D={blink:"dme-blink 0.6s step-start infinite",bounce:"dme-bounce 0.6s ease-in-out infinite",glow:"dme-glow-medium 1.2s ease-in-out infinite",rainbow:"dme-rainbow 2s linear infinite",shake:"dme-shake 0.25s ease-in-out infinite",spin:"dme-spin 1.5s linear infinite normal",wave:"dme-wave 0.5s ease-in-out infinite",zoom:"dme-zoom 0.8s ease-in-out infinite"};window.AdminEffectsMeta={isBuiltin:function(I){return!!D[I]}};let L=new Map,_=new Map;function k(I){if(!I||!I.styleId||!I.keyframes)return;let N="dme-user-"+I.styleId;if(document.getElementById(N))return;let K=document.createElement("style");K.id=N,K.textContent=I.keyframes,document.head.appendChild(K)}async function v(I){if(L.has(I))return L.get(I);if(_.has(I))return _.get(I);let N=(async()=>{try{let K=await u(`/admin/effects/${encodeURIComponent(I)}/content`);if(!K.ok)throw new Error("content fetch failed");let H=await K.json(),G=H&&H.content||"";if(!G)throw new Error("empty content");let ie=await u("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:G,params:{}})});if(!ie.ok)throw new Error("preview failed");let se=await ie.json();if(!se||!se.animation)throw new Error("no animation");return k(se),L.set(I,se),se}catch{return L.set(I,"failed"),null}finally{_.delete(I)}})();return _.set(I,N),N}function B(I,N){let K=I.querySelector(".effect-demo-text");if(!K)return;K.style.animation=N.animation||"",N.animationComposition&&(K.style.animationComposition=N.animationComposition),K.style.animationPlayState="paused";let H=$();H&&H.observe(I)}let S=null;function $(){return S||(typeof IntersectionObserver>"u"?null:(S=new IntersectionObserver(I=>{I.forEach(N=>{let K=N.target.querySelector(".effect-demo-text");K&&(K.style.animationPlayState=N.intersectionRatio>=.5?"running":"paused")})},{threshold:[0,.5,1]}),S))}let M=null;function j(I){let N=document.getElementById("effectPreviewParams");if(!N)return{};let K;try{let G=I.split(`
`),ie=!1,se=0,le=null,ge=0,ve={};for(let Te of G){let $e=Te.trimStart(),Z=Te.length-$e.length;if($e.startsWith("params:")){ie=!0,se=Z;continue}if(!ie||$e===""||$e.startsWith("#"))continue;if(Z<=se&&!$e.startsWith("params:")){ie=!1;continue}let te=$e.match(/^([a-zA-Z0-9_]+):\s*$/);if(te&&Z===se+2){le=te[1],ge=Z,ve[le]={};continue}if(le&&Z>ge){let re=$e.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);if(re){let de=re[1],oe=re[2].trim();if((oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),de!=="options"){let pe=Number(oe);ve[le][de]=isNaN(pe)?oe:pe}}if($e.startsWith("- value:")){ve[le].options||(ve[le].options=[]);let de=$e.match(/^- value:\s*(.+)$/);if(de){let oe=de[1].trim();(oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),ve[le].options.push({value:oe,label:oe})}}if($e.startsWith("label:")&&ve[le].options&&ve[le].options.length>0){let de=$e.match(/^label:\s*(.+)$/);if(de){let oe=de[1].trim();(oe.startsWith('"')&&oe.endsWith('"')||oe.startsWith("'")&&oe.endsWith("'"))&&(oe=oe.slice(1,-1)),ve[le].options[ve[le].options.length-1].label=oe}}}}K=ve}catch{K={}}N.innerHTML="";let H={};for(let[G,ie]of Object.entries(K||{})){let se=ie.type||"float",le=document.createElement("div");le.className="flex flex-col gap-0.5";let ge=document.createElement("label");if(ge.className="font-mono",ge.style.cssText="font-size:0.65rem;color:var(--color-text-muted)",ge.textContent=`${G} (${se})`,le.appendChild(ge),se==="select"&&Array.isArray(ie.options)){let ve=document.createElement("select");ve.className="admin-ui-select",ve.style.cssText="font-size:13px;padding:4px 8px",ve.dataset.paramKey=G;for(let Te of ie.options){let $e=document.createElement("option");$e.value=Te.value,$e.textContent=Te.label||Te.value,Te.value===String(ie.default)&&($e.selected=!0),ve.appendChild($e)}H[G]=String(ie.default||ie.options[0]&&ie.options[0].value||""),ve.addEventListener("change",()=>{o()}),le.appendChild(ve)}else{let ve=ie.min!=null?ie.min:0,Te=ie.max!=null?ie.max:10,$e=ie.step!=null?ie.step:se==="int"?1:.1,Z=ie.default!=null?ie.default:ve,te=document.createElement("div");te.className="flex items-center gap-2";let re=document.createElement("input");re.type="range",re.min=ve,re.max=Te,re.step=$e,re.value=Z,re.dataset.paramKey=G,re.className="flex-1",re.style.accentColor="var(--color-primary)";let de=document.createElement("span");de.className="font-mono",de.style.cssText="font-size:13px;color:var(--color-text-muted);width:2.5rem;text-align:right",de.textContent=String(Z),re.addEventListener("input",()=>{de.textContent=re.value,o()}),te.appendChild(re),te.appendChild(de),le.appendChild(te),H[G]=Z}N.appendChild(le)}return H}function E(){let I=document.getElementById("effectPreviewParams");if(!I)return{};let N={};return I.querySelectorAll("[data-param-key]").forEach(K=>{N[K.dataset.paramKey]=K.type==="range"?Number(K.value):K.value}),N}async function p(){let I=document.getElementById("effectEditModalTextarea"),N=document.getElementById("effectPreviewText"),K=document.getElementById("effectPreviewStyle"),H=document.getElementById("effectPreviewError");if(!I||!N||!K)return;let G=I.value;if(!G||G===f.t("effectLoadContent")||G===f.t("effectsNetworkError"))return;let ie=E();H?.classList.add("hidden");try{let se=await u("/admin/effects/preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:G,params:ie})}),le=await se.json().catch(()=>({}));se.ok?(K.textContent=le.keyframes||"",N.style.animation=le.animation||"none",N.style.animationComposition=le.animationComposition||""):(N.style.animation="none",K.textContent="",H&&(H.textContent=le.error||f.t("previewFailed"),H.classList.remove("hidden")))}catch{N.style.animation="none",K.textContent="",H&&(H.textContent=f.t("effectsNetworkError"),H.classList.remove("hidden"))}}function o(){clearTimeout(M),M=setTimeout(()=>p(),500)}async function h(){document.getElementById("effectEditModal")||(document.body.insertAdjacentHTML("beforeend",`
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
      `),document.getElementById("effectEditModalClose").addEventListener("click",x),document.getElementById("effectEditModalCancel").addEventListener("click",x),document.getElementById("effectEditModal").addEventListener("click",G=>{G.target===G.currentTarget&&x()}),document.getElementById("effectEditModalTextarea").addEventListener("input",()=>{let G=document.getElementById("effectEditModalTextarea");G&&(j(G.value),o())}),document.getElementById("effectPreviewRefreshBtn").addEventListener("click",()=>{p()}),document.getElementById("effectEditModalSave").addEventListener("click",async()=>{let G=document.getElementById("effectEditModal"),ie=document.getElementById("effectEditModalTextarea"),se=document.getElementById("effectEditModalSave"),le=G?.dataset.effectName;if(!(!le||!ie)){se.disabled=!0;try{let ge=await u("/admin/effects/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:le,content:ie.value})}),ve=await ge.json().catch(()=>({}));ge.ok?(g(ve.message||f.t("effectSaveFallback"),!0),x(),await i()):g(ve.error||f.t("saveFailed"),!1)}catch{g(f.t("effectsNetworkError"),!1)}finally{se.disabled=!1}}})),await i(),document.getElementById("effectReloadBtn")?.addEventListener("click",async()=>{let G=document.getElementById("effectReloadBtn");G&&(G.disabled=!0);try{let ie=await u("/admin/effects/reload",{method:"POST"}),se=await ie.json().catch(()=>({}));ie.ok?(g(se.message||f.t("effectsReloadFallback")),await i()):g(se.error||f.t("reloadFailed"),!1)}catch{g(f.t("effectsNetworkError"),!1)}finally{G&&(G.disabled=!1)}});async function I(G){if(!G)return;let ie=new FormData;ie.append("effectfile",G);try{let se=await u("/admin/effects/upload",{method:"POST",body:ie}),le=await se.json().catch(()=>({}));se.ok?(g(le.message||f.t("effectUploadFallback")),await i()):g(le.error||f.t("uploadFailed"),!1)}catch{g(f.t("effectsNetworkError"),!1)}}let N=document.getElementById("effectUploadInput"),K=N&&!N.dataset.uploadWired;K&&(N.dataset.uploadWired="1"),(K?N:null)?.addEventListener("change",async G=>{await I(G.target.files?.[0]),G.target.value=""});let H=document.getElementById("sec-effects-mgmt");if(H){let G=0,ie=ve=>{ve.preventDefault(),G++,H.classList.add("is-drag")},se=ve=>{ve.preventDefault()},le=ve=>{ve.preventDefault(),G=Math.max(0,G-1),G===0&&H.classList.remove("is-drag")},ge=async ve=>{ve.preventDefault(),G=0,H.classList.remove("is-drag");let Te=ve.dataTransfer?.files?.[0];if(Te){if(!/\.(dme|dme\.zip)$/i.test(Te.name)){g(f.t("fxToastBadExt"),!1);return}await I(Te)}};H.addEventListener("dragenter",ie),H.addEventListener("dragover",se),H.addEventListener("dragleave",le),H.addEventListener("drop",ge)}}function c(I){let N=(I||"").toLowerCase();return N.startsWith("glow")||N.includes("neon")?"GLOW":N.startsWith("shake")?"SHAKE":N.startsWith("wave")||N.startsWith("spin")||N.startsWith("bounce")||N.startsWith("zoom")||N.startsWith("fire")||N.includes("motion")?"MOTION":N.startsWith("rainbow")||N.startsWith("blink")||N.includes("color")?"COLOR":N.startsWith("type")||N.includes("text")?"TEXT":"MISC"}let a={all:[],filter:"ALL",selected:null};async function i(){let I=document.getElementById("effectsList");if(I)try{let N=await u("/admin/effects");if(!N.ok){I.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsLoadFailed")+"</span>";return}let K=await N.json();a.all=K.effects||[],d(),m()}catch{I.innerHTML='<span style="font-size:11px;color: var(--color-ink-error);grid-column:1 / -1">'+f.t("effectsNetworkError")+"</span>"}}function d(){let I=document.getElementById("effectsFilterRow");if(!I)return;let N={GLOW:0,MOTION:0,COLOR:0,SHAKE:0,TEXT:0,MISC:0};a.all.forEach(se=>{N[c(se.name)]+=1});let K=a.all.length,H=[["ALL",f.t("fxChipAll"),K],["GLOW",f.t("fxCatGlow"),N.GLOW],["MOTION",f.t("fxCatMotion"),N.MOTION],["COLOR",f.t("fxCatColor"),N.COLOR],["SHAKE",f.t("fxCatShake"),N.SHAKE],["TEXT",f.t("fxCatText"),N.TEXT]];N.MISC>0&&H.push(["MISC",f.t("fxCatMisc"),N.MISC]);let G=H.map(([se,le,ge])=>`<span class="hud-filter-chip ${a.filter===se?"is-active":""}" data-effect-filter="${se}">${le} ${ge}</span>`).join(""),ie=I.querySelector("[data-toolbar-spacer]");ie?(I.querySelectorAll("[data-effect-filter]").forEach(se=>se.remove()),ie.insertAdjacentHTML("beforebegin",G)):I.innerHTML=G,I.querySelectorAll("[data-effect-filter]").forEach(se=>{se.addEventListener("click",()=>{a.filter=se.dataset.effectFilter,d(),m()})})}function r(I){let N=(se,le)=>{let ge=document.querySelector(se);ge&&(ge.textContent=le==null?"\u2014":String(le))},K=I.length,H=I.filter(se=>se.enabled!==!1).length,G=new Set(I.map(se=>c(se.name))),ie=I.filter(se=>!D[se.name]).length;N("[data-eflib-total]",K),N("[data-eflib-active]",H),N("[data-eflib-cats]",G.size),N("[data-eflib-user]",ie)}function m(){let I=document.getElementById("effectsList");if(!I)return;let N=a.all;r(N);let K=a.filter==="ALL"?N:N.filter(H=>c(H.name)===a.filter);if(!K.length){I.innerHTML='<span style="font-size:11px;color:var(--color-text-muted);grid-column:1 / -1">'+(N.length?f.t("fxNoFilterMatch"):f.t("noEffectsLoaded"))+"</span>";return}S&&S.disconnect(),I.innerHTML="",K.forEach(H=>{let G=c(H.name),ie=G==="GLOW"?"is-glow":G==="COLOR"?"is-color":G==="TEXT"?"is-text":"",se=D[H.name]||"",le=!!se,ge=document.createElement("div");ge.className="hud-effect-card"+(a.selected===H.name?" is-selected":""),ge.dataset.effectName=H.name,ge.title=[H.description,`file: ${H.filename}`].filter(Boolean).join(`
`);var ve="effect_"+H.name;let Te=f.t(ve)!==ve?f.t(ve):H.label||H.name,$e=le?"built-in":"user",Z=se?`animation:${se};animation-play-state:paused;`:"";if(ge.innerHTML=`
        <div class="hud-effect-card-preview effect-card-preview ${ie}"><span class="effect-demo-text" style="${Z}">ABC</span></div>
        <div>
          <div class="hud-effect-card-name">${y(Te)}</div>
          <div class="hud-effect-card-meta">${y(f.t("fxCat"+G.charAt(0)+G.slice(1).toLowerCase())||G)} \xB7 ${y($e)} \xB7 ${y(H.name)}</div>
        </div>
        <div class="hud-effect-card-actions">
          <span class="hud-effect-chip is-on" data-role="on">ON</span>
          <button type="button" class="hud-effect-chip" data-role="fire">${f.t("effectBroadcastNow")}</button>
          <button type="button" class="hud-effect-chip" data-role="edit">${f.t("lbEdit")}</button>
          <button type="button" class="hud-effect-chip is-danger" data-role="delete" style="margin-left:auto">${f.t("lbDelete")}</button>
        </div>
      `,I.appendChild(ge),se){let oe=$();oe&&oe.observe(ge)}else{let oe=L.get(H.name);oe&&oe!=="failed"?(k(oe),B(ge,oe)):oe!=="failed"&&v(H.name).then(pe=>{if(!pe)return;let fe=I.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(H.name)}"]`);fe&&B(fe,pe)})}ge.addEventListener("click",oe=>{oe.target.closest("[data-role]")||w(H)});let te=ge.querySelector('[data-role="fire"]');te.addEventListener("click",async()=>{if(!te.disabled){te.disabled=!0;try{let oe=await u("/admin/effects/"+encodeURIComponent(H.name)+"/fire",{method:"POST"}),pe=await oe.json();if(!oe.ok||!pe.fired)throw new Error(pe.error||f.t("updateFailed"));g(f.t("effectBroadcastSent"),!0)}catch(oe){g(oe.message||f.t("effectsNetworkError"),!1)}finally{te.disabled=!1}}});let re=ge.querySelector('[data-role="edit"]'),de=ge.querySelector('[data-role="delete"]');re.addEventListener("click",async()=>{let oe=document.getElementById("effectEditModal"),pe=document.getElementById("effectEditModalTitle"),fe=document.getElementById("effectEditModalFile"),Ie=document.getElementById("effectEditModalTextarea"),ee=document.getElementById("effectEditModalSave");if(!oe)return;F=document.activeElement instanceof HTMLElement?document.activeElement:null,pe.textContent=H.label||H.name,fe.textContent=H.filename,Ie.value=f.t("effectLoadContent"),Ie.disabled=!0,ee.disabled=!0,oe.dataset.effectName=H.name,oe.classList.remove("hidden"),oe.classList.add("flex"),oe.addEventListener("keydown",R),Ie.focus();let W=document.getElementById("effectPreviewText"),V=document.getElementById("effectPreviewStyle"),X=document.getElementById("effectPreviewError"),ne=document.getElementById("effectPreviewParams");W&&(W.style.animation="none"),V&&(V.textContent=""),X&&X.classList.add("hidden"),ne&&(ne.innerHTML="");try{let ce=await u(`/admin/effects/${encodeURIComponent(H.name)}/content`),ke=await ce.json().catch(()=>({}));ce.ok?(Ie.value=ke.content||"",Ie.disabled=!1,ee.disabled=!1,Ie.focus(),j(Ie.value),p()):(Ie.value=ke.error||f.t("effectLoadContentFailed"),g(ke.error||f.t("effectLoadContentFailed"),!1))}catch{Ie.value=f.t("effectsNetworkError"),g(f.t("effectsNetworkError"),!1)}}),de.addEventListener("click",async()=>{let oe=H.label||H.name;if(await window.HudConfirm?.open({icon:"\u2297",title:f.t("fxDeleteTitle"),subtitle:f.t("cfmSubDeleteUndone"),severity:"danger",body:`
                <div style="font-size:13px;color:var(--hud-text, #f1f5f9);line-height:1.7;">
                  ${f.t("fxDeleteBody",{name:`<span style="font-family:var(--hud-font-mono, ui-monospace, monospace);color: var(--color-ink-accent);font-weight:600;">${oe}.dme</span>`})}
                </div>
                <div style="margin-top:12px;padding:10px 12px;border-radius:4px;background:rgba(255,77,79,0.05);border:1px solid rgba(255,77,79,0.19);font-family:var(--hud-font-mono, ui-monospace, monospace);font-size:11px;color: var(--color-ink-error);letter-spacing:0.3px;">
                  ${f.t("fxDeleteWarn")}
                </div>`,confirmLabel:f.t("fxDeleteConfirm"),cancelLabel:f.t("cancel"),width:400}))try{let fe=await u("/admin/effects/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:H.name})}),Ie=await fe.json().catch(()=>({}));fe.ok?(g(Ie.message||f.t("effectDeleteFallback"),!0),await i()):g(Ie.error||f.t("deleteFailed"),!1)}catch{g(f.t("effectsNetworkError"),!1)}})})}function y(I){return String(I??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function s(I){let N={name:"",label:"",description:"",params:[]};if(!I)return N;let K=I.split(`
`),H="top",G=null;for(let ie of K){let se=ie.replace(/\r$/,""),le=se.trimStart();if(!le||le.startsWith("#"))continue;let ge=se.length-le.length;if(ge===0){if(H="top",G&&(N.params.push(G),G=null),le==="params:"){H="params";continue}let ve=le.match(/^([a-z_]+):\s*(.+)$/);ve&&(ve[1]==="name"?N.name=ve[2].trim():ve[1]==="label"?N.label=ve[2].trim():ve[1]==="description"&&(N.description=ve[2].trim()));continue}if(!(H!=="params"&&H!=="param-fields"&&H!=="options")){if(ge===2&&(H==="params"||H==="param-fields"||H==="options")){G&&(N.params.push(G),G=null);let ve=le.match(/^(\w+):$/);ve&&(G={key:ve[1]},H="param-fields");continue}if(ge===4&&H==="param-fields"&&G){let ve=le.match(/^(\w+):\s*(.*)$/);if(ve){let Te=ve[1],$e=ve[2].trim();Te==="label"?G.label=$e:Te==="type"?G.type=$e:Te==="default"?G.default=$e:Te==="min"?G.min=parseFloat($e):Te==="max"?G.max=parseFloat($e):Te==="step"?G.step=parseFloat($e):Te==="options"&&(G.options=[],H="options")}continue}if(H==="options"&&G&&ge>=6){let ve=le.match(/^-\s*value:\s*(.+)$/);ve&&(G.options||(G.options=[]),G.options.push({value:ve[1].trim(),label:ve[1].trim()}));let Te=le.match(/^label:\s*(.+)$/);Te&&G.options&&G.options.length>0&&(G.options[G.options.length-1].label=Te[1].trim())}}}return G&&N.params.push(G),N}function t(I,N){let K=I.match(/^keyframes:\s*\|(.+?)(?=^\w|\Z)/ms),H=K?K[1]:"",G=I.match(/^animation:\s*["']?(.+?)["']?\s*$/m),ie=G?G[1].trim():"";for(let se of N.params){let le=se.default!==void 0?se.default:"",ge=new RegExp(`\\{${se.key}\\}`,"g");H=H.replace(ge,le),ie=ie.replace(ge,le)}return{keyframes:H,animation:ie}}function n(I,N){if(I==="COLOR"){let K=N.find(H=>H.key==="duration");if(K&&K.default){let H=parseFloat(K.default);if(H<.25)return"crimson";if(H<.33)return"amber"}}if(I==="MOTION"){let K=N.find(H=>H.key==="height");if(K&&K.default){let H=parseFloat(K.default);if(H>30)return"crimson";if(H>24)return"amber"}}return"lime"}function e(I,N){return I==="COLOR"?N==="crimson"?f.t("fxHintFlashBlock"):N==="amber"?f.t("fxHintFlashWarn"):f.t("fxHintFlashOk"):N==="crimson"?f.t("fxHintAmpBlock"):N==="amber"?f.t("fxHintAmpWarn"):f.t("fxHintAmpOk")}function l(I,N){let K=s(N),{keyframes:H,animation:G}=t(N,K),ie=c(I.name),se=K.params.filter(fe=>fe.type!=="select"),le=K.params.filter(fe=>fe.type==="select"),ge=n(ie,K.params),ve=ge==="crimson"?"BLOCK":ge==="amber"?"WARN":"OK",Te=e(ie,ge),$e="fx-anim-"+I.name.replace(/[^a-z0-9]/gi,"-"),Z=H&&G?T($e,H):"",te=G?`animation:${G};animation-play-state:running;`:"",re=se.map(fe=>{let Ie=parseFloat(fe.default)||0,ee=fe.min??0,W=fe.max??100,V=Math.max(0,Math.min(100,(Ie-ee)/(W-ee)*100)),X=(fe.label||"").match(/\(([^)]+)\)$/),ne=X?X[1]:"",ce=fe.label||fe.key;return`<div style="display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px">
          <span style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500">${y(ce)}</span>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong,#e2e8f0)">
            ${Ie}<span style="color:var(--color-text-muted);margin-left:2px">${y(ne)}</span>
          </span>
        </div>
        <div class="fx-slider-track">
          <div class="fx-slider-fill" style="width:${V}%"></div>
          <div class="fx-slider-knob" style="left:${V}%"></div>
        </div>
        <div class="fx-slider-minmax">
          <span>${ee}${y(ne)}</span><span>${W}${y(ne)}</span>
        </div>
      </div>`}).join("")||`<span style="font-size:11px;color:var(--color-text-muted)">${f.t("fxNoNumericParams")}</span>`,de=le.map(fe=>{let Ie=fe.options||[],ee=String(fe.default||""),W=Ie.map(V=>`<span class="fx-radio-btn${V.value===ee||V.label===ee?" is-active":""}">${y(V.label)}</span>`).join("");return`<div>
        <div style="font-size:11px;color:var(--color-text-strong,#e2e8f0);font-weight:500;margin-bottom:7px">${y(fe.label||fe.key)}</div>
        <div class="fx-radio-group">${W||"<span>\u2014</span>"}</div>
      </div>`}).join(""),oe=["dark","light","photo"].map(fe=>{let Ie=fe==="light"?"#0F172A":"#ffffff";return`<div class="fx-preview-cell is-${fe}">
        <span class="fx-preview-bg-label">${fe.toUpperCase()}</span>
        <span class="fx-preview-text" style="${te}color:${Ie}">ABC</span>
      </div>`}).join(""),pe=`${Z}<div class="fx-param-body">
      <div>
        <div class="fx-section-head">${f.t("fxSectionParams")}</div>
        <div style="display:flex;flex-direction:column;gap:14px">${re}</div>
      </div>`;return de&&(pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("fxSectionControls")}</div>
        <div style="display:flex;flex-direction:column;gap:12px">${de}</div>
      </div>`),pe+=`<div class="fx-divider"></div>
      <div>
        <div class="fx-section-head">${f.t("uiLivePreview")}</div>
        <div class="fx-preview-3">${oe}</div>
      </div>
      <div class="fx-warn-box${ge!=="lime"?" is-"+ge:""}">
        <span class="fx-warn-chip${ge!=="lime"?" is-"+ge:""}">${ve}</span>
        <span class="fx-warn-text">${y(Te)}</span>
      </div>
    </div>`,pe}async function w(I){a.selected=I.name;let N=document.getElementById("effectsInspector"),K=document.getElementById("effectsInspectorTitle"),H=document.getElementById("effectsInspectorKicker"),G=document.getElementById("effectsInspectorBody");if(N){document.getElementById("effectsInspectorReload")?.removeAttribute("disabled"),document.getElementById("effectsInspectorEdit")?.removeAttribute("disabled"),K&&(K.textContent=I.label||I.name),H&&(H.textContent="LOADING"),G&&(G.className="hud-inspector-body",G.textContent="# "+f.t("fxYamlLoading")),document.querySelectorAll(".hud-effect-card").forEach(ie=>{ie.classList.toggle("is-selected",ie.dataset.effectName===I.name)});try{let ie=await u(`/admin/effects/${encodeURIComponent(I.name)}/content`),se=await ie.json().catch(()=>({}));if(ie.ok){let le=se.content||"";G&&(G.className="hud-inspector-body has-param-panel",G.innerHTML=l(I,le)),H&&(H.textContent=c(I.name))}else G&&(G.className="hud-inspector-body",G.textContent="# "+(se.error||f.t("effectLoadContentFailed"))),H&&(H.textContent="ERROR")}catch{G&&(G.className="hud-inspector-body",G.textContent="# "+f.t("effectsNetworkError")),H&&(H.textContent="NETWORK")}}}function A(){let I=document.getElementById("effectsInspectorReload"),N=document.getElementById("effectsInspectorEdit");I?.addEventListener("click",async()=>{if(!a.selected){g(f.t("fxSelectFirst"),!1);return}let K=a.all.find(H=>H.name===a.selected);K&&await w(K)}),N?.addEventListener("click",()=>{if(!a.selected){g(f.t("fxSelectFirst"),!1);return}document.querySelector(`.hud-effect-card[data-effect-name="${CSS.escape(a.selected)}"]`)?.querySelector('[data-role="edit"]')?.click()})}new MutationObserver(()=>{document.getElementById("effectsInspector")&&!document.getElementById("effectsInspector").dataset.wired&&(document.getElementById("effectsInspector").dataset.wired="1",A())}).observe(document.body,{childList:!0,subtree:!0});function C(I){let N=K=>f.t(K);return`
      <div id="sec-effects" class="admin-ui-group admin-master-toggle admin-master-toggle--slim lg:col-span-2">
        <div class="admin-ui-group-row is-tall admin-master-toggle__row">
          <span class="lbl">${N("effectsSetting")}
            <span class="sub admin-master-toggle__state" data-on="${I}">${N(I?"effectsEnabledMsg":"effectsDisabledMsg")}</span>
          </span>
          <span class="admin-master-toggle__spacer"></span>
          <div class="relative inline-block w-12 align-middle select-none transition duration-200 ease-in flex-shrink-0">
            <input type="checkbox" name="Effects" id="toggle-Effects" role="switch" aria-checked="${I}" aria-label="${N("effectsSetting")}" class="toggle-checkbox absolute block w-7 h-7 rounded-full bg-white border-4 appearance-none cursor-pointer" ${I?"checked":""} />
            <label for="toggle-Effects" class="toggle-label block overflow-hidden h-7 rounded-full cursor-pointer" style="background:var(--color-bg-elevated)"></label>
          </div>
        </div>
      </div>`}function O(){let I=N=>f.t(N);return`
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
      </div>`}function Q(I,N){I.checked=N,I.setAttribute("aria-checked",String(N));let K=document.querySelector("#sec-effects .admin-master-toggle__state");K&&(K.dataset.on=String(N),K.textContent=f.t(N?"effectsEnabledMsg":"effectsDisabledMsg"))}function U(I){let N=document.getElementById("toggle-Effects");N&&N.addEventListener("change",async()=>{let K=N.checked,H=f.t("settingsUpdated");try{let G=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:"Effects",enabled:K})}),ie=await G.json().catch(()=>({}));if(!G.ok){Q(N,!K),window.showToast(ie.error||f.t("updateFailed"),!1);return}I&&(Array.isArray(I.Effects)||(I.Effects=[!1,"","",""]),I.Effects[0]=K),Q(N,K),window.showToast(H,!0)}catch(G){console.error("Effects toggle failed:",G),Q(N,!K),window.showToast(f.t("updateFailed"),!1)}})}function z(I,N){if(!I)return;let K=N&&N.Effects?N.Effects[0]!==!1:!0;I.insertAdjacentHTML("beforeend",C(K)),I.insertAdjacentHTML("beforeend",O()),U(N)}window.AdminEffects={init:h,renderPage:z}})()});var pt=be(()=>{(function(){"use strict";var u={};window.DanmuEvents={on:function(g,f){u[g]||(u[g]=[]),u[g].push(f)},off:function(g,f){u[g]=(u[g]||[]).filter(function(T){return T!==f})},emit:function(g,f){(u[g]||[]).forEach(function(T){T(f)})}}})()});var ft=be(()=>{(function(){"use strict";let u="sec-events",g="/admin/audit?limit=200",T=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(p){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[p]})},F={events:[],filterSev:"all",filterCat:"all",timer:0};function P(E){let p=(E.source||E.kind||"").toLowerCase(),o=(E.action||"").toLowerCase();return p.includes("plugin")||o.includes("plugin")?"plugin":p.includes("webhook")||o.includes("webhook")?"webhook":p.includes("rate")||o.includes("rate")||o.includes("limit")?"rate":p.includes("filter")||o.includes("filter")?"filter":p.includes("overlay")||o.includes("overlay")||p==="broadcast"?"overlay":p.includes("backup")||o.includes("backup")?"backup":p.includes("msg")||p==="messaging"?"msg":p.includes("ws")||p==="websocket"?"ws":"system"}let R=/(fail|error|revoke|ban|kill|denied|reject|oom)/i,x=/(warn|timeout|degraded|retry|slow|throttle|standby)/i;function D(E){let p=(E.action||E.kind||"").toLowerCase();return E.severity?E.severity:R.test(p)?"error":x.test(p)?"warn":"info"}function L(E){let p=E.source||"system",o=E.action||E.kind||"";return o?`${p.toUpperCase()}_${o.toUpperCase()}`:p.toUpperCase()}function _(E){if(!E)return"\u2014";let p=new Date(E*1e3),o=h=>String(h).padStart(2,"0");return`${o(p.getHours())}:${o(p.getMinutes())}:${o(p.getSeconds())}`}function k(E){if(E.message)return E.message;let p=E.meta||{},o=[];if(p.from&&p.to)o.push(`${p.from} \u2192 ${p.to}`);else if(p.text_preview)o.push(`"${p.text_preview.slice(0,60)}"`);else if(Object.keys(p).length){let h=Object.keys(p).slice(0,3);for(let c of h)o.push(`${c}=${JSON.stringify(p[c]).slice(0,30)}`)}return o.length?o.join(" \xB7 "):`${E.source||"system"}.${E.action||E.kind||"?"}`}function v(){return`
      <div id="${u}" class="admin-ev-v4 hud-page-stack lg:col-span-2" style="display:none">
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
      </div>`}function B(){let E=document.querySelector("[data-ev-rows]");if(!E)return;let p=F.events,o=p.filter(a=>!(F.filterSev!=="all"&&D(a)!==F.filterSev||F.filterCat!=="all"&&P(a)!==F.filterCat));o.length===0?(E.innerHTML="",window.AdminEmpty?E.appendChild(window.AdminEmpty.render("events")):E.innerHTML='<div class="admin-ev-v4__empty">'+ServerI18n.t("evNoEvents")+"</div>"):E.innerHTML=o.map(a=>{let i=D(a);return`
          <div class="admin-ev-v4__row" data-sev="${i}">
            <span class="admin-ev-v4__cell admin-ev-v4__time">${T(_(a.ts))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__sev">
              <span class="admin-ev-v4__sev-dot" data-sev="${i}"></span>
            </span>
            <span class="admin-ev-v4__cell admin-ev-v4__type" data-sev="${i}">${T(L(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__actor">${T(a.actor||"system")}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__msg">${T(k(a))}</span>
            <span class="admin-ev-v4__cell admin-ev-v4__link"></span>
          </div>`}).join("");let h={all:p.length,info:0,warn:0,error:0};for(let a of p)h[D(a)]+=1;Object.keys(h).forEach(a=>{let i=document.querySelector(`[data-ev-cnt="${a}"]`);i&&(i.textContent=String(h[a]))});let c=document.querySelector("[data-ev-total]");c&&(c.textContent=`${o.length} / ${p.length}`)}async function S(){try{let E=await fetch(g,{credentials:"same-origin"});if(!E.ok)return;let p=await E.json();F.events=Array.isArray(p.events)?p.events:[],B()}catch{}}function $(){let E=document.getElementById(u);E&&E.addEventListener("click",p=>{let o=p.target.closest("[data-ev-sev]");if(o){E.querySelectorAll("[data-ev-sev]").forEach(a=>a.classList.toggle("is-active",a===o)),F.filterSev=o.dataset.evSev,B();return}let h=p.target.closest("[data-ev-cat]");if(h){E.querySelectorAll("[data-ev-cat]").forEach(a=>a.classList.toggle("is-active",a===h)),F.filterCat=h.dataset.evCat,B();return}let c=p.target.closest("[data-ev-action]");if(c){if(c.dataset.evAction==="refresh")S();else if(c.dataset.evAction==="export"){let a=new Blob([JSON.stringify(F.events,null,2)],{type:"application/json"}),i=URL.createObjectURL(a),d=document.createElement("a");d.href=i,d.download=`events-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"")}.json`,document.body.appendChild(d),d.click(),d.remove(),URL.revokeObjectURL(i),window.showToast?.(ServerI18n.t("evToastDownloaded"),!0)}}})}function M(){let E=document.querySelector(".admin-dash-grid"),p=document.getElementById(u);if(!p)return;let h=(E?.dataset.activeLeaf||(location.hash||"").replace("#/","")||"")==="events";p.style.display=h?"":"none",h?(S(),F.timer||(F.timer=setInterval(S,15e3))):F.timer&&(clearInterval(F.timer),F.timer=0)}function j(){let E=document.getElementById("settings-grid");!E||document.getElementById(u)||(E.insertAdjacentHTML("beforeend",v()),$(),M())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(u)&&j(),M()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",M),document.addEventListener("admin-panel-rendered",()=>{j(),M()}),j()})})()});var vt=be(()=>{(function(){"use strict";let u="sec-modqueue",g="/admin/modqueue/list",F=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},P=new Set,R={pending:[],approved:[],rejected:[],stats:{throughput:0,avg_review_sec:0,auto_reject_pct:0},timer:0,countdownTimer:0,lastUpdated:null,readFailed:!1,autoRejectSec:30},x={high:"var(--color-danger, #ff4d4f)",medium:"var(--color-warning, #fbbf24)",low:"var(--color-text-muted, #94a3b8)"},D={high:"modqueueSevHigh",medium:"modqueueSevMedium",low:"modqueueSevLow"};function L(i){let d=0,r=String(i||"");for(let m=0;m<r.length;m++)d=d*31+r.charCodeAt(m)&65535;return d%360}function _(i){let d=i.created_at_ms??i.created_at*1e3;if(!Number.isFinite(d))return null;let r=(Date.now()-d)/1e3,m=Math.max(0,R.autoRejectSec-r);return Math.ceil(m)}function k(i,d){let r=(i.severity||"low").toLowerCase(),m=x[r]||x.low,y=L(i.fp),s=String(i.fp||"\u2014").slice(0,8),t=i.nick||i.nickname||ServerI18n.t("audienceAnonymous"),n=(t||"?").slice(0,2).toUpperCase(),e=d==="pending"?_(i):null,l=d==="pending"?`
      <div class="admin-mq-card__actions">
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--approve" data-mq-action="approve" data-mq-id="${F(i.id||"")}">${F(ServerI18n.t("modqueueApproveBtn"))}</button>
        <button type="button" class="admin-mq-card__btn admin-mq-card__btn--reject" data-mq-action="reject" data-mq-id="${F(i.id||"")}">${F(ServerI18n.t("modqueueRejectBtn"))}</button>

      </div>`:"",w=d==="approved"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--ok">
          <span class="admin-mq-card__stamp-dot"></span>
          ${F(ServerI18n.t("modqueueStampApproved"))} \xB7 ${F(i.resolved_by||"admin")} \xB7 ${F(i.resolved_ago||"")}
        </div>`:d==="rejected"?`<div class="admin-mq-card__stamp admin-mq-card__stamp--rej">
          <span class="admin-mq-card__stamp-dot"></span>${i.auto_rejected?`${F(ServerI18n.t("modqueueStampAutoRejected"))} \xB7 ${F(ServerI18n.t("modqueueAutoRejectTimeout",{n:R.autoRejectSec}))}`:`${F(ServerI18n.t("modqueueStampRejected"))} \xB7 ${F(i.resolved_by||"admin")} \xB7 ${F(i.resolved_ago||"")}`}
        </div>`:"",A=d==="pending"&&e!=null?`
      <span class="admin-mq-card__countdown">
        <span class="admin-mq-card__countdown-dot"></span><span data-mq-seconds>${e}s</span>
      </span>`:"";return`
      <div class="admin-mq-card" data-mq-id="${F(i.id||"")}" data-mq-sev="${F(r)}" style="--mq-sev:${m}">
        <div class="admin-mq-card__head">
          <span class="admin-mq-card__avatar" style="background: oklch(0.65 0.18 ${y})">${F(n)}</span>
          <div class="admin-mq-card__id">
            <div class="admin-mq-card__nick">@${F(t)}</div>
            ${i.fp?`<div class="admin-mq-card__fp">fp:${F(s)}</div>`:""}
          </div>
          <div class="admin-mq-card__time">${F(i.time||"")}</div>
        </div>
        <div class="admin-mq-card__body">${F(i.content||i.text||"")}</div>
        <div class="admin-mq-card__meta">
          <span class="admin-mq-card__sev" style="--mq-sev:${m}">${F(ServerI18n.t(D[r]||D.low))}</span>
          <span class="admin-mq-card__rule">${F(ServerI18n.t("modqueueRuleLabel"))}: ${F(i.rule||i.matched_rule||"?")}</span>
          ${A}
        </div>
        ${l}
        ${w}
      </div>`}function v(i,d,r){if(!i)return;let m=JSON.stringify([document.documentElement.lang,R.autoRejectSec,d]);i._snapshot!==m&&(i._snapshot=m,i.innerHTML=d.map(y=>k(y,r)).join(""))}function B(){let i=document.querySelector("[data-mq-col-pending]");i&&R.pending.forEach((d,r)=>{let m=i.children[r]?.querySelector("[data-mq-seconds]");if(m){let y=_(d)+"s";m.textContent!==y&&(m.textContent=y)}})}function S(){let i=document.getElementById(u);if(!i)return;i.querySelectorAll("[data-mq-bulk]").forEach(r=>{r.disabled=!0}),i.querySelector(".admin-mq__body").hidden=!0;let d=i.querySelector("[data-mq-empty]");d&&window.AdminEmpty&&(d.hidden||!d.childElementCount)&&(d.hidden=!1,d.innerHTML="",d.appendChild(window.AdminEmpty.renderCustom({icon:"\u2713",title:ServerI18n.t("modqueueEmptyTitle"),desc:ServerI18n.t("modqueueEmptyDesc"),accent:"var(--color-ink-success)",actionLabel:ServerI18n.t("modqueueEmptyAction"),action:function(){location.hash="#/live"},extra:'<a href="#/audit" style="color: var(--color-ink-accent); text-decoration:underline">'+ServerI18n.t("modqueueEmptyAuditLink")+"</a>"})))}function $(){let i=document.getElementById(u);if(!i)return;let d=R.pending.length+R.approved.length+R.rejected.length,r=i.querySelector("[data-mq-status]"),m=R.readFailed?R.lastUpdated?ServerI18n.t("mqReadStale",{time:R.lastUpdated.toLocaleTimeString(ServerI18n.dateLocale?.())}):ServerI18n.t("mqReadFailed"):ServerI18n.t(R.lastUpdated?"mqQueueHealthy":"loading");if(r.textContent!==m&&(r.textContent=m),r.classList.toggle("is-stale",R.readFailed),d===0&&(R.readFailed||!R.lastUpdated)){R.lastUpdated||i.querySelectorAll("[data-mq-cnt-pending], [data-mq-cnt-approved], [data-mq-cnt-rejected]").forEach(n=>{n.textContent!=="\u2014"&&(n.textContent="\u2014")}),i.querySelector("[data-mq-empty]").hidden=!0,i.querySelector(".admin-mq__body").hidden=!0,i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=!0});return}i.querySelector(".admin-mq__body").hidden=!1;let y=i.querySelector("[data-mq-empty]");y&&d&&(y.hidden=!0),v(i.querySelector("[data-mq-col-pending]"),R.pending,"pending"),v(i.querySelector("[data-mq-col-approved]"),R.approved,"approved"),v(i.querySelector("[data-mq-col-rejected]"),R.rejected,"rejected");let s=(n,e)=>{i.querySelectorAll(n).forEach(l=>{l.textContent=String(e)})};s("[data-mq-cnt-pending]",R.pending.length),s("[data-mq-cnt-approved]",R.approved.length),s("[data-mq-cnt-rejected]",R.rejected.length);let t=R.readFailed||R.pending.length===0;s("[data-mq-autoreject]",R.autoRejectSec+"s"),i.querySelectorAll("[data-mq-action]").forEach(n=>{n.disabled=R.readFailed||P.has(n.dataset.mqId)}),i.querySelectorAll("[data-mq-bulk]").forEach(n=>{n.disabled=t}),s("[data-mq-throughput]",R.stats.throughput.toFixed?R.stats.throughput.toFixed(1):R.stats.throughput),s("[data-mq-avg-review]",R.stats.avg_review_sec.toFixed?R.stats.avg_review_sec.toFixed(1):R.stats.avg_review_sec),s("[data-mq-auto-rate]",Math.round(R.stats.auto_reject_pct||0)+"%"),d===0&&S()}let M=0,j=0;async function E(){let i=++M;try{let d=await fetch(g,{credentials:"same-origin"});if(!d.ok)throw new Error("HTTP "+d.status);let r=await d.json();if(![r.pending,r.approved,r.rejected].every(Array.isArray))throw new Error("Invalid queue");if(i<j)return;R.version=r.control_version,R.pending=r.pending,R.approved=r.approved,R.rejected=r.rejected,R.lastUpdated=new Date,R.readFailed=!1,Object.assign(R.stats,r.stats),typeof r.auto_reject_sec=="number"&&(R.autoRejectSec=r.auto_reject_sec)}catch{if(i<j)return;R.readFailed=!0}j=i,!R.readFailed&&R.timer&&window.AdminLiveFeed?.updatePending?.(R.pending.length),$()}async function p(i,d,r){if(window.csrfFetch)try{let m=await window.csrfFetch("/admin/modqueue/"+d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:i,...r||{}})});if(m.ok){let y=(r?.action||d)==="approve",s=d==="bulk"?ServerI18n.t(y?"mqBulkApproved":"mqBulkRejected",{n:(await m.json()).applied}):ServerI18n.t(y?"modqueueToastApproved":"modqueueToastRejected");return window.showToast?.(s,!0),E()}else{if(m.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),E();let y=await m.json().catch(()=>({}));window.showToast&&window.showToast(ServerI18n.t("modqueueToastActionFailed",{msg:y.error||""}),!1)}}catch{window.showToast&&window.showToast(ServerI18n.t("modqueueToastNetworkError"),!1)}}function o(){return`
      <div id="${u}" class="admin-mq hud-page-stack lg:col-span-2" data-tpl="B" style="display:none">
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
      </div>`}function h(){let i=document.getElementById(u);i&&i.addEventListener("click",async d=>{let r=d.target.closest("[data-mq-action]");if(r){let y=r.dataset.mqId,s=r.dataset.mqAction;if(R.readFailed||P.has(y))return;P.add(y),r.parentNode.querySelectorAll("button").forEach(t=>{t.disabled=!0});try{await p(y,s)}finally{P.delete(y),i.querySelectorAll("[data-mq-action]").forEach(t=>{t.dataset.mqId===y&&(t.disabled=R.readFailed)})}return}let m=d.target.closest("[data-mq-bulk]");if(m){let y=R.version??null,s=m.dataset.mqBulk,t=s==="approve-low";if(!await window.HudConfirm?.open({icon:t?"\u2713":"\u2298",title:t?ServerI18n.t("modqueueBulkApproveTitle"):ServerI18n.t("modqueueBulkRejectTitle"),subtitle:ServerI18n.t("cfmSubBulkModeration"),severity:t?"warn":"danger",body:t?ServerI18n.t("modqueueBulkApproveBody"):ServerI18n.t("modqueueBulkRejectBody"),confirmLabel:t?ServerI18n.t("modqueueBulkApproveConfirm"):ServerI18n.t("modqueueBulkRejectConfirm")})||R.readFailed)return;let e=s.startsWith("approve")?"approve":"reject",l=s.endsWith("low")?"low":"high";p(null,"bulk",{action:e,severity:l,expected_version:y})}})}function c(){let i=document.querySelector(".admin-dash-grid"),d=document.getElementById(u);if(!d)return;let r=(location.hash||"").replace("#/","").split("/"),m=i?.dataset.activeRoute||r[0]||"",y=i?.dataset.activeLeaf||r[1]||"",s=m==="modqueue"||m==="moderation"&&(y==="queue"||y===""||y==="moderation");d.style.display=s?"":"none",s&&!document.hidden?(R.timer||(E(),R.timer=setInterval(E,4e3)),R.countdownTimer||(R.countdownTimer=setInterval(B,1e3))):(R.timer&&(clearInterval(R.timer),R.timer=0),R.countdownTimer&&(clearInterval(R.countdownTimer),R.countdownTimer=0))}function a(){let i=document.getElementById("moderation-grid")||document.getElementById("settings-grid");!i||document.getElementById(u)||(i.insertAdjacentHTML("beforeend",o()),h(),$(),c())}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG?.session?.logged_in)return;new MutationObserver(function(){(document.getElementById("moderation-grid")||document.getElementById("settings-grid"))&&!document.getElementById(u)&&a(),c()}).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",c),document.addEventListener("visibilitychange",c),document.addEventListener("admin-panel-rendered",()=>{a(),c()}),a()})})()});var ht=be(()=>{(function(){"use strict";let u="sec-modbans-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function($){return String($).replace(/[&<>"']/g,function(M){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[M]})},f=[{label:"1h",val:3600},{label:"6h",val:21600},{label:"24h",val:86400,defaultPick:!0},{label:"7d",val:604800},{labelKey:"modbansPermanent",val:0,permanent:!0}],T={fingerprint:"\u25C9",ip:"\u2299",nick:"@"},F={fingerprint:"FP",ip:"IP",nick:"NICK"};async function P(){try{let $=await fetch("/admin/mod/bans/list",{credentials:"same-origin"});if(!$.ok)return;let M=await $.json();D(Array.isArray(M.bans)?M.bans:[])}catch{}}function R($){if(!$||$<=0)return"\u2014";let M=Math.floor($/86400),j=Math.floor($%86400/3600),E=Math.floor($%3600/60);return M>0?`${M}d ${j}h`:j>0?`${j}h ${E}m`:`${E}m`}function x($){let M=$.target_kind;return M==="fingerprint"?`fp:${($.target||"").slice(0,8)}`:M==="nick"?`@${$.target}`:$.target||"\u2014"}function D($){let M=document.querySelector("[data-modbans-list]");if(!M)return;let j=document.querySelector("[data-modbans-count]");if(j&&(j.textContent=String($.length)),$.length===0){M.innerHTML="";let E=window.AdminEmpty.render("blacklist");E.dataset.emptyKind="modbans",M.appendChild(E);return}M.innerHTML=$.map(function(E){let p=E.status==="expired",o=E.status==="permanent",h="admin-modbans-chip is-"+E.status,c=o?ServerI18n.t("modbansPermanent"):p?ServerI18n.t("modbansExpiredAuto"):ServerI18n.t("modbansRemaining",{time:R(E.remaining_s)}),a=encodeURIComponent(E.target_kind)+"|"+encodeURIComponent(E.target);return`
        <div class="admin-modbans-row ${p?"is-expired":""}">
          <span class="admin-modbans-target">${g(x(E))}</span>
          <span class="admin-modbans-kind">${g(F[E.target_kind]||E.target_kind)}</span>
          <span class="admin-modbans-reason">${g(E.reason||"\u2014")}</span>
          <span class="${h}">
            ${E.status==="active"?'<span class="admin-modbans-chip-pulse"></span>':""}
            ${g(c)}
          </span>
          <button type="button" class="admin-modbans-unban" data-modbans-unban="${a}"
            ${p?"disabled":""}
            title="${p?ServerI18n.t("modbansAutoUnbanned"):ServerI18n.t("modbansUnbanTitle")}">
            ${p?"\u2014":ServerI18n.t("modbansUnban")}
          </button>
        </div>`}).join("")}function L($){let M=$||{},j=M.kind||"ban",E=window.HudConfirm,p=!M.target,o=M.target_kind||"fingerprint",h=M.target||"";return new Promise(function(c){if(!E){c(!1);return}let a=86400,i=!1,d=12,r="hour",m=document.createElement("div");m.className="admin-modbans-modal-body",m.innerHTML=`
        <div class="admin-modbans-modal-target">
          <span class="admin-modbans-modal-target-icon" data-modbans-target-icon>${g(T[o]||"?")}</span>
          <div>
            <div class="admin-ui-monolabel" data-modbans-target-label>${g(F[o]||"?")} ${g((j||"ban").toUpperCase())}</div>
            <div class="admin-modbans-modal-target-val" data-modbans-target-val>${g(h?x({target_kind:o,target:h}):"\u2014")}</div>
          </div>
        </div>
        ${p?`
        <div class="admin-modbans-modal-row">
          <div class="admin-ui-monolabel">${ServerI18n.t("modbansTargetLabel")}</div>
          <div class="admin-modbans-modal-presets" data-modbans-kinds>
            ${["fingerprint","ip","nick"].map(function(H){return`<button type="button" class="admin-modbans-modal-preset${H===o?" is-active":""}"
                data-modbans-target-kind="${H}">${g(T[H])} ${g(F[H])}</button>`}).join("")}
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
        <div class="admin-modbans-modal-hint">${ServerI18n.t("modbansHint")}</div>`;let y=m.querySelector("[data-modbans-custom-row]"),s=m.querySelector("[data-modbans-custom-input]"),t=m.querySelector("[data-modbans-custom-seconds]"),n=m.querySelector("[data-modbans-when]"),e=m.querySelector("[data-modbans-custom]"),l=m.querySelector("[data-modbans-target]"),w=m.querySelector("[data-modbans-target-icon]"),A=m.querySelector("[data-modbans-target-label]"),b=m.querySelector("[data-modbans-target-val]"),C=function(){w.textContent=T[o]||"?",A.textContent=`${F[o]||"?"} ${(j||"ban").toUpperCase()}`,b.textContent=h?x({target_kind:o,target:h}):"\u2014"},O=function(){return Math.max(1,parseInt(s.value,10)||1)*(r==="day"?86400:3600)},Q=function(){if(a===0){n.textContent=ServerI18n.t("modbansWhenPermanent"),n.classList.remove("is-custom");return}let H=new Date(Date.now()+a*1e3),G=se=>String(se).padStart(2,"0"),ie=`${H.getFullYear()}-${G(H.getMonth()+1)}-${G(H.getDate())} ${G(H.getHours())}:${G(H.getMinutes())}`;i?(n.textContent=ServerI18n.t("modbansWhenCustom",{n:d,unit:ServerI18n.t(r==="day"?"modbansDay":"modbansHour"),stamp:ie}),n.classList.add("is-custom")):(n.textContent=ServerI18n.t("modbansWhenPreset",{dur:R(a),stamp:ie}),n.classList.remove("is-custom"))},U=function(){let H=O();t.textContent=`= ${H.toLocaleString()}s`,i&&(d=Math.max(1,parseInt(s.value,10)||1),a=H,Q())},z=m.querySelector("[data-modbans-presets]"),I=function(){i=!0,y.hidden=!1,z.querySelectorAll(".admin-modbans-modal-preset").forEach(function(H){H.classList.toggle("is-active",H===e)}),U()},N=function(H){i=!1,y.hidden=!0,z.querySelectorAll(".admin-modbans-modal-preset").forEach(function(G){G.classList.toggle("is-active",G===H)})};C(),Q(),U(),m.addEventListener("click",function(H){let G=H.target.closest("[data-modbans-target-kind]");if(G){o=G.dataset.modbansTargetKind,G.parentElement.querySelectorAll("[data-modbans-target-kind]").forEach(function(le){le.classList.toggle("is-active",le===G)}),C();return}if(H.target.closest("[data-modbans-custom]")){I();return}let ie=H.target.closest("[data-modbans-custom-unit]");if(ie){r=ie.dataset.modbansCustomUnit||"hour",m.querySelectorAll("[data-modbans-custom-unit]").forEach(function(le){le.classList.toggle("is-active",le===ie)}),U();return}let se=H.target.closest("[data-modbans-duration]");se&&(a=parseInt(se.dataset.modbansDuration,10)||0,N(se),Q())}),s.addEventListener("input",U),l&&l.addEventListener("input",function(){h=l.value.trim(),C()});let K=m.querySelector("[data-modbans-reason]");E.open({icon:"\u2298",title:ServerI18n.t("modbansModalTitle"),subtitle:ServerI18n.t("cfmSubBanTimed"),severity:"danger",confirmLabel:ServerI18n.t("modbansConfirmBan"),cancelLabel:ServerI18n.t("cancel"),body:m,width:480}).then(function(H){if(!H){c(!1);return}if(!h){window.showToast&&window.showToast(ServerI18n.t("modbansToastNeedTarget"),!1),c(!1);return}a===0?E.open({icon:"\u26A0",title:ServerI18n.t("modbansConfirmPermTitle"),subtitle:ServerI18n.t("cfmSubBanPermanent"),severity:"warn",confirmLabel:ServerI18n.t("modbansConfirmPermLabel"),cancelLabel:ServerI18n.t("modbansBack"),body:ServerI18n.t("modbansConfirmPermBody",{target:`<b>${g(x({target_kind:o,target:h}))}</b>`})}).then(function(G){if(!G){c(!1);return}_(o,h,a,K.value.trim(),j).then(c)}):_(o,h,a,K.value.trim(),j).then(c)})})}async function _($,M,j,E,p){try{let o=await(window.csrfFetch||fetch)("/admin/mod/bans/add",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:$,target:M,duration_s:j,reason:E||"",kind:p||"ban"})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return window.showToast&&window.showToast(j===0?ServerI18n.t("modbansToastPermBanned"):ServerI18n.t("modbansToastBanned",{dur:R(j)}),!0),P(),!0}catch(o){return window.showToast&&window.showToast(ServerI18n.t("modbansToastBanFailed",{msg:o.message||ServerI18n.t("modbansUnknownError")}),!1),!1}}async function k($){let M=($||"").split("|");if(M.length!==2)return;let j=decodeURIComponent(M[0]),E=decodeURIComponent(M[1]);try{let p=await(window.csrfFetch||fetch)("/admin/mod/bans/remove",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({target_kind:j,target:E})});if(!p.ok)throw new Error(`HTTP ${p.status}`);window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanned"),!0),P()}catch(p){window.showToast&&window.showToast(ServerI18n.t("modbansToastUnbanFailed",{msg:p.message||ServerI18n.t("modbansUnknownError")}),!1)}}function v(){return`
      <div id="${u}" style="display:none" class="admin-modbans-page hud-page-stack lg:col-span-2">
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
      </div>`}function B(){let $=document.getElementById(u);if(!$||$.dataset.modbansBound==="1")return;$.dataset.modbansBound="1",$.addEventListener("click",function(j){if(j.target.closest("[data-modbans-add]")){L({kind:"ban"});return}let E=j.target.closest("[data-modbans-unban]");E&&!E.disabled&&k(E.dataset.modbansUnban)});let M=$.querySelector("[data-modbans-list]");M&&window.AdminSkeletons&&!M.children.length&&M.appendChild(window.AdminSkeletons.listRows({rows:4}))}function S(){let $=document.getElementById("settings-grid");!$||document.getElementById(u)||($.insertAdjacentHTML("beforeend",v()),B())}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",S),S(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(u),intervalMs:3e4,tick:P}))}),window.ModBans={openPicker:L,refreshList:P,formatTarget:x,formatRemaining:R}})()});var gt=be(()=>{(function(){"use strict";let u="admin-mobile-nav-root",g=[{id:"live",route:"live",icon:"\u25B6",label:"Live"},{id:"moderation",route:"moderation",icon:"\u2298",labelKey:"adminRouteTitle_moderation",badgeKey:"pending"},{id:"polls",route:"polls",icon:"\u22B7",labelKey:"adminRouteTitle_polls"},{id:"assets",route:"assets",icon:"\u229E",labelKey:"mnavTabAssets"},{id:"more",route:null,icon:"\u22EF",labelKey:"mnavMore"}],f=[{route:"overlay",icon:"\u25A3",labelKey:"adminRouteTitle_overlay",descKey:"mnavDescOverlay"},{route:"viewer",icon:"\u25D0",labelKey:"adminRouteTitle_viewer",descKey:"mnavDescViewer"},{route:"effects",icon:"\u2726",labelKey:"mnavEffects",descKey:"mnavDescEffects"},{route:"widgets",icon:"\u25A5",labelKey:"adminNavWidgets"},{route:"history",icon:"\u25F7",labelKey:"adminRouteTitle_history",descKey:"mnavDescHistory"},{route:"system",icon:"\u25EB",labelKey:"adminNavSystem",descKey:"mnavDescSystem"}],T={dashboard:"live",messages:"live",broadcast:"overlay","viewer-config":"viewer",display:"viewer",themes:"viewer",appearance:"viewer",security:"system",backup:"system",integrations:"system",extensions:"system",firetoken:"system",webhooks:"system",plugins:"system","api-tokens":"system",scheduler:"system",automation:"system",modqueue:"moderation",modbans:"moderation",fingerprints:"moderation",ratelimit:"moderation",audit:"history",replay:"history",fonts:"assets"},F=!1;function P(){return`
      <nav id="${u}" class="admin-mobile-nav" data-overflow="closed" aria-label="Mobile navigation">
        <div class="admin-mobile-nav__backdrop" data-mn-backdrop hidden></div>
        <div class="admin-mobile-nav__overflow" data-mn-overflow id="admin-mobile-more-menu" hidden>
          ${f.map(v=>`
            <button type="button" class="admin-mobile-nav__o-row" data-mn-route="${v.route}">
              <span class="admin-mobile-nav__o-icon">${v.icon}</span>
              <span class="admin-mobile-nav__o-txt">
                <span class="admin-mobile-nav__o-label" data-i18n="${v.labelKey}">${ServerI18n.t(v.labelKey)}</span>
                <span class="admin-mobile-nav__o-desc" ${v.descKey?`data-i18n="${v.descKey}"`:""}>${v.descKey?ServerI18n.t(v.descKey):""}</span>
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
          ${g.map(v=>`
            <button type="button" class="admin-mobile-nav__tab" data-mn-tab="${v.id}" data-mn-route="${v.route||""}" ${v.id==="more"?'aria-expanded="false" aria-controls="admin-mobile-more-menu"':'aria-current="false"'}>
              <span class="admin-mobile-nav__icon">${v.icon}</span>
              <span class="admin-mobile-nav__label" ${v.labelKey?`data-i18n="${v.labelKey}"`:""}>${v.labelKey?ServerI18n.t(v.labelKey):v.label}</span>
              ${v.badgeKey?`<span class="admin-mobile-nav__badge" data-mn-badge="${v.badgeKey}" hidden>0</span>`:""}
              <span class="admin-mobile-nav__active-line"></span>
            </button>`).join("")}
        </div>
      </nav>`}function R(){let v=(location.hash||"").replace(/^#\//,"").split("/")[0]||"",B=T[v]||v;return g.some(S=>S.id===B)?B:f.some(S=>S.route===B)?"more":""}function x(){let v=document.getElementById(u);if(!v)return;let B=R();v.querySelectorAll("[data-mn-tab]").forEach(S=>{S.classList.toggle("is-active",S.dataset.mnTab===B),S.dataset.mnTab!=="more"&&S.setAttribute("aria-current",S.dataset.mnTab===B?"page":"false")})}function D(v){let B=document.getElementById(u);if(!B)return;F=v,B.dataset.overflow=v?"open":"closed",B.querySelector("[data-mn-overflow]").hidden=!v,B.querySelector("[data-mn-backdrop]").hidden=!v;let S=B.querySelector("[data-mn-tab='more']");S?.classList.toggle("is-active",v),S?.setAttribute("aria-expanded",v?"true":"false")}function L(v){if(v.target.closest("[data-mn-backdrop]")){D(!1);return}if(v.target.closest("[data-mn-logout]")){D(!1);let $=document.getElementById("logoutButton");$&&$.click();return}let B=v.target.closest("[data-mn-tab]");if(B){if(B.dataset.mnTab==="more"){D(!F);return}if(D(!1),B.dataset.mnRoute){let M=B.querySelector('[data-mn-badge="pending"]:not([hidden])');location.hash="#/"+(M?"moderation/queue":B.dataset.mnRoute)}return}let S=v.target.closest("[data-mn-route]");S&&S.classList.contains("admin-mobile-nav__o-row")&&(D(!1),location.hash="#/"+S.dataset.mnRoute)}function _(){let v=0;function B(){let S=document.activeElement,$=S&&!S.readOnly&&(S.isContentEditable||S.tagName==="TEXTAREA"||S.tagName==="INPUT"&&/^(text|search|tel|email|url|password|number)$/.test(S.type));document.body.classList.toggle("admin-mobile-nav--hidden",!!$)}document.addEventListener("focusin",()=>{cancelAnimationFrame(v),v=requestAnimationFrame(B)}),document.addEventListener("focusout",()=>{cancelAnimationFrame(v),v=requestAnimationFrame(()=>setTimeout(B,50))})}function k(){document.getElementById(u)||window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&(document.body.insertAdjacentHTML("beforeend",P()),document.addEventListener("click",L),window.addEventListener("hashchange",()=>{D(!1),x()}),x(),_())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",k):k()})()});var bt=be(()=>{(function(){"use strict";var u="admin-session-expired-root",g=!1,f=null;function T(D,L){try{var _=window.ServerI18n&&ServerI18n.t(D);return _&&_!==D?_:L}catch{return L}}function F(){var D=document.getElementById(u);if(D&&D.remove(),document.body.classList.remove("is-session-expired"),g=!1,f&&f.focus)try{f.focus()}catch{}f=null}function P(D){if(D.key==="Tab"){var L=document.getElementById(u);if(L){var _=L.querySelectorAll("input, button");if(_.length){var k=_[0],v=_[_.length-1];D.shiftKey&&document.activeElement===k?(D.preventDefault(),v.focus()):!D.shiftKey&&document.activeElement===v&&(D.preventDefault(),k.focus())}}}}function R(){if(!(g||document.getElementById(u))){g=!0,f=document.activeElement,document.body.classList.add("is-session-expired");var D=document.createElement("div");D.id=u,D.className="admin-sx",D.setAttribute("role","alertdialog"),D.setAttribute("aria-modal","true"),D.setAttribute("aria-labelledby","admin-sx-title"),D.setAttribute("aria-describedby","admin-sx-body"),D.innerHTML='<div class="admin-sx__backdrop"></div><div class="admin-sx__panel"><h2 class="admin-sx__title" id="admin-sx-title" data-i18n="sxTitle">'+T("sxTitle","\u767B\u5165\u5DF2\u904E\u671F")+'</h2><p class="admin-sx__body" id="admin-sx-body" data-i18n="sxBody">'+T("sxBody","\u8ACB\u91CD\u65B0\u767B\u5165\u3002\u5927\u87A2\u5E55\u8207\u89C0\u773E\u4E0D\u53D7\u5F71\u97FF\uFF0C\u91CD\u65B0\u8F38\u5165\u5BC6\u78BC\u5373\u53EF\u56DE\u5230\u525B\u624D\u7684\u9801\u9762\u3002")+'</p><form class="admin-sx__form" data-sx-form><label class="admin-sx__label" for="admin-sx-password" data-i18n="sxPasswordLabel">'+T("sxPasswordLabel","\u7BA1\u7406\u5BC6\u78BC")+'</label><input class="admin-sx__input" type="password" id="admin-sx-password" name="password" autocomplete="current-password" required /><label class="admin-login-remember" for="admin-sx-remember"><input type="checkbox" id="admin-sx-remember" name="remember" value="1" /><span data-i18n="adminLoginRemember">'+T("adminLoginRemember","\u5728\u9019\u53F0\u88DD\u7F6E\u4FDD\u6301\u767B\u5165 30 \u5929")+'</span></label><p class="admin-login-remember-note" data-i18n="adminLoginRememberNote">'+T("adminLoginRememberNote","\u53EA\u5728\u81EA\u5DF1\u7684\u88DD\u7F6E\u52FE\u9078\uFF1B\u5171\u7528\u88DD\u7F6E\u8ACB\u4FDD\u6301\u672A\u52FE\u9078\u3002")+'</p><p class="admin-sx__error" data-sx-error role="alert" hidden></p><button type="submit" class="admin-sx__submit" data-i18n="sxSubmit">'+T("sxSubmit","\u91CD\u65B0\u767B\u5165")+"</button></form></div>",document.body.appendChild(D),document.addEventListener("keydown",P,!0);var L=D.querySelector("#admin-sx-password");setTimeout(function(){try{L.focus()}catch{}},30),D.querySelector("[data-sx-form]").addEventListener("submit",function(_){_.preventDefault(),x(D,L)})}}function x(D,L){var _=D.querySelector("[data-sx-error]"),k=D.querySelector(".admin-sx__submit");_.hidden=!0,k.disabled=!0;var v=new URLSearchParams;v.set("password",L.value),D.querySelector("#admin-sx-remember").checked&&v.set("remember","1");var B=window.__adminRawFetch||window.fetch;B.call(window,"/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"fetch",Accept:"application/json"},body:v.toString()}).then(function(S){return S.json().then(function($){return{status:S.status,data:$}},function(){return{status:S.status,data:{}}})}).then(function(S){if(k.disabled=!1,S.status===200&&S.data&&S.data.ok){var $=document.querySelector('meta[name="csrf-token"]');$&&S.data.csrf_token&&($.content=S.data.csrf_token),document.removeEventListener("keydown",P,!0),F(),document.dispatchEvent(new CustomEvent("admin:session-restored")),window.showToast&&window.showToast(T("sxToastBack","\u5DF2\u91CD\u65B0\u767B\u5165"),!0);return}S.status===429?_.textContent=T("sxLockedOut","\u5617\u8A66\u592A\u591A\u6B21\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u518D\u8A66\u3002"):_.textContent=T("sxWrongPassword","\u5BC6\u78BC\u4E0D\u6B63\u78BA\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),_.hidden=!1,L.select()}).catch(function(){k.disabled=!1,_.textContent=T("sxNetworkError","\u9023\u4E0D\u4E0A\u4F3A\u670D\u5668\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u3002"),_.hidden=!1})}window.AdminSessionExpired={open:R,close:F,isOpen:function(){return g}}})()});var yt=be(()=>{(function(){"use strict";let u="admin-reconnect-banner",F=0,P=0,R="ok",x=0,D=5e3,L=!1,_=0;function k(c){if(R!==c){if(R=c,c==="ok"||c==="dismissed"){B(),c==="ok"&&(F=0,P=0,D=5e3);return}v()}}function v(){let c=document.getElementById(u);c||(c=document.createElement("div"),c.id=u,c.className="admin-rcb",c.setAttribute("role","status"),c.setAttribute("aria-live","polite"),document.body.insertBefore(c,document.body.firstChild)),c.dataset.state=R;let a=R==="exhausted",i=a?"admin-rcb--crimson":"admin-rcb--amber";c.className=`admin-rcb ${i}`,c.innerHTML=a?$():S(),c.querySelector("[data-rcb-action='retry']")?.addEventListener("click",j),c.querySelector("[data-rcb-action='dismiss']")?.addEventListener("click",()=>k("dismissed")),document.body.classList.toggle("admin-rcb-active",!0),document.body.classList.toggle("admin-rcb-exhausted",a),_||(_=setInterval(M,250))}function B(){let c=document.getElementById(u);c&&c.remove(),document.body.classList.remove("admin-rcb-active","admin-rcb-exhausted"),_&&(clearInterval(_),_=0)}function S(){let c=Math.max(0,(x-Date.now())/1e3),a=D/1e3,i=Math.min(100,(a-c)/a*100);return`
      <span class="admin-rcb__dot"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbReconnectingTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbReconnectingBody",{n:P})}</span>
      <div class="admin-rcb__progress"><div class="admin-rcb__progress-fill" style="width:${i}%"></div></div>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function $(){return`
      <span class="admin-rcb__dot admin-rcb__dot--static"></span>
      <span class="admin-rcb__label">${ServerI18n.t("rcbLostTitle")}</span>
      <span class="admin-rcb__hint">${ServerI18n.t("rcbLostBody")}</span>
      <span class="admin-rcb__spacer"></span>
      <button type="button" class="admin-rcb__btn admin-rcb__btn--retry" data-rcb-action="retry">${ServerI18n.t("rcbRetryNow")}</button>
      <button type="button" class="admin-rcb__close" data-rcb-action="dismiss" aria-label="${ServerI18n.t("close")}">${window.AdminUtils.closeIcon}</button>`}function M(){if(R!=="reconnecting")return;let c=document.getElementById(u);if(!c)return;let a=Math.max(0,(x-Date.now())/1e3),i=D/1e3,d=Math.min(100,(i-a)/i*100),r=c.querySelector(".admin-rcb__progress-fill");r&&(r.style.width=d+"%")}function j(){P=0,F=0,D=5e3,k("reconnecting"),E()}async function E(){try{let c=await fetch("/admin/bootstrap",{credentials:"same-origin"});c.ok?p():c.status===401||c.status===403?k("ok"):o()}catch{o()}}function p(){k("ok")}function o(){if(F+=1,P+=1,P>=10){k("exhausted");return}F>=3&&(D=Math.min(3e4,5e3*Math.pow(1.5,Math.max(0,P-1))),x=Date.now()+D,k("reconnecting"),setTimeout(E,D))}function h(){if(!window.DANMU_CONFIG?.session?.logged_in||!document.body.classList.contains("admin-body"))return;let c=window.csrfFetch,a=window.fetch;window.__adminRawFetch=a,document.addEventListener("admin:session-restored",()=>{L=!1,p()});async function i(d){try{let r=await d;return r&&r.ok?R!=="ok"&&R!=="dismissed"&&p():r&&r.status===401&&!L?(L=!0,window.AdminSessionExpired?window.AdminSessionExpired.open():location.reload()):r&&r.status>=500&&o(),r}catch(r){throw o(),r}}typeof c=="function"&&(window.csrfFetch=function(){return i(c.apply(this,arguments))}),window.fetch=function(d,r){let m=typeof d=="string"?d:d&&d.url||"",y=a.call(this,d,r);return m.startsWith("/admin/")||m.indexOf("//")===-1&&m.startsWith("admin/")?i(y):y}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h()})()});var wt=be(()=>{(function(){"use strict";let u="admin-help-drawer-root",g={_default:{title:"Danmu Fire",tipKeys:["helpDrawerDefaultTip1","helpDrawerDefaultTip2","helpDrawerDefaultTip3"]},live:{titleKey:"helpDrawerLiveTitle",tipKeys:["helpDrawerLiveTip1","helpDrawerLiveTip2","helpDrawerLiveTip3"]},polls:{titleKey:"helpDrawerPollsTitle",tipKeys:["helpDrawerPollsTip1","helpDrawerPollsTip2","helpDrawerPollsTip3","helpDrawerPollsTip4"]},widgets:{titleKey:"adminNavWidgets",tipKeys:["helpDrawerWidgetsTip1","helpDrawerWidgetsTip2","helpDrawerWidgetsTip3"]},moderation:{titleKey:"helpDrawerModerationTitle",fieldTipKey:"helpDrawerModerationFieldTip",tipKeys:["helpDrawerModerationTip1","helpDrawerModerationTip2","helpDrawerModerationTip3"]},webhooks:{title:"Webhooks",tipKeys:["helpDrawerWebhooksTip1","helpDrawerWebhooksTip2","helpDrawerWebhooksTip3"]},"api-tokens":{title:"API Tokens",tipKeys:["helpDrawerApiTokensTip1","helpDrawerApiTokensTip2","helpDrawerApiTokensTip3"]},plugins:{titleKey:"helpDrawerPluginsTitle",tipKeys:["helpDrawerPluginsTip1","helpDrawerPluginsTip2","helpDrawerPluginsTip3"]},overlay:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},broadcast:{titleKey:"helpDrawerOverlayTitle",tipKeys:["helpDrawerOverlayTip1","helpDrawerOverlayTip2","helpDrawerOverlayTip3"]},viewer:{titleKey:"helpDrawerViewerTitle",tipKeys:["helpDrawerViewerTip1","helpDrawerViewerTip2","helpDrawerViewerTip3"]},modqueue:{titleKey:"helpDrawerModqueueTitle",tipKeys:["helpDrawerModqueueTip1","helpDrawerModqueueTip2","helpDrawerModqueueTip3","helpDrawerModqueueTip4"]},sessions:{titleKey:"helpDrawerSessionsTitle",tipKeys:["helpDrawerSessionsTip1","helpDrawerSessionsTip2","helpDrawerSessionsTip3"]},system:{titleKey:"helpDrawerSystemTitle",tipKeys:["helpDrawerSystemTip1","helpDrawerSystemTip2","helpDrawerSystemTip3","helpDrawerSystemTip4"]}},f=[{term:"Desktop",defKey:"helpDrawerGlossaryDesktopDef"},{term:"Session",defKey:"helpDrawerGlossarySessionDef"},{term:"Fire Token",defKey:"helpDrawerGlossaryFireTokenDef"},{term:"Fingerprint (fp)",defKey:"helpDrawerGlossaryFingerprintDef"},{term:".dme",defKey:"helpDrawerGlossaryDmeDef"}],T=[{label:"GitHub Repo",url:"https://github.com/guan4tou2/danmu-desktop"},{label:"Issues",url:"https://github.com/guan4tou2/danmu-desktop/issues"},{label:"CHANGELOG",url:"https://github.com/guan4tou2/danmu-desktop/blob/main/CHANGELOG.md"},{label:"Plugin SDK",url:"https://github.com/guan4tou2/danmu-desktop/tree/main/server/plugins"}];function F(S){return S==null?"":String(S).replace(/[&<>"']/g,function($){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[$]})}function P(){let S=(location.hash||"").replace("#/","").split("/")[0]||"";return g[S]?S:"_default"}function R(){return`
      <div id="${u}" class="admin-help" role="complementary" aria-labelledby="admin-help-title">
        <aside class="admin-help__drawer" data-help-body></aside>
      </div>`}function x(){let S=g[P()],$=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",M=S.titleKey?ServerI18n.t(S.titleKey):S.title,j=S.tipKeys.map(h=>`
      <div class="admin-help__tip">
        <span class="admin-help__tip-arrow">\u2192</span>
        <span>${F(typeof h=="string"?ServerI18n.t(h):h.literal)}</span>
      </div>`).join(""),E=S.fieldTipKey?`
      <div class="admin-help__fieldtip">
        <span class="admin-help__fieldtip-label">${ServerI18n.t("helpDrawerFieldTipLabel")}</span>
        <span>${F(ServerI18n.t(S.fieldTipKey))}</span>
      </div>`:"",p=f.map(h=>`
      <div class="admin-help__glossary-row">
        <div class="admin-help__glossary-term">${F(h.term)}</div>
        <div class="admin-help__glossary-def">${F(ServerI18n.t(h.defKey))}</div>
      </div>`).join(""),o=T.map(h=>`
      <a class="admin-help__resource" href="${F(h.url)}" target="_blank" rel="noopener noreferrer">
        <span class="admin-help__resource-label">${F(h.label)}</span>
        <span class="admin-help__resource-url">${F(h.url.replace(/^https?:\/\//,""))}</span>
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
            <span class="admin-help__route-title">${F(M)}</span>
            <span class="admin-help__route-tag">${ServerI18n.t("helpDrawerCurrentPageTag")}</span>
          </div>
          <div class="admin-help__tips">${j}</div>
          ${E}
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
          <div class="admin-help__resources">${o}</div>
        </section>

      </div>
      <footer class="admin-help__foot">
        Danmu Fire ${$?"v"+F($):""} \xB7 ${ServerI18n.t("helpDrawerFooterHint")}
      </footer>`}function D(){let S=document.getElementById(u);S||(document.body.insertAdjacentHTML("beforeend",R()),S=document.getElementById(u),S.addEventListener("click",$=>{if($.target.closest("[data-help-close]")){L();return}$.target.closest("[data-help-shortcuts]")&&(L(),window.AdminShortcuts&&window.AdminShortcuts.open())})),S.querySelector("[data-help-body]").innerHTML=x(),document.body.classList.add("is-help-open"),document.addEventListener("keydown",k)}function L(){let S=document.getElementById(u);S&&S.remove(),document.body.classList.remove("is-help-open"),document.removeEventListener("keydown",k)}function _(){document.getElementById(u)?L():D()}function k(S){S.key==="Escape"&&(S.preventDefault(),L())}function v(S){let $=S.target;$&&($.tagName==="INPUT"||$.tagName==="TEXTAREA"||$.isContentEditable)||S.key==="F1"&&(S.preventDefault(),_())}function B(){window.DANMU_CONFIG?.session?.logged_in&&document.body.classList.contains("admin-body")&&document.addEventListener("keydown",v)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",B):B(),window.AdminHelp={open:D,close:L,toggle:_}})()});var St=be(()=>{(function(){"use strict";var u="admin-shortcuts-root",g=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||"");function f(o,h){try{var c=window.ServerI18n&&ServerI18n.t(o);return c&&c!==o?c:h}catch{return h}}function T(o,h){window.showToast&&window.showToast(o,h!==!1)}function F(o,h){return(window.csrfFetch||window.fetch)(o,h||{})}function P(){window.AdminCommandPalette&&window.AdminCommandPalette.toggle()}function R(){window.AdminOverlayControl&&window.AdminOverlayControl.toggleDisplay()}function x(){window.AdminOverlayControl&&window.AdminOverlayControl.clearScreen()}async function D(){var o="idle";try{var h=await fetch("/admin/poll/status",{credentials:"same-origin"});h.ok&&(o=(await h.json()).state||"idle")}catch{}if(o==="idle"){location.hash="#/polls",T(f("ksToastNoPoll","\u9084\u6C92\u6709\u6295\u7968\uFF0C\u5148\u5EFA\u7ACB\u4E00\u500B"),!1);return}var c=o==="active";try{var a=await F(c?"/admin/poll/end":"/admin/poll/start",{method:"POST"});if(!a.ok)throw new Error("HTTP "+a.status);T(f(c?"ksToastPollEnded":"ksToastPollStarted",c?"\u5DF2\u7D50\u675F":"\u5DF2\u958B\u59CB"))}catch{T(f("ksToastPollFailed","\u6295\u7968\u64CD\u4F5C\u5931\u6557"),!1)}}function L(o){return g?o.metaKey:o.ctrlKey}var _=g?"\u2318":"Ctrl",k=[{group:"global",keys:[_,"K"],labelKey:"ksOpenPalette",fallback:"\u958B\u555F\u547D\u4EE4\u9762\u677F",match:function(o){return L(o)&&(o.key==="k"||o.key==="K")},run:P},{group:"global",keys:["?"],labelKey:"ksThisSheet",fallback:"\u9019\u4EFD\u5FEB\u901F\u9375",match:function(o){return o.key==="?"&&!L(o)&&!o.altKey||o.key==="/"&&L(o)},run:function(){j()}},{group:"global",keys:[_,"\u21E7","D"],labelKey:"ksToggleDisplay",fallback:"\u66AB\u505C\u986F\u793A\uFF0F\u7E7C\u7E8C\u986F\u793A",match:function(o){return L(o)&&o.shiftKey&&(o.key==="d"||o.key==="D")},run:R},{group:"global",keys:[_,"\u21E7","\u232B"],labelKey:"ksClearScreen",fallback:"\u6E05\u7A7A\u756B\u9762",match:function(o){return L(o)&&o.shiftKey&&o.key==="Backspace"},run:x},{group:"feed",keys:["J","/","K"],labelKey:"ksFeedMove",fallback:"\u4E0A\uFF0F\u4E0B\u4E00\u5247",match:function(o){return!L(o)&&"jkJK".indexOf(o.key)>=0},run:function(o){window.AdminLiveFeed.moveFocus(o.key==="j"||o.key==="J"?1:-1)}},{group:"feed",keys:["B","/","\u21E7B"],labelKey:"ksFeedBlock",fallback:"\u5C01\u9396\u9019\u5247\u7684\u5B57\uFF0F\u4EBA",match:function(o){return!L(o)&&(o.key==="b"||o.key==="B")},run:function(o){window.AdminLiveFeed.blockFocused(o.shiftKey?"fingerprint":"keyword")}},{group:"feed",keys:["Space"],labelKey:"ksFeedPause",fallback:"\u66AB\u505C\uFF0F\u7E7C\u7E8C\u6372\u52D5",match:function(o){return!L(o)&&o.key===" "},run:function(){window.AdminLiveFeed.togglePause()}},{group:"feed",keys:["P"],labelKey:"ksFeedPoll",fallback:"\u958B\u59CB\uFF0F\u7D50\u675F\u6295\u7968",match:function(o){return!L(o)&&(o.key==="p"||o.key==="P")},run:D}];function v(o){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(o):o==null?"":String(o).replace(/[&<>"']/g,function(h){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[h]})}function B(o){return k.filter(function(h){return h.group===o}).map(function(h){var c=h.keys.map(function(a){return a==="/"?'<span class="admin-ks__sep">/</span>':'<kbd class="admin-ks__key">'+v(a)+"</kbd>"}).join("");return'<div class="admin-ks__row"><span class="admin-ks__desc">'+v(f(h.labelKey,h.fallback))+'</span><span class="admin-ks__keys">'+c+"</span></div>"}).join("")}function S(){var o=document.getElementById(u);o&&o.remove(),document.removeEventListener("keydown",$,!0)}function $(o){(o.key==="Escape"||o.key==="?")&&(o.preventDefault(),S())}function M(){if(!document.getElementById(u)){var o=document.createElement("div");o.id=u,o.className="admin-ks",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","admin-ks-title"),o.innerHTML='<div class="admin-ks__backdrop" data-ks-close></div><div class="admin-ks__panel"><h2 class="admin-ks__title" id="admin-ks-title">'+v(f("ksTitle","\u9375\u76E4\u5FEB\u901F\u9375"))+'</h2><div class="admin-ks__group-label">'+v(f("ksGroupGlobal","\u5168\u57DF"))+'</div><div class="admin-ks__group">'+B("global")+'</div><div class="admin-ks__group-label">'+v(f("ksGroupFeed","\u63A7\u5236\u53F0\u8A0A\u606F\u6D41"))+'</div><div class="admin-ks__group">'+B("feed")+'</div><p class="admin-ks__note">'+v(f("ksNote","Windows \u4EE5 Ctrl \u53D6\u4EE3 \u2318\u3002"))+'</p><button type="button" class="admin-ks__close" data-ks-close>'+v(f("closeBtn","\u95DC\u9589"))+"</button></div>",document.body.appendChild(o),o.addEventListener("click",function(c){c.target.closest("[data-ks-close]")&&S()}),document.addEventListener("keydown",$,!0);var h=o.querySelector(".admin-ks__close");h&&setTimeout(function(){try{h.focus()}catch{}},30)}}function j(){document.getElementById(u)?S():M()}function E(o){if(!o)return!1;if(o.isContentEditable)return!0;var h=(o.tagName||"").toLowerCase();return h==="input"||h==="textarea"||h==="select"}function p(){return!(!(window.AdminLiveFeed&&window.AdminLiveFeed.isVisible&&window.AdminLiveFeed.isVisible())||document.body.dataset.messageDrawerOpen==="1"||document.getElementById("admin-hud-modal-root"))}document.addEventListener("keydown",function(o){if(document.body.classList.contains("admin-body")&&window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&!document.getElementById("admin-session-expired-root"))for(var h=E(document.activeElement),c=0;c<k.length;c++){var a=k[c];if(a.group==="feed"){if(h||!p())continue}else if(h&&!L(o))continue;if(a.match(o)){o.preventDefault(),a.run(o);return}}}),window.AdminShortcuts={open:M,close:S,toggle:j,list:function(){return k.slice()}}})()});var kt=be(()=>{(function(){"use strict";let u="theme-mode",g="admin-theme-mode",f="admin-theme-toggle";(function(){try{if(localStorage.getItem(u)!=null)return;let v=localStorage.getItem(g);(v==="light"||v==="dark"||v==="auto")&&(localStorage.setItem(u,v),localStorage.removeItem(g))}catch{}})();function F(){try{let k=localStorage.getItem(u);if(k==="light"||k==="dark"||k==="auto")return k}catch{}return"auto"}function P(k){try{localStorage.setItem(u,k)}catch{}}function R(k){let v=document.documentElement;k==="auto"?v.removeAttribute("data-theme"):v.setAttribute("data-theme",k),D(k)}function x(k){return k==="light"||k==="dark"?k:window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function D(k){let v=document.getElementById(f);if(!v)return;let B=x(k);v.dataset.mode=k,v.dataset.effective=B,v.textContent=k==="auto"?"\u25D0":B==="light"?"\u2600":"\u263E",v.title=k==="auto"?ServerI18n.t("themeModeFollowSystem",{mode:B==="light"?ServerI18n.t("themeModeLightShort"):ServerI18n.t("themeModeDarkShort")}):k==="light"?ServerI18n.t("themeModeLight"):ServerI18n.t("themeModeDark")}function L(){let k=F(),v=k==="auto"?"light":k==="light"?"dark":"auto";P(v),R(v)}function _(){if(!document.body.classList.contains("admin-body")||!window.DANMU_CONFIG?.session?.logged_in)return;let k=document.querySelector(".admin-dash-broadcast")||document.querySelector("#logoutButton")||null,v=document.getElementById(f);if(v){k&&v.classList.contains("admin-theme-toggle--floating")&&k.parentNode&&!k.parentNode.contains(v)&&(v.classList.remove("admin-theme-toggle--floating"),k.parentNode.insertBefore(v,k));return}let B=document.createElement("button");B.id=f,B.type="button",B.className="admin-theme-toggle",B.addEventListener("click",L),k&&k.parentNode?k.parentNode.insertBefore(B,k):(B.classList.add("admin-theme-toggle--floating"),document.body.appendChild(B)),D(F())}if(R(F()),window.matchMedia)try{window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{F()==="auto"&&D("auto")})}catch{}window.addEventListener("storage",k=>{k.key===u&&R(F())}),window.AdminThemeSwitcher={getMode:F,setMode:function(k){k!=="auto"&&k!=="light"&&k!=="dark"||(P(k),R(k),D(k),document.dispatchEvent(new CustomEvent("admin:theme-mode",{detail:{mode:k}})))}},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{_(),new MutationObserver(_).observe(document.body,{childList:!0,subtree:!0})}):(_(),new MutationObserver(_).observe(document.body,{childList:!0,subtree:!0}))})()});var It=be(()=>{(function(){"use strict";var u={csrfToken:null,settings:{},session:{logged_in:!1},fontCache:[],wsConnected:!1},g=[];window.DanmuStore={get:function(f){return u[f]},set:function(f,T){u[f]=T,g.forEach(function(F){F(f,T)}),window.DanmuEvents&&window.DanmuEvents.emit("store:"+f,T)},subscribe:function(f){g.push(f)},getAll:function(){return Object.assign({},u)}}})()});var _t=be(()=>{(function(){"use strict";let u=window.DANMU_CONFIG||{},g=Number(u.loginLimit)>0?Number(u.loginLimit):5,f=Number(u.loginWindow)>0?Number(u.loginWindow):300,T=0;function F(){return window.__adminCtx||{}}function P(){let L=F();return typeof L.getSettings=="function"?L.getSettings()||{}:{}}function R(){let L=P();if(L&&typeof L.OpsContact<"u"){let _=L.OpsContact;if(Array.isArray(_))return _[3]||_[0]||null;if(typeof _=="string")return _}return null}function x(){let L=F().appContainer||document.getElementById("app-container");if(!L)return;let _=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"";L.innerHTML=`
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
              <span data-i18n="adminLoginServerOnline">${ServerI18n.t("adminLoginServerOnline")}</span>${_?` \xB7 v${_}`:""}
            </span>
          </div>
        </div>
      </div>
    `;let k=L.querySelector("[data-login-reveal]");k&&k.addEventListener("click",()=>{let $=document.getElementById("password");if(!$)return;let M=$.type==="text";$.type=M?"password":"text",k.textContent=ServerI18n.t(M?"adminLoginReveal":"adminLoginHide");try{$.focus()}catch{}});let v=document.getElementById("loginForm"),B=document.getElementById("password"),S=document.getElementById("loginAttemptsHint");if(v){try{let $=parseInt(sessionStorage.getItem("admin_login_attempts")||"0",10);if(Number.isFinite($)&&$>0){T=$;let M=Math.max(0,g-T);if(S&&T>0&&M>0){S.hidden=!1;let j=document.getElementById("password");j&&j.classList.add("is-error"),S.textContent=ServerI18n.t("loginAttemptsRemaining",{n:M,min:Math.max(1,Math.ceil(f/60))})}}}catch{}v.addEventListener("submit",async $=>{if($.preventDefault(),!B)return;let M=new URLSearchParams;M.set("password",B.value),document.getElementById("admin-login-remember")?.checked&&M.set("remember","1");try{let j=await fetch("/login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:M.toString(),redirect:"manual"});if(j.status===429){let E=j.headers.get("Retry-After"),p=parseInt(E,10),o=Number.isFinite(p)&&p>0?p:f;D(o);return}T+=1;try{sessionStorage.setItem("admin_login_attempts",String(T))}catch{}window.location.reload()}catch(j){console.error("Login submit failed:",j),S&&(S.hidden=!1,S.textContent=ServerI18n.t("networkError"))}})}}function D(L){let _=document.getElementById("adminLoginCard");if(!_)return;let k=R(),v=k?`<a class="admin-lockout-contact" href="${k}" target="_blank" rel="noopener noreferrer">${ServerI18n.t("lockoutContactAdmin")}</a>`:"";_.classList.add("admin-lockout-card"),_.innerHTML=`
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
        ${v}
      </div>
    `;let B=document.getElementById("lockoutCountdown"),S=L,$=j=>{let E=Math.floor(j/60),p=j%60;return`${String(E).padStart(2,"0")}:${String(p).padStart(2,"0")}`};B&&(B.textContent=$(S));let M=setInterval(()=>{S-=1,B&&(B.textContent=$(Math.max(0,S))),S<=0&&(clearInterval(M),T=0,x(),ServerI18n.updateUI())},1e3)}window.AdminLogin={render:x,renderLockout:D}})()});var Tt=be(()=>{(function(){"use strict";function u(){return window.__danmuAdminBootstrap||{prime:()=>Promise.resolve(null),get:()=>null}}function g(b){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(b):String(b??"").replace(/[&<>"']/g,C=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[C])}async function f(){let b=document.querySelector('[data-kpi="peak"]');if(!(!b||b.dataset.loaded)){b.dataset.loaded="1";try{let C=u();await C.prime();let O=C.get("history_stats"),[Q,U]=await Promise.all([O?null:fetch("/admin/history?hours=24&limit=200",{credentials:"same-origin"}),fetch("/admin/stats/hourly?hours=24",{credentials:"same-origin"})]);if(!U.ok){delete b.dataset.loaded;return}let z=O||(Q&&Q.ok?await Q.json():null);if(!z){delete b.dataset.loaded;return}let N=((await U.json()).distribution||[]).reduce((G,ie)=>ie.count>(G?.count||-1)?ie:G,null),K=N?N.count:0;b.querySelector("[data-kpi-value]").textContent=K.toLocaleString();let H=document.querySelector('[data-kpi="unique-fp"]');if(H){let G=new Set;(z.records||[]).forEach(ie=>{let se=ie.fingerprint||ie.fp||ie.user_fingerprint;se&&G.add(se)}),H.querySelector("[data-kpi-value]").textContent=G.size.toLocaleString()}}catch{delete b.dataset.loaded}}}let T=null,F=null,P=0;function R(){return++P}function x(b){return b===P}function D(){let b=T?S(T):"\u2014";for(let C of document.querySelectorAll('[data-kpi="session"] [data-kpi-value], [data-sess-timer]'))C.textContent!==b&&(C.textContent=b)}function L(b){let C=!!(b&&b.status==="live"&&b.started_at),O=document.querySelector('[data-kpi="messages"] [data-kpi-value]');if(O){let Q=C&&typeof b.message_count=="number"?b.message_count.toLocaleString():"\u2014";O.textContent!==Q&&(O.textContent=Q)}T=C?b.started_at:null,D(),C&&!document.hidden&&!F?F=setInterval(D,1e3):!C&&F&&(clearInterval(F),F=null)}function _(b,C){let O=document.querySelector(b);if(O){if(typeof C!="number"||C<=0){O.hidden=!0;return}O.hidden=!1,O.textContent=C>999?"999+":String(C)}}async function k(){try{let b=u();await b.prime();let C=b.get("blacklist"),O=b.get("history_stats"),Q=b.get("effects");_("[data-count-blacklist]",Array.isArray(C)?C.length:0),_("[data-count-messages]",O?.stats?.last_24h||0),_("[data-count-effects]",Array.isArray(Q?.effects)?Q.effects.length:0)}catch{}}let v=null,B=null;function S(b){let C=Math.max(0,Math.floor(Date.now()/1e3-b)),O=Math.floor(C/3600),Q=Math.floor(C%3600/60),U=C%60;return O>0?`${O}:${String(Q).padStart(2,"0")}:${String(U).padStart(2,"0")}`:`${String(Q).padStart(2,"0")}:${String(U).padStart(2,"0")}`}function $(b){let C=document.getElementById("admin-session-banner"),O=document.getElementById("sec-live-feed");if(O&&O.classList.toggle("is-idle-collapsed",!(b&&b.status==="live")),C&&C.classList.toggle("is-hero",!(b&&b.status==="live")),!C)return;let Q=b&&b.status==="live",U=v;v=b,!(!Q&&C.querySelector("[data-sess-name]"))&&(Q&&U?.status==="live"&&U.id===b.id&&U.started_at===b.started_at&&U.name===b.name&&U.viewer_end_behavior===b.viewer_end_behavior&&C.querySelector("[data-sess-timer]")||(Q?(C.hidden=!1,C.innerHTML=`
        <div class="admin-session-banner-live">
          <div class="admin-ui-dot is-success admin-session-live-dot"></div>
          <div class="admin-session-live-info">
            <span class="admin-session-live-name">${g(b.name||ServerI18n.t("dashSessFallbackName"))}</span>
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
        </div>`):(C.hidden=!1,C.innerHTML=`
        <div class="admin-session-banner-idle">
          <span class="admin-session-banner-idle-label">${ServerI18n.t("dashSessIdleLabel")}</span>
          <div class="admin-session-open-row">
            <input type="text" class="admin-ui-input admin-ui-grow admin-session-name-input" aria-label="${ServerI18n.t("dashSessNamePlaceholder")}" placeholder="${ServerI18n.t("dashSessNamePlaceholder")}" maxlength="120" data-sess-name />
            <button type="button" class="admin-ui-action is-primary admin-ui-nowrap admin-session-open-btn" data-sess-action="open">${ServerI18n.t("dashSessOpenBtn")}</button>
          </div>
          <div class="admin-session-banner-idle-hint">${ServerI18n.t("dashSessIdleHint")}</div>
        </div>`),C.dataset.bound||(C.dataset.bound="1",C.addEventListener("click",M),C.addEventListener("keydown",z=>{z.key!=="Enter"||z.isComposing||z.keyCode===229||!z.target.matches("[data-sess-name]")||(z.preventDefault(),C.querySelector('[data-sess-action="open"]')?.click())}))))}async function M(b){let C=b.target.closest("[data-sess-action]");if(!C)return;let O=C.dataset.sessAction;if(O==="open"){let Q=document.querySelector("[data-sess-name]"),U=(Q?Q.value:"").trim();if(!U){Q&&Q.focus(),window.showToast&&window.showToast(ServerI18n.t("dashToastNeedName"),!1);return}C.disabled=!0;try{let z=await window.csrfFetch("/admin/session/open",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:U})}),I=await z.json();if(!z.ok){window.showToast&&window.showToast(I.error||ServerI18n.t("dashToastOpenFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessOpened",{name:U}),!0),R(),$(I.session),r(),L(Object.assign({message_count:0},I.session))}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastOpenSessFailed"),!1)}finally{C.disabled=!1}}else if(O==="close"){let Q=v?.id,U=C.closest("[data-current-behavior]")?.dataset.currentBehavior||"continue",z=(K,H)=>`<option value="${K}"${K===U?" selected":""}>${H}</option>`,I=window.HudConfirm?.open({icon:"\u25A0",title:ServerI18n.t("dashCloseTitle"),subtitle:ServerI18n.t("cfmSubCloseSession"),severity:"danger",body:`
          <div style="font-size:13px;color:var(--hud-text,#f1f5f9);line-height:1.7;">
            ${ServerI18n.t("dashCloseBody")} ${ServerI18n.t("stageCloseNote")}
          </div>
          <label style="display:flex;flex-direction:column;gap:6px;margin-top:14px;">
            <span class="admin-ui-monolabel">${ServerI18n.t("dashCloseBehaviorLabel")}</span>
            <select id="sessCloseBehavior" class="admin-ui-select" style="width:100%">
              ${z("continue",ServerI18n.t("dashCloseBehaviorContinue"))}
              ${z("ended_screen",ServerI18n.t("dashCloseBehaviorEnded"))}
              ${z("reload",ServerI18n.t("dashCloseBehaviorReload"))}
            </select>
          </label>`,confirmLabel:ServerI18n.t("dashCloseTitle")}),N=document.getElementById("sessCloseBehavior");if(!await I)return;C.disabled=!0;try{let K=await window.csrfFetch("/admin/session/close",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_id:Q,viewer_end_behavior:N?.value})}),H=await K.json();if(!K.ok){window.showToast&&window.showToast(H.error||ServerI18n.t("dashToastCloseFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("dashToastSessClosed"),!0),R(),$({status:"idle",viewer_end_behavior:H.archived&&H.archived.viewer_end_behavior||"continue"}),L(null),r()}catch{window.showToast&&window.showToast(ServerI18n.t("dashToastCloseSessFailed"),!1)}finally{C.disabled=!1}}}async function j(){try{let b=R(),C=await fetch("/admin/session/current",{credentials:"same-origin"});if(!C.ok)return;let O=await C.json();if(!x(b))return;$(O),L(O)}catch{}}function E(){B||(j(),B=setInterval(j,1e4))}function p(){R(),clearInterval(B),clearInterval(F),B=F=null}let o=null,h=null,c=0;function a(){let b=document.querySelector("[data-overlay-pill]"),C=h;if(!b||!C)return;let O=C.live&&C.count>0;b.classList.toggle("is-on",!!O),b.classList.toggle("is-off",!O);let Q=b.querySelector("[data-overlay-pill-state]");if(Q){let U=C.live==null?"uiDisplayUnavailable":C.live?C.count===0?"uiDisplayDisconnected":"statusOn":"statePaused",z=ServerI18n.t(U);Q.dataset.i18n=U,Q.textContent!==z&&(Q.textContent=z)}}async function i(){document.querySelector("[data-overlay-pill]")&&await n(!1)}function d(){a();let b=document.querySelector("[data-cockpit-overlay]"),C=window.AdminOverlayControl,O=h;if(!b||!C||!O)return;b.classList.toggle("is-on",O.live&&O.count>0);let Q=(I,N)=>{I.textContent!==N&&(I.textContent=N)},U=b.querySelector("[data-cockpit-status]");U&&Q(U,C.statusText(O.live,O.count));let z=b.querySelector('[data-cockpit-action="toggle"]');z&&(z.disabled=O.live==null,z.dataset.i18n=z.disabled?"uiDisplayRetrying":C.toggleKey(O.live),Q(z,ServerI18n.t(z.dataset.i18n)),z.dataset.next=z.disabled?"":O.live?"standby":"live")}async function r(){let b=document.querySelector("[data-cockpit-overlay]");!b||b.offsetParent===null||await n()}let m=0,y=35e3;function s(){Date.now()-m<y||r()}let t=0;async function n(b=!0){let C=c,O=++t,Q=null,U;try{let I=await fetch("/overlay_status",{credentials:"same-origin"});if(I.ok){let N=await I.json();Number.isInteger(N.overlay_count)&&N.overlay_count>=0&&(Q=N.overlay_count),U=N.mode}}catch{}if(b&&U!=="live"&&U!=="standby")try{let I=await fetch("/admin/broadcast/status",{credentials:"same-origin"});I.ok&&(U=(await I.json()).mode)}catch{}if(C!==c||O!==t)return;let z=U==="live"||U==="standby";h={live:z?U==="live":h?.live??null,count:z?Q:Q??h?.count??null},d()}document.addEventListener("admin-overlay-state",b=>{m=Date.now();let C=b&&b.detail||{};C.session&&C.session.id!==v?.id&&(R(),$(C.session),j()),c+=1,h={live:C.live??null,count:C.count===void 0?h?.count??null:C.count},d()});let e=null;function l(b){if(b!==e&&(e=b,p(),clearInterval(o),o=null,!!b)){if(b!=="live"&&b!=="dashboard"){b!=="overlay"&&i();return}w(),f(),document.getElementById("admin-session-banner")&&E(),r(),o=setInterval(s,5e3)}}document.addEventListener("admin-panel-rendered",()=>l(null)),document.addEventListener("admin-route-applied",b=>{l(document.hidden?null:b.detail.route),(b.detail.route==="live"||b.detail.route==="dashboard")&&d()}),document.addEventListener("visibilitychange",()=>{let b=document.querySelector(".admin-dash-grid")?.dataset.activeRoute;l(document.hidden?null:b)});function w(){let b=document.querySelector("[data-cockpit-overlay]");if(!b||b.dataset.bound)return;b.dataset.bound="1",b.addEventListener("click",async Q=>{let U=Q.target.closest("[data-cockpit-action]");if(!U)return;let z=U.dataset.cockpitAction;if(z==="clear"){window.AdminOverlayControl?.clearScreen();return}z==="toggle"&&(await window.AdminOverlayControl?.setDisplay(U.dataset.next==="live"),r())});let C=b.parentElement&&b.parentElement.querySelector('[data-cockpit-action="idle-qr"]');C&&C.addEventListener("click",A);let O=b.parentElement&&b.parentElement.querySelector('[data-cockpit-action="poll"]');O&&O.addEventListener("click",()=>{location.hash="#/polls"})}async function A(){let b;try{let U=await fetch("/admin/qr/public",{credentials:"same-origin"});if(!U.ok)throw new Error("HTTP "+U.status);b=await U.json()}catch{window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1);return}let C=document.createElement("div"),O=document.createElement("div");if(O.className="admin-soh-qr",O.innerHTML=b.svg,C.appendChild(O),b.source==="unavailable"){let U=document.createElement("p");U.className="admin-soh-urlwarn",U.textContent=b.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:b.blocked_host}):ServerI18n.t("joinUrlLocalOnly"),C.appendChild(U)}await window.HudConfirm?.open({icon:"\u25A6",titleText:b.url,body:C,severity:"info",confirmLabel:ServerI18n.t("copyBtn"),cancelLabel:ServerI18n.t("close"),width:360})&&window.AdminUtils.copyText(b.url)}window.AdminDashboard={refreshSidebarBadges:k,refreshSessionBanner:j,startSessionPolling:E,stopSessionPolling:p,refreshCockpitOverlay:r,renderCockpitOverlay:d}})()});var Et=be(()=>{(function(){"use strict";let u="sec-viewer-config-defaults",g="sec-overlay-layout",f="sec-viewer-config-limits",T=["sec-themes",u,"sec-viewer-theme",f],F=["sec-color","sec-opacity","sec-fontsize","sec-speed","sec-fontfamily","sec-layout"],P=window.AdminUtils&&window.AdminUtils.escapeHtml||function(q){return String(q).replace(/[&<>"']/g,function(J){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[J]})},R=window.DANMU_CONFIG?.settingRanges||{},x=Object.fromEntries(Object.entries({Opacity:{min:20,max:100,step:1,unit:"%"},FontSize:{min:16,max:64,step:2,unit:"px"},Speed:{min:.5,max:3,step:.1,unit:"\xD7"}}).map(([q,J])=>{let Y=R[q]||{};return[q,{...J,min:Number.isFinite(Number(Y.min))?Number(Y.min):J.min,max:Number.isFinite(Number(Y.max))?Number(Y.max):J.max}]})),D=[14,20,32,44,64],L=window.DANMU_CONFIG?.defaultColorPalette||[],_=[{value:"scroll",labelKey:"layoutPresetScroll",icon:"\u2192"},{value:"top_fixed",labelKey:"layoutPresetTop",icon:"\u2580"},{value:"bottom_fixed",labelKey:"layoutPresetBottom",icon:"\u2584"},{value:"float",labelKey:"layoutPresetCenter",icon:"\u25A0"},{value:"rise",labelKey:"layoutPresetSide",icon:"\u258C"}],k={stroke:[{value:"none",labelKey:"themeStrokeNone"},{value:"thin",labelKey:"themeStrokeThin"},{value:"thick",labelKey:"themeStrokeThick"}],shadow:[{value:"none",labelKey:"themeShadowNone"},{value:"soft",labelKey:"themeShadowSoft"},{value:"strong",labelKey:"themeShadowStrong"}]};function v(q,J){if(window.ServerI18n&&typeof window.ServerI18n.t=="function"){let Y=window.ServerI18n.t(q,J);if(Y&&Y!==q)return Y}return q}let B={};function S(q){if(B[q]!=null)return B[q];let J=x[q];return J?J.step:1}function $(q,J){B[q]=Number(J)||S(q)}let M={options:null,fonts:[],allowlistEdit:{},paletteBusy:!1,paletteDraft:"#38BDF8",paletteInvalid:!1,palettePreview:null,paletteNotice:null},j=[{value:"png",label:"PNG"},{value:"jpg",label:"JPG"},{value:"gif",label:"GIF"},{value:"webp",label:"WebP"}],E=["Color","FontFamily","Layout"];function p(q){return E.indexOf(q)!==-1}function o(q){let J=M.options&&M.options[q],Y=J&&J[1];return Array.isArray(Y)?Y.slice():[]}function h(q){return q==="Color"?L.map(J=>J.replace(/^#/,"").toUpperCase()):q==="Layout"?_.map(J=>J.value):q==="FontFamily"?(M.fonts&&M.fonts.length?M.fonts:["NotoSansTC","Inter"]).map(Y=>typeof Y=="string"?Y:Y.name||Y.family||"").filter(Boolean):[]}function c(q,J){return q==="Color"?String(J||"").replace(/^#/,"").toUpperCase():String(J||"")}function a(){return`
      <div id="${u}" class="admin-dsp2-page hud-page-stack lg:col-span-2" data-tpl="C">
        <div class="admin-dsp2-grid">
          <div class="admin-dsp2-list" id="dsp2-list">
            <div class="admin-dsp2-list-head" aria-hidden="true">
              <span>${P(v("displayColParam"))}</span>
              <span>${P(v("displayColValue"))}</span>
              <span class="admin-dsp2-list-head-right">${P(v("displayColAudience"))}</span>
            </div>
            <div id="dsp2-rows">
              ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):P(v("loading"))}
            </div>
          </div>

          <div class="admin-dsp2-rail">
            <div class="admin-dsp2-card admin-dsp2-preview" id="dsp2-preview">
              <div class="admin-dsp2-preview-head">
                <span class="admin-ui-monolabel">${P(v("mlLivePreview"))}</span>
              </div>
              <div class="admin-dsp2-preview-stage" data-preview-stage>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-1" data-preview-pill="1">
                  <span class="admin-dsp2-preview-tag">@guest1</span>
                  <span data-preview-text>${P(v("displayPreviewSample1"))}</span>
                </div>
                <div class="admin-dsp2-preview-pill admin-dsp2-preview-pill-2" data-preview-pill="2">
                  <span class="admin-dsp2-preview-tag">@guest2</span>
                  <span>${P(v("displayPreviewSample2"))}</span>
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
                \u21BA ${P(v("displayDeployRevert"))}
              </button>
              <button type="button" class="admin-dsp2-btn admin-dsp2-btn-ghost" id="dsp2-export">
                \u2197 ${P(v("displayExportJson"))}
              </button>
            </div>
          </div>
        </div>

        <!-- \u89C0\u773E\u5916\u90E8\u5716\u7247\uFF085.8.0\uFF09\u3002\u9810\u8A2D\u95DC\u9589\uFF1B\u5224\u65B7\u5728\u4F3A\u670D\u5668\uFF08/fire\uFF09\uFF0C\u9019\u88E1\u53EA\u8B80\u5BEB
             /admin/viewer-images\u3002\u95DC\u9589\u6642\u7DB2\u7AD9\u8207\u683C\u5F0F\u5169\u5217\u6536\u8D77\u4F86\u3002 -->
        <div id="viewer-images-group">
          <div class="admin-ui-group-label">${P(v("viGroupLabel"))}</div>
          <div class="admin-ui-group">
            <label class="admin-ui-group-row" for="viewer-images-enabled">
              <span class="lbl">${P(v("viAllowExternal"))}</span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" id="viewer-images-enabled" data-vi-toggle />
              </span>
            </label>
            <div class="admin-ui-group-row is-tall admin-vi-row" data-vi-row style="display:none">
              <label class="lbl" for="viewer-images-hosts">${P(v("viHosts"))}</label>
              <span class="val admin-vi-hosts">
                <textarea id="viewer-images-hosts" class="admin-ui-input" rows="3" spellcheck="false"
                  autocapitalize="off" autocomplete="off"
                  placeholder="${P(v("viHostsPlaceholder"))}"></textarea>
              </span>
            </div>
            <div class="admin-ui-group-row admin-vi-row" data-vi-row style="display:none" role="group"
                 aria-labelledby="viewer-images-ext-label">
              <span class="lbl" id="viewer-images-ext-label">${P(v("viExtensions"))}</span>
              <span class="val admin-vi-exts" id="viewer-images-extensions">
                ${j.map(q=>`
                <label class="admin-vi-ext">
                  <input type="checkbox" class="admin-ui-checkbox" data-vi-ext="${q.value}" />
                  <span>${q.label}</span>
                </label>`).join("")}
              </span>
            </div>
          </div>
        </div>
      </div>`}function i(){return`
      <details id="${g}" class="admin-dsp2-fold lg:col-span-2" data-dsp-fold data-tpl="C">
        <summary class="admin-ui-page-title">${P(v("overlayLayoutFoldTitle"))}</summary>
        <div class="admin-dsp2-page hud-page-stack">
          <div class="admin-ui-group-label">${P(v("dlGroupLayout"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${P(v("dlMaxTracks"))}
                <span class="sub">${P(v("dlMaxTracksHint"))}</span>
              </span>
              <span class="val admin-ui-stepper" data-dl-stepper="max_tracks">
                <button type="button" data-dl-step="-1">\u2212</button>
                <span class="stepper-val" data-dl-value="max_tracks">\u2014</span>
                <button type="button" data-dl-step="1">+</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${P(v("dlAvoidOverlap"))}
                <span class="sub">${P(v("dlAvoidOverlapHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="avoid_overlap" />
              </span>
            </div>
          </div>

          <div class="admin-ui-group-label">${P(v("dlGroupArea"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${P(v("dlAreaTop"))}</span>
              <span class="val">
                <input type="range" min="0" max="90" step="5" data-dl-range="area_top" />
                <span class="stepper-val" data-dl-value="area_top">\u2014</span>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${P(v("dlAreaHeight"))}</span>
              <span class="val">
                <input type="range" min="10" max="100" step="5" data-dl-range="area_height" />
                <span class="stepper-val" data-dl-value="area_height">\u2014</span>
              </span>
            </div>
          </div>

          <!-- \u6295\u5F71\u5B89\u5168\u5340\u8207\u6DFA\u5E95\u63CF\u908A\uFF08\u8A2D\u8A08\u7A3F 16 \xB7 OS1\uFF0FOS2\uFF09\u3002 -->
          <div class="admin-ui-group-label">${P(v("dlGroupStage"))}</div>
          <div class="admin-ui-group">
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${P(v("dlSafeArea"))}
                <span class="sub">${P(v("dlSafeAreaHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="safe_area">
                <button type="button" data-dl-opt="0">0%</button>
                <button type="button" data-dl-opt="5">5%</button>
                <button type="button" data-dl-opt="8">8%</button>
              </span>
            </div>
            <div class="admin-ui-group-row is-tall">
              <span class="lbl">${P(v("dlStrokeMode"))}
                <span class="sub">${P(v("dlStrokeModeHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="stroke_mode">
                <button type="button" data-dl-opt="auto">${P(v("dlStrokeAuto"))}</button>
                <button type="button" data-dl-opt="always">${P(v("dlStrokeAlways"))}</button>
                <button type="button" data-dl-opt="never">${P(v("dlStrokeNever"))}</button>
              </span>
            </div>
            <!-- 2026-09-08\uFF1A\u6253\u5B57\u6295\u7968\u6703\u8B93\u5927\u87A2\u5E55\u51FA\u73FE\u4E00\u6574\u7247 A / B / C / D\u3002\u4E0D\u85CF\u8D77\u4F86\uFF0C
                 \u800C\u662F\u8ABF\u6697\u3002\u4E00\u6B21\u6309\u4E0B\u5373\u6295\u7968\uFF08POST /poll/vote\uFF09\u4E0D\u7522\u751F\u5F48\u5E55\uFF0C\u4E0D\u53D7\u5F71\u97FF\u3002 -->
            <div class="admin-ui-group-row">
              <span class="lbl">${P(v("dlDimPollVotes"))}
                <span class="sub">${P(v("dlDimPollVotesHint"))}</span>
              </span>
              <span class="val">
                <input type="checkbox" class="admin-ui-checkbox" data-dl-toggle="dim_poll_votes" />
              </span>
            </div>
            <div class="admin-ui-group-row is-tall" data-dl-row="poll_vote_opacity">
              <span class="lbl">${P(v("dlPollVoteOpacity"))}
                <span class="sub">${P(v("dlPollVoteOpacityHint"))}</span>
              </span>
              <span class="val admin-ui-seg" data-dl-seg="poll_vote_opacity">
                <button type="button" data-dl-opt="15">15%</button>
                <button type="button" data-dl-opt="25">25%</button>
                <button type="button" data-dl-opt="40">40%</button>
              </span>
            </div>
          </div>
        </div>
      </details>`}let d=[{key:"Opacity",labelKey:"displayLabelOpacity",kind:"slider",fmt:q=>`${Math.round(q)}%`},{key:"FontSize",labelKey:"displayLabelFontSize",kind:"size",fmt:q=>`${q}px`},{key:"Speed",labelKey:"displayLabelSpeed",kind:"slider",fmt:q=>`${(+q).toFixed(1)}\xD7`},{key:"Color",labelKey:"displayLabelColor",kind:"color",fmt:q=>`#${String(q||"").replace(/^#/,"").toUpperCase()||"\u2014"}`},{key:"FontFamily",labelKey:"displayLabelFontFamily",kind:"pick",fmt:q=>q||"\u2014"},{key:"Layout",labelKey:"displayLabelLayout",kind:"pick",fmt:q=>r(q)},{key:"Effects",labelKey:"displayLabelEffect",kind:"effects",fixed:!0},{key:"stroke",labelKey:"themeDetailStroke",kind:"theme",fixed:!0},{key:"shadow",labelKey:"themeDetailShadow",kind:"theme",fixed:!0}];function r(q){let J=_.find(Y=>Y.value===q);return J?v(J.labelKey):q||"\u2014"}function m(q){let J=window.AdminThemes;return J&&typeof J.segOf=="function"?J.segOf(q):null}function y(q){let J=M.options||{};if(q.kind==="theme")return!1;if(q.kind==="effects")return!J.Effects||J.Effects[0]!==!1;let Y=J[q.key];return!!(Y&&Y[0]!==!1)}function s(q){let J=window.AdminThemes,Y=J&&typeof J.styleDefaults=="function"?J.styleDefaults():null;return Y&&Y[q]||null}function t(q){let J=s(q);return J&&J.source==="theme"?J.value:(M.options&&M.options[q]||[])[3]}function n(q){if(q.key!=="Color"&&q.key!=="FontFamily")return"";let J=s(q.key);return J?J.source==="theme"?`<span class="admin-ui-chip" data-source-chip="theme">${P(v("styleFromTheme"))}</span>`:J.rejected?`<span class="admin-ui-chip is-warn" data-source-chip="rejected"
        title="${P(String(J.theme_value||""))}">${P(v("styleThemeValueUnused"))}</span>`:"":""}function e(q){let J=y(q),Y=l(q);return(Y?`<div class="admin-dsp2-value-badge ${J?"is-on":""}" data-value-badge>${P(Y)}</div>`:"")+n(q)}function l(q){if(q.key==="Color"||q.key==="FontFamily")return q.fmt(t(q.key));if(q.kind==="theme"){let ae=m(q.key),ue=k[q.key].find(me=>me.value===ae);return ue?v(ue.labelKey):"\u2014"}if(q.kind==="effects")return"";let Y=(M.options&&M.options[q.key]||[])[3];return q.fmt?q.fmt(Y):Y!=null?String(Y):"\u2014"}function w(q,J){let Y=J[3],ae=x[q.key],ue=y(q);if(q.kind==="slider"){let me=ae,he=Y!=null?Number(Y):me.min,we=isFinite(he)?he:me.min,Ee=(we-me.min)/Math.max(1e-6,me.max-me.min)*100,_e=P(v(q.labelKey));return`
        <div class="admin-dsp2-track" data-track="${q.key}">
          <input type="number" class="admin-dsp2-num" data-num-key="${q.key}" data-num-index="3"
            aria-label="${_e}"
            min="${me.min}" max="${me.max}" step="${S(q.key)}" value="${P(String(we))}" />
          <div class="admin-dsp2-slider">
            <div class="admin-dsp2-slider-track">
              <div class="admin-dsp2-slider-fill" style="width:${Ee.toFixed(2)}%"></div>
              <div class="admin-dsp2-slider-thumb" style="left:calc(${Ee.toFixed(2)}% - 8px)"></div>
            </div>
            <input type="range" class="admin-dsp2-range" data-range-key="${q.key}" aria-label="${_e}"
              min="${me.min}" max="${me.max}" step="${S(q.key)}" value="${P(String(we))}" />
            <div class="admin-dsp2-slider-axis">
              <span>${me.min}${me.unit}</span><span>${me.max}${me.unit}</span>
            </div>
          </div>
        </div>`}if(q.kind==="size"){let me=Number(Y);return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${D.map(he=>{let we=me===he;return`<button type="button" class="admin-dsp2-fchip ${we?"is-active":""}"
              data-chip-key="FontSize" data-chip-value="${he}" aria-pressed="${we}">${he}</button>`}).join("")}
        </div>`}if(q.kind==="color"){let me="#"+String(Y||"FFFFFF").replace(/^#/,"").toUpperCase();return`
        <div class="admin-dsp2-swatches">
          ${z().map(he=>{let we=he.slice(1),Ee=he.toUpperCase()===me;return`<button type="button" class="admin-dsp2-swatch ${Ee?"is-active":""}"
              data-chip-key="Color" data-chip-value="${we}"
              style="background:${he}" aria-label="${he}" aria-pressed="${Ee}"></button>`}).join("")}
          <label class="admin-dsp2-swatch-custom" title="${P(v("specificColor"))}">
            <span class="sr-only">${P(v("specificColor"))}</span>
            <input type="color" data-num-key="Color" data-num-index="3"
              value="${P(me)}" />
          </label>
        </div>
      `}if(q.key==="FontFamily"){let me=(M.fonts&&M.fonts.length?M.fonts:["NotoSansTC","Inter"]).map(Se=>{let Ce=typeof Se=="string"?Se:Se.name||Se.family||"",De=typeof Se=="string"?Se:Se.label||Se.name||Se.family||"";return{value:Ce,label:De}}).filter(Se=>Se.value),he=String(Y||""),we=ue&&!!M.allowlistEdit.FontFamily,Ee=we?M.allowlistEdit.FontFamily:new Set(o("FontFamily").map(Se=>c("FontFamily",Se))),_e=!we&&Ee.size===0;return`
        <div class="admin-dsp2-chiprow admin-dsp2-chiprow-wrap">
          ${me.map(Se=>{let Ce=Se.value===he,De=we?Ee.has(Se.value):_e||Ee.has(Se.value),Me=["admin-dsp2-tchip",Ce?"is-active":"",we?"is-editing":"",ue&&!De?"is-blocked":""].filter(Boolean).join(" "),He=we?`data-allow-key="FontFamily" data-allow-value="${P(Se.value)}"`:`data-chip-key="FontFamily" data-chip-value="${P(Se.value)}"`;return`<button type="button" class="${Me}" ${He}
              aria-pressed="${we?De?"true":"false":Ce?"true":"false"}">
              ${we?`<span class="admin-dsp2-allow-mark">${De?"\u2713 ":""}</span>`:""}${P(Se.label)}
            </button>`}).join("")}
          <a class="admin-dsp2-link" href="#/assets/fonts">${P(v("adminRouteTitle_fonts"))} \u203A</a>
        </div>
        ${A(q)}
      `}if(q.key==="Layout"){let me=String(Y||"scroll"),he=ue&&!!M.allowlistEdit.Layout,we=he?M.allowlistEdit.Layout:new Set(o("Layout").map(_e=>c("Layout",_e))),Ee=!he&&we.size===0;return`
        <div class="admin-dsp2-tiles">
          ${_.map(_e=>{let Se=_e.value===me,Ce=he?we.has(_e.value):Ee||we.has(_e.value),De=["admin-dsp2-tile",Se?"is-active":"",he?"is-editing":"",ue&&!Ce?"is-blocked":""].filter(Boolean).join(" "),Me=he?`data-allow-key="Layout" data-allow-value="${_e.value}"`:`data-chip-key="Layout" data-chip-value="${_e.value}"`;return`<button type="button" class="${De}" ${Me}
              aria-pressed="${he?Ce?"true":"false":Se?"true":"false"}">
              <span class="admin-dsp2-tile-icon" aria-hidden="true">${_e.icon}</span>
              <span class="admin-dsp2-tile-label">${v(_e.labelKey)}</span>
              ${he?`<span class="admin-dsp2-allow-mark">${Ce?"\u2713":""}</span>`:""}
            </button>`}).join("")}
        </div>
        ${A(q)}
      `}if(q.kind==="effects")return`<a class="admin-dsp2-link" href="#/effects">${P(v("adminNavEffects"))} \u203A</a>`;if(q.kind==="theme"){let me=m(q.key);return`
        <span class="admin-ui-seg admin-dsp2-seg" data-theme-seg="${q.key}" role="group"
              aria-label="${P(v(q.labelKey))}">
          ${k[q.key].map(he=>{let we=he.value===me;return`<button type="button" data-theme-opt="${he.value}" class="${we?"is-active":""}"
              aria-pressed="${we?"true":"false"}">${P(v(he.labelKey))}</button>`}).join("")}
        </span>`}return""}function A(q){if(!p(q.key)||!y(q))return"";let J=!!M.allowlistEdit[q.key],Y=o(q.key),ae=h(q.key).length||0,ue=Y.length>0?v("displayAllowSummaryPartial",{n:Y.length,total:ae,label:b(q.key)}):v("displayAllowSummaryAll",{total:ae});return`
      <div class="admin-dsp2-allow-controls" data-allow-controls="${q.key}">
        <span class="admin-dsp2-allow-summary" data-allow-summary="${q.key}">${P(ue)}</span>
        ${J?`
          <button type="button" class="admin-dsp2-allow-btn is-apply" data-allow-action="apply" data-allow-key="${q.key}">${P(v("displayApply"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-cancel" data-allow-action="cancel" data-allow-key="${q.key}">${P(v("cancel"))}</button>
          <button type="button" class="admin-dsp2-allow-btn is-clear" data-allow-action="clear" data-allow-key="${q.key}">${P(v("displayAllowAllBtn"))}</button>
        `:`
          <button type="button" class="admin-dsp2-allow-btn" data-allow-action="edit" data-allow-key="${q.key}">${P(v("displayEditAllowlistTitle"))}</button>
        `}
      </div>`}function b(q){return v(q==="Color"?"displayLabelColor":q==="FontFamily"?"displayLabelFontFamily":q==="Layout"?"displayLabelLayout":"displayLabelOption")}function C(q,J){if(q.kind!=="slider"&&q.kind!=="size"||!y(q))return"";let Y=x[q.key],ae=J[1]!=null?J[1]:Y.min,ue=J[2]!=null?J[2]:Y.max,me=S(q.key),he=(we,Ee,_e,Se)=>`
        <label class="admin-dsp2-band-cell">
          <span class="admin-ui-monolabel">${P(v(we))}</span>
          <span class="admin-dsp2-band-input">
            <input type="number" data-num-key="${q.key}" data-num-index="${Ee}" ${Se}
              value="${P(String(_e))}" />
            ${Y.unit?`<span>${Y.unit}</span>`:""}
          </span>
        </label>`;return`
      <div class="admin-dsp2-band">
        ${he("displayMinAudience",1,ae,`min="${Y.min}" max="${Y.max}" step="${me}"`)}
        ${he("displayMaxAudience",2,ue,`min="${Y.min}" max="${Y.max}" step="${me}"`)}
        ${he("mlStep","step",me,'min="0.1" step="0.1"')}
      </div>`}function O(q){let J=y(q),Y=P(v(q.labelKey)+" \xB7 "+v("displayColAudience")),ae=P(v(J?"displayCustomizable":"displayLocked")),ue=q.fixed?`disabled aria-disabled="true" data-fixed-toggle="${q.key}"`:`data-toggle-key="${q.key}"`;return`
      <button type="button" class="admin-dsp2-pill ${J?"is-on":""}" ${ue}
        aria-pressed="${J?"true":"false"}" aria-label="${Y}">
        <span class="admin-dsp2-pill-track" aria-hidden="true"><span class="admin-dsp2-pill-thumb"></span></span>
        <span class="admin-dsp2-pill-label">${ae}</span>
      </button>`}function Q(q){let J=M.options&&M.options[q.key]||[!1,"","",""],Y=y(q),ae=q.kind==="color"&&Y?'<div class="admin-dsp2-row-ext admin-color-palette" data-row-ext="Color" data-admin-color-palette></div>':"";return`
      <div class="admin-dsp2-row ${Y?"is-on":"is-off"} ${q.fixed?"is-fixed":""}" data-row-key="${q.key}">
        <div class="admin-dsp2-cell-label">
          <div class="admin-dsp2-cell-label-name">${P(v(q.labelKey))}</div>
          <div class="admin-dsp2-cell-badges" data-row-badges>${e(q)}</div>
        </div>
        <div class="admin-dsp2-cell-center">
          <div class="admin-dsp2-picker" data-picker-host>${w(q,J)}</div>
          <div class="admin-dsp2-band-host" data-band-host>${C(q,J)}</div>
        </div>
        <div class="admin-dsp2-cell-toggle">${O(q)}</div>
      </div>${ae}`}function U(){let q=document.getElementById("dsp2-rows");if(q){if(!M.options){q.innerHTML=`${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):P(v("loading"))}`;return}q.innerHTML=d.map(Q).join(""),H(),se()}}function z(){let q=o("Color");return[...new Set((q.length?q:L).map(J=>"#"+String(J).replace(/^#/,"").toUpperCase()).filter(J=>/^#[0-9A-F]{6}$/.test(J)))]}function I(q){let J=q.slice(1).match(/.{2}/g).map(Y=>{let ae=parseInt(Y,16)/255;return ae<=.04045?ae/12.92:((ae+.055)/1.055)**2.4});return J[0]*.2126+J[1]*.7152+J[2]*.0722>.179?"var(--slate-950)":"var(--color-white)"}function N(q,J="error"){M.paletteNotice={message:q,type:J};let Y=document.querySelector("[data-palette-feedback]");Y&&(Y.textContent=q,Y.classList.toggle("is-error",J==="error"))}function K(q,J=!0){let Y=document.querySelector("[data-admin-color-palette]"),ae=Y?.querySelector("[data-palette-preview-text]");!ae||!/^#[0-9A-F]{6}$/i.test(q)||(M.palettePreview=q.toUpperCase(),ae.style.color=q,Y.querySelector("[data-palette-preview-code]").textContent=q.toUpperCase(),Y.querySelectorAll("[data-palette-preview]").forEach(ue=>{let me=ue.dataset.palettePreview===q.toUpperCase();ue.setAttribute("aria-pressed",String(me)),ue.closest(".admin-color-palette-chip").classList.toggle("is-previewing",me)}),J&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(ae.getAnimations().forEach(ue=>ue.cancel()),ae.animate([{opacity:0,transform:"translateX(12px)"},{opacity:1,transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.2,.7,.2,1)"})))}function H(){let q=document.querySelector("[data-admin-color-palette]");if(!q||!M.options)return;let J=z(),Y=(M.options.ViewerColorPicker||[!0])[0]!==!1,ae=M.paletteBusy?"disabled":"",ue=M.palettePreview||J[0],me=P(M.paletteDraft),he=M.paletteNotice;q.setAttribute("aria-busy",String(M.paletteBusy)),q.innerHTML=`
      <div class="admin-color-palette-head">
        <div>
          <h3 class="admin-color-palette-title">${P(v("viewerPaletteTitle"))}</h3>
          <p class="admin-color-palette-note">${P(v("viewerPaletteHint"))}</p>
        </div>
        <span class="admin-color-palette-count"><strong data-palette-count>${J.length}</strong><span>${P(v("viewerPaletteCountUnit"))}</span></span>
      </div>
      <div class="admin-color-palette-body">
        <div class="admin-color-palette-editor">
          <div class="admin-color-palette-list">
            ${J.map((we,Ee)=>`<div class="admin-color-palette-chip" style="--palette-color:${we};--palette-ink:${I(we)}">
              <button type="button" class="admin-color-palette-sample" data-palette-preview="${we}"
                aria-label="${P(v("viewerPalettePreviewColor",{color:we}))}" aria-pressed="${we===ue}" ${ae}>
                <span class="admin-color-palette-number" aria-hidden="true">${String(Ee+1).padStart(2,"0")}</span>
                <span class="admin-color-palette-tick" aria-hidden="true">\u2713</span>
              </button>
              <code>${we}</code>
              <button type="button" class="admin-color-palette-remove" data-palette-remove="${we}" ${J.length<=1?"disabled":ae}
                aria-label="${P(v("viewerPaletteRemove",{color:we}))}"><span aria-hidden="true">\xD7</span></button>
            </div>`).join("")}
          </div>
          <div class="admin-color-palette-compose">
            <label class="admin-color-palette-compose-label" for="adminPaletteHex">${P(v("viewerPaletteAdd"))}</label>
            <div class="admin-color-palette-add">
              <label class="admin-color-palette-picker">
                <span class="sr-only">${P(v("viewerCustomColor"))}</span>
                <input type="color" value="${/^#[0-9A-F]{6}$/i.test(M.paletteDraft)?me:"#38bdf8"}" data-palette-picker ${ae} />
              </label>
              <input id="adminPaletteHex" class="admin-color-palette-code" type="text" data-palette-hex value="${me}"
                ${M.paletteInvalid?'aria-invalid="true"':""}
                placeholder="#RRGGBB" maxlength="7" spellcheck="false" autocomplete="off" ${ae} />
              <button type="button" class="admin-color-palette-add-btn" data-palette-add ${J.length>=64?"disabled":ae}>
                <span aria-hidden="true">\uFF0B</span> ${P(v("viewerPaletteAdd"))}
              </button>
            </div>
            <p class="admin-color-palette-note">${P(v(J.length>=64?"viewerPaletteLimit":"viewerPaletteMinimum"))}</p>
            <p class="admin-color-palette-feedback ${he?.type==="error"?"is-error":""}" data-palette-feedback role="status" aria-live="polite">${he?P(he.message):""}</p>
          </div>
        </div>
        <aside class="admin-color-palette-aside">
          <div class="admin-color-palette-stage">
            <div class="admin-color-palette-stage-head"><span>${P(v("viewerPalettePreview"))}</span><span class="admin-color-palette-stage-dot" aria-hidden="true"></span></div>
            <div class="admin-color-palette-stage-content"><span data-palette-preview-text>${P(v("viewerPreviewSample"))}</span></div>
            <div class="admin-color-palette-stage-foot"><span data-palette-preview-code>${ue}</span><span aria-hidden="true">\u2192</span></div>
          </div>
          <p class="admin-color-palette-note admin-color-palette-preview-hint">${P(v("viewerPalettePreviewHint"))}</p>
          <label class="admin-color-palette-policy">
            <span><strong>${P(v("viewerPaletteAllowPicker"))}</strong>
              <span class="admin-color-palette-note">${P(v("viewerPaletteAllowPickerHint"))}</span></span>
            <span class="admin-color-palette-switch">
              <input type="checkbox" data-viewer-color-picker ${Y?"checked":""} ${ae} />
              <span class="admin-color-palette-switch-track" aria-hidden="true"></span>
            </span>
          </label>
          <div class="admin-color-palette-sync" role="status"><span aria-hidden="true"></span><span data-palette-sync-status>${P(v("viewerPaletteSync"))}</span></div>
        </aside>
      </div>`,K(ue,!1)}async function G(q,J){if(M.paletteBusy)return;let Y=document.querySelector("[data-admin-color-palette]");M.paletteBusy=!0,Y.setAttribute("aria-busy","true"),Y.querySelector("[data-palette-sync-status]").textContent=v("viewerPaletteSaving"),Y.querySelectorAll("input, button").forEach(me=>{me.disabled=!0});let ae=await $e("Color",q);M.paletteBusy=!1,M.paletteNotice={type:ae?"success":"error",message:v(ae?"viewerPaletteSaved":"updateFailed")},ae&&J&&(M.palettePreview=J),H(),(J&&ae?Y.querySelector(`[data-palette-preview="${J}"]`):Y.querySelector("[data-palette-hex]"))?.focus({preventScroll:!0})}function ie(q,J){let Y=M.options&&M.options[q];return Y&&Y[3]!=null?Y[3]:J}function se(){let q=document.querySelector("[data-preview-stage]"),J=document.querySelector("[data-preview-pill='1']"),Y=document.querySelector("[data-preview-pill='2']"),ae=document.querySelector("[data-preview-foot-l]"),ue=document.querySelector("[data-preview-foot-r]");if(!q||!J||!Y||!M.options)return;let me=Number(ie("FontSize",32)),he=Number(ie("Opacity",92)),we=Number(ie("Speed",1)),Ee="#"+String(t("Color")||ie("Color","7DD3FC")).replace(/^#/,""),_e=String(t("FontFamily")||ie("FontFamily","NotoSansTC")),Se=String(ie("Layout","scroll")),Ce=Math.min(me,36),De=Math.max(0,Math.min(100,he))/100,Me=window.AdminThemes&&window.AdminThemes.activeStyles&&window.AdminThemes.activeStyles()||{},He=Me.textStroke?Math.max(0,Math.min(6,Number(Me.strokeWidth)||0)):0,ze=/^#[0-9a-fA-F]{3,8}$/.test(String(Me.strokeColor||""))?Me.strokeColor:"#000000",Xe=Me.textShadow?Math.max(0,Math.min(40,Number(Me.shadowBlur)||0)):0;J.style.fontSize=Ce+"px",J.style.color=Ee,J.style.opacity=De.toFixed(2),J.style.fontFamily=_e+", system-ui, sans-serif",J.style.webkitTextStroke=He?`${He}px ${ze}`:"",J.style.paintOrder=He?"stroke fill":"",J.style.textShadow=Xe?`0 0 ${Xe}px ${Ee}`:"none",Y.style.fontSize=(Ce*.78).toFixed(0)+"px",Y.style.opacity=(De*.9).toFixed(2),Y.style.fontFamily=_e+", system-ui, sans-serif",q.dataset.layout=Se,ae&&(ae.textContent=`${r(Se)} \xB7 ${me}px \xB7 ${(+we).toFixed(1)}\xD7`),ue&&(ue.textContent=v("displayOpacitySuffix",{n:Math.round(he)}))}let le=["Color","ViewerColorPicker","FontFamily"];function ge(q){le.includes(q)&&window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh()}async function ve(q,J){try{let Y=await window.csrfFetch("/admin/Set",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:q,enabled:!!J})});if(!Y.ok)throw new Error("toggle "+Y.status);Array.isArray(M.options[q])||(M.options[q]=[!1,"","",""]),M.options[q][0]=!!J,J||delete M.allowlistEdit[q],U(),ge(q),q==="ViewerColorPicker"?document.querySelector("[data-viewer-color-picker]")?.focus({preventScroll:!0}):document.querySelector(`[data-toggle-key="${q}"]`)?.focus({preventScroll:!0});let ae=d.find(me=>me.key===q),ue=q==="ViewerColorPicker"?v("viewerPaletteAllowPicker"):ae?v(ae.labelKey):q;window.showToast&&window.showToast(`${ue} ${v("settingsUpdated")}`,!0)}catch(Y){console.warn("[admin-display] toggle failed:",Y),window.showToast&&window.showToast(v("updateFailed"),!1),await te(),U()}}async function Te(q,J,Y){try{let ae=Y;if(q==="Color"){let me=String(ae).replace(/^#/,"");if(!/^[0-9A-Fa-f]{6}$/.test(me)){window.showToast&&window.showToast(v("colorFormatError"),!1);return}ae=me.toUpperCase()}else if(q==="Opacity"||q==="FontSize"||q==="Speed"){ae=q==="Speed"?parseFloat(ae):parseInt(ae,10);let me=x[q];if(Number.isNaN(ae)||me&&(ae<me.min||ae>me.max)){window.showToast&&window.showToast(`${q} ${me.min}\u2013${me.max}`,!1);return}}let ue=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:q,value:ae,index:J})});if(!ue.ok)throw new Error("update "+ue.status);Array.isArray(M.options[q])||(M.options[q]=[!1,"","",""]),M.options[q][J]=ae,Z(q),se(),ge(q)}catch(ae){console.warn("[admin-display] update failed:",ae),window.showToast&&window.showToast(v("updateFailed"),!1)}}async function $e(q,J){try{let Y=await window.csrfFetch(`/admin/options/${encodeURIComponent(q)}/allowlist`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({allowlist:J})});if(!Y.ok)throw new Error("allowlist "+Y.status);let ae=await Y.json().catch(()=>({}));ae&&Array.isArray(ae.option)?M.options[q]=ae.option:Array.isArray(M.options[q])&&(M.options[q][1]=J.slice()),Z(q),se(),ge(q);let ue=h(q).length||0,me=q==="Color"?v("settingsUpdated"):J.length>0?v("displayAllowlistToastPartial",{key:q,n:J.length,total:ue}):v("displayAllowlistToastAll",{key:q});return q!=="Color"&&window.showToast&&window.showToast(me,!0),!0}catch(Y){return console.warn("[admin-display] allowlist failed:",Y),q!=="Color"&&window.showToast&&window.showToast(v("updateFailed"),!1),!1}}function Z(q){let J=document.querySelector(`#${u} [data-row-key="${q}"]`);if(!J||!M.options)return;let Y=d.find(he=>he.key===q);if(!Y)return;let ae=M.options[q]||[!1,"","",""],ue=ae[3],me=J.querySelector("[data-row-badges]");if(me&&(me.innerHTML=e(Y)),p(q)||Y.kind==="theme"){let he=J.querySelector("[data-picker-host]");he&&(he.innerHTML=w(Y,ae));return}if(q==="FontSize"){J.querySelectorAll(`[data-chip-key="${q}"]`).forEach(we=>{let Ee=String(we.getAttribute("data-chip-value"))===String(ue??"");we.classList.toggle("is-active",Ee),we.setAttribute("aria-pressed",Ee?"true":"false")});let he=J.querySelector("[data-band-host]");he&&!he.contains(document.activeElement)&&(he.innerHTML=C(Y,ae))}if(Y.kind==="slider"){let he=x[q],we=Number(ue??he.min),Ee=(we-he.min)/Math.max(1e-6,he.max-he.min)*100,_e=J.querySelector(".admin-dsp2-slider-fill"),Se=J.querySelector(".admin-dsp2-slider-thumb");_e&&(_e.style.width=Ee.toFixed(2)+"%"),Se&&(Se.style.left=`calc(${Ee.toFixed(2)}% - 8px)`);let Ce=J.querySelector(".admin-dsp2-range");Ce&&document.activeElement!==Ce&&(Ce.value=String(we));let De=J.querySelector(".admin-dsp2-num");De&&document.activeElement!==De&&(De.value=String(we));let Me=J.querySelector("[data-band-host]");Me&&!Me.contains(document.activeElement)&&(Me.innerHTML=C(Y,ae))}}async function te(){try{let q=await fetch("/get_settings",{credentials:"same-origin"});if(!q.ok)throw new Error(q.status);M.options=await q.json()}catch(q){console.warn("[admin-display] /get_settings failed:",q),M.options=M.options||{}}}async function re(){try{let q=await fetch("/fonts",{credentials:"same-origin"});if(!q.ok)throw new Error(q.status);let J=await q.json();M.fonts=Array.isArray(J)?J:J.fonts||[],window.AdminThemes?.setFontOptions?.(M.fonts)}catch{M.fonts=["NotoSansTC","Inter"]}}function de(){if(!M.options){window.showToast&&window.showToast(v("loading"),!1);return}let q={exported_at:new Date().toISOString(),app_version:window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"",options:M.options},J=new Blob([JSON.stringify(q,null,2)],{type:"application/json"}),Y=URL.createObjectURL(J),ae=document.createElement("a");ae.href=Y,ae.download=`danmu-display-settings-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(ae),ae.click(),document.body.removeChild(ae),URL.revokeObjectURL(Y),window.showToast&&window.showToast(v("displayExportDone"),!0)}let oe=["Opacity","FontSize","Speed","Color","FontFamily","Layout"],pe=["Color","FontFamily","Layout"];function fe(){let q=window.DANMU_CONFIG?.settingDefaults||{},J=window.DANMU_CONFIG?.settingRanges||{},Y=[];for(let ae of oe){let ue=q[ae];if(!Array.isArray(ue)||ue.length<4)return null;if(Y.push({url:"/admin/Set",body:{key:ae,enabled:!!ue[0]}}),pe.includes(ae)){if(ue[3]!==""&&ue[3]!=null){let me=ae==="Color"?String(ue[3]).replace(/^#/,"").toUpperCase():ue[3];Y.push({url:"/admin/update",body:{type:ae,value:me,index:3}})}}else{let me=J[ae];if(!me)return null;let he=we=>Math.min(me.max,Math.max(me.min,Number(we)));Y.push({url:"/admin/update",body:{type:ae,value:me.min,index:1}}),Y.push({url:"/admin/update",body:{type:ae,value:me.max,index:2}}),Y.push({url:"/admin/update",body:{type:ae,value:he(ue[3]),index:3}})}}return Y}async function Ie(){if(!await window.HudConfirm?.open({icon:"\u21A9",title:v("displayRevertConfirmTitle"),subtitle:v("cfmSubRevertDefaults"),severity:"danger",body:v("displayRevertConfirm"),confirmLabel:v("displayDeployRevert")}))return;let J=!1;try{let Y=fe();if(!Y)throw new Error("server defaults unavailable");for(let ae of Y){let ue=await window.csrfFetch(ae.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ae.body)});if(!ue||!ue.ok)throw new Error(`${ae.url} ${ue?ue.status:"?"}`)}}catch(Y){J=!0,console.warn("[admin-display] revert failed:",Y)}await te(),U(),window.AdminThemes&&window.AdminThemes.refresh&&window.AdminThemes.refresh(),window.showToast&&window.showToast(v(J?"updateFailed":"displayRevertDone"),!J)}function ee(q){q.addEventListener("click",J=>{let Y=J.target.closest("[data-palette-preview]");if(Y){K(Y.dataset.palettePreview);return}let ae=J.target.closest("[data-palette-remove]");if(ae){let _e=z();if(_e.length>1){let Se=_e.filter(Ce=>Ce!==ae.dataset.paletteRemove);G(Se,Se.includes(M.palettePreview)?M.palettePreview:Se[0])}return}if(J.target.closest("[data-palette-add]")){let _e=q.querySelector("[data-palette-hex]"),Se=String(_e.value).trim().replace(/^#/,"").toUpperCase();if(!/^[0-9A-F]{6}$/.test(Se)){M.paletteInvalid=!0,_e.setAttribute("aria-invalid","true"),N(v("colorFormatError"));return}let Ce=z();if(Ce.includes("#"+Se)){N(v("viewerPaletteDuplicate"));return}Ce.length<64&&G([...Ce,"#"+Se],"#"+Se);return}let ue=J.target.closest("[data-toggle-key]");if(ue){let _e=ue.getAttribute("data-toggle-key"),Se=!!(M.options[_e]||[])[0];ve(_e,!Se);return}let me=J.target.closest("[data-theme-opt]");if(me){let _e=me.closest("[data-theme-seg]");_e&&window.AdminThemes&&window.AdminThemes.setSeg&&window.AdminThemes.setSeg(_e.getAttribute("data-theme-seg"),me.getAttribute("data-theme-opt"));return}let he=J.target.closest("[data-allow-action]");if(he){let _e=he.getAttribute("data-allow-action"),Se=he.getAttribute("data-allow-key");if(!Se)return;if(_e==="edit"){let Ce=o(Se).map(De=>c(Se,De));M.allowlistEdit[Se]=new Set(Ce.length?Ce:h(Se)),Z(Se);return}if(_e==="cancel"){delete M.allowlistEdit[Se],Z(Se);return}if(_e==="clear"){delete M.allowlistEdit[Se],$e(Se,[]);return}if(_e==="apply"){let Ce=M.allowlistEdit[Se]||new Set,De=h(Se),Me=Array.from(Ce),He=De.length>0&&Me.length===De.length&&De.every(ze=>Ce.has(ze));delete M.allowlistEdit[Se],$e(Se,He?[]:Me);return}}let we=J.target.closest("[data-allow-key][data-allow-value]");if(we){let _e=we.getAttribute("data-allow-key"),Se=M.allowlistEdit[_e];if(Se){let Ce=c(_e,we.getAttribute("data-allow-value"));Se.has(Ce)?Se.delete(Ce):Se.add(Ce),Z(_e)}return}let Ee=J.target.closest("[data-chip-key]");if(Ee){let _e=Ee.getAttribute("data-chip-key"),Se=Ee.getAttribute("data-chip-value");q.querySelectorAll(`[data-chip-key="${_e}"]`).forEach(Ce=>Ce.classList.remove("is-active")),Ee.classList.add("is-active"),Te(_e,3,Se);return}if(J.target.closest("#dsp2-revert")){Ie();return}if(J.target.closest("#dsp2-export")){de();return}}),q.addEventListener("keydown",J=>{J.key==="Enter"&&J.target.matches("[data-palette-hex]")&&!J.isComposing&&(J.preventDefault(),q.querySelector("[data-palette-add]")?.click())}),q.addEventListener("change",J=>{let Y=J.target;if(!Y)return;if(Y.matches("[data-viewer-color-picker]")){Y.disabled=!0,ve("ViewerColorPicker",Y.checked);return}if(Y.closest("[data-vi-toggle]")){qe({enabled:Y.checked});return}if(Y.closest("[data-vi-ext]")){let we=Array.from(q.querySelectorAll("[data-vi-ext]")).filter(Ee=>Ee.checked).map(Ee=>Ee.getAttribute("data-vi-ext"));qe({extensions:we});return}if(Y.id==="viewer-images-hosts"){qe({hosts:Y.value.split(/[\s,]+/).filter(Boolean)});return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){Te(Y.getAttribute("data-range-key"),3,Y.value);return}let ae=Y.getAttribute("data-num-key");if(!ae)return;let ue=Y.getAttribute("data-num-index");if(ue==="step"){$(ae,Y.value);let we=Y.closest("[data-row-key]"),Ee=d.find(Se=>Se.key===ae),_e=we&&we.querySelector("[data-band-host]");_e&&Ee&&(_e.innerHTML=C(Ee,M.options[ae]||[])),Z(ae);return}let me=parseInt(ue,10);if(Number.isNaN(me))return;let he=Y.value;ae==="Color"&&(he=String(he).replace(/^#/,"").toUpperCase()),Te(ae,me,he)}),q.addEventListener("input",J=>{let Y=J.target;if(Y){if(Y.matches("[data-palette-picker]")){M.paletteDraft=Y.value.toUpperCase(),M.paletteInvalid=!1;let ae=q.querySelector("[data-palette-hex]");ae.value=M.paletteDraft,ae.removeAttribute("aria-invalid"),N("","success"),K(M.paletteDraft);return}if(Y.matches("[data-palette-hex]")){M.paletteDraft=Y.value,M.paletteInvalid=!1;let ae=Y.value.replace(/^#/,"");Y.removeAttribute("aria-invalid"),N("","success"),/^[0-9a-fA-F]{6}$/.test(ae)&&(q.querySelector("[data-palette-picker]").value="#"+ae,K("#"+ae));return}if(Y.classList&&Y.classList.contains("admin-dsp2-range")){let ae=Y.getAttribute("data-range-key"),ue=x[ae],me=Number(Y.value),he=(me-ue.min)/Math.max(1e-6,ue.max-ue.min)*100,we=Y.closest("[data-row-key]");if(we){let Ee=we.querySelector(".admin-dsp2-slider-fill"),_e=we.querySelector(".admin-dsp2-slider-thumb");Ee&&(Ee.style.width=he.toFixed(2)+"%"),_e&&(_e.style.left=`calc(${he.toFixed(2)}% - 8px)`);let Se=we.querySelector(".admin-dsp2-num");Se&&(Se.value=String(me))}Array.isArray(M.options[ae])&&(M.options[ae][3]=me),se();return}if(Y.classList&&Y.classList.contains("admin-dsp2-num")){let ae=Y.getAttribute("data-num-key"),ue=parseInt(Y.getAttribute("data-num-index"),10);if(Number.isNaN(ue)||!Array.isArray(M.options[ae]))return;M.options[ae][ue]=Y.type==="number"?Number(Y.value):Y.value,se()}}})}function W(q){q.addEventListener("click",J=>{let Y=J.target.closest("[data-dl-step]");if(Y){let ue=Y.closest("[data-dl-stepper]");if(!ue)return;let me=ue.getAttribute("data-dl-stepper"),he=Number(Re[me]??0);Ue(me,he+Number(Y.getAttribute("data-dl-step")));return}let ae=J.target.closest("[data-dl-opt]");if(ae){let ue=ae.closest("[data-dl-seg]");if(!ue)return;let me=ue.getAttribute("data-dl-seg"),he=ae.getAttribute("data-dl-opt");Ue(me,["safe_area","poll_vote_opacity"].indexOf(me)!==-1?Number(he):he)}}),q.addEventListener("change",J=>{let Y=J.target.closest("[data-dl-toggle]");if(Y){Ue(Y.getAttribute("data-dl-toggle"),Y.checked);return}let ae=J.target.closest("[data-dl-range]");ae&&Ue(ae.getAttribute("data-dl-range"),Number(ae.value))}),q.addEventListener("input",J=>{let Y=J.target.closest("[data-dl-range]");if(!Y)return;let ae=Y.getAttribute("data-dl-range"),ue=q.querySelector(`[data-dl-value="${ae}"]`);ue&&(ue.textContent=Y.value+"%")})}let V=null,X=null,ne={},ce=0,ke="",xe=q=>(q&&q.hosts||[]).join(`
`);function Be(){return Object.assign({},V||{},X||{},ne)}function Ae(){let q=document.getElementById(u);if(!q||!V)return;let J=Be(),Y=q.querySelector("[data-vi-toggle]");Y&&(Y.checked=!!J.enabled),Fe(q,!!J.enabled);let ae=q.querySelector("#viewer-images-hosts"),ue=X&&"hosts"in X||"hosts"in ne;ae&&!ue&&document.activeElement!==ae&&ae.value===ke&&(ae.value=xe(V),ke=ae.value);let me=J.extensions||[];q.querySelectorAll("[data-vi-ext]").forEach(he=>{he.checked=me.indexOf(he.getAttribute("data-vi-ext"))!==-1})}function Fe(q,J){q.querySelectorAll("[data-vi-row]").forEach(Y=>{Y.style.display=J?"":"none"})}async function Le(q){try{let J=await q(),Y=null;try{Y=await J.json()}catch{Y=null}return{ok:!!(J.ok&&Y),body:Y}}catch(J){return console.warn("[admin-display] viewer-images request failed:",J),{ok:!1,body:null}}}async function Ne(){let q=ce,J=await Le(()=>fetch("/admin/viewer-images",{credentials:"same-origin"})),Y=!X&&!Object.keys(ne).length;J.ok&&Y&&q===ce&&(V=J.body,Ae())}function Oe(q){let J=q&&q.code;return J==="invalid_host"?v("viErrInvalidHost",{host:String(q.detail||"")}):J==="too_many_hosts"?v("viErrTooManyHosts",{max:q.max}):v("updateFailed")}function qe(q){ce+=1;let J=document.getElementById("viewer-images-hosts");if("hosts"in q&&J&&(ke=J.value),"enabled"in q){let Y=document.getElementById(u);Y&&Fe(Y,!!q.enabled)}Object.assign(ne,q),X||je()}async function je(){if(X||!Object.keys(ne).length)return;let q=ne;ne={},X=q;let J=await Le(()=>window.csrfFetch("/admin/viewer-images",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(q)}));if(X=null,J.ok){V=J.body,Ae(),je();return}let Y=ne;ne={},window.showToast&&window.showToast(Oe(J.body),!1),("hosts"in q||"hosts"in Y)&&(ke=null),Ae(),Ne()}let Re={};function Pe(){let q=document.getElementById(g);q&&Object.entries(Re).forEach(([J,Y])=>{let ae=q.querySelector(`[data-dl-value="${J}"]`);ae&&(ae.textContent=J==="max_tracks"?Number(Y)===0?v("dlMaxTracksAuto"):String(Y):String(Y)+"%");let ue=q.querySelector(`[data-dl-range="${J}"]`);ue&&document.activeElement!==ue&&(ue.value=String(Y));let me=q.querySelector(`[data-dl-toggle="${J}"]`);me&&(me.checked=!!Y);let he=q.querySelector(`[data-dl-seg="${J}"]`);he&&he.querySelectorAll("[data-dl-opt]").forEach(we=>{let Ee=we.getAttribute("data-dl-opt")===String(Y);we.classList.toggle("is-active",Ee),we.setAttribute("aria-pressed",Ee?"true":"false")})})}async function Ke(){try{let q=await fetch("/admin/display-layer",{credentials:"same-origin"});if(!q.ok)throw new Error("HTTP "+q.status);Re=await q.json(),Pe()}catch(q){let J=document.getElementById(g);J&&delete J.dataset.loaded,console.warn("[admin-display] display-layer fetch failed:",q)}}async function Ue(q,J){let Y=Re[q];Re[q]=J,Pe();try{let ae=await window.csrfFetch("/admin/display-layer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[q]:J})});if(!ae.ok)throw new Error("display-layer "+ae.status);Re=await ae.json(),Pe()}catch(ae){Re[q]=Y,Pe(),console.warn("[admin-display] display-layer update failed:",ae),window.showToast&&window.showToast(v("updateFailed"),!1)}}let We=!1;async function bn(){let q=document.getElementById("sec-viewer-config-limits");if(!q||We)return;We=!0;let J=(Y,ae)=>{let ue=q.querySelector(Y);ue&&(ue.textContent=ae==null?"\u2014":String(ae))};try{let Y=await fetch("/admin/metrics",{credentials:"same-origin"});if(!Y.ok)return;let ae=await Y.json(),ue=ae.rate_limits&&ae.rate_limits.fire||{},me=ae.rate_limits&&ae.rate_limits.totals||{},he=Math.max(1,(ae.server_time||0)-(ae.server_started_at||0));J("[data-vc-msg-len]",100),J("[data-vc-nick-len]","\u2014"),J("[data-vc-dedup]","\u2014");let we=(ue.hits||0)/he;J("[data-vc-avg-rate]",we.toFixed(2)+"/s"),J("[data-vc-throttled]",ue.violations||0),J("[data-vc-blocked]",me.locked_sources||0),J("[data-vc-deduped]",0)}catch{}finally{We=!1}}function yn(){F.forEach(q=>{let J=document.getElementById(q);J&&J.setAttribute("data-admin-ui-replaced","1")})}function Je(){let q=null;T.forEach(J=>{let Y=document.getElementById(J);Y&&(q&&q.parentElement===Y.parentElement&&q.nextElementSibling!==Y&&q.after(Y),q=Y)})}let Ge=null;function wn(){let q=window.ServerI18n&&window.ServerI18n.currentLang;if(!q||q===Ge)return;let J=Ge===null;if(Ge=q,J)return;let Y=document.createElement("div"),ae=document.getElementById(u);ae&&(Y.innerHTML=a(),ae.replaceChildren(...Y.firstElementChild.childNodes),U(),ke="",Ae());let ue=document.getElementById(g);if(ue){let me=ue.open;Y.innerHTML=i(),ue.replaceChildren(...Y.firstElementChild.childNodes),ue.open=me,Pe()}}function Sn(){if(document.getElementById(f))return;let q=document.getElementById("settings-grid");if(!q)return;function J(ae,ue,me,he,we,Ee){let _e=Ee?"var(--color-crimson, #f87171)":"var(--color-text-strong)";return'<div class="admin-vc-limit-row"><div class="admin-vc-limit-row__label"><div class="admin-vc-limit-row__zh">'+ae+'</div></div><div class="admin-vc-limit-row__value" style="color:'+_e+'">'+me+'<span class="admin-vc-limit-row__unit">'+(he||"")+"</span></div>"+(we?'<div class="admin-vc-limit-row__hint">'+we+"</div>":"")+"</div>"}let Y=document.createElement("details");Y.id=f,Y.className="admin-dsp2-fold lg:col-span-2",Y.innerHTML='<summary class="admin-ui-page-title">'+P(v("displayContentLimitsTitle"))+'</summary><div class="admin-vc-limits-grid"><div class="admin-vc-limit-card">'+J(P(v("displayMsgLenLabel")),"MAX LENGTH","<span data-vc-msg-len>\u2014</span>",P(v("displayMsgLenUnit")),P(v("displayMsgLenHint")))+J(P(v("displayNickLenLabel")),"NICK MAX","<span data-vc-nick-len>\u2014</span>",P(v("displayNickLenUnit")),P(v("displayNickLenHint")))+J(P(v("displayDedupLabel")),"DEDUP WINDOW","<span data-vc-dedup>\u2014</span>","s",P(v("displayDedupHint")))+J(P(v("displayProfanityLabel")),"PROFANITY ACTION","<span data-vc-profanity>"+P(v("displayProfanityDefaultValue"))+"</span>","",P(v("displayProfanityHint")))+'<div class="admin-vc-limit-card__deferred"><div class="admin-vc-limit-card__deferred-row"><span>'+P(v("displayAttachmentLimitLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+P(v("displayComingSoonTag"))+'</span></div><div class="admin-vc-limit-card__deferred-row"><span>'+P(v("displayLinkDetectionLabel"))+'</span><span class="admin-vc-limit-card__deferred-tag">'+P(v("displayComingSoonTag"))+'</span></div></div></div><div class="admin-vc-limit-status"><span class="admin-vc-limit-status__label">'+ServerI18n.t("lbCurrentSession")+'</span><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val" data-vc-avg-rate>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-amber" data-vc-throttled>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-crimson" data-vc-blocked>\u2014</span></div><div class="admin-vc-limit-status__metric"><span class="admin-vc-limit-status__metric-val is-mute" data-vc-deduped>\u2014</span></div><span class="admin-vc-limit-status__spacer"></span><a href="#/audit" class="admin-vc-limit-status__detail">'+P(v("displayAuditLogLink"))+"</a></div></div>",q.appendChild(Y),Je()}let Ve=!1;function Ye(q){let J=document.getElementById("settings-grid");if(!J)return;let Y=q==="viewer"&&!Ve;if(Ve=q==="viewer",!(!Ve&&q!=="overlay")){if(wn(),document.getElementById(g)||(J.insertAdjacentHTML("beforeend",i()),W(document.getElementById(g))),q==="overlay"){let ae=document.getElementById(g);ae.dataset.loaded||(ae.dataset.loaded="1",Ke());return}!Y&&document.getElementById(u)||(document.getElementById(u)||(J.insertAdjacentHTML("beforeend",a()),ee(document.getElementById(u)),Sn(),yn(),Ne()),document.getElementById("sec-themes")?window.AdminThemes?.refresh():window.AdminThemes?.init(),Je(),bn(),Promise.all([te(),re()]).then(U))}}function Qe(){if(!window.DANMU_CONFIG?.session?.logged_in)return;document.addEventListener("admin-route-mount",({detail:J})=>Ye(J.route)),document.addEventListener("admin-themes-changed",()=>{Z("stroke"),Z("shadow"),Z("Color"),Z("FontFamily"),se()});let q=document.querySelector(".admin-dash-grid");document.getElementById("settings-grid")&&Ye(q?.dataset.activeRoute||"viewer")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Qe):Qe()})()});var $t=be(()=>{(function(){"use strict";let u=window.AdminUtils.escapeHtml;function g(){return`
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
                                         aria-label="${u(ServerI18n.t("adminSearchHint"))}"
                                         title="${u(ServerI18n.t("adminSearchHint"))} \u2318K">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/></svg>
                                    </button>
                                    <!-- \u8A2D\u8A08\u7A3F 15 \xB7 HD1\uFF1A\u8AAA\u660E\u62BD\u5C5C\u7531\u300C?\u300D\u6309\u9215\u958B\u3002
                                         \u5728\u9019\u4E4B\u524D\u62BD\u5C5C\u53EA\u6709\u9375\u76E4\uFF08F1\uFF09\u80FD\u958B\uFF0C\u7B49\u65BC\u5C0D\u6ED1\u9F20\u4F7F\u7528\u8005
                                         \u4E0D\u5B58\u5728\u3002\u9375\u76E4\u7684 ? \u5DF2\u6539\u6210\u53EB\u300C\u5FEB\u901F\u9375\u4E00\u89BD\u300D\uFF08KS1\uFF09\u3002 -->
                                    <button class="admin-dash-search is-icon-only" type="button" data-open-help
                                         aria-label="${u(ServerI18n.t("helpDrawerTitle"))}"
                                         title="${u(ServerI18n.t("helpDrawerTitle"))} F1">
                                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 1c0 2-2.5 2-2.5 4M12 17h.01"/></svg>
                                    </button>
                                    <!-- \u8AA0\u5BE6\u7684\u72C0\u614B\u71C8\uFF0B\u6377\u5F91\uFF1A\u5B83\u662F\u5C0E\u822A\uFF08\u524D\u5F80\u986F\u793A\u5C64\u9801\uFF09\uFF0C
                                         \u4E0D\u662F\u958B\u95DC\u3002 -->
                                    <button class="admin-dash-broadcast" type="button" aria-live="polite"
                                        title="${u(ServerI18n.t("adminRouteTitle_overlay"))}" data-i18n-title="adminRouteTitle_overlay" data-route="overlay" data-overlay-pill>
                                        <span class="dot"></span>
                                        <span data-i18n="adminRouteTitle_overlay">${u(ServerI18n.t("adminRouteTitle_overlay"))}</span> \xB7 <span data-overlay-pill-state>\u2014</span>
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
                                                data-i18n="loading">${u(ServerI18n.t("loading"))}</button>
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
                `}window.AdminShell={html:g}})()});var xt=be(()=>{document.addEventListener("DOMContentLoaded",()=>{function u(){let p=document.querySelector('meta[name="csrf-token"]');return p&&p.content||""}let f=(window.DANMU_CONFIG||{}).session||{logged_in:!1};function T(p,o={}){let h={credentials:"same-origin",...o},c=new Headers(o.headers||{});return c.set("X-CSRF-Token",u()),h.headers=c,fetch(p,h)}window.csrfFetch=T;let F=5e3,P={at:0,data:null,promise:null};function R(){return P.data&&Date.now()-P.at<F}function x(){return R()?Promise.resolve(P.data):(P.promise||(P.promise=fetch("/admin/bootstrap",{credentials:"same-origin"}).then(p=>p.ok?p.json():null).then(p=>(p&&(P.data=p,P.at=Date.now()),P.promise=null,p)).catch(()=>(P.promise=null,null))),P.promise)}function D(p){if(!R())return null;let o=P.data[p];return o&&typeof o=="object"&&"_error"in o?null:o}window.__danmuAdminBootstrap={prime:x,get:D},x();let L={};var _=window.AdminUtils.escapeHtml;window.AdminBootstrap={primeBootstrap:x,bootstrapSection:D};async function k(){try{let p=await fetch("/get_settings",{method:"GET",credentials:"same-origin"});if(!p.ok)throw new Error("get_settings "+p.status);L=await p.json()}catch(p){console.error("Get settings failed:",p),showToast(ServerI18n.t("getSettingsFailed"),!1)}}let v=document.getElementById("app-container"),B=(p,o=500)=>"requestIdleCallback"in window?window.requestIdleCallback(p,{timeout:o}):setTimeout(p,o);window.__adminCtx=window.__adminCtx||{},window.__adminCtx.appContainer=v,window.__adminCtx.getSettings=()=>L;function S(){v&&(v.innerHTML=`
      <div class="admin-login-shell"><div class="admin-login-card">
        <img class="admin-login-wordmark is-on-dark" src="/static/wordmark-dark.svg"
             alt="Danmu Fire" width="540" height="96" />
        <img class="admin-login-wordmark is-on-light" src="/static/wordmark-light.svg"
             alt="" aria-hidden="true" width="540" height="96" />
        <form action="/login" method="post" class="admin-login-form">
          <input type="password" name="password" class="admin-login-input" required />
          <button type="submit" class="admin-login-submit">${_(ServerI18n.t("adminLoginSignIn"))}</button>
        </form>
      </div></div>`)}function $(){window.AdminLogin&&typeof window.AdminLogin.render=="function"?window.AdminLogin.render():S()}function M(){v.innerHTML=window.AdminShell.html(),window.AdminEffects?.renderPage(document.getElementById("settings-grid"),L),j(),B(()=>window.AdminEffects?.init()),document.dispatchEvent(new CustomEvent("admin-panel-rendered")),window.AdminRouter.syncSectionLayout(),window.AdminRouter.init(),setTimeout(()=>{window.AdminDashboard?.refreshSidebarBadges?.()},3e3)}function j(){window.ServerI18n&&typeof window.ServerI18n.bindLanguageSelector=="function"&&window.ServerI18n.bindLanguageSelector();let p=document.querySelector("[data-open-help]");p&&p.addEventListener("click",()=>{window.AdminHelp&&window.AdminHelp.toggle()});let o=document.querySelector("[data-open-palette]");if(o){let c=()=>{window.AdminCommandPalette&&window.AdminCommandPalette.open()};o.addEventListener("click",c),o.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),c())})}let h=document.getElementById("logoutButton");h&&h.addEventListener("click",async()=>{try{let c=await T("/logout",{method:"POST"});c.redirected&&(window.location.href=c.url),showToast(ServerI18n.t("logoutSuccess"))}catch(c){console.error("Logout Failed:",c),showToast(ServerI18n.t("logoutFailed"),!1)}})}async function E(){if(f.logged_in){try{sessionStorage.removeItem("admin_login_attempts")}catch{}await k(),M()}else $();window.ServerI18n&&typeof ServerI18n.updateUI=="function"&&ServerI18n.updateUI()}E()},{once:!0})});var Lt=be(()=>{(function(){"use strict";var u=null,g=null;function f(_){return window.csrfFetch("/admin/poll/"+_,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:g})})}async function T(){var _=(document.getElementById("pollQuestion")?.value||"").trim(),k=document.querySelectorAll(".poll-option-input"),v=Array.from(k).map(function($){return $.value.trim()}).filter(Boolean);if(!_){window.showToast(ServerI18n.t("pollEnterQuestion"),!1);return}if(v.length<2){window.showToast(ServerI18n.t("pollMinOptions"),!1);return}try{var B=await window.csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:_,options:v})}),S=await B.json();if(!B.ok){window.showToast(S.error||ServerI18n.t("pollCreateFailed"),!1);return}window.showToast(ServerI18n.t("pollCreated"),!0),D(S),R()}catch{window.showToast(ServerI18n.t("pollCreateFailed"),!1)}}async function F(){try{var _=await f("end"),k=await _.json();if(!_.ok){window.showToast(k.error||ServerI18n.t("pollEndFailed"),!1);return}window.showToast(ServerI18n.t("pollEnded"),!0),D(k),u&&(clearInterval(u),u=null)}catch{window.showToast(ServerI18n.t("pollEndFailed"),!1)}}async function P(){try{var _=await f("reset"),k=await _.json();if(!_.ok){window.showToast(k.error||ServerI18n.t("pollResetFailed"),!1);return}window.showToast(ServerI18n.t("pollResetDone"),!0),D(k),u&&(clearInterval(u),u=null)}catch{window.showToast(ServerI18n.t("pollResetFailed"),!1)}}function R(){u&&(clearInterval(u),u=null);var _=async function(){try{var k=await fetch("/admin/poll/status",{credentials:"same-origin"});if(k.ok){var v=await k.json(),B=document.getElementById("sec-polls");v.active&&B&&B.dispatchEvent(new CustomEvent("admin-poll-active",{detail:v})),B?.dataset.pollView==="builder"&&D(v),(v.state!=="active"||B?.dataset.pollView==="live")&&u&&(clearInterval(u),u=null)}}catch{}};_(),u=setInterval(_,2e3)}function x(){var _=window.AdminEmpty.renderCustom({icon:"\u22B7",title:ServerI18n.t("pollEmptyTitle"),desc:ServerI18n.t("pollEmptyDesc"),actionLabel:ServerI18n.t("pollEmptyAction"),action:function(){var k=document.querySelector('#sec-polls [data-poll-action="add"]');k&&k.click()},extra:`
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
      </div>`});return _.dataset.emptyKind="poll",_}function D(_){g=_?.poll_id??null;var k=document.getElementById("pollStatusDisplay");if(k){if(k.textContent="",!_||_.state==="idle"){k.appendChild(x());return}var v=_.total_votes||0,B=Math.max(1,..._.options.map(function(o){return o.count})),S=document.createElement("div");S.className="admin-poll-status-card";var $=document.createElement("div");$.className="admin-poll-status-header";var M=document.createElement("span");M.className="admin-poll-status-dot"+(_.state==="active"?" is-active":" is-ended"),$.appendChild(M);var j=document.createElement("span");j.className="admin-poll-status-question",j.textContent=_.question||"",$.appendChild(j);var E=document.createElement("span");E.className="admin-poll-status-state",E.textContent=_.state,$.appendChild(E),S.appendChild($),_.options.forEach(function(o){var h=document.createElement("div");h.className="admin-poll-status-row";var c=document.createElement("div");c.className="admin-poll-status-label";var a=document.createElement("span"),i=document.createElement("b");i.textContent=o.key+".",a.appendChild(i),a.appendChild(document.createTextNode(" "+o.text));var d=document.createElement("span");d.textContent=o.count+" ("+o.percentage+"%)",c.appendChild(a),c.appendChild(d);var r=document.createElement("div");r.className="admin-poll-status-bar";var m=document.createElement("div");m.className="admin-poll-status-bar-fill",m.style.width=o.count/B*100+"%",r.appendChild(m),h.appendChild(c),h.appendChild(r),S.appendChild(h)});var p=document.createElement("div");p.className="admin-poll-status-footer",p.textContent=ServerI18n.t("pollTotalVotes").replace("{0}",v),S.appendChild(p),k.appendChild(S)}}function L(){var _=document.getElementById("sec-polls");if(_&&_.dataset.pollLegacyBound!=="1"){_.dataset.pollLegacyBound="1";var k=document.getElementById("pollCreateBtn");k&&k.addEventListener("click",T);var v=document.getElementById("pollEndBtn");v&&v.addEventListener("click",F);var B=document.getElementById("pollResetBtn");B&&B.addEventListener("click",P);var S=document.getElementById("pollAddOptionBtn");S&&S.addEventListener("click",function(){var j=document.getElementById("pollOptionsContainer");if(j){var E=j.querySelectorAll(".poll-option-input").length;if(E>=6){window.showToast(ServerI18n.t("maxPollOptions"),!1);return}var p=document.createElement("input");p.type="text",p.className="poll-option-input admin-ui-input",p.placeholder=String.fromCharCode(65+E)+". Option "+(E+1),p.maxLength=100,j.appendChild(p)}});var $=document.getElementById("pollRemoveOptionBtn");$&&$.addEventListener("click",function(){var j=document.getElementById("pollOptionsContainer");if(j){var E=j.querySelectorAll(".poll-option-input");if(E.length<=2){window.showToast(ServerI18n.t("minPollOptions"),!1);return}E[E.length-1].remove()}});var M=_;M&&(M.addEventListener("toggle",function(){M.open&&R()}),R()),window.addEventListener("beforeunload",function(){u&&(clearInterval(u),u=null)})}}document.addEventListener("admin-poll-ready",L),document.addEventListener("admin-panel-rendered",function(){L()}),document.addEventListener("DOMContentLoaded",function(){L()}),window.addEventListener("hashchange",function(){var _=window.location.hash||"";_.indexOf("/polls")!==-1&&L()})})()});var At=be(()=>{(function(){"use strict";var u="sec-timeline-export",g="danmu.adminHistoryExports.v1",f=10,T={rawText:!0,polls:!0,masked:!1,metadata:!1},F=[{k:"live",labelKey:"historyV2RangeLive",hours:null},{k:"1h",labelKey:"historyV2Range1h",hours:1},{k:"24h",labelKey:"historyV2Range24h",hours:24},{k:"today",labelKey:"sessionsBucketToday",hours:null},{k:"yest",labelKey:"sessionsBucketYesterday",hours:null},{k:"7d",labelKey:"historyV2Range7d",hours:168},{k:"custom",labelKey:"historyV2RangeCustom",hours:null}],P=[{k:"JSON",descKey:"historyV2FormatJsonDesc"},{k:"CSV",descKey:"historyV2FormatCsvDesc"},{k:"SRT",descKey:"historyV2FormatSrtDesc",badgeKey:"historyV2FormatSrtBadge"}],R={range:"24h",filters:Object.assign({},T),format:"JSON"};function x(){return document.getElementById(u)}function D(){try{return JSON.parse(localStorage.getItem(g)||"[]")}catch{return[]}}function L(t){try{localStorage.setItem(g,JSON.stringify(t.slice(0,f)))}catch{}}function _(t){var n=D();n.unshift(t),L(n)}function k(t){return t?t<1024?t+" B":t<1024*1024?(t/1024).toFixed(1)+" KB":(t/1024/1024).toFixed(1)+" MB":"0 B"}function v(t){try{var n=new Date(t),e=new Date,l=n.toDateString()===e.toDateString();if(l)return ServerI18n.t("historyV2TodayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")});var w=new Date(e);return w.setDate(e.getDate()-1),n.toDateString()===w.toDateString()?ServerI18n.t("historyV2YesterdayAt",{time:String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}):n.getMonth()+1+"-"+String(n.getDate()).padStart(2,"0")+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}catch{return t||""}}function B(){var t=new URLSearchParams({format:R.format.toLowerCase()});if(Object.entries(R.filters).forEach(function([w,A]){t.set(w,A?"1":"0")}),R.range==="live")return t.set("range","live"),t;var n=new Date,e;if(R.range==="custom"){if(e=new Date(document.getElementById("histv2-from").value),n=new Date(document.getElementById("histv2-until").value),!(e<n))throw new Error(ServerI18n.t("historyV2InvalidRange"))}else if(R.range==="today"||R.range==="yest")e=new Date(n.getFullYear(),n.getMonth(),n.getDate()),R.range==="yest"&&(n=new Date(e),e.setDate(e.getDate()-1));else{var l=F.find(function(w){return w.k===R.range});e=new Date(n.getTime()-l.hours*36e5)}return t.set("since",e.toISOString()),t.set("until",n.toISOString()),t}async function S(t){var n=await fetch("/admin/history/selection?"+t,{credentials:"same-origin",cache:"no-store"});if(!n.ok){var e=await n.json().catch(function(){return{}});throw new Error(e.error&&e.error.startsWith("historyV2")?ServerI18n.t(e.error):"HTTP "+n.status)}return n}function $(t,n){var e=URL.createObjectURL(t),l=document.createElement("a");l.href=e,l.download=n,l.click(),URL.revokeObjectURL(e)}async function M(){var t=document.getElementById("histv2-go"),n=R.format;t.disabled=!0;try{var e=await S(B()),l=await e.blob(),w=Number(e.headers.get("X-Record-Count")),A="danmu-history-"+new Date().toISOString().replace(/[:.]/g,"-")+"."+n.toLowerCase();$(l,A),_({name:A,fmt:n,size:l.size,when:new Date().toISOString(),count:w}),j(),window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExported",{n:w}),!0)}catch(b){window.showToast&&window.showToast(ServerI18n.t("historyV2ToastExportFailed",{msg:b.message}),!1)}finally{t.disabled=!1}}function j(){var t=document.getElementById("histv2-recent-list");if(t){var n=D();if(n.length===0){t.innerHTML='<div class="histv2-recent-empty">'+ServerI18n.t("historyV2RecentEmpty")+"</div>";return}t.innerHTML=n.map(function(e){return'<div class="histv2-recent-row"><span class="histv2-recent-fmt">'+e.fmt+'</span><div class="histv2-recent-meta"><div class="histv2-recent-name">'+E(e.name)+'</div><div class="histv2-recent-sub">admin \xB7 '+E(v(e.when))+" \xB7 "+k(e.size)+"</div></div></div>"}).join("")}}function E(t){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(t):t==null?"":String(t).replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})}function p(){return F.map(function(t){var n=R.range===t.k;return'<button type="button" class="histv2-chip'+(n?" is-active":"")+'" data-histv2-range="'+t.k+'">'+E(ServerI18n.t(t.labelKey))+"</button>"}).join("")}function o(){var t=[{k:"rawText",labelKey:"historyV2ToggleRawText"},{k:"polls",labelKey:"historyV2TogglePolls"},{k:"masked",labelKey:"historyV2ToggleMasked"},{k:"metadata",labelKey:"historyV2ToggleMetadata"}];return t.map(function(n){var e=!!R.filters[n.k];return'<button type="button" class="histv2-toggle'+(e?" is-on":"")+'" aria-pressed="'+e+'" data-histv2-toggle="'+n.k+'"><span class="histv2-toggle-mark">'+(e?"\u2713":"\u25CB")+"</span><span>"+E(ServerI18n.t(n.labelKey))+"</span></button>"}).join("")}function h(){return P.map(function(t){var n=R.format===t.k;return'<button type="button" class="histv2-fmt'+(n?" is-selected":"")+'" data-histv2-fmt="'+t.k+'">'+(n?'<span class="histv2-fmt-check">\u2713</span>':"")+(t.badgeKey?'<span class="histv2-fmt-badge">'+E(ServerI18n.t(t.badgeKey))+"</span>":"")+'<div class="histv2-fmt-ext">'+t.k+'</div><div class="histv2-fmt-desc">'+E(ServerI18n.t(t.descKey))+"</div></button>"}).join("")}function c(){var t=x();t&&(t.innerHTML='<div class="histv2-grid"><div class="histv2-pane histv2-picker"><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepTime")+'</div><div class="histv2-chips" id="histv2-chips">'+p()+'</div><div id="histv2-custom" hidden><label>'+E(ServerI18n.t("historyV2From"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-from"></label> <label>'+E(ServerI18n.t("historyV2Until"))+' <input class="admin-ui-input" type="datetime-local" id="histv2-until"></label></div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFilter")+'</div><div class="histv2-toggles" id="histv2-toggles">'+o()+'</div><div class="histv2-section-hd">'+ServerI18n.t("historyV2StepFormat")+'</div><div class="histv2-formats" id="histv2-formats">'+h()+'</div><div class="histv2-actions"><button type="button" id="histv2-go" class="histv2-go">'+ServerI18n.t("historyV2GoButton")+'</button><span id="histv2-estimate" class="histv2-estimate" role="status"></span></div></div><div class="histv2-pane histv2-recent"><div class="histv2-recent-hd"><span class="histv2-recent-label">'+ServerI18n.t("historyV2RecentLabel")+'</span><span class="histv2-recent-period">'+ServerI18n.t("historyV2RecentPeriod")+'</span></div><div id="histv2-recent-list" class="histv2-recent-list"></div><div class="histv2-privacy"><div class="histv2-privacy-hd">'+ServerI18n.t("historyV2PrivacyTitle")+"</div>"+ServerI18n.t("historyV2PrivacyBody")+"</div></div></div>",t.addEventListener("click",a),t.addEventListener("input",s),document.getElementById("histv2-custom").hidden=R.range!=="custom",j(),s())}function a(t){var n=t.target.closest("[data-histv2-range]");if(n){R.range=n.dataset.histv2Range,document.getElementById("histv2-custom").hidden=R.range!=="custom",i(),s();return}var e=t.target.closest("[data-histv2-toggle]");if(e){var l=e.dataset.histv2Toggle;R.filters[l]=!R.filters[l],d(),s();return}var w=t.target.closest("[data-histv2-fmt]");if(w){R.format=w.dataset.histv2Fmt,r(),s();return}var A=t.target.closest("#histv2-go");if(A&&!A.disabled){M();return}}function i(){var t=document.getElementById("histv2-chips");t&&(t.innerHTML=p())}function d(){var t=document.getElementById("histv2-toggles");t&&(t.innerHTML=o())}function r(){var t=document.getElementById("histv2-formats");t&&(t.innerHTML=h())}var m=0,y;function s(){var t=++m,n=document.getElementById("histv2-estimate");n&&(clearTimeout(y),n.textContent="",y=setTimeout(async function(){try{var e=B();e.set("preview","1");var l=await S(e),w=await l.json();if(t!==m)return;n.textContent=w.count?ServerI18n.t("historyV2Coverage",{count:w.count,first:new Date(w.first).toLocaleString(),last:new Date(w.last).toLocaleString()}):ServerI18n.t("historyV2NoMatchingRecords")}catch(A){t===m&&(n.textContent=A.message)}},250))}document.addEventListener("admin-route-mount",({detail:t})=>{if(t.route!=="system"||t.leaf!=="backup"||x())return;let n=document.getElementById("admin-backup-v2-page");if(!n)return;let e=document.createElement("div");e.id=u,e.className="admin-ui-card lg:col-span-2 history-v2-section",n.after(e),c()}),window.AdminHistoryV2={refresh:s,state:R}})()});var Ct=be(()=>{(function(){"use strict";let u="admin-replay-bar";function g(){let T=document.getElementById(u);return T||(document.body?(T=document.createElement("div"),T.id=u,T.className="admin-replay-bar",T.hidden=!0,T.setAttribute("role","status"),T.setAttribute("aria-live","polite"),T.innerHTML='<span class="admin-replay-bar__dot" aria-hidden="true"></span><span class="admin-replay-bar__label">'+ServerI18n.t("replayBarLabel")+'</span><span id="replayProgress" class="admin-replay-bar__progress hidden"></span><span class="admin-replay-bar__spacer"></span><button type="button" id="replayPauseBtn" class="admin-ui-action admin-replay-control-action hidden">'+ServerI18n.t("pause")+'</button><button type="button" id="replayResumeBtn" class="admin-ui-action is-primary admin-replay-control-action hidden">'+ServerI18n.t("resume")+'</button><button type="button" id="replayStopBtn" class="admin-ui-action is-danger admin-replay-control-action hidden">'+ServerI18n.t("stop")+"</button>",document.body.insertBefore(T,document.body.firstChild),T):null)}function f(T){let F=g();F&&(F.hidden=!T)}window.AdminReplayBar={ensure:g,setActive:f},document.addEventListener("admin-panel-rendered",g)})()});var Bt=be(()=>{(function(){"use strict";let u=null;function g(v){window.AdminReplayBar&&window.AdminReplayBar.ensure();let B=document.getElementById("replayPauseBtn"),S=document.getElementById("replayResumeBtn"),$=document.getElementById("replayStopBtn"),M=document.getElementById("replayProgress"),j=(o,h)=>{o&&o.classList.toggle("hidden",!h)},E=v==="playing",p=v==="paused";j(B,E),j(S,p),j($,E||p),j(M,E||p),!E&&!p&&M&&(M.textContent=""),window.AdminReplayBar&&window.AdminReplayBar.setActive(E||p)}function f(){u&&clearInterval(u),u=setInterval(async()=>{try{let v=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!v.ok)return;let B=await v.json(),S=document.getElementById("replayProgress");S&&(S.textContent=ServerI18n.t("replayingProgress").replace("{sent}",B.sent).replace("{total}",B.total)),g(B.state),B.state==="stopped"&&(clearInterval(u),u=null)}catch{}},500)}async function T(){try{await window.csrfFetch("/admin/replay/pause",{method:"POST"}),g("paused")}catch{window.showToast(window.ServerI18n.t("replayPauseFailed"),!1)}}async function F(){try{await window.csrfFetch("/admin/replay/resume",{method:"POST"}),g("playing")}catch{window.showToast(window.ServerI18n.t("replayResumeFailed"),!1)}}async function P(){try{await window.csrfFetch("/admin/replay/stop",{method:"POST"}),g("stopped"),u&&(clearInterval(u),u=null)}catch{window.showToast(window.ServerI18n.t("replayStopFailed"),!1)}}let R=null,x=null,D=0,L=null;function _(){[["replayPauseBtn",T],["replayResumeBtn",F],["replayStopBtn",P]].forEach(function([B,S]){let $=document.getElementById(B);$&&!$.dataset.replayCtrlsBound&&($.addEventListener("click",S),$.dataset.replayCtrlsBound="1")})}async function k(){try{let v=await fetch("/admin/replay/status",{credentials:"same-origin"});if(!v.ok)return;let B=await v.json();(B.state==="playing"||B.state==="paused")&&(g(B.state),f())}catch{}}window.AdminReplayControls={notifyStarted:function(){g("playing"),f()}},document.addEventListener("admin-panel-rendered",function(){_(),k()}),document.addEventListener("DOMContentLoaded",function(){setTimeout(_,800)})})()});var Ft=be(()=>{(function(){"use strict";let u="sec-ratelimit",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(k){return String(k).replace(/[&<>"']/g,function(v){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[v]})},f=(k,v)=>ServerI18n.t(k,v),T=(k,v)=>{typeof showToast=="function"&&showToast(k,v)},F={viewer:{targets:["fire","fire_fingerprint","fire_global"],unitKey:"rlMaxMessages"},other:{targets:["api","admin","login","fire_admin"],unitKey:"rlMaxRequests"}},P={fire:"rlTargetViewer",fire_fingerprint:"rlTargetDevice",fire_global:"rlTargetRoom",api:"ratelimitScopeApiDesc",admin:"ratelimitScopeAdminDesc",login:"ratelimitScopeLoginDesc",fire_admin:"rlTargetTokenLane"},R=[10,30,60,300,3600];function x(k){return k>=3600&&k%3600===0?f("rlHours",{n:k/3600}):k>60&&k%60===0?f("rlMinutes",{n:k/60}):f("rlSeconds",{n:k})}function D(k){let v=F[k];return`
            <div class="admin-ratelimit-form" data-rl-form="${k}">
              <div class="admin-ratelimit-row-body admin-ratelimit-row-body--form">
                <label class="admin-ratelimit-field">
                  <span>${f("rlTargetLabel")}</span>
                  <select data-rl-target>
                    ${v.targets.map(B=>`<option value="${B}">${g(f(P[B]))}</option>`).join("")}
                  </select>
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f(v.unitKey)}</span>
                  <input type="number" step="1" inputmode="numeric" data-rl-limit />
                </label>
                <label class="admin-ratelimit-field">
                  <span>${f("rlPer")}</span>
                  <select data-rl-window>
                    ${R.map(B=>`<option value="${B}">${g(x(B))}</option>`).join("")}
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
            </div>`}function L(){return`
      <div id="${u}" class="admin-ratelimit-page hud-page-stack lg:col-span-2">
        <div class="admin-ratelimit-rows">
          <div class="admin-ratelimit-row" data-rl-pace>
            ${D("viewer")}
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
            ${D("other")}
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
      </div>`}function _(k){let v={},B={},S=!1,$=0,M=Array.from(k.querySelectorAll("[data-rl-form]")),j=I=>({target:I.querySelector("[data-rl-target]"),limit:I.querySelector("[data-rl-limit]"),window:I.querySelector("[data-rl-window]"),current:I.querySelector("[data-rl-current]"),barWrap:I.querySelector("[data-rl-bar-wrap]"),bar:I.querySelector("[data-rl-bar]"),spark:I.querySelector("[data-rl-spark]")}),E=I=>f(P[I]||I);function p(I){let N=j(I);N.window.disabled=N.limit.value.trim()!==""&&Number(N.limit.value)===0}function o(I){let N=j(I),K=v[N.target.value];if(K){if(N.limit.min=K.min,N.limit.max=K.max,N.limit.value=K.limit,N.window.querySelectorAll("option[data-rl-custom]").forEach(H=>H.remove()),!N.window.querySelector(`option[value="${K.window}"]`)){let H=document.createElement("option");H.value=String(K.window),H.textContent=x(K.window),H.dataset.rlCustom="1",N.window.appendChild(H)}N.window.value=String(K.window),p(I)}}function h(I){let N=j(I),K=B[N.target.value],H=K&&K.hits||0,G=K&&K.violations||0;N.current.textContent=K?f("ratelimitHitsViolations",{hits:H.toLocaleString(),viol:G.toLocaleString()}):"\u2014",N.barWrap.hidden=H+G===0,N.bar.style.width=H+G===0?"0":(G/(H+G)*100).toFixed(1)+"%",c(N.spark,K&&(K.bucket_history||K.history))}function c(I,N){if(!I)return;let K=96,H=24,G=Array.isArray(N)&&N.length?N.slice(-24):new Array(24).fill(0),ie=Math.max(1,...G),se=K/Math.max(1,G.length-1),le=G.map((ve,Te)=>`${(Te*se).toFixed(1)},${(H-2-ve/ie*(H-4)).toFixed(1)}`).join(" "),ge=I.querySelector("polyline");ge&&ge.setAttribute("points",le)}async function a(){let I=$;try{let N=await fetch("/admin/ratelimit/config",{credentials:"same-origin"});if(!N.ok)return;let K=await N.json();if(I!==$){await a();return}v=K&&K.scopes||{},M.forEach(o)}catch{}}let i=!1;async function d(){if(i)return;i=!0;let I=null;try{let ie=await fetch("/admin/metrics",{credentials:"same-origin"});ie.ok&&(I=await ie.json())}catch{}finally{i=!1}let N=I&&I.rate_limits;if(B=N||{},M.forEach(h),!I)return;y(),m(I.recent_violations);let K=k.querySelector("[data-rl-sum-viol]"),H=k.querySelector("[data-rl-sum-viol-rate]"),G=k.querySelector("[data-rl-sum-locked]");if(N&&N.totals){let ie=N.totals.hits||0,se=N.totals.violations||0;K&&(K.textContent=se.toLocaleString()),H&&(H.textContent=ie+se>0?f("ratelimitBlockRateValue",{rate:(se/(ie+se)*100).toFixed(1)}):"\u2014"),G&&(G.textContent=f("ratelimitLockedSources",{n:(N.totals.locked_sources||0).toLocaleString()}))}else K&&(K.textContent="\u2014"),H&&(H.textContent="\u2014"),G&&(G.textContent="\u2014")}async function r(){try{let I=window.AdminBootstrap;I&&typeof I.primeBootstrap=="function"&&await I.primeBootstrap();let N=I&&I.bootstrapSection?I.bootstrapSection("history_stats"):null,K=I&&I.bootstrapSection?I.bootstrapSection("blacklist"):null,[H,G]=await Promise.all([N?null:fetch("/admin/history?hours=24&limit=1",{credentials:"same-origin"}),K?null:fetch("/admin/blacklist/get",{credentials:"same-origin"})]),ie=N||(H&&H.ok?await H.json():null);if(ie){let le=k.querySelector("[data-rl-sum-hits]"),ge=k.querySelector("[data-rl-sum-hits-delta]");le&&(le.textContent=(ie.stats&&ie.stats.last_24h||0).toLocaleString()),ge&&(ge.textContent=f("ratelimitSumTotal",{n:(ie.stats&&ie.stats.total||0).toLocaleString()}))}let se=K||(G&&G.ok?await G.json():null);if(se){let le=Array.isArray(se)?se:se.entries||se.keywords||[],ge=k.querySelector("[data-rl-sum-black]");ge&&(ge.textContent=le.length?f("ratelimitCountUnit",{n:le.length}):"0")}}catch{}}function m(I){let N=k.querySelector("[data-rl-vbody]"),K=k.querySelector("[data-rl-vcount]");if(!N)return;let H=Array.isArray(I)?I:[];if(K&&(K.textContent=H.length?String(H.length):""),H.length===0){N.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${f("ratelimitNoViolationsYet")}</div>`;return}let G=se=>String(se).padStart(2,"0"),ie=se=>{let le=new Date(se*1e3);return`${G(le.getHours())}:${G(le.getMinutes())}:${G(le.getSeconds())}`};N.innerHTML=H.slice(0,30).map(se=>`
        <div class="admin-ratelimit-vfeed-row">
          <span class="admin-ratelimit-vfeed-time">${ie(se.ts)}</span>
          <span class="admin-ratelimit-vfeed-scope">${g(E(se.scope||""))}</span>
          <span class="admin-ratelimit-vfeed-ip">${g(se.ip||"")}</span>
        </div>
      `).join("")}function y(){let I=k.querySelector("[data-rl-suggestions]");if(I&&(I.innerHTML=Object.keys(P).map(N=>{let K=B[N],H=K&&K.suggestion;if(!H)return"";let G=f("ratelimitSuggestDetail",{p95:Number(H.p95_per_second||0).toFixed(2),limit:K.limit||"\u2014",window:K.window||"\u2014",suggLimit:H.suggested_limit,suggWindow:H.suggested_window});return`
          <div class="admin-ratelimit-suggest" data-rl-suggest="${N}">
            <span class="admin-ratelimit-suggest-icon" aria-hidden="true">\u25B2</span>
            <span class="admin-ratelimit-suggest-body">
              <span class="admin-ratelimit-suggest-title">${g(E(N))}</span>
              <span class="admin-ratelimit-suggest-detail">${g(G)}</span>
            </span>
            <button type="button" class="admin-ui-action is-primary admin-rl-action" data-rl-action="apply-suggest" data-rl-apply="${N}" data-rl-suggest-limit="${Number(H.suggested_limit)}" data-rl-suggest-window="${Number(H.suggested_window)}">${f("ratelimitApplySuggestBtn")}</button>
          </div>`}).join(""),I.children.length&&!S)){S=!0;let N=I.closest("details");N&&(N.open=!0)}}async function s(I,N,K,H){I.disabled=!0;try{let G=await window.csrfFetch("/admin/ratelimit/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scope:N,limit:K,window:H})});if(G.ok){let se=await G.json();return $+=1,v[N]=Object.assign({},v[N],{limit:se.limit,window:se.window,saved:!0}),se.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitPaceSavedToast"),!0),!0}let ie=await G.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:ie&&ie.error||`HTTP ${G.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{I.disabled=!1}return!1}let t={cooldown:k.querySelector("[data-rl-cooldown]"),max:k.querySelector("[data-rl-onscreen-max]"),mode:k.querySelector("[data-rl-onscreen-mode]")};async function n(){try{let I=await fetch("/get_settings",{credentials:"same-origin"});if(I.ok){let N=(await I.json()).ViewerFireCooldownSec;t.cooldown&&Array.isArray(N)&&(t.cooldown.value=N[1])}}catch{}try{let I=await fetch("/admin/api/onscreen-limits",{credentials:"same-origin"});if(I.ok){let N=await I.json();t.max&&(t.max.value=N.max_onscreen_danmu),t.mode&&(t.mode.value=N.overflow_mode),e()}}catch{}}function e(){!t.max||!t.mode||(t.mode.disabled=Number(t.max.value)===0)}t.max&&t.max.addEventListener("input",e);async function l(I,N,K){I.disabled=!0;try{let H=await window.csrfFetch(N,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)});if(H.ok)T(f("ratelimitPaceSavedToast"),!0);else{let G=await H.clone().json().catch(()=>({}));T(f("ratelimitApplyFailedToast",{msg:G&&G.error||`HTTP ${H.status}`}),!1)}}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{I.disabled=!1}}k.addEventListener("click",async I=>{let N=I.target.closest("[data-rl-action]");if(!N)return;let K=N.dataset.rlAction;if(K==="save"){let H=N.closest("[data-rl-form]"),G=j(H),ie=G.limit.value.trim(),se=Number(ie),le=parseInt(G.window.value,10);if(ie===""||!Number.isInteger(se)||se<0||!Number.isFinite(le)){T(f("ratelimitInvalidInputToast"),!1);return}let ge=v[G.target.value];if(ge&&(se<ge.min||se>ge.max)){T(f("rlOutOfRange",{min:ge.min,max:ge.max}),!1);return}await s(N,G.target.value,se,le)&&(o(H),d());return}if(K==="apply-suggest"){let H=N.dataset.rlApply,G=parseInt(N.dataset.rlSuggestLimit,10),ie=parseInt(N.dataset.rlSuggestWindow,10);if(!H||!Number.isFinite(G)||!Number.isFinite(ie))return;let se=v[H];if(se&&(G<se.min||G>se.max)){T(f("rlOutOfRange",{min:se.min,max:se.max}),!1);return}await s(N,H,G,ie)&&(M.forEach(le=>{j(le).target.value===H&&o(le)}),d());return}if(K==="save-cooldown"){let H=parseFloat(t.cooldown&&t.cooldown.value);if(!Number.isFinite(H)||H<0||H>10){T(f("ratelimitInvalidInputToast"),!1);return}await l(N,"/admin/update",{type:"ViewerFireCooldownSec",value:H,index:1});return}if(K==="save-onscreen"){let H=t.max?t.max.value.trim():"",G=Number(H);if(H===""||!Number.isInteger(G)||G<0||G>200){T(f("ratelimitInvalidInputToast"),!1);return}await l(N,"/admin/api/onscreen-limits",{max_onscreen_danmu:G,overflow_mode:t.mode&&t.mode.value==="queue"?"queue":"drop"});return}if(K==="reset"){N.disabled=!0;try{let H=await window.csrfFetch("/admin/ratelimit/reset",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(H.ok){let G=await H.json();$+=1,v=G&&G.scopes||v,M.forEach(o),d(),G&&G.persisted===!1?T(f("rlNotPersisted"),!1):T(f("ratelimitResetDoneToast"),!0)}else T(f("ratelimitApplyFailedToast",{msg:`HTTP ${H.status}`}),!1)}catch{T(f("ratelimitApplyFailedToast",{msg:f("ratelimitNetworkError")}),!1)}finally{N.disabled=!1}}}),k.addEventListener("change",I=>{let N=I.target.closest&&I.target.closest("[data-rl-form]");!N||!I.target.matches("[data-rl-target]")||(o(N),h(N),d())}),k.addEventListener("input",I=>{let N=I.target.closest&&I.target.closest("[data-rl-form]");N&&I.target.matches("[data-rl-limit]")&&p(N)});let w=/^([0-9a-f:.]+)(\/\d{1,3})?$/i,A={allowlist:[],denylist:[]},b={input:k.querySelector("[data-rl-ip-input]"),select:k.querySelector("[data-rl-ip-select]"),addBtn:k.querySelector("[data-rl-ip-add]"),summary:k.querySelector("[data-rl-ip-summary]"),error:k.querySelector("[data-rl-ip-error]"),allowCount:k.querySelector("[data-rl-ip-allow-count]"),denyCount:k.querySelector("[data-rl-ip-deny-count]"),allowBody:k.querySelector('[data-rl-ip-body="allowlist"]'),denyBody:k.querySelector('[data-rl-ip-body="denylist"]')};function C(I){if(b.error){if(!I){b.error.hidden=!0,b.error.textContent="";return}b.error.hidden=!1,b.error.textContent=I}}function O(I){let N=I==="allowlist"?b.allowBody:b.denyBody,K=I==="allowlist"?b.allowCount:b.denyCount;if(!N||!K)return;let H=Array.isArray(A[I])?A[I]:[];if(K.textContent=String(H.length),H.length===0){let G=ServerI18n.t(I==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName");N.innerHTML=`<div class="admin-ratelimit-vfeed-empty">${ServerI18n.t("ratelimitNoEntriesYet",{list:G})}</div>`;return}N.innerHTML=H.map(G=>{let ie=ServerI18n.t("ratelimitRemoveEntryTitle",{entry:g(G)});return`
        <div class="admin-ratelimit-ip-chip" data-rl-ip-entry="${g(G)}">
          <span class="admin-ratelimit-ip-chip-cidr">${g(G)}</span>
          <button type="button" class="admin-ratelimit-ip-chip-remove" data-rl-ip-remove="${g(G)}" data-rl-ip-remove-kind="${I}" title="${ie}" aria-label="${ie}">\xD7</button>
        </div>
      `}).join("")}function Q(){if(O("allowlist"),O("denylist"),b.summary){let I=(A.allowlist||[]).length,N=(A.denylist||[]).length;b.summary.textContent=ServerI18n.t("ratelimitIpCounts",{allow:I,deny:N})}}async function U(){try{let I=await fetch("/admin/ratelimit/ip-rules",{credentials:"same-origin"});if(!I.ok){b.summary&&(b.summary.textContent=ServerI18n.t("ratelimitLoadFailedStatus",{status:I.status}));return}let N=await I.json();N&&typeof N=="object"&&(A={allowlist:Array.isArray(N.allowlist)?N.allowlist:[],denylist:Array.isArray(N.denylist)?N.denylist:[]},Q())}catch{b.summary&&(b.summary.textContent=ServerI18n.t("ratelimitNetworkError"))}}async function z(I,{toastLabel:N}={}){try{let K=await window.csrfFetch("/admin/ratelimit/ip-rules",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)});if(K.ok){let ie=await K.json();return A={allowlist:Array.isArray(ie.allowlist)?ie.allowlist:[],denylist:Array.isArray(ie.denylist)?ie.denylist:[]},Q(),C(""),N&&typeof showToast=="function"&&showToast(N,!0),!0}let H=await K.json().catch(()=>({})),G=H&&H.error||`HTTP ${K.status}`;return C(G),!1}catch{return C(ServerI18n.t("ratelimitNetworkError")),!1}}b.addBtn&&b.addBtn.addEventListener("click",async()=>{if(!b.input||!b.select)return;let I=(b.input.value||"").trim();if(!I){C(ServerI18n.t("ratelimitIpRequiredError"));return}if(!w.test(I)){C(ServerI18n.t("ratelimitIpFormatError"));return}let N=b.select.value==="denylist"?"denylist":"allowlist",K=Array.from(new Set([...A[N]||[],I]));await z({[N]:K},{toastLabel:ServerI18n.t("ratelimitToastAdded",{list:ServerI18n.t(N==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:I})})&&(b.input.value="")}),b.input&&(b.input.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),b.addBtn&&b.addBtn.click())}),b.input.addEventListener("input",()=>{b.error&&!b.error.hidden&&C("")})),k.addEventListener("click",async I=>{let N=I.target.closest("[data-rl-ip-remove]");if(!N)return;let K=N.dataset.rlIpRemove,H=N.dataset.rlIpRemoveKind==="denylist"?"denylist":"allowlist",G=(A[H]||[]).filter(ie=>ie!==K);await z({[H]:G},{toastLabel:ServerI18n.t("ratelimitToastRemoved",{list:ServerI18n.t(H==="allowlist"?"ratelimitAllowlistName":"ratelimitDenylistName"),value:K})})}),U(),a(),n(),d(),r()}document.addEventListener("admin-panel-rendered",()=>{let k=document.getElementById("settings-grid");k&&!document.getElementById(u)&&k.insertAdjacentHTML("beforeend",L())}),document.addEventListener("admin-route-applied",({detail:k})=>{if(k.route!=="moderation"||k.leaf!=="ratelimit")return;let v=document.getElementById(u);!v||v.dataset.bound||(v.dataset.bound="1",_(v))})})()});var Dt=be(()=>{(function(){"use strict";let u="sec-viewer-theme",g="danmu.viewerTheme.v1",f=[{id:"default",nameKey:"viewerThemePresetDefaultName",bg:"#050910",primary:"#7DD3FC",hero:"#FCD34D",mode:"dark",font:"Zen Kaku Gothic New"},{id:"daylight",nameKey:"viewerThemePresetDaylightName",bg:"#F8FAFC",primary:"#0284C7",hero:"#D97706",mode:"light",font:"Zen Kaku Gothic New"},{id:"cinema",nameKey:"viewerThemePresetCinemaName",bg:"#0A0A0F",primary:"#FBBF24",hero:"#FCD34D",mode:"dark",font:"Chakra Petch"},{id:"retro",nameKey:"viewerThemePresetRetroName",bg:"#1A1511",primary:"#FB923C",hero:"#FDE68A",mode:"dark",font:"Bebas Neue"}];function T(){return`
      <!-- 2026-11-14 \u5F48\u5E55\u6A23\u5F0F\u5408\u4E00\uFF1A\u89C0\u773E\u9801\u5916\u89C0\u8B8A\u6210\u5F48\u5E55\u6A23\u5F0F\u9801\u88E1\u9810\u8A2D\u6536\u5408\u7684\u4E00\u584A
           \uFF08\u5C11\u7528\uFF1B#/viewer/page \u6703\u5C55\u958B\u5B83\uFF09\u3002summary \u5C31\u662F\u6A19\u984C\u3002 -->
      <details id="${u}" class="admin-vt-page admin-dsp2-fold lg:col-span-2">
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
      </details>`}let F=/^#[0-9a-f]{6}$/i,P=/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i;function R(_){return String(_??"").replace(/[&<>"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[k])}function x(_){let k={};return!_||typeof _!="object"||(["bg","primary","hero"].forEach(v=>{typeof _[v]=="string"&&F.test(_[v])&&(k[v]=_[v])}),(_.mode==="dark"||_.mode==="light")&&(k.mode=_.mode),typeof _.font=="string"&&/^[\w .-]{1,64}$/.test(_.font)&&(k.font=_.font),(_.logo===null||typeof _.logo=="string"&&P.test(_.logo))&&(k.logo=_.logo)),k}function D(_){let k={...f[0],logo:null};try{let l=localStorage.getItem(g);l&&(k={...k,...x(JSON.parse(l))})}catch{}let v=window.DANMU_CONFIG?.hasEventLogo?"/admin/logo":null,B=!1,S="default";function $(){try{localStorage.setItem(g,JSON.stringify(k))}catch{}}function M(l){let w=/^#?([0-9a-f]{6})$/i.exec(l);if(!w)return[0,0,0];let A=parseInt(w[1],16);return[A>>16&255,A>>8&255,A&255]}function j([l,w,A]){let b=[l,w,A].map(C=>(C/=255,C<=.03928?C/12.92:Math.pow((C+.055)/1.055,2.4)));return .2126*b[0]+.7152*b[1]+.0722*b[2]}function E(l,w){let A=j(M(l)),b=j(M(w)),[C,O]=A>b?[A,b]:[b,A];return(C+.05)/(O+.05)}function p(l){return l>=7?{label:"AAA",cls:"is-good"}:l>=4.5?{label:"AA",cls:"is-ok"}:l>=3?{label:"AA/LG",cls:"is-meh"}:{label:"FAIL",cls:"is-fail"}}function o(){let l=_.querySelector("[data-vt-presets]");l.innerHTML="",f.forEach(w=>{let A=document.createElement("button");A.type="button",A.className="admin-vt-preset"+(S===w.id?" is-active":""),A.innerHTML=`
          <div class="swatch" style="background:${w.bg}">
            <span style="background:${w.primary}"></span>
            <span style="background:${w.hero}"></span>
          </div>
          <div class="name">${ServerI18n.t(w.nameKey)}</div>
          <div class="mode">${ServerI18n.t(w.mode==="dark"?"lbDark":"lbLight")}</div>
        `,A.addEventListener("click",()=>{k={...k,...w},S=w.id,$(),e()}),l.appendChild(A)})}function h(){_.querySelectorAll("[data-vt-mode-btn]").forEach(l=>{l.classList.toggle("is-active",k.mode===l.dataset.vtModeBtn)})}function c(){let l=_.querySelector("[data-vt-colors]"),w=k.mode==="dark"?"#F8FAFC":"#0F172A",A=[{key:"bg",label:ServerI18n.t("viewerThemeColorLabelBg"),en:"BG",vs:w,vsLbl:ServerI18n.t("viewerThemeColorLabelText")},{key:"primary",label:ServerI18n.t("viewerThemeColorLabelPrimary"),en:"PRIMARY",vs:k.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")},{key:"hero",label:ServerI18n.t("viewerThemeColorLabelHero"),en:"HERO",vs:k.bg,vsLbl:ServerI18n.t("viewerThemeColorLabelBg")}];l.innerHTML=A.map(b=>{let C=E(k[b.key],b.vs),O=p(C),Q=R(k[b.key]);return`
          <div class="admin-vt-color-row">
            <div class="swatch" style="background:${Q}"></div>
            <div class="meta">
              <div class="top">
                <span class="label">${b.label}</span>
                <span class="grade ${O.cls}">${O.label} \xB7 ${C.toFixed(1)}</span>
              </div>
              <div class="bottom">
                <input type="color" value="${Q}" data-vt-color="${b.key}" />
                <input type="text" value="${Q}" data-vt-hex="${b.key}" spellcheck="false" />
                <span class="vs">vs ${b.vsLbl}</span>
              </div>
            </div>
          </div>`}).join("")}function a(){let l=_.querySelector("[data-vt-logo-preview]"),w=_.querySelector(".hint-empty"),A=_.querySelector("[data-vt-logo-actions]");_.querySelector("[data-vt-logo-publish]").hidden=!k.logo,_.querySelector("[data-vt-logo-input]").disabled=B,A.querySelector("[data-vt-logo-remove]").textContent=ServerI18n.t(k.logo?"eventLogoDiscard":"viewerThemeLogoRemove"),A.querySelectorAll("button").forEach(b=>{b.disabled=B}),k.logo||v?(l.src=k.logo||v,l.hidden=!1,w.style.display="none",A.hidden=!1):(l.hidden=!0,w.style.display="",A.hidden=!0)}function i(){let l=_.querySelector("[data-vt-font]");l.value=k.font;let w=_.querySelector("[data-vt-font-specimen]");w.style.fontFamily=k.font}function d(){let l=k.mode==="dark"?"#F8FAFC":"#0F172A",w=[{lbl:ServerI18n.t("viewerThemeColorLabelText")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:E(l,k.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelPrimary")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:E(k.primary,k.bg)},{lbl:ServerI18n.t("viewerThemeColorLabelHero")+" vs "+ServerI18n.t("viewerThemeColorLabelBg"),ratio:E(k.hero,k.bg)}];_.querySelector("[data-vt-contrast]").innerHTML=w.map(A=>{let b=p(A.ratio);return`<span class="vt-contrast-chip ${b.cls}">${A.lbl} \xB7 ${b.label} ${A.ratio.toFixed(1)}</span>`}).join("")}function r(){let l=_.querySelector("[data-vt-stage]"),w=k.mode==="dark"?"#F8FAFC":"#0F172A";l.style.setProperty("--vt-bg",k.bg),l.style.setProperty("--vt-primary",k.primary),l.style.setProperty("--vt-hero",k.hero),l.style.setProperty("--vt-fg",w),l.style.fontFamily=k.font;let A=_.querySelector("[data-vt-preview-logo]");if(k.logo||v){let b=document.createElement("img");b.src=k.logo||v,b.style.maxHeight="40px",A.replaceChildren(b)}else A.textContent="Danmu Fire"}let m=window.__adminCtx?.getSettings?.(),y=m?.ViewerThemeMode?.[1]||"auto",s=m?.ViewerLangMode?.[1]||"auto";function t(){_.querySelectorAll("[data-vt-theme-btn]").forEach(l=>{l.classList.toggle("is-active",l.dataset.vtThemeBtn===y)}),_.querySelectorAll("[data-vt-lang-btn]").forEach(l=>{l.classList.toggle("is-active",l.dataset.vtLangBtn===s)})}async function n(l,w){if(window.csrfFetch)try{let A=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:l,value:w,index:1})});if(!A.ok)throw new Error(A.status);window.showToast&&window.showToast(`${l} = ${w}`,!0)}catch(A){console.warn("[admin-viewer-theme] force-mode update failed:",A),window.showToast&&window.showToast(ServerI18n.t("viewerThemeForceUpdateFailed",{field:l}),!1)}}function e(){o(),h(),c(),a(),i(),d(),r(),t()}_.addEventListener("input",l=>{if(l.target.matches("[data-vt-color]")){let w=l.target.dataset.vtColor;F.test(l.target.value)&&(k[w]=l.target.value,S="custom",$(),e())}else if(l.target.matches("[data-vt-hex]")){let w=l.target.dataset.vtHex;/^#[0-9a-f]{6}$/i.test(l.target.value)&&(k[w]=l.target.value,S="custom",$(),e())}else l.target.matches("[data-vt-font]")&&(k.font=l.target.value,$(),e())}),_.addEventListener("change",l=>{if(l.target.matches("[data-vt-logo-input]")){let w=l.target.files&&l.target.files[0];if(!w)return;if(w.size>500*1024){typeof showToast=="function"&&showToast("Logo \u2264 500 KB",!1);return}let A=new FileReader;A.onload=()=>{l.target.files?.[0]===w&&(k.logo=String(A.result||""),$(),e())},A.readAsDataURL(w)}}),_.addEventListener("click",async l=>{let w=l.target.closest("[data-vt-mode-btn]");if(w){k.mode=w.dataset.vtModeBtn,S="custom",$(),e();return}let A=l.target.closest("[data-vt-theme-btn]");if(A){y=A.dataset.vtThemeBtn,t(),n("ViewerThemeMode",y);return}let b=l.target.closest("[data-vt-lang-btn]");if(b){s=b.dataset.vtLangBtn,t(),n("ViewerLangMode",s);return}let C=l.target.closest("[data-vt-logo-remove], [data-vt-logo-publish]");if(C){if(B)return;let U=C.hasAttribute("data-vt-logo-publish");if(!U&&k.logo){k.logo=null,_.querySelector("[data-vt-logo-input]").value="",$(),e();return}B=!0,a();try{let z={method:U?"POST":"DELETE"};if(U){let[K,H]=k.logo.split(","),G=K.slice(5,K.indexOf(";")),ie=Uint8Array.from(atob(H),se=>se.charCodeAt(0));z.body=new FormData,z.body.append("logo",new Blob([ie],{type:G}),"logo")}let I=await window.csrfFetch("/admin/logo",z),N=await I.json();if(!I.ok)throw new Error(N.error||ServerI18n.t("updateFailed"));v=U?"/admin/logo?v="+Date.now():null,window.DANMU_CONFIG.hasEventLogo=U,k.logo=null,_.querySelector("[data-vt-logo-input]").value="",$(),window.showToast(ServerI18n.t(U?"eventLogoPublished":"viewerThemeLogoRemoved"))}catch(z){window.showToast(z.message||ServerI18n.t("updateFailed"),!1)}finally{B=!1,e()}return}let O=l.target.closest("[data-vt-device-btn]");if(O){_.querySelectorAll("[data-vt-device-btn]").forEach(U=>U.classList.toggle("is-active",U===O)),_.querySelector("[data-vt-frame]").dataset.device=O.dataset.vtDeviceBtn;return}let Q=l.target.closest("[data-vt-action]");Q&&Q.dataset.vtAction==="reset"&&(k={...f[0],logo:null},S="default",$(),e())}),e()}document.addEventListener("click",function(_){let k=_.target.closest("[data-vt-jump]");if(!k)return;let v=k.dataset.vtJump;if(v){_.preventDefault();try{location.hash="#/"+v}catch{}}});function L(){let _=document.getElementById("settings-grid");if(!_||document.getElementById(u))return;_.insertAdjacentHTML("beforeend",T());let k=document.getElementById(u);k&&D(k)}document.addEventListener("admin-route-mount",({detail:_})=>{_.route==="viewer"&&L()})})()});var Mt=be(()=>{(function(){"use strict";let u="sec-system-overview";function g(){return`
      <div id="${u}" class="admin-soh-v4 hud-page-stack lg:col-span-2" data-tpl="A">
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
      </div>`}function f(L){let _=Math.floor(L/86400),k=Math.floor(L%86400/3600),v=Math.floor(L%3600/60);return _>0?`${_}d ${String(k).padStart(2,"0")}h ${String(v).padStart(2,"0")}m`:k>0?`${k}h ${String(v).padStart(2,"0")}m`:`${v}m ${String(L%60).padStart(2,"0")}s`}function T(L,_,k){let v=document.querySelector(`[data-m="${L}"]`);if(!v)return;let B=v.querySelector("[data-m-v]");B&&(B.textContent=_);let S=v.querySelector("[data-m-sub]");S&&(S.textContent=k||"")}function F(L){let _=document.querySelector("[data-soh-banner-dot]"),k=document.querySelector("[data-soh-banner-title]"),v=document.querySelector("[data-soh-chip]"),S=!(L.queue_size!=null&&L.queue_capacity!=null&&L.queue_size>=L.queue_capacity);v&&v.classList.toggle("is-warn",!S),_&&_.classList.toggle("is-warn",!S),k&&(k.textContent=S?ServerI18n.t("sohAllHealthy"):ServerI18n.t("sohOneUnhealthy"))}function P(){(async()=>{try{let k=await window.csrfFetch("/admin/metrics");if(!k.ok)return;let v=await k.json(),B=o=>Array.isArray(o)&&o.length?o[o.length-1]:null,S=v.server_started_at?Math.max(0,Math.floor(Date.now()/1e3-v.server_started_at)):0;T("uptime",S>0?f(S):"\u2014","");let $=null;try{let o=await fetch("/admin/audience/stats",{credentials:"same-origin"});o.ok&&($=(await o.json()).total_live)}catch{}let M=v.ws_clients??0;T("conn",String(M+($||0)),$==null?ServerI18n.t("sohConnOverlaysOnly",{n:M}):ServerI18n.t("sohConnBreakdown",{overlays:M,viewers:$}));let j=B(v.mem_series||[]),E=v.mem_total_mb?(v.mem_total_mb/1024).toFixed(0):null;T("ram",j!=null?`${Number(j).toFixed(0)}%`:"\u2014",E?ServerI18n.t("sohMemorySub",{total:E}):"");let p=window.DANMU_CONFIG&&window.DANMU_CONFIG.appVersion||"?";T("ver",`v${p}`,ServerI18n.t("sohVersionSub")),F(v)}catch{}})();let L=document.getElementById(u);if(!L)return;let _=()=>{let k=window.AdminThemeSwitcher&&window.AdminThemeSwitcher.getMode()||"auto";L.querySelectorAll("[data-soh-mode]").forEach(v=>{let B=v.dataset.sohMode===k;v.classList.toggle("is-active",B),v.setAttribute("aria-pressed",B?"true":"false")})};_(),document.addEventListener("admin:theme-mode",_),L.addEventListener("click",function(k){let v=k.target.closest("[data-soh-mode]");if(v){window.AdminThemeSwitcher&&window.AdminThemeSwitcher.setMode(v.dataset.sohMode),_();return}let B=k.target.closest("[data-soh-action]");if(!(!B||B.disabled)){if(B.dataset.sohAction==="copy-url"){let S=document.getElementById("sysoPublicUrl")?.textContent||"";window.AdminUtils.copyText(S);return}if(B.dataset.sohAction==="show-qr"){let S=L.querySelector("[data-soh-qr]");if(!S)return;if(!S.hidden){S.hidden=!0;return}fetch("/admin/qr/public",{credentials:"same-origin"}).then($=>$.ok?$.json():Promise.reject($)).then($=>{R(L,$),S.innerHTML=$.svg,S.hidden=!1}).catch(()=>window.showToast&&window.showToast(ServerI18n.t("sohQrFailed"),!1))}}}),x(L)}function R(L,_){let k=L.querySelector("#sysoPublicUrl"),v=L.querySelector("[data-soh-urlwarn]");k&&_&&_.url&&(k.textContent=_.url),v&&(v.hidden=!(_&&_.source==="unavailable"),v.textContent=_&&_.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:_.blocked_host}):ServerI18n.t("joinUrlLocalOnly"))}function x(L){fetch("/admin/qr/public",{credentials:"same-origin"}).then(_=>_.ok?_.json():null).then(_=>{_&&R(L,_)}).catch(()=>{})}function D(){let L=document.getElementById("settings-grid");!L||document.getElementById(u)||(L.insertAdjacentHTML("beforeend",g()),window.ServerI18n.bindLanguageSelector(),P())}document.addEventListener("admin-route-applied",({detail:L})=>{L.route==="system"&&L.leaf==="overview"&&D()})})()});var Nt=be(()=>{(function(){"use strict";let u="sec-polls",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(P){return String(P).replace(/[&<>"']/g,function(R){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[R]})};function f(){return`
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
  `}function T(){let P=document.getElementById("sec-polls");if(!P)return;let R=P.querySelector("[data-poll-queue]"),x=P.querySelector("[data-poll-editor]"),D=P.querySelector("[data-poll-view-builder]"),L=P.querySelector("[data-poll-view-live]"),_=P.querySelector("[data-poll-view-results]"),k="danmu.adminPollQueue.v2";function v(){return"q_"+Math.random().toString(36).slice(2,8)}function B(){return"o_"+Math.random().toString(36).slice(2,6)}function S(Z){return{id:B(),label:""}}function $(){return{id:v(),text:"",timer:90,image_url:"",server_q_id:"",options:[S("A"),S("B")]}}let M=null,j="builder",E=null,p=0,o=!1,h="danmu.poll.autoAdvance";function c(Z){o=Z;try{Z?sessionStorage.setItem(h,t.pollId):sessionStorage.removeItem(h)}catch{}}let a=!1,i=null,d=[];try{let Z=localStorage.getItem(k);if(Z){let te=JSON.parse(Z);Array.isArray(te)?d=te:te&&Array.isArray(te.queue)&&(d=te.queue)}}catch{}(!Array.isArray(d)||d.length===0)&&(d=[$()]),d.forEach(Z=>{typeof Z.image_url!="string"&&(Z.image_url=""),typeof Z.server_q_id!="string"&&(Z.server_q_id="")});let r=d[0].id,m="manual",y=null,s=null,t={pollId:"",active:!1,currentIndex:-1,statusTimer:null};function n(){try{localStorage.setItem(k,JSON.stringify({queue:d,activeId:r,mode:m}))}catch{}}function e(Z){return d.find(te=>te.id===Z)}function l(Z,te){let re=e(Z);re&&Object.assign(re,te)}function w(Z,te,re){let de=Z.slice(),[oe]=de.splice(te,1);return de.splice(re,0,oe),de}function A(){R.innerHTML="",d.forEach((Z,te)=>{let re=document.createElement("div");re.className="admin-poll-qrow",Z.id===r&&re.classList.add("is-active");let de=t.active&&t.currentIndex===te;de&&re.classList.add("is-running"),re.dataset.qid=Z.id,re.draggable=!0;let oe=!!Z.image_url;re.innerHTML=`
            <span class="drag-handle" title="${ServerI18n.t("pollBuilderDragReorderTitle")}">\u22EE\u22EE</span>
            <span class="idx">${te+1}</span>
            <div class="info">
              <div class="text">${g(Z.text||ServerI18n.t("pollBuilderEmptyQuestionPlaceholder"))}</div>
              <div class="meta">${ServerI18n.t("pollBuilderOptionsCount",{n:Z.options.length})} \xB7 ${Z.timer===0?ServerI18n.t("pollBuilderNoTimeLimit"):Z.timer+"s"} \xB7 ${oe?ServerI18n.t("pollBuilderHasImage"):ServerI18n.t("pollBuilderPlainText")}</div>
            </div>
            ${de?'<span class="editing-chip" style="background:rgba(134,239,172,0.12);color: var(--color-ink-success)">\u25CF '+ServerI18n.t("uiLive")+"</span>":Z.id===r?`<span class="editing-chip">${ServerI18n.t("pollBuilderEditingChip")}</span>`:""}
          `,R.appendChild(re)})}function b(){let Z=e(r)||d[0];if(!Z){x.innerHTML="";return}let te=d.indexOf(Z);x.innerHTML=`
          <div class="admin-poll-edit-head">
            <span class="idx">${te+1}</span>
            <div class="head-info">
              <span class="title">${ServerI18n.t("pollBuilderEditQuestionTitle",{n:te+1})}</span>
            </div>
            <span class="progress">Q${te+1} / ${d.length}</span>
          </div>

          <div class="admin-poll-field-label">${ServerI18n.t("pollQuestion")}</div>
          <input type="text" class="admin-poll-q-text" data-ed-text value="${g(Z.text||"")}" placeholder="${ServerI18n.t("pollBuilderQuestionPlaceholder")}" maxlength="200" />

          <div class="admin-poll-field-label">${ServerI18n.t("pollBuilderFieldQuestionImage")}</div>
          <div class="admin-poll-q-image">
            ${Z.image_url?`
              <img class="admin-poll-q-image-thumb" src="${g(Z.image_url)}" alt="" />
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
            ${Z.options.map((re,de)=>`
              <div class="admin-poll-opt" data-oid="${re.id}" draggable="true">
                <span class="drag-handle">\u22EE\u22EE</span>
                <span class="opt-tag">${String.fromCharCode(65+de)}</span>
                <!-- 2026-10-29\uFF1A\u9078\u9805\u5716\u7247\u9215\u79FB\u9664\u3002\u5B83\u53EA\u628A opt.img \u8A2D\u6210\u5B57\u4E32
                     "placeholder"\uFF0C\u6C92\u6709\u4E0A\u50B3\u3001\u6C92\u6709\u9001\u51FA\u3001\u5F8C\u7AEF schema \u4E5F\u53EA\u6536
                     options \u5B57\u4E32\u9663\u5217\u2014\u2014\u662F\u4E00\u9846\u770B\u8D77\u4F86\u80FD\u7528\u7684\u5047\u6309\u9215\u3002 -->
                <input type="text" data-ed-opt-text="${re.id}" value="${g(re.label||"")}" placeholder="${ServerI18n.t("pollBuilderOptionPlaceholder",{letter:String.fromCharCode(65+de)})}" maxlength="100" />
                ${Z.options.length>2?`<button type="button" class="opt-remove" data-ed-opt-remove="${re.id}" title="${ServerI18n.t("pollBuilderDeleteTitle")}">${window.AdminUtils.closeIcon}</button>`:""}
              </div>
            `).join("")}
            ${Z.options.length<6?`<button type="button" class="admin-poll-opt-add" data-ed-opt-add>${ServerI18n.t("pollBuilderAddOptionBtn",{n:Z.options.length})}</button>`:""}
          </div>

          <div class="admin-poll-edit-foot">
            <label class="foot-field">
              <span>${ServerI18n.t("pollBuilderTimeLimitLabel")}</span>
              <select data-ed-timer>
                <option value="30"${Z.timer===30?" selected":""}>30s</option>
                <option value="90"${Z.timer===90?" selected":""}>90s</option>
                <option value="180"${Z.timer===180?" selected":""}>${ServerI18n.t("pollBuilderTimer3Min")}</option>
                <option value="300"${Z.timer===300?" selected":""}>${ServerI18n.t("pollBuilderTimer5Min")}</option>
                <option value="0"${Z.timer===0?" selected":""}>${ServerI18n.t("pollBuilderNoTimeLimit")}</option>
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
        `}function C(){M&&M.active?j="live":E?j="results":j="builder",P.dataset.pollView=j;let Z=P.querySelector("#pollStatusDisplay");Z&&(Z.hidden=j!=="builder"),D.hidden=j!=="builder",L.hidden=j!=="live",_.hidden=j!=="results",A(),b(),ie(),j==="live"?I():j==="results"&&K(),j==="live"?O():Q()}function O(){i||(i=setInterval(()=>{j!=="live"||!M||!M.active||N()},1e3))}function Q(){i&&(clearInterval(i),i=null)}function U(Z,te){if(!Z||!Z.time_limit_seconds)return null;if(!te)return Z.time_limit_seconds;let re=Date.now()/1e3-te;return Math.max(0,Math.ceil(Z.time_limit_seconds-Math.max(0,re)))}function z(Z){if(Z==null)return"\u221E";let te=String(Math.floor(Z/60)).padStart(2,"0"),re=String(Z%60).padStart(2,"0");return`${te}:${re}`}function I(){if(!M||!M.questions||M.questions.length===0){L.innerHTML="";return}let Z=M.current_index>=0?M.current_index:0,te=M.questions.length,re=M.questions[Z],de=U(re,M.question_started_at??M.started_at),oe=re.time_limit_seconds||0,pe=oe>0&&de!=null?Math.max(0,Math.min(1,de/oe)):1,fe=oe>0&&de!=null&&de<=Math.max(5,oe*.15),Ie=re.options.reduce((xe,Be)=>xe+(Be.count||0),0),ee=[...re.options].sort((xe,Be)=>(Be.count||0)-(xe.count||0)),W=ee[0]?ee[0].count:0,V=M.questions[Z+1],X=110,ne=X/2-6,ce=2*Math.PI*ne,ke=ce*pe;L.innerHTML=`
          <div class="admin-polls-live-grid">
            <!-- LEFT \xB7 big HUD -->
            <div class="admin-polls-live-card">
              <div class="admin-polls-live-strip">
                <span class="admin-polls-live-chip">
                  <span class="dot"></span>${ServerI18n.t("uiLive")} \xB7 #${g((M.poll_id||"").slice(-6))}
                </span>
                <span class="admin-polls-live-progress">
                  ${ServerI18n.t("pollBuilderLiveQuestionProgress",{idx:`<strong>${Z+1}</strong>`,total:te})}
                </span>
                <div class="admin-polls-live-time" data-live-time>
                  <div class="admin-polls-live-ring">
                    <svg viewBox="0 0 ${X} ${X}" width="56" height="56">
                      <circle cx="${X/2}" cy="${X/2}" r="${ne}" fill="none"
                        stroke="rgba(148,163,184,0.25)" stroke-width="4" />
                      <circle data-live-ring cx="${X/2}" cy="${X/2}" r="${ne}" fill="none"
                        stroke="${fe?"var(--hud-crimson)":"var(--color-primary)"}" stroke-width="5"
                        stroke-dasharray="${ke} ${ce}" stroke-linecap="round"
                        transform="rotate(-90 ${X/2} ${X/2})"
                        style="filter: drop-shadow(0 0 4px ${fe?"var(--hud-crimson)":"var(--color-primary)"})" />
                    </svg>
                  </div>
                  <div>
                    <div class="poll-caption">${ServerI18n.t("pollBuilderRemainingLabel")}</div>
                    <div class="mmss ${fe?"is-low":""}" data-live-mmss>${de==null?ServerI18n.t("pollBuilderNoTimeLimit"):z(de)}</div>
                  </div>
                </div>
              </div>

              <div class="admin-polls-live-question">
                <div class="text">${g(re.text||"")}</div>
              </div>

              <div class="admin-polls-live-bars">
                ${ee.map(xe=>{let Be=Ie>0?xe.count/Ie*100:0,Ae=(xe.count||0)>0&&xe.count===W;return`
                    <div class="admin-polls-live-bar ${Ae?"is-leader":""}">
                      <div class="row">
                        <span class="tag">${g(xe.key)}</span>
                        <span class="lbl">${g(xe.text||"")}</span>
                        ${Ae?`<span class="lead">${ServerI18n.t("pollBuilderLeadingBadge")}</span>`:""}
                        <span class="pct">${Be.toFixed(0)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:xe.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${Be.toFixed(1)}%"></div></div>
                    </div>
                  `}).join("")}
              </div>

              <div class="admin-polls-live-foot">
                <span class="meta">${ServerI18n.t("pollBuilderTotalVotesLabel",{total:`<strong data-live-total>${Ie}</strong>`})}</span>
                ${V?`<span class="sep"></span><span class="meta">${ServerI18n.t("pollBuilderNextQuestionLabel",{text:`<em>${g(V.text||"")}</em>`})}</span>`:""}
                <div class="actions">
                  <button type="button" class="admin-polls-live-btn" data-live-action="advance" ${Z>=te-1?"disabled":""}>${ServerI18n.t("pollBuilderLiveAdvanceBtn")}</button>
                  <button type="button" class="admin-polls-live-btn is-danger" data-live-action="end">${ServerI18n.t("pollBuilderLiveEndBtn")}</button>
                </div>
              </div>
            </div>

            <!-- RIGHT \xB7 queue mini + broadcast -->
            <aside class="admin-polls-live-rail">
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderQuestionProgressTitle")}</span>
                  <span class="poll-caption">${Z+1}/${te}</span>
                </div>
                <div class="admin-polls-live-queue">
                  ${M.questions.map((xe,Be)=>{let Ae=Be<Z?"done":Be===Z?"active":"queued";return`
                      <div class="admin-polls-live-qmini is-${Ae}">
                        <span class="idx">${Ae==="done"?"\u2713":Be+1}</span>
                        <span class="t">${g(xe.text||ServerI18n.t("pollBuilderEmptyShort"))}</span>
                        ${Ae==="active"?'<span class="dot"></span>':""}
                      </div>
                    `}).join("")}
                </div>
              </div>
              <div class="admin-polls-live-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderPlayModeLabel")}</span>
                </div>
                <div class="admin-polls-live-toggles">
                  <button type="button" role="switch" aria-checked="${o}"
                    class="admin-polls-live-toggle ${o?"is-on":""}" data-live-toggle="autoAdvance">
                    <span class="lbl">${ServerI18n.t("pollBuilderAutoAdvanceDesc")}</span>
                    <span class="sw"><span class="knob"></span></span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        `}function N(){if(!M||!M.active)return;let Z=M.current_index>=0?M.current_index:0,te=M.questions[Z];if(!te)return;let re=U(te,M.question_started_at??M.started_at),de=te.time_limit_seconds||0,oe=L.querySelector("[data-live-mmss]"),pe=L.querySelector("[data-live-ring]");if(oe&&(oe.textContent=re==null?ServerI18n.t("pollBuilderNoTimeLimit"):z(re),oe.classList.toggle("is-low",de>0&&re!=null&&re<=Math.max(5,de*.15))),pe&&de>0&&re!=null){let fe=+pe.getAttribute("r"),Ie=2*Math.PI*fe,ee=Math.max(0,Math.min(1,re/de));pe.setAttribute("stroke-dasharray",`${Ie*ee} ${Ie}`);let W=re<=Math.max(5,de*.15);pe.setAttribute("stroke",W?"var(--hud-crimson)":"var(--color-primary)")}o&&de>0&&re===0&&(Z>=M.questions.length-1?Te():ve())}function K(){let Z=E;if(!Z||!Z.questions||Z.questions.length===0){_.innerHTML="";return}let te=Z.questions.length,re=Math.max(0,Math.min(p,te-1)),de=Z.questions[re],oe=de.options.reduce((ke,xe)=>ke+(xe.count||0),0),pe=[...de.options].sort((ke,xe)=>(xe.count||0)-(ke.count||0)),fe=pe[0]||{key:"-",text:"\u2014",count:0},Ie=pe.filter(ke=>ke.count>0&&ke.count===fe.count),ee=pe[1],W=oe>0?fe.count/oe*100:0,V=ee?Math.max(0,fe.count-ee.count):fe.count,X=Z.started_at||0,ne=Z.ended_at||Date.now()/1e3,ce=Math.max(0,Math.round(ne-X));_.innerHTML=`
          <div class="admin-polls-results-grid">
            <div class="admin-polls-results-main">
              <!-- Tabs for per-question pagination -->
              ${te>1?`
                <div class="admin-polls-results-tabs" role="group">
                  ${Z.questions.map((ke,xe)=>`
                    <button type="button" aria-pressed="${xe===re}" class="${xe===re?"is-active":""}" data-results-tab="${xe}">
                      Q${xe+1}<span class="t">${g((ke.text||"").slice(0,24))}</span>
                    </button>
                  `).join("")}
                </div>`:""}

              <div class="admin-polls-results-head">
                <div class="meta">
                  <span class="admin-ui-chip admin-poll-result-state">${ServerI18n.t("pollStateEnded")}</span>
                  <span>Q${re+1}/${te} \xB7 ${ServerI18n.t("pollBuilderResultsMetaLine",{dur:z(ce),n:oe})}</span>
                </div>
                <div class="text">${g(de.text||"")}</div>
              </div>

              <div class="admin-polls-results-winner">
                ${Ie.length===1?`<div class="badge">${g(fe.key)}</div>
                <div class="info">
                  <div class="lbl">${g(fe.text||"\u2014")}</div>
                  <div class="sub">${ServerI18n.t("pollBuilderVoteCount",{n:fe.count})} \xB7 ${W.toFixed(1)}% ${ee?ServerI18n.t("pollBuilderLeadOverRunnerUp",{lead:V}):""}</div>
                </div>
                <div class="pct">${W.toFixed(0)}<span>%</span></div>`:`
                <div class="info">
                  <div class="lbl">${ServerI18n.t(Ie.length?"pollResultsTie":"pollResultsEmpty")}</div>
                  ${Ie.length?`<div class="sub">${Ie.map(ke=>g(ke.key)).join(" \xB7 ")}</div>`:""}
                </div>`}
              </div>

              <div class="admin-polls-results-list">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderFullResultsTitle")}</span>
                  <span class="poll-caption">${ServerI18n.t("uiResults")} \xB7 ${ServerI18n.t("pollBuilderVoteCount",{n:oe})}</span>
                </div>
                ${pe.map(ke=>{let xe=oe>0?ke.count/oe*100:0,Be=Ie.includes(ke),Ae=pe.findIndex(Fe=>Fe.count===ke.count)+1;return`
                    <div class="admin-polls-results-bar ${Be?"is-winner":""}">
                      <div class="row">
                        <span class="rank">${oe?"#"+Ae:"\u2014"}</span>
                        <span class="tag">${g(ke.key)}</span>
                        <span class="lbl">${g(ke.text||"")}</span>
                        <span class="pct">${xe.toFixed(1)}%</span>
                        <span class="cnt">${ServerI18n.t("pollBuilderVoteCount",{n:ke.count})}</span>
                      </div>
                      <div class="track"><div class="fill" style="width:${xe.toFixed(1)}%"></div></div>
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
                  <span class="big">${oe}</span>
                  <span class="unit">${ServerI18n.t("pollBuilderVotesThisQuestion")}</span>
                </div>
                <div class="admin-polls-results-meta-row">
                  <span>${ServerI18n.t("pollBuilderOptionsCountLabel",{n:de.options.length})}</span>
                  <span>${ServerI18n.t("pollBuilderTimeLimitLabel")} ${de.time_limit_seconds?z(de.time_limit_seconds):ServerI18n.t("pollBuilderNone")}</span>
                </div>
              </div>

              <div class="admin-polls-results-rail-card">
                <div class="admin-poll-card-head">
                  <span class="title">${ServerI18n.t("pollBuilderTimelineTitle")}</span>
                </div>
                <div class="admin-polls-results-timeline">
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderStartedLabel")}</span><span class="v">${Z.started_at?new Date(Z.started_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderEndedLabel")}</span><span class="v">${Z.ended_at?new Date(Z.ended_at*1e3).toLocaleTimeString():"\u2014"}</span></div>
                  <div class="row"><span class="k">${ServerI18n.t("pollBuilderDurationLabel")}</span><span class="v">${z(ce)}</span></div>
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
        `}function H(Z){let te=[["question_index","question","option_key","option_text","count","percentage"]];return Z.questions.forEach((re,de)=>{let oe=re.options.reduce((pe,fe)=>pe+(fe.count||0),0);re.options.forEach(pe=>{let fe=oe>0?(pe.count/oe*100).toFixed(1):"0";te.push([de+1,re.text,pe.key,pe.text,pe.count,fe])})}),te.map(re=>re.map(window.AdminUtils.csvCell).join(",")).join(`
`)}function G(Z,te,re){let de=new Blob([re],{type:te}),oe=document.createElement("a");oe.href=URL.createObjectURL(de),oe.download=Z,document.body.appendChild(oe),oe.click(),setTimeout(()=>{URL.revokeObjectURL(oe.href),oe.remove()},0)}P.addEventListener("click",Z=>{let te=Z.target.closest("[data-live-action]");if(te){let pe=te.dataset.liveAction;pe==="advance"?ve():pe==="end"?Te():pe==="pause"&&(c(!1),I());return}let re=Z.target.closest("[data-live-toggle]");if(re){c(!o),re.classList.toggle("is-on",o),re.setAttribute("aria-checked",String(o));return}let de=Z.target.closest("[data-results-tab]");if(de){p=+de.dataset.resultsTab||0,K(),_.querySelector(`[data-results-tab="${p}"]`)?.focus({preventScroll:!0});return}let oe=Z.target.closest("[data-results-action]");if(oe){let pe=oe.dataset.resultsAction,fe=E;if(!fe)return;if(pe==="copy"){let Ie=fe.questions.map((ee,W)=>{let V=ee.options.reduce((ne,ce)=>ne+(ce.count||0),0),X=ee.options.map(ne=>{let ce=V>0?(ne.count/V*100).toFixed(1):"0.0";return`  ${ne.key}. ${ne.text} \u2014 ${ServerI18n.t("pollBuilderVoteCount",{n:ne.count})} (${ce}%)`});return`Q${W+1}: ${ee.text}
${X.join(`
`)}`}).join(`

`);window.AdminUtils.copyText(Ie,ServerI18n.t("pollBuilderToastResultsCopied"))}else pe==="csv"?G(`poll_${(fe.poll_id||"results").slice(-8)}.csv`,"text/csv;charset=utf-8",H(fe)):pe==="json"?G(`poll_${(fe.poll_id||"results").slice(-8)}.json`,"application/json",JSON.stringify(fe,null,2)):pe==="reset"&&(E=null,p=0,C());return}}),R.addEventListener("dragstart",Z=>{let te=Z.target.closest(".admin-poll-qrow");te&&(y=te.dataset.qid,te.classList.add("is-dragging"))}),R.addEventListener("dragend",Z=>{let te=Z.target.closest(".admin-poll-qrow");te&&te.classList.remove("is-dragging"),y=null,R.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over"))}),R.addEventListener("dragover",Z=>{Z.preventDefault();let te=Z.target.closest(".admin-poll-qrow");!te||!y||te.dataset.qid===y||(R.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),R.addEventListener("drop",Z=>{Z.preventDefault();let te=Z.target.closest(".admin-poll-qrow");if(!te||!y)return;let re=d.findIndex(oe=>oe.id===y),de=d.findIndex(oe=>oe.id===te.dataset.qid);re<0||de<0||re===de||(d=w(d,re,de),n(),C())}),R.addEventListener("click",Z=>{let te=Z.target.closest(".admin-poll-qrow");te&&(r=te.dataset.qid,n(),C())}),x.addEventListener("input",Z=>{let te=e(r);if(te){if(Z.target.matches("[data-ed-text]")){te.text=Z.target.value,n(),A();return}if(Z.target.matches("[data-ed-opt-text]")){let re=Z.target.dataset.edOptText,de=te.options.find(oe=>oe.id===re);de&&(de.label=Z.target.value,n(),A())}}}),x.addEventListener("change",Z=>{let te=e(r);te&&Z.target.matches("[data-ed-timer]")&&(te.timer=+Z.target.value,n(),A())}),x.addEventListener("click",async Z=>{let te=e(r);if(!te)return;let re=Z.target.closest("[data-ed-opt-remove]");if(re){let oe=re.dataset.edOptRemove;te.options.length>2&&(te.options=te.options.filter(pe=>pe.id!==oe),n(),b(),A());return}if(Z.target.closest("[data-ed-opt-add]")){te.options.length<6&&(te.options.push(S()),n(),b(),A());return}let de=Z.target.closest("[data-ed-action]");if(de)if(de.dataset.edAction==="remove-q"){if(d.length>1&&await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("pollBuilderRemoveQConfirmTitle"),subtitle:ServerI18n.t("cfmSubRemoveQuestion"),severity:"warn",body:ServerI18n.t("pollBuilderRemoveQConfirmBody"),confirmLabel:ServerI18n.t("pollBuilderRemoveQConfirmTitle")})){let pe=d.findIndex(fe=>fe.id===r);d=d.filter(fe=>fe.id!==r),r=d[Math.min(pe,d.length-1)].id,n(),C()}}else if(de.dataset.edAction==="upload-q-image"){let oe=x.querySelector("[data-ed-q-image-input]");oe&&oe.click()}else de.dataset.edAction==="remove-q-image"&&(te.image_url="",n(),b(),A())}),x.addEventListener("change",async Z=>{if(!Z.target.matches("[data-ed-q-image-input]"))return;let te=Z.target.files&&Z.target.files[0];if(!te)return;let re=e(r);if(!re)return;if(!t.pollId){showToast&&showToast(ServerI18n.t("pollBuilderToastNeedSession"),!1),Z.target.value="";return}if(!re.server_q_id){showToast&&showToast(ServerI18n.t("pollBuilderToastNotSynced"),!1),Z.target.value="";return}if(te.size>2*1024*1024){showToast&&showToast(ServerI18n.t("pollBuilderToastImageTooLarge"),!1),Z.target.value="";return}let de=new FormData;de.append("file",te);try{let oe=await csrfFetch(`/admin/poll/${encodeURIComponent(t.pollId)}/upload-image/${encodeURIComponent(re.server_q_id)}`,{method:"POST",body:de}),pe=await oe.json().catch(()=>({}));if(!oe.ok)throw new Error(pe.error||"upload failed");re.image_url=pe.image_url,n(),b(),A(),showToast&&showToast(ServerI18n.t("pollBuilderToastImageUploaded"),!0)}catch(oe){showToast&&showToast(String(oe.message||oe),!1)}finally{Z.target.value=""}}),x.addEventListener("dragstart",Z=>{let te=Z.target.closest(".admin-poll-opt");te&&(s=te.dataset.oid,te.classList.add("is-dragging"))}),x.addEventListener("dragend",Z=>{x.querySelectorAll(".is-dragging, .is-drag-over").forEach(te=>te.classList.remove("is-dragging","is-drag-over")),s=null}),x.addEventListener("dragover",Z=>{let te=Z.target.closest(".admin-poll-opt");!te||!s||te.dataset.oid===s||(Z.preventDefault(),x.querySelectorAll(".is-drag-over").forEach(re=>re.classList.remove("is-drag-over")),te.classList.add("is-drag-over"))}),x.addEventListener("drop",Z=>{Z.preventDefault();let te=Z.target.closest(".admin-poll-opt"),re=e(r);if(!te||!s||!re)return;let de=re.options.findIndex(pe=>pe.id===s),oe=re.options.findIndex(pe=>pe.id===te.dataset.oid);de<0||oe<0||de===oe||(re.options=w(re.options,de,oe),n(),b())}),P.addEventListener("click",Z=>{if(Z.target.closest("[data-poll-action='add']")){let pe=$();d.push(pe),r=pe.id,n(),C();return}let re=Z.target.closest("[data-poll-template]");if(re){let pe=$(),fe=re.dataset.pollTemplate,Ie=["A","B","C","D","E"],ee=W=>W.map((V,X)=>{let ne=S(Ie[X]);return ne.label=V,ne});fe==="yesno"?(pe.text="",pe.options=ee([ServerI18n.t("pollTemplateYes"),ServerI18n.t("pollTemplateNo")])):fe==="stars"?(pe.timer=60,pe.options=ee(["1","2","3","4","5"])):fe==="four"&&(pe.options=ee(["","","",""])),d.push(pe),r=pe.id,n(),C();return}let de=Z.target.closest("[data-poll-mode]");de&&(m=de.dataset.pollMode,P.querySelectorAll("[data-poll-mode]").forEach(pe=>pe.classList.toggle("is-active",pe===de)),n());let oe=Z.target.closest("[data-poll-session-action]");if(oe){let pe=oe.dataset.pollSessionAction;pe==="start"?ge():pe==="advance"?ve():pe==="end"&&Te()}});function ie(){let Z=P.querySelector("[data-poll-session]");if(!Z)return;let te=Z.querySelector("[data-poll-session-status]"),re=Z.querySelector("[data-poll-session-action='start']"),de=Z.querySelector("[data-poll-session-action='advance']"),oe=Z.querySelector("[data-poll-session-action='end']");if(!t.pollId||!t.active){te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollBuilderSessionNotStarted")}</span>`,re.hidden=!1,de.hidden=!0,oe.hidden=!0;return}let pe=M?.questions.length??d.length,fe=t.currentIndex+1,Ie=t.currentIndex>=pe-1;te.innerHTML=`<span class="poll-caption">${ServerI18n.t("pollSessionActive")}</span><span class="progress">${fe} / ${pe}</span>`,re.hidden=!0,de.hidden=Ie,oe.hidden=!1}function se(Z,te){t.pollId=Z.poll_id,t.active=!0,t.currentIndex=Z.current_index,M=Z,E=null,c(te),C(),$e()}P.addEventListener("admin-poll-active",({detail:Z})=>{if(a||t.active||E||!Z.poll_id||!Z.questions?.[Z.current_index])return;let te=!1;try{te=sessionStorage.getItem(h)===Z.poll_id}catch{}se(Z,te)});function le(Z){return csrfFetch("/admin/poll/"+Z,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_poll_id:t.pollId})})}async function ge(){if(!a){a=!0;try{let Z=d.map((fe,Ie)=>{let ee=(fe.text||"").trim(),W=fe.options.map(V=>(V.label||"").trim()).filter(Boolean);if(!ee)throw new Error(ServerI18n.t("pollBuilderErrMissingText",{n:Ie+1}));if(W.length<2)throw new Error(ServerI18n.t("pollBuilderErrNotEnoughOptions",{n:Ie+1}));return{text:ee,options:W,time_limit_seconds:fe.timer&&fe.timer>0?fe.timer:null}});if(!Z.length)throw new Error(ServerI18n.t("pollBuilderErrNoQuestions"));let te=(()=>{let fe=d.map(Ie=>Number(Ie.timer)||0).filter(Ie=>Ie>0);return fe.length?Math.round(fe.reduce((Ie,ee)=>Ie+ee,0)/fe.length):null})(),re=await csrfFetch("/admin/poll/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questions:Z,mode:m||"manual",default_duration_s:te})}),de=await re.json().catch(()=>({}));if(!re.ok)throw new Error(de.error||ServerI18n.t("pollBuilderErrCreateFailed"));t.pollId=de.poll_id,(de.questions||[]).forEach((fe,Ie)=>{d[Ie]&&(d[Ie].server_q_id=fe.id)}),n();let oe=await le("start"),pe=await oe.json().catch(()=>({}));if(!oe.ok)throw new Error(pe.error||ServerI18n.t("pollBuilderErrStartFailed"));se(pe,pe.mode==="auto"),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionStarted"),!0)}catch(Z){showToast&&showToast(String(Z.message||Z),!1)}finally{a=!1}}}async function ve(){if(!a){a=!0;try{let Z=await le("advance"),te=await Z.json().catch(()=>({}));if(!Z.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrAdvanceFailed"));t.currentIndex=te.current_index,t.active=!!te.active,M=te,C(),showToast&&showToast(ServerI18n.t("pollBuilderToastAdvanced",{n:t.currentIndex+1}),!0)}catch(Z){showToast&&showToast(String(Z.message||Z),!1)}finally{a=!1}}}async function Te(){if(!a){a=!0;try{let Z=await le("end"),te=await Z.json();if(!Z.ok)throw new Error(te.error||ServerI18n.t("pollBuilderErrEndFailed"));te.questions&&(E=te,p=Math.max(0,te.current_index??0)),c(!1),t.active=!1,t.pollId="",t.currentIndex=-1,M=null,t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),C(),showToast&&showToast(ServerI18n.t("pollBuilderToastSessionEnded"),!0)}catch(Z){showToast&&showToast(String(Z.message||Z),!1)}finally{a=!1}}}function $e(){t.statusTimer&&clearInterval(t.statusTimer),t.statusTimer=setInterval(async()=>{if(t.pollId)try{let Z=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!Z.ok)return;let te=await Z.json();if(!t.active||a)return;if(te.state==="idle"){clearInterval(t.statusTimer),t.statusTimer=null,c(!1),t.active=!1,t.pollId="",t.currentIndex=-1,M=null,C();return}if(te.poll_id!==t.pollId||te.current_index<t.currentIndex)return;t.active=!!te.active,t.currentIndex=te.current_index??-1;let re=M,de=!!re?.active;if(M=te,te.active||(c(!1),clearInterval(t.statusTimer),t.statusTimer=null,de&&te.questions&&!E&&(E=te,p=te.current_index>=0?te.current_index:0),M=null),j==="live"&&te.active){if(re?.current_index===te.current_index&&re?.total_votes===te.total_votes)return;let oe=L.contains(document.activeElement)?document.activeElement:null;I(),oe?.dataset.liveToggle&&L.querySelector("[data-live-toggle]")?.focus({preventScroll:!0}),oe?.dataset.liveAction&&L.querySelector(`[data-live-action="${oe.dataset.liveAction}"]`)?.focus({preventScroll:!0})}else C()}catch{}},2e3)}window.addEventListener("beforeunload",()=>{t.statusTimer&&(clearInterval(t.statusTimer),t.statusTimer=null),Q()}),C(),document.dispatchEvent(new Event("admin-poll-ready"))}function F(){let P=document.getElementById("settings-grid");!P||document.getElementById(u)||(P.insertAdjacentHTML("beforeend",f()),document.getElementById(u)&&T())}document.addEventListener("admin-panel-rendered",F),document.addEventListener("DOMContentLoaded",function(){new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(u)&&F()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),F()})})()});var Pt=be(()=>{(function(){"use strict";let T="sec-live-feed",F={slido:"Slido",discord:"Discord",obs:"OBS",bookmarklet:"Bookmarklet"},P=[],R=[],x=!1,D="",L="all",_=0,k=0,v=null,B=null,S=null;function $(W){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(W):String(W??"").replace(/[&<>"']/g,function(V){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[V]})}function M(W,V){return W?W.length>V?W.slice(0,V)+"\u2026":W:""}function j(W){let V=new Date(W),X=ne=>String(ne).padStart(2,"0");return`${X(V.getHours())}:${X(V.getMinutes())}:${X(V.getSeconds())}`}function E(W){if(!D)return!0;let V=D.toLowerCase(),X=W.data;return X.text&&X.text.toLowerCase().includes(V)||X.nickname&&X.nickname.toLowerCase().includes(V)||X.fingerprint&&X.fingerprint.toLowerCase().includes(V)||X.layout&&X.layout.toLowerCase().includes(V)}function p(W){return L==="muted"?!!W.muted:!0}function o(){L="all",document.querySelectorAll(".admin-live-feed-tab").forEach(W=>W.classList.toggle("is-active",W.dataset.tab==="all"))}function h(){D="",S&&(S.value=""),o()}function c(W,V){if(window.AdminEmpty&&typeof window.AdminEmpty.renderCustom=="function"){let ne;return W==="paused"?ne=window.AdminEmpty.renderCustom({icon:"\u23F8",title:ServerI18n.t("lfPausedTitle"),desc:V||ServerI18n.t("lfPausedDesc"),accent:"var(--color-ink-warning)"}):W==="no-result"?ne=window.AdminEmpty.renderCustom({icon:"\u25CB",title:ServerI18n.t("lfNoMatchTitle"),desc:V||ServerI18n.t("lfNoMatchDesc")}):ne=window.AdminEmpty.render("messages"),ne.classList.add("admin-proto-placeholder-box","admin-live-feed-empty-placeholder"),ne.setAttribute("data-empty-kind","live-feed"),ne}let X=document.createElement("div");return X.className="admin-proto-placeholder-box admin-live-feed-empty-placeholder",X.setAttribute("data-empty-kind","live-feed"),X.innerHTML=`<div class="admin-proto-placeholder-title">${$(W)}</div><div class="admin-proto-placeholder-body">${$(V||"")}</div>`,X}function a(W){let V=W.data,X=document.createElement("div");X.className="admin-live-feed-row"+(W.muted?" is-muted":""),X.dataset.id=W.id,X.tabIndex=-1;let ne=document.createElement("span");ne.className="admin-live-feed-time",ne.textContent=j(W.ts),X.appendChild(ne);let ce=[F[V.integration]];V.layout&&V.layout.toLowerCase()!=="scroll"&&ce.push(V.layout);let ke=ce.filter(Boolean).join(" \xB7 ");if(ke){let Le=document.createElement("span");Le.className="admin-ui-chip admin-live-feed-tag",Le.textContent=ke,X.appendChild(Le)}let xe=document.createElement("span");xe.className="admin-live-feed-text",xe.textContent=M(V.text||"",80),xe.title=V.text||"",X.appendChild(xe);let Be=document.createElement("span");Be.className="admin-live-feed-identity",window.AdminIdentity&&Be.appendChild(AdminIdentity.render({nickname:V.nickname||"",fp:"",onNicknameClick:function(Le){!Le||!S||(S.value=Le,S.dispatchEvent(new Event("input",{bubbles:!0})),S.focus())}})),X.appendChild(Be);let Ae=document.createElement("span");if(Ae.className="admin-live-feed-actions is-hover-reveal",V.message_id){let Le=document.createElement("button");Le.type="button",Le.className="admin-ui-chip admin-live-feed-action",Le.textContent=ServerI18n.t("lfRecallBtn"),Le.title=ServerI18n.t("lfRecallTitle"),Le.addEventListener("click",Ne=>{Ne.stopPropagation(),d(W)}),Ae.appendChild(Le)}let Fe=document.createElement("button");if(Fe.type="button",Fe.className="admin-ui-chip is-danger admin-live-feed-action",Fe.textContent=ServerI18n.t("blockKeywordBtn"),Fe.title=ServerI18n.t("blockKeywordTitle"),Fe.addEventListener("click",Le=>{Le.stopPropagation(),r("keyword",V.text,W.id)}),Ae.appendChild(Fe),V.fingerprint){let Le=document.createElement("button");Le.type="button",Le.className="admin-ui-chip is-warn admin-live-feed-action",Le.textContent=ServerI18n.t("blockFpBtn"),Le.title=ServerI18n.t("blockFpTitle").replace("{fp}",V.fingerprint),Le.addEventListener("click",Ne=>{Ne.stopPropagation(),r("fingerprint",V.fingerprint,W.id)}),Ae.appendChild(Le)}return X.appendChild(Ae),X.classList.add("is-clickable"),X.addEventListener("click",Le=>{Le.target.closest(".admin-live-feed-actions")||i(W)}),X.addEventListener("keydown",Le=>{Le.key!=="Enter"||Le.target.closest("button")||(Le.preventDefault(),i(W))}),X}function i(W){window.AdminMessageDrawer&&typeof window.AdminMessageDrawer.open=="function"&&window.AdminMessageDrawer.open(W)}async function d(W){let V=W&&W.data&&W.data.message_id;if(!V)return;let X=await window.AdminModeration.recall(V);if(!X.ok){console.error("[LiveFeed] Recall failed:",X.error),showToast(ServerI18n.t("lfRecallFailed"),!1);return}W.recalled=!0;let ne=m(W.id);ne&&ne.classList.add("is-recalled"),showToast(ServerI18n.t("lfRecallDone"))}async function r(W,V,X){if(!(!V||!await(W==="keyword"?window.AdminModeration.blockKeyword:window.AdminModeration.blockFingerprint).call(window.AdminModeration,V))){if(X){let ke=P.find(xe=>xe.id===X);ke&&(ke.muted=!0)}else P.forEach(ke=>{W==="keyword"&&ke.data.text===V&&(ke.muted=!0),W==="fingerprint"&&ke.data.fingerprint===V&&(ke.muted=!0)});t()}}function m(W){if(!v||!W)return null;let V=v.children;for(let X=0;X<V.length;X++)if(V[X].dataset&&V[X].dataset.id===W)return V[X];return null}function y(){let W=document.activeElement,V=W&&W.closest?W.closest(".admin-live-feed-row"):null;return V?V.dataset.id:null}function s(W){if(!W)return;let V=m(W);V&&document.activeElement!==V&&V.focus({preventScroll:!0})}function t(){if(!v)return;let W=y(),V=document.createDocumentFragment(),X=P.filter(ne=>E(ne)&&p(ne));for(let ne=X.length-1;ne>=0;ne--)V.appendChild(a(X[ne]));if(v.textContent="",V.childNodes.length===0){let ne=x?c("paused"):P.length===0?c("empty"):c("no-result");v.appendChild(ne)}else v.appendChild(V);l(),s(W)}function n(W){if(!v||!E(W)||!p(W))return null;let V=v.querySelector("[data-empty-kind='live-feed']");V&&V.remove();let X=v.scrollTop<=8,ne=a(W);if(X)v.insertBefore(ne,v.firstChild);else{let ce=v.scrollHeight;v.insertBefore(ne,v.firstChild),v.scrollTop+=v.scrollHeight-ce,k+=1}return ne}function e(){let W=P.length-200;if(W<=0)return;P.splice(0,W).forEach(X=>{let ne=m(X.id);ne&&ne.remove()})}function l(){C(),O(),A()}function w(W,V){let X={ts:typeof V=="number"&&V>0?V*1e3:Date.now(),data:W,id:W&&W.message_id?"m"+W.message_id:"e"+ ++_};if(W&&W.status==="blocked"&&(X.muted=!0),x){R.push(X),O(),A();return}P.push(X),n(X),e(),l()}function A(){let W=document.querySelector("[data-lf-jump]"),V=document.querySelector("[data-lf-jump-n]");if(!W||!V)return;let X=R.length,ne=X>0?X:k;ne>0?(W.hidden=!1,V.textContent=String(ne)):W.hidden=!0}function b(){x&&Q(),k=0,v&&(v.scrollTop=0),A()}function C(){let W=document.querySelector("[data-lf-state]");W&&(W.className=x?"ui-status is-warning":"ui-status is-success",W.textContent=x?ServerI18n.t("lfAutoScrollPaused"):ServerI18n.t("lfAutoScrollOn"))}function O(){let W=document.getElementById(T)||document,V=(X,ne)=>{let ce=W.querySelector(X);ce&&(ce.textContent=String(ne))};V("[data-cnt-all]",P.length),V("[data-cnt-mut]",P.filter(X=>X.muted).length)}function Q(){if(x=!x,v&&v.setAttribute("aria-live",x?"off":"polite"),B&&(B.textContent=x?ServerI18n.t("resumeBtn"):ServerI18n.t("pauseBtn"),B.classList.toggle("is-primary",x),B.classList.toggle("is-ghost",!x)),x)O(),A();else{for(let W of R)P.push(W);R=[],P.length>200&&P.splice(0,P.length-200),k=0,t()}}function U(){let W=document.getElementById("settings-grid");if(!W)return!1;let V=`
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
              placeholder="${$(ServerI18n.t("liveFeedSearchPlaceholder"))}"
              class="admin-lf-v4__search" />
            <button id="liveFeedPauseBtn" type="button" class="admin-lf-v4__pausebtn">${$(ServerI18n.t("pauseBtn"))}</button>
            <button id="liveFeedClearBtn" type="button" class="admin-lf-v4__pausebtn">${$(ServerI18n.t("clearBtn"))}</button>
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
      </div>`;return W.insertAdjacentHTML("beforeend",V),!0}let z=!1,I=null,N=0,K=1500,H=15e3,G=null,ie=!1;async function se(){if(!ie){ie=!0;try{let W=await fetch("/admin/live-feed/recent?since="+encodeURIComponent(N),{credentials:"same-origin"});if(!W.ok)return;let V=await W.json();if(Array.isArray(V.entries)){for(let X of V.entries)if(!(!X||!X.data)){if(typeof X.seq=="number"){if(X.seq<=N)continue;N=X.seq}w(X.data,X.ts)}}typeof V.next_since=="number"&&V.next_since>N&&(N=V.next_since)}catch{}finally{ie=!1}}}function le(){let W=document.getElementById("admin-mobile-nav-root");return W&&getComputedStyle(W).display!=="none"}let ge=null,ve=!1;function Te(){return!!document.querySelector('.admin-dash-grid[data-active-leaf="queue"]')}function $e(W){let V=document.querySelector("[data-mn-badge='pending']");V&&(V.textContent!==String(W)&&(V.textContent=String(W)),V.toggleAttribute("hidden",W===0));let X=document.getElementById(T);if(!X)return;let ne=X.querySelector("[data-cnt-q]");ne&&ne.textContent!==String(W)&&(ne.textContent=String(W));let ce=X.querySelector("[data-lf-pending-link]");ce&&ce.classList.toggle("has-pending",W>0)}async function Z(){if(!(ve||Te()||document.hidden||!(G||le()))){ve=!0;try{let W=await fetch("/admin/modqueue/list",{credentials:"same-origin"});if(!W.ok)return;let V=await W.json(),X=Array.isArray(V.pending)?V.pending.length:0;Te()||$e(X)}catch{}finally{ve=!1}}}function te(){if(z)return;z=!0;function W(){clearInterval(I),clearInterval(ge)}function V(){clearInterval(ge),!(document.hidden||!(G||le()))&&(Z(),ge=setInterval(Z,G?5e3:8e3))}function X(ce=!1){W(),!document.hidden&&((G||ce)&&se(),I=setInterval(se,G?K:H),V())}function ne(ce){if(G===ce)return;let ke=G===null;G=ce,X(ke)}document.addEventListener("admin-route-applied",({detail:ce})=>{ne(ce.route==="live"||ce.route==="dashboard")}),queueMicrotask(()=>{G===null&&ne(!0)}),document.addEventListener("visibilitychange",()=>X()),window.matchMedia?.("(max-width: 768px)")?.addEventListener?.("change",V),window.addEventListener("beforeunload",W)}function re(){window.DANMU_CONFIG?.session?.logged_in&&!document.getElementById(T)&&U()&&(de(),t())}function de(){v=document.getElementById("liveFeedList"),B=document.getElementById("liveFeedPauseBtn"),S=document.getElementById("liveFeedSearch");let W=document.getElementById("liveFeedClearBtn"),V=document.querySelectorAll(".admin-live-feed-tab");B&&B.addEventListener("click",Q),W&&W.addEventListener("click",()=>{P=[],R=[],k=0,t()});let X=document.querySelector("[data-lf-jump-btn]");if(X&&X.addEventListener("click",b),v&&v.addEventListener("scroll",()=>{v.scrollTop<=8&&k>0&&(k=0,A())},{passive:!0}),V.forEach(ne=>{ne.addEventListener("click",()=>{V.forEach(ce=>ce.classList.remove("is-active")),ne.classList.add("is-active"),L=ne.dataset.tab||"all",t()})}),S){let ne=null;S.addEventListener("input",()=>{clearTimeout(ne),ne=setTimeout(()=>{D=S.value.trim(),t()},200)})}te()}function oe(W){if(!("ontouchstart"in window))return;let V=0,X=0,ne=0,ce=null,ke=null,xe=!1;function Be(Ae){if(Ae.querySelector(".admin-live-feed-row__swipe-actions"))return;let Fe=Ae.dataset.id,Le=P.find(qe=>qe.id===Fe),Ne=!!(Le&&Le.data&&Le.data.message_id),Oe=document.createElement("div");Oe.className="admin-live-feed-row__swipe-actions",Oe.innerHTML=`
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--mask" data-swipe-act="recall" ${Ne?"":"disabled"}>
          <span class="admin-live-feed-row__swipe-btn-icon">\u25CC</span>${ServerI18n.t("lfRecallBtn")}
        </button>
        <button type="button" class="admin-live-feed-row__swipe-btn admin-live-feed-row__swipe-btn--ban" data-swipe-act="ban">
          <span class="admin-live-feed-row__swipe-btn-icon">\u2298</span>${ServerI18n.t("lfSwipeBan")}
        </button>`,Oe.addEventListener("click",function(qe){let je=qe.target.closest("[data-swipe-act]");if(!je||je.disabled)return;let Re=Ae.dataset.id,Pe=P.find(Ue=>Ue.id===Re);if(!Pe||!Pe.data)return;let Ke=je.dataset.swipeAct;Ke==="ban"?Pe.data.fingerprint&&r("fingerprint",Pe.data.fingerprint,Re):Ke==="recall"&&d(Pe),Ae.classList.remove("is-swiped")}),Ae.appendChild(Oe)}W.addEventListener("touchstart",function(Ae){let Fe=Ae.target.closest(".admin-live-feed-row");Fe&&(Ae.target.closest(".admin-live-feed-row__swipe-actions")||(ce=Fe,xe=!1,V=Ae.touches[0].clientX,X=Ae.touches[0].clientY,ne=0))},{passive:!0}),W.addEventListener("touchmove",function(Ae){if(!ce||xe)return;let Fe=Ae.touches[0],Le=Fe.clientX-V,Ne=Fe.clientY-X;if(Math.abs(Ne)>Math.abs(Le)&&Math.abs(Ne)>12){xe=!0;return}if(ne=Le,Le<-10){Be(ce),ke=ce,ce.classList.add("is-swiping");let Oe=Math.max(-180,Le);ce.style.transform=`translateX(${Oe}px)`}else Le>10&&ce.classList.contains("is-swiped")&&(ce.style.transform="")},{passive:!0}),W.addEventListener("touchend",function(){ce&&(ce.classList.remove("is-swiping"),ce.style.transform="",ne<=-60?ce.classList.add("is-swiped"):ce.classList.remove("is-swiped"),ce=null,ke=null,ne=0)},{passive:!0})}function pe(){return v?Array.from(v.querySelectorAll(".admin-live-feed-row")):[]}function fe(){let W=pe(),V=document.activeElement;for(let X of W)if(X===V||X.contains(V))return X;return null}function Ie(W){let V=pe();if(!V.length)return!1;let X=fe(),ne=X?V.indexOf(X)+W:W>0?0:V.length-1;return ne=Math.max(0,Math.min(V.length-1,ne)),V[ne].focus(),V[ne].scrollIntoView({block:"nearest"}),!0}function ee(W){let V=fe();if(!V)return!1;let X=P.find(ce=>ce.id===V.dataset.id);if(!X)return!1;let ne=W==="keyword"?X.data.text:X.data.fingerprint;return ne?(r(W,ne,X.id),!0):!1}window.AdminLiveFeed={updatePending:$e,getEntries:function(){return P.slice()},isVisible:function(){return!!(v&&v.offsetParent!==null)},isPaused:function(){return x},moveFocus:Ie,blockFocused:ee,togglePause:function(){Q()}},document.addEventListener("admin-panel-rendered",re),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",re):re()})()});var Rt=be(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var u=window.AdminUtils.escapeHtml;document.addEventListener("admin-route-mount",({detail:i})=>{if(i.route!=="system"||i.leaf!=="integrations")return;let d=document.getElementById("settings-grid");d&&!document.getElementById("sec-plugins")&&g(d)});function g(i){let d=`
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
      `;i.insertAdjacentHTML("beforeend",d);let r=document.querySelector("[data-console-filters]");r&&r.addEventListener("click",y=>{let s=y.target.closest("[data-console-filter]");s&&(r.querySelectorAll("[data-console-filter]").forEach(t=>t.classList.toggle("is-active",t===s)),F=s.dataset.consoleFilter,L())}),document.getElementById("pluginsReloadBtn").addEventListener("click",a);let m=document.getElementById("sec-plugins");m.addEventListener("toggle",()=>{m.open&&v()}),k()}let f=0,T=0,F="all",P=[],R=80;function x(i){let d=(i||"INFO").toUpperCase();return d==="ERROR"?"is-error":d==="WARN"?"is-warn":d==="DEBUG"?"is-debug":"is-info"}function D(i){let d=new Date(i*1e3),r=m=>String(m).padStart(2,"0");return`${r(d.getHours())}:${r(d.getMinutes())}:${r(d.getSeconds())}`}function L(){let i=document.getElementById("pluginsConsoleBody");if(!i)return;let d=F==="all"?P:P.filter(r=>(r.level||"INFO").toUpperCase()===F);if(d.length===0){let r=F==="all"?"Console stream becomes live when plugins emit stdout/stderr.":`No ${F} lines yet \xB7 waiting\u2026`;i.innerHTML=`
          <div class="admin-plugins-console-line">
            <span class="ts">\u2014</span>
            <span class="lv is-info">INFO</span>
            <span class="plg">plugin-manager</span>
            <span class="msg">${r}</span>
          </div>`;return}i.innerHTML=d.map(r=>{let m=D(r.ts),y=(r.msg||"").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),s=(r.plugin||"\u2014").replace(/[<>&"]/g,n=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[n]),t=(r.level||"INFO").toUpperCase();return`<div class="admin-plugins-console-line">
          <span class="ts">${m}</span>
          <span class="lv ${x(r.level)}">${t}</span>
          <span class="plg">${s}</span>
          <span class="msg">${y}</span>
        </div>`}).join("")}async function _(){try{let i=await fetch(`/admin/plugins/console?since=${f}`,{credentials:"same-origin"});if(!i.ok)return;let d=await i.json();if(!Array.isArray(d.events)||d.events.length===0)return;for(P.unshift(...d.events);P.length>R;)P.pop();f=d.latest_seq||f,L()}catch{}}function k(){T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById("sec-plugins")},intervalMs:5e3,tick:_}))}async function v(){let i=document.getElementById("pluginsList");if(i)try{let d=await csrfFetch("/admin/plugins/list");if(!d.ok)throw new Error(`HTTP ${d.status}`);let r=await d.json(),m=r.plugins||[];if(B(r.upload_allowed!==!1),m.length===0){i.innerHTML='<div class="admin-plugins-row admin-plugins-empty"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("noPluginsFound")+"</span></div>",S([]);return}i.innerHTML=m.map($).join(""),h(i),S(m)}catch(d){console.error("Failed to load plugins:",d),i.innerHTML='<div class="admin-plugins-row admin-plugins-empty is-error"><span></span><span class="admin-plugins-loading">'+ServerI18n.t("loadPluginsFailed")+"</span></div>"}}function B(i){let d=document.getElementById("pluginsUploadBtn");d&&(d.disabled=!i,d.toggleAttribute("data-upload-disabled",!i),d.textContent=ServerI18n.t(i?"pluginsUploadBtnLabel":"pluginsUploadDisabled"),i?d.removeAttribute("title"):d.title="ALLOW_PLUGIN_UPLOAD")}function S(i){let d=i.length,r=i.filter(n=>n.enabled).length,m=d-r,y=i.map(n=>n.priority).filter(n=>typeof n=="number"),s=y.length?Math.round(y.reduce((n,e)=>n+e,0)/y.length):null,t=(n,e)=>{document.querySelectorAll(`[data-plugins-stat="${n}"]`).forEach(l=>{l.textContent=e})};t("loaded",d),t("running",r),t("paused",m),t("priority",s??"\u2014"),document.querySelectorAll("[data-plugins-count]").forEach(n=>{n.textContent=d})}function $(i){let{name:d,version:r,description:m,priority:y,enabled:s,is_user:t,file:n}=i,e=`plugin-toggle-${d}`,l=E(y),w=o(y),A=j(i),b=t&&n?`<button type="button" class="plugin-uninstall admin-plugins-uninstall"
            data-plugin-filename="${u(n)}"
            data-plugin-name="${u(d)}"
            title="${ServerI18n.t("pluginsRemoveTitleAttr")}"
            aria-label="Uninstall plugin ${u(d)}">\u2298</button>`:"";return`
        <div class="admin-plugins-row" data-plugin="${u(d)}">
          <span class="admin-plugins-dot ${s?"is-running":"is-paused"}" aria-hidden="true"></span>
          <div class="admin-plugins-cell-name">
            <div class="name">${u(d)}</div>
            ${m?`<div class="desc">${u(m)}</div>`:""}
          </div>
          <span class="admin-plugins-ver">${r?"v"+u(r):"\u2014"}</span>
          <span class="admin-ui-pill admin-plugins-pill ${l}">${y??"\u2014"}${w?" \xB7 "+w:""}</span>
          <span class="admin-ui-pill admin-plugins-pill is-lang ${p(A)}">${A}</span>
          <div class="admin-plugins-toggle-cell">
            ${b}
            <label class="admin-plugins-switch" for="${e}">
              <input type="checkbox" id="${e}" role="switch"
                aria-checked="${!!s}" aria-label="Toggle plugin ${u(d)}"
                class="plugin-toggle admin-plugins-switch-input"
                data-plugin-name="${u(d)}"
                ${s?"checked":""} />
              <span class="admin-plugins-switch-track">
                <span class="admin-plugins-switch-thumb"></span>
              </span>
            </label>
          </div>
        </div>
      `}async function M(i,d){if(await window.HudConfirm?.open({icon:"\u2298",titleText:ServerI18n.t("pluginsRemoveModalTitle",{name:i}),subtitle:ServerI18n.t("cfmSubUninstallPlugin"),severity:"danger",bodyText:ServerI18n.t("pluginsRemoveBody",{filename:d}),confirmLabel:ServerI18n.t("pluginsRemoveConfirm")}))try{let m=await csrfFetch("/admin/plugins/uninstall",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:d})}),y=await m.json().catch(()=>({}));if(!m.ok){showToast(y.error||ServerI18n.t("pluginsToastRemoveFailed",{status:m.status}),!1);return}showToast(ServerI18n.t("pluginsToastRemoved",{name:i}),!0),await v()}catch(m){showToast(ServerI18n.t("pluginsToastNetError",{msg:m.message||""}),!1)}}function j(i){let d=i.file||i.path||i.source||"";if(typeof d=="string"){if(d.endsWith(".py"))return"PY";if(d.endsWith(".js"))return"JS"}return(i.language||"PY").toUpperCase()}function E(i){return i==null?"is-muted":i<=10?"is-danger":i<=50?"is-warn":"is-cyan"}function p(i){return i==="JS"?"is-cyan":i==="PY"?"is-warn":"is-muted"}function o(i){return i==null?"":i<=10?"CRITICAL":i<=50?"HIGH":"NORMAL"}function h(i){i.querySelectorAll(".plugin-toggle").forEach(d=>{d.addEventListener("change",async function(){let r=this.dataset.pluginName,m=this.checked;await c(r,m,this)})}),i.querySelectorAll(".plugin-uninstall").forEach(d=>{d.addEventListener("click",function(){M(this.dataset.pluginName,this.dataset.pluginFilename)})})}async function c(i,d,r){let m=d?"/admin/plugins/enable":"/admin/plugins/disable";try{let y=await csrfFetch(m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})});if(!y.ok){let s=await y.json().catch(()=>({}));throw new Error(s.error||`HTTP ${y.status}`)}showToast(d?ServerI18n.t("pluginEnabled").replace("{name}",i):ServerI18n.t("pluginDisabled").replace("{name}",i),!0)}catch(y){console.error(`Failed to ${d?"enable":"disable"} plugin:`,y),showToast(y.message||ServerI18n.t("operationFailed"),!1),r&&(r.checked=!d)}}async function a(){let i=document.getElementById("pluginsReloadBtn");i&&(i.disabled=!0);try{let d=await csrfFetch("/admin/plugins/reload",{method:"POST"});if(!d.ok){let r=await d.json().catch(()=>({}));throw new Error(r.error||`HTTP ${d.status}`)}showToast(ServerI18n.t("pluginsReloaded"),!0),await v()}catch(d){console.error("Failed to reload plugins:",d),showToast(d.message||ServerI18n.t("reloadFailed"),!1)}finally{i&&(i.disabled=!1)}}})})()});var Ot=be(()=>{(function(){"use strict";let u=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},g={"messages.read":"pluginsUploadPermMessagesRead","messages.block":"pluginsUploadPermMessagesBlock","filters.add":"pluginsUploadPermFiltersAdd","session.read":"pluginsUploadPermSessionRead","overlay.write":"pluginsUploadPermOverlayWrite"},f=null,T=null;function F(){return f||(f=document.createElement("div"),f.className="admin-pu-backdrop",f.hidden=!0,f.innerHTML=`
      <div class="admin-pu-modal" role="dialog" aria-label="${ServerI18n.t("pluginsUploadTitle")}">
        <header class="admin-pu-head">
          <span class="admin-ui-monolabel" style="color: var(--color-ink-accent)">${ServerI18n.t("pluginsUploadTitle")}</span>
          <button type="button" class="admin-pu-close" aria-label="${ServerI18n.t("pluginsUploadCloseAriaLabel")}" data-pu-close>${window.AdminUtils.closeIcon}</button>
        </header>
        <nav class="admin-pu-steps" data-pu-steps aria-label="${ServerI18n.t("pluginsUploadProgressAriaLabel")}"></nav>
        <div class="admin-pu-body" data-pu-body></div>
      </div>`,document.body.appendChild(f),f.addEventListener("click",a=>{(a.target.matches("[data-pu-close]")||a.target===f)&&c()}),f)}function P(a){return[ServerI18n.t("pluginsUploadStepPick"),ServerI18n.t("pluginsUploadStepValidate"),ServerI18n.t("pluginsUploadStepConfirm"),ServerI18n.t("pluginsUploadStepInstall")].map((d,r)=>{let m=r+1,y=m<a,t=y?"is-done":m===a?"is-active":"";return(r>0?`<span class="admin-pu-step-line ${y?"is-done":""}"></span>`:"")+`<div class="admin-pu-step ${t}">
          <span class="circle">${y?"\u2713":m}</span>
          <span class="label">${d}</span>
        </div>`}).join("")}function R(a,i){T.step=a;let d=f.querySelector("[data-pu-steps]");d&&(d.innerHTML=P(a));let r=f.querySelector("[data-pu-body]");r&&(r.innerHTML=i)}function x(a){let i=a==="error-type"?ServerI18n.t("pluginsUploadErrorType"):a==="error-size"?ServerI18n.t("pluginsUploadErrorSize"):a==="error-multi"?ServerI18n.t("pluginsUploadErrorMulti"):a==="dragover"?ServerI18n.t("pluginsUploadDragoverMsg"):ServerI18n.t("pluginsUploadDropzoneMsg"),d=(a||"").startsWith("error")?"\u2715":a==="dragover"?"\u2193":"\u2191";return`
      <div class="admin-pu-step1">
        <div class="admin-pu-dropzone ${(a||"").startsWith("error")?"is-error":a==="dragover"?"is-over":""}" data-pu-dropzone>
          <div class="admin-pu-dropzone-icon">${d}</div>
          <div class="admin-pu-dropzone-msg">${u(i)}</div>
          <div class="admin-pu-dropzone-hint">${ServerI18n.t("pluginsUploadDropzoneHint")}</div>
          <input type="file" accept=".py" data-pu-file hidden />
        </div>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-close>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-primary admin-pu-btn" data-pu-browse>${ServerI18n.t("pluginsUploadBrowseFile")}</button>
        </footer>
      </div>`}function D(){let a=f.querySelector("[data-pu-dropzone]"),i=f.querySelector("[data-pu-file]"),d=f.querySelector("[data-pu-browse]");d&&d.addEventListener("click",()=>i&&i.click()),i&&i.addEventListener("change",()=>{i.files&&i.files[0]&&L(i.files[0])}),a&&(a.addEventListener("click",()=>i&&i.click()),a.addEventListener("dragover",r=>{r.preventDefault(),a.classList.add("is-over")}),a.addEventListener("dragleave",()=>a.classList.remove("is-over")),a.addEventListener("drop",r=>{r.preventDefault(),a.classList.remove("is-over");let m=r.dataTransfer&&r.dataTransfer.files;if(!(!m||m.length===0)){if(m.length>1){R(1,x("error-multi")),D();return}L(m[0])}}))}function L(a){if(!a.name.match(/\.py$/i)){R(1,x("error-type")),D();return}if(a.size>256*1024){R(1,x("error-size")),D();return}T.file=a,R(2,_(a.name)),k(a)}function _(a){return`
      <div class="admin-pu-step2-loading">
        <div class="admin-pu-spinner"></div>
        <div class="admin-pu-loading-msg">${ServerI18n.t("pluginsUploadAnalyzing")}</div>
        <div class="admin-pu-loading-hint">${u(a)}</div>
      </div>`}async function k(a){try{let i=new FormData;i.append("file",a);let d=await window.csrfFetch("/admin/plugins/upload?dry_run=true",{method:"POST",body:i}),r=await d.json().catch(()=>({}));if(!d.ok&&!r.validation){window.showToast?.(r.error||ServerI18n.t("pluginsUploadToastUploadFailed",{status:d.status}),!1),R(1,x()),D();return}T.manifest=r.manifest||{},T.validation=r.validation||{},T.filename=r.filename||a.name,v(T)}catch(i){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:i.message||""}),!1),R(1,x()),D()}}function v(a){let i=a.manifest||{},d=a.validation||{},r="";if(!d.syntax_ok)r=B(d.syntax_err,a);else if(Object.keys(i).length===0)r=S(a);else{let m=(d.deps||[]).some(y=>y.status==="missing");r=j(i,d,a,m)}R(2,`<div class="admin-pu-step2">${r}</div>`),E()}function B(a,i){let d=a&&a.line?a.line:"?",r=a&&a.msg?a.msg:"syntax error";return`
      <div class="admin-pu-syntax-card">
        <div class="admin-pu-syntax-head">
          <span class="dot"></span>
          <span>SyntaxError \xB7 Line ${d}</span>
        </div>
        <pre class="admin-pu-syntax-body">${u(`>>> ${i.filename}
${r}`)}</pre>
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="admin-ui-action admin-pu-btn" disabled>${ServerI18n.t("pluginsUploadCannotContinue")}</button>
      </footer>`}function S(a){return`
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
      </footer>`}function $(a){return a==null?"is-muted":a<=10?"is-danger":a<=50?"is-warn":"is-cyan"}function M(a){if(a==null)return'<span class="admin-ui-pill admin-pu-pill is-muted">\u2014</span>';let i=$(a),d=a<=10?"CRITICAL":a<=50?"HIGH":"NORMAL";return`<span class="admin-ui-pill admin-pu-pill ${i}">${a} \xB7 ${d}</span>`}function j(a,i,d,r){let m=a.name||d.filename.replace(/\.(py|js)$/i,""),y=a.version?`v${u(a.version)}`:"\u2014",s=a.author?`@${u(a.author.replace(/^@/,""))}`:"\u2014",t=a.description||ServerI18n.t("pluginsUploadNoDescription"),n="PY",e="is-warn",l=Array.isArray(a.permissions)?a.permissions:[],w=Object.keys(g).map(Q=>{let U=l.includes(Q);return`
        <div class="admin-pu-perm-row ${U?"is-req":"is-not"}">
          <span class="dot">${U?"\u25CF":"\u25CB"}</span>
          <span class="key">${u(Q)}</span>
          <span class="label">${u(ServerI18n.t(g[Q]))}</span>
        </div>`}).join(""),A=i.deps||[],b=A.map(Q=>{let U=Q.status==="ok"?"is-ok":Q.status==="warn"?"is-warn":"is-err",z=Q.status==="ok"?"\u2713":Q.status==="warn"?"\u26A0":"\u2717";return`
        <div class="admin-pu-dep-row ${U}">
          <span class="dot">${z}</span>
          <span class="name">${u(Q.name)}</span>
          <span class="note">${u(Q.note||"")}</span>
        </div>`}).join(""),C=i.duplicate_name?`
      <div class="admin-pu-dup-banner">
        ${ServerI18n.t("pluginsUploadDupWarning",{name:`<span class="mono">${u(m)}</span>`})}
      </div>`:"",O=A.length===0?"":`
      <section class="admin-pu-section">
        <span class="admin-ui-monolabel">${ServerI18n.t("mlDependencies")}</span>
        <div class="admin-pu-dep-list">${b}</div>
      </section>`;return`
      ${C}
      <div class="admin-pu-manifest-card">
        <div class="admin-pu-manifest-head">
          <span class="name">${u(m)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${y}</span>
          <span class="author">${s}</span>
          <span class="admin-ui-pill admin-pu-pill ${e}" style="margin-left:auto">${n}</span>
        </div>
        <div class="admin-pu-manifest-desc">${u(t)}</div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPriority")}</span>
          ${M(a.priority)}
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("mlPermissions")}</span>
          <div class="admin-pu-perm-list">${w}</div>
        </section>
        ${O}
      </div>
      <footer class="admin-pu-foot">
        <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("pluginsUploadReselect")}</button>
        <button type="button" class="${r?"admin-ui-action admin-pu-btn":"admin-ui-action is-warn admin-pu-btn"}" ${r?"disabled":""} data-pu-confirm>${r?ServerI18n.t("pluginsUploadFixDeps"):ServerI18n.t("pluginsUploadContinueInstall")}</button>
      </footer>`}function E(){let a=f.querySelector("[data-pu-back]");a&&a.addEventListener("click",()=>{T.file=null,T.manifest=null,T.validation=null,R(1,x()),D()});let i=f.querySelector("[data-pu-confirm]");i&&i.addEventListener("click",()=>p());let d=f.querySelector("[data-pu-no-manifest-ack]");d&&i&&d.addEventListener("change",()=>{i.disabled=!d.checked})}function p(){let a=T.manifest||{},i=a.name||(T.filename||"").replace(/\.(py|js)$/i,""),d=a.version?`v${u(a.version)}`:"\u2014",r=Array.isArray(a.permissions)?a.permissions:[],m=r.length===0?`<div class="admin-pu-confirm-empty">${ServerI18n.t("pluginsUploadNoPermsDeclared")}</div>`:r.map(t=>`<div class="admin-pu-confirm-perm">\u25CF <span class="mono">${u(t)}</span></div>`).join("");R(3,`
      <div class="admin-pu-confirm">
        <div class="admin-pu-confirm-icon">\u26A0</div>
        <div class="admin-pu-confirm-title">${ServerI18n.t("pluginsUploadConfirmTitle")}</div>
        <div class="admin-pu-confirm-hint">${ServerI18n.t("pluginsUploadConfirmHint")}</div>
        <div class="admin-pu-confirm-target">
          <span class="name">${u(i)}</span>
          <span class="admin-ui-pill admin-pu-pill is-cyan">${d}</span>
        </div>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadWillAccess")}</span>
          <div class="admin-pu-confirm-perms">${m}</div>
        </section>
        <section class="admin-pu-section">
          <span class="admin-ui-monolabel">${ServerI18n.t("pluginsUploadInstallSteps")}</span>
          <ol class="admin-pu-confirm-steps">
            <li>${ServerI18n.t("pluginsUploadStepWrite",{path:`server/user_plugins/${u(T.filename||"")}`})}</li>
            <li>${ServerI18n.t("pluginsUploadStepHotReload")}</li>
            <li>${ServerI18n.t("pluginsUploadStepDefaultEnable",{priority:a.priority!=null?a.priority:100})}</li>
          </ol>
        </section>
        <footer class="admin-pu-foot">
          <button type="button" class="admin-ui-action admin-pu-btn" data-pu-back>${ServerI18n.t("cancel")}</button>
          <button type="button" class="admin-ui-action is-warn admin-pu-btn" data-pu-install>${ServerI18n.t("pluginsUploadConfirmInstall")}</button>
        </footer>
      </div>`);let y=f.querySelector("[data-pu-install]");y&&y.addEventListener("click",o);let s=f.querySelector("[data-pu-back]");s&&s.addEventListener("click",()=>v(T))}async function o(){R(4,`
      <div class="admin-pu-installing">
        <div class="admin-pu-spinner is-large"></div>
        <div class="admin-pu-installing-title">${ServerI18n.t("pluginsUploadInstalling")}</div>
        <div class="admin-pu-installing-progress" data-pu-progress>${ServerI18n.t("pluginsUploadProgressSteps")}</div>
        <div class="admin-pu-installing-hint">${ServerI18n.t("pluginsUploadDontClose")}</div>
      </div>`);try{let a=new FormData;a.append("file",T.file);let i=await window.csrfFetch("/admin/plugins/upload",{method:"POST",body:a}),d=await i.json().catch(()=>({}));if(!i.ok){window.showToast?.(d.error||ServerI18n.t("pluginsUploadToastInstallFailed",{status:i.status}),!1),v(T);return}window.showToast?.(ServerI18n.t("pluginsUploadToastInstalled",{name:d.name||T.filename}),!0),c();let r=document.getElementById("pluginsReloadBtn");r&&r.click()}catch(a){window.showToast?.(ServerI18n.t("pluginsUploadToastNetworkError",{msg:a.message||""}),!1),v(T)}}function h(){F(),T={step:1,file:null,manifest:null,validation:null,filename:null},R(1,x()),D(),f.hidden=!1,document.body.classList.add("admin-pu-open")}function c(){f&&(f.hidden=!0,document.body.classList.remove("admin-pu-open"),T=null)}window.AdminPluginUpload={open:h,close:c},document.addEventListener("click",a=>{let i=a.target.closest("#pluginsUploadBtn");i&&!i.disabled&&(a.preventDefault(),h())})})()});var qt=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;let g="sec-webhooks",f=12e3,T=[{slug:"on_danmu",labelKey:"webhooksEvtOnDanmu"},{slug:"on_danmu_blocked",labelKey:"webhooksEvtOnDanmuBlocked"},{slug:"on_poll_create",labelKey:"webhooksEvtOnPollCreate"},{slug:"on_poll_vote",labelKey:"webhooksEvtOnPollVote"},{slug:"on_poll_end",labelKey:"webhooksEvtOnPollEnd"},{slug:"on_session_start",labelKey:"webhooksEvtOnSessionStart"},{slug:"on_session_end",labelKey:"webhooksEvtOnSessionEnd"},{slug:"on_overlay_clear",labelKey:"webhooksEvtOnOverlayClear"},{slug:"on_audit_alert",labelKey:"webhooksEvtOnAuditAlert"},{slug:"on_plugin_change",labelKey:"webhooksEvtOnPluginChange"}];function F(m,y){return m?m.length>y?m.slice(0,y)+"\u2026":m:""}function P(m){if(!m)return"\u2014";try{let y=new Date(m),s=Math.max(0,(Date.now()-y.getTime())/1e3);return s<60?ServerI18n.t("webhooksTimeAgoSeconds",{n:Math.floor(s)}):s<3600?ServerI18n.t("webhooksTimeAgoMinutes",{n:Math.floor(s/60)}):s<86400?ServerI18n.t("webhooksTimeAgoHours",{n:Math.floor(s/3600)}):ServerI18n.t("webhooksTimeAgoDays",{n:Math.floor(s/86400)})}catch{return"\u2014"}}function R(m){if(!m)return"\u2014";try{return new URL(m).hostname}catch{return F(m,30)}}function x(m){return m==="active"?"is-success":m==="degraded"?"is-warn":"is-muted"}let D={hooks:[],deliveries:[],stats:null,selectedHookId:null,deliveryFilter:"all",pollTimer:0,eventCatalog:T,eventCatalogLoaded:!1};function L(){let m=document.getElementById("settings-grid");!m||document.getElementById(g)||(m.insertAdjacentHTML("beforeend",`
      <details id="${g}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `),_())}function _(){let m=document.getElementById(g);if(!m)return;let y=document.getElementById("wh-register-form");y&&y.addEventListener("submit",async s=>{s.preventDefault();let t=document.getElementById("wh-url").value.trim();if(!t)return;let n=Array.from(y.querySelectorAll('input[name="wh-event"]:checked')).map(A=>A.value);if(n.length===0){showToast(ServerI18n.t("selectAtLeastOneEvent"),!1);return}let e=document.getElementById("wh-format").value,l=document.getElementById("wh-secret").value.trim(),w={url:t,events:n,format:e};l&&(w.secret=l);try{let A=await csrfFetch("/admin/webhooks/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(w)}),b=await A.json();A.ok&&b.hook_id?(showToast(ServerI18n.t("webhookRegistered")),y.reset(),M(),y.hidden=!0,await k()):showToast(b.error||ServerI18n.t("registrationFailed"),!1)}catch(A){console.error("Webhook register error:",A),showToast(ServerI18n.t("registrationFailed"),!1)}}),m.addEventListener("click",s=>{if(s.target.closest("[data-wh-action='show-add']")){y&&(y.hidden=!1);return}if(s.target.closest("[data-wh-action='hide-add']")){y&&(y.hidden=!0);return}let e=s.target.closest("[data-wh-log-filter]");if(e){D.deliveryFilter=e.dataset.whLogFilter,m.querySelectorAll("[data-wh-log-filter]").forEach(U=>{U.classList.toggle("is-active",U.dataset.whLogFilter===D.deliveryFilter)}),h();return}let l=s.target.closest("[data-wh-action='test']");if(l){s.stopPropagation(),i(l.dataset.whHookId);return}let w=s.target.closest("[data-wh-action='settings']");if(w){s.stopPropagation(),c(w.dataset.whHookId);return}if(s.target.closest("[data-wh-action='close-detail']")){D.selectedHookId=null,a(),p();return}let b=s.target.closest("[data-wh-action='detail-ping']");if(b){i(b.dataset.whHookId);return}let C=s.target.closest("[data-wh-action='detail-toggle']");if(C){d(C.dataset.whHookId,C.dataset.whNextEnabled==="1");return}let O=s.target.closest("[data-wh-action='detail-delete']");if(O){r(O.dataset.whHookId);return}let Q=s.target.closest("[data-wh-hook-row]");if(Q&&!s.target.closest("button")){c(Q.dataset.whHookId);return}}),D.stopPoll||(D.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(g)},intervalMs:f,tick:k}))}async function k(){await S(),await Promise.all([v(),B()]),j(),p(),h(),a()}async function v(){try{let y=await(await csrfFetch("/admin/webhooks/list")).json();D.hooks=Array.isArray(y.webhooks)?y.webhooks:[]}catch{D.hooks=[]}}async function B(){try{let m=await fetch("/admin/webhooks/deliveries?limit=50",{credentials:"same-origin"});if(!m.ok)return;let y=await m.json();D.deliveries=Array.isArray(y.deliveries)?y.deliveries:[],D.stats=y.stats||null}catch{}}async function S(){if(!D.eventCatalogLoaded)try{let m=await fetch("/admin/webhooks/events",{credentials:"same-origin"});if(m.ok){let y=await m.json(),s=Array.isArray(y.events)?y.events:[];s.length&&(D.eventCatalog=s)}}catch{}finally{D.eventCatalogLoaded=!0,M()}}function $(m){let y=m&&m.slug?String(m.slug):"";if(m&&m.labelKey){let l=ServerI18n.t(m.labelKey);return{slug:y,label:l?l+" \xB7 "+y:y,title:l}}let s=m&&m.zh?String(m.zh):"",t=m&&m.en?String(m.en):"",n=window.ServerI18n&&ServerI18n.currentLang||"zh",e=(m&&m[n]?String(m[n]):"")||t||s;return{slug:y,label:e?e+" \xB7 "+y:y,title:s&&t?s+" \xB7 "+t:s||t}}function M(){let m=document.querySelector("[data-wh-register-events]");m&&(m.innerHTML=D.eventCatalog.map(function(y){let s=$(y);if(!s.slug)return"";let t=s.slug==="on_danmu"?" checked":"";return'<label title="'+u(s.title)+'"><input type="checkbox" name="wh-event" value="'+u(s.slug)+'"'+t+" /> "+u(s.label)+"</label>"}).join(""))}function j(){let m=document.querySelector("[data-wh-stats]");if(!m)return;let y=D.stats||{endpoints_enabled:0,endpoints_total:0,deliveries_24h:0,failed_pending_retry:0,dropped_24h:0};m.innerHTML=`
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
        <div class="k">${ServerI18n.t("webhooksStatDroppedLabel",{n:E()})}</div>
        <div class="v" style="color:${y.dropped_24h>0?"var(--hud-crimson)":"var(--color-text-secondary)"}">${y.dropped_24h}</div>
      </div>`}function E(){return D.hooks.length&&D.hooks[0].retry_count||3}function p(){let m=document.getElementById("wh-list"),y=document.querySelector("[data-wh-count]");if(m){if(y&&(y.textContent=String(D.hooks.length)),D.hooks.length===0){m.innerHTML="";let s=window.AdminEmpty.renderCustom({icon:"\u21CC",title:ServerI18n.t("webhooksEmptyTitle"),desc:ServerI18n.t("webhooksEmptyDesc"),actionLabel:ServerI18n.t("webhooksEmptyActionLabel"),action:()=>{let t=document.getElementById("wh-register-form");t&&(t.hidden=!1),document.getElementById("wh-url")?.focus()}});s.dataset.emptyKind="webhooks",m.appendChild(s);return}m.innerHTML=D.hooks.map(o).join("")}}function o(m){let y=u(m.id||""),s=Number(m.success_count)||0,t=Number(m.fail_count)||0,n=s+t,e=n>0?Math.round(s/n*1e3)/10:100,l=m.enabled!==!1,w=Number(m.last_status)||null,A=l?w&&w>=400||m.last_error?"degraded":"active":"paused",b=A==="active"?"var(--hud-lime)":A==="degraded"?"var(--hud-amber)":"var(--color-text-secondary)",C=A==="active"?"ACTIVE":A==="degraded"?"DEGRADED":"PAUSED",O=D.selectedHookId===m.id?" is-selected":"",Q=x(A),U=(m.events||[]).map(function(I){return'<span class="admin-ui-pill admin-wh-evt-chip">'+u(I)+"</span>"}).join(""),z=m.last_error?'<div class="admin-wh-card-warn">\u26A0 '+u(F(m.last_error,90))+"</div>":"";return`
      <article class="admin-wh-card${O}" data-wh-hook-row data-wh-hook-id="${y}">
        <div class="admin-wh-card-head">
          <span class="dot" style="background:${b};box-shadow:${l?"0 0 6px "+b:"none"}"></span>
          <span class="name">${u(R(m.url))}</span>
          <span class="admin-ui-pill admin-wh-status-pill ${Q}">${C}</span>
          <span class="last">last \xB7 ${u(P(m.last_delivery_at))}</span>
        </div>
        <div class="admin-wh-card-url">${u(m.url)}</div>
        <div class="admin-wh-card-events">${U}</div>
        ${z}
        <div class="admin-wh-card-foot">
          <div class="admin-wh-card-rate">
            <span class="lbl">${ServerI18n.t("whSuccessRate")}</span>
            <div class="bar"><div class="fill" style="width:${e}%;background:${b}"></div></div>
            <span class="pct" style="color:${b}">${e}%</span>
          </div>
          <span class="counter ok">\u2713 ${s.toLocaleString()}</span>
          <span class="counter ${t>0?"fail":"fail-zero"}">\u2717 ${t}</span>
          <button type="button" class="admin-ui-action admin-wh-card-btn" data-wh-action="test" data-wh-hook-id="${y}">${ServerI18n.t("webhooksCardTestBtn")}</button>
          <button type="button" class="admin-ui-action is-primary admin-wh-card-btn" data-wh-action="settings" data-wh-hook-id="${y}">${ServerI18n.t("webhooksCardSettingsBtn")}</button>
        </div>
      </article>`}function h(){let m=document.getElementById("wh-log-list");if(!m)return;let y=D.deliveries.filter(function(s){return D.deliveryFilter==="all"?!0:D.deliveryFilter==="failed"?!s.ok:D.deliveryFilter==="2xx"?s.code&&s.code>=200&&s.code<300:D.deliveryFilter==="5xx"?s.code&&s.code>=500:!0});if(y.length===0){m.innerHTML=`<div class="admin-wh-empty">${ServerI18n.t("webhooksLogEmpty")}</div>`;return}m.innerHTML=y.map(function(s){let t=s.ts?new Date(s.ts).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014",n=s.code?String(s.code):"\u2014",e=s.ok?"var(--hud-lime)":"var(--hud-crimson)",l=s.duration_ms?s.duration_ms>=1e3?(s.duration_ms/1e3).toFixed(1)+"s":s.duration_ms+"ms":"\u2014",w=s.ok?"var(--color-text-strong)":"var(--hud-amber)",A=u(R(s.hook_url||"")),b=(s.retries||0)===0?"\u2014":"\xD7"+s.retries,C=(s.retries||0)>0?"var(--hud-amber)":"var(--color-text-muted)";return`
        <div class="admin-wh-log-row${s.dropped?" is-dropped":""}">
          <span class="time">${u(t)}</span>
          <span class="code" style="color:${e};border-color:${e}55;background:${e}15;">${n}</span>
          <span class="dur" style="color:${w}">${u(l)}</span>
          <span class="ep">${A}</span>
          <span class="evt">${u(s.event||"")}</span>
          <span class="retry" style="color:${C}">${b}</span>
        </div>`}).join("")}function c(m){D.selectedHookId=m,p(),a()}function a(){let m=document.querySelector("[data-wh-detail]");if(!m)return;let y=D.hooks.find(function(A){return A.id===D.selectedHookId});if(!y){m.hidden=!0,m.innerHTML="";return}m.hidden=!1;let s=y.enabled!==!1,t=Number(y.last_status)||null,n=s?t&&t>=400||y.last_error?"var(--hud-amber)":"var(--hud-lime)":"var(--color-text-secondary)",e=new Set(y.events||[]),l=D.eventCatalog.map(function(A){let b=$(A),C=e.has(b.slug);return'<label class="admin-ui-chip admin-wh-detail-evt '+(C?"is-active is-on":"")+'" title="'+u(b.title)+'"><span aria-hidden="true">'+(C?"\u2713":"\u25CB")+"</span><span>"+u(b.label)+"</span></label>"}).join(""),w={event:y.events&&y.events[0]||"on_danmu",ts:Math.floor(Date.now()/1e3),hook_id:y.id,data:{text:ServerI18n.t("webhooksSamplePayloadText"),color:"#ffffff",size:50}};m.innerHTML='<div class="admin-wh-detail-head"><span class="dot" style="background:'+n+";box-shadow:0 0 6px "+n+'"></span><span class="name">'+u(R(y.url))+'</span><span class="admin-ui-spacer" aria-hidden="true"></span><button type="button" class="admin-ui-action admin-wh-detail-close" data-wh-action="close-detail" aria-label="'+ServerI18n.t("webhooksCloseAriaLabel")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("webhooksEventSubscriptionsLabel")+'</div><div class="admin-wh-detail-events">'+l+'</div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whRetryPolicy")+'</div><div class="admin-wh-detail-policy"><div><span class="k">Max retries</span><span class="v">'+(y.retry_count!=null?y.retry_count:3)+'</span></div><div><span class="k">Backoff</span><span class="v">exponential \xB7 1s \u2192 2s \u2192 4s</span></div><div><span class="k">Timeout</span><span class="v">5,000 ms</span></div><div><span class="k">HMAC sign</span><span class="v" style="color: var(--color-ink-success)">'+(y.secret?"SHA-256 \xB7 X-Webhook-Signature":ServerI18n.t("webhooksSecretNotSet"))+'</span></div></div><div class="admin-ui-monolabel admin-wh-detail-label">'+ServerI18n.t("whPayloadSample")+'</div><pre class="admin-wh-detail-payload">'+u(JSON.stringify(w,null,2))+'</pre><div class="admin-wh-detail-actions"><button type="button" class="admin-ui-action is-primary admin-wh-detail-action" data-wh-action="detail-ping" data-wh-hook-id="'+u(y.id)+'">'+ServerI18n.t("webhooksDetailPingBtn")+'</button><button type="button" class="admin-ui-action is-warn admin-wh-detail-action" data-wh-action="detail-toggle" data-wh-hook-id="'+u(y.id)+'" data-wh-next-enabled="'+(s?"0":"1")+'">'+(s?ServerI18n.t("webhooksDetailPauseBtn"):ServerI18n.t("webhooksDetailEnableBtn"))+'</button><button type="button" class="admin-ui-action is-danger admin-wh-detail-action" data-wh-action="detail-delete" data-wh-hook-id="'+u(y.id)+'">'+ServerI18n.t("webhooksDetailDeleteBtn")+"</button></div>"}async function i(m){if(m)try{let y=await csrfFetch("/admin/webhooks/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:m})}),s=await y.json();y.ok?showToast(ServerI18n.t("testPayloadSent")):showToast(s.error||ServerI18n.t("testFailed"),!1),setTimeout(k,1500)}catch(y){console.error("Webhook test error:",y),showToast(ServerI18n.t("testFailed"),!1)}}async function d(m,y){if(m)try{let s=await csrfFetch("/admin/webhooks/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:m,enabled:y})}),t=await s.json();if(!s.ok){showToast(t.error||ServerI18n.t("webhooksToggleFailed"),!1);return}let n=D.hooks.find(function(e){return e.id===m});n&&(n.enabled=t.enabled),showToast(t.enabled?ServerI18n.t("webhooksEnabledToast"):ServerI18n.t("webhooksPausedToast")),j(),p(),a()}catch(s){console.error("Webhook toggle error:",s),showToast(ServerI18n.t("webhooksToggleFailed"),!1)}}async function r(m){if(!(!m||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("webhooksDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteWebhook"),severity:"danger",body:ServerI18n.t("deleteWebhookConfirm"),confirmLabel:ServerI18n.t("webhooksConfirmDeleteLabel")})))try{let s=await csrfFetch("/admin/webhooks/unregister",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({hook_id:m})}),t=await s.json();s.ok?(showToast(ServerI18n.t("webhookDeleted")),D.selectedHookId===m&&(D.selectedHookId=null),k()):showToast(t.error||ServerI18n.t("deleteFailed"),!1)}catch(s){console.error("Webhook delete error:",s),showToast(ServerI18n.t("deleteFailed"),!1)}}document.addEventListener("admin-route-mount",({detail:m})=>{m.route==="system"&&m.leaf==="integrations"&&L()})})()});var Ht=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;let g="sec-sounds",f=null,T=[],F=[];async function P(){try{let o=await window.csrfFetch("/admin/sounds/list",{method:"GET"});if(!o.ok)throw new Error(await o.text());let h=await o.json();T=h.sounds||[],F=h.rules||[],window.AdminTabs?.setTabCount?.("assets","sounds",T.length||"")}catch(o){console.error("Failed to fetch sounds:",o),window.showToast(ServerI18n.t("loadSoundsFailed"),!1),T=[],F=[]}}async function R(o,h){let c=new FormData;c.append("file",o),c.append("name",h);let a=await window.csrfFetch("/admin/sounds/upload",{method:"POST",body:c}),i=await a.json();if(!a.ok)throw new Error(i.error||"Upload failed");return i}async function x(o){let h=await window.csrfFetch("/admin/sounds/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:o})}),c=await h.json();if(!h.ok)throw new Error(c.error||"Delete failed");return c}async function D(o){let h=await window.csrfFetch("/admin/sounds/rules/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)}),c=await h.json();if(!h.ok)throw new Error(c.error||"Failed to add rule");return c}async function L(o){let h=await window.csrfFetch("/admin/sounds/rules/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:o})}),c=await h.json();if(!h.ok)throw new Error(c.error||"Failed to delete rule");return c}function _(){let o=document.getElementById("soundsList");if(o){if(T.length===0){o.innerHTML="";var h=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundsUploaded"),desc:ServerI18n.t("soundsEmptyDesc")});h.dataset.emptyKind="sounds",h.style.gridColumn="1 / -1",o.appendChild(h);return}o.innerHTML=T.map(function(a){var i=u(a.name),d=Math.round((a.volume!=null?a.volume:1)*100);return'<div class="admin-sounds-tile" data-sound-name="'+u(a.name)+'"><div class="name" title="'+i+'">'+i+'</div><div class="admin-sounds-tile-volume" style="display:flex;align-items:center;gap:6px;margin-top:6px"><span class="admin-ui-monolabel" style="font-size:11px">'+ServerI18n.t("mlVolume")+'</span><input type="range" class="sound-volume-slider" data-name="'+u(a.name)+'" min="0" max="100" step="1" value="'+d+'" style="flex:1;min-width:80px;max-width:120px;accent-color:var(--color-primary)" /><span class="admin-ui-monolabel sound-volume-label" data-name="'+u(a.name)+'" style="min-width:32px;text-align:right">'+d+'%</span></div><div class="actions" style="margin-top:6px"><button type="button" class="admin-ui-chip is-active sound-play-btn" data-name="'+u(a.name)+'">'+u(ServerI18n.t("previewBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sound-delete-btn" data-name="'+u(a.name)+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}).join(""),o.querySelectorAll(".sound-play-btn").forEach(function(a){a.addEventListener("click",function(){var i=a.dataset.name,d=T.find(function(r){return r.name===i});d&&(f&&(f.pause(),f=null),f=new Audio(d.url),f.volume=.5,f.play().catch(function(r){console.warn("Audio preview failed:",r)}))})}),o.querySelectorAll(".sound-delete-btn").forEach(function(a){a.addEventListener("click",async function(){var i=a.dataset.name;if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("soundsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSound"),severity:"danger",bodyText:ServerI18n.t("deleteSoundConfirm").replace("{name}",i),confirmLabel:ServerI18n.t("soundsDeleteConfirm")}))try{await x(i),window.showToast(ServerI18n.t("soundDeleted").replace("{name}",i),!0),await P(),_(),v()}catch(r){window.showToast(r.message,!1)}})});var c={};o.querySelectorAll(".sound-volume-slider").forEach(function(a){var i=a.dataset.name,d=o.querySelector('.sound-volume-label[data-name="'+CSS.escape(i)+'"]');a.addEventListener("input",function(){d&&(d.textContent=a.value+"%"),clearTimeout(c[i]),c[i]=setTimeout(function(){k(i,Number(a.value)/100)},300)}),a.addEventListener("change",function(){clearTimeout(c[i]),k(i,Number(a.value)/100)})})}}async function k(o,h){try{var c=await window.csrfFetch("/admin/sounds/"+encodeURIComponent(o)+"/volume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({volume:h})}),a=await c.json();if(!c.ok){window.showToast(a.error||"Volume update failed",!1);return}var i=T.find(function(d){return d.name===o});i&&(i.volume=h),window.showToast(ServerI18n.t("soundsToastVolumeSaved",{pct:Math.round(h*100)}),!0)}catch(d){console.warn("[admin-sounds] volume save failed:",d),window.showToast("Network error",!1)}}function v(){let o=document.getElementById("ruleSoundName");if(!o)return;let h=o.value;if(o.innerHTML="",T.length===0){let c=document.createElement("option");c.value="",c.textContent=ServerI18n.t("noSoundsAvailable"),c.disabled=!0,o.appendChild(c);return}T.forEach(c=>{let a=document.createElement("option");a.value=c.name,a.textContent=c.name,o.appendChild(a)}),h&&[...o.options].some(c=>c.value===h)&&(o.value=h)}function B(){let o=document.getElementById("rulesList");if(o){if(F.length===0){o.innerHTML="";var h=window.AdminEmpty.renderCustom({icon:"\u266A",title:ServerI18n.t("noSoundRules"),desc:ServerI18n.t("soundsRulesEmptyDesc")});h.dataset.emptyKind="sound-rules",o.appendChild(h);return}o.innerHTML=F.map(function(c){var a=c.trigger_type==="all"?ServerI18n.t("triggerAllMessages"):c.trigger_type==="keyword"?ServerI18n.t("triggerKeywordPrefix").replace("{value}",c.trigger_value):ServerI18n.t("triggerEffectPrefix").replace("{value}",c.trigger_value),i=Math.round((c.volume!=null?c.volume:1)*100),d=ServerI18n.t("soundDetailLine").replace("{sound}",c.sound_name).replace("{vol}",i).replace("{cd}",c.cooldown!=null?c.cooldown:0);return'<div class="admin-sounds-rule" data-rule-id="'+u(String(c.id))+'"><div class="admin-sounds-rule-body"><div class="admin-sounds-rule-trigger">'+u(a)+'</div><div class="admin-sounds-rule-detail">'+u(d)+'</div></div><button type="button" class="admin-ui-chip is-danger sound-rule-del-btn" data-rule-id="'+u(String(c.id))+'">'+window.AdminUtils.closeIcon+"</button></div>"}).join(""),o.querySelectorAll(".sound-rule-del-btn").forEach(function(c){c.addEventListener("click",async function(){try{await L(c.dataset.ruleId),window.showToast(ServerI18n.t("soundRuleDeleted"),!0),await P(),B()}catch(a){window.showToast(a.message,!1)}})})}}function S(){let o=document.getElementById("soundUploadBtn");o&&o.addEventListener("click",async()=>{let h=document.getElementById("soundFileInput"),c=document.getElementById("soundNameInput"),a=h.files[0];if(!a){window.showToast(ServerI18n.t("selectAudioFile"),!1);return}let i=c.value.trim();if(!i){window.showToast(ServerI18n.t("enterSoundName"),!1);return}o.disabled=!0,o.textContent=ServerI18n.t("uploadingStatus");try{await R(a,i),window.showToast(ServerI18n.t("soundUploaded").replace("{name}",i),!0),h.value="",c.value="",await P(),_(),v()}catch(d){window.showToast(d.message,!1)}finally{o.disabled=!1,o.textContent=ServerI18n.t("soundsUploadIdle")}})}function $(){let o=document.getElementById("addRuleBtn");o&&o.addEventListener("click",async()=>{let h=document.getElementById("ruleTriggerType").value,c=document.getElementById("ruleTriggerValue").value.trim(),a=document.getElementById("ruleSoundName").value,i=document.getElementById("ruleVolume"),d=document.getElementById("ruleCooldown");if(h!=="all"&&!c){window.showToast(ServerI18n.t("enterTriggerValue"),!1);return}if(!a){window.showToast(ServerI18n.t("selectSound"),!1);return}let r=parseInt(i.value,10)/100,m=parseInt(d.value,10)||0,y={trigger_type:h,trigger_value:h==="all"?"":c,sound_name:a,volume:Math.max(0,Math.min(1,r)),cooldown:Math.max(0,m)};o.disabled=!0;try{await D(y),window.showToast(ServerI18n.t("soundRuleAdded"),!0),document.getElementById("ruleTriggerValue").value="",await P(),B()}catch(s){window.showToast(s.message,!1)}finally{o.disabled=!1}})}function M(){let o=document.getElementById("ruleTriggerType"),h=document.getElementById("ruleTriggerValue");if(!o||!h)return;function c(){o.value==="all"?(h.disabled=!0,h.placeholder=ServerI18n.t("triggerValueAllPlaceholder"),h.value=""):o.value==="keyword"?(h.disabled=!1,h.placeholder=ServerI18n.t("triggerValueKeywordPlaceholder")):o.value==="effect"&&(h.disabled=!1,h.placeholder=ServerI18n.t("triggerValueEffectPlaceholder"))}o.addEventListener("change",c),c()}function j(){let o=document.getElementById("ruleVolume"),h=document.getElementById("ruleVolumeLabel");!o||!h||o.addEventListener("input",()=>{h.textContent=o.value+"%"})}function E(){return`
      <div id="${g}" class="admin-sounds-page hud-page-stack lg:col-span-2" data-tpl="B">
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
                  <input type="text" id="soundNameInput" placeholder="${u(ServerI18n.t("soundNamePlaceholder"))}" maxlength="100" class="admin-ui-input" />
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
                    <option value="keyword">${u(ServerI18n.t("triggerTypeKeyword"))}</option>
                    <option value="effect">${u(ServerI18n.t("triggerTypeEffect"))}</option>
                    <option value="all">${u(ServerI18n.t("triggerTypeAll"))}</option>
                  </select>
                </label>
                <label class="admin-webhooks-field">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlTriggerValue")}</span>
                  <input type="text" id="ruleTriggerValue" placeholder="${u(ServerI18n.t("triggerValueKeywordPlaceholder"))}" class="admin-ui-input" />
                </label>
                <label class="admin-webhooks-field admin-sounds-form-full">
                  <span class="admin-ui-monolabel">${ServerI18n.t("mlSound")}</span>
                  <select id="ruleSoundName" class="admin-ui-select">
                    <option value="" disabled>${u(ServerI18n.t("soundLoading"))}</option>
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
    `}async function p(){let o=document.getElementById("assets-grid");if(!(!o||document.getElementById(g))){if(o.insertAdjacentHTML("beforeend",E()),window.AdminSkeletons){let h=document.getElementById("soundsList");h&&(h.innerHTML="",h.appendChild(window.AdminSkeletons.listRows({rows:3})));let c=document.getElementById("rulesList");c&&(c.innerHTML="",c.appendChild(window.AdminSkeletons.listRows({rows:3})))}await P(),_(),v(),B(),S(),$(),M(),j()}}document.addEventListener("admin-route-mount",({detail:o})=>{o.route==="assets"&&p()})})()});var jt=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;let g=/^[a-zA-Z0-9_]{1,32}$/,f=".png,.gif,.webp",T="sec-emojis",F=[];function P(){return`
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
    `}function R(E){let p=":"+E.name+":",o=Number(E.used)||0,h=o>0?ServerI18n.t("emojisUsedCount",{n:o}):ServerI18n.t("emojisNeverUsed");return'<div class="admin-em-v4__tile" data-em-name="'+L(E.name)+'"><div class="admin-em-v4__tile-thumb"><img src="'+L(E.url)+'" alt="'+L(p)+'" loading="lazy" /></div><div class="admin-em-v4__tile-name">'+u(p)+'</div><div class="admin-em-v4__tile-meta">'+u(h)+'</div><span class="admin-em-v4__tile-dot" aria-label="enabled"></span><div class="admin-em-v4__tile-actions"><button type="button" class="emoji-copy-btn" data-label="'+L(p)+'" title="'+L(ServerI18n.t("copyToClipboard"))+'">'+ServerI18n.t("emojisCopyBtn")+'</button><button type="button" class="emoji-delete-btn" data-name="'+L(E.name)+'" title="'+L(ServerI18n.t("deleteEmoji"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function x(E){let p=document.querySelector("[data-em-quota-label]"),o=document.querySelector("[data-em-quota-fill]");if(!p||!o)return;let h=E.length,c=100;p.textContent=ServerI18n.t("emojisQuotaUsed",{n:h,max:c}),o.style.width=Math.min(100,h/c*100)+"%"}function D(E){let p=document.querySelector("[data-em-preview-body]");if(!p)return;if(!E||E.length===0){p.innerHTML='<span class="admin-em-v4__preview-empty">'+ServerI18n.t("emojisPreviewEmpty")+"</span>";return}let h=E.slice(0,3).map(c=>`<span class="admin-em-v4__preview-pair"><code>:${u(c.name)}:</code> \u2192 <img src="${L(c.url)}" alt=":${L(c.name)}:" /></span>`);p.innerHTML=ServerI18n.t("emojisPreviewTyping",{pairs:h.join(" \xB7 ")})}function L(E){return u(E)}function _(E){var p=document.getElementById("emojiGrid"),o=document.getElementById("emojiCount");p&&(!E||E.length===0?(window.AdminEmpty?(p.innerHTML="",p.appendChild(window.AdminEmpty.renderCustom({icon:"\u229E",title:ServerI18n.t("emojisEmptyTitle"),desc:ServerI18n.t("emojisEmptyDesc"),actionLabel:ServerI18n.t("emojisEmptyAction"),action:function(){var h=document.getElementById("emojiFileInput");h&&h.click()}}))):p.innerHTML='<div class="admin-emojis-empty">'+u(ServerI18n.t("noEmojisUploaded"))+"</div>",o&&(o.textContent="0")):(p.innerHTML=E.map(R).join(""),o&&(o.textContent=String(E.length))),x(F),D(F))}function k(){var E=document.getElementById("emojiGrid");if(E)if(window.AdminSkeletons){E.innerHTML="";for(var p=0;p<8;p++){var o=document.createElement("div");o.className="admin-em-v4__tile admin-em-v4__tile--skel";var h=document.createElement("div");h.className="admin-em-v4__tile-thumb";var c=document.createElement("div");c.className="admin-skel",c.style.width="100%",c.style.height="100%",h.appendChild(c),o.appendChild(h);var a=document.createElement("div");a.className="admin-skel admin-skel-bar",a.style.width="60%",a.style.height="8px",a.style.margin="6px auto",o.appendChild(a),E.appendChild(o)}}else E.innerHTML='<div class="admin-emojis-empty">'+u(ServerI18n.t("loadingEmojis"))+"</div>"}async function v(){try{var E=await fetch("/admin/emojis/list",{method:"GET",credentials:"same-origin"});if(!E.ok)throw new Error("HTTP "+E.status);var p=await E.json();F=p.emojis||[],window.AdminTabs?.setTabCount?.("assets","emojis",F.length||""),B()}catch(h){console.error("[admin-emojis] fetch failed:",h);var o=document.getElementById("emojiGrid");o&&(o.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+u(ServerI18n.t("loadEmojiFailed"))+"</div>")}}function B(){var E=document.getElementById("emojiSearchInput"),p=(E&&E.value||"").trim().toLowerCase(),o=p?F.filter(function(h){return(h.name||"").toLowerCase().includes(p)}):F;_(o)}async function S(){var E=document.getElementById("emojiNameInput"),p=document.getElementById("emojiFileInput"),o=document.getElementById("emojiUploadBtn");if(!(!E||!p||!o)){var h=E.value.trim(),c=p.files&&p.files[0];if(!h){showToast(ServerI18n.t("emojiNameRequired"),!1),E.focus();return}if(!g.test(h)){showToast(ServerI18n.t("emojiNameInvalid"),!1),E.focus();return}if(!c){showToast(ServerI18n.t("emojiFileRequired"),!1);return}var a=c.name.split(".").pop().toLowerCase();if(!["png","gif","webp"].includes(a)){showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}o.disabled=!0,o.textContent=ServerI18n.t("uploadingStatus");try{var i=new FormData;i.append("name",h),i.append("emojifile",c);var d=await csrfFetch("/admin/emojis/upload",{method:"POST",body:i}),r=await d.json();d.ok?(showToast(r.message||ServerI18n.t("emojiUploadFallback")),E.value="",p.value="",await v()):showToast(r.error||ServerI18n.t("uploadFailed"),!1)}catch(m){console.error("[admin-emojis] upload error:",m),showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{o.disabled=!1,o.textContent=ServerI18n.t("emojisUploadBtnIdle")}}}async function $(E){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("emojisDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteEmoji"),severity:"danger",bodyText:ServerI18n.t("deleteEmojiConfirm").replace("{name}",E),confirmLabel:ServerI18n.t("emojisDeleteConfirm")}))try{var o=await csrfFetch("/admin/emojis/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:E})}),h=await o.json();o.ok?(showToast(h.message||ServerI18n.t("emojiDeleteFallback")),await v()):showToast(h.error||ServerI18n.t("deleteFailed"),!1)}catch(c){console.error("[admin-emojis] delete error:",c),showToast(ServerI18n.t("deleteNetworkError"),!1)}}function M(E){return window.AdminUtils.copyText(E,ServerI18n.t("copiedLabel").replace("{label}",E))}function j(){var E=document.getElementById("assets-grid");if(!(!E||document.getElementById(T))){E.insertAdjacentHTML("beforeend",P());var p=document.getElementById("emojiUploadBtn");p&&p.addEventListener("click",S);var o=document.getElementById("emojiNameInput");o&&o.addEventListener("keydown",function(d){d.key==="Enter"&&(d.preventDefault(),S())});var h=document.getElementById("emojiSearchInput");h&&h.addEventListener("input",B);var c=document.getElementById("emojiGrid");c&&c.addEventListener("click",function(d){var r=d.target.closest(".emoji-copy-btn");if(r){M(r.dataset.label);return}var m=d.target.closest(".emoji-delete-btn");m&&$(m.dataset.name)});var a=document.querySelector("[data-em-dropzone]"),i=document.getElementById("emojiFileInput");a&&i&&(["dragenter","dragover"].forEach(function(d){a.addEventListener(d,function(r){r.preventDefault(),a.classList.add("is-dragover")})}),["dragleave","drop"].forEach(function(d){a.addEventListener(d,function(r){r.preventDefault(),a.classList.remove("is-dragover")})}),a.addEventListener("drop",function(d){var r=d.dataTransfer&&d.dataTransfer.files&&d.dataTransfer.files[0];if(r){var m=new DataTransfer;m.items.add(r),i.files=m.files;var y=document.getElementById("emojiNameInput");if(y&&!y.value){var s=r.name.replace(/\.[a-z0-9]+$/i,"").replace(/[^a-zA-Z0-9_]/g,"_");y.value=s.slice(0,32),y.focus()}a.classList.add("is-dropping"),setTimeout(function(){a.classList.remove("is-dropping")},1200)}})),k(),v()}}document.addEventListener("admin-route-mount",({detail:E})=>{E.route==="assets"&&j()})})()});var Ut=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml,g="sec-stickers",f=["png","gif","webp"],T=".gif,.png,.webp",F="__all__",P=[],R=[],x=F;function D(h){return u(h)}function L(){var h=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,c=h?`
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
      <div id="${g}" class="admin-stickers-page hud-page-stack lg:col-span-2" data-tpl="B">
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
            ${h?`<div class="admin-ui-card">${c}</div>`:""}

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
                ${window.AdminSkeletons?window.AdminSkeletons.html("statsTiles",{cols:4}):u(ServerI18n.t("loadingStickers"))}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}function _(h){return h===F?P.length:P.filter(function(c){return c.pack_id===h}).length}function k(){var h=document.getElementById("stickerPackList");if(h){var c='<button type="button" class="admin-stickers-pack'+(x===F?" is-active":"")+'" data-pack="'+F+'"><span class="admin-ui-dot is-success"></span><span class="admin-stickers-pack-name">'+ServerI18n.t("stickersAllPacks")+'</span><span class="admin-stickers-pack-count">'+_(F)+"</span></button>";R.forEach(function(a){var i=a.enabled?"is-success":"is-muted",d="admin-stickers-pack"+(a.id===x?" is-active":""),r=a.id==="default",m=r?"":'<div class="admin-stickers-pack-actions" style="display:flex;gap:4px;flex-wrap:wrap;padding-left:14px"><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="rename" data-pack-id="'+D(a.id)+'" title="'+ServerI18n.t("stickersRenameTitle")+'">\u270E</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="up" data-pack-id="'+D(a.id)+'" title="'+ServerI18n.t("stickersMoveUp")+'">\u2191</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="down" data-pack-id="'+D(a.id)+'" title="'+ServerI18n.t("stickersMoveDown")+'">\u2193</button><button type="button" class="admin-ui-chip admin-sticker-pack-action" data-pack-action="toggle" data-pack-id="'+D(a.id)+'" title="'+(a.enabled?ServerI18n.t("stickersDisable"):ServerI18n.t("stickersEnable"))+'">'+ServerI18n.t(a.enabled?"uiOn":"uiOff")+'</button><button type="button" class="admin-ui-chip is-danger admin-sticker-pack-action" data-pack-action="delete" data-pack-id="'+D(a.id)+'" title="'+ServerI18n.t("stickersDeletePackTitle")+'">'+window.AdminUtils.closeIcon+"</button></div>";c+='<div class="'+d+'" data-pack="'+D(a.id)+'" style="display:flex;flex-direction:column;gap:4px"><button type="button" class="admin-stickers-pack-row" data-pack-action="select" data-pack-id="'+D(a.id)+'" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:inherit;text-align:left;padding:0;cursor:pointer;width:100%"><span class="admin-ui-dot '+i+'"></span><span class="admin-stickers-pack-name" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+u(a.name)+'</span><span class="admin-stickers-pack-count">'+_(a.id)+"</span></button>"+m+"</div>"}),h.innerHTML=c}}function v(h){var c=":"+h.name+":";return'<div class="admin-stickers-tile"><img src="'+D(h.url)+'" alt="'+D(c)+'" width="56" height="56" loading="lazy" /><span class="label" title="'+D(c)+'">'+u(c)+"</span>"+(R.length>1?"<label>"+u(ServerI18n.t("stickerMovePack"))+'<select class="admin-ui-input" data-move-sticker="'+D(h.name)+'">'+R.map(a=>'<option value="'+D(a.id)+'"'+(a.id===h.pack_id?" selected":"")+">"+u(a.name)+"</option>").join("")+"</select></label>":"")+'<div class="actions"><button type="button" class="admin-ui-chip sticker-copy-btn" data-label="'+D(c)+'" title="'+D(ServerI18n.t("copyToClipboard"))+'">'+u(ServerI18n.t("copyBtn"))+'</button><button type="button" class="admin-ui-chip is-danger sticker-delete-btn" data-name="'+D(h.name)+'" title="'+D(ServerI18n.t("deleteSticker"))+'">'+window.AdminUtils.closeIcon+"</button></div></div>"}function B(){var h=document.getElementById("stickerGrid"),c=document.getElementById("stickerCount");if(h){var a=document.getElementById("stickerSearchInput"),i=(a&&a.value||"").trim().toLowerCase(),d=P.filter(function(m){return!(x!==F&&m.pack_id!==x||i&&!(m.name||"").toLowerCase().includes(i))});if(d.length===0){h.innerHTML="";var r=window.AdminEmpty.renderCustom({icon:"\u25A6",title:ServerI18n.t("noStickersUploaded"),desc:ServerI18n.t("stickersEmptyDesc")});r.dataset.emptyKind="stickers",r.style.gridColumn="1 / -1",h.appendChild(r),c&&(c.textContent=ServerI18n.t("stickersItemCount",{n:0}));return}h.innerHTML=d.map(v).join(""),c&&(c.textContent=ServerI18n.t("stickersItemCount",{n:d.length}))}}async function S(){var h=document.getElementById("stickerGrid");if(h)try{var[c,a]=await Promise.all([fetch("/stickers",{method:"GET",credentials:"same-origin"}),window.csrfFetch("/admin/stickers/packs",{method:"GET"})]);if(!c.ok)throw new Error("HTTP "+c.status);P=(await c.json()).stickers||[],R=a.ok?(await a.json()).packs||[]:[],x!==F&&!R.some(function(i){return i.id===x})&&(x=F),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("assets","stickers",R.length?ServerI18n.t("tabCountPacks",{n:R.length}):""),k(),B()}catch(i){console.error("[admin-stickers] fetch failed:",i),h.innerHTML='<div class="admin-stickers-empty" style="color: var(--color-ink-error)">'+u(ServerI18n.t("loadStickersFailed"))+"</div>"}}async function $(h,c){if(h==="select"){x=c,k(),B();return}if(h==="rename"){var a=R.find(function(A){return A.id===c}),i=prompt(ServerI18n.t("stickersPackNamePrompt"),a?a.name:"");if(!i)return;try{var d=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(c)+"/rename",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i})}),r=await d.json();d.ok?(window.showToast(ServerI18n.t("stickersToastRenamed")),await S()):window.showToast(r.error||ServerI18n.t("stickersToastRenameFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(h==="toggle"){try{var m=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(c)+"/toggle",{method:"POST"});m.ok&&await S()}catch{}return}if(h==="delete"){if(!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeletePackTitle"),subtitle:ServerI18n.t("cfmSubDeletePack"),severity:"danger",body:ServerI18n.t("stickersDeletePackBody"),confirmLabel:ServerI18n.t("stickersDeletePackTitle")}))return;try{var y=await window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(c),{method:"DELETE"}),s=await y.json();y.ok?(window.showToast(ServerI18n.t("stickersToastPackDeleted")),x===c&&(x=F),await S()):window.showToast(s.error||ServerI18n.t("stickersToastDeleteFailed"),!1)}catch{window.showToast("Network error",!1)}return}if(h==="up"||h==="down"){var t=R.slice().sort(function(A,b){return(A.order||0)-(b.order||0)}),n=t.findIndex(function(A){return A.id===c});if(n<0)return;var e=h==="up"?n-1:n+1;if(e<0||e>=t.length)return;var l=t[n],w=t[e];try{await Promise.all([window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(l.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:w.order||0})}),window.csrfFetch("/admin/stickers/packs/"+encodeURIComponent(w.id)+"/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:l.order||0})})]),await S()}catch{}}}async function M(){var h=prompt(ServerI18n.t("stickersNewPackPrompt"));if(h)try{var c=await window.csrfFetch("/admin/stickers/packs/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:h})}),a=await c.json();c.ok?(window.showToast(ServerI18n.t("stickersToastPackCreated")),x=a.pack&&a.pack.id?a.pack.id:x,await S()):window.showToast(a.error||ServerI18n.t("stickersToastCreateFailed"),!1)}catch{window.showToast("Network error",!1)}}async function j(){var h=document.getElementById("stickerFileInput"),c=document.getElementById("stickerUploadBtn");if(!(!h||!c)){var a=h.files&&h.files[0];if(!a){window.showToast(ServerI18n.t("stickerFileRequired"),!1);return}var i=a.name.split(".").pop().toLowerCase();if(f.indexOf(i)===-1){window.showToast(ServerI18n.t("emojiInvalidFileType"),!1);return}c.disabled=!0;var d=c.textContent;c.textContent=ServerI18n.t("uploadingStatus");try{var r=new FormData;r.append("file",a),x&&x!==F&&r.append("pack_id",x);var m=await window.csrfFetch("/admin/upload_sticker",{method:"POST",body:r}),y=await m.json();m.ok?(window.showToast(y.message||ServerI18n.t("stickerUploadFallback")),h.value="",await S()):window.showToast(y.error||ServerI18n.t("uploadFailed"),!1)}catch(s){console.error("[admin-stickers] upload error:",s),window.showToast(ServerI18n.t("uploadNetworkError"),!1)}finally{c.disabled=!1,c.textContent=d}}}async function E(h){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("stickersDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteSticker"),severity:"danger",bodyText:ServerI18n.t("deleteStickerConfirm").replace("{name}",h),confirmLabel:ServerI18n.t("stickersDeleteConfirm")}))try{var a=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(h),{method:"DELETE"}),i=await a.json();a.ok?(window.showToast(i.message||ServerI18n.t("stickerDeleteFallback")),await S()):window.showToast(i.error||ServerI18n.t("deleteFailed"),!1)}catch(d){console.error("[admin-stickers] delete error:",d),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function p(h){return window.AdminUtils.copyText(h,ServerI18n.t("copiedLabel").replace("{label}",h))}function o(){var h=document.getElementById("assets-grid");if(!(!h||document.getElementById(g))){h.insertAdjacentHTML("beforeend",L());var c=document.getElementById("stickerUploadBtn");c&&c.addEventListener("click",j);var a=document.getElementById("stickerPackAddBtn");a&&a.addEventListener("click",M);var i=document.getElementById("stickerSearchInput");i&&i.addEventListener("input",B);var d=document.getElementById("stickerPackList");d&&d.addEventListener("click",function(m){var y=m.target.closest("[data-pack-action]");if(!y){var s=m.target.closest("[data-pack]");s&&$("select",s.dataset.pack);return}var t=y.dataset.packAction,n=y.dataset.packId;t==="select"&&!n&&(n=y.closest("[data-pack]")&&y.closest("[data-pack]").dataset.pack),$(t,n)});var r=document.getElementById("stickerGrid");r&&(r.addEventListener("change",async m=>{let y=m.target.closest("[data-move-sticker]");if(!y||y.disabled)return;y.disabled=!0;let s=y.dataset.moveSticker;try{let t=await window.csrfFetch("/admin/stickers/"+encodeURIComponent(s)+"/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pack_id:y.value})});if(!t.ok)throw new Error((await t.json()).error||ServerI18n.t("updateFailed"));window.showToast(ServerI18n.t("stickerPackMoved")),await S()}catch(t){y.value=P.find(n=>n.name===s)?.pack_id||"default",window.showToast(t.message||ServerI18n.t("updateFailed"),!1)}finally{y.disabled=!1}}),r.addEventListener("click",function(m){var y=m.target.closest(".sticker-copy-btn");if(y){p(y.dataset.label);return}var s=m.target.closest(".sticker-delete-btn");s&&E(s.dataset.name)})),S()}}document.addEventListener("admin-route-mount",({detail:h})=>{h.route==="assets"&&o()})})()});var Kt=be(()=>{(function(){"use strict";let u="sec-extensions-overview",g=window.AdminUtils.escapeHtml,f=15e3,T=[{id:"slido",name:"Slido Extension",version:"\u2014",descKey:"extSlidoDesc",status:"ready",sourceMatch:"slido",install:{steps:[{kind:"download",labelKey:"extSlidoStepDownload"},{kind:"config",labelKey:"extSlidoStepConfig",showOrigin:!0}]},hasFireTokenUI:!0,hasLiveStatus:!0},{id:"discord",name:"Discord Bridge",version:"\u2014",descKey:"extDiscordDesc",status:"soon",sourceMatch:"discord"},{id:"obs",name:"OBS Plugin",version:"\u2014",descKey:"extObsDesc",status:"soon",sourceMatch:"obs"},{id:"bookmarklet",name:"Bookmarklet",version:"\u2014",descKey:"extBookmarkletDesc",status:"soon",sourceMatch:"bookmarklet"}],F={fireToken:null,plainToken:null,sources:[],sourcesTimer:0,slidoStatus:null},P=["rate_limited","screen_full","no_overlay","rejected","captcha_required","token_invalid","feed_unrecognized","tracking_full","server_unreachable"];function R(p){let o=p&&!p.stale?p.report:null;if(!o&&p&&p.token_rejected)return{tone:"is-error",text:ServerI18n.t("extSlidoErr_token_invalid")};if(!o)return{tone:"",text:ServerI18n.t("extSlidoStatusNone")};if(o.state==="error"){let h=P.includes(o.error)?o.error:"rejected";return{tone:"is-error",text:ServerI18n.t("extSlidoErr_"+h)}}return{tone:"is-live",text:ServerI18n.t("extSlidoStatusWatching",{sent:o.sent||0,queued:o.queued||0,held:o.held||0,blocked:o.blocked||0,skipped:o.late_skipped||0})}}function x(){return`
      <div id="${u}" class="admin-ext-page hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("adminRouteTitle_integrations")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("extPageNote")}</p>
        </div>

        <div class="admin-ext-grid" id="adminExtensionsGrid">
          ${T.map(D).join("")}
        </div>
      </div>`}function D(p){let o=p.status==="ready",h="is-cold",c=o?`<span class="admin-ext-flag is-ready">${ServerI18n.t("lbReady")}</span>`:`<span class="admin-ext-flag is-soon">${ServerI18n.t("extFlagSoon")}</span>`,a=o&&p.install?`<div class="admin-ext-install">
          <ol class="admin-ext-install-steps">
            ${p.install.steps.map(d=>{if(d.kind==="download")return`<li data-ext-download-step hidden><a class="admin-ext-step-link" data-ext-download download>${g(ServerI18n.t(d.labelKey))} \u2193</a></li>`;let r=d.showOrigin?` <code class="admin-ext-step-code">${g(window.location.origin)}</code>`:"";return`<li>${g(ServerI18n.t(d.labelKey))}${r}</li>`}).join("")}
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
      <article class="admin-ext-card ${o?"is-ready":"is-soon"}" data-ext="${p.id}">
        <div class="admin-ext-head">
          <span class="admin-ext-status-dot ${h}" data-ext-dot></span>
          <div class="admin-ext-title">
            <div class="name">${g(p.name)}</div>
            ${o?`<span class="meta" data-ext-version>${g(p.version)}</span>`:""}
          </div>
          ${c}
        </div>
        <p class="admin-ext-desc">${g(ServerI18n.t(p.descKey))}</p>
        ${p.hasLiveStatus?`<p class="admin-ext-live-status" data-slido-status role="status" aria-live="polite">${g(ServerI18n.t("extSlidoStatusNone"))}</p>`:""}
        ${a}
        ${i}
      </article>`}async function L(){try{let p=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!p.ok)return;F.fireToken=await p.json(),$()}catch{}}async function _(){try{let p=await fetch("/admin/integrations/sources/recent",{credentials:"same-origin"});if(!p.ok)return;let o=await p.json();F.sources=Array.isArray(o.sources)?o.sources:[],M()}catch{}}async function k(){try{let p=await fetch("/admin/integrations/slido/status",{credentials:"same-origin"});if(!p.ok)return;F.slidoStatus=await p.json(),j()}catch{}}function v(){_(),k()}async function B(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);let h=await o.json();F.fireToken={enabled:h.enabled,prefix:h.prefix,has_token:!0,rotated_at:h.rotated_at},F.plainToken=h.token,$(),window.AdminUtils.copyText(h.token,ServerI18n.t("extToastTokenGenerated"))}catch(o){console.warn("[ext] regen failed:",o),window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function S(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);F.fireToken=await o.json(),F.plainToken=null,$(),window.showToast&&window.showToast(ServerI18n.t("extToastTokenRevoked"),!0)}catch(o){console.warn("[ext] revoke failed:",o),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function $(){let p=document.querySelector("[data-fire-token-display]"),o=document.querySelector('[data-fire-token-action="copy"]'),h=document.querySelector('[data-fire-token-action="regen"]'),c=document.querySelector('[data-fire-token-action="revoke"]');if(!p)return;let a=F.fireToken;F.plainToken?(p.textContent=F.plainToken,p.classList.add("is-plain")):a&&a.has_token?(p.textContent=ServerI18n.t("extTokenPrefixHint",{prefix:a.prefix||""}),p.classList.remove("is-plain")):(p.textContent=ServerI18n.t("extTokenNotSetHint"),p.classList.remove("is-plain")),o&&(o.disabled=!F.plainToken),h&&(h.textContent=a&&a.has_token?ServerI18n.t("extTokenRegenerateLabel"):ServerI18n.t("firetokenGenerateBtn")),c&&(c.disabled=!(a&&a.has_token))}function M(){let p=new Set(F.sources.map(o=>o.source));document.querySelectorAll(".admin-ext-card").forEach(o=>{let h=T.find(i=>i.id===o.dataset.ext);if(!h)return;let c=o.querySelector("[data-ext-dot]");if(!c)return;let a=h.sourceMatch&&p.has(h.sourceMatch);c.classList.toggle("is-live",!!a),c.classList.toggle("is-cold",!a)})}function j(){let p=document.querySelector("[data-slido-status]");if(!p)return;let o=R(F.slidoStatus);p.textContent!==o.text&&(p.textContent=o.text),p.classList.toggle("is-live",o.tone==="is-live"),p.classList.toggle("is-error",o.tone==="is-error");let h=F.slidoStatus&&F.slidoStatus.extension,c=p.closest(".admin-ext-card"),a=c&&c.querySelector("[data-ext-download-step]"),i=c&&c.querySelector("[data-ext-download]"),d=c&&c.querySelector("[data-ext-version]");h&&h.download_url&&h.version?(i&&i.getAttribute("href")!==h.download_url&&i.setAttribute("href",h.download_url),a&&a.hidden&&(a.hidden=!1),d&&d.textContent!=="v"+h.version&&(d.textContent="v"+h.version)):a&&!a.hidden&&(a.hidden=!0)}function E(){let p=document.getElementById("settings-grid");if(!p||document.getElementById(u))return;p.insertAdjacentHTML("beforeend",x());let o=document.getElementById(u);o&&o.addEventListener("click",h=>{let c=h.target.closest("[data-fire-token-action]");if(!c)return;let a=c.dataset.fireTokenAction;a==="regen"?B():a==="revoke"?S():a==="copy"&&F.plainToken&&window.AdminUtils.copyText(F.plainToken,ServerI18n.t("firetokenToastCopied"))}),L(),F.stopPoll||(F.stopPoll=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(u)},intervalMs:f,tick:v}))}window.AdminExtensions={slidoStatusView:R},document.addEventListener("admin-route-mount",({detail:p})=>{p.route==="system"&&p.leaf==="integrations"&&E()})})()});var Wt=be(()=>{(function(){"use strict";let u="sec-firetoken-overview",g=window.AdminUtils.escapeHtml,f=15e3,T={token:null,plainToken:null,usage24h:[],ceilingPerMin:0,ips:[],audit:[],pollTimer:0};function F(){return`
      <div id="${u}" class="admin-ft-page hud-page-stack lg:col-span-2">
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
    `}async function P(){await Promise.all([R(),x(),D()])}async function R(){try{let p=await fetch("/admin/integrations/fire-token",{credentials:"same-origin"});if(!p.ok)return;T.token=await p.json(),B()}catch{}}async function x(){try{let p=await fetch("/admin/integrations/fire-token/usage",{credentials:"same-origin"});if(!p.ok)return;let o=await p.json();T.usage24h=Array.isArray(o.usage_24h)?o.usage_24h:[],T.ceilingPerMin=Number(o.ceiling_per_min)||0;let h=document.querySelector("[data-ft-ceiling]");h&&(h.textContent=T.ceilingPerMin>0?" \xB7 "+ServerI18n.t("firetokenCeilingPerMin",{n:T.ceilingPerMin}):""),T.ips=Array.isArray(o.ips)?o.ips:[],$(),M(),S()}catch{}}async function D(){try{let p=await fetch("/admin/integrations/fire-token/audit?limit=20",{credentials:"same-origin"});if(!p.ok)return;let o=await p.json();T.audit=Array.isArray(o.events)?o.events:[],j()}catch{}}async function L(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("firetokenRegenModalTitle"),subtitle:ServerI18n.t("cfmSubRotateToken"),severity:"warn",body:ServerI18n.t("firetokenRegenModalBody"),confirmLabel:ServerI18n.t("firetokenRegenModalConfirm")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/regenerate",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);let h=await o.json();T.token={enabled:h.enabled,prefix:h.prefix,has_token:!0,rotated_at:h.rotated_at,created_at:h.created_at||h.rotated_at},T.plainToken=h.token,B(),window.AdminUtils.copyText(h.token,ServerI18n.t("firetokenToastGenerated")),D()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastGenerateFailed"),!1)}}async function _(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("firetokenRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeToken"),severity:"danger",body:ServerI18n.t("firetokenRevokeModalBody"),confirmLabel:ServerI18n.t("firetokenRevokeBtn")}))try{let o=await window.csrfFetch("/admin/integrations/fire-token/revoke",{method:"POST"});if(!o.ok)throw new Error("HTTP "+o.status);T.token=await o.json(),T.plainToken=null,B(),window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevoked"),!0),D()}catch{window.showToast&&window.showToast(ServerI18n.t("firetokenToastRevokeFailed"),!1)}}function k(p){if(!p)return"\u2014";let o=Date.now()/1e3-p;return o<60?ServerI18n.t("firetokenJustNow"):o<3600?ServerI18n.t("firetokenMinutesAgo",{n:Math.floor(o/60)}):o<86400?ServerI18n.t("firetokenHoursAgo",{n:Math.floor(o/3600)}):ServerI18n.t("firetokenDaysAgo",{n:Math.floor(o/86400)})}function v(p){if(!p)return"\u2014";try{return new Date(p*1e3).toISOString().replace("T"," ").slice(0,16)}catch{return"\u2014"}}function B(){let p=T.token,o=document.querySelector("[data-ft-token-display]"),h=document.querySelector("[data-ft-status]"),c=document.querySelector('[data-ft-action="copy"]'),a=document.querySelector('[data-ft-action="regen"]'),i=document.querySelector('[data-ft-action="revoke"]'),d=document.querySelector('[data-ft-stat="created"]'),r=document.querySelector('[data-ft-stat="rotated"]'),m=document.getElementById("adminFtCurl");if(o&&(T.plainToken?(o.textContent=T.plainToken,o.classList.add("is-plain")):p&&p.has_token?(o.textContent=(p.prefix||"")+" \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",o.classList.remove("is-plain")):(o.textContent=ServerI18n.t("firetokenNotSetHint"),o.classList.remove("is-plain")),h&&(p&&p.enabled&&p.has_token?(h.textContent=ServerI18n.t("firetokenStatusHealthy"),h.className="admin-ft-status is-good"):p&&p.has_token?(h.textContent=ServerI18n.t("firetokenStatusDisabled"),h.className="admin-ft-status is-warn"):(h.textContent=ServerI18n.t("firetokenStatusUnset"),h.className="admin-ft-status is-muted")),c&&(c.disabled=!T.plainToken),i&&(i.disabled=!(p&&p.has_token)),a&&(a.textContent=p&&p.has_token?ServerI18n.t("firetokenRegenBtn"):ServerI18n.t("firetokenGenerateBtn")),d&&(d.textContent=p?v(p.created_at):"\u2014"),r&&(r.textContent=p?k(p.rotated_at):"\u2014"),m)){let y=T.plainToken?T.plainToken:p&&p.prefix?p.prefix.replace("\u2026","\u2026<full token>"):"<your-token>";m.textContent=`curl -X POST https://${location.host}/fire \\
  -H 'Content-Type: application/json' \\
  -H 'X-Fire-Source: slido' \\
  -H 'X-Fire-Token: ${y}' \\
  -d '{"text":"${ServerI18n.t("firetokenCurlSampleText")}","color":"#7dd3fc","size":48}'`}}function S(){let p=T.usage24h.map(d=>Number(d)||0),o=p.reduce((d,r)=>d+r,0),h=p.length?Math.max(...p):0,c=document.querySelector('[data-ft-stat="hits"]'),a=document.querySelector('[data-ft-stat="peak"]'),i=document.querySelector("[data-ft-peak-meta]");c&&(c.textContent=o.toLocaleString()),a&&(a.textContent=h.toLocaleString()),i&&(i.textContent=ServerI18n.t("firetokenPeakMeta",{peak:h.toLocaleString()}))}function $(){let p=document.getElementById("adminFtChart24h");if(!p)return;let o=T.usage24h.map(i=>Number(i)||0);if(!o.length){p.innerHTML=`<div class="admin-ft-chart-empty">${ServerI18n.t("firetokenNoChartData")}</div>`;return}let h=Math.max(...o),c=(T.ceilingPerMin||0)*60,a=h>0?Math.min(100,c/Math.max(h,c)*100):100;p.innerHTML=`
      <div class="admin-ft-chart-bars">
        ${o.map((i,d)=>{let r=h>0?Math.max(2,i/h*100):2;return`<div class="bar ${h>0&&i===h?"is-peak":""}" style="height:${r}%" title="${d.toString().padStart(2,"0")}:00 \u2014 ${i}"></div>`}).join("")}
      </div>
      <div class="admin-ft-chart-axis">
        ${[0,4,8,12,16,20].map(i=>`<span>${String(i).padStart(2,"0")}:00</span>`).join("")}
      </div>`}function M(){let p=document.getElementById("adminFtIps"),o=document.querySelector("[data-ft-ip-count]");if(!p)return;let h=T.ips||[];if(o&&(o.textContent=h.length?`${h.length} IP`:"\u2014"),!h.length){p.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoTraffic")}</div>`;return}let c=h[0]?.ip;p.innerHTML=h.map((a,i)=>{let d=i===0,r=a.source==="web"&&(a.ua||"").length<8;return`
        <div class="admin-ft-ip-row ${d?"is-top":""}">
          <span class="ip">${g(a.ip||"?")}</span>
          ${d?`<span class="tag is-top">${ServerI18n.t("uiTop")}</span>`:""}
          ${r?'<span class="tag is-warn">\u26A0 UA</span>':""}
          <span class="src">${g(a.source||"\u2014")}</span>
          <span class="cnt">${a.count||0} hits</span>
          <span class="when">${k(a.last_seen)}</span>
        </div>`}).join("")}function j(){let p=document.getElementById("adminFtAudit");if(!p)return;let o=T.audit||[];if(!o.length){p.innerHTML=`<div class="admin-ft-audit-empty">${ServerI18n.t("firetokenNoEvents")}</div>`;return}let h={rotated:ServerI18n.t("firetokenKindRotated"),revoked:ServerI18n.t("firetokenKindRevoked"),toggled:ServerI18n.t("firetokenKindToggled")},c={rotated:"is-rotated",revoked:"is-revoked",toggled:"is-toggled"};p.innerHTML=o.map(a=>{let i=c[a.kind]||"is-info",d=h[a.kind]||a.kind,r=a.meta||{},m=r.prefix?` \xB7 prefix=${g(r.prefix)}`:r.enabled!=null?` \xB7 enabled=${r.enabled}`:"";return`
        <div class="admin-ft-audit-row ${i}">
          <span class="ts">${v(a.ts)}</span>
          <span class="kind">${g(d)}</span>
          <span class="detail">${m}</span>
        </div>`}).join("")}function E(){let p=document.getElementById("settings-grid");if(!p||document.getElementById(u))return;p.insertAdjacentHTML("beforeend",F());let o=document.getElementById(u);o&&o.addEventListener("click",h=>{let c=h.target.closest("[data-ft-action]");if(!c)return;let a=c.dataset.ftAction;a==="regen"?L():a==="revoke"?_():a==="copy"&&T.plainToken&&window.AdminUtils.copyText(T.plainToken,ServerI18n.t("firetokenToastCopied"))}),T.stopPoll||(T.stopPoll=window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(u),intervalMs:f,tick:P}))}document.addEventListener("admin-route-mount",({detail:p})=>{p.route==="system"&&p.leaf==="firetoken"&&E()})})()});var Gt=be(()=>{(function(){"use strict";let u="sec-about-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(E){return String(E).replace(/[&<>"']/g,function(p){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[p]})},f="Danmu Fire",T="https://github.com/guan4tou2/danmu-desktop",F=[{v:"5.3.1",d:"2026-05-20",tag:"current",notes:[{t:"fix",l:"Portable-only \u767C\u4F48\u6253\u5305 \xB7 Windows \u53EA\u51FA portable x64 \xB7 macOS \u53EA\u51FA arm64 ZIP \xB7 \u505C\u7528 NSIS/DMG"},{t:"fix",l:"Release notes \u8A3B\u660E portable-only \u653F\u7B56\u8207 macOS ad-hoc \u7C3D\u7AE0 / \u672A\u516C\u8B49\u9650\u5236"}]},{v:"5.3.0",d:"2026-05-20",tag:"",notes:[{t:"feat",l:"Desktop \u986F\u793A\u5BA2\u6236\u7AEF\u5B9A\u6848 \xB7 \u5C0D\u9F4A v3 \u8A2D\u8A08 \xB7 \u79FB\u9664\u9000\u5F79 setup-wizard / bridge / debug \u8DEF\u5F91"},{t:"feat",l:"WebSocket runtime \u7D71\u4E00\u81F3 Flask /ws \u8DEF\u7531 \xB7 CI \u79FB\u9664\u820A 4001 \u5047\u8A2D \xB7 Docker smoke \u8986\u84CB"},{t:"fix",l:"\u79FB\u9664 admin \u547D\u4EE4\u9762\u677F debug log fallback \xB7 sidebar IA + regression guard \u9396\u5B9A"},{t:"fix",l:"\u76F8\u4F9D\u4E0B\u9650\u63D0\u5347 idna>=3.15 \xB7 pip-audit \u4FDD\u7559 scoped flask-cors \u5FFD\u7565\u8A3B\u8A18"}]},{v:"5.2.0",d:"2026-05-19",tag:"",notes:[{t:"feat",l:"Danmu Redesign v5 finish \xB7 Batch 12 closes design coverage 22/28 \u2192 28/28"},{t:"feat",l:"BE audience module \xB7 risk score \xB7 flag / kick / unkick \xB7 /admin/audience/*"},{t:"feat",l:"BE backup pack \xB7 .tar.gz export / dry-run / atomic apply \xB7 /admin/backup/*"},{t:"feat",l:"Help Drawer v5 \xB7 360 px route-aware tips + shortcuts + glossary + resources"},{t:"feat",l:"Webhook event vocab 3 \u2192 10 \xB7 toggle endpoint \xB7 session/Desktop/plugin emit sites"},{t:"feat",l:"/admin/search filters \xB7 since/until/type/fp/status \xB7 custom date range"},{t:"fix",l:"\u25D0 \u986F\u793A\u8A2D\u5B9A retired \xB7 merged into viewer 4-tab (page/fields/defaults/limits)"}]},{v:"5.1.0",d:"2026-05-18",tag:"",notes:[{t:"feat",l:"Polestar pivot \xB7 #/broadcast \u2192 #/overlay \xB7 Desktop on/off \u5225\u540D \xB7 4-state UI (off/on/paused/ended)"},{t:"feat",l:"Brief 0518 \u7CFB\u5217 \xB7 replay annotations \xB7 time-bound bans \xB7 sessions bucket \xB7 \u591A\u984C polls + \u5716\u7247 \xB7 fonts subset"},{t:"feat",l:"Moderation 6 sub-tabs \xB7 \u5BE9\u6838\u4F47\u5217 / \u5C01\u7981 / \u9ED1\u540D\u55AE / \u654F\u611F\u5B57 / \u901F\u7387 / \u6307\u7D0B"},{t:"feat",l:"Viewer mobile hamburger sheet \xB7 \u684C\u6A5F \u263C/\u25D0/\u263E theme chip \xB7 \u66B1\u7A31\u6D6E\u52D5 popover"},{t:"feat",l:"P0-0 IA migration \xB7 sidebar 8-area flat \u2192 5-section grouped (\u7E3D\u89BD/\u4E92\u52D5/\u5BE9\u6838/\u8A2D\u5B9A/\u6574\u5408)"}]},{v:"5.0.0",d:"2026-04-25",tag:"",notes:[{t:"feat",l:"Design v2 retrofit \xB7 22 commit sprint \xB7 \u6574\u5957 admin shell + 10 \u500B page \u91CD\u69CB"},{t:"feat",l:"\u2318K \u547D\u4EE4\u9762\u677F \xB7 effects 8-card live preview \xB7 Edge state pages"},{t:"feat",l:"Slido extension v0.2.0 + Fire Token shared bearer + Audit timeline"},{t:"feat",l:"Sidebar \u6574\u4F75 \xB7 20 \u2192 17 row \xB7 history/viewer-config \u52A0 2-tab strip"}]},{v:"4.8.7",d:"2026-04-22",tag:"",notes:[{t:"feat",l:"Design tokens (shared/tokens.css) \xB7 type scale \xB7 4px spacing grid"},{t:"feat",l:"Effects .dme \u71B1\u63D2\u62D4 \xB7 8 \u500B\u5167\u5EFA\u6548\u679C \xB7 5 \u79D2\u6383\u76EE\u9304"},{t:"fix",l:"WebKit slider track \u986F\u793A cyan progress"}]},{v:"4.8.0",d:"2026-04-18",tag:"",notes:[{t:"feat",l:"WS Token live-state auth \xB7 \u6301\u4E45\u5316 + chmod 0o600"},{t:"feat",l:"ProxyFix wrapper \xB7 X-Forwarded-For \u4FE1\u4EFB"},{t:"fix",l:"graceful-degradation on unwritable disk"}]},{v:"4.6.0",d:"2026-04-19",tag:"",notes:[{t:"feat",l:"Electron build \xB7 macOS / Windows / Ubuntu \xB7 6 binaries"},{t:"feat",l:"auto-update flow \xB7 GitHub Release manifest"},{t:"feat",l:"skip-link \xB7 WCAG \xB7 prefers-reduced-motion"}]}],P=[{n:"Flask",v:"3.x",l:"BSD-3"},{n:"Electron",v:"32.x",l:"MIT"},{n:"Tailwind CSS",v:"3.x",l:"MIT"},{n:"Playwright",v:"1.x",l:"Apache-2.0"},{n:"Werkzeug",v:"3.x",l:"BSD-3"},{n:"websockets",v:"12.x",l:"BSD-3"},{n:"marshmallow",v:"3.x",l:"MIT"}],R="danmu.about.lastUpdateCheck",x={serverStartedAt:0,serverTime:0,appVersion:"\u2014",latestVersion:null,lastCheckedAt:0,isLatest:null};function D(){return`
      <div id="${u}" style="display:none" class="admin-about-page hud-page-stack lg:col-span-2">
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
                <span class="v" style="grid-column: span 2" data-about-admin-url>${g(location.origin+"/admin/")}</span>
              </div>
            </div>
          </article>

          <article class="admin-about-changelog">
            <div class="admin-about-changelog-head">
              <span class="admin-ui-monolabel">${ServerI18n.t("uiSectionChangelog")}</span>
              <a class="admin-about-changelog-more" href="${T}/releases" target="_blank" rel="noopener noreferrer">${ServerI18n.t("aboutFullChangelog")}</a>
            </div>
            ${F.slice(0,4).map(E=>`
              <div class="admin-about-cl-entry" data-about-changelog-item>
                <div class="admin-about-cl-head">
                  <span class="ver">v${g(E.v)}</span>
                  ${E.tag==="current"?'<span class="cur">'+ServerI18n.t("aboutCurrentVersion")+"</span>":""}
                  <span class="date">${g(E.d)}</span>
                </div>
                <div class="admin-about-cl-notes">
                  ${E.notes.slice(0,3).map(p=>`
                    <div class="admin-about-cl-row">
                      <span class="tag tag-${g(p.t)}">${g(p.t.toUpperCase())}</span>
                      <span class="msg">${g(p.l)}</span>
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
              ${P.slice(0,6).map(E=>`
                <div class="admin-about-oss-row">
                  <span class="n">${g(E.n)}</span>
                  <span class="v">${g(E.v)}</span>
                  <span class="l">${g(E.l)}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </div>`}function L(E){if(!E||E<0)return"\u2014";let p=Math.floor(E/86400),o=Math.floor(E%86400/3600),h=Math.floor(E%3600/60);return p>0?`${p}d ${o}h`:o>0?`${o}h ${h}m`:`${h}m`}function _(){let E=document.querySelector("[data-about-tag]"),p=document.querySelector("[data-about-build]"),o=document.querySelector("[data-about-uptime]"),h=document.querySelector("[data-about-update]"),c=document.querySelector("[data-about-checked]"),a=document.querySelector("[data-about-env]"),i=document.querySelector("[data-about-ws-path]");if(E&&(E.textContent=`v${x.appVersion}`),p){let d=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production";p.textContent=`BUILD \xB7 ${d} \xB7 stable channel`,a&&(a.textContent=d)}if(o){let d=x.serverStartedAt?x.serverTime-x.serverStartedAt:0;o.textContent=L(d)}if(h&&(x.isLatest===!0?h.textContent=ServerI18n.t("aboutIsLatestYes"):x.isLatest===!1?h.textContent=ServerI18n.t("aboutHasNewVersion",{v:x.latestVersion||""}):h.textContent="\u2014",h.style.color=x.isLatest===!0?"var(--hud-lime)":x.isLatest===!1?"var(--hud-amber)":""),c&&(c.textContent=x.lastCheckedAt?ServerI18n.t("aboutCheckedAgo",{t:k(x.lastCheckedAt)}):ServerI18n.t("aboutNeverChecked")),i){let d=window.DANMU_CONFIG||{};i.textContent=d.wsPath||"/ws"}}function k(E){let p=Number(E)||0;if(!p)return"\u2014";let o=String(p).length>12?p:p*1e3,h=(Date.now()-o)/1e3;return h<60?ServerI18n.t("aboutDeltaSec",{n:Math.floor(h)}):h<3600?ServerI18n.t("aboutDeltaMin",{n:Math.floor(h/60)}):h<86400?ServerI18n.t("aboutDeltaHour",{n:Math.floor(h/3600)}):ServerI18n.t("aboutDeltaDay",{n:Math.floor(h/86400)})}function v(E,p){let o=i=>String(i||"").replace(/^v/i,"").split("-")[0].split(".").map(function(d){return parseInt(d,10)||0}),h=o(E),c=o(p),a=Math.max(h.length,c.length);for(let i=0;i<a;i++){let d=h[i]||0,r=c[i]||0;if(d>r)return!0;if(d<r)return!1}return!1}async function B({silent:E}={}){E||window.showToast&&window.showToast(ServerI18n.t("aboutToastChecking"),!0);try{let p=await fetch("https://api.github.com/repos/guan4tou2/danmu-desktop/releases/latest",{headers:{Accept:"application/vnd.github+json"}});if(!p.ok)throw new Error("HTTP "+p.status);let h=((await p.json()).tag_name||"").replace(/^v/i,"");x.latestVersion=h,x.lastCheckedAt=Date.now(),x.isLatest=!v(h,x.appVersion);try{localStorage.setItem(R,JSON.stringify({ts:x.lastCheckedAt,latest:h,isLatest:x.isLatest}))}catch{}_(),E||window.showToast&&window.showToast(x.isLatest?ServerI18n.t("aboutToastLatest",{v:x.appVersion}):ServerI18n.t("aboutToastNewVersion",{tag:h}),!0)}catch(p){E||window.showToast&&window.showToast(ServerI18n.t("aboutToastCheckFailed",{msg:p.message||""}),!1)}}function S(){try{let E=localStorage.getItem(R);if(!E)return;let p=JSON.parse(E);x.latestVersion=p.latest,x.lastCheckedAt=Number(p.ts)||0,x.isLatest=!!p.isLatest}catch{}}async function $(){try{let E=await fetch("/admin/metrics",{credentials:"same-origin"});if(!E.ok)return;let p=await E.json();x.serverStartedAt=Number(p.server_started_at)||0,x.serverTime=Number(p.server_time)||Date.now()/1e3,_()}catch{}}function M(){let E=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.environment||"production",p=x.serverStartedAt?x.serverTime-x.serverStartedAt:0,o=(navigator.userAgent||"").slice(0,200),h=[`${f} v${x.appVersion}`,`Channel: ${E}`,`Uptime: ${L(p)}`,`User-Agent: ${o}`,`URL: ${location.origin}`].join(`
`);window.AdminUtils.copyText(h,ServerI18n.t("aboutToastCopied"))}function j(){let E=document.getElementById("settings-grid");if(!E||document.getElementById(u))return;E.insertAdjacentHTML("beforeend",D()),x.appVersion=window.DANMU_CONFIG&&(window.DANMU_CONFIG.appVersion||window.DANMU_CONFIG.app_version)||"\u2014",S(),_();let p=document.getElementById(u);p&&p.addEventListener("click",function(o){let h=o.target.closest("[data-about-action]");if(!h)return;let c=h.dataset.aboutAction;c==="copy"?M():c==="check-update"?B({silent:!1}):c==="setup-wizard"?window.AdminSetupWizard&&typeof window.AdminSetupWizard.open=="function"&&window.AdminSetupWizard.open():c==="onboarding"&&window.AdminOnboarding&&typeof window.AdminOnboarding.start=="function"&&(window.AdminOnboarding.reset(),window.AdminOnboarding.start())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",j),j(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(u),intervalMs:3e4,tick:$}))})})()});var Vt=be(()=>{(function(){"use strict";let u="admin-setup-wizard-root",g="danmu.setupWizard.completed",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},T=[{id:"server",labelKey:"setupWizardStepServer"},{id:"theme",labelKey:"setupWizardStepTheme"},{id:"moderation",labelKey:"setupWizardStepModeration"},{id:"done",labelKey:"setupWizardStepDone"}],F=[{name:"default",labelKey:"setupWizardThemeDefaultLabel",descriptionKey:"setupWizardThemeDefaultDesc",colors:["#7dd3fc","#e2e8f0","#fbbf24","#86efac"]},{name:"neon",labelKey:"setupWizardThemeNeonLabel",descriptionKey:"setupWizardThemeNeonDesc",colors:["#38bdf8","#fbbf24","#86efac","#f87171"]},{name:"retro",labelKey:"setupWizardThemeRetroLabel",descriptionKey:"setupWizardThemeRetroDesc",colors:["#f97316","#facc15","#fb7185","#60a5fa"]},{name:"cinema",labelKey:"setupWizardThemeCinemaLabel",descriptionKey:"setupWizardThemeCinemaDesc",colors:["#f5d08a","#fef3c7","#94a3b8","#e5e7eb"]}];function P(s){return s?s.label?s.label:s.labelKey?ServerI18n.t(s.labelKey):s.name||s.id||"\u2014":"\u2014"}function R(s){return s?s.descriptionKey?ServerI18n.t(s.descriptionKey):s.description||"":""}let x={open:!1,step:0,themes:F.slice(),activeTheme:F[0].name,selectedTheme:F[0].name,publicUrl:"",publicUrlWarning:"",moderationRules:[{id:"ratelimit",labelKey:"setupWizardModRateLimitLabel",descKey:"setupWizardModRateLimitDesc",route:"moderation/ratelimit"},{id:"words",labelKey:"setupWizardModSensitiveLabel",descKey:"setupWizardModSensitiveDesc",route:"moderation/blacklist"},{id:"bans",labelKey:"setupWizardModFingerprintLabel",descKey:"setupWizardModFingerprintDesc",route:"moderation/bans"}],readiness:null};function D(){x.publicUrl||(x.publicUrl=window.location.origin+"/"),fetch("/admin/qr/public",{credentials:"same-origin"}).then(s=>s.ok?s.json():null).then(s=>{if(!s||!s.url)return;let t=s.url+"/",n="";s.source==="unavailable"&&(n=s.blocked_host?ServerI18n.t("joinUrlNotTrusted",{host:s.blocked_host}):ServerI18n.t("joinUrlLocalOnly")),!(t===x.publicUrl&&n===x.publicUrlWarning)&&(x.publicUrl=t,x.publicUrlWarning=n,x.open&&S())}).catch(()=>{})}function L(){let s=(window.location.hash.match(/^#\/(\w[\w-]*)/)||[])[1]||"";s==="setup"&&!x.open?k():s!=="setup"&&x.open&&v({silent:!0})}let _;function k(){x.open||(_=document.activeElement),x.open=!0,x.step=0,D(),document.body.dataset.setupWizardOpen="1",document.getElementById(u)||(document.body.insertAdjacentHTML("beforeend",B()),c()),i(),M(),S(),document.querySelector(".admin-setup-close")?.focus({preventScroll:!0})}function v(s){let t=s&&s.silent;x.open=!1,document.body.dataset.setupWizardOpen="";let n=document.getElementById(u);if(n&&n.remove(),_?.isConnected&&_.focus({preventScroll:!0}),_=null,!t&&window.location.hash==="#/setup"){try{history.replaceState(null,"","#/dashboard")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function B(){return`
      <div id="${u}" class="admin-setup-overlay" role="dialog" aria-modal="true" aria-labelledby="setup-wiz-title">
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
            ${T.map(function(s,t){return`
                <div class="admin-setup-step" data-step-index="${t}">
                  <span class="bullet">${t+1}</span>
                  <span class="lbl">${f(ServerI18n.t(s.labelKey))}</span>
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
      </div>`}function S(){let s=document.getElementById(u);if(!s)return;s.querySelectorAll(".admin-setup-step").forEach(function(C,O){C.classList.toggle("is-done",O<x.step),C.classList.toggle("is-active",O===x.step),O===x.step?C.setAttribute("aria-current","step"):C.removeAttribute("aria-current")}),s.querySelectorAll(".admin-setup-step-sep").forEach(function(C,O){C.classList.toggle("is-done",O<x.step)});let t=s.querySelector("[data-setup-meta]");t&&(t.textContent=ServerI18n.t("setupWizardStepMeta",{current:x.step+1,total:T.length}));let n=s.querySelector('[data-setup-action="prev"]');n&&(n.disabled=x.step===0);let e=s.querySelector('[data-setup-action="next"]');if(e){let C=T[x.step].id;e.textContent=ServerI18n.t("setupWizardNext")}let l=s.querySelector("[data-setup-foot]");l&&(l.hidden=T[x.step].id==="done");let w=s.querySelector("[data-setup-content]");if(!w)return;let A=T[x.step].id,b=w.contains(document.activeElement)&&document.activeElement.matches("[data-setup-theme]");A==="server"?w.innerHTML=$():A==="moderation"?w.innerHTML=j():A==="theme"?w.innerHTML=o():w.innerHTML=h(),a(A),b&&w.querySelector("[data-setup-theme].is-selected")?.focus({preventScroll:!0}),A==="done"&&w.querySelector("[data-setup-complete-cta]")?.focus()}function $(){let s=x.readiness,t=s?Number(s.overlay_count)||0:null,n=t!==null&&t>0,l=[{ok:!x.publicUrlWarning,title:ServerI18n.t("setupWizardReadyServer"),value:x.publicUrlWarning||x.publicUrl},{ok:n,unknown:t===null,title:ServerI18n.t("setupWizardReadyDisplay"),value:n?ServerI18n.t("setupWizardReadyDisplayOk",{n:t}):ServerI18n.t("setupWizardReadyDisplayNone"),goto:"#/overlay"},{ok:!!(x.activeTheme||x.selectedTheme),title:ServerI18n.t("setupWizardReadyTheme"),value:P(x.themes.filter(function(w){return(w.name||w.id)===(x.selectedTheme||x.activeTheme)})[0]||x.themes[0])},{ok:!1,title:ServerI18n.t("setupWizardReadyViewerTest"),value:ServerI18n.t("setupWizardReadyViewerTestDesc"),goto:"#/viewer"}].map(function(w){let A=w.unknown?"is-unknown":w.ok?"is-done":"is-pending",b=w.unknown?"?":w.ok?"\u2713":"!",C='<span class="admin-setup-ready-title">'+f(w.title)+'</span><span class="admin-setup-ready-value">'+f(w.value||"")+"</span>",O=w.goto?'<a class="admin-setup-ready-go" href="'+w.goto+'" data-setup-goto="'+w.goto+'">'+f(ServerI18n.t("setupWizardModGo"))+'<span aria-hidden="true">\u203A</span></a>':"";return'<div class="admin-setup-ready-row '+A+'"><span class="admin-setup-ready-mark" aria-hidden="true">'+b+"</span>"+C+O+"</div>"}).join("");return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${f(ServerI18n.t("setupWizardStepServer"))}</h2>
        <p class="admin-setup-step-desc">${f(ServerI18n.t("setupWizardServerDesc"))}</p>
        <div class="admin-setup-ready-list">${l}</div>
      </div>`}async function M(){try{let s=await fetch("/overlay_status",{credentials:"same-origin"});if(!s.ok)throw new Error("HTTP "+s.status);let t=await s.json();x.readiness={overlay_count:Number(t.overlay_count)||0,mode:t.mode||""}}catch{x.readiness=null}x.open&&T[x.step].id==="server"&&S()}function j(){let s=x.moderationRules.map(function(t){return`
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
        <div class="admin-setup-mod-list">${s}</div>
      </div>`}let E=["default","neon","retro","cinema"];function p(){let s={};return(x.themes||[]).forEach(function(t){s[t.name||t.id]=t}),E.map(function(t){let n=F.filter(function(l){return l.name===t})[0],e=s[t];return n?{name:t,label:e&&e.label,labelKey:n.labelKey,descriptionKey:n.descriptionKey,colors:n.colors}:e}).filter(Boolean)}function o(){let s=p();return`
      <div class="admin-setup-step-pad">
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardThemeStepTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardThemeDesc")}</p>
        <div class="admin-setup-theme-grid">
          ${s.map(function(t){let n=t.name||t.id||"",e=(x.selectedTheme||x.activeTheme)===n,l=(t.colors||[]).slice(0,4);return`
              <button type="button" class="admin-setup-theme-card${e?" is-selected":""}" aria-pressed="${e}" data-setup-theme="${f(n)}">
                ${e?'<span class="admin-setup-theme-check">\u2713</span>':""}
                <div class="admin-setup-theme-swatch">
                  ${l.map(function(w,A){let b=["+1",ServerI18n.t("setupWizardThemeSwatchLaugh"),"\u{1F525}","\u2728"];return`<span class="admin-setup-theme-swatch-token" style="color:${f(w)};font-size:${10+A*2}px;text-shadow:0 0 6px ${f(w)}66;">${b[A]||"\xB7"}</span>`}).join("")}
                </div>
                <div class="admin-setup-theme-name">${f(P(t))}</div>
                <div class="admin-setup-theme-sub">${f(R(t))}</div>
              </button>`}).join("")}
        </div>
      </div>`}function h(){let s=(function(){for(let t=0;t<x.themes.length;t+=1){let n=x.themes[t];if((n.name||n.id)===(x.selectedTheme||x.activeTheme))return P(n)}return x.selectedTheme||x.activeTheme||"\u2014"})();return`
      <div class="admin-setup-step-pad admin-setup-done">
        <div class="admin-setup-done-icon">\u2713</div>
        <h2 class="admin-setup-step-title">${ServerI18n.t("setupWizardDoneTitle")}</h2>
        <p class="admin-setup-step-desc">${ServerI18n.t("setupWizardDoneDesc")}</p>
        <div class="admin-setup-done-summary">
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepServer")}</span><span class="v">${f(x.publicUrlWarning||x.publicUrl)}</span></div>
          <div class="row"><span class="k">${ServerI18n.t("setupWizardStepTheme")}</span><span class="v">${f(s)}</span></div>
        </div>
        <div class="admin-setup-done-next">
          <a class="admin-setup-done-link" href="#/moderation" data-setup-goto="#/moderation">${f(ServerI18n.t("setupWizardStepModeration"))}<span aria-hidden="true">\u203A</span></a>
          <a class="admin-setup-done-link" href="#/overlay" data-setup-goto="#/overlay">${f(ServerI18n.t("adminRouteTitle_overlay"))}<span aria-hidden="true">\u203A</span></a>
        </div>
        <button type="button" class="admin-setup-done-cta" data-setup-complete-cta>${ServerI18n.t("setupWizardEnterConsole")}</button>
      </div>`}function c(){let s=document.getElementById(u);s&&(s.addEventListener("keydown",function(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),v();return}if(t.key!=="Tab")return;let n=[...s.querySelectorAll("button:enabled, a[href], input:enabled, select:enabled")].filter(w=>w.getClientRects().length&&w.tabIndex>=0),e=n[0],l=n[n.length-1];(t.shiftKey&&t.target===e||!t.shiftKey&&t.target===l)&&(t.preventDefault(),(t.shiftKey?l:e).focus())}),s.addEventListener("click",function(t){if(t.target===s){v();return}let n=t.target.closest("[data-setup-action]");if(n){if(n.dataset.setupAction==="close"){v();return}if(n.dataset.setupAction==="prev"&&x.step>0){x.step-=1,S();return}n.dataset.setupAction==="next"&&r()}}))}function a(s){let t=document.getElementById(u);if(t){if(s==="moderation"||s==="done"||s==="server"){if(t.querySelectorAll("[data-setup-goto]").forEach(function(n){n.addEventListener("click",function(){v();let e=n.dataset.setupGoto;e&&(window.location.hash=e)})}),s==="done"){let n=t.querySelector("[data-setup-complete-cta]");n&&n.addEventListener("click",m)}return}if(s==="theme"){t.querySelectorAll("[data-setup-theme]").forEach(function(n){n.addEventListener("click",function(){x.selectedTheme=n.dataset.setupTheme||x.selectedTheme,S()})});return}}}async function i(){try{let s=await fetch("/admin/themes",{credentials:"same-origin"});if(!s.ok)return;let t=await s.json(),n=Array.isArray(t.themes)?t.themes:[];if(!n.length)return;x.themes=n.map(function(e){return{name:e.name||e.id||"",label:e.label||e.display_name||e.name||"",description:e.description||"",colors:e.preview_colors||e.colors||e.palette||F[0].colors}}),x.activeTheme=t.active||x.themes[0]&&x.themes[0].name||x.activeTheme,x.selectedTheme||(x.selectedTheme=x.activeTheme),x.open&&T[x.step].id==="theme"&&S()}catch{}}async function d(){if(!x.selectedTheme||x.selectedTheme===x.activeTheme)return!0;try{let s=await window.csrfFetch("/admin/themes/active",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:x.selectedTheme})});if(!s.ok)throw new Error("HTTP "+s.status);return x.activeTheme=x.selectedTheme,window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplied"),!0),!0}catch{return window.showToast&&window.showToast(ServerI18n.t("setupWizardToastThemeApplyFailed"),!1),!1}}async function r(){if(!(T[x.step].id==="theme"&&!await d())){if(x.step<T.length-1){x.step+=1,S();return}m()}}function m(){try{localStorage.setItem(g,"1")}catch{}window.showToast&&window.showToast(ServerI18n.t("setupWizardToastComplete"),!0),v()}window.AdminSetupWizard={open:function(){try{history.replaceState(null,"","#/setup")}catch{}k()},close:function(){v()},isCompleted:function(){try{return!!localStorage.getItem(g)}catch{return!1}},__setCapabilityForTest:function(){}};function y(){window.addEventListener("hashchange",L),L()}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&y()})})()});var zt=be(()=>{(function(){"use strict";let u="sec-poll-deepdive-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(S){return String(S).replace(/[&<>"']/g,function($){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[$]})},f=null;function T(){return`
      <div id="${u}" style="display:none" class="admin-pdd-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title" data-pdd-title>${ServerI18n.t("adminRouteTitle_poll-deepdive")}</h2>
          <!-- \u8FD4\u56DE\u9023\u7D50\u5728\u5361\u7247\u9801\u9996\uFF08\u2039 \u6295\u7968\uFF0C\u8A2D\u8A08\u7A3F 08 \xB7 P1\uFF09\u2014\u2014\u9019\u88E1\u518D\u653E\u4E00\u500B
               \u300C\u2190 \u56DE\u6295\u7968\u5217\u8868\u300D\u662F\u540C\u4E00\u4EF6\u4E8B\u8AAA\u5169\u6B21\u3002 -->
          <p class="admin-ui-page-note" data-pdd-note>${ServerI18n.t("pollDeepdivePageNote")}</p>
        </div>

        <div class="admin-pdd-grid" data-pdd-grid>
          <div class="admin-pdd-loading">${ServerI18n.t("pollDeepdiveLoadingText")}</div>
        </div>
      </div>`}function F(S){if(S.innerHTML="",!window.AdminEmpty){S.innerHTML='<div class="admin-pdd-loading">'+ServerI18n.t("pollDeepdiveEmptyTitle")+"</div>";return}let $=window.AdminEmpty.renderCustom({icon:"\u25CC",title:ServerI18n.t("pollDeepdiveEmptyTitle"),desc:ServerI18n.t("pollDeepdiveEmptyDesc"),actionLabel:ServerI18n.t("pollDeepdiveEmptyActionLabel"),action:()=>{location.hash="#/polls"}});$.classList.add("lg:col-span-2"),$.dataset.emptyKind="poll-deepdive",S.appendChild($)}let P=["var(--color-ink-success)","var(--color-ink-accent)","var(--color-ink-warning)","var(--color-danger)"];function R(S){return S?new Date(S*1e3).toLocaleTimeString(window.ServerI18n&&ServerI18n.dateLocale&&ServerI18n.dateLocale()||void 0,{hour:"2-digit",minute:"2-digit"}):""}function x(S){if(!S||S.length<2)return"";let $=Math.max.apply(null,S.map(function(o){return o.n}).concat([1])),M=100,j=32,E=M/(S.length-1),p=S.map(function(o,h){let c=(h*E).toFixed(2),a=(j-o.n/$*(j-2)-1).toFixed(2);return c+","+a});return'<svg class="admin-pdd-timeline-svg" viewBox="0 0 '+M+" "+j+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+p.join(" ")+'" /></svg>'}function D(S){let $=S.state||(S.active?"active":"ended"),M=S.question||"\u2014",j=Array.isArray(S.options)?S.options:[],E=function(s){return Number(s.votes!=null?s.votes:s.count)||0},p=j.reduce(function(s,t){return s+E(t)},0),o=$==="active"?ServerI18n.t("pollDeepdiveStateActive"):ServerI18n.t("pollDeepdiveStateEnded",{time:R(S.ended_at)}),h=(function(){let s=Number(S.started_at)||0;if(!s)return"\u2014";let t=$==="active"?Date.now()/1e3:Number(S.ended_at)||s,n=Math.max(0,Math.floor(t-s));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")})(),c=Number(window._lastOverlayCount)||0,a=c>0?Math.round(p/c*100)+"%":"\u2014",i=c>0?ServerI18n.t("pollDeepdiveParticipationSub",{total:p,audience:c}):ServerI18n.t("pollDeepdiveParticipationUnknown"),d=(function(){let s=Array.isArray(S.questions)?S.questions:[],t=0;for(let n of s)t+=Number(n.duplicate_attempts)||0;return s.length||(t=Number(S.duplicate_attempts)||0),t})(),r=j.map(function(s,t){let n=E(s),e=p>0?n/p*100:0,l=P[t%P.length];return`
        <div class="admin-pdd-row">
          <div class="admin-pdd-row-head">
            <span class="lbl">${g(s.label||s.text||s.key||ServerI18n.t("pollDeepdiveOptionFallbackLabel",{n:t+1}))}</span>
            <span class="votes">${n} \xB7 ${e.toFixed(0)}%</span>
          </div>
          <div class="admin-pdd-row-bar">
            <div class="admin-pdd-row-fill" style="width:${e.toFixed(2)}%;background:${l}"></div>
          </div>
        </div>`}).join(""),m=Array.isArray(S.vote_timeline)?S.vote_timeline:[],y=m.length>=2?x(m):'<div class="admin-pdd-timeline-empty">'+ServerI18n.t("pollDeepdiveTimelineTooShort")+"</div>";return`
      <div class="admin-pdd-main">
        <article class="admin-pdd-card admin-pdd-header">
          <a class="admin-pdd-back" href="#/polls">\u2039 ${ServerI18n.t("adminNavPolls")}</a>
          <div class="admin-pdd-question">${g(M)}</div>
          <div class="admin-pdd-state">${g(o)}</div>
          <div class="admin-pdd-headactions">
            <button type="button" class="admin-ui-action" data-pdd-action="export-csv">${ServerI18n.t("pollDeepdiveExportCsvBtn")}</button>
            <button type="button" class="admin-ui-action is-primary" data-pdd-action="push">${ServerI18n.t("pollDeepdivePushBtn")}</button>
          </div>
        </article>

        <div class="admin-pdd-kpis">
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiTotalVotes")}</div><div class="v">${p}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiParticipation")}</div><div class="v">${a}</div><div class="sub">${g(i)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuration")}</div><div class="v">${g(h)}</div></div>
          <div class="admin-pdd-kpi"><div class="k">${ServerI18n.t("pollDeepdiveKpiDuplicates")}</div><div class="v">${d}</div><div class="sub">${ServerI18n.t("pollDeepdiveKpiDuplicatesSub")}</div></div>
        </div>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecDistribution")}</div>
          <div class="admin-pdd-rows">
            ${j.length?r:'<div class="admin-pdd-empty-rows">'+ServerI18n.t("pollDeepdiveNoOptions")+"</div>"}
          </div>
        </article>

        <article class="admin-pdd-card">
          <div class="admin-pdd-seclabel">${ServerI18n.t("pollDeepdiveSecTimeline")}</div>
          <div class="admin-pdd-timeline">${y}</div>
        </article>
      </div>`}function L(){let S=document.querySelector("[data-pdd-grid]");if(S){if(!f||!f.poll_id){F(S);return}S.innerHTML=D(f)}}async function _(){try{let S=await fetch("/admin/poll/status",{credentials:"same-origin"});if(!S.ok)return;f=await S.json(),L()}catch{}}function k(){if(!f||!Array.isArray(f.options)){window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastNoData"),!1);return}let S=[["option_label","votes","percentage"]],$=f.options.reduce(function(o,h){return o+(Number(h.votes!=null?h.votes:h.count)||0)},0);f.options.forEach(function(o,h){let c=Number(o.votes!=null?o.votes:o.count)||0,a=$>0?(c/$*100).toFixed(2):"0.00";S.push([o.label||"option_"+(h+1),c,a])});let M=S.map(function(o){return o.map(window.AdminUtils.csvCell).join(",")}).join(`
`),j=new Blob([M],{type:"text/csv;charset=utf-8"}),E=URL.createObjectURL(j),p=document.createElement("a");p.href=E,p.download="poll-"+(f.poll_id||"current")+".csv",document.body.appendChild(p),p.click(),document.body.removeChild(p),setTimeout(function(){URL.revokeObjectURL(E)},1e3),window.showToast&&window.showToast(ServerI18n.t("pollDeepdiveToastCsvExported"),!0)}async function v(){try{let S=await window.csrfFetch("/admin/poll/broadcast",{method:"POST"});if(!S.ok)throw new Error("HTTP "+S.status);window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushDone"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("pollDeepdivePushFailed"),!1)}}function B(){let S=document.getElementById("settings-grid");if(!S||document.getElementById(u))return;S.insertAdjacentHTML("beforeend",T());let $=document.getElementById(u);$&&$.addEventListener("click",function(M){let j=M.target.closest("[data-pdd-action]");j&&(j.dataset.pddAction==="export-csv"?k():j.dataset.pddAction==="push"&&v())})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",B),B(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(u),intervalMs:5e3,tick:_}))})})()});var Jt=be(()=>{(function(){"use strict";let u="admin-message-drawer-root",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(i){return String(i).replace(/[&<>"']/g,function(d){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[d]})},T={open:!1,entry:null,fingerprintRecord:null,sameFpEntries:[]},F=null;function P(i){let d=i.detail&&i.detail.entry;d&&(T.open||(F=document.activeElement),T.entry=d,R(),d.data&&d.data.fingerprint&&_(d.data.fingerprint),k(d))}function R(){T.open=!0,document.body.dataset.messageDrawerOpen="1",document.getElementById(u)||(document.body.insertAdjacentHTML("beforeend",v()),B()),S();let i=document.querySelector("#"+u+" .admin-msgd-v4__close")||document.querySelector("#"+u+" button");if(i)try{i.focus({preventScroll:!0})}catch{}}function x(){T.open=!1,document.body.dataset.messageDrawerOpen="";let i=document.getElementById(u);if(i&&i.remove(),F&&typeof F.focus=="function"&&document.contains(F))try{F.focus({preventScroll:!0})}catch{}F=null}function D(i){if(!T.open)return;if(i.key==="Escape"){x();return}let d=document.activeElement,r=d?(d.tagName||"").toLowerCase():"";if(!(d&&(d.isContentEditable||r==="input"||r==="textarea"||r==="select"))){if(i.key==="ArrowLeft"||i.key==="k"){L(-1),i.preventDefault();return}if(i.key==="ArrowRight"||i.key==="j"){L(1),i.preventDefault();return}}}function L(i){if(!T.entry)return;let d=[];if(window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(d=window.AdminLiveFeed.getEntries()),!d.length)return;let r=d.findIndex(function(s){return s.id===T.entry.id});if(r<0)return;let m=r+-i;if(m<0||m>=d.length){window.showToast&&window.showToast(i<0?ServerI18n.t("msgDrawerNavAtNewest"):ServerI18n.t("msgDrawerNavAtOldest"),!1);return}let y=d[m];T.entry=y,T.fingerprintRecord=null,k(y),S(),y.data&&y.data.fingerprint&&_(y.data.fingerprint)}async function _(i){try{let d=await fetch("/admin/fingerprints?limit=500",{credentials:"same-origin"});if(!d.ok)return;let r=await d.json(),y=(Array.isArray(r.records)?r.records:[]).find(function(s){return s.fingerprint===i});T.fingerprintRecord=y||null,S()}catch{}}function k(i){let d=i.data&&i.data.fingerprint;if(!d){T.sameFpEntries=[];return}let r=[];window.AdminLiveFeed&&typeof window.AdminLiveFeed.getEntries=="function"&&(r=window.AdminLiveFeed.getEntries()),T.sameFpEntries=r.filter(function(m){return(m.data&&m.data.fingerprint||m.fingerprint||"")===d}).slice(0,8)}function v(){return`
      <div id="${u}" class="admin-msgd-overlay" role="dialog" aria-modal="true" aria-labelledby="msgd-title">
        <div class="admin-msgd-backdrop" data-msgd-action="close"></div>
        <aside class="admin-msgd-drawer" data-msgd-body></aside>
      </div>`}function B(){let i=document.getElementById(u);i&&i.addEventListener("click",function(d){let r=d.target.closest("[data-msgd-action]");if(!r)return;d.stopPropagation();let m=r.dataset.msgdAction;m==="close"?x():m==="ban-fp"?p():m==="ban-fp-quick"?E():m==="recall-msg"?h():m==="blacklist-kw"?c():m==="reply"?a():m==="prev"?L(-1):m==="next"&&L(1)})}function S(){let i=document.getElementById(u);if(!i)return;let d=i.querySelector("[data-msgd-body]");d&&(d.innerHTML=$())}function $(){let i=T.entry;if(!i)return`<div class="admin-msgd-empty">${ServerI18n.t("msgDrawerEmptyState")}</div>`;let d=i.data||{},r=d.fingerprint||"\u2014",m=r==="\u2014"?"\u2014":r.slice(0,8),y=r==="\u2014"?"\u2014":r.slice(0,12),s=i.ts?M(i.ts):"\u2014",t=d.nickname||ServerI18n.t("msgDrawerAnonymous"),n=T.fingerprintRecord||{},e=Number(n.message_count)||0,l=Number(n.violation_count)||0,w=T.sameFpEntries||[],A=w.length?Math.round(w.reduce((C,O)=>C+((O.data||O).text||"").length,0)/w.length):(d.text||"").length,b=0;for(let C=0;C<r.length;C++)b=b*31+r.charCodeAt(C)&65535;return b=b%360,`
      <header class="admin-msgd-v4__topbar">
        <span class="admin-msgd-v4__spacer"></span>
        <button type="button" class="admin-msgd-v4__close" data-msgd-action="close" title="${ServerI18n.t("msgDrawerCloseTitle")}">${window.AdminUtils.closeIcon}</button>
      </header>

      <div class="admin-msgd-v4__header">
        <span class="admin-msgd-v4__avatar" style="background: oklch(0.65 0.18 ${b})">${f((t||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-msgd-v4__id">
          <div class="admin-msgd-v4__nick">@${f(t)}</div>
          <div class="admin-msgd-v4__fp">fp:${f(y)}</div>
        </div>
        <span class="admin-msgd-v4__ts">${f(s)}</span>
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
          <div><div class="k">${ServerI18n.t("msgDrawerStatTotalMessages")}</div><div class="v">${e||w.length}</div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatAvgLength")}</div><div class="v dim">${A}<span class="u">${ServerI18n.t("msgDrawerCharUnit")}</span></div></div>
          <div><div class="k">${ServerI18n.t("msgDrawerStatSensitiveHits")}</div><div class="v ${l>0?"warn":"good"}">${l}</div></div>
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
    `}function M(i){try{let d=new Date(i),r=String(d.getHours()).padStart(2,"0"),m=String(d.getMinutes()).padStart(2,"0"),y=String(d.getSeconds()).padStart(2,"0");return r+":"+m+":"+y}catch{return"\u2014"}}function j(i){let d;if(typeof i=="number")d=i*1e3;else if(typeof i=="string")d=new Date(i).getTime();else return"\u2014";if(!d)return"\u2014";let r=(Date.now()-d)/1e3;return r<60?ServerI18n.t("msgDrawerSecAgo",{n:Math.floor(r)}):r<3600?ServerI18n.t("msgDrawerMinAgo",{n:Math.floor(r/60)}):r<86400?ServerI18n.t("msgDrawerHourAgo",{n:Math.floor(r/3600)}):ServerI18n.t("msgDrawerDayAgo",{n:Math.floor(r/86400)})}async function E(i,d,r){let m=T.entry&&T.entry.data&&T.entry.data.fingerprint;if(!m)return;let y=parseInt(d||0,10)||0,s=y>0?await window.AdminModeration.banFingerprint(m,y,i):await window.AdminModeration.callBlock("fingerprint",m,i);if(!s.ok){window.showToast&&window.showToast(ServerI18n.t("msgDrawerBanFailed",{msg:s.error||""}),!1);return}let t=r||(y>0?ServerI18n.t("msgDrawerSecondsLabel",{n:y}):ServerI18n.t("msgDrawerPermanent"));window.showToast&&window.showToast(ServerI18n.t("msgDrawerToastBanned",{fp:m.slice(0,8),label:t}),!0),x()}async function p(){let i=T.entry&&T.entry.data||{},d=i.fingerprint||"\u2014";if(d==="\u2014")return;let r=d.slice(0,12),m=i.nickname||ServerI18n.t("msgDrawerAnonymous"),y=0;for(let b=0;b<d.length;b++)y=y*31+d.charCodeAt(b)&65535;y=y%360;let s=document.createElement("div");s.innerHTML=`
      <div class="admin-bancfm-target">
        <span class="admin-bancfm-avatar" style="background: oklch(0.65 0.18 ${y})">${f((m||"?").slice(0,2).toUpperCase())}</span>
        <div class="admin-bancfm-meta">
          <div class="nick">@${f(m)}</div>
          <div class="fp">fp:${f(r)}</div>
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
      <div class="admin-bancfm-warn">${ServerI18n.t("msgDrawerBanWarn")}</div>`;let t=b=>{s.querySelectorAll(".admin-bancfm-dchip").forEach(C=>C.classList.remove("is-active")),b.classList.add("is-active")};if(s.addEventListener("click",b=>{let C=b.target.closest("[data-ban-duration]");C&&t(C)}),s.addEventListener("keydown",b=>{if(b.key!=="Enter"&&b.key!==" ")return;let C=b.target.closest("[data-ban-duration]");C&&(b.preventDefault(),t(C))}),!window.HudConfirm||!await window.HudConfirm.open({icon:"\u2298",title:ServerI18n.t("msgDrawerBanConfirmTitle"),subtitle:ServerI18n.t("cfmSubBanConfirm"),severity:"danger",body:s,confirmLabel:ServerI18n.t("msgDrawerConfirmBan"),cancelLabel:ServerI18n.t("cancel"),width:480}))return;let e=(s.querySelector("[data-ban-reason]")||{}).value||"",l=s.querySelector(".admin-bancfm-dchip.is-active"),w=l&&parseInt(l.dataset.banDuration||"0",10)||0,A=l?l.textContent.trim():ServerI18n.t("msgDrawerPermanent");return E(e.trim(),w,A)}function o(){}async function h(){let i=T.entry,d=i&&i.data&&i.data.message_id;if(!d)return;if(!(await window.AdminModeration.recall(d)).ok){window.showToast&&window.showToast(ServerI18n.t("lfRecallFailed"),!1);return}window.showToast&&window.showToast(ServerI18n.t("lfRecallDone"),!0),x()}async function c(){let i=T.entry&&T.entry.data&&T.entry.data.text;if(!i)return;await window.AdminModeration.blockKeyword(i)&&x()}async function a(){let i=document.querySelector("[data-msgd-reply]"),d=i?i.value.trim():"";if(d)try{let r=await window.csrfFetch("/admin/broadcast/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:d})});if(!r.ok)throw new Error("HTTP "+r.status);window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplySent"),!0),i&&(i.value="")}catch(r){window.showToast&&window.showToast(ServerI18n.t("msgDrawerReplyFailed",{msg:r.message||""}),!1)}}window.AdminMessageDrawer={open:function(i){document.dispatchEvent(new CustomEvent("admin:message-detail-open",{detail:{entry:i}}))},close:x},document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(document.addEventListener("admin:message-detail-open",P),document.addEventListener("keydown",D))})})()});var Yt=be(()=>{(function(){"use strict";let u="danmu.notifications.read",g="danmu.notifications.archived",f=window.AdminUtils&&window.AdminUtils.escapeHtml||function(s){return String(s).replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},T={items:[],refreshTimer:0};function F(s){try{let t=localStorage.getItem(s);if(!t)return new Set;let n=JSON.parse(t);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function P(s,t){try{localStorage.setItem(s,JSON.stringify(Array.from(t)))}catch{}}function R(s){let t=F(u);t.add(s),P(u,t)}async function x(){let s=[D().catch(function(){return[]}),k().catch(function(){return[]}),v().catch(function(){return[]}),B().catch(function(){return[]})],n=(await Promise.all(s)).flat();n.sort(function(e,l){return(l.ts||0)-(e.ts||0)}),T.items=n,E(),h()&&p()}async function D(){let s=await fetch("/admin/integrations/fire-token/audit",{credentials:"same-origin"});if(!s.ok)return[];let t=await s.json();return(Array.isArray(t.events)?t.events:[]).map(function(e,l){let w=(Number(e.ts)||0)*1e3,A="tok-"+(e.ts||l)+"-"+(e.kind||"x"),b=e.kind||"?",C="info",O=ServerI18n.t("notifTitleFireTokenEvent");if(b==="rotated")C="info",O=ServerI18n.t("notifTitleFireTokenRotated");else if(b==="revoked")C="warn",O=ServerI18n.t("notifTitleFireTokenRevoked");else if(b==="toggled"){let Q=e.meta&&e.meta.enabled;C=Q?"good":"warn",O=ServerI18n.t("notifTitleFireTokenToggled",{state:Q?ServerI18n.t("notifStateEnabled"):ServerI18n.t("notifStateDisabled")})}return{id:A,sev:C,src:"Fire Token",ts:w,title:O,desc:ServerI18n.t("notifDescEventType",{kind:b})+(e.meta?" \xB7 "+JSON.stringify(e.meta):""),raw:e}})}function L(s){let t=typeof s=="string"?s:JSON.stringify(s||""),n=5381;for(let e=0;e<t.length;e++)n=(n<<5)+n+t.charCodeAt(e)>>>0;return n.toString(36)}function _(s,t,n){return s+(t.id?String(t.id):n)}async function k(){let s=await fetch("/admin/filters/events",{credentials:"same-origin"});if(!s.ok)return[];let t=await s.json();return(Array.isArray(t.events)?t.events:[]).map(function(e,l){let w=(Number(e.ts)||0)*1e3,A="flt-"+(e.ts||0)+"-"+(e.seq!=null?"s"+e.seq:(e.action||"x")+"-"+L([e.rule_id,e.text_excerpt])),b=e.action||"match";return{id:A,sev:b==="drop"?"warn":"info",src:"Moderation",ts:w,title:ServerI18n.t("notifTitleFilterHit",{action:b}),desc:ServerI18n.t("notifDescFilterHit",{rule:e.rule_id||"?",text:(e.text_excerpt||"").slice(0,60)}),raw:e}})}async function v(){let s=await fetch("/admin/audit?source=webhooks&limit=100",{credentials:"same-origin"});if(!s.ok)return[];let t=await s.json();return(Array.isArray(t.events)?t.events:[]).map(function(e,l){let w=(Number(e.ts)||0)*1e3,A=String(e.kind||"?");return{id:_("wh-",e,(e.ts||0)+"-"+A+"-"+L([e.actor,e.meta])),sev:A==="unregister"?"warn":"info",src:"Webhooks",ts:w,title:ServerI18n.t("notifTitleWebhookEvent",{kind:A}),desc:ServerI18n.t("notifDescWebhookEvent",{actor:e.actor||"system"})+(e.meta?" \xB7 "+JSON.stringify(e.meta):""),raw:e}})}async function B(){let s=await fetch("/admin/audit?limit=120",{credentials:"same-origin"});if(!s.ok)return[];let t=await s.json(),n=Array.isArray(t.events)?t.events:[],e=new Set(["auth","broadcast","system","session","sessions"]);return n.filter(function(l){return e.has(String(l.source||""))?!(String(l.source)==="auth"&&(l.kind==="login"||l.kind==="logout")):!1}).map(function(l){let w=(Number(l.ts)||0)*1e3,A=String(l.kind||"?"),b=_("sys-",l,(l.ts||0)+"-"+(l.source||"x")+"-"+A+"-"+L([l.actor,l.meta])),C=A==="login_failed"?"warn":"info",O=l.source==="broadcast"&&A==="mode_changed"?l.meta?.to:null;return{id:b,sev:C,src:"System",ts:w,title:O==="live"?ServerI18n.t("uiDisplayEnabled"):O==="standby"?ServerI18n.t("uiDisplayOff"):ServerI18n.t("notifTitleSystemEvent",{kind:A}),desc:ServerI18n.t("notifDescSystemEvent",{source:l.source||"?",actor:l.actor||"system"}),raw:l}})}let S="admin-notif-panel",$={Moderation:{key:"adminNavModeration",hash:"#/moderation"},Webhooks:{key:"adminNavIntegrations",hash:"#/system/webhooks"},"Fire Token":{key:"adminNavIntegrations",hash:"#/system/integrations"},System:{key:"adminNavSystem",hash:"#/events"}};function M(s){let t=$[s];return t?ServerI18n.t(t.key):s}function j(){let s=F(u),t=F(g);return T.items.filter(n=>!s.has(n.id)&&!t.has(n.id))}function E(){let s=document.querySelector("[data-notif-badge]");if(!s)return;let t=j().length;s.textContent=t>99?"99+":String(t),s.hidden=t===0}function p(){let s=document.getElementById(S);if(!s)return;let t=s.contains(document.activeElement)?document.activeElement:null,n=j().slice(0,20),e=n.length?n.map(l=>{let w=$[l.src];return'<li class="admin-notif__item" data-sev="'+f(l.sev)+'"><div class="admin-notif__text">'+f(l.title)+'</div><div class="admin-notif__meta">'+f(M(l.src))+" \xB7 "+f(o(l.ts))+"</div>"+(w?'<button type="button" class="admin-notif__action" data-notif-go="'+f(w.hash)+'" data-notif-id="'+f(l.id)+'">'+f(ServerI18n.t("notifViewBtn"))+"</button>":"")+"</li>"}).join(""):'<li class="admin-notif__empty">'+f(ServerI18n.t("notifEmpty"))+"</li>";s.innerHTML='<div class="admin-notif__head"><span class="admin-notif__title">'+f(ServerI18n.t("adminRouteTitle_notifications"))+'</span><button type="button" class="admin-notif__readall" data-notif-readall>'+f(ServerI18n.t("notifMarkAllRead"))+'</button></div><ul class="admin-notif__list">'+e+"</ul>",t&&(Array.from(s.querySelectorAll("[data-notif-id]")).find(w=>w.dataset.notifId===t.dataset.notifId)||s.querySelector("[data-notif-readall]")).focus({preventScroll:!0})}function o(s){if(!s)return"\u2014";let t=(Date.now()-s)/1e3;return t<60?ServerI18n.t("notifTimeSecAgo",{n:Math.floor(t)}):t<3600?ServerI18n.t("notifTimeMinAgo",{n:Math.floor(t/60)}):t<86400?ServerI18n.t("notifTimeHourAgo",{n:Math.floor(t/3600)}):ServerI18n.t("notifTimeDayAgo",{n:Math.floor(t/86400)})}function h(){let s=document.getElementById(S);return!!s&&!s.hidden}function c(){let s=document.getElementById(S);s&&(p(),s.hidden=!1,document.getElementById("admin-notif-bell")?.setAttribute("aria-expanded","true"),s.querySelector("[data-notif-readall]").focus({preventScroll:!0}),T.refreshTimer||(T.refreshTimer=setInterval(x,3e4)))}function a(){(location.hash||"").replace(/^#\/?/,"").split("/")[0]==="notifications"&&c()}function i(){let s=document.getElementById(S),t=document.getElementById("admin-notif-bell");t?.setAttribute("aria-expanded","false"),s?.contains(document.activeElement)&&t?.focus({preventScroll:!0}),s&&(s.hidden=!0),T.refreshTimer&&(clearInterval(T.refreshTimer),T.refreshTimer=0)}function d(){h()?i():c()}function r(){let s=document.querySelector(".admin-dash-topbar-actions");if(!s||document.getElementById("admin-notif-bell"))return;let t=document.createElement("button");if(t.id="admin-notif-bell",t.type="button",t.className="admin-dash-search is-icon-only admin-notif-bell",t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-controls",S),t.setAttribute("aria-expanded",String(h())),t.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),t.title=ServerI18n.t("adminRouteTitle_notifications"),t.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10a6.5 6.5 0 0 1 13 0c0 4 2 5 2 7h-17c0-2 2-3 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v1.5"/></svg><span class="admin-notif-bell__badge" data-notif-badge hidden>0</span>',s.insertBefore(t,s.firstChild),!document.getElementById(S)){let n=document.createElement("div");n.id=S,n.className="admin-notif",n.setAttribute("role","dialog"),n.setAttribute("aria-label",ServerI18n.t("adminRouteTitle_notifications")),n.hidden=!0,document.body.appendChild(n)}E(),a()}function m(){document.addEventListener("click",s=>{if(s.target.closest("#admin-notif-bell")){s.preventDefault(),d();return}let t=s.target.closest("[data-notif-go]");if(t){R(t.dataset.notifId),i(),location.hash=t.dataset.notifGo,E();return}if(s.target.closest("[data-notif-readall]")){j().forEach(n=>R(n.id)),p(),E();return}h()&&!s.target.closest("#"+S)&&i()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&h()&&i()}),window.addEventListener("hashchange",a),a()}function y(){r(),x()}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(r).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),m(),y()})})()});var Qt=be(()=>{(function(){"use strict";let u="sec-audit-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(c){return String(c).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})},f={auth:{label:"Auth"},fire_token:{label:"Fire Token"},broadcast:{label:"Desktop"},moderation:{label:"Moderation"},session:{label:"Session"}},T={events:[],filterActor:"all",filterSeverity:"all"};function F(){return`
      <div id="${u}" style="display:none" class="admin-audit-page hud-page-stack lg:col-span-2">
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
      </div>`}function P(c){if(!c)return"\u2014";try{let a=new Date(Number(c)*1e3),i=String(a.getHours()).padStart(2,"0"),d=String(a.getMinutes()).padStart(2,"0"),r=String(a.getSeconds()).padStart(2,"0");return`${i}:${d}:${r}`}catch{return"\u2014"}}function R(c){let a=String(c.action||c.kind||"").toLowerCase();return/(block|ban|revoke|delete|kick|reject|drop)/.test(a)?"danger":/(fail|error|timeout|warn|rate|deny|denied|limit)/.test(a)?"warn":"info"}function x(c){return c==="danger"?"var(--hud-crimson, #f87171)":c==="warn"?"var(--hud-amber, #fbbf24)":"var(--color-text-muted, #94a3b8)"}function D(c){return T.filterActor==="all"||String(c.actor||"").toLowerCase()===T.filterActor}function L(c){return T.filterSeverity==="all"||R(c)===T.filterSeverity}function _(){return T.events.filter(function(c){return D(c)&&L(c)})}function k(c){let a=c&&c.meta&&typeof c.meta=="object"?c.meta:{};return a.target||a.keyword||a.fp||a.fingerprint||a.name||a.mode||a.session||a.hook_id||c.target||""}function v(c,a){let i=c!=null,d=a!=null;if(!i&&!d)return"";let r=i?g(JSON.stringify(c)):"",m=d?g(JSON.stringify(a)):"";return i?`<span class="admin-audit-diff"><span class="admin-audit-diff-b">${r}</span> \u2192 <span class="admin-audit-diff-a">${m}</span></span>`:`<span class="admin-audit-diff"><span class="admin-audit-diff-a">${m}</span></span>`}function B(c){let a=c&&c.meta&&typeof c.meta=="object"?c.meta:{},i=[];c.detail&&i.push(`<span>${g(String(c.detail))}</span>`);let d=v(c.before,c.after);d&&i.push(d);let r=Object.assign({},a);if(["target","keyword","fp","fingerprint","name","mode","session","hook_id"].forEach(function(y){delete r[y]}),Object.keys(r).length&&i.push(`<code class="admin-ui-code admin-audit-meta-extra">${g(JSON.stringify(r))}</code>`),!i.length){let y=f[c.source]&&f[c.source].label||c.source||"system";i.push(`<span>${g(String(y))}</span>`)}return i.join(" ")}function S(c){return c==="admin"?"admin-ui-pill admin-audit-row-pill is-admin":c==="system"?"admin-ui-pill admin-audit-row-pill":"admin-ui-pill admin-audit-row-pill is-generic"}function $(){let c=document.querySelector("[data-audit-rows]");if(!c)return;let a=_();if(!a.length){c.innerHTML=`<div class="admin-audit-empty">${ServerI18n.t("auditNoMatch")}</div>`;return}c.innerHTML=a.map(function(i){let d=R(i),r=x(d),m=String(i.actor||"system"),y=k(i);return`
        <div class="admin-ui-timeline-row admin-audit-timeline-row" data-severity="${d}">
          <div class="admin-ui-stamp admin-audit-cell-stamp">
            <span class="admin-ui-time admin-audit-ts">${g(P(i.ts))}</span>
            <span class="admin-ui-dot admin-audit-sev-dot" style="background:${r};box-shadow:0 0 6px ${r}"></span>
          </div>
          <div class="admin-ui-row-body admin-audit-cell-body">
            <div class="admin-ui-row-head admin-audit-row-head">
              <span class="${S(m)}">${g(m)}</span>
              <span class="admin-ui-row-action admin-audit-event-action">${g(String(i.action||i.kind||"\u2014"))}</span>
              ${y?`<span class="admin-ui-target admin-audit-target">\u2192 ${g(String(y))}</span>`:""}
            </div>
            <div class="admin-ui-row-detail admin-audit-row-detail">${B(i)}</div>
          </div>
        </div>`}).join("")}function M(){let c=document.querySelector("[data-audit-summary]");if(!c)return;let a=_().length,i=T.filterActor==="all"?ServerI18n.t("auditAllRoles"):T.filterActor,d=T.filterSeverity==="all"?ServerI18n.t("auditAllLevels"):T.filterSeverity.toUpperCase();c.textContent=ServerI18n.t("auditSummaryLine",{n:a,actor:i,sev:d})}function j(){document.querySelectorAll("[data-audit-actor-filter]").forEach(function(c){c.classList.toggle("is-active",c.dataset.auditActorFilter===T.filterActor)}),document.querySelectorAll("[data-audit-severity-filter]").forEach(function(c){c.classList.toggle("is-active",c.dataset.auditSeverityFilter===T.filterSeverity)})}async function E(){try{let c=await fetch("/admin/audit?limit=200",{credentials:"same-origin"});if(!c.ok)return;let a=await c.json(),i=Array.isArray(a.events)?a.events.slice():[];i.sort(function(d,r){return Number(r.ts||0)-Number(d.ts||0)}),T.events=i,j(),$(),M()}catch{}}function p(){let c=_();if(!c.length){window.showToast&&window.showToast(ServerI18n.t("auditNothingToExport"),!1);return}let a=new Blob([JSON.stringify(c,null,2)],{type:"application/json;charset=utf-8"}),i=URL.createObjectURL(a),d=document.createElement("a");d.href=i,d.download="audit-"+new Date().toISOString().slice(0,10)+".json",document.body.appendChild(d),d.click(),document.body.removeChild(d),setTimeout(function(){URL.revokeObjectURL(i)},1e3),window.showToast&&window.showToast(ServerI18n.t("auditToastExported",{n:c.length}),!0)}function o(){let c=document.getElementById(u);c&&c.addEventListener("click",function(a){let i=a.target.closest("[data-audit-actor-filter]");if(i){T.filterActor=i.dataset.auditActorFilter||"all",j(),$(),M();return}let d=a.target.closest("[data-audit-severity-filter]");if(d){let r=d.dataset.auditSeverityFilter||"all";T.filterSeverity=T.filterSeverity===r?"all":r,j(),$(),M();return}if(a.target.closest("[data-audit-export]")){p();return}a.target.closest("[data-audit-refresh]")&&E()})}function h(){let c=document.getElementById("settings-grid");!c||document.getElementById(u)||(c.insertAdjacentHTML("beforeend",F()),o())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",h),h(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(u),intervalMs:3e4,tick:E}))})})()});var Xt=be(()=>{(function(){"use strict";let u="sec-audience-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},f=["#38bdf8","#fbbf24","#86efac","#f87171","#94a3b8","#64748b","#334155","#1e293b"],T=20,F={records:[],filter:"all",shown:T,search:"",sort:"msgs",selectedFp:null,detailMessages:[],detailLoading:!1};function P(n){if(!n)return f[0];let e=0;for(let l=0;l<n.length;l++)e=e*31+n.charCodeAt(l)>>>0;return f[e%f.length]}function R(n){if(!n)return"\u2014";let e=typeof n=="number"?n*1e3:new Date(n).getTime();if(!e)return"\u2014";let l=Math.max(0,(Date.now()-e)/1e3);return l<60?Math.floor(l)+"s":l<3600?Math.floor(l/60)+"m":l<86400?Math.floor(l/3600)+"h":Math.floor(l/86400)+"d"}function x(n){return n==="blocked"||n==="high"?"is-danger":n==="mid"?"is-warn":"is-success"}function D(){return`
      <div id="${u}" style="display:none" class="admin-audience-page hud-page-stack lg:col-span-2">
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
      </div>`}function L(){let n=F.search.trim().toLowerCase(),e=F.records.slice();return n&&(e=e.filter(function(l){return String(l.nickname||"").toLowerCase().indexOf(n)!==-1||String(l.hash||"").toLowerCase().indexOf(n)!==-1})),e.sort(function(l,w){return F.sort==="last_seen"?(Number(w.last_seen)||0)-(Number(l.last_seen)||0):(Number(w.msgs)||0)-(Number(l.msgs)||0)}),F.filter==="all"?e:F.filter==="flagged"?e.filter(function(l){return l.state==="flagged"||l.state==="blocked"}):F.filter==="extension"?e.filter(function(l){return l.fingerprint&&(l.fingerprint.indexOf("slido")===0||l.fingerprint.indexOf("ext_")===0)}):e}function _(){let n=document.querySelector("[data-aud-stats]");if(!n)return;let e=F.records,l=e.length,w=e.filter(function(O){return O.state==="flagged"}).length,A=e.filter(function(O){return O.state==="blocked"}).length,b=e.reduce(function(O,Q){return O+(Number(Q.msgs)||0)},0),C=e.filter(function(O){let Q=O.last_seen;if(!Q)return!1;let U=typeof Q=="number"?Q*1e3:new Date(Q).getTime();return(Date.now()-U)/1e3<300}).length;n.innerHTML=`
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatCurrentFp")}</div><div class="v">${l}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatActive5min")}</div><div class="v" style="color: var(--color-ink-success)">${C}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatTotalMsgs")}</div><div class="v" style="color: var(--color-ink-accent)">${b}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatFlagged")}</div><div class="v" style="color: var(--color-ink-warning)">${w}</div></div>
      <div class="admin-aud-stat"><div class="k">${ServerI18n.t("audienceStatBlocked")}</div><div class="v" style="color: var(--color-ink-error)">${A}</div></div>`}function k(){let n=document.querySelector("[data-aud-filters]");if(!n)return;let e=F.records.length,l=F.records.filter(function(w){return w.state==="flagged"||w.state==="blocked"}).length;n.innerHTML=`
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="all"?"is-active":""}" data-aud-filter="all">${ServerI18n.t("audienceFilterAll",{n:e})}</button>
      <button type="button" class="admin-ui-chip admin-aud-filter ${F.filter==="flagged"?"is-active":""}" data-aud-filter="flagged">${ServerI18n.t("audienceFilterFlagged",{n:l})}</button>`}let v="__anon__";function B(n){let e=(n.nickname||"").trim();return!e||e==="\u533F\u540D"}function S(n){let e=n.hash||n.fingerprint||"";return e?e.length>9?e.slice(0,4)+"\u2026"+e.slice(-4):e:"\u2014"}function $(){let n=[],e=[];return L().forEach(function(l){B(l)?e.push(l):n.push(l)}),e.length&&n.push({_anonGroup:!0,_count:e.length,fingerprint:v,msgs:e.reduce(function(l,w){return l+(Number(w.msgs)||0)},0),blocked:e.reduce(function(l,w){return l+(Number(w.blocked)||0)},0),last_seen:Math.max.apply(null,e.map(function(l){return l.last_seen||0})),state:e.some(function(l){return l.state==="blocked"})?"blocked":"active"}),n}function M(){let n=document.querySelector("[data-aud-list]"),e=document.querySelector("[data-aud-summary]");if(!n)return;let l=$(),w=Math.min(l.length,F.shown);if(e&&(e.textContent=ServerI18n.t("audienceShownOfTotal",{n:w,total:l.length})),l.length===0){n.innerHTML="";let O=window.AdminEmpty.render("audience");O.dataset.emptyKind="audience",n.appendChild(O);return}let A=`
      <div class="admin-aud-row admin-aud-row--head">
        <span class="col col-avatar"></span>
        <span class="col col-nick">${ServerI18n.t("audienceColViewer")}</span>
        <span class="col col-fp">${ServerI18n.t("audienceColDeviceId")}</span>
        <span class="col col-msgs">${ServerI18n.t("audienceColMsgs")}</span>
        <span class="col col-blocked">${ServerI18n.t("audienceColBlocked")}</span>
        <span class="col col-seen">${ServerI18n.t("audienceColLastSeen")}</span>
        <span class="col col-actions"></span>
      </div>`,b=l.slice(0,w).map(function(O){let Q=O.fingerprint||"\u2014",U=O.state==="blocked",z=O._anonGroup?ServerI18n.t("audienceAnonymous"):(O.nickname||"").trim(),I=O._anonGroup?"?":z.slice(0,1),N=P(Q);return`
        <div class="admin-aud-row${F.selectedFp===Q?" is-selected":""}" data-aud-row data-aud-fp="${g(Q)}">
          <span class="col col-avatar">
            <span class="avatar" style="background:${N}">${g(I)}</span>
          </span>
          <span class="col col-nick">
            <span class="nick">${g(z)}</span>
            ${O._anonGroup?`<span class="admin-aud-count">${ServerI18n.t("audienceAnonCount",{n:O._count})}</span>`:""}
            ${U&&!O._anonGroup?`<span class="admin-aud-blockedtag">${ServerI18n.t("audienceBlockedTag")}</span>`:""}
          </span>
          <span class="col col-fp">${O._anonGroup?"\u2014":g(S(O))}</span>
          <span class="col col-msgs">${Number(O.msgs)||0}</span>
          <span class="col col-blocked">${Number(O.blocked)||0}</span>
          <span class="col col-seen">${g(R(O.last_seen))}</span>
          <span class="col col-actions">
            ${O._anonGroup?"":`<button type="button" class="admin-ui-action is-danger admin-aud-action" data-aud-action="ban" data-aud-fp="${g(Q)}">${ServerI18n.t("audienceBanBtn")}</button>`}
          </span>
        </div>`}).join(""),C=l.length>w?`<button type="button" class="admin-aud-more" data-aud-action="more">${ServerI18n.t("audienceLoadMore")}</button>`:"";n.innerHTML=A+b+C}function j(n){return n&&F.records.find(function(e){return e.fingerprint===n})||null}function E(n){if(!n)return{level:"normal",color:"var(--hud-lime)",label:"NORMAL",rules:[]};let e=[],l=Number(n.msgs)||0,w=n.fingerprint||"";n.state==="blocked"&&e.push(ServerI18n.t("audienceRuleBlocked")),n.state==="flagged"&&e.push(ServerI18n.t("audienceRuleFlagged")),l>=25?e.push(ServerI18n.t("audienceRuleMsgOver",{n:l})):l>=15&&e.push(ServerI18n.t("audienceRuleMsgNear",{n:l}));let A=F.records.filter(function(Q){return Q.ip&&n.ip&&Q.ip===n.ip}).length;A>=3&&e.push(ServerI18n.t("audienceRuleSameIp",{n:A})),(w.indexOf("slido")===0||w.indexOf("ext_")===0)&&e.push(ServerI18n.t("audienceRuleBridge")),(n.nickname==="\u533F\u540D"||!n.nickname)&&e.push(ServerI18n.t("audienceRuleNoNick"));let b="normal",C="var(--hud-lime)",O="NORMAL";return n.state==="blocked"?(b="blocked",C="var(--hud-crimson)",O="BLOCKED"):n.state==="flagged"||l>=25?(b="high",C="var(--hud-crimson)",O="HIGH RISK"):(l>=15||A>=3)&&(b="mid",C="var(--hud-amber)",O="MID"),{level:b,color:C,label:O,rules:e}}async function p(n){F.detailLoading=!0;try{let e=await fetch("/admin/history?hours=1&limit=200",{credentials:"same-origin"});if(!e.ok){F.detailMessages=[];return}let l=await e.json(),w=Array.isArray(l.records)?l.records:[],A=Date.now()-300*1e3;F.detailMessages=w.filter(function(b){return(b.fingerprint||"")!==n?!1:(b.timestamp?new Date(b.timestamp).getTime():0)>=A}).slice(0,8)}catch{F.detailMessages=[]}finally{F.detailLoading=!1}}function o(){let n=document.querySelector("[data-aud-detail]");if(!n)return;let e=F.selectedFp;if(!e){n.hidden=!0,n.innerHTML="";return}let l=j(e);if(!l){F.selectedFp=null,n.hidden=!0;return}n.hidden=!1;let w=E(l);n.dataset.riskLevel=w.level;let A=P(e),b=!l.nickname||l.nickname==="\u533F\u540D",C=b?ServerI18n.t("audienceAnonymous"):l.nickname,O=b?"?":C.slice(0,1),Q="fp:"+(e||"").slice(0,8),U=w.rules.length?w.rules.map(function(I){return"<li>"+g(I)+"</li>"}).join(""):'<li class="ok">'+ServerI18n.t("audienceNoFlags")+"</li>",z="";F.detailLoading?z='<div class="admin-aud-detail-loading">'+ServerI18n.t("audienceDetailLoadingMsgs")+"</div>":F.detailMessages.length===0?z='<div class="admin-aud-detail-empty">'+ServerI18n.t("audienceDetailNoMsgs")+"</div>":z=F.detailMessages.map(function(I){let N=I.muted?"MASKED":I.banned?"BLOCKED":"SHOWN",K=I.muted?"var(--hud-amber)":I.banned?"var(--hud-crimson)":"var(--hud-lime)",H=I.timestamp?new Date(I.timestamp).toLocaleTimeString(ServerI18n.dateLocale(),{hour12:!1}):"\u2014";return'<div class="admin-aud-detail-msg"><span class="ts">'+g(H)+'</span><span class="m">'+g(I.text||"")+'</span><span class="s" style="color:'+K+'">'+N+"</span></div>"}).join(""),n.innerHTML='<div class="admin-aud-detail-head"><span class="admin-ui-pill admin-aud-risk-pill '+x(w.level)+'">'+g(w.label)+'</span><button type="button" class="admin-ui-action admin-aud-detail-close" data-aud-action="close-detail" aria-label="'+ServerI18n.t("audienceCloseAria")+'">'+window.AdminUtils.closeIcon+'</button></div><div class="admin-aud-detail-id"><span class="avatar" style="background:'+A+'">'+g(O)+'</span><div><div class="nick">'+g(C)+'</div><div class="fp">'+g(Q)+'</div></div></div><div class="admin-aud-detail-flag" data-risk="'+w.level+'"><div class="hd">'+ServerI18n.t("audienceFlagHeader",{n:w.rules.length})+"</div><ul>"+U+'</ul></div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailMsgsLabel")+'</div><div class="admin-aud-detail-messages">'+z+'</div><div class="admin-ui-monolabel admin-aud-detail-label">'+ServerI18n.t("audienceDetailActionsLabel")+'</div><div class="admin-aud-detail-actions"><button type="button" class="admin-ui-action is-danger is-block admin-aud-detail-action" data-aud-action="detail-ban" data-aud-fp="'+g(e)+'">'+ServerI18n.t("audienceActionBanFp")+'</button><button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="detail-mask" data-aud-fp="'+g(e)+'">'+ServerI18n.t("audienceActionMask")+"</button>"+(l.is_kicked?'<button type="button" class="admin-ui-action is-warn is-block admin-aud-detail-action" data-aud-action="unkick" data-aud-fp="'+g(e)+'">'+ServerI18n.t("audienceActionUnkick")+"</button>":'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="kick" data-aud-fp="'+g(e)+'">'+ServerI18n.t("audienceActionKick")+"</button>")+'<button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="flag" data-aud-fp="'+g(e)+'" data-aud-flagged="'+(l.is_flagged?"true":"false")+'">'+(l.is_flagged?ServerI18n.t("audienceActionUnflag"):ServerI18n.t("audienceActionFlag"))+'</button><button type="button" class="admin-ui-action is-block admin-aud-detail-action" data-aud-action="detail-safe" data-aud-fp="'+g(e)+'">'+ServerI18n.t("audienceActionSafe")+"</button></div>"}function h(n){F.selectedFp=n,F.detailMessages=[],o(),p(n).then(o)}async function c(){try{let n=await fetch("/admin/audience/list?limit=500",{credentials:"same-origin"});if(!n.ok)return;let e=await n.json();F.records=Array.isArray(e.entries)?e.entries:[],F.serverStats=e&&e.stats||null,_(),k(),M(),F.selectedFp&&o()}catch{}}async function a(n,e,l){if(n)try{let w=await window.csrfFetch("/admin/audience/flag",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:n,flagged:!!e,note:l||""})});if(!w.ok)throw new Error("HTTP "+w.status);window.showToast&&window.showToast(e?ServerI18n.t("audienceToastFlagged",{fp:n.slice(0,8)}):ServerI18n.t("audienceToastUnflagged",{fp:n.slice(0,8)}),!0),c()}catch(w){window.showToast&&window.showToast(ServerI18n.t("audienceToastFlagFailed",{msg:w.message||""}),!1)}}async function i(n,e){if(!n||n==="\u2014")return;let l=e??(window.prompt(ServerI18n.t("audienceKickPrompt",{fp:n.slice(0,8)}),"")||"");if(l!==null)try{let w=await window.csrfFetch("/admin/audience/kick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:n,reason:l})});if(!w.ok)throw new Error("HTTP "+w.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastKicked",{fp:n.slice(0,8)}),!0),c()}catch(w){window.showToast&&window.showToast(ServerI18n.t("audienceToastKickFailed",{msg:w.message||""}),!1)}}async function d(n){if(!(!n||!await window.HudConfirm?.open({icon:"\u21A9",title:ServerI18n.t("audienceUnkickTitle"),subtitle:ServerI18n.t("cfmSubUnkick"),severity:"warn",body:ServerI18n.t("audienceUnkickBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+g(n.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceUnkickTitle")})))try{let l=await window.csrfFetch("/admin/audience/unkick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint:n})});if(!l.ok)throw new Error("HTTP "+l.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkicked"),!0),c()}catch(l){window.showToast&&window.showToast(ServerI18n.t("audienceToastUnkickFailed",{msg:l.message||""}),!1)}}async function r(n){if(!(!n||n==="\u2014"))try{let e=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",pattern:n,action:"block",priority:0,enabled:!0})});if(!e.ok)throw new Error("HTTP "+e.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastMasked",{fp:n.slice(0,8)}),!0),c()}catch(e){window.showToast&&window.showToast(ServerI18n.t("audienceToastMaskFailed",{msg:e.message||""}),!1)}}async function m(n){if(!(!n||n==="\u2014"))try{let e=await fetch("/admin/filters/list",{credentials:"same-origin"});if(!e.ok)throw new Error("HTTP "+e.status);let l=await e.json(),A=(Array.isArray(l.rules)?l.rules:[]).filter(function(C){return C&&C.type==="fingerprint"&&C.pattern===n});if(A.length===0){window.showToast&&window.showToast(ServerI18n.t("audienceToastNoRules"),!0);return}let b=0;for(let C of A)(await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:C.rule_id||C.id})}).catch(function(){return{ok:!1}})).ok&&(b+=1);window.showToast&&window.showToast(ServerI18n.t("audienceToastRulesCleared",{n:b,fp:n.slice(0,8)}),!0),c()}catch(e){window.showToast&&window.showToast(ServerI18n.t("audienceToastClearFailed",{msg:e.message||""}),!1)}}async function y(n){if(!(!n||n==="\u2014"||!await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("audienceBanTitle"),subtitle:ServerI18n.t("cfmSubBanFp"),severity:"danger",body:ServerI18n.t("audienceBanBody",{fpHtml:'<div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">fp:'+g(n.slice(0,8))+"</div>"}),confirmLabel:ServerI18n.t("audienceBanConfirm")})))try{let l=await window.csrfFetch("/admin/live/block",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"fingerprint",value:n})});if(!l.ok)throw new Error("HTTP "+l.status);window.showToast&&window.showToast(ServerI18n.t("audienceToastBanned",{fp:n.slice(0,8)}),!0),c()}catch(l){window.showToast&&window.showToast(ServerI18n.t("audienceToastBanFailed",{msg:l.message||""}),!1)}}function s(){let n=document.getElementById(u);n&&(n.addEventListener("input",function(e){let l=e.target.closest("[data-aud-search]");l&&(F.search=l.value||"",F.shown=T,M())}),n.addEventListener("change",function(e){let l=e.target.closest("[data-aud-sort]");l&&(F.sort=l.value,M())}),n.addEventListener("click",function(e){let l=e.target.closest("[data-aud-filter]");if(l){F.filter=l.dataset.audFilter,F.shown=T,k(),M();return}let w=e.target.closest("[data-aud-action='ban']");if(w){e.stopPropagation(),y(w.dataset.audFp);return}if(e.target.closest("[data-aud-action='refresh']")){c();return}if(e.target.closest("[data-aud-action='more']")){F.shown+=T,M();return}if(e.target.closest("[data-aud-action='close-detail']")){F.selectedFp=null,o();return}let O=e.target.closest("[data-aud-action='detail-ban']");if(O){y(O.dataset.audFp);return}let Q=e.target.closest("[data-aud-action='detail-mask']");if(Q){r(Q.dataset.audFp);return}let U=e.target.closest("[data-aud-action='detail-safe']");if(U){m(U.dataset.audFp);return}let z=e.target.closest("[data-aud-action='flag']");if(z){e.stopPropagation(),a(z.dataset.audFp,z.dataset.audFlagged!=="true");return}let I=e.target.closest("[data-aud-action='kick']");if(I){e.stopPropagation(),i(I.dataset.audFp);return}let N=e.target.closest("[data-aud-action='unkick']");if(N){e.stopPropagation(),d(N.dataset.audFp);return}let K=e.target.closest("[data-aud-row]");if(!(K&&K.dataset.audFp===v)&&K&&!e.target.closest("button")){h(K.dataset.audFp);return}}))}function t(){let n=document.getElementById("settings-grid");!n||document.getElementById(u)||(n.insertAdjacentHTML("beforeend",D()),s())}document.addEventListener("DOMContentLoaded",()=>{window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",t),t(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById(u),intervalMs:15e3,tick:c}))})})()});var Zt=be(()=>{(function(){"use strict";let u=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"],g={ArrowUp:"\u25B2",ArrowDown:"\u25BC",ArrowLeft:"\u25C0",ArrowRight:"\u25B6",b:"B",a:"A"},f=2500,T=0,F=0,P=null;function R(){if(P)return P;let k=document.createElement("div");return k.className="admin-konami-hud",k.setAttribute("aria-hidden","true"),k.innerHTML=`
      <div class="admin-konami-hud-label">Konami</div>
      <div class="admin-konami-hud-keys"></div>
      <div class="admin-konami-hud-progress"></div>
    `,document.body.appendChild(k),P=k,k}function x(){if(T===0){P&&P.classList.remove("is-on");return}let k=R();k.classList.add("is-on");let v=k.querySelector(".admin-konami-hud-keys");v&&(v.innerHTML=u.map((S,$)=>`<span class="admin-konami-hud-key ${$<T?"is-filled":""}">${g[S]}</span>`).join(""));let B=k.querySelector(".admin-konami-hud-progress");if(B){let S=Math.round(T/u.length*100);B.style.width=S+"%"}}function D(k){T=0,F&&(clearTimeout(F),F=0),k||x()}function L(){F&&clearTimeout(F),F=setTimeout(()=>D(),f)}async function _(){try{let k=await window.csrfFetch("/admin/konami/trigger",{method:"POST"});if(!k.ok)throw new Error("HTTP "+k.status);window.showToast&&window.showToast(ServerI18n.t("konamiToastFired"),!0)}catch(k){console.warn("[konami] trigger failed:",k&&k.message),window.showToast&&window.showToast(ServerI18n.t("konamiToastFailed"),!1)}}document.addEventListener("keydown",k=>{let v=k.target;if(v&&(v.tagName==="INPUT"||v.tagName==="TEXTAREA"||v.isContentEditable))return;let B=u[T];if(!(k.key===B||B==="b"&&k.key.toLowerCase()==="b"||B==="a"&&k.key.toLowerCase()==="a")){T=k.key===u[0]?1:0,x(),T>0?L():F&&(clearTimeout(F),F=0);return}if(T++,x(),T>=u.length){D(!0),_();return}L()}),window.AdminKonami={trigger:_}})()});var en=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;function g(r){return r==="default"?`<span class="hud-pill is-default">${ServerI18n.t("fontTypeDefault")}</span>`:r==="enabled"?`<span class="hud-pill is-lime">${ServerI18n.t("fontsPillOn")}</span>`:r==="system"?`<span class="hud-pill">${ServerI18n.t("fontsPillSystem")}</span>`:`<span class="hud-pill">${ServerI18n.t("fontsPillOff")}</span>`}function f(){let r=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in,m=r?'<input type="file" id="adminFontFileInput" accept=".ttf,.otf,.woff2" class="hidden" />':"";return`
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
                ${r?`<label for="adminFontFileInput" class="admin-ui-action admin-font-upload-action" style="cursor:pointer" title="${u(ServerI18n.t("uploadFont"))}">${ServerI18n.t("uploadFont")}</label>${m}`:""}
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
                aria-label="${u(ServerI18n.t("uploadFont"))}"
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
    `}var T=null,F=[];function P(r,m){var y=document.getElementById("adminFontEmptyStateHost");if(!y)return;if((r||[]).some(n=>n.type==="uploaded")){y.innerHTML="";return}y.innerHTML="";var t=window.AdminEmpty.renderCustom({icon:"\u2302",title:ServerI18n.t("fontsEmptyTitle"),desc:ServerI18n.t("fontsEmptyDesc"),actionLabel:m?"\u21EA "+ServerI18n.t("uploadFont"):void 0,action:function(){var n=document.getElementById("adminFontFileInput");n&&n.click()},extra:ServerI18n.t("fontsSupportedFormats")+" \xB7 WOFF2 \xB7 WOFF \xB7 TTF \xB7 OTF"});t.dataset.emptyKind="fonts",y.appendChild(t)}function R(r,m){let y=r.weight||"\u2014",s=r.sizeLabel||"\u2014",t=r.foundry||(r.type==="system"?"System":r.type==="default"?"Google / Noto":"Uploaded"),n=r.format||"\u2014",e=r.status||r.type,l=`font-family: "${u(r.name)}", sans-serif;`,w=g(e),A=[];if(m){if(e!=="default"&&A.push(`<button class="admin-font-default-btn hud-effect-chip" data-name="${u(r.name)}">${ServerI18n.t("fontsSetDefaultBtn")}</button>`),e!=="default"){let b=e==="enabled"||e==="system",C=b?ServerI18n.t("fontsToggleOff"):ServerI18n.t("fontsToggleOn");A.push(`<button class="admin-font-toggle-btn hud-effect-chip" data-name="${u(r.name)}" data-enabled="${b?"true":"false"}">${C}</button>`)}r.type==="uploaded"&&(A.push(`<button class="admin-font-subset-btn hud-effect-chip" data-name="${u(r.name)}" title="${u(ServerI18n.t("fontsSubsetBtnTitle"))}">${ServerI18n.t("fontsSubsetBtn")}</button>`),A.push(`<button class="admin-font-delete-btn admin-ui-action is-danger" data-name="${u(r.name)}">${u(ServerI18n.t("deleteBtn"))}</button>`))}return`<div class="hud-table-row" data-font="${u(r.name)}"><div class="min-w-0"><div style="font-size:16px;color:var(--color-text-strong);${l}" class="truncate">${u(r.name)}</div><div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;font-family:var(--font-mono)">${ServerI18n.t("fontsRowSample")}</div>`+(A.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${A.join("")}</div>`:"")+`</div><span style="font-size:13px;color:var(--color-text-strong)">${u(t)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-muted)">${u(y)}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--color-text-strong)">${u(s)}</span><span class="hud-pill" style="text-transform:uppercase;justify-self:start">${u(n)}</span><div style="text-align:right">${w}</div></div>`}let x=null,D={latin:{label:"Latin",glyphs:"224",estSize:"48 KB"},latin_ext:{label:"Latin Ext",glyphs:"608",estSize:"120 KB"},cjk_common:{labelKey:"fontsSubsetLabelCjkCommon",glyphs:"20,992",estSize:"1.8 MB"},cjk_full:{labelKey:"fontsSubsetLabelCjkFull",glyphs:"29,810",estSize:"2.6 MB"},kana:{labelKey:"fontsSubsetLabelKana",glyphs:"352",estSize:"84 KB"},hangul:{labelKey:"fontsSubsetLabelHangul",glyphs:"11,400",estSize:"1.4 MB"}};async function L(){if(x)return x;try{let r=await fetch("/admin/fonts/subset/presets",{credentials:"same-origin"});return r.ok?(x=(await r.json()).presets||{},x):{}}catch{return{}}}function _(r){return!r||!Number.isFinite(r)?"\u2014":r<1024?r+" B":r<1024*1024?(r/1024).toFixed(1)+" KB":(r/(1024*1024)).toFixed(2)+" MB"}async function k(r){if(!window.HudConfirm){window.showToast?.(ServerI18n.t("fontsToastNeedsModal"),!1);return}let m=await L();if(!Object.keys(m).length){window.showToast?.(ServerI18n.t("fontsToastNoPresets"),!1);return}let y=new Set(["cjk_common","latin"]),s="",t=document.createElement("div");t.className="admin-font-subset-modal-body";let n=()=>{let w=Object.keys(m).map(b=>{let C=D[b]||{label:b,glyphs:"\u2014",estSize:"\u2014"},O=C.labelKey?ServerI18n.t(C.labelKey):C.label,Q=y.has(b);return`
          <label class="admin-font-subset-chip${Q?" is-active":""}" data-subset-preset="${b}">
            <span class="admin-font-subset-chip-check">${Q?"\u2713":""}</span>
            <span class="admin-font-subset-chip-label">${u(O)}</span>
            <span class="admin-font-subset-chip-range">${u(m[b])}</span>
            <span class="admin-font-subset-chip-meta">${C.glyphs} glyphs \xB7 ${C.estSize}</span>
          </label>`}).join("");t.innerHTML=`
        <div class="admin-font-subset-target">
          <span class="admin-font-subset-target-glyph">${ServerI18n.t("fontsSubsetTargetGlyph")}</span>
          <div>
            <div class="admin-ui-monolabel">${ServerI18n.t("mlFont")}</div>
            <div class="admin-font-subset-target-name">${u(r)}</div>
          </div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsSubsetPresetsLabel")} \xB7 ${ServerI18n.t("fontsSecPresets")}</div>
          <div class="admin-font-subset-chips">${w}</div>
        </div>
        <div class="admin-font-subset-section">
          <div class="admin-ui-monolabel">${ServerI18n.t("fontsCustomRangeLabel")}${ServerI18n.t("fontsSecUnicodeRange")}</div>
          <textarea class="admin-font-subset-custom" data-subset-custom
            placeholder="U+4E00-9FFF, U+FF00-FFEF">${u(s)}</textarea>
          <div class="admin-font-subset-hint">${ServerI18n.t("fontsSubsetCustomHint")}</div>
        </div>
        <div class="admin-font-subset-warn">${ServerI18n.t("fontsSubsetWarn")}</div>`,t.querySelectorAll("[data-subset-preset]").forEach(b=>{b.addEventListener("click",C=>{C.preventDefault();let O=b.dataset.subsetPreset;y.has(O)?y.delete(O):y.add(O),n()})});let A=t.querySelector("[data-subset-custom]");A&&A.addEventListener("input",()=>{s=A.value})};if(n(),!await window.HudConfirm.open({icon:"\u2297",title:ServerI18n.t("fontsSubsetModalTitle"),subtitle:ServerI18n.t("cfmSubFontSubset"),severity:"warn",confirmLabel:ServerI18n.t("fontsSubsetGenerateBtn"),cancelLabel:ServerI18n.t("cancel"),body:t,width:540}))return;let l=[];if(y.forEach(w=>{m[w]&&l.push(m[w])}),s.trim()&&l.push(s.trim()),!l.length){window.showToast?.(ServerI18n.t("fontsToastNeedPresetOrRange"),!1);return}await v(r,l.join(","))}async function v(r,m){try{window.showToast?.(ServerI18n.t("fontsToastSubsetting",{name:r}),!0);let y=await window.csrfFetch(`/admin/fonts/${encodeURIComponent(r)}/subset`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({unicode_range:m})}),s=await y.json().catch(()=>({}));if(y.status===503){window.showToast?.(ServerI18n.t("fontsToastMissingFontTools"),!1);return}if(!y.ok){window.showToast?.(s.error||ServerI18n.t("fontsToastSubsetFailedHttp",{status:y.status}),!1);return}let t=s.saved_bytes||0,n=Math.round((s.saved_ratio||0)*100);window.showToast?.(ServerI18n.t("fontsToastSubsetDone",{name:r,before:_(s.original_size),after:_(s.new_size),pct:n}),!0),$()}catch(y){window.showToast?.(ServerI18n.t("fontsToastSubsetFailed",{msg:y.message||ServerI18n.t("fontsUnknownError")}),!1)}}async function B(r){try{let m=await window.csrfFetch("/admin/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"FontFamily",index:3,value:r})});if(!m.ok)throw new Error("HTTP "+m.status);T=r,window.showToast(ServerI18n.t("fontsSetDefaultToast",{name:r}),!0),$()}catch(m){console.error("[admin-fonts] set default failed:",m),window.showToast(ServerI18n.t("fontsSetDefaultFailed"),!1)}}async function S(r,m){try{let y=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(r)+"/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!m})});if(!y.ok)throw new Error("HTTP "+y.status);window.showToast(ServerI18n.t(m?"fontsToggleOffToast":"fontsToggleOnToast",{name:r}),!0),$()}catch(y){console.error("[admin-fonts] toggle failed:",y),window.showToast(ServerI18n.t("fontsToggleFailed"),!1)}}async function $(){var r=document.getElementById("adminFontList");if(!r)return;let m=window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in;try{var y=await window.csrfFetch("/admin/fonts",{method:"GET"});if(!y.ok)throw new Error("HTTP "+y.status);var s=await y.json(),t=s.fonts||[];if(F=t,window.AdminTabs?.setTabCount?.("assets","fonts",t.length||""),P(t,m),t.length===0){r.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color:var(--color-text-muted)">${ServerI18n.t("noFontsUploaded")}</span></div>`,o(t);return}r.innerHTML=t.map(n=>R(n,m)).join(""),o(t),h()}catch(n){console.error("[admin-fonts] fetch failed:",n),r.innerHTML=`<div class="hud-table-row" style="grid-template-columns: 1fr;"><span style="font-size:11px;color: var(--color-ink-error)">${ServerI18n.t("loadFontsFailed")}</span></div>`,P([],m)}}async function M(r){try{let m=await r.slice(0,4).arrayBuffer(),y=new Uint8Array(m);return y[0]===0&&y[1]===1&&y[2]===0&&y[3]===0?"TTF":y[0]===79&&y[1]===84&&y[2]===84&&y[3]===79?"OTF":y[0]===119&&y[1]===79&&y[2]===70&&y[3]===50?"WOFF2":y[0]===116&&y[1]===114&&y[2]===117&&y[3]===101?"TTF":y[0]===116&&y[1]===116&&y[2]===99&&y[3]===102?"TTC":null}catch{return null}}function j(r,m){let y=document.getElementById("adminFontDropStatus");if(y){if(!r){y.textContent="",y.hidden=!0,y.classList.remove("is-good","is-bad");return}y.hidden=!1,y.textContent=r,y.classList.toggle("is-good",m==="good"),y.classList.toggle("is-bad",m==="bad")}}function E(r){let m=document.getElementById("adminFontUploadError");if(!m)return;if(!r){m.hidden=!0,m.innerHTML="";return}m.hidden=!1,m.innerHTML=`
      <div class="admin-error-panel" data-error-kind="font-upload">
        <div class="admin-error-panel-title">${ServerI18n.t("fontsUploadErrorTitle")}</div>
        <div class="admin-error-panel-desc">${u(r)}</div>
        <button type="button" class="admin-error-panel-cta" data-font-error-retry>${ServerI18n.t("fontsRetrySelectFile")}</button>
      </div>
    `;let y=m.querySelector("[data-font-error-retry]");y&&y.addEventListener("click",function(){let s=document.getElementById("adminFontFileInput");s&&s.click()})}async function p(r){if(!r)return;E("");let m=r.name.toLowerCase();if(!/\.(ttf|otf|woff2)$/.test(m)){window.showToast(ServerI18n.t("invalidFileType"),!1),j(ServerI18n.t("fontsExtNotSupportedShort"),"bad"),E(ServerI18n.t("fontsExtNotSupportedFull"));return}if(r.size>5*1024*1024){window.showToast(ServerI18n.t("fontsFileTooLarge"),!1),j(ServerI18n.t("fontsFileTooLarge"),"bad"),E(ServerI18n.t("fontsFileTooLargeFull"));return}let y=await M(r);if(!y){window.showToast(ServerI18n.t("fontsInvalidFontToast"),!1),j(ServerI18n.t("fontsMagicInvalid"),"bad"),E(ServerI18n.t("fontsMagicValidationFailed"));return}j(ServerI18n.t("fontsUploadValidated",{magic:y,size:(r.size/1024).toFixed(1)}),"good");try{var s=new FormData;s.append("fontfile",r);var t=await window.csrfFetch("/admin/upload_font",{method:"POST",body:s}),n=await t.json();t.ok?(window.showToast(n.message||ServerI18n.t("fontUploadFallback")),j(ServerI18n.t("fontsUploadedStatus",{filename:r.name}),"good"),E(""),await $()):(window.showToast(n.error||ServerI18n.t("uploadFailed"),!1),j(n.error||ServerI18n.t("uploadFailed"),"bad"),E(n.error||ServerI18n.t("fontsUploadFailedRetry")))}catch(e){console.error("[admin-fonts] upload error:",e),window.showToast(ServerI18n.t("uploadNetworkError"),!1),j(ServerI18n.t("fontsNetworkErrorShort"),"bad"),E(ServerI18n.t("fontsNetworkDisconnected"))}}function o(r){let m=document.getElementById("fontsTotalSize");m&&(m.textContent=ServerI18n.t("fontsTotalCount",{n:r.length}))}function h(){document.querySelectorAll("#adminFontList .hud-table-row[data-font]").forEach(r=>{r.addEventListener("click",m=>{if(m.target.closest(".admin-font-delete-btn"))return;let y=r.dataset.font,s=document.getElementById("fontsPreviewFamily"),t=document.getElementById("fontsPreviewHeadline"),n=document.getElementById("fontsPreviewLatin"),e=document.getElementById("fontsPreviewCJK");s&&(s.textContent=y);let l=`"${y}", sans-serif`;t&&(t.style.fontFamily=l),n&&(n.style.fontFamily=l),e&&(e.style.fontFamily=l)})})}async function c(){var r=document.getElementById("adminFontFileInput");if(r){var m=r.files&&r.files[0];if(!m){window.showToast(ServerI18n.t("selectTTFFile"),!1);return}await p(m),r.value=""}}function a(){let r=document.getElementById("adminFontDrop"),m=document.getElementById("adminFontFileInput");!r||!m||(r.addEventListener("click",y=>{y.target!==m&&m.click()}),r.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),m.click())}),["dragenter","dragover"].forEach(y=>{r.addEventListener(y,s=>{s.preventDefault(),s.stopPropagation(),r.classList.add("is-drag")})}),["dragleave","drop"].forEach(y=>{r.addEventListener(y,s=>{s.preventDefault(),s.stopPropagation(),r.classList.remove("is-drag")})}),r.addEventListener("drop",async y=>{let s=y.dataTransfer&&y.dataTransfer.files;s&&s[0]&&await p(s[0])}))}async function i(r){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("fontsDeleteModalTitle"),subtitle:ServerI18n.t("cfmSubDeleteFont"),severity:"danger",bodyText:ServerI18n.t("deleteFontConfirm").replace("{name}",r),confirmLabel:ServerI18n.t("deleteBtn")}))try{var y=await window.csrfFetch("/admin/fonts/"+encodeURIComponent(r),{method:"DELETE"}),s=await y.json();y.ok?(window.showToast(s.message||ServerI18n.t("fontDeleteFallback")),await $()):window.showToast(s.error||ServerI18n.t("deleteFailed"),!1)}catch(t){console.error("[admin-fonts] delete error:",t),window.showToast(ServerI18n.t("deleteNetworkError"),!1)}}function d(){var r=document.getElementById("assets-grid");if(!(!r||document.getElementById("sec-fonts"))){r.insertAdjacentHTML("beforeend",f());var m=document.getElementById("adminFontFileInput");m&&m.addEventListener("change",c),a();var y=document.getElementById("adminFontList");y&&y.addEventListener("click",function(s){var t=s.target.closest(".admin-font-delete-btn");if(t){s.stopPropagation(),i(t.dataset.name);return}var n=s.target.closest(".admin-font-default-btn");if(n){s.stopPropagation(),B(n.dataset.name);return}var e=s.target.closest(".admin-font-toggle-btn");if(e){s.stopPropagation();let w=e.dataset.enabled==="true";S(e.dataset.name,w);return}var l=s.target.closest(".admin-font-subset-btn");l&&(s.stopPropagation(),k(l.dataset.name))}),fetch("/get_settings",{credentials:"same-origin"}).then(s=>s.ok?s.json():null).then(s=>{s&&Array.isArray(s.FontFamily)&&(T=s.FontFamily[3]||null)}).catch(()=>{}).finally($)}}document.addEventListener("admin-route-mount",({detail:r})=>{r.route==="assets"&&d()})})()});var tn=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;let g="sec-scheduler",f=5e3,T=null;function F(a,i,d,r){return`
      <div class="admin-scheduler-msg-row" data-msg-index="${a}">
        <input type="text" placeholder="${x(ServerI18n.t("messageTextPlaceholder"))}"
          class="scheduler-msg-text admin-ui-input"
          value="${x(i)}" />
        <input type="color"
          class="scheduler-msg-color admin-ui-input"
          style="padding:2px;height:36px;cursor:pointer"
          value="${x(d||"#ffffff")}" title="Color" />
        <input type="number" min="12" max="200" placeholder="Size"
          class="scheduler-msg-size admin-ui-input"
          value="${r||48}" />
        <button type="button" class="admin-ui-chip is-danger scheduler-remove-msg" title="Remove" aria-label="Remove message">${window.AdminUtils.closeIcon}</button>
      </div>`}function P(a){var i=a==="active"?"is-success":a==="paused"?"is-warn":"is-muted";return'<span class="admin-ui-dot '+i+'" title="'+x(a)+'"></span>'}function R(a){let i=a.state==="paused",d=a.repeat_count===void 0?"\u2014":a.repeat_count===-1?"\u221E":String(a.repeat_count),r=a.repeat_count>0&&typeof a.remaining=="number"?String(a.repeat_count-a.remaining):"\u2014";return`
      <div class="admin-scheduler-job" data-job-id="${x(a.id)}">
        ${P(a.state)}
        <div>
          <div class="admin-scheduler-job-title">#${u(a.id)}</div>
          <div class="admin-scheduler-job-meta">${u(ServerI18n.t("schedulerMessages"))} ${a.messages?a.messages.length:"?"}</div>
        </div>
        <span class="admin-scheduler-job-val">${a.interval_sec??"?"}s</span>
        <span class="admin-scheduler-job-val">${u(r)}</span>
        <span class="admin-scheduler-job-val">${u(d)}</span>
        <div class="admin-scheduler-job-actions">
          <button type="button" class="admin-ui-chip scheduler-job-toggle ${i?"is-active":"is-warn"}"
            data-job-id="${x(a.id)}" data-action="${i?"resume":"pause"}">
            ${u(ServerI18n.t(i?"resumeJobBtn":"pauseJobBtn"))}
          </button>
          <button type="button" class="admin-ui-chip is-danger scheduler-job-cancel"
            data-job-id="${x(a.id)}">${window.AdminUtils.closeIcon}</button>
        </div>
      </div>`}function x(a){return u(a)}function D(){let a=document.querySelectorAll("#schedulerMessages [data-msg-index]"),i=[];return a.forEach(function(d){let r=d.querySelector(".scheduler-msg-text").value.trim(),m=d.querySelector(".scheduler-msg-color").value,y=parseInt(d.querySelector(".scheduler-msg-size").value,10)||48;r&&i.push({text:r,color:m,size:y})}),i}function L(a,i,d){let r=document.getElementById("schedulerMessages");if(!r)return;let m=r.children.length;r.insertAdjacentHTML("beforeend",F(m,a||"",i||"#ffffff",d||48))}function _(a){let i=a.closest("[data-msg-index]");i&&i.remove();let d=document.getElementById("schedulerMessages");d&&d.querySelectorAll("[data-msg-index]").forEach(function(r,m){r.dataset.msgIndex=m})}async function k(){let a=D();if(a.length===0){showToast(ServerI18n.t("schedulerNoMessages")||"Add at least one message",!1);return}let i=parseInt(document.getElementById("schedulerInterval").value,10);if(!i||i<1||i>3600){showToast(ServerI18n.t("schedulerBadInterval")||"Interval must be 1-3600 seconds",!1);return}let d=parseInt(document.getElementById("schedulerRepeat").value,10);if(isNaN(d)||d<-1||d>1e4){showToast(ServerI18n.t("schedulerBadRepeat")||"Repeat must be -1 to 10000",!1);return}let r=document.getElementById("schedulerCreateBtn");r&&(r.disabled=!0);try{let m=await csrfFetch("/admin/scheduler/create",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:a,interval_sec:i,repeat_count:d})}),y=await m.json();m.ok?(showToast(ServerI18n.t("schedulerCreated")||"Job created"),await p()):showToast(y.error||ServerI18n.t("schedulerCreateFailed"),!1)}catch(m){console.error("Scheduler create error:",m),showToast(ServerI18n.t("schedulerCreateFailed")||"Failed to create job",!1)}finally{r&&(r.disabled=!1)}}function v(a){return"msg"}function B(a){return{poll:"\u22B7",msg:"\u25C8",theme:"\u2756",mute:"\u2225",webhook:"\u21CC"}[a]||"\u25C8"}function S(a){return a.next_run_at?new Date(a.next_run_at*1e3).getHours():new Date().getHours()}function $(a){if(a.next_run_at){let i=new Date(a.next_run_at*1e3);return String(i.getHours()).padStart(2,"0")+":"+String(i.getMinutes()).padStart(2,"0")}return"--:--"}function M(a){let i=a.id||"job",d=Array.isArray(a.messages)?a.messages.length:null;return d!=null?ServerI18n.t("schJobDesc",{id:i,n:d}):"#"+i}function j(a){let i=document.querySelector("[data-sch-timeline]");if(!i)return;let d=[],r=new Date().getHours();for(let y=0;y<24;y++){let s=y>=Math.max(0,r-1)&&y<=Math.min(23,r+2);d.push('<div class="admin-sch-timeline-hour'+(s?" is-peak":"")+'">'+String(y).padStart(2,"0")+"</div>")}let m=(a||[]).map(function(y){let s=v(y),t=B(s),n=y.state!=="paused";return'<div class="admin-sch-timeline-row'+(n?"":" is-off")+'"><div class="admin-sch-timeline-row-time">'+u($(y))+'</div><div class="admin-sch-timeline-row-body"><span class="admin-sch-evt-icon is-'+s+'">'+t+'</span><span class="admin-sch-evt-desc">'+u(M(y))+"</span>"+(!1?'<span class="admin-sch-evt-conflict">\u26A0 '+ServerI18n.t("schConflict")+"</span>":"")+'<span class="admin-sch-evt-state'+(n?" is-on":"")+'">'+ServerI18n.t(n?"uiOn":"uiOff")+"</span></div></div>"}).join("");i.innerHTML='<div class="admin-sch-timeline-head"><div class="admin-sch-timeline-head-label">'+ServerI18n.t("schHour")+'</div><div class="admin-sch-timeline-hours">'+d.join("")+"</div></div>"+m}function E(a){let i=document.querySelector("[data-sch-calendar]");if(!i)return;let d=[ServerI18n.t("schDayMon"),ServerI18n.t("schDayTue"),ServerI18n.t("schDayWed"),ServerI18n.t("schDayThu"),ServerI18n.t("schDayFri"),ServerI18n.t("schDaySat"),ServerI18n.t("schDaySun")],r=new Date,m=(r.getDay()+6)%7,y=new Date(r);y.setDate(r.getDate()-m);let s=d.map(function(n,e){let l=new Date(y);return l.setDate(y.getDate()+e),'<div class="admin-sch-calendar-day-head'+(e===m?" is-today":"")+'">'+u(n)+'<span class="date">'+l.getDate()+"</span></div>"}).join(""),t=[0,1,2,3,4,5,6].map(function(n){return'<div class="admin-sch-calendar-cell">'+(n===m?(a||[]).slice(0,5).map(function(l){let w=v(l),A=B(w);return'<span class="admin-sch-cal-chip is-'+w+'">'+u($(l))+" "+A+"</span>"}).join(""):"")+"</div>"}).join("");i.innerHTML='<div class="admin-sch-calendar-head">'+s+'</div><div class="admin-sch-calendar-body">'+t+"</div>"}async function p(){let a=document.getElementById("schedulerJobsList"),i=document.getElementById("schedulerJobsCount");if(a)try{let d=await csrfFetch("/admin/scheduler/list",{method:"GET"});if(!d.ok){a.innerHTML='<div class="admin-emojis-empty">'+u(ServerI18n.t("loadJobsFailed"))+"</div>",i&&(i.textContent="\u2014");return}let r=await d.json();if(!Array.isArray(r.jobs)){a.innerHTML='<div class="admin-emojis-empty">'+u(ServerI18n.t("loadJobsFailed"))+"</div>",i&&(i.textContent="\u2014");return}i&&(i.textContent=ServerI18n.t("schItemCount",{n:r.jobs.length})),j(r.jobs),E(r.jobs);let m=document.querySelector("[data-sch-meta]");if(m){let y=new Date().toISOString().slice(0,10);m.textContent=ServerI18n.t("schTodayMeta",{date:y,n:r.jobs.length})}if(r.jobs.length===0){a.innerHTML="";let y=window.AdminEmpty.render("scheduler");y.dataset.emptyKind="scheduler",a.appendChild(y);return}a.innerHTML='<div class="admin-scheduler-jobs-head"><span></span><span>'+u(ServerI18n.t("schJobsHeadMsg"))+"</span><span>"+u(ServerI18n.t("schColInterval"))+"</span><span>"+u(ServerI18n.t("schColSent"))+"</span><span>"+u(ServerI18n.t("schColRepeat"))+"</span><span></span></div>"+r.jobs.map(R).join("")}catch(d){console.error("Scheduler fetch error:",d),a.innerHTML='<div class="admin-emojis-empty" style="color: var(--color-ink-error)">'+u(ServerI18n.t("loadJobsError"))+"</div>"}}async function o(a,i){try{let d=await csrfFetch("/admin/scheduler/"+encodeURIComponent(i),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:a})}),r=await d.json();d.ok?(showToast(i==="pause"?ServerI18n.t("jobPaused"):ServerI18n.t("jobResumed")),await p()):showToast(r.error||ServerI18n.t("actionFailed"),!1)}catch(d){console.error("Scheduler toggle error:",d),showToast(ServerI18n.t("actionFailed"),!1)}}async function h(a){try{let i=await csrfFetch("/admin/scheduler/cancel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({job_id:a})}),d=await i.json();i.ok?(showToast(ServerI18n.t("schedulerCancelled")||"Job cancelled"),await p()):showToast(d.error||ServerI18n.t("cancelFailed"),!1)}catch(i){console.error("Scheduler cancel error:",i),showToast(ServerI18n.t("cancelFailed"),!1)}}function c(){let a=document.getElementById("settings-grid");if(!a||document.getElementById(g))return;a.insertAdjacentHTML("beforeend",`
      <details id="${g}" class="admin-dsp2-fold lg:col-span-2">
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
              <button type="button" id="schedulerAddMsg" class="admin-ui-action admin-sch-add-msg">${u(ServerI18n.t("addMessageBtn"))}</button>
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
                <button type="button" id="schedulerCreateBtn" class="admin-ui-action is-primary admin-sch-create-btn">${u(ServerI18n.t("createBtn"))}</button>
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
            ${window.AdminSkeletons?window.AdminSkeletons.html("listRows",{rows:3}):u(ServerI18n.t("loadingJobs"))}
          </div>
        </div>
        </div>
      </details>
    `);let i=document.querySelectorAll("[data-sch-view]");i.forEach(s=>{s.addEventListener("click",()=>{let t=s.dataset.schView;i.forEach(l=>{l.classList.toggle("is-active",l===s),l.setAttribute("aria-selected",l===s?"true":"false")});let n=document.querySelector("[data-sch-timeline]"),e=document.querySelector("[data-sch-calendar]");n&&(n.hidden=t!=="timeline"),e&&(e.hidden=t!=="calendar")})}),L("","#ffffff",48);let d=document.getElementById("schedulerMessages");d&&d.addEventListener("click",function(s){let t=s.target.closest(".scheduler-remove-msg");t&&_(t)});let r=document.getElementById("schedulerAddMsg");r&&r.addEventListener("click",function(){L("","#ffffff",48)});let m=document.getElementById("schedulerCreateBtn");m&&m.addEventListener("click",k);let y=document.getElementById("schedulerJobsList");y&&y.addEventListener("click",function(s){let t=s.target.closest(".scheduler-job-toggle");if(t){o(t.dataset.jobId,t.dataset.action);return}let n=s.target.closest(".scheduler-job-cancel");n&&h(n.dataset.jobId)}),T||(T=window.AdminUtils.pollWhileVisible({el:function(){return document.getElementById(g)},intervalMs:f,tick:p}),window.addEventListener("beforeunload",function(){T&&(T(),T=null)}))}document.addEventListener("admin-route-mount",({detail:a})=>{a.route==="system"&&a.leaf==="integrations"&&c()})})()});var nn=be(()=>{(function(){"use strict";let u="admin-security-v2-page";var g=window.AdminUtils.escapeHtml;let f=null,T=!1,F=!1,P=0;function R(){let t=n=>ServerI18n.t(n);return`
        <div id="${u}" class="admin-security-page hud-page-stack lg:col-span-2" data-tpl="C">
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
      </div>`}function x(t){if(!t)return 0;let n=0;t.length>=8&&n++,t.length>=12&&n++;let e=(/[a-z]/.test(t)?1:0)+(/[A-Z]/.test(t)?1:0)+(/\d/.test(t)?1:0)+(/[^\w]/.test(t)?1:0);return e>=2&&n++,e>=3&&n++,Math.min(4,n)}function D(t){let n=document.getElementById("sec2-pw-meter"),e=document.getElementById("sec2-pw-label");if(!n||!e)return;let l=x(t),w=[0,25,50,75,100],A=["","is-bad","is-warn","is-warn","is-good"],b=["\u2014",ServerI18n.t("security2PwWeak"),ServerI18n.t("security2PwFair"),ServerI18n.t("security2PwGood"),ServerI18n.t("security2PwStrong")];n.style.width=w[l]+"%",n.className=A[l],e.textContent=b[l]}async function L(t){t.preventDefault();let n=document.getElementById("sec2-pw-current").value,e=document.getElementById("sec2-pw-new").value,l=document.getElementById("sec2-pw-confirm").value;if(!n||!e||!l){window.showToast&&showToast(ServerI18n.t("security2ToastFillAllFields"),!1);return}if(e.length<8){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMinLength"),!1);return}if(e!==l){window.showToast&&showToast(ServerI18n.t("security2ToastPasswordMismatch"),!1);return}try{let w=await window.csrfFetch("/admin/change_password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({current_password:n,new_password:e,confirm_password:l})}),A=await w.json().catch(()=>({}));w.ok?(window.showToast&&showToast(ServerI18n.t("security2ToastPasswordChanged"),!0),document.getElementById("sec2-pw-form").reset(),D(""),A.reauthenticate&&window.AdminSessionExpired?.open()):window.showToast&&showToast(A.error||ServerI18n.t("security2ToastChangeFailed"),!1)}catch(w){console.error("Password change error:",w),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function _(){let t=++P,n=document.getElementById("sec2-wsa-status");F=!0,k(!0),n.textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0;try{let e=await fetch("/admin/ws-auth",{credentials:"same-origin"});if(!e.ok)throw new Error(e.status);let l=await e.json();if(t!==P)return!1;f={require_token:!!l.require_token,token:l.token||""},document.getElementById("sec2-wsa-toggle").checked=!!l.require_token,document.getElementById("sec2-wsa-token").value=l.token||"",n.textContent=l.require_token?ServerI18n.t("security2StatusEnabled"):ServerI18n.t("security2StatusDisabled"),n.className="admin-ui-chip admin-sec-status-chip "+(l.require_token?"is-active":""),document.getElementById("sec2-wsa-load-error").hidden=!0,S();let w=localStorage.getItem("ws-auth-last-rotation");return document.getElementById("sec2-wsa-lastrot").textContent=w?new Date(parseInt(w,10)).toLocaleString():"\u2014",!0}catch{return t!==P||(f=null,k(!0),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-load-error").hidden=!1,n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip"),!1}finally{t===P&&(F=!1,k(T||!f),T||S())}}function k(t){["toggle","token","save","rotate","copy","reveal"].forEach(n=>{document.getElementById("sec2-wsa-"+n).disabled=t}),document.querySelector('[data-sec-danger="reset-ws"]')?.toggleAttribute("disabled",t)}function v(){return T||F||!f?!1:(T=!0,++P,k(!0),document.getElementById("sec2-wsa-status").textContent=ServerI18n.t("security2Loading"),document.getElementById("sec2-wsa-disabled-warning").hidden=!0,document.getElementById("sec2-wsa-draft-hint").hidden=!0,document.getElementById("sec2-wsa-saving-hint").hidden=!1,!0)}function B(){if(T=!1,document.getElementById("sec2-wsa-saving-hint").hidden=!0,k(F||!f),f&&!F){let t=document.getElementById("sec2-wsa-status");t.textContent=ServerI18n.t(f.require_token?"security2StatusEnabled":"security2StatusDisabled"),t.className="admin-ui-chip admin-sec-status-chip "+(f.require_token?"is-active":""),S()}}function S(){if(T||F||!f)return;document.getElementById("sec2-wsa-disabled-warning").hidden=f.require_token;let t=document.getElementById("sec2-wsa-toggle").checked!==f.require_token||document.getElementById("sec2-wsa-token").value.trim()!==f.token;document.getElementById("sec2-wsa-draft-hint").hidden=!t}function $(t){return String(t||"").split(/\n+/).map(n=>n.trim()).filter(Boolean)}function M(t){return String(t||"").split(",").map(n=>n.trim().toUpperCase()).filter(Boolean)}function j(t,n){let e=document.getElementById(t);e&&(e.textContent=n==null||n===""?"\u2014":String(n))}async function E(){try{let t=await fetch("/admin/security/settings",{credentials:"same-origin"}),n=await t.json().catch(()=>({}));if(!t.ok)throw new Error(n.error||t.status);let e=n.ip_allowlist||{},l=n.cors||{},w=n.tls||{},A=!!e.enabled,b=Array.isArray(e.entries)?e.entries:[],C=document.getElementById("sec2-ip-dot"),O=document.getElementById("sec2-ip-status-chip"),Q=document.getElementById("sec2-ip-toggle"),U=document.getElementById("sec2-ip-entries");C&&(C.classList.toggle("is-lime",A),C.classList.toggle("is-amber",!A)),O&&(O.textContent=A?ServerI18n.t("security2IpRestricted"):ServerI18n.t("security2StatusDisabled"),O.className="admin-ui-chip admin-sec-status-chip "+(A?"is-active":"is-warn")),Q&&(Q.checked=A),U&&(U.value=b.join(`
`)),j("sec2-ip-current",e.current_ip||"\u2014"),j("sec2-ip-status-line",A?ServerI18n.t("security2IpStatusEnabled",{n:b.length}):ServerI18n.t("security2IpStatusDisabled"));let z=Array.isArray(l.origins)?l.origins:["*"],I=Array.isArray(l.methods)?l.methods:[],N=document.getElementById("sec2-cors-origins"),K=document.getElementById("sec2-cors-credentials"),H=document.getElementById("sec2-cors-methods"),G=document.getElementById("sec2-cors-cred-dot");N&&(N.value=z.join(`
`)),K&&(K.checked=!!l.supports_credentials),H&&(H.value=I.join(", ")),G&&(G.classList.toggle("is-lime",!l.supports_credentials),G.classList.toggle("is-amber",!!l.supports_credentials)),j("sec2-cors-origins-line",z.join(", ")),j("sec2-cors-credentials-line",l.supports_credentials?"true":"false"),j("sec2-cors-methods-line",I.join(", "));let ie=w.hsts_enabled?ServerI18n.t("security2HstsConfigured",{header:w.hsts_header||"Strict-Transport-Security"}):ServerI18n.t("security2NotConfigured");j("sec2-hsts-status",ie)}catch(t){console.error("Security settings load error:",t);let n=document.getElementById("sec2-ip-status-chip");n&&(n.textContent=ServerI18n.t("security2LoadFailed"),n.className="admin-ui-chip is-danger admin-sec-status-chip")}}async function p(t){let n={};if(t==="ip")n.ip_allowlist={enabled:!!document.getElementById("sec2-ip-toggle")?.checked,entries:$(document.getElementById("sec2-ip-entries")?.value||"")};else if(t==="cors"){let e=$(document.getElementById("sec2-cors-origins")?.value||"");n.cors={origins:e.length?e:["*"],supports_credentials:!!document.getElementById("sec2-cors-credentials")?.checked,methods:M(document.getElementById("sec2-cors-methods")?.value||"")}}try{let e=await window.csrfFetch("/admin/security/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),l=await e.json().catch(()=>({}));if(!e.ok){window.showToast&&showToast(l.error||ServerI18n.t("security2ToastSaveFailed"),!1);return}window.showToast&&showToast(ServerI18n.t("security2ToastSecuritySettingsSaved"),!0),await E()}catch(e){console.error("Security settings save error:",e),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}}async function o(){if(T||F||!f)return;let t=document.getElementById("sec2-wsa-toggle").checked,n=document.getElementById("sec2-wsa-token").value.trim();if(t&&!n){window.showToast&&showToast(ServerI18n.t("security2ToastTokenRequiredWhenEnabled"),!1);return}if(v())try{let e=await window.csrfFetch("/admin/ws-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({require_token:t,token:n})}),l=await e.json().catch(()=>({}));e.ok?await _()&&window.showToast&&showToast(ServerI18n.t("security2ToastWsAuthSaved"),!0):window.showToast&&showToast(l.error||ServerI18n.t("security2ToastSaveFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{B()}}async function h(){if(!(T||F||!f||!await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("security2ResetWsTokenTitle"),subtitle:ServerI18n.t("cfmSubRotateWsToken"),severity:"warn",body:ServerI18n.t("security2RotateConfirmBody"),confirmLabel:ServerI18n.t("security2GenerateNewTokenLabel")}))&&v())try{let n=await window.csrfFetch("/admin/ws-auth/rotate",{method:"POST"}),e=await n.json().catch(()=>({}));if(n.ok){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}await _()&&window.showToast&&showToast(ServerI18n.t("security2ToastNewTokenGenerated"),!0)}else window.showToast&&showToast(e.error||ServerI18n.t("security2ToastRegenerateFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{B()}}function c(){let t=document.getElementById("sec2-wsa-token").value;if(!t){window.showToast&&showToast(ServerI18n.t("security2ToastTokenEmpty"),!1);return}window.AdminUtils.copyText(t,ServerI18n.t("security2ToastCopied"))}function a(){let t=document.getElementById("sec2-wsa-token");t.type=t.type==="password"?"text":"password";let n=t.type==="text",e=document.getElementById("sec2-wsa-reveal");e.setAttribute("aria-pressed",String(n)),e.textContent=ServerI18n.t(n?"security2WsAuthHideLabel":"security2WsAuthRevealLabel"),e.setAttribute("aria-label",e.textContent)}async function i(t){if(t==="reset-ws"&&(T||F||!f))return;let n={"revoke-tokens":{confirm:ServerI18n.t("security2ConfirmRevokeApiTokens"),url:"/admin/security/revoke-api-tokens",ok:l=>ServerI18n.t("security2ToastApiTokensRevoked",{n:l.revoked||0})},"revoke-firetoken":{confirm:ServerI18n.t("security2ConfirmRevokeFireToken"),url:"/admin/integrations/fire-token/revoke",ok:()=>ServerI18n.t("security2ToastFireTokenRevoked")},"reset-ws":{confirm:ServerI18n.t("security2ConfirmResetWsToken"),url:"/admin/ws-auth/rotate",ok:()=>ServerI18n.t("security2ToastWsTokenReset")}}[t];if(!(!n||!await window.HudConfirm?.open({icon:"\u26A0",title:n.title||ServerI18n.t("security2ConfirmDefaultTitle"),subtitle:n.subtitle||ServerI18n.t("cfmSubSecurityAction"),severity:n.severity||"warn",body:n.confirm,confirmLabel:n.confirmLabel||ServerI18n.t("security2ConfirmDefaultLabel")}))&&!(t==="reset-ws"&&!v()))try{let l=await window.csrfFetch(n.url,{method:"POST"}),w=await l.json().catch(()=>({}));if(!l.ok){window.showToast&&showToast(w.error||ServerI18n.t("security2ToastActionFailed"),!1);return}if(t==="reset-ws"){try{localStorage.setItem("ws-auth-last-rotation",String(Date.now()))}catch{}if(!await _())return}window.showToast&&showToast(n.ok(w),!0)}catch(l){console.error("Security danger action error:",l),window.showToast&&showToast(ServerI18n.t("security2ToastNetworkError"),!1)}finally{t==="reset-ws"&&B()}}function d(){let t=document.getElementById("sec2-session-self-line");if(t){let l=(navigator.userAgent||"").match(/(Chrome|Firefox|Safari|Edg|Opera)\/[\d.]+/),w=navigator.platform||navigator.userAgentData?.platform||"",A=l?l[0].split("/")[0]:"Browser";t.textContent=ServerI18n.t("security2SessionSelfLine",{browser:A,platform:w})}let n=document.getElementById("sec2-tls-dot"),e=document.getElementById("sec2-tls-status");if(n&&e){let l=location.protocol==="https:";n.classList.add(l?"is-lime":"is-crimson"),e.textContent=l?ServerI18n.t("security2TlsEnabledHttps"):ServerI18n.t("security2TlsDisabledHttp")}}function r(){let t=document.getElementById("sec2-pw-form");t&&t.addEventListener("submit",L);let n=document.getElementById("sec2-pw-new");n&&n.addEventListener("input",e=>D(e.target.value)),document.getElementById("sec2-wsa-save")?.addEventListener("click",o),document.getElementById("sec2-wsa-rotate")?.addEventListener("click",h),document.getElementById("sec2-wsa-copy")?.addEventListener("click",c),document.getElementById("sec2-wsa-reveal")?.addEventListener("click",a),document.getElementById("sec2-wsa-toggle")?.addEventListener("change",S),document.getElementById("sec2-wsa-token")?.addEventListener("input",S),document.getElementById("sec2-ip-save")?.addEventListener("click",()=>p("ip")),document.getElementById("sec2-cors-save")?.addEventListener("click",()=>p("cors")),document.querySelectorAll("[data-sec-disclose]").forEach(e=>{e.addEventListener("click",()=>{let l=document.querySelector(`[data-sec-disclosure="${e.dataset.secDisclose}"]`);l&&(l.hidden=!l.hidden,e.setAttribute("aria-expanded",l.hidden?"false":"true"),l.hidden||document.getElementById("sec2-pw-current")?.focus())})}),document.querySelectorAll("[data-sec-danger]").forEach(e=>{e.dataset.secBound!=="1"&&(e.dataset.secBound="1",e.addEventListener("click",()=>i(e.dataset.secDanger)))}),d(),_(),E()}function m(){let t=document.querySelector(".admin-dash-grid"),n=document.getElementById(u);if(!t||!n)return;let e=(t.dataset.activeLeaf||t.dataset.activeRoute)==="security";n.style.display=e?"":"none",!(!e||n.dataset.bound)&&(n.dataset.bound="1",r())}function y(){let t=document.getElementById("settings-grid");!t||document.getElementById(u)||(t.insertAdjacentHTML("beforeend",R()),m())}function s(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",y),document.addEventListener("admin-route-applied",m),y())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})()});var an=be(()=>{(function(){"use strict";let u="admin-backup-v2-page";var g=window.AdminUtils.escapeHtml;function f(){let s=t=>ServerI18n.t(t);return`
      <div id="${u}" class="admin-backup-page hud-page-stack lg:col-span-2" data-tpl="C">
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
      </div>`}async function T(){try{let s=await fetch("/get_settings",{credentials:"same-origin"});if(!s.ok)throw new Error(s.status);let t=await s.json(),n=["password","token","secret","hash"],e={};Object.keys(t||{}).forEach(C=>{n.some(O=>C.toLowerCase().includes(O))||(e[C]=t[C])});let l=new Blob([JSON.stringify({exported_at:new Date().toISOString(),version:1,settings:e},null,2)],{type:"application/json"}),w=URL.createObjectURL(l),A=new Date().toISOString().replace(/[:.]/g,"-"),b=document.createElement("a");b.href=w,b.download="danmu-settings-"+A+".json",document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(w),4e3),window.showToast&&showToast(ServerI18n.t("backupSettingsSnapshotDownloaded"),!0)}catch(s){console.error("Settings snapshot error:",s),window.showToast&&showToast(ServerI18n.t("backupSnapshotFailed"),!1)}}let F=null;function P(){F=null;let s=document.getElementById("bk2-settings-apply");s&&(s.disabled=!0,s.title=ServerI18n.t("backupApplyDisabledTitle"))}async function R(){let s=document.getElementById("bk2-settings-upload"),t=document.getElementById("bk2-settings-diff"),n=document.getElementById("bk2-settings-apply"),e=s&&s.files&&s.files[0];if(!e){P(),window.showToast&&showToast(ServerI18n.t("backupSelectJsonFirst"),!1);return}try{let l=await e.text(),w=JSON.parse(l),A=w.settings||w;if(!A||typeof A!="object"||Array.isArray(A))throw new Error(ServerI18n.t("backupSettingsMustBeObject"));let b=await fetch("/get_settings",{credentials:"same-origin"}),C=b.ok?await b.json():{},O=[];new Set([...Object.keys(C),...Object.keys(A)]).forEach(U=>{let z=JSON.stringify(C[U]),I=JSON.stringify(A[U]);z!==I&&(z===void 0?O.push("+ "+U+": "+I):I===void 0?O.push("- "+U+": "+z):O.push("~ "+U+": "+z+" \u2192 "+I))}),t.textContent=O.length?O.join(`
`):ServerI18n.t("backupNoDiff"),t.hidden=!1,F=A,n&&(n.disabled=!1,n.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast&&showToast(ServerI18n.t("backupDiffCount",{n:O.length}),!0)}catch(l){console.error("Dry-run error:",l),P(),t.textContent=ServerI18n.t("backupParseFailedDetail",{msg:l&&l.message?l.message:String(l)}),t.hidden=!1,window.showToast&&showToast(ServerI18n.t("backupParseFailed"),!1)}}async function x(){let s=document.getElementById("bk2-settings-diff"),t=document.getElementById("bk2-settings-apply");if(!F){window.showToast&&showToast(ServerI18n.t("backupDryRunFirst"),!1);return}if(await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplySettingsConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreSettings"),severity:"danger",body:ServerI18n.t("backupApplySettingsConfirmBody"),confirmLabel:ServerI18n.t("backupApplyBtn")}))try{let e=await window.csrfFetch("/admin/settings/restore",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({settings:F})}),l=await e.json().catch(()=>({}));if(!e.ok){s&&(s.hidden=!1,s.textContent=ServerI18n.t("backupApplyFailedDetail",{details:JSON.stringify(l.details||l,null,2)})),window.showToast&&showToast(ServerI18n.t("backupSettingsApplyFailed"),!1);return}s&&(s.hidden=!1,s.textContent=ServerI18n.t("backupApplyCompleteHeader")+`
Applied `+(l.applied||[]).length+" settings"),F=null,t&&(t.disabled=!0,t.title=ServerI18n.t("backupApplyDisabledTitle")),window.showToast&&showToast(ServerI18n.t("backupSettingsApplied"),!0)}catch(e){s&&(s.hidden=!1,s.textContent=ServerI18n.t("backupApplyErrorDetail",{msg:e&&e.message?e.message:String(e)})),window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}async function D(){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("backupClearHistoryConfirmTitle"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("backupClearHistoryConfirmBody"),confirmLabel:ServerI18n.t("backupClearHistoryConfirmLabel")}))try{(await window.csrfFetch("/admin/history/clear",{method:"POST"})).ok?window.showToast&&showToast(ServerI18n.t("backupHistoryCleared"),!0):window.showToast&&showToast(ServerI18n.t("backupClearFailed"),!1)}catch{window.showToast&&showToast(ServerI18n.t("backupNetworkError"),!1)}}function L(){let s=document.getElementById("bk2-factory-confirm"),t=document.getElementById("bk2-factory-reset");!s||!t||(s.addEventListener("input",()=>{let n=s.value.trim()==="reset";t.classList.toggle("is-ready",n),t.disabled=!n}),t.addEventListener("click",_))}async function _(){let s=document.getElementById("bk2-factory-confirm"),t=document.getElementById("bk2-factory-reset");if((s?.value||"").trim()!=="reset"){window.showToast&&showToast(ServerI18n.t("backupEnterResetToConfirm"),!1);return}if(await window.HudConfirm?.open({icon:"\u2298",title:"Factory reset",subtitle:ServerI18n.t("cfmSubFactoryReset"),severity:"danger",body:ServerI18n.t("backupFactoryResetConfirmBody"),confirmLabel:ServerI18n.t("backupFactoryResetConfirmLabel")}))try{t&&(t.disabled=!0);let e=await window.csrfFetch("/admin/backup/factory-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:"reset"})}),l=await e.json().catch(()=>({}));if(!e.ok||!l.ok){window.showToast&&showToast(ServerI18n.t("backupFactoryResetFailed"),!1),t&&(t.disabled=!1);return}s&&(s.value=""),t&&(t.classList.remove("is-ready"),t.disabled=!0),window.showToast&&showToast(ServerI18n.t("backupFactoryResetDone"),!0),S()}catch{t&&(t.disabled=!1),window.showToast&&showToast(ServerI18n.t("backupFactoryResetNetworkError"),!1)}}function k(){document.getElementById("bk2-settings-download")?.addEventListener("click",T),document.getElementById("bk2-settings-dryrun")?.addEventListener("click",R),document.getElementById("bk2-settings-apply")?.addEventListener("click",x),document.getElementById("bk2-clear-history")?.addEventListener("click",D),document.getElementById("bk2-pack-export")?.addEventListener("click",$),document.getElementById("bk2-pack-dryrun")?.addEventListener("click",c),document.getElementById("bk2-pack-apply")?.addEventListener("click",a),document.getElementById("bk2-assets-export")?.addEventListener("click",j),document.getElementById("bk2-assets-dryrun")?.addEventListener("click",i),document.getElementById("bk2-assets-apply")?.addEventListener("click",d),L(),S(),M()}let v=null,B=null;async function S(){let s=document.getElementById("bk2-pack-summary");if(s)try{let t=await fetch("/admin/backup/manifest",{credentials:"same-origin"});if(!t.ok){s.textContent=ServerI18n.t("backupPreviewUnavailable");return}let n=await t.json(),e=(n.total_bytes/(1024*1024)).toFixed(2);s.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:e})}catch{s.textContent=ServerI18n.t("backupPreviewFailedNetwork")}}function $(){let s=document.getElementById("bk2-pack-include-credentials")?.checked;window.location.href="/admin/backup/export"+(s?"?include_credentials=1":""),window.showToast?.(ServerI18n.t("backupDownloadingFullSnapshot"),!0)}async function M(){let s=document.getElementById("bk2-assets-summary");if(s)try{let t=await fetch("/admin/backup/assets/manifest",{credentials:"same-origin"});if(!t.ok){s.textContent=ServerI18n.t("backupAssetPreviewUnavailable");return}let n=await t.json(),e=(n.total_bytes/(1024*1024)).toFixed(2);s.innerHTML=ServerI18n.t("backupPackSizeSummary",{count:n.file_count||0,mb:e})}catch{s.textContent=ServerI18n.t("backupAssetPreviewFailedNetwork")}}function j(){window.location.href="/admin/backup/assets/export",window.showToast?.(ServerI18n.t("backupDownloadingAssetPack"),!0)}let E={unsafe_path:"backupSkipUnsafePath",not_backup_file:"backupSkipNotBackupFile",admin_password:"backupSkipAdminPassword",read_failed:"backupSkipReadFailed",plugin_upload_disabled:"backupSkipPluginUploadDisabled",webhook_no_credentials:"backupSkipWebhookNoCredentials",webhook_invalid:"backupSkipWebhookInvalid",credential_invalid:"backupSkipCredentialInvalid",webhook_store_mismatch:"backupSkipWebhookStoreMismatch"},p={webhook_updated:"backupMergeWebhookUpdated",webhook_kept:"backupMergeWebhookKept",unreadable_file_kept:"backupMergeUnreadableKept",fire_token_legacy_ignored:"backupMergeFireTokenLegacy",ws_auth_turned_off:"backupMergeWsAuthOff"};function o(s){return!s||!s.length?[]:[""].concat(ServerI18n.t("backupMergedHeader")).concat(s.map(t=>{let n=t&&p[t.code];return"  "+t.path+" \u2014 "+(n?ServerI18n.t(n):t.reason)}))}function h(s){return(s||[]).map(t=>{let n=t&&E[t.code];return"  "+t.path+" \u2014 "+(n?ServerI18n.t(n):t.reason)})}async function c(){let t=document.getElementById("bk2-pack-upload")?.files?.[0];if(!t){window.showToast?.(ServerI18n.t("backupSelectTarGzFirst"),!1);return}if(t.size>16*1024*1024){window.showToast?.(ServerI18n.t("backupFileOver16MB"),!1);return}let n=new FormData;n.append("file",t);let e=document.getElementById("bk2-pack-diff"),l=document.getElementById("bk2-pack-apply");try{let w=await window.csrfFetch("/admin/backup/import?dry_run=true",{method:"POST",body:n}),A=await w.json().catch(()=>({}));if(!w.ok||!A.ok){e&&(e.hidden=!1,e.textContent=ServerI18n.t("backupValidateFailedDetail",{details:JSON.stringify(A.errors||A,null,2)})),window.showToast?.(ServerI18n.t("backupDryRunFailed"),!1),l&&(l.disabled=!0),v=null;return}if(e){e.hidden=!1;let b=[],C=A.manifest||{};b.push("manifest version: "+(C.version||"?")),b.push("generated_at: "+(C.generated_at?new Date(C.generated_at*1e3).toISOString():"\u2014")),A.credentials==="omitted"&&b.push(ServerI18n.t("backupCredentialsKept")),b.push(""),b.push("Will write "+(A.members?.length||0)+" files:"),(A.members||[]).forEach(O=>{b.push("  "+O.label+"/"+O.path.split("/").slice(1).join("/")+" ("+(O.size||0)+" B)")}),A.skipped?.length&&(b.push(""),b.push("Skipped "+A.skipped.length+" entries:"),b.push(...h(A.skipped))),b.push(...o(A.merged)),e.textContent=b.join(`
`)}v=t,l&&(l.disabled=!1,l.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupDryRunPassedCount",{n:A.members?.length||0}),!0)}catch(w){window.showToast?.(ServerI18n.t("backupDryRunErrorDetail",{msg:w.message||""}),!1)}}async function a(){if(!v){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyFullPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestorePack"),severity:"danger",body:ServerI18n.t("backupApplyFullPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyPackConfirmLabel")}))return;let t=new FormData;t.append("file",v);try{let e=await(await window.csrfFetch("/admin/backup/import",{method:"POST",body:t})).json().catch(()=>({})),l=document.getElementById("bk2-pack-diff");if(l){l.hidden=!1;let w=[];e.ok?(w.push("\u2713 "+ServerI18n.t("backupApplyCompleteHeader")),w.push(""),w.push("Applied "+(e.applied||0)+" files"),e.restart_required&&w.push("\u26A0 "+ServerI18n.t("backupRestartRequired")),e.skipped?.length&&(w.push("Skipped "+e.skipped.length+" entries:"),w.push(...h(e.skipped))),w.push(...o(e.merged))):(w.push("\u2717 "+ServerI18n.t("backupApplyFailedHeader")),e.restart_required&&w.push(ServerI18n.t("backupRestartRequired")),w.push(JSON.stringify(e.errors||e,null,2))),l.textContent=w.join(`
`)}if(e.ok){let w=e.restart_required?"backupPackAppliedRestartHint":"backupPackApplied";window.showToast?.(ServerI18n.t(w,{n:e.applied}),!0),v=null;let A=document.getElementById("bk2-pack-apply");A&&(A.disabled=!0)}else window.showToast?.(ServerI18n.t("backupApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupApplyErrorToast",{msg:n.message||""}),!1)}}async function i(){let t=document.getElementById("bk2-assets-upload")?.files?.[0];if(!t){window.showToast?.(ServerI18n.t("backupSelectAssetTarGzFirst"),!1);return}if(t.size>64*1024*1024){window.showToast?.(ServerI18n.t("backupAssetPackOver64MB"),!1);return}let n=new FormData;n.append("file",t);let e=document.getElementById("bk2-assets-diff"),l=document.getElementById("bk2-assets-apply");try{let w=await window.csrfFetch("/admin/backup/assets/import?dry_run=true",{method:"POST",body:n}),A=await w.json().catch(()=>({}));if(!w.ok||!A.ok){e&&(e.hidden=!1,e.textContent=ServerI18n.t("backupAssetValidateFailedDetail",{details:JSON.stringify(A.errors||A,null,2)})),window.showToast?.(ServerI18n.t("backupAssetDryRunFailed"),!1),l&&(l.disabled=!0),B=null;return}if(e){e.hidden=!1;let b=[],C=A.manifest||{};b.push("manifest version: "+(C.version||"?")),b.push("generated_at: "+(C.generated_at?new Date(C.generated_at*1e3).toISOString():"\u2014")),b.push(""),b.push("Will write "+(A.members?.length||0)+" asset files:"),(A.members||[]).forEach(O=>{b.push("  "+O.path+" ("+(O.size||0)+" B)")}),A.skipped?.length&&(b.push(""),b.push("Skipped "+A.skipped.length+" entries:"),A.skipped.forEach(O=>b.push("  "+O.path+" \u2014 "+O.reason))),e.textContent=b.join(`
`)}B=t,l&&(l.disabled=!1,l.title=ServerI18n.t("backupApplyEnabledTitle")),window.showToast?.(ServerI18n.t("backupAssetDryRunPassedCount",{n:A.members?.length||0}),!0)}catch(w){window.showToast?.(ServerI18n.t("backupAssetDryRunErrorDetail",{msg:w.message||""}),!1)}}async function d(){if(!B){window.showToast?.(ServerI18n.t("backupDryRunFirst"),!1);return}if(!await window.HudConfirm?.open({icon:"\u26A0",title:ServerI18n.t("backupApplyAssetPackConfirmTitle"),subtitle:ServerI18n.t("cfmSubRestoreAssets"),severity:"danger",body:ServerI18n.t("backupApplyAssetPackConfirmBody"),confirmLabel:ServerI18n.t("backupApplyAssetPackConfirmTitle")}))return;let t=new FormData;t.append("file",B);try{let e=await(await window.csrfFetch("/admin/backup/assets/import",{method:"POST",body:t})).json().catch(()=>({})),l=document.getElementById("bk2-assets-diff");if(l){l.hidden=!1;let w=[];e.ok?(w.push("\u2713 "+ServerI18n.t("backupAssetApplyCompleteHeader")),w.push(""),w.push("Applied "+(e.applied||0)+" files"),e.skipped?.length&&w.push("Skipped "+e.skipped.length+" (see above)")):(w.push("\u2717 "+ServerI18n.t("backupAssetApplyFailedHeader")),w.push(JSON.stringify(e.errors||e,null,2))),l.textContent=w.join(`
`)}if(e.ok){window.showToast?.(ServerI18n.t("backupAssetPackApplied",{n:e.applied}),!0),B=null;let w=document.getElementById("bk2-assets-apply");w&&(w.disabled=!0),M()}else window.showToast?.(ServerI18n.t("backupAssetApplyFailedHeader"),!1)}catch(n){window.showToast?.(ServerI18n.t("backupAssetApplyErrorToast",{msg:n.message||""}),!1)}}function r(){let s=document.querySelector(".admin-dash-grid"),t=document.getElementById(u);if(!s||!t)return;let n=(s.dataset.activeLeaf||s.dataset.activeRoute)==="backup";t.style.display=n?"":"none",!(!n||t.dataset.bound)&&(t.dataset.bound="1",k())}function m(){let s=document.getElementById("settings-grid");!s||document.getElementById(u)||(s.insertAdjacentHTML("beforeend",f()),r())}function y(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",m),document.addEventListener("admin-route-applied",r),m())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y):y()})()});var sn=be(()=>{(function(){let u=f=>ServerI18n.t(f);function g(f,T,{act:F,order:P="votes",spotlight:R,liked:x=new Set,find:D="",unanswered:L=!1}){let _=R!==void 0,k=JSON.stringify([T,P,R,[...x],D,L,document.documentElement.lang]);if(f._snapshot===k)return;let v=f.contains(document.activeElement)&&document.activeElement.dataset.control;f._snapshot=k,f.replaceChildren();let B=T.filter($=>_&&$.id===R||(!L||$.state!=="answered")&&(!D||$.text.toLowerCase().includes(D)));B.length||(f.textContent=T.length?ServerI18n.t("liveFeedNoMatches"):u("stageEmpty")),B.sort(($,M)=>_&&(M.id===R)-($.id===R)||M.pinned-$.pinned||($.state==="answered")-(M.state==="answered")||(P==="votes"?M.votes-$.votes:0)||M.created-$.created);for(let $ of B){let o=function(h,c,a=!1){let i=document.createElement("button");i.type="button",i.dataset.control=$.id+c,i.textContent=h,i.disabled=a,i.onclick=()=>F($.id,c,T),p.appendChild(i)};var S=o;let M=document.createElement("article"),j=document.createElement("strong");j.textContent=$.text;let E=document.createElement("small");_&&$.id===R&&(M.className="is-projected"),E.textContent=[_&&$.id===R&&u("stageOnAir"),$.pinned&&u("stagePinned"),$.source==="slido"&&"Slido",$.state!=="open"&&u("stage"+$.state),$.copies>1&&"\xD7 "+$.copies].filter(Boolean).join(" \xB7 "),M.append(j,E);let p=document.createElement("div");p.className="stage-line",_?(p.append(u("stageLikes")+" "+$.votes),o(u($.pinned?"stageUnpin":"stagePin"),"pin"),o(u(R===$.id?"stageHide":"stageProject"),"project"),$.state!=="answered"&&o(u("stageanswered"),"answered"),$.state!=="later"&&o(u("stagelater"),"later"),$.state!=="open"&&o(u("stageReopen"),"open"),T.length>1&&o(u("stageMerge"),"merge")):o(u(x.has($.id)?"stageLiked":"stageLike")+" \xB7 "+$.votes,"vote",x.has($.id)||$.state==="answered"),M.append(p),f.append(M)}v&&Array.from(f.querySelectorAll("button")).find($=>$.dataset.control===v)?.focus({preventScroll:!0})}window.StageBoard={render:g}})()});var on=be(()=>{(function(){let u=P=>ServerI18n.t(P),g=(P,R,x=!1)=>`<button type="button" data-stage="${P}" class="admin-ui-action${x?" is-danger":""}">${u("stage"+R)}</button>`,f=(P,R)=>`<details><summary><span>${u("stage"+P)}</span><small data-summary="${P}"></small></summary>${R}</details>`;function T(){return`<div class="stage-tools" id="stage-tools">
      <div class="stage-line admin-bc-v4__secondary">
        <button type="button" class="admin-ui-action" data-bc-clear data-i18n="broadcastClearScreenBtn">${ServerI18n.t("broadcastClearScreenBtn")}</button>
        ${g("discard","Discard")}${g("stop","Stop",!0)}
      </div>
      ${f("Rehearsal",`<p data-practice-note>${u("stagePracticeNote")}</p>
        <div class="stage-line">${g("rehearse","Begin")}${g("finish","Finish")}</div>
        <div data-samples hidden>
          <input data-sample-text aria-label="${u("stageSample")}" maxlength="120" value="${u("stageSample")}">
          <div class="stage-line">
            <label>${u("stageCrowd")} <select data-count><option>1</option><option>10</option><option>30</option><option>50</option></select></label>
            <label>${u("stageSize")} <input data-size type="number" min="16" max="120" value="48"></label>
            <input type="color" aria-label="${u("stageColor")}" value="#ffffff" data-color>
            <label><input data-effect type="checkbox"> ${u("stageEffect")}</label>
            ${g("sample","SendTest")}
          </div>
        </div>`)}
      ${f("Announce",`<p data-notice-note hidden></p><textarea data-notice maxlength="500" rows="2" aria-label="${u("stageAnnounce")}"></textarea>
        <div class="stage-line">
          <select data-kind aria-label="${u("stageMode")}"><option value="scroll">${u("stageFollow")}</option>
            <option value="local">${u("stageLocal")}</option><option value="top_fixed">${u("stageFixed")}</option></select>
          <span data-length>0 / 500</span>${g("notice","SendNow")}
        </div>`)}
      ${f("Board",`<label><input type="checkbox" data-stage="questions"> ${u("stageCollect")}</label>
        <p>${u("stageBoardNote")}</p>
        <div data-questions hidden>
          <div class="stage-line stage-filter">
            <input type="search" data-find aria-label="${u("stageFind")}" placeholder="${u("stageFind")}">
            <select data-sort aria-label="${u("stageSort")}"><option value="votes">${u("stageLikes")}</option><option value="recent">${u("stageLatest")}</option></select>
            <label><input type="checkbox" data-unanswered> ${u("stageUnanswered")}</label>
          </div>
          <div class="stage-list"></div>
        </div>`)}
      ${f("Density",`<label><input type="checkbox" data-auto> ${u("stageAdaptive")}</label>
        <p>${u("stageDensityNote")}</p>
        <div class="stage-line"><label>${u("stageExpiry")} <input data-age type="number" min="5" max="60" value="60"></label>
        ${g("density","Apply")}</div>`)}
    </div>`}function F(P,R){let x=p=>P.querySelector(p),D=x("[data-notice]"),L=x('[data-stage="notice"]'),_=P.closest(".admin-broadcast-page").querySelector("[data-pressure]"),k,v=!1;function B(){x("[data-length]").textContent=D.value.length+" / 500",L.disabled=v||!k||k.stopped||k.stage.rehearsing||!D.value.trim()}D.addEventListener("input",B),B();async function S(p,o="control"){try{let h=await window.csrfFetch("/admin/broadcast/"+o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});if(h.status===409)return window.showToast?.(u("stageChanged"),!1),R();if(!h.ok)throw new Error;o==="send"?(D.value.trim()===p.text&&(D.value=""),window.showToast?.(u("stageSent"),!0)):p.action==="density"&&window.showToast?.(u("stageDone"),!0)}catch{window.showToast?.(u("stageFailed"),!1)}await R()}async function $(p,o,h){let c=k?.control_version??null,a;if(o==="merge"){let i=document.createElement("select");if(i.className="admin-ui-select",i.setAttribute("aria-label",u("stageMergeInto")),h.filter(d=>d.id!==p).forEach(d=>i.add(new Option(d.text,d.id))),!await window.HudConfirm.open({title:u("stageMergeInto"),body:i,confirmLabel:u("stageMerge")}))return;a=i.value}return S({action:"question",id:p,operation:o,target:a,expected_version:c})}P.addEventListener("click",async p=>{let o=p.target.closest("[data-stage]");if(!o||!k)return;let h=o.dataset.stage,c=k?.control_version??null;if((h==="stop"||h==="discard")&&!await window.HudConfirm.open({titleText:o.textContent,severity:"danger",bodyText:u(h==="stop"?"stageStopNote":"stageDiscardNote"),confirmLabel:o.textContent}))return;let a={action:h,expected_version:c};if(h==="notice"){let i=D.value.trim();if(!i||v)return;let d=x("[data-kind]").value;v=!0,B();try{await S({text:i,expected_version:c,layout:d==="local"?"scroll":d,localOnly:d==="local"},"send")}finally{v=!1,B()}return}h==="sample"&&Object.assign(a,{count:Number(x("[data-count]").value),size:Number(x("[data-size]").value),text:x("[data-sample-text]").value||u("stageSample"),color:x("[data-color]").value,effect:x("[data-effect]").checked}),h==="questions"&&(a.enabled=o.checked),h==="density"&&Object.assign(a,{enabled:x("[data-auto]").checked,seconds:Number(x("[data-age]").value)}),o.disabled=!0;try{await S(a)}finally{o.disabled=!1,k&&E(k)}});function M(){if(!k)return;let p=k.stage;window.StageBoard.render(x(".stage-list"),p.questions,{act:$,order:x("[data-sort]").value,spotlight:p.spotlight,find:x("[data-find]").value.trim().toLowerCase(),unanswered:x("[data-unanswered]").checked})}x("[data-sort]").onchange=M,x("[data-find]").oninput=M,x("[data-unanswered]").onchange=M;let j;function E(p){if(!p?.stage)return;k=p;let o=p.stage,h=o.pending,c=p.queue_size+h.count;_.textContent=[p.stopped?u("stageStopped"):o.rehearsing?u("stageRehearsal"):"",o.confirmed!=null?u("stageConfirmed")+" "+o.confirmed+" / "+p.overlay_count:"",u("stageWaiting")+" "+c,h.count>(h.expiring||0)?u("stageEstimate")+" "+h.seconds+" s":"",h.expiring?u("stageExpiring")+" "+h.expiring:"",u("stageActive")+" "+h.active+" / "+(h.cap||"\u221E")].filter(Boolean).join(" \xB7 "),x('[data-stage="discard"]').disabled=!c,x('[data-stage="stop"]').disabled=!!p.stopped,x('[data-stage="rehearse"]').hidden=o.rehearsing,x('[data-stage="rehearse"]').disabled=!!p.stopped||!p.overlay_count||p.session?.status==="live",x('[data-stage="finish"]').hidden=!o.rehearsing,x("[data-samples]").hidden=!o.rehearsing,B();let a=p.stopped?u("stageStopped"):p.session?.status==="live"?u("stageLiveNote"):p.overlay_count?"":ServerI18n.t("uiDisplayNoClients");x("[data-practice-note]").textContent=!o.rehearsing&&a||u("stagePracticeNote");let i=p.stopped?u("stageStopped"):o.rehearsing?u("stageRehearsal"):p.mode==="standby"?u("stageStandbyNotice"):"";x("[data-notice-note]").hidden=!i,x("[data-notice-note]").textContent=i,x('[data-summary="Board"]').textContent=o.questions_enabled?(o.spotlight?u("stageOnAir")+" \xB7 ":"")+o.questions.length:ServerI18n.t("notifStateDisabled"),x('[data-summary="Density"]').textContent=o.adaptive?o.max_age+" s":ServerI18n.t("notifStateDisabled"),x('[data-stage="questions"]').checked=o.questions_enabled,x("[data-questions]").hidden=!o.questions_enabled,j!==String(o.adaptive)+o.max_age&&(x("[data-auto]").checked=o.adaptive,x("[data-age]").value=o.max_age,j=String(o.adaptive)+o.max_age),M()}return E}window.AdminStage={template:T,bind:F}})()});var rn=be(()=>{(function(){"use strict";let u="admin-broadcast-v2-page",g="/admin/broadcast/status",f="/admin/broadcast/toggle",T={mode:null},F=0,P=null,R,x,D;async function L(){let t=++F;try{let n=await fetch(g,{credentials:"same-origin"});if(!n.ok)return!1;let e=await n.json();return t!==F||!["live","standby"].includes(e.mode)?!1:(P=e.session||null,T=e,R?.(e),Number.isInteger(e.overlay_count)&&e.overlay_count>=0?D=e.overlay_count:_(t),k(),d(),!0)}catch{return!1}}async function _(t){let n=null;try{let e=await fetch("/overlay_status",{credentials:"same-origin"});if(e.ok){let l=(await e.json()).overlay_count;Number.isInteger(l)&&l>=0&&(n=l)}}catch{}t===F&&(D=n,k(),d())}function k(){document.dispatchEvent(new CustomEvent("admin-overlay-state",{detail:{session:P,live:T.mode==null?null:T.mode==="live",count:D}}))}async function v(t,n){try{let e=await window.csrfFetch(f,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:t,...n})});if(!e.ok){if(e.status===409)return window.showToast?.(ServerI18n.t("stageChanged"),!1),!1;let l=await e.json().catch(()=>({}));throw new Error(l&&l.error?l.error:`HTTP ${e.status}`)}return T={...T,...await e.json(),stopped:!1},R?.(T),F+=1,k(),!0}catch(e){return console.warn("[admin-broadcast] toggle failed:",e),window.showToast&&window.showToast(ServerI18n.t("broadcastToastToggleFailed",{msg:e&&e.message||""}),!1),!1}}function B(t,n){let e=t==null?"uiDisplayUnknown":t?n>0?"uiDisplayOn":"uiDisplayEnabled":"uiDisplayOff",l=n==null?ServerI18n.t("uiDisplayCountUnknown"):n===0?ServerI18n.t("uiDisplayNoClients"):ServerI18n.t("setupWizardReadyDisplayOk",{n});return ServerI18n.t(e)+" \xB7 "+l}function S(t){return t?"broadcastBigPause":"broadcastBigResume"}async function $(t){let n=t?"standby":"live";if(!await L()||T.mode!==n||T.stage?.rehearsing)return window.showToast?.(ServerI18n.t("stageFailed"),!1),!1;let e={expected:n,expected_version:T.control_version},l=!!T.stopped,w=T.queue_size+(T.stage?.pending?.count||0);if(t&&(w||T.stopped)){let b=document.createElement("select");if(b.className="admin-ui-select",b.setAttribute("aria-label",ServerI18n.t("stageWaiting")),b.add(new Option(ServerI18n.t("stageKeep")+" \xB7 "+w,"play")),b.add(new Option(ServerI18n.t("stageDiscard"),"discard")),!await window.HudConfirm?.open({titleText:ServerI18n.t("stageResume"),body:w?b:ServerI18n.t("stageStopped"),confirmLabel:ServerI18n.t("stageResume")}))return!1;e.discard=b.value==="discard",e.resume=l}let A=await v(t?"live":"standby",e);return A||await L(),A&&window.showToast&&window.showToast(ServerI18n.t(t?"broadcastToastResumed":"broadcastToastPaused"),!0),d(),A}async function M(){return await L()?$(T.mode!=="live"):(window.showToast?.(ServerI18n.t("uiDisplayUnknown"),!1),!1)}async function j(){if(!T.control_version&&!await L()){window.showToast?.(ServerI18n.t("stageFailed"),!1);return}let t=T.control_version??null;if(await window.HudConfirm?.open({icon:"\u232B",title:ServerI18n.t("broadcastClearModalTitle"),subtitle:ServerI18n.t("cfmSubClearScreen"),severity:"danger",body:ServerI18n.t("broadcastClearModalBody"),confirmLabel:ServerI18n.t("broadcastClearScreenBtn")}))try{let e=await window.csrfFetch("/admin/overlay/clear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({expected_version:t})});if(e.status===409){window.showToast?.(ServerI18n.t("stageChanged"),!1),await L();return}e.ok?window.showToast&&showToast(ServerI18n.t("broadcastToastCleared"),!0):window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailedHttp",{status:e.status}),!1)}catch{window.showToast&&showToast(ServerI18n.t("broadcastToastClearFailed"),!1)}}window.AdminOverlayControl={setDisplay:$,toggleDisplay:M,clearScreen:j,statusText:B,toggleKey:S};function E(){let t=n=>ServerI18n.t(n);return`
      <div id="${u}" class="admin-broadcast-page hud-page-stack lg:col-span-2" data-bc-state="unknown">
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
      </div>`}let p=0,o=!1,h=0,c=3e4;function a(){x&&window.EventSource&&x.readyState===window.EventSource.OPEN&&Date.now()-h<c||i()}async function i(){if(!o){o=!0,h=Date.now();try{!await L()&&T.mode==null&&(D=null,d())}finally{o=!1}}}function d(){let t=document.getElementById(u);if(!t)return;let n=T.mode==null?null:T.mode==="live",e=n&&D>0?"live":n===!1?"standby":"unavailable",l=(U,z)=>{U&&U.textContent!==z&&(U.textContent=z)};t.dataset.bcState=e;let w=t.querySelector("[data-bc-statedot]");w&&(w.dataset.state=e);let A=t.querySelector("[data-bc-statelabel]");A&&(l(A,B(n,D)),A.dataset.state=e);let b=t.querySelector("[data-bc-big]");b&&(b.disabled=n==null||!!T.stage?.rehearsing,b.dataset.i18n=b.disabled?D===void 0?"loading":"uiDisplayRetrying":S(n),T.stage?.rehearsing&&(b.dataset.i18n="stageRehearsal"),T.stopped&&(b.dataset.i18n="stageResume"),l(b,ServerI18n.t(b.dataset.i18n)));let C=P||{},O=!!(C.id||C.name),Q=t.querySelector("[data-bc-session-ctx]");Q&&(Q.hidden=!O),O&&l(t.querySelector("[data-bc-session-id]"),String(C.name||C.id))}function r(){let t=document.getElementById(u);t&&(R=window.AdminStage?.bind(t.querySelector("#stage-tools"),L),t.querySelector("[data-bc-big]")?.addEventListener("click",()=>$(T.mode!=="live")),t.querySelector("[data-bc-clear]")?.addEventListener("click",j))}function m(){let t=document.getElementById(u),n=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf,e=n==="overlay"||n==="broadcast";if(!document.hidden&&t&&(e||n==="live")?!x&&window.EventSource&&(x=new EventSource("/admin/broadcast/events"),x.onmessage=i):x&&(x.close(),x=null),t&&(t.style.display=e?"":"none"),!e&&n!=="live"||!t||document.hidden){clearInterval(p),p=0;return}d(),!p&&(i(),p=setInterval(a,5e3))}function y(){let t=document.getElementById("settings-grid");!t||document.getElementById(u)||(t.insertAdjacentHTML("afterbegin",E()),r(),m())}function s(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",y),document.addEventListener("admin-route-applied",m),document.addEventListener("visibilitychange",m),y())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})()});var ln=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;function g(ee,W){return window.ServerI18n?window.ServerI18n.t(ee,W):ee}let f=["keyword","regex","rate_limit","fingerprint"],T={keyword:"ulWord",regex:"ulRegex",rate_limit:"ulRate",fingerprint:"blkMatchFingerprint"},F=["block","replace","allow","review"],P={block:"fltActBlock",replace:"fltActReplace",allow:"fltActAllow",review:"fltActReview"},R={keyword:["block","allow","review"],regex:["block","replace","allow","review"],rate_limit:["block"],fingerprint:["block"]},x={keyword:"modAddWordPlaceholder",regex:"blkPhRegex",rate_limit:"blkPhRate",fingerprint:"blkPhFingerprint"},D=[{value:"permanent",key:"msgDrawerPermanent"},{value:"session",key:"blkLifeSession"},{value:"3600",key:"msgDrawerDurationHour1"},{value:"86400",key:"msgDrawerDurationHour24"},{value:"604800",key:"msgDrawerDurationDay7"}];function L(ee){switch(ee.type){case"word":return{match:"keyword",action:"block"};case"keyword":return{match:"keyword",action:ee.action};case"replace":return{match:"regex",action:"replace"};case"regex":return{match:"regex",action:ee.action};case"rate_limit":return{match:"rate_limit",action:"block"};case"fingerprint":return{match:"fingerprint",action:"block"};default:return{match:"keyword",action:ee.action||"block"}}}function _(ee,W){return ee==="keyword"?W==="block"?"word":"keyword":ee==="regex"?W==="replace"?"replace":"regex":ee}function k(ee){return ee==="permanent"||ee==="session"?{lifetime:ee}:ee==="keep"?{lifetime:"timed"}:{lifetime:"timed",duration_sec:parseInt(ee,10)}}function v(ee){let W=new Date(ee*1e3),V=ce=>String(ce).padStart(2,"0"),X=`${V(W.getHours())}:${V(W.getMinutes())}`,ne=new Date;return W.toDateString()===ne.toDateString()?X:`${W.getMonth()+1}/${W.getDate()} ${X}`}function B(ee){return ee.lifetime==="session"?g("blkLifeSession"):ee.lifetime==="timed"&&ee.expires_at?g("blkLifeUntil",{time:v(ee.expires_at)}):g("msgDrawerPermanent")}function S(ee){return ee.type==="rate_limit"?g("blkRateSummary",{n:ee.max_count||5,s:ee.window_sec||60}):ee.type==="replace"?`${ee.pattern}  \u2192  ${ee.replacement||""}`:ee.pattern}let $=[{id:"url",key:"fltPresetUrl",pattern:"https?://[^\\s]+",action:"block"},{id:"allcaps",key:"fltPresetAllcaps",pattern:"^(?-i:(?!.*[a-z])(?=.*[A-Z][A-Z][A-Z])(?:.*?[A-Z]){8})",action:"review"},{id:"repeat",key:"fltPresetRepeat",pattern:"(.)\\1{6,}",action:"review"},{id:"emojionly",key:"blkPresetEmojiOnly",pattern:"^(?!\\s*$)(?:[\\U0001F000-\\U0001FAFF]\\uFE0F?|[\\u231A\\u231B\\u23E9-\\u23EC\\u23F0\\u23F3\\u25FD\\u25FE\\u2614\\u2615\\u2648-\\u2653\\u267F\\u2693\\u26A1\\u26AA\\u26AB\\u26BD\\u26BE\\u26C4\\u26C5\\u26CE\\u26D4\\u26EA\\u26F2\\u26F3\\u26F5\\u26FA\\u26FD\\u2705\\u270A\\u270B\\u2728\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2795-\\u2797\\u27B0\\u27BF\\u2B1B\\u2B1C\\u2B50\\u2B55]|[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u21AA\\u2300-\\u23FF\\u25AA-\\u25FE\\u2600-\\u27BF\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299]\\uFE0F|[0-9#*]\\uFE0F?\\u20E3|\\u200D|\\s)+$",action:"block"}];function M(ee,W){return W.find(V=>V.type==="regex"&&V.pattern===ee.pattern&&V.action===ee.action)}let j=[],E="all",p=null,o=!1,h=new Set,c=0,a=0,i=!0;function d(ee,W,V){return ee.map(X=>`<option value="${u(X)}"${X===V?" selected":""}>${u(W(X))}</option>`).join("")}function r(){return`
      <div id="sec-blacklist" class="hud-page-stack lg:col-span-2" data-tpl="B">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${u(g("modBlockedWordsTitle"))}</h2>
        </div>

        <div class="admin-block-add" data-block-add>
          <div class="admin-mod-addrow">
            <input type="text" id="blockRuleInput" class="admin-ui-input admin-ui-grow"
              placeholder="${u(g("modAddWordPlaceholder"))}" aria-label="${u(g("ulPattern"))}" />
            <button id="blockRuleSubmit" type="button" class="admin-ui-action is-primary admin-filter-action">${u(g("modAddWordBtn"))}</button>
            <button id="blockRuleCancel" type="button" class="admin-ui-action admin-filter-action" hidden>${u(g("cancel"))}</button>
          </div>
          <div class="admin-block-options">
            <select id="blockRuleMatch" class="admin-ui-select" aria-label="${u(g("blkMatchLabel"))}">
              ${d(f,ee=>g(T[ee]),"keyword")}
            </select>
            <select id="blockRuleAction" class="admin-ui-select" aria-label="${u(g("blkActionLabel"))}">
              ${d(F,ee=>g(P[ee]),"block")}
            </select>
            <select id="blockRuleLifetime" class="admin-ui-select" aria-label="${u(g("blkLifetimeLabel"))}">
              ${D.map(ee=>`<option value="${ee.value}">${u(g(ee.key))}</option>`).join("")}
            </select>
            <input type="text" id="blockRuleReplacement" class="admin-ui-input" hidden
              placeholder="${u(g("fltColReplacement"))}" aria-label="${u(g("fltColReplacement"))}" />
            <label class="admin-block-num" data-block-rate hidden>
              <span>${u(g("fltColMaxCount"))}</span>
              <input type="number" id="blockRuleMaxCount" class="admin-ui-input" value="5" min="1" max="100" />
            </label>
            <label class="admin-block-num" data-block-rate hidden>
              <span>${u(g("fltColWindowSec"))}</span>
              <input type="number" id="blockRuleWindowSec" class="admin-ui-input" value="60" min="1" max="3600" />
            </label>
          </div>
        </div>

        <div class="admin-flt-v4__quick" data-flt-quick>
          ${$.map(ee=>`
            <button type="button" class="admin-flt-v4__qchip" data-flt-quick-id="${ee.id}" aria-pressed="false">
              <span class="admin-flt-v4__qchip-toggle"><span class="admin-flt-v4__qchip-knob"></span></span>
              <span class="admin-flt-v4__qchip-label">${u(g(ee.key))}</span>
            </button>`).join("")}
        </div>

        <div class="admin-block-listhead">
          <span class="admin-ui-seg" id="blockRuleScope" role="tablist">
            ${["all"].concat(f).map(ee=>`
              <button type="button" class="seg-item${ee==="all"?" is-active":""}" data-scope="${ee}">
                ${u(g(ee==="all"?"fltChipAll":T[ee]))}
                <span class="admin-block-scope-count" data-scope-count="${ee}">0</span>
              </button>`).join("")}
          </span>
          <button id="blockRuleClearSession" type="button" class="admin-ui-chip" hidden>${u(g("blkClearSession"))}</button>
        </div>
        <div class="admin-ui-group" data-block-list-group>
          <div id="blockRuleList" class="admin-mod-wordlist"></div>
        </div>
        <div data-block-empty hidden></div>

        <details class="admin-dsp2-fold" id="blockRuleMore">
          <summary>${u(g("blkMoreTitle"))}</summary>
          <div class="admin-block-more">
            <label class="admin-block-num">
              <span>${u(g("uiColPriority"))} \xB7 ${u(g("fltPriorityTail"))}</span>
              <input type="number" id="blockRulePriority" class="admin-ui-input" value="0" min="0" max="9999" />
            </label>
            <div class="admin-mod-addrow">
              <input id="filterTestText" type="text" class="admin-ui-input admin-ui-grow"
                placeholder="${u(g("sampleText"))}" aria-label="${u(g("sampleText"))}" />
              <button id="filterTestBtn" type="button" class="admin-ui-action admin-filter-action">${u(g("testBtn"))}</button>
            </div>
            <div id="filterTestResult" class="admin-block-test-result" aria-live="polite"></div>
          </div>
        </details>

        <details class="admin-dsp2-fold" id="blockRuleLog">
          <summary>${u(g("fltLiveLog"))}</summary>
          <div class="hud-console-body" id="filterLiveLog"></div>
        </details>
      </div>`}function m(ee){let W=L(ee),V=u(ee.id);return`
      <div class="hud-rule-row admin-block-row${ee.enabled?"":" is-off"}" data-rule-id="${V}" data-rule-type="${u(ee.type)}"
        style="${ee.enabled?"":"opacity:0.45"}">
        <span class="admin-block-row__pattern">${u(S(ee))}</span>
        <span class="admin-block-row__meta">
          <span>${u(g(T[W.match]))}</span>
          <span class="admin-block-row__action" data-action="${u(W.action)}">${u(g(P[W.action]||"fltActBlock"))}</span>
          <span>${u(B(ee))}</span>
        </span>
        <label class="admin-block-row__toggle" title="${u(ee.enabled?g("enabled"):g("disabled"))}">
          <input type="checkbox" class="sr-only filter-toggle-cb" data-rule-id="${V}" ${ee.enabled?"checked":""} />
          <span class="admin-filter-toggle-dot ${ee.enabled?"is-on":"is-off"}"></span>
        </label>
        <button class="admin-ui-chip block-rule-edit" type="button" data-rule-id="${V}">${u(g("blkEdit"))}</button>
        <button class="filter-delete-btn" type="button" data-rule-id="${V}" title="${u(g("deleteRule"))}" aria-label="${u(g("deleteRule"))}">${window.AdminUtils.closeIcon}</button>
      </div>`}function y(){let ee=document.getElementById("blockRuleList");if(!ee)return;let W={all:j.length,keyword:0,regex:0,rate_limit:0,fingerprint:0};j.forEach(ce=>{W[L(ce).match]+=1}),Object.keys(W).forEach(ce=>{let ke=document.querySelector(`[data-scope-count="${ce}"]`);ke&&(ke.textContent=String(W[ce]))}),window.AdminTabs&&window.AdminTabs.setTabCount&&window.AdminTabs.setTabCount("moderation","blacklist",j.length||"");let V=j.filter(ce=>ce.lifetime==="session").length,X=document.getElementById("blockRuleClearSession");X&&(X.hidden=V===0);let ne=E==="all"?j:j.filter(ce=>L(ce).match===E);ee.innerHTML=ne.map(m).join(""),s(ne.length===0),t()}function s(ee){let W=document.querySelector("[data-block-list-group]"),V=document.querySelector("[data-block-empty]");if(!(!W||!V)&&(W.hidden=ee,V.hidden=!ee,V.innerHTML="",!!ee))if(window.AdminEmpty){let X=window.AdminEmpty.renderCustom({icon:"\u2298",title:g("blkEmpty"),accent:"var(--color-ink-error)"});X.dataset.emptyKind="filters",V.appendChild(X)}else V.innerHTML=`<div class="admin-block-empty" data-empty-kind="filters">${u(g("blkEmpty"))}</div>`}function t(){$.forEach(ee=>{let W=document.querySelector(`[data-flt-quick-id="${ee.id}"]`);if(!W)return;let V=M(ee,j),X=!!V&&V.enabled!==!1;W.classList.toggle("is-active",X),W.setAttribute("aria-pressed",X?"true":"false")})}let n=0;async function e(){let ee=++n;try{let W=await window.csrfFetch("/admin/filters/list");if(!W.ok)throw new Error("HTTP "+W.status);let V=await W.json();if(ee!==n)return;j=Array.isArray(V.rules)?V.rules:[],i=V.session_live!==!1}catch(W){if(ee!==n)return;console.error("Failed to fetch block rules:",W),window.showToast(g("fetchFiltersFailed"),!1)}y(),l()}function l(){let ee=w("blockRuleLifetime");if(!ee)return;let W=ee.querySelector('option[value="session"]'),V=i||!!(p&&p.lifetime==="session");W&&(W.hidden=!V,W.disabled=!V),!V&&ee.value==="session"&&(ee.value="permanent")}function w(ee){return document.getElementById(ee)}function A(){let ee=w("blockRuleMatch").value,W=w("blockRuleAction"),V=R[ee];Array.from(W.options).forEach(X=>{X.disabled=V.indexOf(X.value)===-1}),V.indexOf(W.value)===-1&&(W.value=V[0]),W.disabled=V.length===1,w("blockRuleInput").placeholder=g(x[ee]),w("blockRuleReplacement").hidden=W.value!=="replace",document.querySelectorAll("[data-block-rate]").forEach(X=>{X.hidden=ee!=="rate_limit"})}function b(){let ee=w("blockRuleMatch").value,W=w("blockRuleAction").value,V=w("blockRuleInput").value||"",X={type:_(ee,W),pattern:ee==="regex"?V:V.trim(),action:W,priority:parseInt(w("blockRulePriority").value,10)||0};return p&&p.type===X.type&&(X.type==="fingerprint"||X.type==="rate_limit")&&(X.action=p.action||W),X.type==="replace"&&(X.replacement=w("blockRuleReplacement").value||""),X.type==="rate_limit"&&(X.max_count=parseInt(w("blockRuleMaxCount").value,10)||5,X.window_sec=parseFloat(w("blockRuleWindowSec").value)||60),Object.assign(X,k(w("blockRuleLifetime").value))}function C(ee,W){let V=ee&&ee.code;return g(V==="duplicate"?"blkErrDuplicate":V==="invalid_regex"?"blkErrRegex":V==="unsafe_regex"?"blkErrUnsafe":V==="regex_timeout"?"blkErrTimeout":V==="no_session"?"blkErrNoSession":V==="save_failed"?"blkErrNotSaved":V==="conflict"?"blkErrConflict":V==="regex_busy"?"blkErrBusy":W)}function O(){c+=1,p=null,w("blockRuleInput").value="",w("blockRuleReplacement").value="",w("blockRuleMatch").value="keyword",w("blockRuleAction").value="block";let ee=w("blockRuleLifetime"),W=ee.querySelector('option[value="keep"]');W&&W.remove(),ee.value="permanent",w("blockRulePriority").value="0",w("blockRuleSubmit").textContent=g("modAddWordBtn"),w("blockRuleCancel").hidden=!0,A(),l()}function Q(ee){c+=1,p=ee;let W=L(ee);w("blockRuleMatch").value=W.match,A(),w("blockRuleAction").value=W.action,w("blockRuleInput").value=ee.pattern||"",w("blockRuleReplacement").value=ee.replacement||"",w("blockRuleMaxCount").value=String(ee.max_count||5),w("blockRuleWindowSec").value=String(ee.window_sec||60),w("blockRulePriority").value=String(ee.priority||0);let V=w("blockRuleLifetime"),X=V.querySelector('option[value="keep"]');if(X&&X.remove(),ee.lifetime==="timed"&&ee.expires_at){let ne=document.createElement("option");ne.value="keep",ne.textContent=B(ee),V.insertBefore(ne,V.firstChild),V.value="keep"}else V.value=ee.lifetime==="session"?"session":"permanent";A(),l(),w("blockRuleSubmit").textContent=g("blkSave"),w("blockRuleCancel").hidden=!1,w("blockRuleInput").focus()}async function U(){if(o)return;let ee=b();if(!ee.pattern&&ee.type!=="rate_limit"){window.showToast(g("patternRequired"),!1),w("blockRuleInput").focus();return}let W=p,V=c,X=()=>V===c,ne=W?"/admin/filters/update":"/admin/filters/add",ce=W?{rule_id:W.id,updates:ee}:ee,ke=w("blockRuleSubmit"),xe=++a;o=!0,W&&h.add(W.id),ke&&(ke.disabled=!0);try{let Be=await window.csrfFetch(ne,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ce)}),Ae=await Be.json().catch(()=>({}));if(W&&Be.status===404){X()&&O(),await e(),window.showToast(g("blkErrGone"),!1);return}if(!Be.ok){window.showToast(C(Ae,W?"updateRuleFailed":"addRuleFailed"),!1);return}X()&&O(),await e(),W?window.showToast(g("blkUpdated"),!0):window.AdminQuickAction&&Ae.rule_id?window.AdminQuickAction.fire({label:g("blkAdded",{pattern:ee.pattern||S(ee)}),undo:{label:g("histUndo"),run:async()=>{if(!await z(Ae.rule_id))throw new Error("remove failed")}}}):window.showToast(g("ruleAdded"),!0)}catch(Be){console.error("Save block rule error:",Be),window.showToast(g(W?"updateRuleFailed":"addRuleFailed"),!1)}finally{W&&h.delete(W.id),xe===a&&(o=!1),ke&&(ke.disabled=!1)}}async function z(ee){let W=await window.csrfFetch("/admin/filters/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:ee})});return W.ok&&await e(),W.ok}async function I(ee){let W=j.find(X=>X.id===ee);if(await window.HudConfirm?.open({icon:"\u2298",title:g("filtersDeleteTitle"),severity:"danger",bodyText:W?S(W):"",confirmLabel:g("filtersDeleteConfirm")}))try{await z(ee)?(p&&p.id===ee&&O(),window.showToast(g("ruleDeleted"),!0)):window.showToast(g("deleteRuleFailed"),!1)}catch(X){console.error("Delete block rule error:",X),window.showToast(g("deleteRuleFailed"),!1)}}let N={};async function K(ee,W){try{let V=await window.csrfFetch("/admin/filters/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule_id:ee,updates:{enabled:W}})}),X=await V.json().catch(()=>({}));if(!V.ok)return window.showToast(C(X,"updateRuleFailed"),!1),!1;let ne=j.find(ce=>ce.id===ee);return ne&&(ne.enabled=W),t(),!0}catch(V){return console.error("Toggle block rule error:",V),window.showToast(g("updateRuleFailed"),!1),!1}}function H(ee,W){let V=Array.from(document.querySelectorAll("#blockRuleList .admin-block-row")).find(ce=>ce.dataset.ruleId===ee);if(!V)return;let X=V.querySelector(".filter-toggle-cb");X&&(X.checked=W);let ne=V.querySelector(".admin-filter-toggle-dot");ne&&(ne.classList.toggle("is-on",W),ne.classList.toggle("is-off",!W)),V.classList.toggle("is-off",!W),V.style.opacity=W?"":"0.45"}async function G(ee,W){let V=N[ee]||(N[ee]={want:W,busy:!1});if(V.want=W,V.busy)return null;V.busy=!0;try{let X;do if(X=V.want,!await K(ee,X))return await e(),!1;while(V.want!==X);return H(ee,X),!0}finally{delete N[ee]}}async function ie(){let ee=j.filter(V=>V.lifetime==="session").length;if(await window.HudConfirm?.open({icon:"\u2298",title:g("blkClearSessionTitle"),severity:"danger",bodyText:g("blkClearSessionBody",{n:ee}),confirmLabel:g("blkClearSession")}))try{let V=await window.csrfFetch("/admin/filters/clear-session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),X=await V.json().catch(()=>({}));if(!V.ok)throw new Error("HTTP "+V.status);window.showToast(g("blkClearedSession",{n:X.removed||0}),!0),await e()}catch(V){console.error("Clear session rules error:",V),window.showToast(g("deleteRuleFailed"),!1)}}async function se(ee){let W=$.find(ne=>ne.id===ee);if(!W)return;let V=g(W.key),X=M(W,j);if(X&&X.enabled===!1){await G(X.id,!0)&&(window.showToast(g("filtersToastEnabled",{label:V}),!0),await e());return}if(X){let ne=await z(X.id).catch(()=>!1);window.showToast(ne?g("filtersToastDisabled",{label:V}):g("filtersToastDisableFailed"),ne);return}try{let ne=await window.csrfFetch("/admin/filters/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"regex",pattern:W.pattern,action:W.action,priority:50,lifetime:i?"session":"permanent"})});if(!ne.ok){let ce=await ne.json().catch(()=>({}));window.showToast(g("filtersToastEnableFailed",{msg:C(ce,"addRuleFailed")}),!1);return}window.showToast(g("filtersToastEnabled",{label:V}),!0),await e()}catch{window.showToast(g("filtersToastEnableFailed",{msg:""}),!1)}}async function le(){let ee=w("filterTestText"),W=w("filterTestResult"),V=(ee.value||"").trim();if(!V){window.showToast(g("sampleTextRequired"),!1),ee.focus();return}let X=b();if(!X.pattern&&X.type!=="rate_limit"){window.showToast(g("patternRequired"),!1),w("blockRuleInput").focus();return}W.textContent=g("testing");try{let ne=await window.csrfFetch("/admin/filters/test",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rule:X,text:V})}),ce=await ne.json().catch(()=>({}));if(!ne.ok){W.textContent=C(ce,"testError");return}let ke={block:g("blocked"),replace:g("replaced"),allow:g("allowed"),review:g("fltActReview")}[ce.action]||g("noMatch");W.dataset.verdict=ce.action||"pass",W.textContent=ce.action==="replace"?`${ke} \u2192 ${ce.text||""}`:ke}catch(ne){console.error("Test block rule error:",ne),W.textContent=g("testError")}}let ge=6,ve=[],Te=0,$e=null;function Z(ee){let W=new Date(ee*1e3),V=X=>String(X).padStart(2,"0");return`${V(W.getHours())}:${V(W.getMinutes())}:${V(W.getSeconds())}`}let te={BLOCK:"fltActBlock",REPLACE:"fltActReplace",MASK:"fltActReplace",ALLOW:"fltActAllow",REVIEW:"fltActReview"};function re(){let ee=w("filterLiveLog");if(ee){if(ve.length===0){ee.innerHTML=`<div class="admin-block-empty">${u(g("fltNoEvents"))}</div>`;return}ee.innerHTML=ve.map(W=>{let V=String(W.action||"").toUpperCase(),X=te[V]?g(te[V]):V,ne=String(W.source||"").slice(0,16);return`<div class="admin-filter-log-row" data-action="${u(V)}">
        <span class="admin-filter-log-row__time">${u(Z(W.ts))}</span>
        <span class="admin-filter-log-row__action">${u(X)}</span>
        <span class="admin-filter-log-row__text">\u300C${u(W.text_excerpt||"")}\u300D<span class="admin-filter-log-row__rule"> \u2014 ${u(g("blkLogRule",{pattern:W.pattern||""}))}${ne?" \xB7 "+u(ne):""}</span></span>
      </div>`}).join("")}}async function de(){try{let ee=await fetch(`/admin/filters/events?since=${Te}`,{credentials:"same-origin"});if(!ee.ok)return;let W=await ee.json();if(!Array.isArray(W.events)||W.events.length===0)return;for(ve.unshift(...W.events);ve.length>ge;)ve.pop();Te=W.latest_seq||Te,re()}catch{}}function oe(ee){w("blockRuleMatch").addEventListener("change",A),w("blockRuleAction").addEventListener("change",A),w("blockRuleSubmit").addEventListener("click",U),w("blockRuleCancel").addEventListener("click",O),w("blockRuleInput").addEventListener("keydown",X=>{X.key==="Enter"&&!X.isComposing&&(X.preventDefault(),U())}),w("filterTestBtn").addEventListener("click",le),w("filterTestText").addEventListener("keydown",X=>{X.key==="Enter"&&!X.isComposing&&(X.preventDefault(),le())}),w("blockRuleClearSession").addEventListener("click",ie),ee.querySelector("[data-flt-quick]").addEventListener("click",X=>{let ne=X.target.closest("[data-flt-quick-id]");ne&&se(ne.dataset.fltQuickId)});let W=w("blockRuleScope");W.addEventListener("click",X=>{let ne=X.target.closest("[data-scope]");ne&&(E=ne.dataset.scope,W.querySelectorAll("[data-scope]").forEach(ce=>ce.classList.toggle("is-active",ce===ne)),y())});let V=w("blockRuleList");V.addEventListener("change",X=>{let ne=X.target.closest(".filter-toggle-cb");if(!ne)return;G(ne.dataset.ruleId,ne.checked);let ce=ne.closest(".admin-block-row"),ke=ce?.querySelector(".admin-filter-toggle-dot");ke&&(ke.classList.toggle("is-on",ne.checked),ke.classList.toggle("is-off",!ne.checked)),ce&&(ce.style.opacity=ne.checked?"":"0.45")}),V.addEventListener("click",X=>{let ne=X.target.closest(".filter-delete-btn");if(ne)return I(ne.dataset.ruleId);let ce=X.target.closest(".block-rule-edit");if(ce){let ke=j.find(xe=>xe.id===ce.dataset.ruleId);ke&&!h.has(ke.id)&&Q(ke)}}),$e&&$e(),$e=window.AdminUtils.pollWhileVisible({el:()=>w("filterLiveLog"),intervalMs:4e3,tick:de})}function pe(){let ee=document.getElementById("settings-grid");if(!ee)return;p=null,E="all",o=!1,a+=1,c+=1,ee.insertAdjacentHTML("beforeend",r());let W=document.getElementById("sec-blacklist");oe(W),A(),re(),e()}let fe=!1;document.addEventListener("admin-route-applied",ee=>{let W=!!(ee.detail&&ee.detail.route==="moderation"&&ee.detail.leaf==="blacklist");W&&!fe&&document.getElementById("blockRuleList")&&e(),fe=W});function Ie(){if(!window.DANMU_CONFIG?.session?.logged_in)return;let ee=()=>document.getElementById("settings-grid")&&!document.getElementById("sec-blacklist");new MutationObserver(()=>{ee()&&pe()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),ee()&&pe()}window.AdminBlockRules={viewOf:L,typeFor:_,lifetimePayload:k,ACTIONS_FOR_MATCH:R,QUICK:$,refresh:e},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ie):Ie()})()});var dn=be(()=>{(function(){"use strict";var u=window.AdminUtils.escapeHtml;function g(){return`
      <div id="sec-fingerprints" style="display:none" class="admin-fp-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${u(ServerI18n.t("fingerprintsTitle"))}</h2>
          <p class="admin-ui-page-note">${u(ServerI18n.t("fingerprintsDesc"))}</p>
        </div>

        <div class="admin-fp-toolbar">
          <span id="adminFingerprintCount" class="admin-fp-count">\u2014</span>
          <span style="flex:1"></span>
          <button id="adminFingerprintRefreshBtn" class="admin-ui-action admin-fp-toolbar-action" type="button">${u(ServerI18n.t("refreshBtn"))}</button>
          <button id="adminFingerprintResetBtn" class="admin-ui-action is-danger admin-fp-toolbar-action" type="button">${u(ServerI18n.t("fingerprintResetBtn"))}</button>
        </div>

        <div class="admin-fp-card" id="adminFingerprintTableWrap">
          <div class="admin-fp-loading">${u(ServerI18n.t("loadingFingerprints"))}</div>
        </div>
      </div>
    `}function f(D){var L=ServerI18n.t("fingerprintState_"+D),_="";return D==="blocked"?_=" is-crimson":D==="flagged"?_=" is-amber":D==="active"?_=" is-cyan":_=" is-mute",'<span class="admin-fp-state'+_+'">'+u(L)+"</span>"}function T(D){if(!D)return"\u2014";try{var L=new Date(D*1e3);return L.toLocaleTimeString()}catch{return String(D)}}function F(D){var L=document.getElementById("adminFingerprintTableWrap");if(L){if(!D||D.length===0){L.innerHTML="";var _=window.AdminEmpty.render("audience");_.dataset.emptyKind="fingerprints",L.appendChild(_);return}var k='<div class="admin-fp-row admin-fp-row--head"><span>'+u(ServerI18n.t("fingerprintCol_hash"))+"</span><span>"+u(ServerI18n.t("fingerprintCol_ip"))+"</span><span>"+u(ServerI18n.t("fingerprintCol_ua"))+'</span><span class="num">'+u(ServerI18n.t("fingerprintCol_msgs"))+'</span><span class="num">'+u(ServerI18n.t("fingerprintCol_rate"))+'</span><span class="num">'+u(ServerI18n.t("fingerprintCol_blocked"))+"</span><span>"+u(ServerI18n.t("fingerprintCol_state"))+"</span><span>"+u(ServerI18n.t("fingerprintCol_lastSeen"))+"</span></div>",v=D.map(function(B){var S=B.blocked|0,$=B.hash||"",M=$.slice(0,8);return'<div class="admin-fp-row admin-fp-data" data-fp-hash="'+u($)+'"><span class="admin-fp-hash admin-identity-fp" title="'+u($)+'">fp:'+u(M)+'</span><span class="admin-fp-ip admin-identity-ip">'+u(B.ip||"\u2014")+'</span><span class="admin-fp-ua" title="'+u(B.ua||"")+'">'+u(B.ua||"\u2014")+'</span><span class="admin-fp-num">'+(B.msgs|0)+'</span><span class="admin-fp-num">'+(B.rate_per_min|0)+'/m</span><span class="admin-fp-num '+(S>0?"is-crimson":"is-mute")+'">'+S+"</span><span>"+f(B.state||"active")+'</span><span class="admin-fp-ts">'+u(T(B.last_seen))+"</span></div>"}).join("");L.innerHTML=k+v}}async function P(){var D=document.getElementById("adminFingerprintCount");try{var L=await fetch("/admin/fingerprints?limit=100",{method:"GET",credentials:"same-origin"});if(!L.ok)throw new Error("HTTP "+L.status);var _=await L.json(),k=_.records||[];if(F(k),D){var v=_.count||k.length,B=_.flagged!=null?_.flagged:k.filter(function($){return $.state==="flagged"||$.state==="blocked"}).length;D.textContent=ServerI18n.t("fpCountSummary",{unique:v,flagged:B})}}catch($){console.error("[admin-fingerprints] fetch failed:",$);var S=document.getElementById("adminFingerprintTableWrap");S&&(S.innerHTML='<span class="hud-pill is-danger">'+u(ServerI18n.t("loadFingerprintsFailed"))+"</span>")}}async function R(){if(await window.HudConfirm?.open({icon:"\u27F3",title:ServerI18n.t("fpResetTitle"),subtitle:ServerI18n.t("cfmSubResetFingerprints"),severity:"danger",body:ServerI18n.t("fingerprintResetConfirm"),confirmLabel:ServerI18n.t("fpResetConfirm")}))try{var L=await window.csrfFetch("/admin/fingerprints/reset",{method:"POST"});if(L.ok)window.showToast(ServerI18n.t("fingerprintResetOk")),await P();else{var _=await L.json().catch(function(){return{}});window.showToast(_.error||ServerI18n.t("fingerprintResetFailed"),!1)}}catch(k){console.error("[admin-fingerprints] reset error:",k),window.showToast(ServerI18n.t("fingerprintResetFailed"),!1)}}function x(){var D=document.getElementById("moderation-grid")||document.getElementById("settings-grid");if(!(!D||document.getElementById("sec-fingerprints"))){D.insertAdjacentHTML("beforeend",g());var L=document.getElementById("adminFingerprintRefreshBtn");L&&L.addEventListener("click",P);var _=document.getElementById("adminFingerprintResetBtn");_&&_.addEventListener("click",R)}}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",x),x(),window.AdminUtils.pollWhileVisible({el:()=>document.getElementById("sec-fingerprints"),intervalMs:1e4,tick:P}))})})()});var cn=be(()=>{(function(){"use strict";document.addEventListener("DOMContentLoaded",()=>{if(!window.DANMU_CONFIG?.session?.logged_in)return;var u=window.AdminUtils.escapeHtml;let g=(r,m)=>{let y=window.ServerI18n?.t?.(r);return y&&y!==r?y:m||r};document.addEventListener("admin-route-mount",({detail:r})=>{if(r.route!=="widgets"||document.getElementById("sec-widgets"))return;let m=document.getElementById("assets-grid");m&&f(m)});function f(r){let m=document.createElement("div");m.id="sec-widgets",m.className="admin-widgets-page hud-page-stack lg:col-span-2";let y=location.origin+"/overlay";m.dataset.tpl="B",m.innerHTML=`
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${u(g("widgetsTitle"))}</h2>
          <p class="admin-ui-page-note">${u(g("widgetsDesc"))}</p>
          <!-- \u8A2D\u8A08\u7A3F 08 \xB7 W1\uFF1A\u4E3B\u8981\u52D5\u4F5C\u5728\u9801\u9996\u53F3\u5074\u3002\u9801\u9996\u5728\u6A19\u984C\u8207\u8DEF\u7531\u540C\u540D\u6642\u6703\u88AB
               \u4F75\u9032 topbar\uFF0Cshell \u7684 [data-route-action] \u63D2\u69FD\u6703\u628A\u9019\u4E00\u584A\u63A5\u904E\u53BB
               \uFF08\u898B admin.js \u7684 _dedupSectionTitles\uFF09\u3002 -->
          <div class="admin-ui-page-actions admin-ow-addrow">
            <button id="widget-add" type="button" class="admin-ui-action is-primary">
              ${u(g("widgetsAddBtn"))}
            </button>
            <div class="admin-ow-addmenu" data-ow-addmenu hidden>
              <button type="button" data-ow-add="scoreboard">${u(g("widgetScoreboard"))}</button>
              <button type="button" data-ow-add="ticker">${u(g("widgetTicker"))}</button>
              <button type="button" data-ow-add="label">${u(g("widgetLabel"))}</button>
            </div>
          </div>
        </div>

        <div class="hud-page-grid-2">
          <div class="hud-page-stack" style="gap:12px">
            <div id="widgets-list" class="admin-widgets-list"></div>
            <div class="admin-widgets-actions">
              <button id="widget-clear-all" type="button" class="admin-ui-action is-danger admin-widget-toolbar-action">
                ${u(g("clearAll"))}
              </button>
            </div>
          </div>

          <aside class="hud-page-stack" style="gap:12px;position:sticky;top:0">
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${u(g("widgetsPreviewLabel"))}</div>
              <div class="admin-ow-stage" data-ow-stage></div>
              <p class="admin-ow-card-note">${u(g("widgetsDragHint"))}</p>
            </div>
            <div class="admin-ui-card admin-ow-railcard">
              <div class="admin-ui-monolabel">${u(g("widgetsObsLabel"))}</div>
              <p class="admin-ow-card-note">
                ${u(g("widgetsObsNote"))}
              </p>
              <div class="admin-ow-urlrow">
                <code class="admin-ow-url" data-ow-obs-url>${u(y)}</code>
                <button type="button" class="admin-ui-action admin-widget-toolbar-action" data-ow-copy>${u(g("widgetsCopyBtn"))}</button>
              </div>
              <div class="admin-ow-card-meta">
                <span>${u(g("widgetsResolutionHint"))}</span><code>1920 \xD7 1080</code>
              </div>
            </div>
          </aside>
        </div>`,r.appendChild(m);let s=document.getElementById("widget-add"),t=m.querySelector("[data-ow-addmenu]");s.addEventListener("click",n=>{n.stopPropagation(),t.hidden=!t.hidden}),t.addEventListener("click",n=>{let e=n.target.closest("[data-ow-add]")?.dataset.owAdd;e&&(t.hidden=!0,P(e))}),document.addEventListener("click",n=>{!t.hidden&&!n.target.closest(".admin-ui-page-actions")&&(t.hidden=!0)}),document.getElementById("widget-clear-all").addEventListener("click",L),m.querySelector("[data-ow-copy]")?.addEventListener("click",()=>{let n=m.querySelector("[data-ow-obs-url]")?.textContent||"";window.AdminUtils.copyText(n,ServerI18n.t("widgetsToastUrlCopied"))}),F()}async function T(r,m="GET",y=null){let s={method:m,headers:{"Content-Type":"application/json"},credentials:"same-origin"};if(y){let n=document.querySelector('meta[name="csrf-token"]');n&&(s.headers["X-CSRF-Token"]=n.content),s.body=JSON.stringify(y)}return(await fetch("/admin/widgets/"+r,s)).json()}async function F(){try{let r=await T("list");k(r.widgets||[])}catch(r){console.error("[admin-widgets] Load failed:",r)}}async function P(r){let m={scoreboard:{title:"Score",teams:[{name:"Team A",score:0,color:"#38bdf8"},{name:"Team B",score:0,color:"#fbbf24"}],position:"top-left"},ticker:{messages:["Welcome!","Subscribe for updates"],speed:60,position:"bottom-center"},label:{text:"Hello World",fontSize:28,position:"top-right"}};try{await T("create","POST",{type:r,config:m[r]||{}}),F()}catch(y){console.error("[admin-widgets] Create failed:",y)}}async function R(r){let m=ServerI18n.t("widgetDeleteConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsDeleteTitle"),subtitle:ServerI18n.t("cfmSubDeleteWidget"),severity:"danger",body:m,confirmLabel:ServerI18n.t("widgetsDeleteConfirmBtn")}))try{await T("delete","POST",{id:r}),F()}catch(s){console.error("[admin-widgets] Delete failed:",s)}}async function x(r,m){try{await T("update","POST",{id:r,config:m}),F()}catch(y){console.error("[admin-widgets] Update failed:",y)}}async function D(r,m,y){try{await T("score","POST",{id:r,team_index:m,delta:y}),F()}catch(s){console.error("[admin-widgets] Score update failed:",s)}}async function L(){let r=ServerI18n.t("widgetClearConfirm");if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("widgetsClearTitle"),subtitle:ServerI18n.t("cfmSubClearWidgets"),severity:"danger",body:r,confirmLabel:ServerI18n.t("clearAll")}))try{await T("clear","POST",{}),F()}catch(y){console.error("[admin-widgets] Clear failed:",y)}}let _=["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right","center"];function k(r){let m=document.getElementById("widgets-list");if(m){if(m.innerHTML="",o(r),r.length===0){let y=window.AdminEmpty.renderCustom({icon:"\u2B1A",title:ServerI18n.t("widgetNone"),desc:ServerI18n.t("widgetsEmptyDesc"),actionLabel:ServerI18n.t("widgetsEmptyAction"),action:()=>document.getElementById("widget-add")?.click()});y.dataset.emptyKind="widgets",m.appendChild(y);return}r.forEach(y=>{m.appendChild(M(y))})}}let v={scoreboard:"\u25A6",ticker:"\u224B",label:"\u25AD"};function B(r){return g("widgetPos_"+String(r||"top-left").replace("-","_"),r||"")}function S(r){let m=r.config||{},y="";r.type==="scoreboard"?y=(m.teams||[]).map(t=>`${t.name} ${t.score}`).join(" \xB7 "):r.type==="ticker"?(y=(m.messages||[])[0]||"",y&&(y=`\u300C${y}\u300D`)):r.type==="label"&&(y=m.text?`\u300C${m.text}\u300D`:"");let s=B(r.position);return y?`${y} \xB7 ${s}`:s}function $(r){return r==="scoreboard"?g("widgetScoreboard"):r==="ticker"?g("widgetTicker"):r==="label"?g("widgetLabel"):r}function M(r){let m=document.createElement("div");m.className="admin-widget-card",r.visible!==!1&&m.classList.add("is-on");let y=document.createElement("button");y.type="button",y.className="admin-widget-summary",y.setAttribute("aria-expanded","false"),y.innerHTML='<span class="admin-widget-summary-icon" aria-hidden="true">'+u(v[r.type]||"\u25AB")+'</span><span class="admin-widget-summary-name">'+u($(r.type))+'</span><span class="admin-widget-summary-text">'+u(S(r))+"</span>"+(r.visible===!1?'<span class="admin-widget-summary-off">'+u(g("widgetHiddenChip"))+"</span>":"")+'<span class="admin-widget-summary-chev" aria-hidden="true">\u203A</span>',m.appendChild(y);let s=document.createElement("div");s.className="admin-widget-card-body",s.hidden=!0,y.addEventListener("click",()=>{s.hidden=!s.hidden,y.setAttribute("aria-expanded",s.hidden?"false":"true"),m.classList.toggle("is-open",!s.hidden)});let t=d(g("widgetPosition"),_,r.position,w=>x(r.id,{position:w}));s.appendChild(t),r.type==="scoreboard"?h(s,r):r.type==="ticker"?c(s,r):r.type==="label"&&a(s,r);let n=document.createElement("div");n.className="admin-widget-card-actions";let e=document.createElement("button");e.type="button",e.className="admin-ui-action admin-widget-card-action",e.textContent=r.visible?g("widgetHide"):g("widgetShow"),e.addEventListener("click",()=>x(r.id,{visible:!r.visible})),n.appendChild(e);let l=document.createElement("button");return l.type="button",l.className="admin-ui-action is-danger admin-widget-card-action",l.textContent=g("remove"),l.addEventListener("click",()=>R(r.id)),n.appendChild(l),s.appendChild(n),m.appendChild(s),m}let j={"top-left":[0,0],"top-center":[1,0],"top-right":[2,0],center:[1,1],"bottom-left":[0,2],"bottom-center":[1,2],"bottom-right":[2,2]};function E(r,m){let y="top-left",s=1/0;for(let[t,[n,e]]of Object.entries(j)){let l=r-n/2,w=m-e/2,A=l*l+w*w;A<s&&(s=A,y=t)}return y}function p(r){let m=r.config||{};return r.type==="scoreboard"?(m.teams||[]).map(y=>`${y.name} ${y.score}`).join("  ")||g("widgetScoreboard"):r.type==="ticker"?(m.messages||[])[0]||g("widgetTicker"):r.type==="label"?m.text||g("widgetLabel"):r.type}function o(r){let m=document.querySelector("[data-ow-stage]");if(m){if(m.innerHTML="",!r.length){m.innerHTML='<span class="admin-ow-stage-empty">'+u(g("widgetsStageEmpty"))+"</span>";return}r.forEach(y=>{let s=document.createElement("div");s.className="admin-ow-box is-"+(y.position||"top-left"),y.visible===!1&&s.classList.add("is-off"),s.dataset.owBox=y.id,s.draggable=!0,s.textContent=p(y),s.title=$(y.type),s.addEventListener("dragend",t=>{let n=m.getBoundingClientRect();if(!n.width||!n.height)return;let e=(t.clientX-n.left)/n.width,l=(t.clientY-n.top)/n.height;if(e<0||e>1||l<0||l>1)return;let w=E(e,l);w!==y.position&&x(y.id,{position:w})}),m.appendChild(s)})}}function h(r,m){let y=m.config||{},s=i(window.ServerI18n?.t?.("widgetScoreboardTitle")||"TITLE",y.title||"",t=>x(m.id,{title:t}));r.appendChild(s),(y.teams||[]).forEach((t,n)=>{let e=document.createElement("div");e.className="admin-widget-team";let l=document.createElement("input");l.type="color",l.value=t.color||"#38bdf8",l.className="admin-widget-team-color",l.addEventListener("change",()=>{let O=[...y.teams];O[n]={...O[n],color:l.value},x(m.id,{teams:O})}),e.appendChild(l);let w=document.createElement("input");w.type="text",w.value=t.name,w.className="admin-widget-input",w.addEventListener("change",()=>{let O=[...y.teams];O[n]={...O[n],name:w.value},x(m.id,{teams:O})}),e.appendChild(w);let A=document.createElement("span");A.className="admin-widget-team-score",A.textContent=t.score,e.appendChild(A);let b=document.createElement("button");b.type="button",b.className="admin-widget-step",b.textContent="\u2212",b.addEventListener("click",()=>D(m.id,n,-1)),e.appendChild(b);let C=document.createElement("button");C.type="button",C.className="admin-widget-step",C.textContent="+",C.addEventListener("click",()=>D(m.id,n,1)),e.appendChild(C),r.appendChild(e)})}function c(r,m){let y=m.config||{},s=document.createElement("div");s.className="admin-widget-row";let t=document.createElement("span");t.className="lbl",t.textContent=window.ServerI18n?.t?.("speed")||"SPEED",s.appendChild(t);let n=document.createElement("input");n.type="range",n.min="10",n.max="200",n.value=y.speed||60,n.style.flex="1",n.addEventListener("change",()=>{x(m.id,{speed:parseInt(n.value)})}),s.appendChild(n);let e=document.createElement("span");e.style.cssText="min-width:38px;font-family:var(--font-mono);font-size:13px;color: var(--color-ink-accent);text-align:right",e.textContent=n.value,n.addEventListener("input",()=>{e.textContent=n.value}),s.appendChild(e),r.appendChild(s);let l=document.createElement("div");l.className="admin-widget-row",l.style.alignItems="flex-start";let w=document.createElement("span");w.className="lbl",w.textContent=window.ServerI18n?.t?.("widgetTickerMessages")||"MESSAGES",l.appendChild(w);let A=document.createElement("textarea");A.className="admin-widget-textarea",A.value=(y.messages||[]).join(`
`),A.rows=3,A.placeholder=ServerI18n.t("widgetTickerPlaceholder"),A.addEventListener("change",()=>{let b=A.value.split(`
`).filter(C=>C.trim());x(m.id,{messages:b})}),l.appendChild(A),r.appendChild(l)}function a(r,m){let y=m.config||{};r.appendChild(i(window.ServerI18n?.t?.("widgetLabelText")||"TEXT",y.text||"",s=>x(m.id,{text:s}))),r.appendChild(i(window.ServerI18n?.t?.("size")||"SIZE",String(y.fontSize||24),s=>x(m.id,{fontSize:parseInt(s)||24}),"number"))}function i(r,m,y,s="text"){let t=document.createElement("div");t.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=r,t.appendChild(n);let e=document.createElement("input");return e.type=s,e.value=m,e.className="admin-widget-input",e.addEventListener("change",()=>y(e.value)),t.appendChild(e),t}function d(r,m,y,s){let t=document.createElement("div");t.className="admin-widget-row";let n=document.createElement("span");n.className="lbl",n.textContent=r,t.appendChild(n);let e=document.createElement("select");return e.className="admin-widget-select",m.forEach(l=>{let w=document.createElement("option");w.value=l,w.textContent=l,l===y&&(w.selected=!0),e.appendChild(w)}),e.addEventListener("change",()=>s(e.value)),t.appendChild(e),t}})})()});var un=be(()=>{(function(){"use strict";if(!document.body||!document.body.classList.contains("admin-body"))return;let u=["live","polls","moderation","viewer","widgets","effects","assets","system","history","notifications","audience","overlay","about"];function g(){let U=window.ADMIN_ROUTES||{},z={};return u.forEach(I=>{let N=U[I];N&&N.title&&(z[I]={title:N.title})}),z}let f=[{labelKey:"styleThemePacks",route:"viewer/themes",section:"sec-themes"},{labelKey:"cmdkSettingViewerDefaults",route:"viewer/defaults",section:"sec-viewer-config-defaults"},{labelKey:"cmdkSettingViewerTheme",route:"viewer/page",section:"sec-viewer-theme"},{labelKey:"cmdkSettingViewerLimits",route:"viewer/limits",section:"sec-viewer-config-limits"},{labelKey:"overlayLayoutFoldTitle",route:"overlay",section:"sec-overlay-layout"},{labelKey:"cmdkSettingBlacklist",route:"moderation/blacklist",section:"sec-blacklist"},{labelKey:"cmdkSettingRatelimit",route:"moderation",tab:"ratelimit",section:"sec-ratelimit"},{labelKey:"cmdkSettingEffects",route:"effects",section:"sec-effects"},{labelKey:"cmdkSettingEffectsMgmt",route:"effects",section:"sec-effects-mgmt"},{labelKey:"adminRouteTitle_security",route:"system/security",section:"admin-security-v2-page"},{labelKey:"adminRouteTitle_backup",route:"system/backup",section:"admin-backup-v2-page"},{labelKey:"adminRouteTitle_integrations",route:"system/integrations",section:"sec-extensions-overview"},{labelKey:"tabExtPlugins",route:"system/plugins",section:"sec-plugins"},{labelKey:"tabExtApiKeys",route:"system/api-tokens",section:"sec-api-tokens-overview"},{labelKey:"adminRouteTitle_firetoken",route:"system/firetoken",section:"sec-firetoken-overview"},{label:"Emoji",route:"assets/emojis",section:"sec-emojis"},{label:"Stickers",route:"assets/stickers",section:"sec-stickers"},{label:"Sounds",route:"assets/sounds",section:"sec-sounds"},{labelKey:"adminRouteTitle_fonts",route:"fonts",section:"sec-fonts"},{labelKey:"tabExtWebhooks",route:"system/webhooks",section:"sec-webhooks"},{labelKey:"tabExtScheduler",route:"system/scheduler",section:"sec-scheduler"},{label:"Fingerprints",route:"fingerprints",section:"sec-fingerprints"},{labelKey:"cmdkSettingSystemOverview",route:"system",section:"sec-system-overview"}],T=[{id:"actions",labelKey:"cmdkGroupActions",types:["action"]},{id:"pages",labelKey:"cmdkGroupPages",types:["route","setting","theme"]},{id:"messages",labelKey:"cmdkGroupMessages",types:["message","user"]}];function F(){let U=document.querySelector('meta[name="csrf-token"]');return U&&U.content||""}function P(U,z){if(typeof window.csrfFetch=="function")return window.csrfFetch(U,z);let I=Object.assign({credentials:"same-origin"},z||{}),N=new Headers(z&&z.headers||{});return N.set("X-CSRF-Token",F()),I.headers=N,fetch(U,I)}function R(U,z){typeof window.showToast=="function"&&window.showToast(U,z!==!1)}let x=[{id:"restart-effects",labelKey:"cmdkActionReloadEffects",subKey:"adminNavEffects",action:()=>P("/effects/reload",{method:"POST"}).then(U=>R(U.ok?ServerI18n.t("effectsReloadFallback"):ServerI18n.t("cmdkToastEffectsReloadFailed"),U.ok)).catch(()=>R(ServerI18n.t("cmdkToastEffectsReloadFailed"),!1))},{id:"overlay-off",labelKey:"broadcastBigPause",subKey:"adminNavOverlay",action:()=>window.AdminOverlayControl?.setDisplay(!1)},{id:"reset-poll",labelKey:"cmdkActionResetPoll",subKey:"adminNavPolls",action:()=>P("/admin/poll/reset",{method:"POST"}).then(U=>R(U.ok?ServerI18n.t("cmdkToastPollReset"):ServerI18n.t("cmdkToastPollResetFailed"),U.ok)).catch(()=>R(ServerI18n.t("cmdkToastPollResetFailed"),!1))},{id:"clear-history",labelKey:"cmdkActionClearHistory",subKey:"adminNavHistory",action:async()=>{if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("cmdkActionClearHistory"),subtitle:ServerI18n.t("cfmSubClearHistory"),severity:"danger",body:ServerI18n.t("cmdkClearHistoryBody"),confirmLabel:ServerI18n.t("cmdkClearHistoryConfirm")}))return P("/admin/history/clear",{method:"POST"}).then(z=>R(z.ok?ServerI18n.t("cmdkToastHistoryCleared"):ServerI18n.t("cmdkToastHistoryClearFailed"),z.ok)).catch(()=>R(ServerI18n.t("cmdkToastHistoryClearFailed"),!1))}},{id:"logout",labelKey:"logout",sub:"",action:()=>fetch("/logout",{method:"POST",credentials:"same-origin"}).finally(()=>location.reload())},{id:"reload-page",labelKey:"cmdkActionReloadPage",sub:"",action:()=>location.reload()}],D=null,L=null,_=null,k="",v=[],B=[],S=0,$=null,M=null,j=null,E=15e3;function p(U){return String(U??"").replace(/[&<>"']/g,z=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[z])}function o(U,z){if(!z)return 0;let I=String(U||"").toLowerCase(),N=z.toLowerCase(),K=0,H=0,G=0,ie=0;for(;K<I.length&&H<N.length;)I[K]===N[H]?(H++,ie++,G+=2+ie):ie=0,K++;return H<N.length?-1:(I.startsWith(N)&&(G+=10),G)}function h(){let U=document.createElement("div");U.className="admin-cmdk",U.setAttribute("hidden",""),U.setAttribute("aria-hidden","true"),U.innerHTML=`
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
    `,document.body.appendChild(U),D=U,L=U.querySelector(".admin-cmdk-input"),_=U.querySelector(".admin-cmdk-list"),U.addEventListener("click",z=>{z.target.matches("[data-cmdk-close]")&&O()}),L.addEventListener("input",z=>{k=z.target.value,A()}),L.addEventListener("keydown",c),_.addEventListener("click",z=>{let I=z.target.closest("[data-cmdk-idx]");I&&(S=parseInt(I.dataset.cmdkIdx,10)||0,i())})}function c(U){if(U.key==="Escape"){U.preventDefault(),O();return}if(U.key==="ArrowDown"){U.preventDefault(),a(1);return}if(U.key==="ArrowUp"){U.preventDefault(),a(-1);return}if(U.key==="Enter"){U.preventDefault(),i();return}}function a(U){if(!v.length)return;S=(S+U+v.length)%v.length,b();let z=_.querySelector(`[data-cmdk-idx="${S}"]`);z&&z.scrollIntoView({block:"nearest"})}function i(){let U=v[S];if(U){if(U.type==="route")window.location.hash="#/"+U.route,O();else if(U.type==="setting")window.location.hash="#/"+U.route,setTimeout(()=>window.dispatchEvent(new Event("hashchange")),20),setTimeout(()=>{let z=document.getElementById(U.section);z&&(z.scrollIntoView({behavior:"smooth",block:"start"}),z.tagName==="DETAILS"&&!z.open&&(z.open=!0))},80),O();else if(U.type==="message")window.location.hash="#/messages",O();else if(U.type==="user")window.location.hash="#/system",setTimeout(()=>{let z=document.getElementById("sec-fingerprints");z&&z.scrollIntoView({behavior:"smooth",block:"start"})},80),O();else if(U.type==="theme"){let z=window.AdminThemes;(z&&z.activate?z.activate(U.id):Promise.resolve({ok:!1})).then(I=>{I.ok?(R(ServerI18n.t("cmdkThemeApplied",{name:U.label}),!0),j=null):R(ServerI18n.t("cmdkThemeApplyFailed"),!1)}).catch(()=>R(ServerI18n.t("cmdkThemeApplyFailed"),!1)),O()}else if(U.type==="action"){try{let z=U.action&&U.action();z&&typeof z.then=="function"&&z.catch(()=>{})}catch{}O()}}}let d={live:"adminNavGroupLive",overlay:"adminNavGroupLive",polls:"adminNavGroupLive",moderation:"adminNavGroupLive",viewer:"adminNavGroupAppearance",effects:"adminNavGroupAppearance",assets:"adminNavGroupAppearance",widgets:"adminNavGroupAppearance",system:"adminNavGroupSystem",history:"adminNavGroupSystem"};function r(U){return Object.entries(g()).map(([z,I])=>{let N=Math.max(o(I.title,U),o(z,U)),K=d[z];return{type:"route",route:z,label:I.title,sub:K?ServerI18n.t(K):"",score:N}}).filter(z=>z.score>=0)}function m(U){let z=g()[U];if(!z)return"";let I="adminRouteTitle_"+U,N=ServerI18n.t(I);return N!==I?N:z.title}function y(U){return f.map(z=>{let I=z.labelKey?ServerI18n.t(z.labelKey):z.label;return{type:"setting",route:z.route,tab:z.tab,section:z.section,label:m(z.route.split("/")[0])?`${m(z.route.split("/")[0])} \u203A ${I}`:I,sub:"",score:o(I,U)}}).filter(z=>z.score>=0)}function s(U){return $?($.records||[]).map(I=>{let N=I.text||I.message||"",K=I.nickname||I.user||"guest",H=(I.timestamp||"").slice(11,19)||"\u2014",G=(I.fingerprint||I.fp||"").slice(0,8);return{type:"message",label:`${N}  \xB7  @${K}`,sub:G?`${H} \xB7 fp:${G}`:H,score:Math.max(o(N,U),o(K,U))}}).filter(I=>I.score>=0):[]}function t(U){if(!j)return[];let z=j.records||[],I=j.active||"";return z.map(N=>{let K=N.label||N.display_name||N.name||"",H=N.description||ServerI18n.t("cmdkThemeDefaultDesc"),G=N.name===I;return{type:"theme",id:N.name,label:G?ServerI18n.t("cmdkThemeActive",{name:K}):K,sub:H,score:Math.max(o(K,U),o(N.name||"",U),o(H,U))}}).filter(N=>N.score>=0)}function n(U){return x.map(z=>{let I=ServerI18n.t(z.labelKey),N=z.subKey?ServerI18n.t(z.subKey):z.sub;return{type:"action",id:z.id,label:I,sub:N,action:z.action,score:Math.max(o(I,U),o(z.id,U),o(N,U))}}).filter(z=>z.score>=0)}function e(U){return M?(M.records||[]).map(I=>{let N=I.fingerprint||I.fp||I.id||"",K=I.ip||I.last_ip||"",H=I.nickname||"";return{type:"user",label:H?`@${H}  \xB7  ${N.slice(0,12)}\u2026`:`${N.slice(0,12)}\u2026`,sub:`user \xB7 ${K||ServerI18n.t("cmdkIpUnknown")}`,score:Math.max(o(N,U),o(K,U),o(H,U))}}).filter(I=>I.score>=0):[]}async function l(){let U=Date.now(),z=[];(!$||U-$.at>E)&&z.push(fetch("/admin/history?hours=24&limit=50",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{$={at:U,records:I&&I.records||[]}}).catch(()=>{$={at:U,records:[]}})),(!M||U-M.at>E)&&z.push(fetch("/admin/fingerprints?limit=50",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{M={at:U,records:I&&I.records||[]}}).catch(()=>{M={at:U,records:[]}})),(!j||U-j.at>E)&&z.push(fetch("/admin/themes",{credentials:"same-origin"}).then(I=>I.ok?I.json():null).then(I=>{j={at:U,records:I&&I.themes||[],active:I&&I.active||""}}).catch(()=>{j={at:U,records:[],active:""}})),z.length&&await Promise.all(z)}let w={actions:5,pages:5,messages:4};async function A(){await l();let U=k.trim(),z={action:n(U),route:r(U),setting:y(U),theme:t(U),message:s(U),user:e(U)};v=[],B=[],T.forEach(I=>{let N=I.types.reduce((K,H)=>K.concat(z[H]||[]),[]).sort((K,H)=>H.score-K.score).slice(0,w[I.id]||5);N.length&&(B.push({id:I.id,labelKey:I.labelKey,from:v.length,count:N.length}),v=v.concat(N))}),S=0,b()}function b(){if(!v.length){_.innerHTML=`<li class="admin-cmdk-empty">${ServerI18n.t("cmdkEmptyResults")}</li>`;return}let U=[];B.forEach(z=>{U.push(`<li class="admin-cmdk-group" role="presentation">${p(ServerI18n.t(z.labelKey))}</li>`);for(let I=z.from;I<z.from+z.count;I++){let N=v[I],K=I===S;U.push(`
        <li class="admin-cmdk-row ${K?"is-active":""}"
            data-cmdk-idx="${I}" role="option" aria-selected="${K}">
          <span class="admin-cmdk-label">${p(N.label)}</span>
          <span class="admin-cmdk-sub">${p(N.sub||"")}</span>
          <span class="admin-cmdk-shortcut" aria-hidden="true">${K?"\u21B5":""}</span>
        </li>`)}}),_.innerHTML=U.join("")}function C(){D||h(),D.removeAttribute("hidden"),D.setAttribute("aria-hidden","false"),D.classList.add("is-open"),k="",L.value="",A(),setTimeout(()=>L.focus(),20)}function O(){D&&(D.setAttribute("hidden",""),D.setAttribute("aria-hidden","true"),D.classList.remove("is-open"))}function Q(){return!!(D&&!D.hasAttribute("hidden"))}window.AdminCommandPalette={open:C,close:O,isOpen:Q,toggle:()=>Q()?O():C()}})()});var mn=be(()=>{(function(){"use strict";let u="sec-sessions-overview";var g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(h){return String(h).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})},f={sessions:[],total:0,exportId:null,exportFormat:"csv",exportPii:!1,loading:!0};function T(h){if(h=Number(h)||0,h<=0)return"\u2014";var c=Math.floor(h/3600),a=Math.floor(h%3600/60),i=h%60;return c>0?c+"h "+a+"m":a>0?a+"m":i+"s"}function F(h){if(!h)return"\u2014";try{var c=typeof h=="number"?new Date(h<1e12?h*1e3:h):new Date(h);return c.toLocaleString(ServerI18n.dateLocale(),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{return String(h)}}function P(){return'<div id="'+u+'" class="admin-sessions-page hud-page-stack lg:col-span-2" data-tpl="B"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("adminRouteTitle_sessions")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("sessionsPageNote")+'</p></div><form action="/admin/history/export" method="get" class="admin-ui-card"><label>'+ServerI18n.t("historyExportHours")+' <input class="admin-ui-input" type="number" name="hours" min="1" max="168" value="24" required></label> <select class="admin-ui-input" name="format" aria-label="'+ServerI18n.t("historyFileFormat")+'"><option value="csv">CSV</option><option value="json">JSON</option><option value="srt">SRT</option></select> <button class="admin-ui-action" type="submit">'+ServerI18n.t("backupDownloadBtn")+'</button></form><div class="admin-sessions-table" id="admin-sessions-table-body"></div><div class="admin-sx-export" data-sessions-export hidden></div></div>'}function R(){return'<div class="admin-sessions-th"><span>'+g(ServerI18n.t("sessionsColSession"))+"</span><span>"+g(ServerI18n.t("sessionsColMessages"))+"</span><span>"+g(ServerI18n.t("sessionsColViewers"))+"</span><span>"+g(ServerI18n.t("sessionsLabelDuration"))+"</span><span></span></div>"}function x(h){return h.name||ServerI18n.t("sessionsFallbackName",{id:(h.id||"").slice(0,12)})}function D(){var h=document.getElementById("admin-sessions-table-body");if(h){if(f.loading){window.AdminSkeletons?(h.innerHTML="",h.appendChild(window.AdminSkeletons.listRows({rows:5}))):h.innerHTML='<div class="admin-sessions-loading">'+ServerI18n.t("sessionsLoadingText")+"</div>";return}if(!f.sessions.length){h.innerHTML="";var c=window.AdminEmpty.render("sessions");c.dataset.emptyKind="sessions",h.appendChild(c);return}var a=f.sessions.map(function(i){var d=g(i.id||"");return'<div class="admin-sessions-tr'+(i.is_live?" is-live":"")+'" data-session-id="'+d+'" role="button" tabindex="0"><span class="admin-sessions-td-name">'+(i.is_live?'<span class="admin-sessions-livedot" aria-hidden="true"></span>':"")+g(x(i))+'<span class="admin-sessions-td-sub">'+g(F(i.started_at))+'</span></span><span class="admin-sessions-td-num">'+(Number(i.msg_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+(Number(i.viewer_count)||0).toLocaleString()+'</span><span class="admin-sessions-td-num">'+g(T(i.duration_s))+'</span><button type="button" class="admin-sessions-export-btn" data-sessions-export-open="'+d+'">'+g(ServerI18n.t("sessionsExportBtn"))+" \u203A</button></div>"}).join("");h.innerHTML=R()+a}}var L=[{id:"csv",labelKey:"sessionsExportFmtCsv"},{id:"json",labelKey:"sessionsExportFmtJson"},{id:"srt",labelKey:"sessionsExportFmtSrt"}];function _(){var h=document.querySelector("[data-sessions-export]");if(h){if(!f.exportId){h.hidden=!0,h.innerHTML="";return}var c=f.sessions.find(function(i){return i.id===f.exportId});if(!c){f.exportId=null,h.hidden=!0,h.innerHTML="";return}var a=L.map(function(i){return'<button type="button" class="admin-sx-export__seg'+(i.id===f.exportFormat?" is-active":"")+'" data-sessions-export-fmt="'+i.id+'" aria-pressed="'+(i.id===f.exportFormat?"true":"false")+'">'+g(ServerI18n.t(i.labelKey))+"</button>"}).join("");h.hidden=!1,h.innerHTML='<div class="admin-sx-export__head"><h3 class="admin-sx-export__title">'+g(ServerI18n.t("sessionsExportTitle",{name:x(c)}))+'</h3><button type="button" class="admin-sx-export__close" data-sessions-export-close aria-label="'+g(ServerI18n.t("close"))+'">\xD7</button></div><div class="admin-sx-export__segs" role="group">'+a+'</div><label class="admin-sx-export__pii"><input type="checkbox" data-sessions-export-pii'+(f.exportPii?" checked":"")+' /><span><span class="admin-sx-export__pii-label">'+g(ServerI18n.t("sessionsExportPii"))+'</span><span class="admin-sx-export__pii-warn">'+g(ServerI18n.t("sessionsExportPiiWarn"))+'</span></span></label><div class="admin-sx-export__actions"><button type="button" class="admin-sx-export__secondary" data-sessions-replay>'+g(ServerI18n.t("sessionsReplayBtn"))+'</button><button type="button" class="admin-sx-export__primary" data-sessions-download>'+g(ServerI18n.t("sessionsDownloadBtn",{fmt:f.exportFormat.toUpperCase()}))+"</button></div>"}}function k(){if(f.exportId){var h="/admin/sessions/"+encodeURIComponent(f.exportId)+"/export?format="+encodeURIComponent(f.exportFormat)+"&include_pii="+(f.exportPii?"1":"0"),c=document.createElement("a");c.href=h,c.rel="noopener",document.body.appendChild(c),c.click(),c.remove()}}async function v(){var h=f.exportId;if(h)try{var c=await fetch("/admin/sessions/"+encodeURIComponent(h)+"/export?format=json",{credentials:"same-origin"});if(!c.ok)throw new Error("HTTP "+c.status);var a=await c.json(),i=(a.records||[]).slice(0,500);if(!i.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}var d=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:i,speedMultiplier:1})});if(d.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!d.ok)throw new Error("HTTP "+d.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0),window.AdminReplayControls&&window.AdminReplayControls.notifyStarted()}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function B(){D(),_()}async function S(){f.loading=!0,D();try{var[h,c]=await Promise.all([fetch("/admin/session/archive?limit=100",{credentials:"same-origin"}),fetch("/admin/sessions?hours=168",{credentials:"same-origin"})]),a=[],i=[];if(h.ok){var d=await h.json();a=Array.isArray(d.sessions)?d.sessions:[],a.forEach(function(e){e._explicit=!0})}if(c.ok){var r=await c.json();i=Array.isArray(r.sessions)?r.sessions:[]}var m=a.slice(),y=new Set(a.map(function(e){return e.id}));i.forEach(function(e){y.has(e.id)||m.push(e)}),m.sort(function(e,l){var w=typeof e.started_at=="number"?e.started_at:Date.parse(e.started_at||0),A=typeof l.started_at=="number"?l.started_at:Date.parse(l.started_at||0);return A-w});try{var s=await fetch("/admin/session/current",{credentials:"same-origin"});if(s.ok){var t=await s.json();if(t.status==="live"){var n=Object.assign({},t,{id:t.id,ended_at:null,is_live:!0,msg_count:0,viewer_count:0,_explicit:!0});m.unshift(n)}}}catch{}f.sessions=m,f.total=m.length}catch(e){console.error("[admin-sessions] fetch error:",e),f.sessions=[],f.total=0,window.showToast&&window.showToast(ServerI18n.t("sessionsToastLoadFailed",{msg:e.message||""}),!1)}finally{f.loading=!1,B()}}function $(h){h&&(window.location.hash="#/session-detail?id="+encodeURIComponent(h))}function M(h){f.exportId=h,_();var c=document.querySelector("[data-sessions-export]");c&&c.scrollIntoView({block:"nearest"})}function j(){var h=document.getElementById(u);h&&(h.addEventListener("click",function(c){var a=c.target.closest("[data-sessions-export-open]");if(a){c.stopPropagation(),M(a.dataset.sessionsExportOpen);return}if(c.target.closest("[data-sessions-export-close]")){f.exportId=null,_();return}var i=c.target.closest("[data-sessions-export-fmt]");if(i){f.exportFormat=i.dataset.sessionsExportFmt,_();return}if(c.target.closest("[data-sessions-replay]")){v();return}if(c.target.closest("[data-sessions-download]")){k();return}var d=c.target.closest(".admin-sessions-tr");d&&$(d.dataset.sessionId||null)}),h.addEventListener("change",function(c){var a=c.target.closest("[data-sessions-export-pii]");a&&(f.exportPii=!!a.checked)}),h.addEventListener("keydown",function(c){if(!(c.key!=="Enter"&&c.key!==" ")){var a=c.target.closest(".admin-sessions-tr");a&&(c.preventDefault(),$(a.dataset.sessionId||null))}}))}function E(){let h=document.getElementById(u);if(!h)return;let c=document.querySelector(".admin-dash-grid")?.dataset.activeLeaf==="sessions";h.style.display=c?"":"none",c&&!h.dataset.active&&S(),h.dataset.active=c?"1":""}function p(){let h=document.getElementById("settings-grid");!h||document.getElementById(u)||(h.insertAdjacentHTML("beforeend",P()),j(),E())}function o(){window.DANMU_CONFIG?.session?.logged_in&&(document.addEventListener("admin-panel-rendered",p),document.addEventListener("admin-route-applied",E),p())}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o):o()})()});var pn=be(()=>{(function(){"use strict";let u="sec-session-detail-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(b){return String(b).replace(/[&<>"']/g,function(C){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[C]})},f={sessionId:null,session:null,records:[],density:[],loading:!1,error:null,msgQuery:"",msgFilter:"all",annotations:[],activeAnnId:null,hoverTsMs:null},T=!1,F={highlight:{icon:"\u2605",color:"var(--color-primary)",label:"HIGHLIGHT",shape:"star"},vote:{icon:"\u22B7",color:"var(--hud-amber)",label:"VOTE",shape:"circle"},note:{icon:"\u25CF",color:"var(--color-text-muted)",label:"NOTE",shape:"circle"},warning:{icon:"!",color:"var(--hud-crimson)",label:"WARNING",shape:"square"}};function P(){let b=window.location.hash||"",C=b.indexOf("?");if(C===-1)return null;let O=b.slice(C+1);return new URLSearchParams(O).get("id")||null}function R(b){if(!b)return"\u2014";try{let C=new Date(b);if(isNaN(C.getTime()))return String(b);let O=Q=>String(Q).padStart(2,"0");return`${C.getFullYear()}-${O(C.getMonth()+1)}-${O(C.getDate())} ${O(C.getHours())}:${O(C.getMinutes())}:${O(C.getSeconds())}`}catch{return String(b)}}function x(b){if(!b||b<0)return"\u2014";let C=Math.round(Number(b)),O=Math.floor(C/3600),Q=Math.floor(C%3600/60),U=C%60;return O>0?`${O}h ${Q}m ${U}s`:Q>0?`${Q}m ${U}s`:`${U}s`}function D(b,C){if(!b||!C)return"";try{let O=Math.max(0,Math.round((new Date(b)-new Date(C))/1e3)),Q=Math.floor(O/60),U=O%60;return`+${String(Q).padStart(2,"0")}:${String(U).padStart(2,"0")}`}catch{return""}}function L(b){let C=Number(b);return isNaN(C)?"\u2014":C.toLocaleString()}function _(b){if(!b)return"#64748b";let C=0;for(let Q=0;Q<b.length;Q++)C=C*31+b.charCodeAt(Q)>>>0;return`hsl(${C%360}, 60%, 60%)`}function k(){return`
      <div id="${u}" class="admin-sd-page hud-page-stack lg:col-span-2">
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
    `}async function v(b){if(!b){E(ServerI18n.t("sessionDetailErrMissingId"));return}j(!0);try{let C=await fetch(`/admin/sessions/${encodeURIComponent(b)}`,{credentials:"same-origin"});if(C.status===404&&(C=await fetch(`/admin/session/archive/${encodeURIComponent(b)}`,{credentials:"same-origin"})),!C.ok)throw new Error(`HTTP ${C.status}`);let O=await C.json();f.session=O.session||null,f.records=O.records||[],f.density=O.density||[],j(!1),p(),B()}catch(C){j(!1),E(ServerI18n.t("sessionDetailErrLoadFailed",{msg:C.message||ServerI18n.t("sessionDetailUnknownError")}))}}async function B(){if(f.sessionId)try{let b=await fetch(`/admin/replay/annotations?session_id=${encodeURIComponent(f.sessionId)}`,{credentials:"same-origin"});if(!b.ok)return;let C=await b.json();f.annotations=Array.isArray(C.annotations)?C.annotations:[],d()}catch{}}function S(){let b=f.session;if(!b)return 0;if(b.duration_s)return Math.round(b.duration_s*1e3);if(b.duration)return Math.round(b.duration*1e3);let C=b.started_at||b.start_time,O=b.ended_at||b.end_time;if(C&&O)try{return Math.max(0,new Date(O)-new Date(C))}catch{return 0}return f.density&&f.density.length?f.density.length*60*1e3:0}function $(b){let C=Date.parse(b||0);if(Number.isNaN(C))return"\u2014";let O=new Date(C),Q=U=>String(U).padStart(2,"0");return`${Q(O.getHours())}:${Q(O.getMinutes())}:${Q(O.getSeconds())}`}function M(b){let C=Math.floor(b/1e3),O=Math.floor(C/3600),Q=Math.floor(C%3600/60),U=C%60,z=I=>String(I).padStart(2,"0");return O>0?`${z(O)}:${z(Q)}:${z(U)}`:`${z(Q)}:${z(U)}`}function j(b){f.loading=b;let C=document.querySelector("[data-sd-loading]"),O=document.querySelector("[data-sd-error]");C&&(C.hidden=!b),O&&b&&(O.hidden=!0);let Q=document.querySelector("[data-sd-timeline-wrap]");if(Q&&window.AdminSkeletons){let U=Q.querySelector("[data-sd-timeline-skel]");b?(Q.hidden=!1,U||(U=window.AdminSkeletons.chart(),U.setAttribute("data-sd-timeline-skel","1"),Q.appendChild(U))):U&&U.remove()}}function E(b){f.error=b;let C=document.querySelector("[data-sd-error]"),O=document.querySelector("[data-sd-error-msg]");C&&(C.hidden=!1),O&&(O.textContent=b),["data-sd-session-header","data-sd-kpis","data-sd-timeline-wrap","data-sd-msgs-wrap"].forEach(function(Q){let U=document.querySelector(`[${Q}]`);U&&(U.hidden=!0)})}function p(){o(),h(),c(),i(),d();let b=document.querySelector("[data-sd-error]");b&&(b.hidden=!0)}function o(){let b=f.session,C=document.querySelector("[data-sd-session-header]");if(!C)return;C.hidden=!1;let O=document.querySelector("[data-sd-session-id]"),Q=document.querySelector("[data-sd-meta-start]"),U=document.querySelector("[data-sd-meta-duration]"),z=document.querySelector("[data-sd-title]"),I=b&&(b.session_id||b.id)||f.sessionId||"\u2014";O&&(O.textContent=I),Q&&(Q.textContent=R(b&&(b.started_at||b.start_time))),U&&(U.textContent=x(b&&(b.duration_s||b.duration))),z&&(z.textContent=ServerI18n.t("sessionDetailTitleWithId",{id:String(I).slice(-8)}))}function h(){let b=f.session;if(!b)return;let C=document.querySelector("[data-sd-kpis]");C&&(C.hidden=!1);let O=function(I,N,K){let H=document.querySelector(`[data-sd-stat="${I}"]`);H&&(H.textContent=N);let G=document.querySelector(`[data-sd-stat-sub="${I}"]`);G&&(G.textContent=K||"")};O("msg_count",L(b.msg_count)),O("viewer_count",L(b.viewer_count));let Q=Array.isArray(f.density)?f.density:[];if(Q.length){let I=0,N=0;Q.forEach(function(G,ie){G>I&&(I=G,N=ie)});let K=Date.parse(b.started_at||b.start_time||0),H="";if(!Number.isNaN(K)){let G=new Date(K+N*6e4),ie=se=>String(se).padStart(2,"0");H=`${ie(G.getHours())}:${ie(G.getMinutes())}`}O("peak",L(I),H)}else O("peak","\u2014","");let U=Number(b.blocked_count)||0;O("blocked",L(U));let z=document.querySelector("[data-sd-blocked-btn]");z&&(z.textContent=ServerI18n.t("sessionDetailStatBlocked")+(U?" "+U:""),z.disabled=U===0)}function c(){let b=document.querySelector("[data-sd-timeline-wrap]"),C=document.querySelector("[data-sd-timeline]"),O=document.querySelector("[data-sd-timeline-axis]"),Q=document.querySelector("[data-sd-peak-label]");if(!b||!C||!O)return;let U=f.density;if(!U||U.length===0){b.hidden=!0;return}b.hidden=!1;let z=Math.max(1,...U),I=0;U.forEach(function(se,le){se>U[I]&&(I=le)});let N=U.map(function(se,le){let ge=Math.max(2,Math.round(se/z*100));return`<div class="admin-sd-bar${le===I?" is-peak":""}" style="height:${ge}%" title="${ServerI18n.t("sessionDetailBarTitle",{count:se,minute:le+1})}" aria-label="${ServerI18n.t("sessionDetailBarAriaLabel",{count:se})}"></div>`}).join("");C.innerHTML=N;let K=f.session,H=R(K&&(K.started_at||K.start_time)).slice(11,16)||"00:00",G=R(K&&(K.ended_at||K.end_time)).slice(11,16)||"",ie=U.length>2?`+${Math.round(U.length/2)}min`:"";O.innerHTML=`
      <span class="admin-sd-axis-label">${g(H)}</span>
      <span class="admin-sd-axis-label" style="text-align:center">${g(ie)}</span>
      <span class="admin-sd-axis-label" style="text-align:right">${g(G)}</span>
    `,Q&&(Q.textContent=ServerI18n.t("sessionDetailPeakLabel",{count:U[I],minute:I}))}function a(){let b=(f.msgQuery||"").trim().toLowerCase();return f.records.filter(function(C){let O=(C.status||"shown")==="blocked";return f.msgFilter==="blocked"&&!O?!1:b?String(C.text||"").toLowerCase().indexOf(b)!==-1||String(C.nickname||"").toLowerCase().indexOf(b)!==-1:!0})}function i(){let b=document.querySelector("[data-sd-msgs-wrap]"),C=document.querySelector("[data-sd-msgs-list]");if(!b||!C)return;if(!f.records.length){b.hidden=!0;return}b.hidden=!1;let O=a().slice(0,300);if(!O.length){C.innerHTML='<div class="admin-sd-msgs-empty">'+g(ServerI18n.t("sessionDetailNoMatch"))+"</div>";return}C.innerHTML=O.map(function(Q){let U=(Q.status||"shown")==="blocked",z=_(Q.fingerprint||Q.fp||""),I=$(Q.timestamp||Q.created_at),N=String(Q.nickname||"").trim();return`
        <div class="admin-sd-msg-row${U?" is-blocked":""}">
          <span class="admin-sd-msg-time">${g(I)}</span>
          <span class="admin-sd-msg-dot" style="background:${z}" aria-hidden="true"></span>
          <span class="admin-sd-msg-text">${g(Q.text||"")}</span>
          <span class="admin-sd-msg-status">
            ${g(ServerI18n.t("deliveryStatus_"+(Q.status||"shown")))}
            ${Q.delivery_reason?`<span class="admin-sd-msg-rule">${g(ServerI18n.t("deliveryReason_"+Q.delivery_reason))}</span>`:""}
            ${U&&Q.blockedBy?`<span class="admin-sd-msg-rule">${g(ServerI18n.t("sessionDetailBlockedBy",{rule:Q.blockedBy}))}</span>`:""}
          </span>
          <span class="admin-sd-msg-nick">${g(N||ServerI18n.t("audienceAnonymous"))}</span>
        </div>`}).join("")}function d(){let b=f.annotations||[],C=S(),O=document.querySelector("[data-sd-ann-count]");O&&(O.textContent=b.length?`${b.length} ANNOTATIONS`:"");let Q=document.querySelector("[data-sd-ann-head]");Q&&(Q.textContent=b.length?`ANNOTATIONS \xB7 ${b.length}`:"ANNOTATIONS");let U=document.querySelector("[data-sd-ann-layer]");U&&(!C||b.length===0?U.innerHTML="":U.innerHTML=b.map(function(N){let K=F[N.label]||F.note,H=Math.min(100,Math.max(0,N.ts_ms/C*100)),G=N.id===f.activeAnnId;return`
            <button type="button"
              class="admin-sd-ann-marker is-shape-${K.shape}${G?" is-active":""}"
              data-sd-ann-marker="${g(N.id)}"
              style="left:${H.toFixed(2)}%;--ann-color:${K.color}"
              title="${g(K.label)} \xB7 ${M(N.ts_ms)}"
              aria-label="${g(K.label)} at ${M(N.ts_ms)}: ${g(N.note||"")}">
              ${K.shape==="square"?'<span class="admin-sd-ann-marker-glyph">!</span>':""}
              ${G?`<span class="admin-sd-ann-tip"><span style="color:${K.color}">${K.icon}</span> ${g((N.note||"").slice(0,40))}${(N.note||"").length>40?"\u2026":""}</span>`:""}
            </button>`}).join(""));let z=document.querySelector("[data-sd-ann-legend]");z&&(z.innerHTML=Object.keys(F).map(function(N){let K=F[N],H=K.shape==="square"?"2px":K.shape==="star"?"0":"50%";return`<span class="admin-sd-ann-legend-item">
          <span class="admin-sd-ann-legend-dot" style="background:${K.color};border-radius:${H}"></span>
          <span class="admin-sd-ann-legend-label">${K.label}</span>
        </span>`}).join(""));let I=document.querySelector("[data-sd-ann-list]");if(I){if(b.length===0){I.innerHTML="";let N=window.AdminEmpty.renderCustom({icon:"\u25C6",title:ServerI18n.t("sessionDetailAnnEmptyTitle"),desc:ServerI18n.t("sessionDetailAnnEmptyDesc")});N.dataset.emptyKind="session-annotations",I.appendChild(N);return}I.innerHTML=b.map(function(N){let K=F[N.label]||F.note,H=N.id===f.activeAnnId,ie=(N.note||"").length>80?(N.note||"").slice(0,80)+"\u2026":N.note||"";return`
        <div class="admin-sd-ann-row${H?" is-active":""}" data-sd-ann-row="${g(N.id)}">
          <span class="admin-sd-ann-ts" style="color:${K.color}">${M(N.ts_ms)}</span>
          <span class="admin-sd-ann-chip" style="--ann-color:${K.color}">${K.icon} ${K.label}</span>
          <span class="admin-sd-ann-note">${g(ie)}</span>
          <button type="button" class="admin-sd-ann-del" data-sd-ann-del="${g(N.id)}" aria-label="${ServerI18n.t("sessionDetailAnnDeleteAria")}" title="${ServerI18n.t("sessionDetailAnnDeleteTitle")}">\u{1F5D1}</button>
        </div>`}).join("")}}function r(b){if(!f.sessionId)return;let C=window.HudConfirm;if(!C){let K=window.prompt(ServerI18n.t("sessionDetailPromptFallback",{time:M(b)}),"");K!=null&&K.trim()&&m(b,"note",K.trim());return}let Q="highlight",U="",z=document.createElement("div");z.className="admin-sd-ann-modal-body",z.innerHTML=`
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlTime")}</div>
        <div class="admin-sd-ann-modal-time">${M(b)}</div>
        <div class="admin-sd-ann-modal-hint">${ServerI18n.t("sdAnnPrefilled")}</div>
      </div>
      <div class="admin-sd-ann-modal-row">
        <div class="admin-ui-monolabel">${ServerI18n.t("mlLabel")}</div>
        <div class="admin-sd-ann-modal-labels" data-ann-modal-labels>
          ${Object.keys(F).map(function(K){let H=F[K];return`
              <button type="button" class="admin-sd-ann-modal-lbl${K==="highlight"?" is-active":""}"
                data-ann-label="${K}" style="--ann-color:${H.color}">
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
      </div>`,z.addEventListener("click",function(K){let H=K.target.closest("[data-ann-label]");H&&(Q=H.dataset.annLabel,z.querySelectorAll(".admin-sd-ann-modal-lbl").forEach(function(G){G.classList.toggle("is-active",G===H)}))});let I=z.querySelector("[data-ann-modal-note]"),N=z.querySelector("[data-ann-modal-counter]");I.addEventListener("input",function(){U=I.value,N.textContent=`${U.length} / 280`}),setTimeout(function(){I&&I.focus()},50),C.open({icon:"\u25C6",title:ServerI18n.t("sessionDetailAddAnnotationModalTitle"),subtitle:ServerI18n.t("cfmSubAddAnnotation"),severity:"info",confirmLabel:ServerI18n.t("sessionDetailConfirmAdd"),cancelLabel:ServerI18n.t("cancel"),body:z,width:460}).then(function(K){K&&m(b,Q,I.value.trim())})}async function m(b,C,O){if(f.sessionId)try{let Q=await(window.csrfFetch||fetch)("/admin/replay/annotations",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({session_id:f.sessionId,ts_ms:Math.max(0,Math.round(b)),label:C||"note",note:O||""})});if(!Q.ok)throw new Error(`HTTP ${Q.status}`);let U=await Q.json();U.annotation&&(f.annotations.push(U.annotation),f.annotations.sort(function(z,I){return z.ts_ms-I.ts_ms}),f.activeAnnId=U.annotation.id,d(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastAdded"),!0))}catch(Q){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrAddFailed",{msg:Q.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}async function y(b){if(b)try{let C=await(window.csrfFetch||fetch)(`/admin/replay/annotations/${encodeURIComponent(b)}`,{method:"DELETE",credentials:"same-origin"});if(!C.ok)throw new Error(`HTTP ${C.status}`);f.annotations=f.annotations.filter(function(O){return O.id!==b}),f.activeAnnId===b&&(f.activeAnnId=null),d(),window.showToast&&window.showToast(ServerI18n.t("sessionDetailToastDeleted"),!0)}catch(C){window.showToast&&window.showToast(ServerI18n.t("sessionDetailErrDeleteFailed",{msg:C.message||ServerI18n.t("sessionDetailUnknownError")}),!1)}}function s(b){let C=document.querySelector("[data-sd-timeline-inner]"),O=document.querySelector("[data-sd-ann-hover]");if(!C||!O)return;let Q=C.getBoundingClientRect();if(!Q.width)return;let U=b.clientX-Q.left,z=Math.min(1,Math.max(0,U/Q.width)),I=S();if(!I){O.hidden=!0;return}let N=Math.round(z*I);f.hoverTsMs=N,O.hidden=!1,O.style.left=`${(z*100).toFixed(2)}%`,O.textContent=ServerI18n.t("sessionDetailHoverAddCta",{time:M(N)})}function t(){let b=document.querySelector("[data-sd-ann-hover]");b&&(b.hidden=!0),f.hoverTsMs=null}function n(b){if(b.target.closest("[data-sd-ann-marker]"))return;let C=document.querySelector("[data-sd-timeline-inner]");if(!C)return;let O=C.getBoundingClientRect();if(!O.width)return;let Q=b.clientX-O.left,U=Math.min(1,Math.max(0,Q/O.width)),z=S();z&&r(Math.round(U*z))}async function e(){if(f.sessionId)try{let b=f.records.slice(0,500);if(!b.length){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayEmpty"),!1);return}let C=await window.csrfFetch("/admin/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({records:b,speedMultiplier:1})});if(C.status===503){window.showToast&&window.showToast(ServerI18n.t("sessionsReplayNoOverlay"),!1);return}if(!C.ok)throw new Error("HTTP "+C.status);window.showToast&&window.showToast(ServerI18n.t("sessionsReplayStarted"),!0)}catch{window.showToast&&window.showToast(ServerI18n.t("sessionsReplayFailed"),!1)}}function l(b,C){if(b==="back")window.location.hash="#/history/sessions";else if(b==="retry")f.sessionId&&v(f.sessionId);else if(b==="export"){if(!f.sessionId)return;let O=document.createElement("a");O.href="/admin/sessions/"+encodeURIComponent(f.sessionId)+"/export?format=csv",O.rel="noopener",document.body.appendChild(O),O.click(),O.remove()}else if(b==="replay")e();else if(b==="add-annotation"){let O=S(),Q=f.hoverTsMs!=null?f.hoverTsMs:Math.round(O/2);r(Q)}}function w(){if((window.location.hash||"").indexOf("/session-detail")===-1)return;let C=P();if(!C){f.sessionId=null,E(ServerI18n.t("sessionDetailErrNoSessionSelected"));return}f.sessionId=C,v(C)}function A(){let b=document.getElementById("settings-grid");if(!b)return;let C=document.getElementById(u);C||(b.insertAdjacentHTML("beforeend",k()),C=document.getElementById(u),d()),C&&C.dataset.sdBound!=="1"&&(C.dataset.sdBound="1",C.addEventListener("click",function(O){let Q=O.target.closest("[data-sd-ann-del]");if(Q){O.stopPropagation(),y(Q.dataset.sdAnnDel);return}let U=O.target.closest("[data-sd-ann-marker]");if(U){O.stopPropagation(),f.activeAnnId=U.dataset.sdAnnMarker,d();let H=document.querySelector(`[data-sd-ann-row="${f.activeAnnId}"]`);H&&H.scrollIntoView&&H.scrollIntoView({block:"nearest",behavior:"smooth"});return}let z=O.target.closest("[data-sd-ann-row]");if(z){f.activeAnnId=z.dataset.sdAnnRow,d();return}if(O.target.closest("[data-sd-timeline-inner]")){n(O);return}let N=O.target.closest("[data-sd-action]");if(N){O.preventDefault(),l(N.dataset.sdAction,N);return}let K=O.target.closest("[data-sd-filter]");K&&(f.msgFilter=K.dataset.sdFilter,C.querySelectorAll("[data-sd-filter]").forEach(function(H){H.classList.toggle("is-active",H===K)}),i())}),C.addEventListener("input",function(O){let Q=O.target.closest("[data-sd-search]");Q&&(f.msgQuery=Q.value||"",i())}),C.addEventListener("mousemove",function(O){O.target.closest("[data-sd-timeline-inner]")&&s(O)}),C.addEventListener("mouseleave",function(O){O.target.closest&&O.target.closest("[data-sd-timeline-inner]")&&t()},!0)),f.sessionId=P(),f.sessionId?v(f.sessionId):E(ServerI18n.t("sessionDetailErrNoSessionSelected")),T||(T=!0,window.addEventListener("hashchange",w))}document.addEventListener("DOMContentLoaded",function(){if(!window.DANMU_CONFIG||!window.DANMU_CONFIG.session||!window.DANMU_CONFIG.session.logged_in)return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(u)&&(window.location.hash||"").indexOf("/session-detail")!==-1&&A()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0});let C=window.location.hash||"";document.getElementById("settings-grid")&&!document.getElementById(u)&&C.indexOf("/session-detail")!==-1&&A(),window.addEventListener("admin-route-changed",function(O){(O&&O.detail&&O.detail.route)==="session-detail"&&A()}),window.addEventListener("hashchange",function(){(window.location.hash||"").indexOf("/session-detail")!==-1&&A()})})})()});var fn=be(()=>{(function(){"use strict";let u="sec-search-overview";var g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(a){return String(a).replace(/[&<>"']/g,function(i){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[i]})},f=20,T={query:"",scope:"session",blockedOnly:!1,who:"",shown:f,results:[],total:0,loading:!1,searched:!1},F=0;function P(){return'<div id="'+u+'" class="admin-search-page hud-page-stack lg:col-span-2"><div class="admin-ui-page-head"><h2 class="admin-ui-page-title">'+ServerI18n.t("searchPageTitle")+'</h2><p class="admin-ui-page-note">'+ServerI18n.t("searchPageNote")+'</p></div><div class="admin-search-bar"><input id="admin-search-input" type="search" class="admin-ui-input admin-search-input" placeholder="'+g(ServerI18n.t("searchInputPlaceholder"))+'" autocomplete="off" spellcheck="false" /><span id="admin-search-count" class="admin-search-count"></span></div><div class="admin-search-filters"><button type="button" class="admin-ui-chip admin-search-chip is-active" data-search-scope="session">'+g(ServerI18n.t("searchScopeSession"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-scope="all">'+g(ServerI18n.t("searchScopeAll"))+'</button><button type="button" class="admin-ui-chip admin-search-chip" data-search-blocked>'+g(ServerI18n.t("searchOnlyBlocked"))+'</button><select class="admin-ui-select admin-search-who" data-search-who aria-label="'+g(ServerI18n.t("searchWhoAria"))+'"><option value="">'+g(ServerI18n.t("searchWhoAnyone"))+'</option></select><span class="admin-ui-spacer"></span><button type="button" id="admin-search-export-btn" class="admin-ui-action" hidden>'+g(ServerI18n.t("searchExportCsv"))+'</button></div><div id="admin-search-results" class="admin-search-results"><div id="admin-search-empty-state" class="admin-search-empty">'+g(ServerI18n.t("searchPromptStart"))+"</div></div></div>"}function R(a){if(!a)return 200;for(var i=0,d=0;d<Math.min(a.length,6);d++)i=i*31+a.charCodeAt(d)&65535;return i%360}function x(a,i){if(!i||!a)return g(a||"");var d=g(a),r=g(i);try{var m=new RegExp("("+r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");return d.replace(m,'<mark class="admin-search-hit">$1</mark>')}catch{return d}}function D(a){if(!a)return"\u2014";try{var i=new Date(a);return i.toLocaleString(ServerI18n.dateLocale(),{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}catch{return a}}function L(){var a=T.results;return T.blockedOnly&&(a=a.filter(function(i){return(i.status||"shown")==="blocked"})),T.who&&(a=a.filter(function(i){return(i.nickname||"")===T.who})),a}function _(){var a=document.getElementById("admin-search-count");if(a){if(!T.searched||!T.query.trim()){a.textContent="";return}a.textContent=ServerI18n.t("searchResultCount",{n:L().length})}}function k(){var a=document.querySelector("[data-search-who]");if(a){var i=[];T.results.forEach(function(r){var m=(r.nickname||"").trim();m&&i.indexOf(m)===-1&&i.push(m)}),i.sort();var d=T.who;a.innerHTML='<option value="">'+g(ServerI18n.t("searchWhoAnyone"))+"</option>"+i.map(function(r){return'<option value="'+g(r)+'"'+(r===d?" selected":"")+">"+g(r)+"</option>"}).join("")}}function v(){var a=document.getElementById("admin-search-results"),i=document.getElementById("admin-search-empty-state"),d=document.getElementById("admin-search-export-btn");if(a){a.querySelectorAll(".admin-search-row, .admin-search-more").forEach(function(n){n.remove()});var r=function(n){i&&(i.style.display="block",i.textContent=n),d&&(d.hidden=!0)};if(T.loading)return r(ServerI18n.t("searchSearching"));if(!T.searched)return r(ServerI18n.t("searchPromptStart"));var m=L();if(m.length===0)return r(ServerI18n.t("searchNoMatch"));i&&(i.style.display="none"),d&&(d.hidden=!1);var y=Math.min(m.length,T.shown),s=document.createDocumentFragment();if(m.slice(0,y).forEach(function(n){var e=document.createElement("div");e.className="admin-search-row",e.innerHTML='<span class="admin-search-row__ts">'+g(D(n.timestamp))+'</span><span class="admin-search-row__text">'+x(n.text||"",T.query)+'</span><span class="admin-search-row__nick">'+g((n.nickname||"").trim()||ServerI18n.t("audienceAnonymous"))+'<span class="admin-search-row__delivery">'+g(ServerI18n.t("deliveryStatus_"+(n.status||"shown")))+(n.delivery_reason?"<br>"+g(ServerI18n.t("deliveryReason_"+n.delivery_reason)):"")+"</span></span>",s.appendChild(e)}),a.appendChild(s),m.length>y){var t=document.createElement("button");t.type="button",t.className="admin-search-more",t.dataset.searchMore="1",t.textContent=ServerI18n.t("searchMoreLeft",{n:m.length-y}),a.appendChild(t)}}}function B(){_(),k(),v()}async function S(){var a=T.query.trim();if(!a){T.loading=!1,T.searched=!1,T.results=[],T.total=0,B();return}T.loading=!0,B();try{var i="/admin/search?q="+encodeURIComponent(a);if(T.scope==="session"){var d=await M();d&&(i+="&since="+encodeURIComponent(d))}var r=Date.now(),m=await fetch(i,{credentials:"same-origin"}),y=Date.now()-r;if(!m.ok)throw new Error("HTTP "+m.status);var s=await m.json();T.results=Array.isArray(s.results)?s.results:[],T.total=typeof s.total=="number"?s.total:T.results.length,T.shown=f}catch(t){console.error("[admin-search] fetch error:",t),T.results=[],T.total=0,window.showToast&&window.showToast(ServerI18n.t("searchToastFailed",{msg:t.message||""}),!1)}finally{T.loading=!1,T.searched=!0,B()}}var $=null;async function M(){if($!==null)return $;try{var a=await fetch("/admin/session/current",{credentials:"same-origin"});if(a.ok){var i=await a.json();if(i.status==="live"&&i.started_at)return $=new Date(i.started_at*1e3).toISOString(),$}}catch{}return $="",""}function j(){clearTimeout(F),F=setTimeout(S,300)}function E(){if(T.results.length){var a=[["nickname","fingerprint","timestamp","status","text","delivery_reason"].join(",")];T.results.forEach(function(m){var y=[m.nickname||"",m.fingerprint||"",m.timestamp||"",m.status||"",m.text||"",m.delivery_reason||""].map(function(s){return'"'+window.AdminUtils.csvSafeText(s).replace(/"/g,'""')+'"'});a.push(y.join(","))});var i=new Blob(["\uFEFF"+a.join(`
`)],{type:"text/csv;charset=utf-8"}),d=URL.createObjectURL(i),r=document.createElement("a");r.href=d,r.download="danmu-search-"+(T.query||"export")+".csv",document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(d)}}function p(){var a=document.getElementById(u);if(a){var i=document.getElementById("admin-search-input");i&&(i.addEventListener("input",function(){T.query=i.value,j()}),i.addEventListener("keydown",function(r){r.key==="Enter"&&(clearTimeout(F),T.query=i.value,S())})),a.addEventListener("click",function(r){var m=r.target.closest("[data-search-scope]");if(m){T.scope=m.dataset.searchScope,a.querySelectorAll("[data-search-scope]").forEach(function(s){s.classList.toggle("is-active",s===m)}),T.query.trim()&&j();return}var y=r.target.closest("[data-search-blocked]");if(y){T.blockedOnly=!T.blockedOnly,y.classList.toggle("is-active",T.blockedOnly),T.shown=f,B();return}if(r.target.closest("[data-search-more]")){T.shown+=f,v();return}}),a.addEventListener("change",function(r){var m=r.target.closest("[data-search-who]");m&&(T.who=m.value||"",T.shown=f,B())});var d=document.getElementById("admin-search-export-btn");d&&d.addEventListener("click",E)}}function o(){var a=document.querySelector(".admin-dash-grid"),i=document.getElementById(u);if(!(!a||!i)){var d=a.dataset.activeLeaf||"dashboard";i.style.display=d==="search"?"":"none"}}function h(){var a=document.getElementById("settings-grid");!a||document.getElementById(u)||(a.insertAdjacentHTML("beforeend",P()),p(),o())}function c(){if(window.DANMU_CONFIG?.session?.logged_in){var a=new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(u)&&h(),o()});a.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("hashchange",o),document.addEventListener("admin-panel-rendered",function(){h(),o()}),h()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c()})()});var vn=be(()=>{(function(){"use strict";let u="sec-api-tokens-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(n){return String(n).replace(/[&<>"']/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e]})},f=[{id:"read:history",labelKey:"apiTokensScopeReadHistory",badge:"green",badgeTxt:"read:history"},{id:"read:stats",labelKey:"apiTokensScopeReadStats",badge:"cyan",badgeTxt:"read:stats"},{id:"fire:danmu",labelKey:"apiTokensScopeFireDanmu",badge:"amber",badgeTxt:"fire:danmu"},{id:"admin:*",labelKey:"apiTokensScopeAdminAll",badge:"red",badgeTxt:"admin:*"}],T=[{labelKey:"apiTokensExpiry7d",days:7},{labelKey:"apiTokensExpiry30d",days:30},{labelKey:"apiTokensExpiry90d",days:90,default:!0},{labelKey:"apiTokensExpiryPermanent",days:null}],F={tokens:[],loading:!1,creating:!1,newTokenRaw:null,formError:null};function P(n){if(!n)return"\u2014";try{let e=new Date(n);if(isNaN(e.getTime()))return String(n);let l=w=>String(w).padStart(2,"0");return`${e.getFullYear()}-${l(e.getMonth()+1)}-${l(e.getDate())}`}catch{return String(n)}}function R(n){if(!n)return null;try{let e=new Date(n);if(isNaN(e.getTime()))return null;let l=w=>String(w).padStart(2,"0");return`${e.getFullYear()}-${l(e.getMonth()+1)}-${l(e.getDate())} ${l(e.getHours())}:${l(e.getMinutes())}`}catch{return null}}function x(n){let e=Number(n);return isNaN(e)?"0":e.toLocaleString()}function D(n){if(!n||n.enabled===!1)return"inactive";if(!n.expires_at)return"active";try{let e=new Date(n.expires_at).getTime(),l=Date.now();if(e<l)return"expired";if(e-l<168*3600*1e3)return"expiring"}catch{}return"active"}function L(n){if(!n)return 1/0;try{return Math.floor((Date.now()-new Date(n).getTime())/864e5)}catch{return 1/0}}function _(n){return!n||!n.length?'<span class="admin-ui-pill admin-at-scope-badge is-muted">\u2014</span>':n.map(function(e){let l="admin-ui-pill admin-at-scope-badge";return e==="admin:*"?l+=" is-danger":e.startsWith("fire:")?l+=" is-warn":e.startsWith("read:stats")?l+=" is-cyan":l+=" is-success",`<span class="${l}">${g(e)}</span>`}).join(" ")}function k(n){let e="admin-ui-dot admin-at-dot";return n==="active"?e+=" is-success":n==="expiring"?e+=" is-warn":n==="expired"?e+=" is-danger":e+=" is-muted",`<span class="${e}" aria-hidden="true"></span>`}function v(){let n=f.map(function(l){let w=l.id==="admin:*"?`<span class="admin-at-scope-warn" id="adminAtAdminWarn" hidden>${ServerI18n.t("apiTokensAdminScopeWarn")}</span>`:"",b=`admin-ui-pill admin-at-scope-badge is-${l.badge==="red"?"danger":l.badge==="amber"?"warn":l.badge==="green"?"success":l.badge}`;return`
        <label class="admin-ui-option-row admin-at-scope-row" for="adminAtScope_${l.id.replace(/[^a-z0-9]/g,"_")}">
          <input
            type="checkbox"
            id="adminAtScope_${l.id.replace(/[^a-z0-9]/g,"_")}"
            class="admin-ui-checkbox admin-at-scope-cb"
            value="${g(l.id)}"
          >
          <span class="${b}">${g(l.badgeTxt)}</span>
          <span class="admin-at-scope-label">${g(ServerI18n.t(l.labelKey))}</span>
          ${w}
        </label>
      `}).join(""),e=T.map(function(l){let w=l.default?"checked":"";return`
        <label class="admin-ui-choice admin-at-expiry-btn">
          <input type="radio" name="adminAtExpiry" value="${l.days!==null?String(l.days):"null"}" ${w} class="sr-only">
          <span>${g(ServerI18n.t(l.labelKey))}</span>
        </label>
      `}).join("");return`
      <details id="${u}" class="admin-dsp2-fold lg:col-span-2" data-tpl="B">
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
    `}async function B(){j(!0);try{let n=await fetch("/admin/api-tokens",{credentials:"same-origin"});if(!n.ok)throw new Error(`HTTP ${n.status}`);let e=await n.json();F.tokens=e.tokens||e||[],p()}catch(n){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastLoadFailed",{msg:n.message||ServerI18n.t("apiTokensUnknownError")}),!1)}finally{j(!1)}}async function S(n){F.creating=!0,E(!0),i();try{let e=await csrfFetch("/admin/api-tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!e.ok){let A=await e.json().catch(()=>({}));throw new Error(A.error||A.message||`HTTP ${e.status}`)}let l=await e.json(),w=l.token||l.raw_token||l.access_token||null;F.newTokenRaw=w,o(w),c(),await B(),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreated"),!0)}catch(e){a(ServerI18n.t("apiTokensFormErrCreateFailed",{msg:e.message||ServerI18n.t("apiTokensUnknownError")})),window.showToast&&window.showToast(ServerI18n.t("apiTokensToastCreateFailed",{msg:e.message||""}),!1)}finally{F.creating=!1,E(!1)}}async function $(n,e){if(await window.HudConfirm?.open({icon:"\u2298",title:ServerI18n.t("apiTokensRevokeModalTitle"),subtitle:ServerI18n.t("cfmSubRevokeUndone"),severity:"danger",body:`<div style="line-height:1.7">${ServerI18n.t("apiTokensRevokeBody")}</div><div style="margin-top:10px;font-family:var(--font-mono);font-size:13px;color:var(--color-text-muted)">${g(e||n)}</div>`,confirmLabel:ServerI18n.t("apiTokensRevoke")}))try{let w=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"DELETE"});if(!w.ok){let A=await w.json().catch(()=>({}));throw new Error(A.error||A.message||`HTTP ${w.status}`)}window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevoked"),!0),await B()}catch(w){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastRevokeFailed",{msg:w.message||""}),!1)}}async function M(n,e){try{let l=await csrfFetch(`/admin/api-tokens/${encodeURIComponent(n)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:e})});if(!l.ok){let w=await l.json().catch(()=>({}));throw new Error(w.error||w.message||`HTTP ${l.status}`)}window.showToast&&window.showToast(e?ServerI18n.t("apiTokensToastEnabled"):ServerI18n.t("apiTokensToastDisabled"),!0),await B()}catch(l){window.showToast&&window.showToast(ServerI18n.t("apiTokensToastActionFailed",{msg:l.message||""}),!1)}}function j(n){let e=document.querySelector("[data-at-list-loading]");e&&(e.hidden=!n)}function E(n){let e=document.getElementById("adminAtSubmitBtn");e&&(e.disabled=n,e.textContent=n?ServerI18n.t("apiTokensGenerating"):ServerI18n.t("apiTokensGenerateBtn"))}function p(){let n=F.tokens,e=document.querySelector("[data-at-empty]"),l=document.querySelector("[data-at-table-wrap]"),w=document.querySelector("[data-at-tbody]");if(!(!e||!l||!w)){if(!n||n.length===0){if(!e.firstElementChild&&window.AdminEmpty){let A=window.AdminEmpty.renderCustom({icon:"\u26BF",title:ServerI18n.t("apiTokensEmptyTitle"),desc:ServerI18n.t("apiTokensEmptyDesc")});A.dataset.emptyKind="api-tokens",e.appendChild(A)}e.hidden=!1,l.hidden=!0;return}e.hidden=!0,l.hidden=!1,w.innerHTML=n.map(function(A){let b=D(A),C=k(b),O=A.scopes||A.scope||[],Q=Array.isArray(O)?O:String(O).split(",").map(H=>H.trim()).filter(Boolean),z=L(A.last_used_at)>=90?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensUnusedWarn")}</span>`:"",I=b==="expired"?`<span class="admin-ui-pill admin-at-badge is-danger">${ServerI18n.t("apiTokensExpiredBadge")}</span>`:"",N=b==="expiring"?`<span class="admin-ui-pill admin-at-badge is-warn">${ServerI18n.t("apiTokensExpiringBadge")}</span>`:"",K=A.last_used_at?`${R(A.last_used_at)||P(A.last_used_at)}<br><span class="admin-at-ip">${g(A.last_used_ip||"")}</span>`:ServerI18n.t("apiTokensNeverUsed");return`
        <tr class="admin-at-row" data-token-id="${g(A.id||A.token_id||"")}">
          <td class="admin-at-td-label">
            ${C}
            <span class="admin-at-label-text">${g(A.label||A.name||"\u2014")}</span>
            ${z}${I}${N}
          </td>
          <td class="admin-at-td-prefix">
            <span class="admin-at-prefix">${g(A.prefix||A.id_prefix||"\u2014")}</span>
            <div class="admin-at-scopes-cell">${_(Q)}</div>
          </td>
          <td class="admin-at-td-used">${K}</td>
          <td class="admin-at-td-usage">${x(A.usage_count||A.use_count)}</td>
          <td class="admin-at-td-created">${P(A.created_at)}</td>
          <td class="admin-at-td-actions">
            <button
              type="button"
              class="admin-ui-action admin-at-row-btn"
              data-at-action="toggle"
              data-token-id="${g(A.id||A.token_id||"")}"
              data-token-enabled="${A.enabled===!1?"0":"1"}"
              title="${A.enabled===!1?ServerI18n.t("apiTokensEnableTitle"):ServerI18n.t("apiTokensDisableTitle")}"
            >${A.enabled===!1?ServerI18n.t("apiTokensEnableLabel"):ServerI18n.t("apiTokensDisableLabel")}</button>
            <button
              type="button"
              class="admin-ui-action is-danger admin-at-row-btn"
              data-at-action="revoke"
              data-token-id="${g(A.id||A.token_id||"")}"
              data-token-label="${g(A.label||A.name||"")}"
            >${ServerI18n.t("apiTokensRevoke")}</button>
          </td>
        </tr>
      `}).join("")}}function o(n){let e=document.getElementById("adminAtSuccessBanner"),l=document.getElementById("adminAtTokenDisplay"),w=document.getElementById("adminAtCreateForm");e&&(e.hidden=!1),l&&n&&(l.value=n),w&&(w.style.opacity="0.5"),e&&e.scrollIntoView({behavior:"smooth",block:"nearest"})}function h(){let n=document.getElementById("adminAtSuccessBanner"),e=document.getElementById("adminAtCreateForm");n&&(n.hidden=!0),e&&(e.style.opacity=""),F.newTokenRaw=null}function c(){let n=document.getElementById("adminAtCreateForm");n&&n.reset(),document.querySelectorAll(".admin-at-expiry-btn").forEach(function(w){w.classList.remove("is-active")});let e=document.querySelector("input[name='adminAtExpiry'][value='90']");if(e){e.checked=!0;let w=e.closest(".admin-at-expiry-btn");w&&w.classList.add("is-active")}let l=document.getElementById("adminAtAdminWarn");l&&(l.hidden=!0),i()}function a(n){let e=document.getElementById("adminAtFormError");e&&(e.hidden=!1,e.textContent=n)}function i(){let n=document.getElementById("adminAtFormError");n&&(n.hidden=!0,n.textContent="")}function d(){let n=document.getElementById("adminAtLabel"),e=n?n.value.trim():"",l=[];document.querySelectorAll(".admin-at-scope-cb:checked").forEach(function(C){l.push(C.value)});let w=document.querySelector("input[name='adminAtExpiry']:checked"),A=w?w.value:"90",b=A==="null"?null:parseInt(A,10);return{label:e,scopes:l,expiry_days:b}}function r(n){return n.label?n.label.length>80?ServerI18n.t("apiTokensErrLabelTooLong"):!n.scopes||n.scopes.length===0?ServerI18n.t("apiTokensErrNeedScope"):null:ServerI18n.t("apiTokensErrNeedLabel")}function m(n){if(n.preventDefault(),F.creating)return;i();let e=d(),l=r(e);if(l){a(l);return}S(e)}function y(){let n=F.newTokenRaw;if(!n)return;let e=document.getElementById("adminAtCopyBtn");window.AdminUtils.copyText(n,ServerI18n.t("apiTokensToastCopied")).then(function(l){!l||!e||(e.textContent=ServerI18n.t("apiTokensCopiedLabel"),setTimeout(function(){e.textContent=ServerI18n.t("apiTokensCopyBtn")},2500))})}function s(){let n=document.getElementById(u);if(!n)return;n.addEventListener("click",function(A){let b=A.target.closest("[data-at-action]");if(b){let O=b.dataset.atAction;if(O==="revoke"){let Q=b.dataset.tokenId,U=b.dataset.tokenLabel;$(Q,U)}else if(O==="toggle"){let Q=b.dataset.tokenId,U=b.dataset.tokenEnabled==="1";M(Q,!U)}else O==="copy-token"&&y();return}let C=A.target.closest(".admin-at-expiry-btn");C&&(document.querySelectorAll(".admin-at-expiry-btn").forEach(function(O){O.classList.remove("is-active")}),C.classList.add("is-active"))});let e=document.getElementById("adminAtScope_admin__");e&&e.addEventListener("change",function(){let A=document.getElementById("adminAtAdminWarn");A&&(A.hidden=!e.checked)});let l=document.getElementById("adminAtCreateForm");l&&l.addEventListener("submit",m);let w=document.querySelector("input[name='adminAtExpiry'][value='90']");if(w){let A=w.closest(".admin-at-expiry-btn");A&&A.classList.add("is-active")}}function t(){let n=document.getElementById("settings-grid");if(!n||document.getElementById(u))return;n.insertAdjacentHTML("beforeend",v()),s();let e=document.getElementById(u);e.addEventListener("toggle",()=>{e.open&&B()})}document.addEventListener("admin-route-mount",({detail:n})=>{n.route==="system"&&n.leaf==="integrations"&&t()})})()});var hn=be(()=>{(function(){"use strict";let u="sec-wcag-overview",g=window.AdminUtils&&window.AdminUtils.escapeHtml||function(c){return String(c).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})};function f(c){let a=c.replace(/^#/,""),i=a.length===3?a.split("").map(function(d){return d+d}).join(""):a;return[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}function T(c){return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}function F(c){let a=f(c);return .2126*T(a[0])+.7152*T(a[1])+.0722*T(a[2])}function P(c,a){let i=F(c),d=F(a),r=Math.max(i,d),m=Math.min(i,d);return(r+.05)/(m+.05)}function R(c){return c>=7?"AAA":c>=4.5?"AA":c>=3?"AA-large":"fail"}function x(c,a){let i=F(a),d=[],r=f(c);for(let m=.05;m<=.6&&d.length<3;m+=.05){let s="#"+r.map(function(n){return Math.min(1,n+m)}).map(function(n){return Math.round(n*255).toString(16).padStart(2,"0")}).join("").toUpperCase(),t=P(s,a);t>=4.5&&d.push({hex:s,ratio:t})}return d}let D=[{nameKey:"wcagPairWhiteBlack",fg:"#FFFFFF",bg:"#000000"},{nameKey:"wcagPairCyanBlack",fg:"#38BDF8",bg:"#000000"},{nameKey:"wcagPairYellowBlack",fg:"#FBBF24",bg:"#000000"},{nameKey:"wcagPairRedBlack",fg:"#F87171",bg:"#000000"},{nameKey:"wcagPairSystemRedWhite",fg:"#DC2626",bg:"#FFFFFF"},{nameKey:"wcagPairGreenProjection",fg:"#86EFAC",bg:"#0F172A"},{nameKey:"wcagPairSystemMessagePanel",fg:"#94A3B8",bg:"#1E293B"},{nameKey:"wcagPairAuxGrayCard",fg:"#64748B",bg:"#1E293B"}],L={fg:"#FB7185",bg:"#000000"},_="minmax(0, 1.2fr) minmax(0, 1.6fr) 68px 88px",k={AAA:{mod:"is-pass",label:"\u2713 AAA"},AA:{mod:"is-pass",label:"\u2713 AA"},"AA-large":{mod:"is-large",labelKey:"wcagPillLevelAALarge"},fail:{mod:"is-fail",label:"\u2717 FAIL"}};function v(){let c=D.filter(function(d){return R(P(d.fg,d.bg))!=="fail"}).length,a=D.length-c,i=Math.round(c/D.length*100);return`
      <div id="${u}" class="admin-wcag-page hud-page-stack lg:col-span-2">
        <div class="admin-ui-page-head">
          <h2 class="admin-ui-page-title">${ServerI18n.t("wcagPageTitle")}</h2>
          <p class="admin-ui-page-note">${ServerI18n.t("wcagPageNote")}</p>
        </div>

        <div class="hud-page-grid-2-wide">
          <!-- Left: pairs table -->
          <div class="hud-page-col-gap">
            <div class="hud-stats-strip">
              ${B("PASS AA+",c,ServerI18n.t("wcagStatPassLabel"))}
              ${B("BELOW AA",a,ServerI18n.t("wcagStatFailLabel"))}
              ${B("PAIRS",D.length,ServerI18n.t("wcagStatPairsLabel"))}
              ${B("PASS RATE",i+"%",ServerI18n.t("wcagStatRateLabel"))}
              <div class="admin-wcag-meter" role="img" aria-label="${ServerI18n.t("wcagMeterAriaLabel",{rate:i})}">
                <div class="admin-wcag-meter-fill" style="width:${i}%"></div>
              </div>
            </div>

            <div class="hud-table" data-wcag-pairs>
              <div class="hud-table-head" style="grid-template-columns:${_}">
                <span>${ServerI18n.t("wcagColHeadTheme")}</span>
                <span>${ServerI18n.t("wcagColHeadSample")}</span>
                <span class="admin-wcag-col-num">${ServerI18n.t("wcagColHeadContrast")}</span>
                <span>${ServerI18n.t("wcagColHeadLevel")}</span>
              </div>
              ${D.map(function(d,r){return S(d,r)}).join("")}
            </div>

            <div class="admin-wcag-guardrail">
              <span class="admin-ui-monolabel">${ServerI18n.t("mlBuiltInGuardrail")}</span>
              ${ServerI18n.t("wcagGuardrailNote")}
            </div>
          </div>

          <!-- Right: single-pair tester -->
          <div class="admin-ui-card hud-page-col-gap admin-wcag-tester" data-wcag-tester>
            ${$()}
          </div>
        </div>
      </div>`}function B(c,a,i){return`
      <div class="hud-stat-tile">
        <span class="hud-stat-tile-value">${g(String(a))}</span>
        <span class="hud-stat-tile-label">${g(i)}</span>
      </div>`}function S(c,a){let i=P(c.fg,c.bg),d=R(i),r=k[d],m=ServerI18n.t(c.nameKey),y=r.labelKey?ServerI18n.t(r.labelKey):r.label,s=d==="fail"?ServerI18n.t("wcagWarnFail"):d==="AA-large"?ServerI18n.t("wcagWarnLargeOnly"):"";return`
      <div class="hud-table-row admin-wcag-pair-row" style="grid-template-columns:${_}"
        data-wcag-pair-idx="${a}" role="button" tabindex="0"
        aria-label="${g(ServerI18n.t("wcagPairAriaLabel",{name:m,ratio:i.toFixed(2),level:y.slice(2)}))}">
        <span class="admin-wcag-pair-name">${g(m)}</span>
        <span class="admin-wcag-swatch" data-wcag-specimen style="background:${g(c.bg)}">
          <span class="admin-wcag-swatch-aa" style="color:${g(c.fg)}">${ServerI18n.t("wcagSwatchSample")}</span>
          <span class="admin-wcag-swatch-hex" style="color:${g(c.fg)}">${g(c.fg)} / ${g(c.bg)}</span>
        </span>
        <span class="admin-wcag-ratio">${i.toFixed(2)}<span class="unit">:1</span></span>
        <span class="hud-pill admin-wcag-pill ${r.mod}">${y}</span>
        ${s?`<span class="admin-wcag-warn">\u26A0 ${s}</span>`:""}
      </div>`}function $(){let c=P(L.fg,L.bg),a=R(c),i=k[a],d=i.labelKey?ServerI18n.t(i.labelKey):i.label,r=x(L.fg,L.bg);return`
      <div class="admin-ui-section-head">
        <span class="admin-ui-monolabel">${ServerI18n.t("wcagSinglePairTesterLabel")}</span>
      </div>

      <div class="admin-wcag-fields">
        ${M(ServerI18n.t("wcagForegroundLabel"),L.fg,"fg")}
        ${M(ServerI18n.t("wcagBackgroundLabel"),L.bg,"bg")}
      </div>

      <div class="admin-wcag-preview" data-wcag-specimen style="background:${g(L.bg)}">
        <div class="admin-wcag-preview-lg" style="color:${g(L.fg)}">${ServerI18n.t("wcagPreviewLarge")}</div>
        <div class="admin-wcag-preview-md" style="color:${g(L.fg)}">The quick brown fox jumps over</div>
        <div class="admin-wcag-preview-sm" style="color:${g(L.fg)}">${ServerI18n.t("wcagPreviewSmall")}</div>
      </div>

      <div class="admin-wcag-result">
        <div class="hud-stat-tile">
          <span class="hud-stat-tile-value">${c.toFixed(2)}<span class="admin-wcag-unit"> : 1</span></span>
        </div>
        <span class="hud-pill admin-wcag-pill ${i.mod}">${d}</span>
      </div>

      <div class="admin-wcag-levels">
        ${j(ServerI18n.t("wcagCheckAANormal"),c>=4.5)}
        ${j(ServerI18n.t("wcagCheckAALarge"),c>=3)}
        ${j(ServerI18n.t("wcagCheckAAANormal"),c>=7)}
        ${j(ServerI18n.t("wcagCheckAAALarge"),c>=4.5)}
      </div>

      ${r.length?`
        <div class="admin-wcag-sugg">
          <div class="admin-ui-monolabel">${ServerI18n.t("wcagSuggForegroundLabel")}</div>
          <div class="admin-wcag-sugg-chips">
            ${r.map(function(m){return`<button type="button" class="admin-wcag-sugg-chip" data-wcag-sugg="${g(m.hex)}"
                title="${g(ServerI18n.t("wcagSuggApplyTitle",{ratio:m.ratio.toFixed(2)}))}">
                <span class="admin-wcag-sugg-plate" data-wcag-specimen
                  style="background:${g(L.bg)};color:${g(m.hex)}">${g(m.hex)}</span>
                <span class="admin-wcag-sugg-ratio">${m.ratio.toFixed(1)}:1</span>
              </button>`}).join("")}
          </div>
        </div>`:""}`}function M(c,a,i){let d="wcag-tester-"+i;return`
      <div class="admin-wcag-field">
        <label class="admin-ui-monolabel" for="${d}">${g(c)}</label>
        <div class="admin-wcag-field-row">
          <span class="admin-wcag-dot" style="background:${g(a)}"></span>
          <input type="text" id="${d}" class="admin-ui-input" data-wcag-tester-${i}
            aria-label="${g(ServerI18n.t("wcagHexAria",{label:c}))}"
            value="${g(a)}" placeholder="#RRGGBB" maxlength="7" />
        </div>
      </div>`}function j(c,a){return`<div class="admin-wcag-level ${a?"is-pass":"is-fail"}">
      <span class="admin-wcag-level-icon">${a?"\u2713":"\u2717"}</span>
      <span>${g(c)}</span>
    </div>`}function E(){let c=document.getElementById(u);c&&(c.addEventListener("click",function(a){let i=a.target.closest("[data-wcag-pair-idx]");if(i){p(i);return}let d=a.target.closest("[data-wcag-sugg]");d&&(L.fg=d.dataset.wcagSugg,o())}),c.addEventListener("keydown",function(a){if(a.key!=="Enter"&&a.key!==" "&&a.key!=="Spacebar")return;let i=a.target.closest("[data-wcag-pair-idx]");i&&(a.preventDefault(),p(i))}),c.addEventListener("input",function(a){let i=a.target.closest("[data-wcag-tester-fg]"),d=a.target.closest("[data-wcag-tester-bg]");i&&/^#[0-9A-Fa-f]{6}$/.test(i.value)&&(L.fg=i.value.toUpperCase(),o()),d&&/^#[0-9A-Fa-f]{6}$/.test(d.value)&&(L.bg=d.value.toUpperCase(),o())}))}function p(c){let a=D[parseInt(c.dataset.wcagPairIdx,10)];a&&(L.fg=a.fg,L.bg=a.bg,o())}function o(){let c=document.querySelector("[data-wcag-tester]");c&&(c.innerHTML=$())}function h(){let c=document.getElementById("settings-grid");!c||document.getElementById(u)||(c.insertAdjacentHTML("beforeend",v()),E())}document.addEventListener("DOMContentLoaded",function(){if(!(window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in))return;new MutationObserver(function(){document.getElementById("settings-grid")&&!document.getElementById(u)&&h()}).observe(document.getElementById("app-container")||document.body,{childList:!0,subtree:!0}),document.getElementById("settings-grid")&&!document.getElementById(u)&&h()})})()});var gn=be(()=>{(function(){"use strict";let u="danmu.onboarding.done",g="admin-onboarding-root",F=[{titleKey:"obStep1Title",bodyKey:"obStep1Body",labelKey:"obStep1Label",target:".admin-cockpit-overlay",side:"bottom"},{titleKey:"obStep2Title",bodyKey:"obStep2Body",labelKey:"obStep2Label",target:".admin-cockpit-stats-actions",side:"bottom"},{titleKey:"obStep3Title",bodyKey:"obStep3Body",labelKey:"obStep3Label",target:"#sec-live-feed .admin-lf-v4__card, #sec-live-feed",side:"top"}],P=0,R=!1,x=null;window.AdminOnboarding={start:v,isDone:function(){try{return!!localStorage.getItem(u)}catch{return!1}},reset:function(){try{localStorage.removeItem(u)}catch{}}};let D=new Set(["live","dashboard"]);function L(){if(R||window.AdminOnboarding.isDone()||!D.has(_()))return;let c=()=>!!document.querySelector(".admin-session-banner-live");c()||setTimeout(()=>{if(R||window.AdminOnboarding.isDone()||c()||!D.has(_())||document.activeElement?.matches("input, textarea, select, [contenteditable=true]")||document.querySelector("[data-sess-name]")?.value)return;let a=document.querySelectorAll('dialog[open], [role="dialog"]:not([aria-hidden="true"])');Array.from(a).some(i=>i.getClientRects().length)||v()},1200)}function _(){let c=document.querySelector(".admin-dash-grid");return c&&c.dataset.activeRoute||"live"}function k(){((window.location.hash.match(/^#\/(\S+)/)||[])[1]||"")==="onboarding-tour"&&v()}function v(){R||(x=document.activeElement,R=!0,P=0,j())}function B(c){if(!R)return;R=!1,document.body.removeEventListener("click",$),document.removeEventListener("keydown",M),window.removeEventListener("resize",E);let a=document.getElementById(g);if(a&&a.remove(),x?.isConnected&&x.focus({preventScroll:!0}),x=null,c)try{localStorage.setItem(u,"1")}catch{}if(window.location.hash==="#/onboarding-tour"){try{history.replaceState(null,"","#/live")}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}}function S(){P<F.length-1?(P++,E()):B(!0)}function $(c){let a=c.target.closest("[data-ob-action]");a&&(c.stopPropagation(),a.dataset.obAction==="next"?S():a.dataset.obAction==="skip"&&B(!1))}function M(c){R&&c.key==="Escape"&&(c.preventDefault(),B(!1))}function j(){let c=document.getElementById(g);c&&c.remove();let a=document.createElement("div");a.id=g,a.className="admin-ob-root",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label",ServerI18n.t("obAriaLabel")),document.body.appendChild(a),document.body.addEventListener("click",$),document.addEventListener("keydown",M),window.addEventListener("resize",E),E()}function E(){let c=document.getElementById(g);if(!c)return;let a=F[P],i=F.length,d=o(a.target),r=window.innerWidth,m=window.innerHeight,y=Math.min(360,r-32),s="";d?s='<div class="admin-ob-spot" style="left:'+(d.left-8)+"px;top:"+(d.top-8)+"px;width:"+(d.width+16)+"px;height:"+(d.height+16)+'px;"></div>':s='<div class="admin-ob-scrim"></div>';let t=(r-y)/2,n=m/2-110,e="none";if(d){let O=d.left+d.width/2;a.side==="top"?(t=O-y/2,n=d.top-16,e="bottom"):a.side==="right"?(t=d.right+16+8,n=d.top,e="left"):(t=O-y/2,n=d.bottom+16+8,e="top"),t=Math.max(16,Math.min(r-y-16,t))}let l=F.map(function(O,Q){return'<span class="admin-ob-progress-item'+(Q===P?" is-current":"")+'">'+(Q+1)+" "+h(ServerI18n.t(O.labelKey))+"</span>"+(Q<i-1?'<span class="admin-ob-progress-sep">\xB7</span>':"")}).join(""),w=c.contains(document.activeElement)?document.activeElement.dataset.obAction:null;c.innerHTML=s+'<div class="admin-ob-bubble" data-arrow="'+e+'" style="left:'+t+"px;top:"+n+'px"><div class="admin-ob-count">'+(P+1)+" / "+i+'</div><div class="admin-ob-title">'+h(ServerI18n.t(a.titleKey))+'</div><div class="admin-ob-body">'+h(ServerI18n.t(a.bodyKey))+'</div><div class="admin-ob-foot"><button type="button" class="admin-ob-skip" data-ob-action="skip">'+h(ServerI18n.t("obSkip"))+'</button><div class="admin-ob-foot-spacer"></div><button type="button" class="admin-ob-next" data-ob-action="next">'+h(ServerI18n.t(P===i-1?"obDone":"obNext"))+'</button></div><div class="admin-ob-progress">'+l+"</div></div>";let A=c.querySelector(".admin-ob-bubble");if(!A)return;A.querySelector(w==="skip"?".admin-ob-skip":".admin-ob-next")?.focus({preventScroll:!0}),A.scrollHeight>m-32&&(A.style.maxHeight=m-32+"px",A.style.overflowY="auto");let C=A.offsetHeight;if(!d){A.style.top=Math.max(16,(m-C)/2)+"px";return}if(a.side==="top")A.style.top=Math.max(16,Math.min(m-16-C,d.top-16-8-C))+"px";else if(n+C>m-16){let O=d.top-16-8-C;O>=16?(A.style.top=O+"px",A.setAttribute("data-arrow","bottom")):(A.style.top=Math.max(16,m-C-16)+"px",A.setAttribute("data-arrow","none"))}p(A,d)}function p(c,a){let i=c.getAttribute("data-arrow");if(i==="none")return;let d=c.getBoundingClientRect(),r=i==="top"||i==="bottom",m=r?a.left+a.width/2-d.left:a.top+a.height/2-d.top,y=r?d.width:d.height,s=Math.max(16,Math.min(y-32,m-8));c.style.setProperty("--ob-arrow",s+"px")}function o(c){if(!c)return null;let a=document.querySelector(c);if(!a)return null;let i=a.getBoundingClientRect();return i.width<8||i.height<8||i.bottom<0||i.top>window.innerHeight?null:i}function h(c){return window.AdminUtils&&window.AdminUtils.escapeHtml?window.AdminUtils.escapeHtml(c):c==null?"":String(c).replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}document.addEventListener("DOMContentLoaded",function(){window.DANMU_CONFIG&&window.DANMU_CONFIG.session&&window.DANMU_CONFIG.session.logged_in&&(window.addEventListener("hashchange",k),k(),window.addEventListener("hashchange",function(){D.has(_())&&setTimeout(L,600)}),setTimeout(L,800))})})()});var xn=be(()=>{var cs=ye(et()),us=ye(tt()),ms=ye(nt()),ps=ye(at()),fs=ye(it()),vs=ye(st()),hs=ye(ot()),gs=ye(rt()),bs=ye(lt()),ys=ye(dt()),ws=ye(ct()),Ss=ye(ut()),ks=ye(mt()),Is=ye(pt()),_s=ye(ft()),Ts=ye(vt()),Es=ye(ht()),$s=ye(gt()),xs=ye(bt()),Ls=ye(yt()),As=ye(wt()),Cs=ye(St()),Bs=ye(kt()),Fs=ye(It()),Ds=ye(_t()),Ms=ye(Tt()),Ns=ye(Et()),Ps=ye($t()),Rs=ye(xt()),Os=ye(Lt()),qs=ye(At()),Hs=ye(Ct()),js=ye(Bt()),Us=ye(Ft()),Ks=ye(Dt()),Ws=ye(Mt()),Gs=ye(Nt()),Vs=ye(Pt()),zs=ye(Rt()),Js=ye(Ot()),Ys=ye(qt()),Qs=ye(Ht()),Xs=ye(jt()),Zs=ye(Ut()),eo=ye(Kt()),to=ye(Wt()),no=ye(Gt()),ao=ye(Vt()),io=ye(zt()),so=ye(Jt()),oo=ye(Yt()),ro=ye(Qt()),lo=ye(Xt()),co=ye(Zt()),uo=ye(en()),mo=ye(tn()),po=ye(nn()),fo=ye(an()),vo=ye(sn()),ho=ye(on()),go=ye(rn()),bo=ye(ln()),yo=ye(dn()),wo=ye(cn()),So=ye(un()),ko=ye(mn()),Io=ye(pn()),_o=ye(fn()),To=ye(vn()),Eo=ye(hn()),$o=ye(gn())});xn();})();
