async function N(){const s=await chrome.tabs.query({}),o=new Map;for(const r of s){if(r.windowId===void 0)continue;const i=o.get(r.windowId)??[];i.push(r),o.set(r.windowId,i)}let d=0;for(const[,r]of o){const i=[...r].sort((p,x)=>{const w=p.url??"",m=x.url??"";return w!==m?w.localeCompare(m):(p.id??0)-(x.id??0)});for(let p=0;p<i.length;p++){const x=i[p];x.id!==void 0&&x.index!==p&&(await chrome.tabs.move(x.id,{index:p}),d++)}}return{sortedCount:d,windowCount:o.size}}function D(){const s="super-god-autoclick-host",o=document.getElementById(s);if(o){o.__cleanup?.(),o.remove();return}const r=(()=>{const t=document.createElement("div"),e=Math.floor(window.innerWidth/2),c=Math.floor(window.innerHeight/2),a=150,n=performance.now();for(let $=0;$<a;$++)document.elementFromPoint(e,c),t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const b=Math.max(.5,performance.now()-n)/a,E=Math.floor(4/b*60);return Math.min(240,Math.max(20,E))})(),i=document.createElement("div");i.id=s,i.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const p=i.attachShadow({mode:"open"}),x=document.createElement("style");x.textContent=`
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
  `,p.appendChild(x);const w=document.createElement("div"),m=document.createElement("div");m.className="picker",m.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const l=document.createElement("div");l.className="panel",l.innerHTML=`
    <div class="header">
      <div class="title-wrap">
        <span class="title">Auto Click</span>
        <span class="cap">Max ~${r}/s</span>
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
  `,p.appendChild(w),p.appendChild(m),p.appendChild(l),(document.body||document.documentElement).appendChild(i);const z=l.querySelector(".header"),v=l.querySelector(".body"),I=l.querySelector(".add"),B=l.querySelector(".close"),y=l.querySelector(".start-all");let u=[],H=1,k=0;const q=()=>{for(const t of u)t.active=!1;h()},F=(t,e)=>{const a=document.elementsFromPoint(t,e).find(f=>f!==i&&!i.contains(f));if(!a)return;const n={bubbles:!0,cancelable:!0,view:window,clientX:t,clientY:e};a.dispatchEvent(new PointerEvent("pointerdown",n)),a.dispatchEvent(new MouseEvent("mousedown",n)),a.dispatchEvent(new PointerEvent("pointerup",n)),a.dispatchEvent(new MouseEvent("mouseup",n)),a.dispatchEvent(new MouseEvent("click",n))};let C=performance.now();const L=t=>{const e=t-C;C=t;const c=performance.now(),a=e>28?1.5:4;for(const n of u){if(!n.active)continue;const b=1e3/(n.most?r:Math.min(r,Math.max(1,n.cps)));n.nextAt===0&&(n.nextAt=t);let g=0;for(;n.nextAt<=t&&g<8;){if(performance.now()-c>=a){n.nextAt=t+b;break}F(n.x,n.y),n.totalClicks+=1,n.nextAt+=b,g+=1}t-n.nextAt>200&&(n.nextAt=t+b)}k=requestAnimationFrame(L)};k=requestAnimationFrame(L);const _=t=>{const e=document.createElement("div");return e.className="marker",e.textContent=String(t.id),e.style.left=`${t.x}px`,e.style.top=`${t.y}px`,e.addEventListener("mousedown",c=>{c.preventDefault(),c.stopPropagation();const a=f=>{t.x=Math.round(Math.min(Math.max(4,f.clientX),window.innerWidth-4)),t.y=Math.round(Math.min(Math.max(4,f.clientY),window.innerHeight-4)),e.style.left=`${t.x}px`,e.style.top=`${t.y}px`},n=()=>{window.removeEventListener("mousemove",a),window.removeEventListener("mouseup",n),h()};window.addEventListener("mousemove",a),window.addEventListener("mouseup",n)}),w.appendChild(e),e};function h(){for(const e of u)e.markerEl.classList.toggle("running",e.active);const t=u.some(e=>e.active);if(y.textContent=t?"Stop All":"Start All",y.classList.toggle("stop",t),u.length===0){v.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}v.innerHTML="";for(const e of u){const c=document.createElement("div");c.className="row",c.innerHTML=`
        <div class="row-top">
          <span><b>#${e.id}</b> <span class="coord">(${e.x}, ${e.y})</span></span>
          ${e.most?`<span class="most-note">Most (~${r}/s)</span>`:`<span class="coord">max ${r}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${r}" value="${e.most?r:e.cps}" ${e.most?"disabled":""} />
          <button type="button" class="most-btn ${e.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${e.active?"run":""}">${e.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const a=c.querySelector(".cps-input"),n=c.querySelector(".most-btn"),f=c.querySelectorAll(".mini-btn")[0],b=c.querySelector(".del");a.addEventListener("change",()=>{const g=Number(a.value)||1;e.cps=Math.min(r,Math.max(1,Math.round(g))),a.value=String(e.cps)}),n.addEventListener("click",()=>{e.most=!e.most,h()}),f.addEventListener("click",()=>{e.active=!e.active,e.nextAt=0,h()}),b.addEventListener("click",()=>{e.markerEl.remove(),u=u.filter(g=>g.id!==e.id),h()}),v.appendChild(c)}}z.addEventListener("mousedown",t=>{if(t.target.closest("button"))return;t.preventDefault();const e=l.getBoundingClientRect();l.style.right="auto",l.style.bottom="auto",l.style.left=`${e.left}px`,l.style.top=`${e.top}px`;const c=t.clientX-e.left,a=t.clientY-e.top,n=b=>{const g=Math.min(Math.max(8,b.clientX-c),window.innerWidth-e.width-8),E=Math.min(Math.max(8,b.clientY-a),window.innerHeight-e.height-8);l.style.left=`${g}px`,l.style.top=`${E}px`},f=()=>{window.removeEventListener("mousemove",n),window.removeEventListener("mouseup",f)};window.addEventListener("mousemove",n),window.addEventListener("mouseup",f)}),I.addEventListener("click",()=>{m.classList.add("active")}),m.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),m.classList.remove("active");const e={id:H++,x:Math.round(t.clientX),y:Math.round(t.clientY),cps:Math.min(10,r),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};e.markerEl=_(e),u.push(e),h()}),y.addEventListener("click",()=>{const t=u.some(e=>e.active);for(const e of u)e.active=!t,e.nextAt=0;h()});const A=t=>{if(t.key==="Escape"){if(m.classList.contains("active")){m.classList.remove("active");return}u.some(e=>e.active)&&q()}};window.addEventListener("keydown",A,!0);const S=()=>{cancelAnimationFrame(k),window.removeEventListener("keydown",A,!0)};i.__cleanup=S,B.addEventListener("click",()=>{S(),i.remove()}),h()}const M="feat:settings:config",O=500,U=460,X={"sort-tabs":async()=>{const{sortedCount:s,windowCount:o}=await N();return{ok:!0,message:`Sorted ${s} tab(s) across ${o} window(s)`}},"auto-click":async()=>{const o=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(d=>d.active);return o?.id?!o.url||/^(chrome|edge|about|chrome-extension):/i.test(o.url)?{ok:!1,message:"Auto Click cannot run on browser internal pages"}:(await chrome.scripting.executeScript({target:{tabId:o.id},func:D}),{ok:!0,message:"Auto Click menu toggled"}):{ok:!1,message:"No active browser tab found"}}};async function Y(){const s=await chrome.windows.getCurrent(),o=O+16,d=U+36,r=Math.round((s.left??0)+((s.width??1200)-o)/2),i=Math.round((s.top??0)+((s.height??800)-d)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:o,height:d,left:r,top:i,focused:!0})}async function T(){try{const o=(await chrome.storage.local.get(M))[M];return o?.launchMode==="centered-window"||o?.launchMode==="side-panel"?o.launchMode:"popup"}catch{return"popup"}}async function P(s){try{const o=s??await T();await chrome.action.setPopup({popup:o==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:o==="side-panel"})}catch{}}P();chrome.storage.onChanged.addListener((s,o)=>{if(o!=="local")return;const d=s[M];if(d){const r=d.newValue;P(r?.launchMode??"popup")}});chrome.action.onClicked.addListener(async()=>{await T()==="centered-window"&&await Y()});chrome.runtime.onMessage.addListener((s,o,d)=>s?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const r=X[s.actionId];if(!r){d({ok:!1,message:`Unknown action: ${s.actionId}`});return}const i=await r(s.payload);d(i)}catch(r){d({ok:!1,message:r instanceof Error?r.message:"Service worker error"})}})(),!0));
