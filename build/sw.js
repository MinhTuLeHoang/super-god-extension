import{m as Ce,A as De,D as le,a as Xe,b as Ee,c as Me}from"./assets/chunk-types-CYQ8eg8E.js";async function Ye(){const e=await chrome.tabs.query({}),t=new Map;for(const r of e){if(r.windowId===void 0)continue;const a=t.get(r.windowId)??[];a.push(r),t.set(r.windowId,a)}let n=0;for(const[,r]of t){const a=[...r].sort((g,h)=>{const M=g.url??"",S=h.url??"";return M!==S?M.localeCompare(S):(g.id??0)-(h.id??0)});for(let g=0;g<a.length;g++){const h=a[g];h.id!==void 0&&h.index!==g&&(await chrome.tabs.move(h.id,{index:g}),n++)}}return{sortedCount:n,windowCount:t.size}}function je(){const e="super-god-autoclick-host",t=document.getElementById(e);if(t){t.__cleanup?.(),t.remove();return}const r=(()=>{const i=document.createElement("div"),c=Math.floor(window.innerWidth/2),b=Math.floor(window.innerHeight/2),O=150,s=performance.now();for(let ee=0;ee<O;ee++)document.elementFromPoint(c,b),i.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const D=Math.max(.5,performance.now()-s)/O,q=Math.floor(4/D*60);return Math.min(240,Math.max(20,q))})(),a=document.createElement("div");a.id=e,a.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const g=a.attachShadow({mode:"open"}),h=document.createElement("style");h.textContent=`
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
  `,g.appendChild(h);const M=document.createElement("div"),S=document.createElement("div");S.className="picker",S.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const x=document.createElement("div");x.className="panel",x.innerHTML=`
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
  `,g.appendChild(M),g.appendChild(S),g.appendChild(x),(document.body||document.documentElement).appendChild(a);const N=x.querySelector(".header"),E=x.querySelector(".cap"),_=x.querySelector(".body"),T=x.querySelector(".add"),H=x.querySelector(".close"),B=x.querySelector(".start-all"),$=x.querySelector(".trusted-btn"),A=x.querySelector(".hint");let f=[],G=1,Z=0,R=!1,Y=!1,ae=0;const J=i=>{const c=i?f.filter(s=>s.active):f,b=c.filter(s=>s.most).length;if(b===0)return 0;const O=c.filter(s=>!s.most).reduce((s,L)=>s+L.cps,0);return Math.max(1,Math.floor(Math.max(0,r-O)/b))},ge=(i,c)=>i.most?c:Math.min(r,Math.max(1,i.cps)),de=()=>{for(const i of f)i.active=!1;j()},C=(i,c,b)=>{const s=i.elementsFromPoint(c,b).find(L=>L!==a&&!a.contains(L));if(!s)return null;if(s.tagName==="IFRAME")try{const L=s,D=L.contentDocument;if(D){const I=L.getBoundingClientRect(),q=C(D,c-I.left,b-I.top);if(q)return q}}catch{}return{doc:i,el:s,x:c,y:b}},pe=(i,c)=>{const b=C(document,i,c);if(!b)return;const O=b.doc.defaultView||window,s=Math.round((O.screenX??0)+b.x),L=Math.round((O.screenY??0)+b.y),D={bubbles:!0,cancelable:!0,composed:!0,view:O,clientX:b.x,clientY:b.y,screenX:s,screenY:L,button:0},I={...D,pointerId:1,pointerType:"mouse",isPrimary:!0,width:1,height:1};b.el.dispatchEvent(new PointerEvent("pointermove",{...I,buttons:0})),b.el.dispatchEvent(new MouseEvent("mousemove",{...D,buttons:0})),b.el.dispatchEvent(new PointerEvent("pointerdown",{...I,buttons:1,pressure:.5})),b.el.dispatchEvent(new MouseEvent("mousedown",{...D,buttons:1,detail:1})),b.el.dispatchEvent(new PointerEvent("pointerup",{...I,buttons:0,pressure:0})),b.el.dispatchEvent(new MouseEvent("mouseup",{...D,buttons:0,detail:1})),b.el.dispatchEvent(new MouseEvent("click",{...D,buttons:0,detail:1}))},se=(i,c)=>{Y||(Y=!0,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_CLICK",x:i,y:c}).then(b=>{Y=!1,b?.ok||(R=!1,$.classList.remove("on"),A.textContent=b?.message?"CDP detached":"CDP error",de())}).catch(()=>{Y=!1,R=!1,$.classList.remove("on"),A.textContent="CDP error",de()}))};let we=performance.now();const z=i=>{const c=i-we;we=i;const b=performance.now(),O=c>28?1.5:4;if(f.filter(L=>L.active).length>0){const L=J(!0),D=R?1:8;let I=!1;for(let q=0;q<D&&!I;q++){let ee=!1;for(let ie=0;ie<f.length;ie++){const F=f[(ae+ie)%f.length];if(!F.active)continue;const ne=1e3/ge(F,L);if(F.nextAt===0&&(F.nextAt=i),!(F.nextAt>i)){if(R&&Y){I=!0;break}if(!R&&performance.now()-b>=O){F.nextAt=i+ne,I=!0;break}if(R?se(F.x,F.y):pe(F.x,F.y),F.totalClicks+=1,F.nextAt+=ne,i-F.nextAt>200&&(F.nextAt=i+ne),ee=!0,R){ae=(ae+ie+1)%f.length,I=!0;break}}}if(!ee)break}!R&&f.length>0&&(ae=(ae+1)%f.length)}Z=requestAnimationFrame(z)};Z=requestAnimationFrame(z);const Le=i=>{const c=document.createElement("div");return c.className="marker",c.textContent=String(i.id),c.style.left=`${i.x}px`,c.style.top=`${i.y}px`,c.addEventListener("mousedown",b=>{b.preventDefault(),b.stopPropagation();const O=L=>{i.x=Math.round(Math.min(Math.max(4,L.clientX),window.innerWidth-4)),i.y=Math.round(Math.min(Math.max(4,L.clientY),window.innerHeight-4)),c.style.left=`${i.x}px`,c.style.top=`${i.y}px`},s=()=>{window.removeEventListener("mousemove",O),window.removeEventListener("mouseup",s),j()};window.addEventListener("mousemove",O),window.addEventListener("mouseup",s)}),M.appendChild(c),c};function j(){for(const s of f)s.markerEl.classList.toggle("running",s.active);const i=f.some(s=>s.active);if(B.textContent=i?"Stop All":"Start All",B.classList.toggle("stop",i),f.length===0){E.textContent="0",_.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}const c=J(i),O=(i?f.filter(s=>s.active):f).reduce((s,L)=>s+ge(L,c),0);E.textContent=String(O),_.innerHTML="";for(const s of f){const L=f.reduce((te,ne)=>ne.id!==s.id&&!ne.most?te+ne.cps:te,0),D=Math.max(1,r-L),I=document.createElement("div");I.className="row",I.innerHTML=`
        <div class="row-top">
          <span><b>#${s.id}</b> <span class="coord">(${s.x}, ${s.y})</span></span>
          ${s.most?`<span class="most-note">Most (~${c}/s)</span>`:`<span class="coord">${s.cps}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${D}" value="${s.most?c:s.cps}" ${s.most?"disabled":""} />
          <button type="button" class="most-btn ${s.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${s.active?"run":""}">${s.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const q=I.querySelector(".cps-input"),ee=I.querySelector(".most-btn"),ie=I.querySelectorAll(".mini-btn")[0],F=I.querySelector(".del");q.addEventListener("change",()=>{const te=Number(q.value)||1;s.cps=Math.min(D,Math.max(1,Math.round(te))),j()}),ee.addEventListener("click",()=>{s.most=!s.most,j()}),ie.addEventListener("click",()=>{s.active=!s.active,s.nextAt=0,j()}),F.addEventListener("click",()=>{s.markerEl.remove(),f=f.filter(te=>te.id!==s.id),j()}),_.appendChild(I)}}N.addEventListener("mousedown",i=>{if(i.target.closest("button"))return;i.preventDefault();const c=x.getBoundingClientRect();x.style.right="auto",x.style.bottom="auto",x.style.left=`${c.left}px`,x.style.top=`${c.top}px`;const b=i.clientX-c.left,O=i.clientY-c.top,s=D=>{const I=Math.min(Math.max(8,D.clientX-b),window.innerWidth-c.width-8),q=Math.min(Math.max(8,D.clientY-O),window.innerHeight-c.height-8);x.style.left=`${I}px`,x.style.top=`${q}px`},L=()=>{window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",L)};window.addEventListener("mousemove",s),window.addEventListener("mouseup",L)}),T.addEventListener("click",()=>{S.classList.add("active")}),S.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),S.classList.remove("active");const c={id:G++,x:Math.round(i.clientX),y:Math.round(i.clientY),cps:Math.min(10,r),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};c.markerEl=Le(c),f.push(c),j()}),$.addEventListener("click",()=>{if(R){R=!1,$.classList.remove("on"),A.textContent="Esc: Stop",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{});return}A.textContent="Attaching CDP...",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_ATTACH"}).then(i=>{if(!i?.ok){R=!1,$.classList.remove("on"),A.textContent="CDP failed";return}R=!0,$.classList.add("on"),A.textContent="CDP Trusted"}).catch(()=>{R=!1,$.classList.remove("on"),A.textContent="CDP failed"})}),B.addEventListener("click",()=>{const i=f.some(c=>c.active);for(const c of f)c.active=!i,c.nextAt=0;j()});const he=i=>{if(i.key==="Escape"){if(S.classList.contains("active")){S.classList.remove("active");return}f.some(c=>c.active)&&de()}};window.addEventListener("keydown",he,!0);const be=()=>{cancelAnimationFrame(Z),window.removeEventListener("keydown",he,!0),R&&(R=!1,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{}))};a.__cleanup=be,H.addEventListener("click",()=>{be(),a.remove()}),j()}function Ve(){const e="super-god-search-host",t="super-god-search-hl-style",n="sg-hl",r="sg-hl-content",a="sg-hl-active",h=document.getElementById(e);if(h){h.__cleanup?.(),h.remove();return}const M=[{hex:"#a5f3fc",bg:"rgba(165, 243, 252, 0.45)",border:"rgba(6, 182, 212, 0.55)",shadow:"0 1px 4px rgba(6, 182, 212, 0.28)"},{hex:"#fbcfe8",bg:"rgba(251, 207, 232, 0.48)",border:"rgba(236, 72, 153, 0.50)",shadow:"0 1px 4px rgba(236, 72, 153, 0.25)"},{hex:"#bbf7d0",bg:"rgba(187, 247, 208, 0.48)",border:"rgba(34, 197, 94, 0.50)",shadow:"0 1px 4px rgba(34, 197, 94, 0.25)"},{hex:"#ddd6fe",bg:"rgba(221, 214, 254, 0.50)",border:"rgba(139, 92, 246, 0.50)",shadow:"0 1px 4px rgba(139, 92, 246, 0.25)"},{hex:"#fed7aa",bg:"rgba(254, 215, 170, 0.50)",border:"rgba(249, 115, 22, 0.50)",shadow:"0 1px 4px rgba(249, 115, 22, 0.25)"},{hex:"#bfdbfe",bg:"rgba(191, 219, 254, 0.50)",border:"rgba(59, 130, 246, 0.50)",shadow:"0 1px 4px rgba(59, 130, 246, 0.25)"},{hex:"#fecdd3",bg:"rgba(254, 205, 211, 0.48)",border:"rgba(244, 63, 94, 0.50)",shadow:"0 1px 4px rgba(244, 63, 94, 0.25)"}],S={hex:"#fef08a",bg:"rgba(254, 240, 138, 0.48)",border:"rgba(234, 179, 8, 0.60)",shadow:"0 1px 5px rgba(234, 179, 8, 0.30)"},x=(o,d,v)=>{const l=d/100,p=v/100,u=y=>(y+o/30)%12,w=l*Math.min(p,1-p),m=y=>p-w*Math.max(-1,Math.min(u(y)-3,9-u(y),1));return[Math.round(255*m(0)),Math.round(255*m(8)),Math.round(255*m(4))]},N=(o,d,v)=>`#${[o,d,v].map(l=>l.toString(16).padStart(2,"0")).join("")}`,E=o=>{const d=o.replace("#","");return[parseInt(d.slice(0,2),16),parseInt(d.slice(2,4),16),parseInt(d.slice(4,6),16)]},_=o=>{const d=new Set(o.map(l=>l.swatch.hex.toLowerCase()));for(const l of M)if(!d.has(l.hex.toLowerCase()))return l;const v=o.map(l=>E(l.swatch.hex));for(let l=0;l<60;l++){const p=Math.floor(Math.random()*360),u=68+Math.floor(Math.random()*22),w=76+Math.floor(Math.random()*12),[m,y,k]=x(p,u,w),W=N(m,y,k);if(d.has(W))continue;if(!v.some(([K,P,X])=>Math.hypot(m-K,y-P,k-X)<32)||l>=45)return{hex:W,bg:`rgba(${m}, ${y}, ${k}, 0.48)`,border:`rgba(${Math.max(0,m-60)}, ${Math.max(0,y-60)}, ${Math.max(0,k-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,m-60)}, ${Math.max(0,y-60)}, ${Math.max(0,k-60)}, 0.28)`}}for(let l=0;l<360;l++){const[p,u,w]=x(l*37%360,75,82),m=N(p,u,w);if(!d.has(m))return{hex:m,bg:`rgba(${p}, ${u}, ${w}, 0.48)`,border:`rgba(${Math.max(0,p-60)}, ${Math.max(0,u-60)}, ${Math.max(0,w-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,p-60)}, ${Math.max(0,u-60)}, ${Math.max(0,w-60)}, 0.28)`}}return{hex:"#e2e8f0",bg:"rgba(226, 232, 240, 0.48)",border:"rgba(148, 163, 184, 0.55)",shadow:"0 1px 4px rgba(100, 116, 139, 0.25)"}};let T=1,H=!1,B=!1,$=!1;const A=[];let f=[],G=-1,Z=null,R=!1,Y=document.getElementById(t);Y||(Y=document.createElement("style"),Y.id=t,Y.textContent=`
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
    `,(document.head||document.documentElement).appendChild(Y));const ae=()=>{const o=document.querySelectorAll(n),d=new Set;for(let v=0;v<o.length;v++){const l=o[v],p=l.parentNode;if(!p)continue;const u=l.querySelectorAll(r);for(let w=0;w<u.length;w++)u[w].remove();for(;l.firstChild;)p.insertBefore(l.firstChild,l);p.removeChild(l),d.add(p)}for(const v of d)v.normalize();f=[]},J=document.createElement("div");J.id=e,J.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const ge=J.attachShadow({mode:"open"}),de=document.createElement("style");de.textContent=`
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
  `;const C=document.createElement("div");C.className="panel",C.innerHTML=`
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
  `,ge.appendChild(de),ge.appendChild(C),document.documentElement.appendChild(J);const pe=C.querySelector(".header"),se=C.querySelector('[data-role="counter"]'),we=C.querySelector('[data-role="close"]'),z=C.querySelector('[data-role="input"]'),Le=C.querySelector('[data-role="add"]'),j=C.querySelector('[data-role="case"]'),he=C.querySelector('[data-role="word"]'),be=C.querySelector('[data-role="regex"]'),i=C.querySelector('[data-role="prev"]'),c=C.querySelector('[data-role="next"]'),b=C.querySelector('[data-role="terms"]'),O=C.querySelector('[data-role="clear"]');C.addEventListener("keydown",o=>{o.key!=="Escape"&&o.stopPropagation()});let s=!1,L=0,D=0;pe.addEventListener("pointerdown",o=>{if(o.target.closest("button"))return;s=!0;const d=C.getBoundingClientRect();C.style.left=`${d.left}px`,C.style.top=`${d.top}px`,C.style.right="auto",L=o.clientX-d.left,D=o.clientY-d.top,pe.setPointerCapture(o.pointerId)}),pe.addEventListener("pointermove",o=>{if(!s)return;const d=Math.max(8,Math.min(window.innerWidth-C.offsetWidth-8,o.clientX-L)),v=Math.max(8,Math.min(window.innerHeight-C.offsetHeight-8,o.clientY-D));C.style.left=`${d}px`,C.style.top=`${v}px`}),pe.addEventListener("pointerup",()=>{s=!1});const I=o=>o.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,"").replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\t\r\n ]+/g," "),q=o=>o===32||o===9||o===10||o===13||o===160||o===5760||o>=8192&&o<=8202||o===8239||o===8287||o===12288,ee=o=>o===8203||o===8204||o===8205||o===65279||o===173,ie=o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),F=o=>{if(!o)return null;try{const d=$?o:I(o);let v=$?d:ie(d);B&&(v=`\\b(?:${v})\\b`);const l=H?"g":"gi";return new RegExp(v,l)}catch{return R=!0,null}},te=new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","INPUT","SELECT","SVG"]),ne=new Set(["inline","inline-block","inline-flex","inline-grid","contents"]),Ke=()=>{const o=document.body;if(!o)return[];const d=new Map,v=K=>{const P=d.get(K);if(P!==void 0)return P;const X=getComputedStyle(K).display,V=!ne.has(X);return d.set(K,V),V},l=[];let p=null,u=[],w=[],m=[],y=!1;const k=()=>{u.length>0&&(l.push({text:u.join(""),nodes:w,offsets:m}),u=[],w=[],m=[]),y=!1},W=K=>{let P=K;for(;P&&P!==o;){if(v(P))return P;P=P.parentElement}return o},oe=document.createTreeWalker(o,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(K){if(K.nodeType===Node.ELEMENT_NODE){const U=K;if(U.id===e||U.tagName.toLowerCase()===r||te.has(U.tagName))return NodeFilter.FILTER_REJECT;const Q=U.checkVisibility;return typeof Q=="function"&&!Q.call(U)?NodeFilter.FILTER_REJECT:((U.tagName==="BR"||U.tagName==="HR")&&k(),NodeFilter.FILTER_SKIP)}const P=K,X=P.nodeValue;if(!X)return NodeFilter.FILTER_REJECT;const V=P.parentElement;if(!V||V.closest(`#${e}, ${r}`))return NodeFilter.FILTER_REJECT;const ve=W(V);ve!==p&&(k(),p=ve);for(let U=0;U<X.length;U++){const Q=X.charCodeAt(U);ee(Q)||(q(Q)?y||(u.push(" "),w.push(P),m.push(U),y=!0):(u.push(X[U]),w.push(P),m.push(U),y=!1))}return NodeFilter.FILTER_ACCEPT}});for(;oe.nextNode(););return k(),l},Ge=(o,d,v,l)=>{o.splitText(v);const p=o.splitText(d),u=document.createElement(n),w=document.createElement(r);return w.style.background=l.bg,w.style.border=`1px solid ${l.border}`,w.style.boxShadow=l.shadow,p.parentNode?.insertBefore(u,p),u.appendChild(p),u.appendChild(w),u},Ne=o=>{for(let d=0;d<f.length;d++){const v=d===G;for(const l of f[d].els)l.classList.toggle(a,v)}o&&G>=0&&G<f.length&&f[G].els[0]?.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),R?(se.textContent="Invalid regex",se.className="badge err"):f.length===0?(se.textContent="0 / 0",se.className="badge empty"):(se.textContent=`${G+1} / ${f.length}`,se.className="badge"),i.disabled=f.length===0,c.disabled=f.length===0},ce=(o=!1)=>{ae(),R=!1;for(const p of A)p.count=0;const d=z.value.trim(),v=A.some(p=>H?p.text===d:p.text.toLowerCase()===d.toLowerCase()),l=[];for(const p of A){if(!p.enabled)continue;const u=F(p.text);u&&l.push({id:p.id,regex:u,swatch:p.swatch,term:p})}if(d&&!v){const p=F(d);p&&l.push({id:-1,regex:p,swatch:S})}if(l.length>0){let p=0;for(const u of l){if(p>=5e3)break;const w=Ke(),m=new Map;for(const y of w){if(p>=5e3)break;u.regex.lastIndex=0;let k;for(;(k=u.regex.exec(y.text))!==null;){if(k[0].length===0){u.regex.lastIndex++;continue}const W=k.index,oe=k.index+k[0].length-1,K={els:[],orderNode:y.nodes[W]};let P=W;for(;P<=oe;){const X=y.nodes[P];let V=P;for(;V+1<=oe&&y.nodes[V+1]===X;)V++;const ve=y.offsets[P],U=y.offsets[V]+1;let Q=m.get(X);Q||(Q=[],m.set(X,Q)),Q.push({node:X,start:ve,end:U,swatch:u.swatch,group:K}),P=V+1}if(f.push(K),u.term&&u.term.count++,p++,p>=5e3)break}}for(const[y,k]of m.entries()){k.sort((W,oe)=>oe.start-W.start);for(const W of k){const oe=Ge(y,W.start,W.end,W.swatch);W.group.els.unshift(oe)}}}for(const u of f){const w=u.els.length;if(w>1){u.els.sort((m,y)=>{if(m===y)return 0;const k=m.compareDocumentPosition(y);return k&Node.DOCUMENT_POSITION_FOLLOWING?-1:k&Node.DOCUMENT_POSITION_PRECEDING?1:0});for(let m=0;m<w;m++)m===0?u.els[m].classList.add("sg-seg-first"):m===w-1?u.els[m].classList.add("sg-seg-last"):u.els[m].classList.add("sg-seg-mid")}}l.length>1&&f.length>1&&f.sort((u,w)=>{const m=u.els[0],y=w.els[0];if(!m||!y||m===y)return 0;const k=m.compareDocumentPosition(y);return k&Node.DOCUMENT_POSITION_FOLLOWING?-1:k&Node.DOCUMENT_POSITION_PRECEDING?1:0})}f.length===0?G=-1:(!o||G<0||G>=f.length)&&(G=0),_e(),Ne(!1)},_e=()=>{if(b.innerHTML="",A.length===0){const o=document.createElement("div");o.className="empty-state",o.textContent="Add multiple keywords above to highlight them together.",b.appendChild(o);return}for(const o of A){const d=document.createElement("div");d.className=`term-row${o.enabled?"":" muted"}`;const v=document.createElement("div");v.className="term-left";const l=document.createElement("span");l.className="dot",l.style.background=o.swatch.hex,l.title=o.enabled?"Click to mute term":"Click to enable term",l.addEventListener("click",()=>{o.enabled=!o.enabled,ce()});const p=document.createElement("span");p.className="term-text",p.textContent=o.text,p.title=o.text,v.appendChild(l),v.appendChild(p);const u=document.createElement("div");u.className="term-right";const w=document.createElement("span");w.className="term-count",w.textContent=String(o.count);const m=document.createElement("button");m.className="rm-btn",m.textContent="×",m.title="Remove term",m.addEventListener("click",()=>{const y=A.findIndex(k=>k.id===o.id);y>=0&&(A.splice(y,1),ce())}),u.appendChild(w),u.appendChild(m),d.appendChild(v),d.appendChild(u),b.appendChild(d)}},Pe=o=>{const d=o.trim();if(!d)return;A.some(l=>H?l.text===d:l.text.toLowerCase()===d.toLowerCase())||A.push({id:T++,text:d,swatch:_(A),enabled:!0,count:0}),z.value="",ce()},ye=o=>{f.length!==0&&(G=(G+o+f.length)%f.length,Ne(!0))};Le.addEventListener("click",()=>{Pe(z.value),z.focus()}),z.addEventListener("input",()=>{Z!==null&&window.clearTimeout(Z),Z=window.setTimeout(()=>ce(),120)}),z.addEventListener("keydown",o=>{if(o.key==="Enter"){if(o.preventDefault(),o.shiftKey){ye(-1);return}z.value.trim()?Pe(z.value):ye(1)}}),j.addEventListener("click",()=>{H=!H,j.classList.toggle("on",H),ce()}),he.addEventListener("click",()=>{B=!B,he.classList.toggle("on",B),ce()}),be.addEventListener("click",()=>{$=!$,be.classList.toggle("on",$),ce()}),i.addEventListener("click",()=>ye(-1)),c.addEventListener("click",()=>ye(1)),O.addEventListener("click",()=>{A.length=0,z.value="",ce(),z.focus()});const $e=o=>{o.key==="Escape"&&(ke(),J.remove())};window.addEventListener("keydown",$e,!0);const ke=()=>{Z!==null&&window.clearTimeout(Z),window.removeEventListener("keydown",$e,!0),ae(),Y?.remove()};J.__cleanup=ke,we.addEventListener("click",()=>{ke(),J.remove()}),_e(),window.setTimeout(()=>z.focus(),30)}const me=new Set;chrome.debugger.onDetach.addListener(e=>{e.tabId!=null&&me.delete(e.tabId)});chrome.tabs.onRemoved.addListener(e=>{me.delete(e)});async function Fe(e){me.has(e)||(await chrome.debugger.attach({tabId:e},"1.3"),me.add(e))}async function He(e){if(me.has(e)){me.delete(e);try{await chrome.debugger.detach({tabId:e})}catch{}}}async function Ue(e,t,n){await Fe(e);const r={tabId:e};await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mouseMoved",x:t,y:n,button:"none",buttons:0}),await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mousePressed",x:t,y:n,button:"left",buttons:1,clickCount:1}),await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mouseReleased",x:t,y:n,button:"left",buttons:0,clickCount:1})}function Je(){const e="super-god-ocr-capture-host",t=document.getElementById(e);if(t){t.remove();return}const n=document.createElement("div");n.id=e,n.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;";const r=n.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=`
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
  `,r.appendChild(a);const g=document.createElement("div");g.className="overlay";const h=document.createElement("div");h.className="banner",h.textContent="Drag to select text region for OCR (Esc to cancel)";const M=document.createElement("div");M.className="selection",r.appendChild(g),r.appendChild(M),r.appendChild(h),(document.body||document.documentElement).appendChild(n);let S=0,x=0,N=!1;const E=()=>{window.removeEventListener("keydown",_,!0),n.remove()},_=T=>{T.key==="Escape"&&(T.preventDefault(),E())};window.addEventListener("keydown",_,!0),g.addEventListener("mousedown",T=>{T.preventDefault(),N=!0,S=T.clientX,x=T.clientY,M.style.display="block",M.style.left=`${S}px`,M.style.top=`${x}px`,M.style.width="0px",M.style.height="0px"}),g.addEventListener("mousemove",T=>{if(!N)return;const H=Math.min(S,T.clientX),B=Math.min(x,T.clientY),$=Math.abs(T.clientX-S),A=Math.abs(T.clientY-x);M.style.left=`${H}px`,M.style.top=`${B}px`,M.style.width=`${$}px`,M.style.height=`${A}px`}),g.addEventListener("mouseup",T=>{if(!N)return;N=!1;const H=Math.min(S,T.clientX),B=Math.min(x,T.clientY),$=Math.abs(T.clientX-S),A=Math.abs(T.clientY-x);E(),!($<8||A<8)&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{chrome.runtime.sendMessage({type:"OCR_CAPTURE_REGION",rect:{x:H,y:B,width:$,height:A,dpr:window.devicePixelRatio||1}})})})})}const re="autoLogin:activeFlows",Oe="autoLogin:cooldowns",Qe=9e4,Ze=20;function et(e){return e.some(n=>n.id===Me.id||n.urlPattern.includes("login.microsoftonline.com"))?e.map(n=>n.id===Me.id&&n.skipIfPasswordVisible===void 0?{...n,skipIfPasswordVisible:!0}:n):[...e,Me]}async function Be(){try{const t=(await chrome.storage.local.get(De))[De];return t?{enabled:t.enabled??le.enabled,accountDomains:Array.isArray(t.accountDomains)&&t.accountDomains.length>0?t.accountDomains:le.accountDomains,cooldownMs:typeof t.cooldownMs=="number"?t.cooldownMs:le.cooldownMs,maxWaitMs:typeof t.maxWaitMs=="number"?t.maxWaitMs:le.maxWaitMs,rules:Array.isArray(t.rules)?et(t.rules):le.rules}:le}catch{return le}}async function ue(e){try{const t=await chrome.storage.local.get(Ee),n=Array.isArray(t[Ee])?t[Ee]:[],r=[e,...n].slice(0,Ze);await chrome.storage.local.set({[Ee]:r})}catch{}}async function fe(e){try{return(await chrome.storage.session.get(e))[e]??{}}catch{return{}}}async function xe(e,t){try{await chrome.storage.session.set({[e]:t})}catch{}}async function tt(e,t,n,r,a){const g={type:"AUTO_LOGIN_PROBE",textPatterns:t,customSelector:n,skipIfPasswordVisible:r,fields:a};try{const h=await chrome.tabs.sendMessage(e,g,{frameId:0});if(h)return h}catch{await chrome.scripting.executeScript({target:{tabId:e,frameIds:[0]},files:["autoLoginContent.js"]});const h=await chrome.tabs.sendMessage(e,g,{frameId:0});if(h)return h}return{found:!1}}async function nt(e,t,n,r,a,g,h){const S=Date.now()+Math.max(1e3,h);for(;;){try{const N=await chrome.tabs.get(e);if(!N.url||!/^https?:\/\//i.test(N.url)||!Ce(N.url,t.urlPattern))return{found:!1,stop:!0,reason:"Tab navigated away from rule URL"}}catch{return{found:!1,stop:!0,reason:"Tab closed"}}const x=await tt(e,n,r,a,g);if(x.found||x.stop)return x;if(Date.now()>=S)return{found:!1,reason:`Target not found within ${Math.round(h/1e3)}s`};await new Promise(N=>setTimeout(N,500))}}async function ot(e,t,n){try{return await Ue(e,t,n),"cdp"}catch{return await chrome.tabs.sendMessage(e,{type:"AUTO_LOGIN_DOM_CLICK",x:t,y:n},{frameId:0}),"dom"}finally{await He(e)}}async function rt(e,t){const n=await fe(re),r=String(e),a=n[r];if(!a||a.expiresAt<Date.now()||a.postLoginHandled||!a.postLoginRedirectUrl?.trim())return!1;const g=a.postLoginRedirectUrl.trim();if(t===g)return!1;const h=a.postLoginLandedPattern?.trim();return(h?Ce(t,h):!1)?(n[r]={...a,postLoginHandled:!0},await xe(re,n),await chrome.tabs.update(e,{url:g}),await ue({timestamp:Date.now(),ruleName:a.rootRuleName,step:"post-login-redirect",detail:`Redirected to ${g}`}),!0):!1}async function ze(e,t,n,r,a){const g=await fe(re),h=String(e),M=g[h],S=!!(M&&M.expiresAt>Date.now());if(n.onlyWhenChained){if(!a&&(!S||M.handledChainedRuleIds.includes(n.id)))return!1}else{const N=Date.now(),E=await fe(Oe),_=`${e}:${n.id}`,T=E[_]??0;if(!a&&N-T<r.cooldownMs)return!1;E[_]=N,await xe(Oe,E)}const x=n.textPatterns.length>0?n.textPatterns:n.onlyWhenChained?r.accountDomains:Xe;try{const N=(n.fields??[]).filter(_=>_.match.trim().length>0),E=await nt(e,n,x,n.customSelector??"",!!n.skipIfPasswordVisible,N,r.maxWaitMs);if(E.found&&typeof E.x=="number"&&typeof E.y=="number"){const _=await fe(re);n.onlyWhenChained&&_[h]?_[h]={..._[h],handledChainedRuleIds:[..._[h].handledChainedRuleIds,n.id]}:_[h]={rootRuleId:n.id,rootRuleName:n.name,postLoginLandedPattern:n.postLoginLandedPattern,postLoginRedirectUrl:n.postLoginRedirectUrl,expiresAt:Date.now()+Qe,handledChainedRuleIds:[],postLoginHandled:!1},await xe(re,_),E.filledLabels&&E.filledLabels.length>0&&(await ue({timestamp:Date.now(),ruleName:n.name,step:"fields-filled",detail:`Filled: ${E.filledLabels.join(", ")}`}),await new Promise(H=>setTimeout(H,350)));const T=await ot(e,E.x,E.y);return await ue({timestamp:Date.now(),ruleName:n.name,step:"rule-clicked",detail:`${T==="cdp"?"CDP":"DOM"} clicked "${E.label??x[0]??"target"}" at (${E.x}, ${E.y})`}),!0}return await ue({timestamp:Date.now(),ruleName:n.name,step:"skipped",detail:E.reason??`No match for "${x.join(", ")}" on ${t}`}),!1}catch(N){let E="";try{const _=await chrome.tabs.get(e),H=(await chrome.webNavigation.getAllFrames({tabId:e}).catch(()=>[])??[]).map($=>`f${$.frameId}:${$.url.slice(0,45)}`),B=H.length>0?` | frames=[${H.join(", ")}]`:"";E=` (tab ${e}: ${_.url??"unknown"}${B})`}catch{E=` (tab ${e})`}return await ue({timestamp:Date.now(),ruleName:n.name,step:"error",detail:`${N instanceof Error?N.message:"Missing host permission or script error"}${E}`}),!1}}async function at(e,t,n=!1){const r=await Be();if(!r.enabled)return{ok:!1,message:"Auto Login is paused"};const a=r.rules.find(g=>g.enabled&&Ce(t,g.urlPattern));return a?(await ze(e,t,a,r,n),{ok:!0,message:`Ran rule: ${a.name}`}):(n&&await ue({timestamp:Date.now(),ruleName:"Manual Test",step:"skipped",detail:`No enabled rule matched: ${t}`}),{ok:!1,message:"Current URL does not match any enabled rule"})}function Re(e,t){!t||!/^https?:\/\//i.test(t)||(async()=>{const n=await Be();if(!(!n.enabled||await rt(e,t))){for(const a of n.rules)if(!(!a.enabled||!Ce(t,a.urlPattern))){await ze(e,t,a,n,!1);break}}})()}function st(){chrome.webNavigation.onDOMContentLoaded.addListener(e=>{e.frameId===0&&Re(e.tabId,e.url)}),chrome.webNavigation.onHistoryStateUpdated.addListener(e=>{e.frameId===0&&Re(e.tabId,e.url)}),chrome.tabs.onCreated.addListener(e=>{e.id==null||e.openerTabId==null||(async()=>{const t=await fe(re),n=t[String(e.openerTabId)];!n||n.expiresAt<Date.now()||(t[String(e.id)]={...n},await xe(re,t))})()}),chrome.tabs.onRemoved.addListener(e=>{(async()=>{const t=await fe(re);t[String(e)]&&(delete t[String(e)],await xe(re,t))})()})}const Ae="feat:settings:config",it=500,ct=460;async function Te(e,t,n){const a=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(g=>g.active);return a?.id?!a.url||/^(chrome|edge|about|chrome-extension):/i.test(a.url)?{ok:!1,message:`${t} cannot run on browser internal pages`}:(await chrome.scripting.executeScript({target:{tabId:a.id},func:e}),{ok:!0,message:n}):{ok:!1,message:"No active browser tab found"}}const lt={"sort-tabs":async()=>{const{sortedCount:e,windowCount:t}=await Ye();return{ok:!0,message:`Sorted ${e} tab(s) across ${t} window(s)`}},"auto-click":()=>Te(je,"Auto Click","Auto Click menu toggled"),"search-screen":()=>Te(Ve,"Search Screen","Search Screen menu toggled"),"ocr-capture-start":()=>Te(Je,"Screen scan","Select a region on screen"),"auto-login-test":async()=>{const t=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(n=>n.active);return!t?.id||!t.url||!/^https?:\/\//i.test(t.url)?{ok:!1,message:"Active tab is not an HTTP/HTTPS page"}:await at(t.id,t.url,!0)},"auto-login-pick-start":async()=>{const t=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(n=>n.active);if(!t?.id||!t.url||!/^https?:\/\//i.test(t.url))return{ok:!1,message:"Active tab is not an HTTP/HTTPS page"};try{await chrome.tabs.sendMessage(t.id,{type:"AUTO_LOGIN_START_PICKER"},{frameId:0})}catch{await chrome.scripting.executeScript({target:{tabId:t.id,frameIds:[0]},files:["autoLoginContent.js"]}),await chrome.tabs.sendMessage(t.id,{type:"AUTO_LOGIN_START_PICKER"},{frameId:0})}return{ok:!0,message:"Click target button on screen (Esc to cancel)"}}};async function qe(){const e=await chrome.windows.getCurrent(),t=it+16,n=ct+36,r=Math.round((e.left??0)+((e.width??1200)-t)/2),a=Math.round((e.top??0)+((e.height??800)-n)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:t,height:n,left:r,top:a,focused:!0})}async function Ie(){try{const t=(await chrome.storage.local.get(Ae))[Ae];return t?.launchMode==="centered-window"||t?.launchMode==="side-panel"?t.launchMode:"popup"}catch{return"popup"}}async function We(e){try{const t=e??await Ie();await chrome.action.setPopup({popup:t==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:t==="side-panel"})}catch{}}We();st();chrome.storage.onChanged.addListener((e,t)=>{if(t!=="local")return;const n=e[Ae];if(n){const r=n.newValue;We(r?.launchMode??"popup")}});chrome.action.onClicked.addListener(async()=>{await Ie()==="centered-window"&&await qe()});async function Se(e){const t=await Ie();if(t!=="side-panel"){if(t==="popup"&&typeof chrome.action.openPopup=="function")try{await chrome.action.openPopup({windowId:e});return}catch{}await qe()}}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="AUTO_CLICK_CDP_ATTACH"||e?.type==="AUTO_CLICK_CDP_DETACH"||e?.type==="AUTO_CLICK_CDP_CLICK"?((async()=>{const r=t.tab?.id;if(r==null){n({ok:!1,message:"No sender tab"});return}try{e.type==="AUTO_CLICK_CDP_ATTACH"?await Fe(r):e.type==="AUTO_CLICK_CDP_DETACH"?await He(r):await Ue(r,e.x,e.y),n({ok:!0})}catch(a){n({ok:!1,message:a instanceof Error?a.message:"CDP error"})}})(),!0):e?.type==="AUTO_LOGIN_PICKED"?((async()=>{try{await chrome.storage.local.set({"feat:auto-login:pendingPickResult":{text:e.text,selector:e.selector,ts:Date.now()},"shell:pendingFeature":"auto-login"}),await Se(t.tab?.windowId)}catch{}})(),!1):e?.type==="OCR_CAPTURE_REGION"?((async()=>{try{const r=t.tab?.windowId,a=await chrome.tabs.captureVisibleTab(r,{format:"png"});if((await chrome.storage.local.get("feat:auto-login:pendingCaptureMode"))["feat:auto-login:pendingCaptureMode"]==="ocr"){await chrome.storage.local.remove("feat:auto-login:pendingCaptureMode"),await chrome.storage.local.set({"feat:auto-login:pendingOcrCapture":{dataUrl:a,rect:e.rect,ts:Date.now()},"shell:pendingFeature":"auto-login"}),await Se(r);return}await chrome.storage.local.set({"shell:pendingOcrCapture":{dataUrl:a,rect:e.rect},"shell:pendingFeature":"ocr"}),await Se(r)}catch{}})(),!1):e?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const r=lt[e.actionId];if(!r){n({ok:!1,message:`Unknown action: ${e.actionId}`});return}const a=await r(e.payload);n(a)}catch(r){n({ok:!1,message:r instanceof Error?r.message:"Service worker error"})}})(),!0));
