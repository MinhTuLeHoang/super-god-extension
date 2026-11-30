async function O(){const r=await chrome.tabs.query({}),n=new Map;for(const o of r){if(o.windowId===void 0)continue;const i=n.get(o.windowId)??[];i.push(o),n.set(o.windowId,i)}let s=0;for(const[,o]of n){const i=[...o].sort((d,x)=>{const m=d.url??"",p=x.url??"";return m!==p?m.localeCompare(p):(d.id??0)-(x.id??0)});for(let d=0;d<i.length;d++){const x=i[d];x.id!==void 0&&x.index!==d&&(await chrome.tabs.move(x.id,{index:d}),s++)}}return{sortedCount:s,windowCount:n.size}}function X(){const r="super-god-autoclick-host",n=document.getElementById(r);if(n){n.__cleanup?.(),n.remove();return}const o=(()=>{const t=document.createElement("div"),e=Math.floor(window.innerWidth/2),f=Math.floor(window.innerHeight/2),l=150,a=performance.now();for(let N=0;N<l;N++)document.elementFromPoint(e,f),t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const h=Math.max(.5,performance.now()-a)/l,A=Math.floor(4/h*60);return Math.min(240,Math.max(20,A))})(),i=document.createElement("div");i.id=r,i.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const d=i.attachShadow({mode:"open"}),x=document.createElement("style");x.textContent=`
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
    .marker.running { background: rgba(0,243,255,0.95); animation: pulse 0.8s infinite alternate; }
    @keyframes pulse { from { transform: scale(1); } to { transform: scale(1.16); } }
  `,d.appendChild(x);const m=document.createElement("div"),p=document.createElement("div");p.className="picker",p.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const c=document.createElement("div");c.className="panel",c.innerHTML=`
    <div class="header">
      <div class="title-wrap">
        <span class="title">Auto Click</span>
        <span class="cap">Max ~${o}/s</span>
      </div>
      <div class="h-actions">
        <button type="button" class="icon-btn add" title="Add target">+</button>
        <button type="button" class="icon-btn close" title="Close">×</button>
      </div>
    </div>
    <div class="body"></div>
    <div class="footer">
      <button type="button" class="start-all">Start All</button>
      <span class="hint">Esc: Stop All</span>
    </div>
  `,d.appendChild(m),d.appendChild(p),d.appendChild(c),(document.body||document.documentElement).appendChild(i);const E=c.querySelector(".header"),M=c.querySelector(".body"),L=c.querySelector(".add"),u=c.querySelector(".close"),k=c.querySelector(".start-all");let b=[],C=1,v=0;const B=()=>{for(const t of b)t.active=!1;y()},q=(t,e)=>{const l=document.elementsFromPoint(t,e).find(g=>g!==i&&!i.contains(g));if(!l)return;const a={bubbles:!0,cancelable:!0,view:window,clientX:t,clientY:e};l.dispatchEvent(new PointerEvent("pointerdown",a)),l.dispatchEvent(new MouseEvent("mousedown",a)),l.dispatchEvent(new PointerEvent("pointerup",a)),l.dispatchEvent(new MouseEvent("mouseup",a)),l.dispatchEvent(new MouseEvent("click",a))};let T=performance.now();const I=t=>{const e=t-T;T=t;const f=performance.now(),l=e>28?1.5:4;for(const a of b){if(!a.active)continue;const h=1e3/(a.most?o:Math.min(o,Math.max(1,a.cps)));a.nextAt===0&&(a.nextAt=t);let w=0;for(;a.nextAt<=t&&w<8;){if(performance.now()-f>=l){a.nextAt=t+h;break}q(a.x,a.y),a.totalClicks+=1,a.nextAt+=h,w+=1}t-a.nextAt>200&&(a.nextAt=t+h)}v=requestAnimationFrame(I)};v=requestAnimationFrame(I);const H=t=>{const e=document.createElement("div");return e.className="marker",e.textContent=String(t.id),e.style.left=`${t.x}px`,e.style.top=`${t.y}px`,e.addEventListener("mousedown",f=>{f.preventDefault(),f.stopPropagation();const l=g=>{t.x=Math.round(Math.min(Math.max(4,g.clientX),window.innerWidth-4)),t.y=Math.round(Math.min(Math.max(4,g.clientY),window.innerHeight-4)),e.style.left=`${t.x}px`,e.style.top=`${t.y}px`},a=()=>{window.removeEventListener("mousemove",l),window.removeEventListener("mouseup",a),y()};window.addEventListener("mousemove",l),window.addEventListener("mouseup",a)}),m.appendChild(e),e};function y(){for(const e of b)e.markerEl.classList.toggle("running",e.active);const t=b.some(e=>e.active);if(k.textContent=t?"Stop All":"Start All",k.classList.toggle("stop",t),b.length===0){M.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}M.innerHTML="";for(const e of b){const f=document.createElement("div");f.className="row",f.innerHTML=`
        <div class="row-top">
          <span><b>#${e.id}</b> <span class="coord">(${e.x}, ${e.y})</span></span>
          ${e.most?`<span class="most-note">Most (~${o}/s)</span>`:`<span class="coord">max ${o}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${o}" value="${e.most?o:e.cps}" ${e.most?"disabled":""} />
          <button type="button" class="most-btn ${e.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${e.active?"run":""}">${e.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const l=f.querySelector(".cps-input"),a=f.querySelector(".most-btn"),g=f.querySelectorAll(".mini-btn")[0],h=f.querySelector(".del");l.addEventListener("change",()=>{const w=Number(l.value)||1;e.cps=Math.min(o,Math.max(1,Math.round(w))),l.value=String(e.cps)}),a.addEventListener("click",()=>{e.most=!e.most,y()}),g.addEventListener("click",()=>{e.active=!e.active,e.nextAt=0,y()}),h.addEventListener("click",()=>{e.markerEl.remove(),b=b.filter(w=>w.id!==e.id),y()}),M.appendChild(f)}}E.addEventListener("mousedown",t=>{if(t.target.closest("button"))return;t.preventDefault();const e=c.getBoundingClientRect();c.style.right="auto",c.style.bottom="auto",c.style.left=`${e.left}px`,c.style.top=`${e.top}px`;const f=t.clientX-e.left,l=t.clientY-e.top,a=h=>{const w=Math.min(Math.max(8,h.clientX-f),window.innerWidth-e.width-8),A=Math.min(Math.max(8,h.clientY-l),window.innerHeight-e.height-8);c.style.left=`${w}px`,c.style.top=`${A}px`},g=()=>{window.removeEventListener("mousemove",a),window.removeEventListener("mouseup",g)};window.addEventListener("mousemove",a),window.addEventListener("mouseup",g)}),L.addEventListener("click",()=>{p.classList.add("active")}),p.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),p.classList.remove("active");const e={id:C++,x:Math.round(t.clientX),y:Math.round(t.clientY),cps:Math.min(10,o),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};e.markerEl=H(e),b.push(e),y()}),k.addEventListener("click",()=>{const t=b.some(e=>e.active);for(const e of b)e.active=!t,e.nextAt=0;y()});const P=t=>{if(t.key==="Escape"){if(p.classList.contains("active")){p.classList.remove("active");return}b.some(e=>e.active)&&B()}};window.addEventListener("keydown",P,!0);const z=()=>{cancelAnimationFrame(v),window.removeEventListener("keydown",P,!0)};i.__cleanup=z,u.addEventListener("click",()=>{z(),i.remove()}),y()}function D(){const r="super-god-ocr-capture-host",n=document.getElementById(r);if(n){n.remove();return}const s=document.createElement("div");s.id=r,s.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;";const o=s.attachShadow({mode:"open"}),i=document.createElement("style");i.textContent=`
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
  `,o.appendChild(i);const d=document.createElement("div");d.className="overlay";const x=document.createElement("div");x.className="banner",x.textContent="Drag to select text region for OCR (Esc to cancel)";const m=document.createElement("div");m.className="selection",o.appendChild(d),o.appendChild(m),o.appendChild(x),(document.body||document.documentElement).appendChild(s);let p=0,c=0,E=!1;const M=()=>{window.removeEventListener("keydown",L,!0),s.remove()},L=u=>{u.key==="Escape"&&(u.preventDefault(),M())};window.addEventListener("keydown",L,!0),d.addEventListener("mousedown",u=>{u.preventDefault(),E=!0,p=u.clientX,c=u.clientY,m.style.display="block",m.style.left=`${p}px`,m.style.top=`${c}px`,m.style.width="0px",m.style.height="0px"}),d.addEventListener("mousemove",u=>{if(!E)return;const k=Math.min(p,u.clientX),b=Math.min(c,u.clientY),C=Math.abs(u.clientX-p),v=Math.abs(u.clientY-c);m.style.left=`${k}px`,m.style.top=`${b}px`,m.style.width=`${C}px`,m.style.height=`${v}px`}),d.addEventListener("mouseup",u=>{if(!E)return;E=!1;const k=Math.min(p,u.clientX),b=Math.min(c,u.clientY),C=Math.abs(u.clientX-p),v=Math.abs(u.clientY-c);M(),!(C<8||v<8)&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{chrome.runtime.sendMessage({type:"OCR_CAPTURE_REGION",rect:{x:k,y:b,width:C,height:v,dpr:window.devicePixelRatio||1}})})})})}const S="feat:settings:config",Y=500,R=460,U={"sort-tabs":async()=>{const{sortedCount:r,windowCount:n}=await O();return{ok:!0,message:`Sorted ${r} tab(s) across ${n} window(s)`}},"auto-click":async()=>{const n=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(s=>s.active);return n?.id?!n.url||/^(chrome|edge|about|chrome-extension):/i.test(n.url)?{ok:!1,message:"Auto Click cannot run on browser internal pages"}:(await chrome.scripting.executeScript({target:{tabId:n.id},func:X}),{ok:!0,message:"Auto Click menu toggled"}):{ok:!1,message:"No active browser tab found"}},"ocr-capture-start":async()=>{const n=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(s=>s.active);return n?.id?!n.url||/^(chrome|edge|about|chrome-extension):/i.test(n.url)?{ok:!1,message:"Screen scan cannot run on browser internal pages"}:(await chrome.scripting.executeScript({target:{tabId:n.id},func:D}),{ok:!0,message:"Select a region on screen"}):{ok:!1,message:"No active browser tab found"}}};async function F(){const r=await chrome.windows.getCurrent(),n=Y+16,s=R+36,o=Math.round((r.left??0)+((r.width??1200)-n)/2),i=Math.round((r.top??0)+((r.height??800)-s)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:n,height:s,left:o,top:i,focused:!0})}async function $(){try{const n=(await chrome.storage.local.get(S))[S];return n?.launchMode==="centered-window"||n?.launchMode==="side-panel"?n.launchMode:"popup"}catch{return"popup"}}async function _(r){try{const n=r??await $();await chrome.action.setPopup({popup:n==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:n==="side-panel"})}catch{}}_();chrome.storage.onChanged.addListener((r,n)=>{if(n!=="local")return;const s=r[S];if(s){const o=s.newValue;_(o?.launchMode??"popup")}});chrome.action.onClicked.addListener(async()=>{await $()==="centered-window"&&await F()});chrome.runtime.onMessage.addListener((r,n,s)=>r?.type==="OCR_CAPTURE_REGION"?((async()=>{try{const o=n.tab?.windowId,i=await chrome.tabs.captureVisibleTab(o,{format:"png"});if(await chrome.storage.local.set({"shell:pendingOcrCapture":{dataUrl:i,rect:r.rect},"shell:pendingFeature":"ocr"}),await $()==="popup"&&typeof chrome.action.openPopup=="function")try{await chrome.action.openPopup({windowId:o});return}catch{}await F()}catch{}})(),!1):r?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const o=U[r.actionId];if(!o){s({ok:!1,message:`Unknown action: ${r.actionId}`});return}const i=await o(r.payload);s(i)}catch(o){s({ok:!1,message:o instanceof Error?o.message:"Service worker error"})}})(),!0));
