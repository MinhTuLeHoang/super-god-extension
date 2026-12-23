import{m as Ce,A as Re,D as le,a as Ve,b as Ee,c as Me}from"./assets/chunk-types-CYQ8eg8E.js";import{a as Ie}from"./assets/chunk-debugLog-vIa6lAGw.js";async function Je(){const e=await chrome.tabs.query({}),t=new Map;for(const r of e){if(r.windowId===void 0)continue;const a=t.get(r.windowId)??[];a.push(r),t.set(r.windowId,a)}let n=0;for(const[,r]of t){const a=[...r].sort((h,b)=>{const S=h.url??"",I=b.url??"";return S!==I?S.localeCompare(I):(h.id??0)-(b.id??0)});for(let h=0;h<a.length;h++){const b=a[h];b.id!==void 0&&b.index!==h&&(await chrome.tabs.move(b.id,{index:h}),n++)}}return{sortedCount:n,windowCount:t.size}}function Qe(){const e="super-god-autoclick-host",t=document.getElementById(e);if(t){t.__cleanup?.(),t.remove();return}const r=(()=>{const i=document.createElement("div"),c=Math.floor(window.innerWidth/2),x=Math.floor(window.innerHeight/2),R=150,s=performance.now();for(let ee=0;ee<R;ee++)document.elementFromPoint(c,x),i.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const P=Math.max(.5,performance.now()-s)/R,q=Math.floor(4/P*60);return Math.min(240,Math.max(20,q))})(),a=document.createElement("div");a.id=e,a.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const h=a.attachShadow({mode:"open"}),b=document.createElement("style");b.textContent=`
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
  `,h.appendChild(b);const S=document.createElement("div"),I=document.createElement("div");I.className="picker",I.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const g=document.createElement("div");g.className="panel",g.innerHTML=`
    <div class="header">
      <div class="title-wrap">
        <span class="title">Auto Click</span>
        <span class="cap">0</span>
        <span class="cap-max">(max ${r}/s)</span>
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
  `,h.appendChild(S),h.appendChild(I),h.appendChild(g),(document.body||document.documentElement).appendChild(a);const N=g.querySelector(".header"),C=g.querySelector(".cap"),$=g.querySelector(".body"),A=g.querySelector(".add"),U=g.querySelector(".close"),O=g.querySelector(".start-all"),E=g.querySelector(".trusted-btn"),M=g.querySelector(".hint");let f=[],G=1,Z=0,F=!1,Y=!1,ae=0;const J=i=>{const c=i?f.filter(s=>s.active):f,x=c.filter(s=>s.most).length;if(x===0)return 0;const R=c.filter(s=>!s.most).reduce((s,k)=>s+k.cps,0);return Math.max(1,Math.floor(Math.max(0,r-R)/x))},ge=(i,c)=>i.most?c:Math.min(r,Math.max(1,i.cps)),pe=()=>{for(const i of f)i.active=!1;j()},L=(i,c,x)=>{const s=i.elementsFromPoint(c,x).find(k=>k!==a&&!a.contains(k));if(!s)return null;if(s.tagName==="IFRAME")try{const k=s,P=k.contentDocument;if(P){const _=k.getBoundingClientRect(),q=L(P,c-_.left,x-_.top);if(q)return q}}catch{}return{doc:i,el:s,x:c,y:x}},ue=(i,c)=>{const x=L(document,i,c);if(!x)return;const R=x.doc.defaultView||window,s=Math.round((R.screenX??0)+x.x),k=Math.round((R.screenY??0)+x.y),P={bubbles:!0,cancelable:!0,composed:!0,view:R,clientX:x.x,clientY:x.y,screenX:s,screenY:k,button:0},_={...P,pointerId:1,pointerType:"mouse",isPrimary:!0,width:1,height:1};x.el.dispatchEvent(new PointerEvent("pointermove",{..._,buttons:0})),x.el.dispatchEvent(new MouseEvent("mousemove",{...P,buttons:0})),x.el.dispatchEvent(new PointerEvent("pointerdown",{..._,buttons:1,pressure:.5})),x.el.dispatchEvent(new MouseEvent("mousedown",{...P,buttons:1,detail:1})),x.el.dispatchEvent(new PointerEvent("pointerup",{..._,buttons:0,pressure:0})),x.el.dispatchEvent(new MouseEvent("mouseup",{...P,buttons:0,detail:1})),x.el.dispatchEvent(new MouseEvent("click",{...P,buttons:0,detail:1}))},se=(i,c)=>{Y||(Y=!0,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_CLICK",x:i,y:c}).then(x=>{Y=!1,x?.ok||(F=!1,E.classList.remove("on"),M.textContent=x?.message?"CDP detached":"CDP error",pe())}).catch(()=>{Y=!1,F=!1,E.classList.remove("on"),M.textContent="CDP error",pe()}))};let we=performance.now();const z=i=>{const c=i-we;we=i;const x=performance.now(),R=c>28?1.5:4;if(f.filter(k=>k.active).length>0){const k=J(!0),P=F?1:8;let _=!1;for(let q=0;q<P&&!_;q++){let ee=!1;for(let ie=0;ie<f.length;ie++){const H=f[(ae+ie)%f.length];if(!H.active)continue;const ne=1e3/ge(H,k);if(H.nextAt===0&&(H.nextAt=i),!(H.nextAt>i)){if(F&&Y){_=!0;break}if(!F&&performance.now()-x>=R){H.nextAt=i+ne,_=!0;break}if(F?se(H.x,H.y):ue(H.x,H.y),H.totalClicks+=1,H.nextAt+=ne,i-H.nextAt>200&&(H.nextAt=i+ne),ee=!0,F){ae=(ae+ie+1)%f.length,_=!0;break}}}if(!ee)break}!F&&f.length>0&&(ae=(ae+1)%f.length)}Z=requestAnimationFrame(z)};Z=requestAnimationFrame(z);const Le=i=>{const c=document.createElement("div");return c.className="marker",c.textContent=String(i.id),c.style.left=`${i.x}px`,c.style.top=`${i.y}px`,c.addEventListener("mousedown",x=>{x.preventDefault(),x.stopPropagation();const R=k=>{i.x=Math.round(Math.min(Math.max(4,k.clientX),window.innerWidth-4)),i.y=Math.round(Math.min(Math.max(4,k.clientY),window.innerHeight-4)),c.style.left=`${i.x}px`,c.style.top=`${i.y}px`},s=()=>{window.removeEventListener("mousemove",R),window.removeEventListener("mouseup",s),j()};window.addEventListener("mousemove",R),window.addEventListener("mouseup",s)}),S.appendChild(c),c};function j(){for(const s of f)s.markerEl.classList.toggle("running",s.active);const i=f.some(s=>s.active);if(O.textContent=i?"Stop All":"Start All",O.classList.toggle("stop",i),f.length===0){C.textContent="0",$.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}const c=J(i),R=(i?f.filter(s=>s.active):f).reduce((s,k)=>s+ge(k,c),0);C.textContent=String(R),$.innerHTML="";for(const s of f){const k=f.reduce((te,ne)=>ne.id!==s.id&&!ne.most?te+ne.cps:te,0),P=Math.max(1,r-k),_=document.createElement("div");_.className="row",_.innerHTML=`
        <div class="row-top">
          <span><b>#${s.id}</b> <span class="coord">(${s.x}, ${s.y})</span></span>
          ${s.most?`<span class="most-note">Most (~${c}/s)</span>`:`<span class="coord">${s.cps}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${P}" value="${s.most?c:s.cps}" ${s.most?"disabled":""} />
          <button type="button" class="most-btn ${s.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${s.active?"run":""}">${s.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const q=_.querySelector(".cps-input"),ee=_.querySelector(".most-btn"),ie=_.querySelectorAll(".mini-btn")[0],H=_.querySelector(".del");q.addEventListener("change",()=>{const te=Number(q.value)||1;s.cps=Math.min(P,Math.max(1,Math.round(te))),j()}),ee.addEventListener("click",()=>{s.most=!s.most,j()}),ie.addEventListener("click",()=>{s.active=!s.active,s.nextAt=0,j()}),H.addEventListener("click",()=>{s.markerEl.remove(),f=f.filter(te=>te.id!==s.id),j()}),$.appendChild(_)}}N.addEventListener("mousedown",i=>{if(i.target.closest("button"))return;i.preventDefault();const c=g.getBoundingClientRect();g.style.right="auto",g.style.bottom="auto",g.style.left=`${c.left}px`,g.style.top=`${c.top}px`;const x=i.clientX-c.left,R=i.clientY-c.top,s=P=>{const _=Math.min(Math.max(8,P.clientX-x),window.innerWidth-c.width-8),q=Math.min(Math.max(8,P.clientY-R),window.innerHeight-c.height-8);g.style.left=`${_}px`,g.style.top=`${q}px`},k=()=>{window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",k)};window.addEventListener("mousemove",s),window.addEventListener("mouseup",k)}),A.addEventListener("click",()=>{I.classList.add("active")}),I.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),I.classList.remove("active");const c={id:G++,x:Math.round(i.clientX),y:Math.round(i.clientY),cps:Math.min(10,r),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};c.markerEl=Le(c),f.push(c),j()}),E.addEventListener("click",()=>{if(F){F=!1,E.classList.remove("on"),M.textContent="Esc: Stop",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{});return}M.textContent="Attaching CDP...",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_ATTACH"}).then(i=>{if(!i?.ok){F=!1,E.classList.remove("on"),M.textContent="CDP failed";return}F=!0,E.classList.add("on"),M.textContent="CDP Trusted"}).catch(()=>{F=!1,E.classList.remove("on"),M.textContent="CDP failed"})}),O.addEventListener("click",()=>{const i=f.some(c=>c.active);for(const c of f)c.active=!i,c.nextAt=0;j()});const he=i=>{if(i.key==="Escape"){if(I.classList.contains("active")){I.classList.remove("active");return}f.some(c=>c.active)&&pe()}};window.addEventListener("keydown",he,!0);const be=()=>{cancelAnimationFrame(Z),window.removeEventListener("keydown",he,!0),F&&(F=!1,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{}))};a.__cleanup=be,U.addEventListener("click",()=>{be(),a.remove()}),j()}function Ze(){const e="super-god-search-host",t="super-god-search-hl-style",n="sg-hl",r="sg-hl-content",a="sg-hl-active",b=document.getElementById(e);if(b){b.__cleanup?.(),b.remove();return}const S=[{hex:"#a5f3fc",bg:"rgba(165, 243, 252, 0.45)",border:"rgba(6, 182, 212, 0.55)",shadow:"0 1px 4px rgba(6, 182, 212, 0.28)"},{hex:"#fbcfe8",bg:"rgba(251, 207, 232, 0.48)",border:"rgba(236, 72, 153, 0.50)",shadow:"0 1px 4px rgba(236, 72, 153, 0.25)"},{hex:"#bbf7d0",bg:"rgba(187, 247, 208, 0.48)",border:"rgba(34, 197, 94, 0.50)",shadow:"0 1px 4px rgba(34, 197, 94, 0.25)"},{hex:"#ddd6fe",bg:"rgba(221, 214, 254, 0.50)",border:"rgba(139, 92, 246, 0.50)",shadow:"0 1px 4px rgba(139, 92, 246, 0.25)"},{hex:"#fed7aa",bg:"rgba(254, 215, 170, 0.50)",border:"rgba(249, 115, 22, 0.50)",shadow:"0 1px 4px rgba(249, 115, 22, 0.25)"},{hex:"#bfdbfe",bg:"rgba(191, 219, 254, 0.50)",border:"rgba(59, 130, 246, 0.50)",shadow:"0 1px 4px rgba(59, 130, 246, 0.25)"},{hex:"#fecdd3",bg:"rgba(254, 205, 211, 0.48)",border:"rgba(244, 63, 94, 0.50)",shadow:"0 1px 4px rgba(244, 63, 94, 0.25)"}],I={hex:"#fef08a",bg:"rgba(254, 240, 138, 0.48)",border:"rgba(234, 179, 8, 0.60)",shadow:"0 1px 5px rgba(234, 179, 8, 0.30)"},g=(o,d,v)=>{const l=d/100,p=v/100,u=y=>(y+o/30)%12,w=l*Math.min(p,1-p),m=y=>p-w*Math.max(-1,Math.min(u(y)-3,9-u(y),1));return[Math.round(255*m(0)),Math.round(255*m(8)),Math.round(255*m(4))]},N=(o,d,v)=>`#${[o,d,v].map(l=>l.toString(16).padStart(2,"0")).join("")}`,C=o=>{const d=o.replace("#","");return[parseInt(d.slice(0,2),16),parseInt(d.slice(2,4),16),parseInt(d.slice(4,6),16)]},$=o=>{const d=new Set(o.map(l=>l.swatch.hex.toLowerCase()));for(const l of S)if(!d.has(l.hex.toLowerCase()))return l;const v=o.map(l=>C(l.swatch.hex));for(let l=0;l<60;l++){const p=Math.floor(Math.random()*360),u=68+Math.floor(Math.random()*22),w=76+Math.floor(Math.random()*12),[m,y,T]=g(p,u,w),W=N(m,y,T);if(d.has(W))continue;if(!v.some(([K,D,X])=>Math.hypot(m-K,y-D,T-X)<32)||l>=45)return{hex:W,bg:`rgba(${m}, ${y}, ${T}, 0.48)`,border:`rgba(${Math.max(0,m-60)}, ${Math.max(0,y-60)}, ${Math.max(0,T-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,m-60)}, ${Math.max(0,y-60)}, ${Math.max(0,T-60)}, 0.28)`}}for(let l=0;l<360;l++){const[p,u,w]=g(l*37%360,75,82),m=N(p,u,w);if(!d.has(m))return{hex:m,bg:`rgba(${p}, ${u}, ${w}, 0.48)`,border:`rgba(${Math.max(0,p-60)}, ${Math.max(0,u-60)}, ${Math.max(0,w-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,p-60)}, ${Math.max(0,u-60)}, ${Math.max(0,w-60)}, 0.28)`}}return{hex:"#e2e8f0",bg:"rgba(226, 232, 240, 0.48)",border:"rgba(148, 163, 184, 0.55)",shadow:"0 1px 4px rgba(100, 116, 139, 0.25)"}};let A=1,U=!1,O=!1,E=!1;const M=[];let f=[],G=-1,Z=null,F=!1,Y=document.getElementById(t);Y||(Y=document.createElement("style"),Y.id=t,Y.textContent=`
      ${n} {
        display: inline !important;
        position: relative !important;
        isolation: isolate !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        background: transparent !important;
        font: inherit !important;
        color: inherit !important;
        line-height: inherit !important;
        letter-spacing: inherit !important;
      }
      ${r} {
        position: absolute !important;
        inset: -1px -2px !important;
        border-radius: 4px !important;
        pointer-events: none !important;
        box-sizing: border-box !important;
        z-index: -1 !important;
      }
      ${n}.sg-seg-first > ${r} {
        right: 0 !important;
        border-right: none !important;
        border-top-right-radius: 0 !important;
        border-bottom-right-radius: 0 !important;
        clip-path: inset(-10px 0 -10px -10px) !important;
      }
      ${n}.sg-seg-mid > ${r} {
        left: 0 !important;
        right: 0 !important;
        border-left: none !important;
        border-right: none !important;
        border-radius: 0 !important;
        clip-path: inset(-10px 0 -10px 0) !important;
      }
      ${n}.sg-seg-last > ${r} {
        left: 0 !important;
        border-left: none !important;
        border-top-left-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
        clip-path: inset(-10px -10px -10px 0) !important;
      }
      ${n}.${a} > ${r} {
        background: rgba(250, 204, 21, 0.65) !important;
        border-color: rgba(234, 179, 8, 0.95) !important;
        border-width: 1.5px !important;
        box-shadow: 0 2px 8px rgba(234, 179, 8, 0.45) !important;
      }
    `,(document.head||document.documentElement).appendChild(Y));const ae=()=>{const o=document.querySelectorAll(n),d=new Set;for(let v=0;v<o.length;v++){const l=o[v],p=l.parentNode;if(!p)continue;const u=l.querySelectorAll(r);for(let w=0;w<u.length;w++)u[w].remove();for(;l.firstChild;)p.insertBefore(l.firstChild,l);p.removeChild(l),d.add(p)}for(const v of d)v.normalize();f=[]},J=document.createElement("div");J.id=e,J.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const ge=J.attachShadow({mode:"open"}),pe=document.createElement("style");pe.textContent=`
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; }
    .panel {
      position: fixed; top: 18px; right: 18px; width: 330px; z-index: 10;
      background: #0b0f19; color: #f1f5f9; border: 1px solid rgba(255,255,255,0.14);
      border-radius: 12px; box-shadow: 0 18px 45px rgba(0,0,0,0.65);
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
    .badge {
      font-size: 10px; color: #fde047; background: rgba(250,204,21,0.12);
      border: 1px solid rgba(250,204,21,0.35); border-radius: 4px; padding: 1px 6px;
      font-variant-numeric: tabular-nums;
    }
    .badge.empty { color: #64748b; background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); }
    .badge.err { color: #fb7185; background: rgba(244,63,94,0.12); border-color: rgba(244,63,94,0.35); }
    .h-actions { display: flex; align-items: center; gap: 4px; }
    .icon-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: #e2e8f0; border-radius: 6px; width: 24px; height: 24px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 13px; line-height: 1;
    }
    .icon-btn:hover { border-color: rgba(0,243,255,0.5); color: #00f3ff; }
    .icon-btn.close:hover { border-color: rgba(244,63,94,0.5); color: #fb7185; }
    .search-bar {
      padding: 8px; display: flex; flex-direction: column; gap: 6px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .input-row { display: flex; align-items: center; gap: 5px; }
    .search-input {
      flex: 1; min-width: 0; background: #111827; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.14); border-radius: 7px;
      padding: 6px 8px; font-size: 12px; outline: none; user-select: text;
    }
    .search-input:focus { border-color: rgba(0,243,255,0.6); }
    .search-input::placeholder { color: #64748b; }
    .add-btn {
      border: 1px solid rgba(0,243,255,0.4); background: rgba(0,243,255,0.12);
      color: #00f3ff; border-radius: 7px; padding: 6px 9px;
      font-size: 11px; font-weight: 600; cursor: pointer; white-space: nowrap;
    }
    .add-btn:hover { background: rgba(0,243,255,0.22); }
    .ctrl-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .toggles { display: flex; align-items: center; gap: 4px; }
    .opt-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);
      color: #94a3b8; border-radius: 5px; padding: 3px 7px;
      font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .opt-btn:hover { color: #e2e8f0; border-color: rgba(255,255,255,0.25); }
    .opt-btn.on {
      border-color: rgba(0,243,255,0.55); background: rgba(0,243,255,0.14); color: #00f3ff;
    }
    .nav-btns { display: flex; align-items: center; gap: 4px; }
    .nav-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: #cbd5e1; border-radius: 5px; width: 24px; height: 22px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 10px;
    }
    .nav-btn:hover:not(:disabled) { border-color: rgba(0,243,255,0.5); color: #00f3ff; }
    .nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .terms-body {
      max-height: 190px; overflow-y: auto; padding: 8px;
      display: flex; flex-direction: column; gap: 5px;
    }
    .empty-state {
      border: 1px dashed rgba(255,255,255,0.1); border-radius: 8px;
      padding: 10px; text-align: center; font-size: 11px; color: #64748b;
    }
    .term-row {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      background: #111827; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 7px; padding: 5px 8px; font-size: 11px;
    }
    .term-row.muted { opacity: 0.45; }
    .term-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
    .dot {
      width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; cursor: pointer;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.22);
    }
    .term-text {
      color: #f1f5f9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      user-select: text;
    }
    .term-right { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
    .term-count {
      font-size: 10px; color: #94a3b8; background: rgba(255,255,255,0.06);
      border-radius: 4px; padding: 1px 5px; font-variant-numeric: tabular-nums;
    }
    .rm-btn {
      border: none; background: transparent; color: #64748b; cursor: pointer;
      font-size: 13px; line-height: 1; padding: 0 2px;
    }
    .rm-btn:hover { color: #fb7185; }
    .footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 6px 10px; background: #0f172a; border-top: 1px solid rgba(255,255,255,0.08);
      font-size: 10px; color: #64748b;
    }
    .clear-all {
      border: none; background: transparent; color: #94a3b8;
      cursor: pointer; font-size: 10px; padding: 0;
    }
    .clear-all:hover { color: #fb7185; }
  `;const L=document.createElement("div");L.className="panel",L.innerHTML=`
    <div class="header">
      <div class="title-wrap">
        <span class="title">Search Screen</span>
        <span class="badge empty" data-role="counter">0 / 0</span>
      </div>
      <div class="h-actions">
        <button class="icon-btn close" title="Close (Esc)" data-role="close">×</button>
      </div>
    </div>
    <div class="search-bar">
      <div class="input-row">
        <input class="search-input" type="text" placeholder="Type text & press Enter to add..." data-role="input" />
        <button class="add-btn" data-role="add" title="Add search term">+ Add</button>
      </div>
      <div class="ctrl-row">
        <div class="toggles">
          <button class="opt-btn" data-role="case" title="Case Sensitive (Aa)">Aa</button>
          <button class="opt-btn" data-role="word" title="Whole Word">W</button>
          <button class="opt-btn" data-role="regex" title="Regular Expression">.*</button>
        </div>
        <div class="nav-btns">
          <button class="nav-btn" data-role="prev" title="Previous match (Shift+Enter)" disabled>▲</button>
          <button class="nav-btn" data-role="next" title="Next match (Enter)" disabled>▼</button>
        </div>
      </div>
    </div>
    <div class="terms-body" data-role="terms"></div>
    <div class="footer">
      <span>Enter: add/next · Esc: close</span>
      <button class="clear-all" data-role="clear">Clear all</button>
    </div>
  `,ge.appendChild(pe),ge.appendChild(L),document.documentElement.appendChild(J);const ue=L.querySelector(".header"),se=L.querySelector('[data-role="counter"]'),we=L.querySelector('[data-role="close"]'),z=L.querySelector('[data-role="input"]'),Le=L.querySelector('[data-role="add"]'),j=L.querySelector('[data-role="case"]'),he=L.querySelector('[data-role="word"]'),be=L.querySelector('[data-role="regex"]'),i=L.querySelector('[data-role="prev"]'),c=L.querySelector('[data-role="next"]'),x=L.querySelector('[data-role="terms"]'),R=L.querySelector('[data-role="clear"]');L.addEventListener("keydown",o=>{o.key!=="Escape"&&o.stopPropagation()});let s=!1,k=0,P=0;ue.addEventListener("pointerdown",o=>{if(o.target.closest("button"))return;s=!0;const d=L.getBoundingClientRect();L.style.left=`${d.left}px`,L.style.top=`${d.top}px`,L.style.right="auto",k=o.clientX-d.left,P=o.clientY-d.top,ue.setPointerCapture(o.pointerId)}),ue.addEventListener("pointermove",o=>{if(!s)return;const d=Math.max(8,Math.min(window.innerWidth-L.offsetWidth-8,o.clientX-k)),v=Math.max(8,Math.min(window.innerHeight-L.offsetHeight-8,o.clientY-P));L.style.left=`${d}px`,L.style.top=`${v}px`}),ue.addEventListener("pointerup",()=>{s=!1});const _=o=>o.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,"").replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\t\r\n ]+/g," "),q=o=>o===32||o===9||o===10||o===13||o===160||o===5760||o>=8192&&o<=8202||o===8239||o===8287||o===12288,ee=o=>o===8203||o===8204||o===8205||o===65279||o===173,ie=o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),H=o=>{if(!o)return null;try{const d=E?o:_(o);let v=E?d:ie(d);O&&(v=`\\b(?:${v})\\b`);const l=U?"g":"gi";return new RegExp(v,l)}catch{return F=!0,null}},te=new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","INPUT","SELECT","SVG"]),ne=new Set(["inline","inline-block","inline-flex","inline-grid","contents"]),Ye=()=>{const o=document.body;if(!o)return[];const d=new Map,v=K=>{const D=d.get(K);if(D!==void 0)return D;const X=getComputedStyle(K).display,V=!ne.has(X);return d.set(K,V),V},l=[];let p=null,u=[],w=[],m=[],y=!1;const T=()=>{u.length>0&&(l.push({text:u.join(""),nodes:w,offsets:m}),u=[],w=[],m=[]),y=!1},W=K=>{let D=K;for(;D&&D!==o;){if(v(D))return D;D=D.parentElement}return o},oe=document.createTreeWalker(o,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(K){if(K.nodeType===Node.ELEMENT_NODE){const B=K;if(B.id===e||B.tagName.toLowerCase()===r||te.has(B.tagName))return NodeFilter.FILTER_REJECT;const Q=B.checkVisibility;return typeof Q=="function"&&!Q.call(B)?NodeFilter.FILTER_REJECT:((B.tagName==="BR"||B.tagName==="HR")&&T(),NodeFilter.FILTER_SKIP)}const D=K,X=D.nodeValue;if(!X)return NodeFilter.FILTER_REJECT;const V=D.parentElement;if(!V||V.closest(`#${e}, ${r}`))return NodeFilter.FILTER_REJECT;const ve=W(V);ve!==p&&(T(),p=ve);for(let B=0;B<X.length;B++){const Q=X.charCodeAt(B);ee(Q)||(q(Q)?y||(u.push(" "),w.push(D),m.push(B),y=!0):(u.push(X[B]),w.push(D),m.push(B),y=!1))}return NodeFilter.FILTER_ACCEPT}});for(;oe.nextNode(););return T(),l},je=(o,d,v,l)=>{o.splitText(v);const p=o.splitText(d),u=document.createElement(n),w=document.createElement(r);return w.style.background=l.bg,w.style.border=`1px solid ${l.border}`,w.style.boxShadow=l.shadow,p.parentNode?.insertBefore(u,p),u.appendChild(p),u.appendChild(w),u},$e=o=>{for(let d=0;d<f.length;d++){const v=d===G;for(const l of f[d].els)l.classList.toggle(a,v)}o&&G>=0&&G<f.length&&f[G].els[0]?.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),F?(se.textContent="Invalid regex",se.className="badge err"):f.length===0?(se.textContent="0 / 0",se.className="badge empty"):(se.textContent=`${G+1} / ${f.length}`,se.className="badge"),i.disabled=f.length===0,c.disabled=f.length===0},ce=(o=!1)=>{ae(),F=!1;for(const p of M)p.count=0;const d=z.value.trim(),v=M.some(p=>U?p.text===d:p.text.toLowerCase()===d.toLowerCase()),l=[];for(const p of M){if(!p.enabled)continue;const u=H(p.text);u&&l.push({id:p.id,regex:u,swatch:p.swatch,term:p})}if(d&&!v){const p=H(d);p&&l.push({id:-1,regex:p,swatch:I})}if(l.length>0){let p=0;for(const u of l){if(p>=5e3)break;const w=Ye(),m=new Map;for(const y of w){if(p>=5e3)break;u.regex.lastIndex=0;let T;for(;(T=u.regex.exec(y.text))!==null;){if(T[0].length===0){u.regex.lastIndex++;continue}const W=T.index,oe=T.index+T[0].length-1,K={els:[],orderNode:y.nodes[W]};let D=W;for(;D<=oe;){const X=y.nodes[D];let V=D;for(;V+1<=oe&&y.nodes[V+1]===X;)V++;const ve=y.offsets[D],B=y.offsets[V]+1;let Q=m.get(X);Q||(Q=[],m.set(X,Q)),Q.push({node:X,start:ve,end:B,swatch:u.swatch,group:K}),D=V+1}if(f.push(K),u.term&&u.term.count++,p++,p>=5e3)break}}for(const[y,T]of m.entries()){T.sort((W,oe)=>oe.start-W.start);for(const W of T){const oe=je(y,W.start,W.end,W.swatch);W.group.els.unshift(oe)}}}for(const u of f){const w=u.els.length;if(w>1){u.els.sort((m,y)=>{if(m===y)return 0;const T=m.compareDocumentPosition(y);return T&Node.DOCUMENT_POSITION_FOLLOWING?-1:T&Node.DOCUMENT_POSITION_PRECEDING?1:0});for(let m=0;m<w;m++)m===0?u.els[m].classList.add("sg-seg-first"):m===w-1?u.els[m].classList.add("sg-seg-last"):u.els[m].classList.add("sg-seg-mid")}}l.length>1&&f.length>1&&f.sort((u,w)=>{const m=u.els[0],y=w.els[0];if(!m||!y||m===y)return 0;const T=m.compareDocumentPosition(y);return T&Node.DOCUMENT_POSITION_FOLLOWING?-1:T&Node.DOCUMENT_POSITION_PRECEDING?1:0})}f.length===0?G=-1:(!o||G<0||G>=f.length)&&(G=0),De(),$e(!1)},De=()=>{if(x.innerHTML="",M.length===0){const o=document.createElement("div");o.className="empty-state",o.textContent="Add multiple keywords above to highlight them together.",x.appendChild(o);return}for(const o of M){const d=document.createElement("div");d.className=`term-row${o.enabled?"":" muted"}`;const v=document.createElement("div");v.className="term-left";const l=document.createElement("span");l.className="dot",l.style.background=o.swatch.hex,l.title=o.enabled?"Click to mute term":"Click to enable term",l.addEventListener("click",()=>{o.enabled=!o.enabled,ce()});const p=document.createElement("span");p.className="term-text",p.textContent=o.text,p.title=o.text,v.appendChild(l),v.appendChild(p);const u=document.createElement("div");u.className="term-right";const w=document.createElement("span");w.className="term-count",w.textContent=String(o.count);const m=document.createElement("button");m.className="rm-btn",m.textContent="×",m.title="Remove term",m.addEventListener("click",()=>{const y=M.findIndex(T=>T.id===o.id);y>=0&&(M.splice(y,1),ce())}),u.appendChild(w),u.appendChild(m),d.appendChild(v),d.appendChild(u),x.appendChild(d)}},Pe=o=>{const d=o.trim();if(!d)return;M.some(l=>U?l.text===d:l.text.toLowerCase()===d.toLowerCase())||M.push({id:A++,text:d,swatch:$(M),enabled:!0,count:0}),z.value="",ce()},ye=o=>{f.length!==0&&(G=(G+o+f.length)%f.length,$e(!0))};Le.addEventListener("click",()=>{Pe(z.value),z.focus()}),z.addEventListener("input",()=>{Z!==null&&window.clearTimeout(Z),Z=window.setTimeout(()=>ce(),120)}),z.addEventListener("keydown",o=>{if(o.key==="Enter"){if(o.preventDefault(),o.shiftKey){ye(-1);return}z.value.trim()?Pe(z.value):ye(1)}}),j.addEventListener("click",()=>{U=!U,j.classList.toggle("on",U),ce()}),he.addEventListener("click",()=>{O=!O,he.classList.toggle("on",O),ce()}),be.addEventListener("click",()=>{E=!E,be.classList.toggle("on",E),ce()}),i.addEventListener("click",()=>ye(-1)),c.addEventListener("click",()=>ye(1)),R.addEventListener("click",()=>{M.length=0,z.value="",ce(),z.focus()});const Oe=o=>{o.key==="Escape"&&(ke(),J.remove())};window.addEventListener("keydown",Oe,!0);const ke=()=>{Z!==null&&window.clearTimeout(Z),window.removeEventListener("keydown",Oe,!0),ae(),Y?.remove()};J.__cleanup=ke,we.addEventListener("click",()=>{ke(),J.remove()}),De(),window.setTimeout(()=>z.focus(),30)}const me=new Set;chrome.debugger.onDetach.addListener(e=>{e.tabId!=null&&me.delete(e.tabId)});chrome.tabs.onRemoved.addListener(e=>{me.delete(e)});async function Be(e){me.has(e)||(await chrome.debugger.attach({tabId:e},"1.3"),me.add(e))}async function ze(e){if(me.has(e)){me.delete(e);try{await chrome.debugger.detach({tabId:e})}catch{}}}async function qe(e,t,n){await Be(e);const r={tabId:e};await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mouseMoved",x:t,y:n,button:"none",buttons:0}),await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mousePressed",x:t,y:n,button:"left",buttons:1,clickCount:1}),await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mouseReleased",x:t,y:n,button:"left",buttons:0,clickCount:1})}function et(){const e="super-god-ocr-capture-host",t=document.getElementById(e);if(t){t.remove();return}const n=document.createElement("div");n.id=e,n.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;";const r=n.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=`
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
  `,r.appendChild(a);const h=document.createElement("div");h.className="overlay";const b=document.createElement("div");b.className="banner",b.textContent="Drag to select text region for OCR (Esc to cancel)";const S=document.createElement("div");S.className="selection",r.appendChild(h),r.appendChild(S),r.appendChild(b),(document.body||document.documentElement).appendChild(n);let I=0,g=0,N=!1;const C=()=>{window.removeEventListener("keydown",$,!0),n.remove()},$=A=>{A.key==="Escape"&&(A.preventDefault(),C())};window.addEventListener("keydown",$,!0),h.addEventListener("mousedown",A=>{A.preventDefault(),N=!0,I=A.clientX,g=A.clientY,S.style.display="block",S.style.left=`${I}px`,S.style.top=`${g}px`,S.style.width="0px",S.style.height="0px"}),h.addEventListener("mousemove",A=>{if(!N)return;const U=Math.min(I,A.clientX),O=Math.min(g,A.clientY),E=Math.abs(A.clientX-I),M=Math.abs(A.clientY-g);S.style.left=`${U}px`,S.style.top=`${O}px`,S.style.width=`${E}px`,S.style.height=`${M}px`}),h.addEventListener("mouseup",A=>{if(!N)return;N=!1;const U=Math.min(I,A.clientX),O=Math.min(g,A.clientY),E=Math.abs(A.clientX-I),M=Math.abs(A.clientY-g);C(),!(E<8||M<8)&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{chrome.runtime.sendMessage({type:"OCR_CAPTURE_REGION",rect:{x:U,y:O,width:E,height:M,dpr:window.devicePixelRatio||1}})})})})}const re="autoLogin:activeFlows",Fe="autoLogin:cooldowns",tt=9e4,nt=20;function ot(e){return e.some(n=>n.id===Me.id||n.urlPattern.includes("login.microsoftonline.com"))?e.map(n=>n.id===Me.id&&n.skipIfPasswordVisible===void 0?{...n,skipIfPasswordVisible:!0}:n):[...e,Me]}async function We(){try{const t=(await chrome.storage.local.get(Re))[Re];return t?{enabled:t.enabled??le.enabled,accountDomains:Array.isArray(t.accountDomains)&&t.accountDomains.length>0?t.accountDomains:le.accountDomains,cooldownMs:typeof t.cooldownMs=="number"?t.cooldownMs:le.cooldownMs,maxWaitMs:typeof t.maxWaitMs=="number"?t.maxWaitMs:le.maxWaitMs,rules:Array.isArray(t.rules)?ot(t.rules):le.rules}:le}catch{return le}}async function de(e){try{const t=await chrome.storage.local.get(Ee),n=Array.isArray(t[Ee])?t[Ee]:[],r=[e,...n].slice(0,nt);await chrome.storage.local.set({[Ee]:r})}catch{}}async function fe(e){try{return(await chrome.storage.session.get(e))[e]??{}}catch{return{}}}async function xe(e,t){try{await chrome.storage.session.set({[e]:t})}catch{}}async function Ke(e,t,n,r,a){const h={type:"AUTO_LOGIN_PROBE",textPatterns:t,customSelector:n,skipIfPasswordVisible:r,fields:a};try{const b=await chrome.tabs.sendMessage(e,h,{frameId:0});if(b)return b}catch{await chrome.scripting.executeScript({target:{tabId:e,frameIds:[0]},files:["autoLoginContent.js"]});const b=await chrome.tabs.sendMessage(e,h,{frameId:0});if(b)return b}return{found:!1}}async function rt(e,t,n,r,a,h,b){const I=Date.now()+Math.max(1e3,b);for(;;){try{const N=await chrome.tabs.get(e);if(!N.url||!/^https?:\/\//i.test(N.url)||!Ce(N.url,t.urlPattern))return{found:!1,stop:!0,reason:"Tab navigated away from rule URL"}}catch{return{found:!1,stop:!0,reason:"Tab closed"}}const g=await Ke(e,n,r,a,h);if(g.found||g.stop)return g;if(Date.now()>=I)return{found:!1,reason:`Target not found within ${Math.round(b/1e3)}s`};await new Promise(N=>setTimeout(N,500))}}async function He(e,t,n){try{return await qe(e,t,n),"cdp"}catch{return await chrome.tabs.sendMessage(e,{type:"AUTO_LOGIN_DOM_CLICK",x:t,y:n},{frameId:0}),"dom"}finally{await ze(e)}}async function at(e,t){const n=await fe(re),r=String(e),a=n[r];if(!a||a.expiresAt<Date.now()||a.postLoginHandled||!a.postLoginRedirectUrl?.trim())return!1;const h=a.postLoginRedirectUrl.trim();if(t===h)return!1;const b=a.postLoginLandedPattern?.trim();return(b?Ce(t,b):!1)?(n[r]={...a,postLoginHandled:!0},await xe(re,n),await chrome.tabs.update(e,{url:h}),await de({timestamp:Date.now(),ruleName:a.rootRuleName,step:"post-login-redirect",detail:`Redirected to ${h}`}),!0):!1}async function Ge(e,t,n,r,a){const h=await fe(re),b=String(e),S=h[b],I=!!(S&&S.expiresAt>Date.now());if(n.onlyWhenChained){if(!a&&(!I||S.handledChainedRuleIds.includes(n.id)))return!1}else{const N=Date.now(),C=await fe(Fe),$=`${e}:${n.id}`,A=C[$]??0;if(!a&&N-A<r.cooldownMs)return!1;C[$]=N,await xe(Fe,C)}const g=n.textPatterns.length>0?n.textPatterns:n.onlyWhenChained?r.accountDomains:Ve;try{const N=(n.fields??[]).filter($=>$.match.trim().length>0),C=await rt(e,n,g,n.customSelector??"",!!n.skipIfPasswordVisible,N,r.maxWaitMs);if(C.found&&typeof C.x=="number"&&typeof C.y=="number"){const $=await fe(re);n.onlyWhenChained&&$[b]?$[b]={...$[b],handledChainedRuleIds:[...$[b].handledChainedRuleIds,n.id]}:$[b]={rootRuleId:n.id,rootRuleName:n.name,postLoginLandedPattern:n.postLoginLandedPattern,postLoginRedirectUrl:n.postLoginRedirectUrl,expiresAt:Date.now()+tt,handledChainedRuleIds:[],postLoginHandled:!1},await xe(re,$),C.filledLabels&&C.filledLabels.length>0&&(await de({timestamp:Date.now(),ruleName:n.name,step:"fields-filled",detail:`Filled: ${C.filledLabels.join(", ")}`}),await new Promise(O=>setTimeout(O,350)));const A=await He(e,C.x,C.y);await de({timestamp:Date.now(),ruleName:n.name,step:"rule-clicked",detail:`${A==="cdp"?"CDP":"DOM"} clicked "${C.label??g[0]??"target"}" at (${C.x}, ${C.y})`});const U=Date.now()+Math.min(r.maxWaitMs,1e4);for(;Date.now()<U;){await new Promise(f=>setTimeout(f,800));let O;try{O=await chrome.tabs.get(e)}catch{break}if(O.url!==t||O.status==="loading")break;const E=await Ke(e,g,n.customSelector??"",!!n.skipIfPasswordVisible,N);if(!E.found||typeof E.x!="number"||typeof E.y!="number")break;const M=await He(e,E.x,E.y);await de({timestamp:Date.now(),ruleName:n.name,step:"rule-clicked",detail:`Retry ${M==="cdp"?"CDP":"DOM"} clicked "${E.label??g[0]??"target"}" at (${E.x}, ${E.y})`})}return!0}return await de({timestamp:Date.now(),ruleName:n.name,step:"skipped",detail:C.reason??`No match for "${g.join(", ")}" on ${t}`}),!1}catch(N){let C="";try{const $=await chrome.tabs.get(e),U=(await chrome.webNavigation.getAllFrames({tabId:e}).catch(()=>[])??[]).map(E=>`f${E.frameId}:${E.url.slice(0,45)}`),O=U.length>0?` | frames=[${U.join(", ")}]`:"";C=` (tab ${e}: ${$.url??"unknown"}${O})`}catch{C=` (tab ${e})`}return await de({timestamp:Date.now(),ruleName:n.name,step:"error",detail:`${N instanceof Error?N.message:"Missing host permission or script error"}${C}`}),!1}}async function st(e,t,n=!1){const r=await We();if(!r.enabled)return{ok:!1,message:"Auto Login is paused"};const a=r.rules.find(h=>h.enabled&&Ce(t,h.urlPattern));return a?(await Ge(e,t,a,r,n),{ok:!0,message:`Ran rule: ${a.name}`}):(n&&await de({timestamp:Date.now(),ruleName:"Manual Test",step:"skipped",detail:`No enabled rule matched: ${t}`}),{ok:!1,message:"Current URL does not match any enabled rule"})}function Ue(e,t){!t||!/^https?:\/\//i.test(t)||(async()=>{const n=await We();if(!(!n.enabled||await at(e,t))){for(const a of n.rules)if(!(!a.enabled||!Ce(t,a.urlPattern))){await Ge(e,t,a,n,!1);break}}})()}function it(){chrome.webNavigation.onDOMContentLoaded.addListener(e=>{e.frameId===0&&Ue(e.tabId,e.url)}),chrome.webNavigation.onHistoryStateUpdated.addListener(e=>{e.frameId===0&&Ue(e.tabId,e.url)}),chrome.tabs.onCreated.addListener(e=>{e.id==null||e.openerTabId==null||(async()=>{const t=await fe(re),n=t[String(e.openerTabId)];!n||n.expiresAt<Date.now()||(t[String(e.id)]={...n},await xe(re,t))})()}),chrome.tabs.onRemoved.addListener(e=>{(async()=>{const t=await fe(re);t[String(e)]&&(delete t[String(e)],await xe(re,t))})()})}const Ae="feat:settings:config",ct=500,lt=460;async function Te(e,t,n){const a=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(h=>h.active);return a?.id?!a.url||/^(chrome|edge|about|chrome-extension):/i.test(a.url)?{ok:!1,message:`${t} cannot run on browser internal pages`}:(await chrome.scripting.executeScript({target:{tabId:a.id},func:e}),{ok:!0,message:n}):{ok:!1,message:"No active browser tab found"}}const dt={"sort-tabs":async()=>{const{sortedCount:e,windowCount:t}=await Je();return{ok:!0,message:`Sorted ${e} tab(s) across ${t} window(s)`}},"auto-click":()=>Te(Qe,"Auto Click","Auto Click menu toggled"),"search-screen":()=>Te(Ze,"Search Screen","Search Screen menu toggled"),"ocr-capture-start":()=>Te(et,"Screen scan","Select a region on screen"),"auto-login-test":async()=>{const t=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(n=>n.active);return!t?.id||!t.url||!/^https?:\/\//i.test(t.url)?{ok:!1,message:"Active tab is not an HTTP/HTTPS page"}:await st(t.id,t.url,!0)},"auto-login-pick-start":async()=>{const t=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(n=>n.active);if(!t?.id||!t.url||!/^https?:\/\//i.test(t.url))return{ok:!1,message:"Active tab is not an HTTP/HTTPS page"};try{await chrome.tabs.sendMessage(t.id,{type:"AUTO_LOGIN_START_PICKER"},{frameId:0})}catch{await chrome.scripting.executeScript({target:{tabId:t.id,frameIds:[0]},files:["autoLoginContent.js"]}),await chrome.tabs.sendMessage(t.id,{type:"AUTO_LOGIN_START_PICKER"},{frameId:0})}return{ok:!0,message:"Click target button on screen (Esc to cancel)"}}};async function Xe(){const e=await chrome.windows.getCurrent(),t=ct+16,n=lt+36,r=Math.round((e.left??0)+((e.width??1200)-t)/2),a=Math.round((e.top??0)+((e.height??800)-n)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:t,height:n,left:r,top:a,focused:!0})}async function Ne(){try{const t=(await chrome.storage.local.get(Ae))[Ae];return t?.launchMode==="centered-window"||t?.launchMode==="side-panel"?t.launchMode:"popup"}catch{return"popup"}}async function _e(e){try{const t=e??await Ne();await chrome.action.setPopup({popup:t==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:t==="side-panel"})}catch{}}chrome.runtime.onInstalled.addListener(e=>{Ie(["sw","lifecycle"],`onInstalled: ${e.reason}`),_e()});chrome.runtime.onStartup.addListener(()=>{Ie(["sw","lifecycle"],"onStartup"),_e()});it();chrome.storage.onChanged.addListener((e,t)=>{if(t!=="local")return;const n=e[Ae];if(n){const r=n.oldValue?.launchMode,a=n.newValue?.launchMode;r!==a&&(Ie(["sw","settings"],`launchMode changed: ${r??"popup"} -> ${a??"popup"}`),_e(a??"popup"))}});chrome.action.onClicked.addListener(async()=>{await Ne()==="centered-window"&&await Xe()});async function Se(e){const t=await Ne();if(t!=="side-panel"){if(t==="popup"&&typeof chrome.action.openPopup=="function")try{await chrome.action.openPopup({windowId:e});return}catch{}await Xe()}}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="AUTO_CLICK_CDP_ATTACH"||e?.type==="AUTO_CLICK_CDP_DETACH"||e?.type==="AUTO_CLICK_CDP_CLICK"?((async()=>{const r=t.tab?.id;if(r==null){n({ok:!1,message:"No sender tab"});return}try{e.type==="AUTO_CLICK_CDP_ATTACH"?await Be(r):e.type==="AUTO_CLICK_CDP_DETACH"?await ze(r):await qe(r,e.x,e.y),n({ok:!0})}catch(a){n({ok:!1,message:a instanceof Error?a.message:"CDP error"})}})(),!0):e?.type==="AUTO_LOGIN_PICKED"?((async()=>{try{await chrome.storage.local.set({"feat:auto-login:pendingPickResult":{text:e.text,selector:e.selector,ts:Date.now()},"shell:pendingFeature":"auto-login"}),await Se(t.tab?.windowId)}catch{}})(),!1):e?.type==="OCR_CAPTURE_REGION"?((async()=>{try{const r=t.tab?.windowId,a=await chrome.tabs.captureVisibleTab(r,{format:"png"});if((await chrome.storage.local.get("feat:auto-login:pendingCaptureMode"))["feat:auto-login:pendingCaptureMode"]==="ocr"){await chrome.storage.local.remove("feat:auto-login:pendingCaptureMode"),await chrome.storage.local.set({"feat:auto-login:pendingOcrCapture":{dataUrl:a,rect:e.rect,ts:Date.now()},"shell:pendingFeature":"auto-login"}),await Se(r);return}await chrome.storage.local.set({"shell:pendingOcrCapture":{dataUrl:a,rect:e.rect},"shell:pendingFeature":"ocr"}),await Se(r)}catch{}})(),!1):e?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const r=dt[e.actionId];if(!r){n({ok:!1,message:`Unknown action: ${e.actionId}`});return}const a=await r(e.payload);n(a)}catch(r){n({ok:!1,message:r instanceof Error?r.message:"Service worker error"})}})(),!0));
