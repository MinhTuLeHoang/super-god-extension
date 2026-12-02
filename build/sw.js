async function ne(){const t=await chrome.tabs.query({}),r=new Map;for(const s of t){if(s.windowId===void 0)continue;const c=r.get(s.windowId)??[];c.push(s),r.set(s.windowId,c)}let i=0;for(const[,s]of r){const c=[...s].sort((f,y)=>{const x=f.url??"",m=y.url??"";return x!==m?x.localeCompare(m):(f.id??0)-(y.id??0)});for(let f=0;f<c.length;f++){const y=c[f];y.id!==void 0&&y.index!==f&&(await chrome.tabs.move(y.id,{index:f}),i++)}}return{sortedCount:i,windowCount:r.size}}function oe(){const t="super-god-autoclick-host",r=document.getElementById(t);if(r){r.__cleanup?.(),r.remove();return}const s=(()=>{const n=document.createElement("div"),o=Math.floor(window.innerWidth/2),a=Math.floor(window.innerHeight/2),h=150,e=performance.now();for(let A=0;A<h;A++)document.elementFromPoint(o,a),n.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const g=Math.max(.5,performance.now()-e)/h,E=Math.floor(4/g*60);return Math.min(240,Math.max(20,E))})(),c=document.createElement("div");c.id=t,c.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const f=c.attachShadow({mode:"open"}),y=document.createElement("style");y.textContent=`
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; }
    .panel {
      position: fixed; bottom: 20px; right: 20px; width: 310px;
      background: #0b0f19; color: #f1f5f9; border: 1px solid rgba(255,255,255,0.14);
      border-radius: 12px; box-shadow: 0 18px 45px rgba(0,0,0,0.6);
      pointer-events: auto; user-select: none; overflow: hidden;
    }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 10px; background: #111827; border-bottom: 1px solid rgba(255,255,255,0.08);
      cursor: grab;
    }
    .header:active { cursor: grabbing; }
    .title-wrap { display: flex; align-items: center; gap: 6px; }
    .title { font-size: 12px; font-weight: 600; color: #f8fafc; }
    .cap {
      font-size: 10px; color: #10b981; background: rgba(16,185,129,0.12);
      border: 1px solid rgba(16,185,129,0.3); border-radius: 4px; padding: 1px 5px;
    }
    .cap-max { font-size: 10px; color: #64748b; }
    .h-actions { display: flex; align-items: center; gap: 4px; }
    .icon-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: #e2e8f0; border-radius: 6px; width: 24px; height: 24px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 14px; line-height: 1;
    }
    .icon-btn:hover { border-color: rgba(0,243,255,0.5); color: #00f3ff; }
    .icon-btn.close:hover { border-color: rgba(244,63,94,0.5); color: #fb7185; }
    .body { max-height: 230px; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
    .empty {
      border: 1px dashed rgba(255,255,255,0.12); border-radius: 8px;
      padding: 14px 10px; text-align: center; font-size: 11px; color: #64748b;
    }
    .row {
      background: #111827; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 6px;
    }
    .row-top { display: flex; align-items: center; justify-content: space-between; font-size: 11px; }
    .coord { color: #94a3b8; font-family: monospace; font-size: 10px; }
    .row-ctrl { display: flex; align-items: center; gap: 5px; }
    .cps-input {
      width: 68px; background: #0b0f19; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.14); border-radius: 5px;
      padding: 3px 6px; font-size: 11px; outline: none;
    }
    .cps-input:focus { border-color: #00f3ff; }
    .cps-input:disabled { opacity: 0.45; cursor: not-allowed; }
    .most-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05);
      color: #cbd5e1; border-radius: 5px; padding: 3px 7px; font-size: 10px; cursor: pointer;
    }
    .most-btn.on {
      border-color: rgba(16,185,129,0.5); background: rgba(16,185,129,0.18); color: #34d399; font-weight: 600;
    }
    .most-note { font-size: 10px; color: #34d399; }
    .mini-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05);
      color: #e2e8f0; border-radius: 5px; padding: 3px 7px; font-size: 10px; cursor: pointer;
    }
    .mini-btn.run { border-color: rgba(0,243,255,0.45); background: rgba(0,243,255,0.14); color: #00f3ff; }
    .mini-btn.del:hover { border-color: rgba(244,63,94,0.5); color: #fb7185; }
    .footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 10px; border-top: 1px solid rgba(255,255,255,0.08); background: #0d1322;
    }
    .start-all {
      border: 1px solid rgba(16,185,129,0.45); background: rgba(16,185,129,0.18);
      color: #34d399; border-radius: 6px; padding: 5px 12px; font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .start-all.stop {
      border-color: rgba(244,63,94,0.5); background: rgba(244,63,94,0.18); color: #fda4af;
    }
    .footer-right { display: flex; align-items: center; gap: 6px; }
    .trusted-btn {
      border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.05);
      color: #94a3b8; border-radius: 5px; padding: 3px 7px; font-size: 10px; cursor: pointer;
    }
    .trusted-btn:hover { border-color: rgba(245,158,11,0.5); color: #fbbf24; }
    .trusted-btn.on {
      border-color: rgba(245,158,11,0.55); background: rgba(245,158,11,0.18);
      color: #fbbf24; font-weight: 600;
    }
    .hint { font-size: 10px; color: #64748b; }
    .picker {
      position: fixed; inset: 0; cursor: crosshair; background: rgba(0,0,0,0.22);
      pointer-events: auto; display: none; align-items: flex-start; justify-content: center; padding-top: 24px;
    }
    .picker.active { display: flex; }
    .picker-banner {
      background: #0b0f19; color: #00f3ff; border: 1px solid rgba(0,243,255,0.45);
      border-radius: 8px; padding: 7px 14px; font-size: 12px; font-weight: 500;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .marker {
      position: fixed; width: 22px; height: 22px; margin-left: -11px; margin-top: -11px;
      border-radius: 9999px; background: rgba(16,185,129,0.9); color: #04100b;
      border: 2px solid #ffffff; font-size: 10px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.45); pointer-events: auto; cursor: move;
    }
    .marker.running { background: rgba(0,243,255,0.95); pointer-events: none; animation: pulse 0.8s infinite alternate; }
    @keyframes pulse { from { transform: scale(1); } to { transform: scale(1.16); } }
  `,f.appendChild(y);const x=document.createElement("div"),m=document.createElement("div");m.className="picker",m.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const d=document.createElement("div");d.className="panel",d.innerHTML=`
    <div class="header">
      <div class="title-wrap">
        <span class="title">Auto Click</span>
        <span class="cap">0</span>
        <span class="cap-max">(max ${s}/s)</span>
      </div>
      <div class="h-actions">
        <button type="button" class="icon-btn add" title="Add target">+</button>
        <button type="button" class="icon-btn close" title="Close">×</button>
      </div>
    </div>
    <div class="body"></div>
    <div class="footer">
      <button type="button" class="start-all">Start All</button>
      <div class="footer-right">
        <button type="button" class="trusted-btn" title="Trusted mode via Chrome Debugger (isTrusted: true, works on anti-cheat canvas & cross-origin iframes)">CDP</button>
        <span class="hint">Esc: Stop</span>
      </div>
    </div>
  `,f.appendChild(x),f.appendChild(m),f.appendChild(d),(document.body||document.documentElement).appendChild(c);const _=d.querySelector(".header"),$=d.querySelector(".cap"),D=d.querySelector(".body"),b=d.querySelector(".add"),O=d.querySelector(".close"),L=d.querySelector(".start-all"),C=d.querySelector(".trusted-btn"),k=d.querySelector(".hint");let p=[],Q=1,U=0,v=!1,z=!1,H=0;const q=n=>{const o=n?p.filter(e=>e.active):p,a=o.filter(e=>e.most).length;if(a===0)return 0;const h=o.filter(e=>!e.most).reduce((e,l)=>e+l.cps,0);return Math.max(1,Math.floor(Math.max(0,s-h)/a))},X=(n,o)=>n.most?o:Math.min(s,Math.max(1,n.cps)),N=()=>{for(const n of p)n.active=!1;M()},Y=(n,o,a)=>{const e=n.elementsFromPoint(o,a).find(l=>l!==c&&!c.contains(l));if(!e)return null;if(e.tagName==="IFRAME")try{const l=e,g=l.contentDocument;if(g){const u=l.getBoundingClientRect(),E=Y(g,o-u.left,a-u.top);if(E)return E}}catch{}return{doc:n,el:e,x:o,y:a}},Z=(n,o)=>{const a=Y(document,n,o);if(!a)return;const h=a.doc.defaultView||window,e=Math.round((h.screenX??0)+a.x),l=Math.round((h.screenY??0)+a.y),g={bubbles:!0,cancelable:!0,composed:!0,view:h,clientX:a.x,clientY:a.y,screenX:e,screenY:l,button:0},u={...g,pointerId:1,pointerType:"mouse",isPrimary:!0,width:1,height:1};a.el.dispatchEvent(new PointerEvent("pointermove",{...u,buttons:0})),a.el.dispatchEvent(new MouseEvent("mousemove",{...g,buttons:0})),a.el.dispatchEvent(new PointerEvent("pointerdown",{...u,buttons:1,pressure:.5})),a.el.dispatchEvent(new MouseEvent("mousedown",{...g,buttons:1,detail:1})),a.el.dispatchEvent(new PointerEvent("pointerup",{...u,buttons:0,pressure:0})),a.el.dispatchEvent(new MouseEvent("mouseup",{...g,buttons:0,detail:1})),a.el.dispatchEvent(new MouseEvent("click",{...g,buttons:0,detail:1}))},ee=(n,o)=>{z||(z=!0,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_CLICK",x:n,y:o}).then(a=>{z=!1,a?.ok||(v=!1,C.classList.remove("on"),k.textContent=a?.message?"CDP detached":"CDP error",N())}).catch(()=>{z=!1,v=!1,C.classList.remove("on"),k.textContent="CDP error",N()}))};let K=performance.now();const R=n=>{const o=n-K;K=n;const a=performance.now(),h=o>28?1.5:4;if(p.filter(l=>l.active).length>0){const l=q(!0),g=v?1:8;let u=!1;for(let E=0;E<g&&!u;E++){let A=!1;for(let I=0;I<p.length;I++){const w=p[(H+I)%p.length];if(!w.active)continue;const P=1e3/X(w,l);if(w.nextAt===0&&(w.nextAt=n),!(w.nextAt>n)){if(v&&z){u=!0;break}if(!v&&performance.now()-a>=h){w.nextAt=n+P,u=!0;break}if(v?ee(w.x,w.y):Z(w.x,w.y),w.totalClicks+=1,w.nextAt+=P,n-w.nextAt>200&&(w.nextAt=n+P),A=!0,v){H=(H+I+1)%p.length,u=!0;break}}}if(!A)break}!v&&p.length>0&&(H=(H+1)%p.length)}U=requestAnimationFrame(R)};U=requestAnimationFrame(R);const te=n=>{const o=document.createElement("div");return o.className="marker",o.textContent=String(n.id),o.style.left=`${n.x}px`,o.style.top=`${n.y}px`,o.addEventListener("mousedown",a=>{a.preventDefault(),a.stopPropagation();const h=l=>{n.x=Math.round(Math.min(Math.max(4,l.clientX),window.innerWidth-4)),n.y=Math.round(Math.min(Math.max(4,l.clientY),window.innerHeight-4)),o.style.left=`${n.x}px`,o.style.top=`${n.y}px`},e=()=>{window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",e),M()};window.addEventListener("mousemove",h),window.addEventListener("mouseup",e)}),x.appendChild(o),o};function M(){for(const e of p)e.markerEl.classList.toggle("running",e.active);const n=p.some(e=>e.active);if(L.textContent=n?"Stop All":"Start All",L.classList.toggle("stop",n),p.length===0){$.textContent="0",D.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}const o=q(n),h=(n?p.filter(e=>e.active):p).reduce((e,l)=>e+X(l,o),0);$.textContent=String(h),D.innerHTML="";for(const e of p){const l=p.reduce((T,P)=>P.id!==e.id&&!P.most?T+P.cps:T,0),g=Math.max(1,s-l),u=document.createElement("div");u.className="row",u.innerHTML=`
        <div class="row-top">
          <span><b>#${e.id}</b> <span class="coord">(${e.x}, ${e.y})</span></span>
          ${e.most?`<span class="most-note">Most (~${o}/s)</span>`:`<span class="coord">${e.cps}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${g}" value="${e.most?o:e.cps}" ${e.most?"disabled":""} />
          <button type="button" class="most-btn ${e.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${e.active?"run":""}">${e.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const E=u.querySelector(".cps-input"),A=u.querySelector(".most-btn"),I=u.querySelectorAll(".mini-btn")[0],w=u.querySelector(".del");E.addEventListener("change",()=>{const T=Number(E.value)||1;e.cps=Math.min(g,Math.max(1,Math.round(T))),M()}),A.addEventListener("click",()=>{e.most=!e.most,M()}),I.addEventListener("click",()=>{e.active=!e.active,e.nextAt=0,M()}),w.addEventListener("click",()=>{e.markerEl.remove(),p=p.filter(T=>T.id!==e.id),M()}),D.appendChild(u)}}_.addEventListener("mousedown",n=>{if(n.target.closest("button"))return;n.preventDefault();const o=d.getBoundingClientRect();d.style.right="auto",d.style.bottom="auto",d.style.left=`${o.left}px`,d.style.top=`${o.top}px`;const a=n.clientX-o.left,h=n.clientY-o.top,e=g=>{const u=Math.min(Math.max(8,g.clientX-a),window.innerWidth-o.width-8),E=Math.min(Math.max(8,g.clientY-h),window.innerHeight-o.height-8);d.style.left=`${u}px`,d.style.top=`${E}px`},l=()=>{window.removeEventListener("mousemove",e),window.removeEventListener("mouseup",l)};window.addEventListener("mousemove",e),window.addEventListener("mouseup",l)}),b.addEventListener("click",()=>{m.classList.add("active")}),m.addEventListener("click",n=>{n.preventDefault(),n.stopPropagation(),m.classList.remove("active");const o={id:Q++,x:Math.round(n.clientX),y:Math.round(n.clientY),cps:Math.min(10,s),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};o.markerEl=te(o),p.push(o),M()}),C.addEventListener("click",()=>{if(v){v=!1,C.classList.remove("on"),k.textContent="Esc: Stop",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{});return}k.textContent="Attaching CDP...",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_ATTACH"}).then(n=>{if(!n?.ok){v=!1,C.classList.remove("on"),k.textContent="CDP failed";return}v=!0,C.classList.add("on"),k.textContent="CDP Trusted"}).catch(()=>{v=!1,C.classList.remove("on"),k.textContent="CDP failed"})}),L.addEventListener("click",()=>{const n=p.some(o=>o.active);for(const o of p)o.active=!n,o.nextAt=0;M()});const j=n=>{if(n.key==="Escape"){if(m.classList.contains("active")){m.classList.remove("active");return}p.some(o=>o.active)&&N()}};window.addEventListener("keydown",j,!0);const W=()=>{cancelAnimationFrame(U),window.removeEventListener("keydown",j,!0),v&&(v=!1,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{}))};c.__cleanup=W,O.addEventListener("click",()=>{W(),c.remove()}),M()}const S=new Set;chrome.debugger.onDetach.addListener(t=>{t.tabId!=null&&S.delete(t.tabId)});chrome.tabs.onRemoved.addListener(t=>{S.delete(t)});async function G(t){S.has(t)||(await chrome.debugger.attach({tabId:t},"1.3"),S.add(t))}async function re(t){if(S.has(t)){S.delete(t);try{await chrome.debugger.detach({tabId:t})}catch{}}}async function se(t,r,i){await G(t);const s={tabId:t};await chrome.debugger.sendCommand(s,"Input.dispatchMouseEvent",{type:"mouseMoved",x:r,y:i,button:"none",buttons:0}),await chrome.debugger.sendCommand(s,"Input.dispatchMouseEvent",{type:"mousePressed",x:r,y:i,button:"left",buttons:1,clickCount:1}),await chrome.debugger.sendCommand(s,"Input.dispatchMouseEvent",{type:"mouseReleased",x:r,y:i,button:"left",buttons:0,clickCount:1})}function ae(){const t="super-god-ocr-capture-host",r=document.getElementById(t);if(r){r.remove();return}const i=document.createElement("div");i.id=t,i.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;";const s=i.attachShadow({mode:"open"}),c=document.createElement("style");c.textContent=`
    .overlay {
      position: fixed; inset: 0; background: rgba(5, 8, 16, 0.35); cursor: crosshair;
    }
    .banner {
      position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
      background: #0b0f19; color: #f472b6; border: 1px solid rgba(244,114,182,0.5);
      border-radius: 8px; padding: 6px 14px; font-family: -apple-system, sans-serif;
      font-size: 12px; font-weight: 500; box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      pointer-events: none;
    }
    .selection {
      position: fixed; border: 2px solid #00f3ff; background: rgba(0, 243, 255, 0.12);
      box-shadow: 0 0 0 9999px rgba(5, 8, 16, 0.45); display: none; pointer-events: none;
    }
  `,s.appendChild(c);const f=document.createElement("div");f.className="overlay";const y=document.createElement("div");y.className="banner",y.textContent="Drag to select text region for OCR (Esc to cancel)";const x=document.createElement("div");x.className="selection",s.appendChild(f),s.appendChild(x),s.appendChild(y),(document.body||document.documentElement).appendChild(i);let m=0,d=0,_=!1;const $=()=>{window.removeEventListener("keydown",D,!0),i.remove()},D=b=>{b.key==="Escape"&&(b.preventDefault(),$())};window.addEventListener("keydown",D,!0),f.addEventListener("mousedown",b=>{b.preventDefault(),_=!0,m=b.clientX,d=b.clientY,x.style.display="block",x.style.left=`${m}px`,x.style.top=`${d}px`,x.style.width="0px",x.style.height="0px"}),f.addEventListener("mousemove",b=>{if(!_)return;const O=Math.min(m,b.clientX),L=Math.min(d,b.clientY),C=Math.abs(b.clientX-m),k=Math.abs(b.clientY-d);x.style.left=`${O}px`,x.style.top=`${L}px`,x.style.width=`${C}px`,x.style.height=`${k}px`}),f.addEventListener("mouseup",b=>{if(!_)return;_=!1;const O=Math.min(m,b.clientX),L=Math.min(d,b.clientY),C=Math.abs(b.clientX-m),k=Math.abs(b.clientY-d);$(),!(C<8||k<8)&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{chrome.runtime.sendMessage({type:"OCR_CAPTURE_REGION",rect:{x:O,y:L,width:C,height:k,dpr:window.devicePixelRatio||1}})})})})}const B="feat:settings:config",ie=500,ce=460,de={"sort-tabs":async()=>{const{sortedCount:t,windowCount:r}=await ne();return{ok:!0,message:`Sorted ${t} tab(s) across ${r} window(s)`}},"auto-click":async()=>{const r=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(i=>i.active);return r?.id?!r.url||/^(chrome|edge|about|chrome-extension):/i.test(r.url)?{ok:!1,message:"Auto Click cannot run on browser internal pages"}:(await chrome.scripting.executeScript({target:{tabId:r.id},func:oe}),{ok:!0,message:"Auto Click menu toggled"}):{ok:!1,message:"No active browser tab found"}},"ocr-capture-start":async()=>{const r=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(i=>i.active);return r?.id?!r.url||/^(chrome|edge|about|chrome-extension):/i.test(r.url)?{ok:!1,message:"Screen scan cannot run on browser internal pages"}:(await chrome.scripting.executeScript({target:{tabId:r.id},func:ae}),{ok:!0,message:"Select a region on screen"}):{ok:!1,message:"No active browser tab found"}}};async function V(){const t=await chrome.windows.getCurrent(),r=ie+16,i=ce+36,s=Math.round((t.left??0)+((t.width??1200)-r)/2),c=Math.round((t.top??0)+((t.height??800)-i)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:r,height:i,left:s,top:c,focused:!0})}async function F(){try{const r=(await chrome.storage.local.get(B))[B];return r?.launchMode==="centered-window"||r?.launchMode==="side-panel"?r.launchMode:"popup"}catch{return"popup"}}async function J(t){try{const r=t??await F();await chrome.action.setPopup({popup:r==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:r==="side-panel"})}catch{}}J();chrome.storage.onChanged.addListener((t,r)=>{if(r!=="local")return;const i=t[B];if(i){const s=i.newValue;J(s?.launchMode??"popup")}});chrome.action.onClicked.addListener(async()=>{await F()==="centered-window"&&await V()});chrome.runtime.onMessage.addListener((t,r,i)=>t?.type==="AUTO_CLICK_CDP_ATTACH"||t?.type==="AUTO_CLICK_CDP_DETACH"||t?.type==="AUTO_CLICK_CDP_CLICK"?((async()=>{const s=r.tab?.id;if(s==null){i({ok:!1,message:"No sender tab"});return}try{t.type==="AUTO_CLICK_CDP_ATTACH"?await G(s):t.type==="AUTO_CLICK_CDP_DETACH"?await re(s):await se(s,t.x,t.y),i({ok:!0})}catch(c){i({ok:!1,message:c instanceof Error?c.message:"CDP error"})}})(),!0):t?.type==="OCR_CAPTURE_REGION"?((async()=>{try{const s=r.tab?.windowId,c=await chrome.tabs.captureVisibleTab(s,{format:"png"});if(await chrome.storage.local.set({"shell:pendingOcrCapture":{dataUrl:c,rect:t.rect},"shell:pendingFeature":"ocr"}),await F()==="popup"&&typeof chrome.action.openPopup=="function")try{await chrome.action.openPopup({windowId:s});return}catch{}await V()}catch{}})(),!1):t?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const s=de[t.actionId];if(!s){i({ok:!1,message:`Unknown action: ${t.actionId}`});return}const c=await s(t.payload);i(c)}catch(s){i({ok:!1,message:s instanceof Error?s.message:"Service worker error"})}})(),!0));
