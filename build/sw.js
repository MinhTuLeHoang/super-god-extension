import{m as Ce,A as De,D as le,a as Ke,b as Ee,c as Me}from"./assets/chunk-types-DpAMAmMi.js";async function Ye(){const e=await chrome.tabs.query({}),t=new Map;for(const r of e){if(r.windowId===void 0)continue;const s=t.get(r.windowId)??[];s.push(r),t.set(r.windowId,s)}let n=0;for(const[,r]of t){const s=[...r].sort((w,C)=>{const S=w.url??"",T=C.url??"";return S!==T?S.localeCompare(T):(w.id??0)-(C.id??0)});for(let w=0;w<s.length;w++){const C=s[w];C.id!==void 0&&C.index!==w&&(await chrome.tabs.move(C.id,{index:w}),n++)}}return{sortedCount:n,windowCount:t.size}}function Ge(){const e="super-god-autoclick-host",t=document.getElementById(e);if(t){t.__cleanup?.(),t.remove();return}const r=(()=>{const l=document.createElement("div"),d=Math.floor(window.innerWidth/2),y=Math.floor(window.innerHeight/2),z=150,c=performance.now();for(let ee=0;ee<z;ee++)document.elementFromPoint(d,y),l.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const H=Math.max(.5,performance.now()-c)/z,K=Math.floor(4/H*60);return Math.min(240,Math.max(20,K))})(),s=document.createElement("div");s.id=e,s.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const w=s.attachShadow({mode:"open"}),C=document.createElement("style");C.textContent=`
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
  `,w.appendChild(C);const S=document.createElement("div"),T=document.createElement("div");T.className="picker",T.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const g=document.createElement("div");g.className="panel",g.innerHTML=`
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
  `,w.appendChild(S),w.appendChild(T),w.appendChild(g),(document.body||document.documentElement).appendChild(s);const F=g.querySelector(".header"),M=g.querySelector(".cap"),D=g.querySelector(".body"),i=g.querySelector(".add"),x=g.querySelector(".close"),A=g.querySelector(".start-all"),I=g.querySelector(".trusted-btn"),L=g.querySelector(".hint");let a=[],h=1,q=0,$=!1,B=!1,ae=0;const Q=l=>{const d=l?a.filter(c=>c.active):a,y=d.filter(c=>c.most).length;if(y===0)return 0;const z=d.filter(c=>!c.most).reduce((c,_)=>c+_.cps,0);return Math.max(1,Math.floor(Math.max(0,r-z)/y))},be=(l,d)=>l.most?d:Math.min(r,Math.max(1,l.cps)),de=()=>{for(const l of a)l.active=!1;j()},N=(l,d,y)=>{const c=l.elementsFromPoint(d,y).find(_=>_!==s&&!s.contains(_));if(!c)return null;if(c.tagName==="IFRAME")try{const _=c,H=_.contentDocument;if(H){const R=_.getBoundingClientRect(),K=N(H,d-R.left,y-R.top);if(K)return K}}catch{}return{doc:l,el:c,x:d,y}},pe=(l,d)=>{const y=N(document,l,d);if(!y)return;const z=y.doc.defaultView||window,c=Math.round((z.screenX??0)+y.x),_=Math.round((z.screenY??0)+y.y),H={bubbles:!0,cancelable:!0,composed:!0,view:z,clientX:y.x,clientY:y.y,screenX:c,screenY:_,button:0},R={...H,pointerId:1,pointerType:"mouse",isPrimary:!0,width:1,height:1};y.el.dispatchEvent(new PointerEvent("pointermove",{...R,buttons:0})),y.el.dispatchEvent(new MouseEvent("mousemove",{...H,buttons:0})),y.el.dispatchEvent(new PointerEvent("pointerdown",{...R,buttons:1,pressure:.5})),y.el.dispatchEvent(new MouseEvent("mousedown",{...H,buttons:1,detail:1})),y.el.dispatchEvent(new PointerEvent("pointerup",{...R,buttons:0,pressure:0})),y.el.dispatchEvent(new MouseEvent("mouseup",{...H,buttons:0,detail:1})),y.el.dispatchEvent(new MouseEvent("click",{...H,buttons:0,detail:1}))},se=(l,d)=>{B||(B=!0,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_CLICK",x:l,y:d}).then(y=>{B=!1,y?.ok||($=!1,I.classList.remove("on"),L.textContent=y?.message?"CDP detached":"CDP error",de())}).catch(()=>{B=!1,$=!1,I.classList.remove("on"),L.textContent="CDP error",de()}))};let we=performance.now();const X=l=>{const d=l-we;we=l;const y=performance.now(),z=d>28?1.5:4;if(a.filter(_=>_.active).length>0){const _=Q(!0),H=$?1:8;let R=!1;for(let K=0;K<H&&!R;K++){let ee=!1;for(let ie=0;ie<a.length;ie++){const U=a[(ae+ie)%a.length];if(!U.active)continue;const ne=1e3/be(U,_);if(U.nextAt===0&&(U.nextAt=l),!(U.nextAt>l)){if($&&B){R=!0;break}if(!$&&performance.now()-y>=z){U.nextAt=l+ne,R=!0;break}if($?se(U.x,U.y):pe(U.x,U.y),U.totalClicks+=1,U.nextAt+=ne,l-U.nextAt>200&&(U.nextAt=l+ne),ee=!0,$){ae=(ae+ie+1)%a.length,R=!0;break}}}if(!ee)break}!$&&a.length>0&&(ae=(ae+1)%a.length)}q=requestAnimationFrame(X)};q=requestAnimationFrame(X);const Le=l=>{const d=document.createElement("div");return d.className="marker",d.textContent=String(l.id),d.style.left=`${l.x}px`,d.style.top=`${l.y}px`,d.addEventListener("mousedown",y=>{y.preventDefault(),y.stopPropagation();const z=_=>{l.x=Math.round(Math.min(Math.max(4,_.clientX),window.innerWidth-4)),l.y=Math.round(Math.min(Math.max(4,_.clientY),window.innerHeight-4)),d.style.left=`${l.x}px`,d.style.top=`${l.y}px`},c=()=>{window.removeEventListener("mousemove",z),window.removeEventListener("mouseup",c),j()};window.addEventListener("mousemove",z),window.addEventListener("mouseup",c)}),S.appendChild(d),d};function j(){for(const c of a)c.markerEl.classList.toggle("running",c.active);const l=a.some(c=>c.active);if(A.textContent=l?"Stop All":"Start All",A.classList.toggle("stop",l),a.length===0){M.textContent="0",D.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}const d=Q(l),z=(l?a.filter(c=>c.active):a).reduce((c,_)=>c+be(_,d),0);M.textContent=String(z),D.innerHTML="";for(const c of a){const _=a.reduce((te,ne)=>ne.id!==c.id&&!ne.most?te+ne.cps:te,0),H=Math.max(1,r-_),R=document.createElement("div");R.className="row",R.innerHTML=`
        <div class="row-top">
          <span><b>#${c.id}</b> <span class="coord">(${c.x}, ${c.y})</span></span>
          ${c.most?`<span class="most-note">Most (~${d}/s)</span>`:`<span class="coord">${c.cps}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${H}" value="${c.most?d:c.cps}" ${c.most?"disabled":""} />
          <button type="button" class="most-btn ${c.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${c.active?"run":""}">${c.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const K=R.querySelector(".cps-input"),ee=R.querySelector(".most-btn"),ie=R.querySelectorAll(".mini-btn")[0],U=R.querySelector(".del");K.addEventListener("change",()=>{const te=Number(K.value)||1;c.cps=Math.min(H,Math.max(1,Math.round(te))),j()}),ee.addEventListener("click",()=>{c.most=!c.most,j()}),ie.addEventListener("click",()=>{c.active=!c.active,c.nextAt=0,j()}),U.addEventListener("click",()=>{c.markerEl.remove(),a=a.filter(te=>te.id!==c.id),j()}),D.appendChild(R)}}F.addEventListener("mousedown",l=>{if(l.target.closest("button"))return;l.preventDefault();const d=g.getBoundingClientRect();g.style.right="auto",g.style.bottom="auto",g.style.left=`${d.left}px`,g.style.top=`${d.top}px`;const y=l.clientX-d.left,z=l.clientY-d.top,c=H=>{const R=Math.min(Math.max(8,H.clientX-y),window.innerWidth-d.width-8),K=Math.min(Math.max(8,H.clientY-z),window.innerHeight-d.height-8);g.style.left=`${R}px`,g.style.top=`${K}px`},_=()=>{window.removeEventListener("mousemove",c),window.removeEventListener("mouseup",_)};window.addEventListener("mousemove",c),window.addEventListener("mouseup",_)}),i.addEventListener("click",()=>{T.classList.add("active")}),T.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),T.classList.remove("active");const d={id:h++,x:Math.round(l.clientX),y:Math.round(l.clientY),cps:Math.min(10,r),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};d.markerEl=Le(d),a.push(d),j()}),I.addEventListener("click",()=>{if($){$=!1,I.classList.remove("on"),L.textContent="Esc: Stop",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{});return}L.textContent="Attaching CDP...",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_ATTACH"}).then(l=>{if(!l?.ok){$=!1,I.classList.remove("on"),L.textContent="CDP failed";return}$=!0,I.classList.add("on"),L.textContent="CDP Trusted"}).catch(()=>{$=!1,I.classList.remove("on"),L.textContent="CDP failed"})}),A.addEventListener("click",()=>{const l=a.some(d=>d.active);for(const d of a)d.active=!l,d.nextAt=0;j()});const ge=l=>{if(l.key==="Escape"){if(T.classList.contains("active")){T.classList.remove("active");return}a.some(d=>d.active)&&de()}};window.addEventListener("keydown",ge,!0);const he=()=>{cancelAnimationFrame(q),window.removeEventListener("keydown",ge,!0),$&&($=!1,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{}))};s.__cleanup=he,x.addEventListener("click",()=>{he(),s.remove()}),j()}function Ve(){const e="super-god-search-host",t="super-god-search-hl-style",n="sg-hl",r="sg-hl-content",s="sg-hl-active",C=document.getElementById(e);if(C){C.__cleanup?.(),C.remove();return}const S=[{hex:"#a5f3fc",bg:"rgba(165, 243, 252, 0.45)",border:"rgba(6, 182, 212, 0.55)",shadow:"0 1px 4px rgba(6, 182, 212, 0.28)"},{hex:"#fbcfe8",bg:"rgba(251, 207, 232, 0.48)",border:"rgba(236, 72, 153, 0.50)",shadow:"0 1px 4px rgba(236, 72, 153, 0.25)"},{hex:"#bbf7d0",bg:"rgba(187, 247, 208, 0.48)",border:"rgba(34, 197, 94, 0.50)",shadow:"0 1px 4px rgba(34, 197, 94, 0.25)"},{hex:"#ddd6fe",bg:"rgba(221, 214, 254, 0.50)",border:"rgba(139, 92, 246, 0.50)",shadow:"0 1px 4px rgba(139, 92, 246, 0.25)"},{hex:"#fed7aa",bg:"rgba(254, 215, 170, 0.50)",border:"rgba(249, 115, 22, 0.50)",shadow:"0 1px 4px rgba(249, 115, 22, 0.25)"},{hex:"#bfdbfe",bg:"rgba(191, 219, 254, 0.50)",border:"rgba(59, 130, 246, 0.50)",shadow:"0 1px 4px rgba(59, 130, 246, 0.25)"},{hex:"#fecdd3",bg:"rgba(254, 205, 211, 0.48)",border:"rgba(244, 63, 94, 0.50)",shadow:"0 1px 4px rgba(244, 63, 94, 0.25)"}],T={hex:"#fef08a",bg:"rgba(254, 240, 138, 0.48)",border:"rgba(234, 179, 8, 0.60)",shadow:"0 1px 5px rgba(234, 179, 8, 0.30)"},g=(o,u,k)=>{const p=u/100,f=k/100,m=E=>(E+o/30)%12,v=p*Math.min(f,1-f),b=E=>f-v*Math.max(-1,Math.min(m(E)-3,9-m(E),1));return[Math.round(255*b(0)),Math.round(255*b(8)),Math.round(255*b(4))]},F=(o,u,k)=>`#${[o,u,k].map(p=>p.toString(16).padStart(2,"0")).join("")}`,M=o=>{const u=o.replace("#","");return[parseInt(u.slice(0,2),16),parseInt(u.slice(2,4),16),parseInt(u.slice(4,6),16)]},D=o=>{const u=new Set(o.map(p=>p.swatch.hex.toLowerCase()));for(const p of S)if(!u.has(p.hex.toLowerCase()))return p;const k=o.map(p=>M(p.swatch.hex));for(let p=0;p<60;p++){const f=Math.floor(Math.random()*360),m=68+Math.floor(Math.random()*22),v=76+Math.floor(Math.random()*12),[b,E,P]=g(f,m,v),Y=F(b,E,P);if(u.has(Y))continue;if(!k.some(([G,O,V])=>Math.hypot(b-G,E-O,P-V)<32)||p>=45)return{hex:Y,bg:`rgba(${b}, ${E}, ${P}, 0.48)`,border:`rgba(${Math.max(0,b-60)}, ${Math.max(0,E-60)}, ${Math.max(0,P-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,b-60)}, ${Math.max(0,E-60)}, ${Math.max(0,P-60)}, 0.28)`}}for(let p=0;p<360;p++){const[f,m,v]=g(p*37%360,75,82),b=F(f,m,v);if(!u.has(b))return{hex:b,bg:`rgba(${f}, ${m}, ${v}, 0.48)`,border:`rgba(${Math.max(0,f-60)}, ${Math.max(0,m-60)}, ${Math.max(0,v-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,f-60)}, ${Math.max(0,m-60)}, ${Math.max(0,v-60)}, 0.28)`}}return{hex:"#e2e8f0",bg:"rgba(226, 232, 240, 0.48)",border:"rgba(148, 163, 184, 0.55)",shadow:"0 1px 4px rgba(100, 116, 139, 0.25)"}};let i=1,x=!1,A=!1,I=!1;const L=[];let a=[],h=-1,q=null,$=!1,B=document.getElementById(t);B||(B=document.createElement("style"),B.id=t,B.textContent=`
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
      ${n}.${s} > ${r} {
        background: rgba(250, 204, 21, 0.65) !important;
        border-color: rgba(234, 179, 8, 0.95) !important;
        border-width: 1.5px !important;
        box-shadow: 0 2px 8px rgba(234, 179, 8, 0.45) !important;
      }
    `,(document.head||document.documentElement).appendChild(B));const ae=()=>{const o=document.querySelectorAll(n),u=new Set;for(let k=0;k<o.length;k++){const p=o[k],f=p.parentNode;if(!f)continue;const m=p.querySelectorAll(r);for(let v=0;v<m.length;v++)m[v].remove();for(;p.firstChild;)f.insertBefore(p.firstChild,p);f.removeChild(p),u.add(f)}for(const k of u)k.normalize();a=[]},Q=document.createElement("div");Q.id=e,Q.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const be=Q.attachShadow({mode:"open"}),de=document.createElement("style");de.textContent=`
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
  `;const N=document.createElement("div");N.className="panel",N.innerHTML=`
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
  `,be.appendChild(de),be.appendChild(N),document.documentElement.appendChild(Q);const pe=N.querySelector(".header"),se=N.querySelector('[data-role="counter"]'),we=N.querySelector('[data-role="close"]'),X=N.querySelector('[data-role="input"]'),Le=N.querySelector('[data-role="add"]'),j=N.querySelector('[data-role="case"]'),ge=N.querySelector('[data-role="word"]'),he=N.querySelector('[data-role="regex"]'),l=N.querySelector('[data-role="prev"]'),d=N.querySelector('[data-role="next"]'),y=N.querySelector('[data-role="terms"]'),z=N.querySelector('[data-role="clear"]');N.addEventListener("keydown",o=>{o.key!=="Escape"&&o.stopPropagation()});let c=!1,_=0,H=0;pe.addEventListener("pointerdown",o=>{if(o.target.closest("button"))return;c=!0;const u=N.getBoundingClientRect();N.style.left=`${u.left}px`,N.style.top=`${u.top}px`,N.style.right="auto",_=o.clientX-u.left,H=o.clientY-u.top,pe.setPointerCapture(o.pointerId)}),pe.addEventListener("pointermove",o=>{if(!c)return;const u=Math.max(8,Math.min(window.innerWidth-N.offsetWidth-8,o.clientX-_)),k=Math.max(8,Math.min(window.innerHeight-N.offsetHeight-8,o.clientY-H));N.style.left=`${u}px`,N.style.top=`${k}px`}),pe.addEventListener("pointerup",()=>{c=!1});const R=o=>o.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,"").replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\t\r\n ]+/g," "),K=o=>o===32||o===9||o===10||o===13||o===160||o===5760||o>=8192&&o<=8202||o===8239||o===8287||o===12288,ee=o=>o===8203||o===8204||o===8205||o===65279||o===173,ie=o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),U=o=>{if(!o)return null;try{const u=I?o:R(o);let k=I?u:ie(u);A&&(k=`\\b(?:${k})\\b`);const p=x?"g":"gi";return new RegExp(k,p)}catch{return $=!0,null}},te=new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","INPUT","SELECT","SVG"]),ne=new Set(["inline","inline-block","inline-flex","inline-grid","contents"]),We=()=>{const o=document.body;if(!o)return[];const u=new Map,k=G=>{const O=u.get(G);if(O!==void 0)return O;const V=getComputedStyle(G).display,J=!ne.has(V);return u.set(G,J),J},p=[];let f=null,m=[],v=[],b=[],E=!1;const P=()=>{m.length>0&&(p.push({text:m.join(""),nodes:v,offsets:b}),m=[],v=[],b=[]),E=!1},Y=G=>{let O=G;for(;O&&O!==o;){if(k(O))return O;O=O.parentElement}return o},oe=document.createTreeWalker(o,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(G){if(G.nodeType===Node.ELEMENT_NODE){const W=G;if(W.id===e||W.tagName.toLowerCase()===r||te.has(W.tagName))return NodeFilter.FILTER_REJECT;const Z=W.checkVisibility;return typeof Z=="function"&&!Z.call(W)?NodeFilter.FILTER_REJECT:((W.tagName==="BR"||W.tagName==="HR")&&P(),NodeFilter.FILTER_SKIP)}const O=G,V=O.nodeValue;if(!V)return NodeFilter.FILTER_REJECT;const J=O.parentElement;if(!J||J.closest(`#${e}, ${r}`))return NodeFilter.FILTER_REJECT;const ve=Y(J);ve!==f&&(P(),f=ve);for(let W=0;W<V.length;W++){const Z=V.charCodeAt(W);ee(Z)||(K(Z)?E||(m.push(" "),v.push(O),b.push(W),E=!0):(m.push(V[W]),v.push(O),b.push(W),E=!1))}return NodeFilter.FILTER_ACCEPT}});for(;oe.nextNode(););return P(),p},Xe=(o,u,k,p)=>{o.splitText(k);const f=o.splitText(u),m=document.createElement(n),v=document.createElement(r);return v.style.background=p.bg,v.style.border=`1px solid ${p.border}`,v.style.boxShadow=p.shadow,f.parentNode?.insertBefore(m,f),m.appendChild(f),m.appendChild(v),m},Ie=o=>{for(let u=0;u<a.length;u++){const k=u===h;for(const p of a[u].els)p.classList.toggle(s,k)}o&&h>=0&&h<a.length&&a[h].els[0]?.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),$?(se.textContent="Invalid regex",se.className="badge err"):a.length===0?(se.textContent="0 / 0",se.className="badge empty"):(se.textContent=`${h+1} / ${a.length}`,se.className="badge"),l.disabled=a.length===0,d.disabled=a.length===0},ce=(o=!1)=>{ae(),$=!1;for(const f of L)f.count=0;const u=X.value.trim(),k=L.some(f=>x?f.text===u:f.text.toLowerCase()===u.toLowerCase()),p=[];for(const f of L){if(!f.enabled)continue;const m=U(f.text);m&&p.push({id:f.id,regex:m,swatch:f.swatch,term:f})}if(u&&!k){const f=U(u);f&&p.push({id:-1,regex:f,swatch:T})}if(p.length>0){let f=0;for(const m of p){if(f>=5e3)break;const v=We(),b=new Map;for(const E of v){if(f>=5e3)break;m.regex.lastIndex=0;let P;for(;(P=m.regex.exec(E.text))!==null;){if(P[0].length===0){m.regex.lastIndex++;continue}const Y=P.index,oe=P.index+P[0].length-1,G={els:[],orderNode:E.nodes[Y]};let O=Y;for(;O<=oe;){const V=E.nodes[O];let J=O;for(;J+1<=oe&&E.nodes[J+1]===V;)J++;const ve=E.offsets[O],W=E.offsets[J]+1;let Z=b.get(V);Z||(Z=[],b.set(V,Z)),Z.push({node:V,start:ve,end:W,swatch:m.swatch,group:G}),O=J+1}if(a.push(G),m.term&&m.term.count++,f++,f>=5e3)break}}for(const[E,P]of b.entries()){P.sort((Y,oe)=>oe.start-Y.start);for(const Y of P){const oe=Xe(E,Y.start,Y.end,Y.swatch);Y.group.els.unshift(oe)}}}for(const m of a){const v=m.els.length;if(v>1){m.els.sort((b,E)=>{if(b===E)return 0;const P=b.compareDocumentPosition(E);return P&Node.DOCUMENT_POSITION_FOLLOWING?-1:P&Node.DOCUMENT_POSITION_PRECEDING?1:0});for(let b=0;b<v;b++)b===0?m.els[b].classList.add("sg-seg-first"):b===v-1?m.els[b].classList.add("sg-seg-last"):m.els[b].classList.add("sg-seg-mid")}}p.length>1&&a.length>1&&a.sort((m,v)=>{const b=m.els[0],E=v.els[0];if(!b||!E||b===E)return 0;const P=b.compareDocumentPosition(E);return P&Node.DOCUMENT_POSITION_FOLLOWING?-1:P&Node.DOCUMENT_POSITION_PRECEDING?1:0})}a.length===0?h=-1:(!o||h<0||h>=a.length)&&(h=0),Ne(),Ie(!1)},Ne=()=>{if(y.innerHTML="",L.length===0){const o=document.createElement("div");o.className="empty-state",o.textContent="Add multiple keywords above to highlight them together.",y.appendChild(o);return}for(const o of L){const u=document.createElement("div");u.className=`term-row${o.enabled?"":" muted"}`;const k=document.createElement("div");k.className="term-left";const p=document.createElement("span");p.className="dot",p.style.background=o.swatch.hex,p.title=o.enabled?"Click to mute term":"Click to enable term",p.addEventListener("click",()=>{o.enabled=!o.enabled,ce()});const f=document.createElement("span");f.className="term-text",f.textContent=o.text,f.title=o.text,k.appendChild(p),k.appendChild(f);const m=document.createElement("div");m.className="term-right";const v=document.createElement("span");v.className="term-count",v.textContent=String(o.count);const b=document.createElement("button");b.className="rm-btn",b.textContent="×",b.title="Remove term",b.addEventListener("click",()=>{const E=L.findIndex(P=>P.id===o.id);E>=0&&(L.splice(E,1),ce())}),m.appendChild(v),m.appendChild(b),u.appendChild(k),u.appendChild(m),y.appendChild(u)}},_e=o=>{const u=o.trim();if(!u)return;L.some(p=>x?p.text===u:p.text.toLowerCase()===u.toLowerCase())||L.push({id:i++,text:u,swatch:D(L),enabled:!0,count:0}),X.value="",ce()},ye=o=>{a.length!==0&&(h=(h+o+a.length)%a.length,Ie(!0))};Le.addEventListener("click",()=>{_e(X.value),X.focus()}),X.addEventListener("input",()=>{q!==null&&window.clearTimeout(q),q=window.setTimeout(()=>ce(),120)}),X.addEventListener("keydown",o=>{if(o.key==="Enter"){if(o.preventDefault(),o.shiftKey){ye(-1);return}X.value.trim()?_e(X.value):ye(1)}}),j.addEventListener("click",()=>{x=!x,j.classList.toggle("on",x),ce()}),ge.addEventListener("click",()=>{A=!A,ge.classList.toggle("on",A),ce()}),he.addEventListener("click",()=>{I=!I,he.classList.toggle("on",I),ce()}),l.addEventListener("click",()=>ye(-1)),d.addEventListener("click",()=>ye(1)),z.addEventListener("click",()=>{L.length=0,X.value="",ce(),X.focus()});const Pe=o=>{o.key==="Escape"&&(ke(),Q.remove())};window.addEventListener("keydown",Pe,!0);const ke=()=>{q!==null&&window.clearTimeout(q),window.removeEventListener("keydown",Pe,!0),ae(),B?.remove()};Q.__cleanup=ke,we.addEventListener("click",()=>{ke(),Q.remove()}),Ne(),window.setTimeout(()=>X.focus(),30)}const me=new Set;chrome.debugger.onDetach.addListener(e=>{e.tabId!=null&&me.delete(e.tabId)});chrome.tabs.onRemoved.addListener(e=>{me.delete(e)});async function Oe(e){me.has(e)||(await chrome.debugger.attach({tabId:e},"1.3"),me.add(e))}async function Fe(e){if(me.has(e)){me.delete(e);try{await chrome.debugger.detach({tabId:e})}catch{}}}async function He(e,t,n){await Oe(e);const r={tabId:e};await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mouseMoved",x:t,y:n,button:"none",buttons:0}),await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mousePressed",x:t,y:n,button:"left",buttons:1,clickCount:1}),await chrome.debugger.sendCommand(r,"Input.dispatchMouseEvent",{type:"mouseReleased",x:t,y:n,button:"left",buttons:0,clickCount:1})}function je(){const e="super-god-ocr-capture-host",t=document.getElementById(e);if(t){t.remove();return}const n=document.createElement("div");n.id=e,n.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;";const r=n.attachShadow({mode:"open"}),s=document.createElement("style");s.textContent=`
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
  `,r.appendChild(s);const w=document.createElement("div");w.className="overlay";const C=document.createElement("div");C.className="banner",C.textContent="Drag to select text region for OCR (Esc to cancel)";const S=document.createElement("div");S.className="selection",r.appendChild(w),r.appendChild(S),r.appendChild(C),(document.body||document.documentElement).appendChild(n);let T=0,g=0,F=!1;const M=()=>{window.removeEventListener("keydown",D,!0),n.remove()},D=i=>{i.key==="Escape"&&(i.preventDefault(),M())};window.addEventListener("keydown",D,!0),w.addEventListener("mousedown",i=>{i.preventDefault(),F=!0,T=i.clientX,g=i.clientY,S.style.display="block",S.style.left=`${T}px`,S.style.top=`${g}px`,S.style.width="0px",S.style.height="0px"}),w.addEventListener("mousemove",i=>{if(!F)return;const x=Math.min(T,i.clientX),A=Math.min(g,i.clientY),I=Math.abs(i.clientX-T),L=Math.abs(i.clientY-g);S.style.left=`${x}px`,S.style.top=`${A}px`,S.style.width=`${I}px`,S.style.height=`${L}px`}),w.addEventListener("mouseup",i=>{if(!F)return;F=!1;const x=Math.min(T,i.clientX),A=Math.min(g,i.clientY),I=Math.abs(i.clientX-T),L=Math.abs(i.clientY-g);M(),!(I<8||L<8)&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{chrome.runtime.sendMessage({type:"OCR_CAPTURE_REGION",rect:{x,y:A,width:I,height:L,dpr:window.devicePixelRatio||1}})})})})}const re="autoLogin:activeFlows",$e="autoLogin:cooldowns",Je=9e4,Qe=20;function Ze(e){return e.some(n=>n.id===Me.id||n.urlPattern.includes("login.microsoftonline.com"))?e.map(n=>n.id===Me.id&&n.skipIfPasswordVisible===void 0?{...n,skipIfPasswordVisible:!0}:n):[...e,Me]}async function Be(){try{const t=(await chrome.storage.local.get(De))[De];return t?{enabled:t.enabled??le.enabled,accountDomains:Array.isArray(t.accountDomains)&&t.accountDomains.length>0?t.accountDomains:le.accountDomains,cooldownMs:typeof t.cooldownMs=="number"?t.cooldownMs:le.cooldownMs,maxWaitMs:typeof t.maxWaitMs=="number"?t.maxWaitMs:le.maxWaitMs,rules:Array.isArray(t.rules)?Ze(t.rules):le.rules}:le}catch{return le}}async function ue(e){try{const t=await chrome.storage.local.get(Ee),n=Array.isArray(t[Ee])?t[Ee]:[],r=[e,...n].slice(0,Qe);await chrome.storage.local.set({[Ee]:r})}catch{}}async function fe(e){try{return(await chrome.storage.session.get(e))[e]??{}}catch{return{}}}async function xe(e,t){try{await chrome.storage.session.set({[e]:t})}catch{}}function et(e,t,n,r){if(n){const i=document.querySelector('input[type="password"]:not(.moveOffScreen)');if(i&&i.offsetParent!==null)return{found:!1,stop:!0,reason:"Password screen detected"};const x=document.querySelector("#usernameError, #passwordError, .alert-error");if(x&&x.offsetParent!==null)return{found:!1,stop:!0,reason:"Error screen detected"}}const s=i=>{const x=i;if(x.offsetParent===null&&getComputedStyle(x).position!=="fixed")return!1;const A=x.getBoundingClientRect();return A.width>0&&A.height>0},w=i=>i.disabled===!0||i.getAttribute("aria-disabled")==="true",C=i=>{const x=i.value;return(i.textContent||x||i.getAttribute("aria-label")||i.getAttribute("data-test-id")||"").replace(/\s+/g," ").trim()},S=()=>{if(t&&t.trim()){const h=document.querySelector(t.trim());if(h&&s(h)&&!w(h))return h}const i=e.map(h=>h.trim().toLowerCase()).filter(Boolean);if(i.length===0)return null;const x=Array.from(document.querySelectorAll('button, a, [role="button"], input[type="submit"], input[type="button"], [data-test-id]')).filter(h=>s(h)&&!w(h)&&!h.closest("#otherTile")),A=[],I=[];for(const h of i)for(const q of x){const $=(q.getAttribute("data-test-id")||"").toLowerCase(),B=C(q).toLowerCase();B===h||$===h?A.push(q):(B.includes(h)||$.includes(h))&&I.push(q)}const L=A.length>0?A:I;return L.length===0?null:L.find(h=>(h.textContent||"").toLowerCase().includes("signed in"))??L[0]},T=i=>{const x=i.trim();if(!x)return null;if(/^[#.[a-z]/i.test(x)&&(x.startsWith("#")||x.startsWith(".")||x.startsWith("[")||x.includes(">")))try{const a=document.querySelector(x);if(a&&s(a)&&!w(a))return a}catch{}const A=x.toLowerCase(),I=Array.from(document.querySelectorAll("input, textarea")).filter(a=>s(a)&&!w(a)&&a.type!=="hidden"),L=a=>{const h=[a.placeholder||"",a.name||"",a.id||"",a.getAttribute("aria-label")||""];if(a.id){const B=document.querySelector(`label[for="${CSS.escape(a.id)}"]`);B?.textContent&&h.push(B.textContent)}const q=a.closest("label");q?.textContent&&h.push(q.textContent);const $=a.previousElementSibling;return $?.textContent&&h.push($.textContent),h.map(B=>B.replace(/\s+/g," ").trim().toLowerCase()).filter(Boolean)};for(const a of I)if(L(a).some(h=>h===A))return a;for(const a of I)if(L(a).some(h=>h.includes(A)))return a;return null},g=(i,x)=>{const A=i instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,I=Object.getOwnPropertyDescriptor(A,"value")?.set;i.focus(),I?I.call(i,x):i.value=x,i.dispatchEvent(new Event("input",{bubbles:!0})),i.dispatchEvent(new Event("change",{bubbles:!0})),i.dispatchEvent(new Event("blur",{bubbles:!0}))},F=[];for(const i of r){if(!i.match.trim())continue;const x=T(i.match);if(!x)return{found:!1};const A=(x.placeholder||"").trim()||i.match.trim();F.push({el:x,value:i.value,label:A})}const M=S();if(!M)return{found:!1};for(const i of F)g(i.el,i.value);M.scrollIntoView({block:"center",inline:"center"});const D=M.getBoundingClientRect();return{found:!0,label:C(M),filledLabels:F.map(i=>i.label),x:Math.round(D.left+D.width/2),y:Math.round(D.top+D.height/2)}}async function tt(e,t,n,r,s){const C=Date.now()+Math.max(1e3,s);for(;;){try{const g=await chrome.tabs.get(e);if(!g.url||!/^https?:\/\//i.test(g.url)||!Ce(g.url,t.urlPattern))return{found:!1,stop:!0,reason:"Tab navigated away from rule URL"}}catch{return{found:!1,stop:!0,reason:"Tab closed"}}const T=(await chrome.scripting.executeScript({target:{tabId:e},func:n,args:r}))?.[0]?.result??{found:!1};if(T.found||T.stop)return T;if(Date.now()>=C)return{found:!1,reason:`Target not found within ${Math.round(s/1e3)}s`};await new Promise(g=>setTimeout(g,500))}}async function nt(e,t,n){try{await He(e,t,n)}finally{await Fe(e)}}async function ot(e,t){const n=await fe(re),r=String(e),s=n[r];if(!s||s.expiresAt<Date.now()||s.postLoginHandled||!s.postLoginRedirectUrl?.trim())return!1;const w=s.postLoginRedirectUrl.trim();if(t===w)return!1;const C=s.postLoginLandedPattern?.trim();return(C?Ce(t,C):!1)?(n[r]={...s,postLoginHandled:!0},await xe(re,n),await chrome.tabs.update(e,{url:w}),await ue({timestamp:Date.now(),ruleName:s.rootRuleName,step:"post-login-redirect",detail:`Redirected to ${w}`}),!0):!1}async function ze(e,t,n,r,s){const w=await fe(re),C=String(e),S=w[C],T=!!(S&&S.expiresAt>Date.now());if(n.onlyWhenChained){if(!s&&(!T||S.handledChainedRuleIds.includes(n.id)))return!1}else{const F=Date.now(),M=await fe($e),D=`${e}:${n.id}`,i=M[D]??0;if(!s&&F-i<r.cooldownMs)return!1;M[D]=F,await xe($e,M)}const g=n.textPatterns.length>0?n.textPatterns:n.onlyWhenChained?r.accountDomains:Ke;try{const F=(n.fields??[]).filter(D=>D.match.trim().length>0),M=await tt(e,n,et,[g,n.customSelector??"",!!n.skipIfPasswordVisible,F],r.maxWaitMs);if(M.found&&typeof M.x=="number"&&typeof M.y=="number"){const D=await fe(re);return n.onlyWhenChained&&D[C]?D[C]={...D[C],handledChainedRuleIds:[...D[C].handledChainedRuleIds,n.id]}:D[C]={rootRuleId:n.id,rootRuleName:n.name,postLoginLandedPattern:n.postLoginLandedPattern,postLoginRedirectUrl:n.postLoginRedirectUrl,expiresAt:Date.now()+Je,handledChainedRuleIds:[],postLoginHandled:!1},await xe(re,D),M.filledLabels&&M.filledLabels.length>0&&(await ue({timestamp:Date.now(),ruleName:n.name,step:"fields-filled",detail:`Filled: ${M.filledLabels.join(", ")}`}),await new Promise(i=>setTimeout(i,350))),await nt(e,M.x,M.y),await ue({timestamp:Date.now(),ruleName:n.name,step:"rule-clicked",detail:`CDP clicked "${M.label??g[0]??"target"}" at (${M.x}, ${M.y})`}),!0}return await ue({timestamp:Date.now(),ruleName:n.name,step:"skipped",detail:M.reason??`No match for "${g.join(", ")}" on ${t}`}),!1}catch(F){return await ue({timestamp:Date.now(),ruleName:n.name,step:"error",detail:F instanceof Error?F.message:"Missing host permission or script error"}),!1}}async function rt(e,t,n=!1){const r=await Be();if(!r.enabled)return{ok:!1,message:"Auto Login is paused"};const s=r.rules.find(w=>w.enabled&&Ce(t,w.urlPattern));return s?(await ze(e,t,s,r,n),{ok:!0,message:`Ran rule: ${s.name}`}):(n&&await ue({timestamp:Date.now(),ruleName:"Manual Test",step:"skipped",detail:`No enabled rule matched: ${t}`}),{ok:!1,message:"Current URL does not match any enabled rule"})}function Re(e,t){!t||!/^https?:\/\//i.test(t)||(async()=>{const n=await Be();if(!(!n.enabled||await ot(e,t))){for(const s of n.rules)if(!(!s.enabled||!Ce(t,s.urlPattern))){await ze(e,t,s,n,!1);break}}})()}function at(){chrome.webNavigation.onDOMContentLoaded.addListener(e=>{e.frameId===0&&Re(e.tabId,e.url)}),chrome.webNavigation.onHistoryStateUpdated.addListener(e=>{e.frameId===0&&Re(e.tabId,e.url)}),chrome.tabs.onCreated.addListener(e=>{e.id==null||e.openerTabId==null||(async()=>{const t=await fe(re),n=t[String(e.openerTabId)];!n||n.expiresAt<Date.now()||(t[String(e.id)]={...n},await xe(re,t))})()}),chrome.tabs.onRemoved.addListener(e=>{(async()=>{const t=await fe(re);t[String(e)]&&(delete t[String(e)],await xe(re,t))})()})}const Se="feat:settings:config",st=500,it=460;async function Te(e,t,n){const s=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(w=>w.active);return s?.id?!s.url||/^(chrome|edge|about|chrome-extension):/i.test(s.url)?{ok:!1,message:`${t} cannot run on browser internal pages`}:(await chrome.scripting.executeScript({target:{tabId:s.id},func:e}),{ok:!0,message:n}):{ok:!1,message:"No active browser tab found"}}const ct={"sort-tabs":async()=>{const{sortedCount:e,windowCount:t}=await Ye();return{ok:!0,message:`Sorted ${e} tab(s) across ${t} window(s)`}},"auto-click":()=>Te(Ge,"Auto Click","Auto Click menu toggled"),"search-screen":()=>Te(Ve,"Search Screen","Search Screen menu toggled"),"ocr-capture-start":()=>Te(je,"Screen scan","Select a region on screen"),"auto-login-test":async()=>{const t=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(n=>n.active);return!t?.id||!t.url||!/^https?:\/\//i.test(t.url)?{ok:!1,message:"Active tab is not an HTTP/HTTPS page"}:await rt(t.id,t.url,!0)}};async function Ue(){const e=await chrome.windows.getCurrent(),t=st+16,n=it+36,r=Math.round((e.left??0)+((e.width??1200)-t)/2),s=Math.round((e.top??0)+((e.height??800)-n)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:t,height:n,left:r,top:s,focused:!0})}async function Ae(){try{const t=(await chrome.storage.local.get(Se))[Se];return t?.launchMode==="centered-window"||t?.launchMode==="side-panel"?t.launchMode:"popup"}catch{return"popup"}}async function qe(e){try{const t=e??await Ae();await chrome.action.setPopup({popup:t==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:t==="side-panel"})}catch{}}qe();at();chrome.storage.onChanged.addListener((e,t)=>{if(t!=="local")return;const n=e[Se];if(n){const r=n.newValue;qe(r?.launchMode??"popup")}});chrome.action.onClicked.addListener(async()=>{await Ae()==="centered-window"&&await Ue()});chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="AUTO_CLICK_CDP_ATTACH"||e?.type==="AUTO_CLICK_CDP_DETACH"||e?.type==="AUTO_CLICK_CDP_CLICK"?((async()=>{const r=t.tab?.id;if(r==null){n({ok:!1,message:"No sender tab"});return}try{e.type==="AUTO_CLICK_CDP_ATTACH"?await Oe(r):e.type==="AUTO_CLICK_CDP_DETACH"?await Fe(r):await He(r,e.x,e.y),n({ok:!0})}catch(s){n({ok:!1,message:s instanceof Error?s.message:"CDP error"})}})(),!0):e?.type==="OCR_CAPTURE_REGION"?((async()=>{try{const r=t.tab?.windowId,s=await chrome.tabs.captureVisibleTab(r,{format:"png"});if(await chrome.storage.local.set({"shell:pendingOcrCapture":{dataUrl:s,rect:e.rect},"shell:pendingFeature":"ocr"}),await Ae()==="popup"&&typeof chrome.action.openPopup=="function")try{await chrome.action.openPopup({windowId:r});return}catch{}await Ue()}catch{}})(),!1):e?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const r=ct[e.actionId];if(!r){n({ok:!1,message:`Unknown action: ${e.actionId}`});return}const s=await r(e.payload);n(s)}catch(r){n({ok:!1,message:r instanceof Error?r.message:"Service worker error"})}})(),!0));
