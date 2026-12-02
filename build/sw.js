async function Ne(){const t=await chrome.tabs.query({}),u=new Map;for(const s of t){if(s.windowId===void 0)continue;const g=u.get(s.windowId)??[];g.push(s),u.set(s.windowId,g)}let f=0;for(const[,s]of u){const g=[...s].sort((M,D)=>{const N=M.url??"",S=D.url??"";return N!==S?N.localeCompare(S):(M.id??0)-(D.id??0)});for(let M=0;M<g.length;M++){const D=g[M];D.id!==void 0&&D.index!==M&&(await chrome.tabs.move(D.id,{index:M}),f++)}}return{sortedCount:f,windowCount:u.size}}function _e(){const t="super-god-autoclick-host",u=document.getElementById(t);if(u){u.__cleanup?.(),u.remove();return}const s=(()=>{const o=document.createElement("div"),r=Math.floor(window.innerWidth/2),b=Math.floor(window.innerHeight/2),I=150,n=performance.now();for(let Q=0;Q<I;Q++)document.elementFromPoint(r,b),o.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0}));const T=Math.max(.5,performance.now()-n)/I,O=Math.floor(4/T*60);return Math.min(240,Math.max(20,O))})(),g=document.createElement("div");g.id=t,g.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const M=g.attachShadow({mode:"open"}),D=document.createElement("style");D.textContent=`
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
  `,M.appendChild(D);const N=document.createElement("div"),S=document.createElement("div");S.className="picker",S.innerHTML='<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';const w=document.createElement("div");w.className="panel",w.innerHTML=`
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
  `,M.appendChild(N),M.appendChild(S),M.appendChild(w),(document.body||document.documentElement).appendChild(g);const V=w.querySelector(".header"),ie=w.querySelector(".cap"),ne=w.querySelector(".body"),A=w.querySelector(".add"),U=w.querySelector(".close"),X=w.querySelector(".start-all"),P=w.querySelector(".trusted-btn"),C=w.querySelector(".hint");let d=[],H=1,J=0,_=!1,W=!1,oe=0;const j=o=>{const r=o?d.filter(n=>n.active):d,b=r.filter(n=>n.most).length;if(b===0)return 0;const I=r.filter(n=>!n.most).reduce((n,y)=>n+y.cps,0);return Math.max(1,Math.floor(Math.max(0,s-I)/b))},pe=(o,r)=>o.most?r:Math.min(s,Math.max(1,o.cps)),ce=()=>{for(const o of d)o.active=!1;Y()},v=(o,r,b)=>{const n=o.elementsFromPoint(r,b).find(y=>y!==g&&!g.contains(y));if(!n)return null;if(n.tagName==="IFRAME")try{const y=n,T=y.contentDocument;if(T){const k=y.getBoundingClientRect(),O=v(T,r-k.left,b-k.top);if(O)return O}}catch{}return{doc:o,el:n,x:r,y:b}},le=(o,r)=>{const b=v(document,o,r);if(!b)return;const I=b.doc.defaultView||window,n=Math.round((I.screenX??0)+b.x),y=Math.round((I.screenY??0)+b.y),T={bubbles:!0,cancelable:!0,composed:!0,view:I,clientX:b.x,clientY:b.y,screenX:n,screenY:y,button:0},k={...T,pointerId:1,pointerType:"mouse",isPrimary:!0,width:1,height:1};b.el.dispatchEvent(new PointerEvent("pointermove",{...k,buttons:0})),b.el.dispatchEvent(new MouseEvent("mousemove",{...T,buttons:0})),b.el.dispatchEvent(new PointerEvent("pointerdown",{...k,buttons:1,pressure:.5})),b.el.dispatchEvent(new MouseEvent("mousedown",{...T,buttons:1,detail:1})),b.el.dispatchEvent(new PointerEvent("pointerup",{...k,buttons:0,pressure:0})),b.el.dispatchEvent(new MouseEvent("mouseup",{...T,buttons:0,detail:1})),b.el.dispatchEvent(new MouseEvent("click",{...T,buttons:0,detail:1}))},re=(o,r)=>{W||(W=!0,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_CLICK",x:o,y:r}).then(b=>{W=!1,b?.ok||(_=!1,P.classList.remove("on"),C.textContent=b?.message?"CDP detached":"CDP error",ce())}).catch(()=>{W=!1,_=!1,P.classList.remove("on"),C.textContent="CDP error",ce()}))};let fe=performance.now();const F=o=>{const r=o-fe;fe=o;const b=performance.now(),I=r>28?1.5:4;if(d.filter(y=>y.active).length>0){const y=j(!0),T=_?1:8;let k=!1;for(let O=0;O<T&&!k;O++){let Q=!1;for(let ae=0;ae<d.length;ae++){const $=d[(oe+ae)%d.length];if(!$.active)continue;const ee=1e3/pe($,y);if($.nextAt===0&&($.nextAt=o),!($.nextAt>o)){if(_&&W){k=!0;break}if(!_&&performance.now()-b>=I){$.nextAt=o+ee,k=!0;break}if(_?re($.x,$.y):le($.x,$.y),$.totalClicks+=1,$.nextAt+=ee,o-$.nextAt>200&&($.nextAt=o+ee),Q=!0,_){oe=(oe+ae+1)%d.length,k=!0;break}}}if(!Q)break}!_&&d.length>0&&(oe=(oe+1)%d.length)}J=requestAnimationFrame(F)};J=requestAnimationFrame(F);const he=o=>{const r=document.createElement("div");return r.className="marker",r.textContent=String(o.id),r.style.left=`${o.x}px`,r.style.top=`${o.y}px`,r.addEventListener("mousedown",b=>{b.preventDefault(),b.stopPropagation();const I=y=>{o.x=Math.round(Math.min(Math.max(4,y.clientX),window.innerWidth-4)),o.y=Math.round(Math.min(Math.max(4,y.clientY),window.innerHeight-4)),r.style.left=`${o.x}px`,r.style.top=`${o.y}px`},n=()=>{window.removeEventListener("mousemove",I),window.removeEventListener("mouseup",n),Y()};window.addEventListener("mousemove",I),window.addEventListener("mouseup",n)}),N.appendChild(r),r};function Y(){for(const n of d)n.markerEl.classList.toggle("running",n.active);const o=d.some(n=>n.active);if(X.textContent=o?"Stop All":"Start All",X.classList.toggle("stop",o),d.length===0){ie.textContent="0",ne.innerHTML='<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';return}const r=j(o),I=(o?d.filter(n=>n.active):d).reduce((n,y)=>n+pe(y,r),0);ie.textContent=String(I),ne.innerHTML="";for(const n of d){const y=d.reduce((Z,ee)=>ee.id!==n.id&&!ee.most?Z+ee.cps:Z,0),T=Math.max(1,s-y),k=document.createElement("div");k.className="row",k.innerHTML=`
        <div class="row-top">
          <span><b>#${n.id}</b> <span class="coord">(${n.x}, ${n.y})</span></span>
          ${n.most?`<span class="most-note">Most (~${r}/s)</span>`:`<span class="coord">${n.cps}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${T}" value="${n.most?r:n.cps}" ${n.most?"disabled":""} />
          <button type="button" class="most-btn ${n.most?"on":""}">Most</button>
          <button type="button" class="mini-btn ${n.active?"run":""}">${n.active?"Pause":"Start"}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;const O=k.querySelector(".cps-input"),Q=k.querySelector(".most-btn"),ae=k.querySelectorAll(".mini-btn")[0],$=k.querySelector(".del");O.addEventListener("change",()=>{const Z=Number(O.value)||1;n.cps=Math.min(T,Math.max(1,Math.round(Z))),Y()}),Q.addEventListener("click",()=>{n.most=!n.most,Y()}),ae.addEventListener("click",()=>{n.active=!n.active,n.nextAt=0,Y()}),$.addEventListener("click",()=>{n.markerEl.remove(),d=d.filter(Z=>Z.id!==n.id),Y()}),ne.appendChild(k)}}V.addEventListener("mousedown",o=>{if(o.target.closest("button"))return;o.preventDefault();const r=w.getBoundingClientRect();w.style.right="auto",w.style.bottom="auto",w.style.left=`${r.left}px`,w.style.top=`${r.top}px`;const b=o.clientX-r.left,I=o.clientY-r.top,n=T=>{const k=Math.min(Math.max(8,T.clientX-b),window.innerWidth-r.width-8),O=Math.min(Math.max(8,T.clientY-I),window.innerHeight-r.height-8);w.style.left=`${k}px`,w.style.top=`${O}px`},y=()=>{window.removeEventListener("mousemove",n),window.removeEventListener("mouseup",y)};window.addEventListener("mousemove",n),window.addEventListener("mouseup",y)}),A.addEventListener("click",()=>{S.classList.add("active")}),S.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation(),S.classList.remove("active");const r={id:H++,x:Math.round(o.clientX),y:Math.round(o.clientY),cps:Math.min(10,s),most:!1,active:!1,nextAt:0,totalClicks:0,markerEl:null};r.markerEl=he(r),d.push(r),Y()}),P.addEventListener("click",()=>{if(_){_=!1,P.classList.remove("on"),C.textContent="Esc: Stop",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{});return}C.textContent="Attaching CDP...",chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_ATTACH"}).then(o=>{if(!o?.ok){_=!1,P.classList.remove("on"),C.textContent="CDP failed";return}_=!0,P.classList.add("on"),C.textContent="CDP Trusted"}).catch(()=>{_=!1,P.classList.remove("on"),C.textContent="CDP failed"})}),X.addEventListener("click",()=>{const o=d.some(r=>r.active);for(const r of d)r.active=!o,r.nextAt=0;Y()});const ue=o=>{if(o.key==="Escape"){if(S.classList.contains("active")){S.classList.remove("active");return}d.some(r=>r.active)&&ce()}};window.addEventListener("keydown",ue,!0);const be=()=>{cancelAnimationFrame(J),window.removeEventListener("keydown",ue,!0),_&&(_=!1,chrome.runtime.sendMessage({type:"AUTO_CLICK_CDP_DETACH"}).catch(()=>{}))};g.__cleanup=be,U.addEventListener("click",()=>{be(),g.remove()}),Y()}function $e(){const t="super-god-search-host",u="super-god-search-hl-style",f="sg-hl",s="sg-hl-content",g="sg-hl-active",D=document.getElementById(t);if(D){D.__cleanup?.(),D.remove();return}const N=[{hex:"#a5f3fc",bg:"rgba(165, 243, 252, 0.45)",border:"rgba(6, 182, 212, 0.55)",shadow:"0 1px 4px rgba(6, 182, 212, 0.28)"},{hex:"#fbcfe8",bg:"rgba(251, 207, 232, 0.48)",border:"rgba(236, 72, 153, 0.50)",shadow:"0 1px 4px rgba(236, 72, 153, 0.25)"},{hex:"#bbf7d0",bg:"rgba(187, 247, 208, 0.48)",border:"rgba(34, 197, 94, 0.50)",shadow:"0 1px 4px rgba(34, 197, 94, 0.25)"},{hex:"#ddd6fe",bg:"rgba(221, 214, 254, 0.50)",border:"rgba(139, 92, 246, 0.50)",shadow:"0 1px 4px rgba(139, 92, 246, 0.25)"},{hex:"#fed7aa",bg:"rgba(254, 215, 170, 0.50)",border:"rgba(249, 115, 22, 0.50)",shadow:"0 1px 4px rgba(249, 115, 22, 0.25)"},{hex:"#bfdbfe",bg:"rgba(191, 219, 254, 0.50)",border:"rgba(59, 130, 246, 0.50)",shadow:"0 1px 4px rgba(59, 130, 246, 0.25)"},{hex:"#fecdd3",bg:"rgba(254, 205, 211, 0.48)",border:"rgba(244, 63, 94, 0.50)",shadow:"0 1px 4px rgba(244, 63, 94, 0.25)"}],S={hex:"#fef08a",bg:"rgba(254, 240, 138, 0.48)",border:"rgba(234, 179, 8, 0.60)",shadow:"0 1px 5px rgba(234, 179, 8, 0.30)"},w=(e,i,x)=>{const a=i/100,c=x/100,l=h=>(h+e/30)%12,m=a*Math.min(c,1-c),p=h=>c-m*Math.max(-1,Math.min(l(h)-3,9-l(h),1));return[Math.round(255*p(0)),Math.round(255*p(8)),Math.round(255*p(4))]},V=(e,i,x)=>`#${[e,i,x].map(a=>a.toString(16).padStart(2,"0")).join("")}`,ie=e=>{const i=e.replace("#","");return[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)]},ne=e=>{const i=new Set(e.map(a=>a.swatch.hex.toLowerCase()));for(const a of N)if(!i.has(a.hex.toLowerCase()))return a;const x=e.map(a=>ie(a.swatch.hex));for(let a=0;a<60;a++){const c=Math.floor(Math.random()*360),l=68+Math.floor(Math.random()*22),m=76+Math.floor(Math.random()*12),[p,h,E]=w(c,l,m),z=V(p,h,E);if(i.has(z))continue;if(!x.some(([B,L,q])=>Math.hypot(p-B,h-L,E-q)<32)||a>=45)return{hex:z,bg:`rgba(${p}, ${h}, ${E}, 0.48)`,border:`rgba(${Math.max(0,p-60)}, ${Math.max(0,h-60)}, ${Math.max(0,E-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,p-60)}, ${Math.max(0,h-60)}, ${Math.max(0,E-60)}, 0.28)`}}for(let a=0;a<360;a++){const[c,l,m]=w(a*37%360,75,82),p=V(c,l,m);if(!i.has(p))return{hex:p,bg:`rgba(${c}, ${l}, ${m}, 0.48)`,border:`rgba(${Math.max(0,c-60)}, ${Math.max(0,l-60)}, ${Math.max(0,m-60)}, 0.55)`,shadow:`0 1px 4px rgba(${Math.max(0,c-60)}, ${Math.max(0,l-60)}, ${Math.max(0,m-60)}, 0.28)`}}return{hex:"#e2e8f0",bg:"rgba(226, 232, 240, 0.48)",border:"rgba(148, 163, 184, 0.55)",shadow:"0 1px 4px rgba(100, 116, 139, 0.25)"}};let A=1,U=!1,X=!1,P=!1;const C=[];let d=[],H=-1,J=null,_=!1,W=document.getElementById(u);W||(W=document.createElement("style"),W.id=u,W.textContent=`
      ${f} {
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
      ${s} {
        position: absolute !important;
        inset: -1px -2px !important;
        border-radius: 4px !important;
        pointer-events: none !important;
        box-sizing: border-box !important;
        z-index: -1 !important;
      }
      ${f}.sg-seg-first > ${s} {
        right: 0 !important;
        border-right: none !important;
        border-top-right-radius: 0 !important;
        border-bottom-right-radius: 0 !important;
        clip-path: inset(-10px 0 -10px -10px) !important;
      }
      ${f}.sg-seg-mid > ${s} {
        left: 0 !important;
        right: 0 !important;
        border-left: none !important;
        border-right: none !important;
        border-radius: 0 !important;
        clip-path: inset(-10px 0 -10px 0) !important;
      }
      ${f}.sg-seg-last > ${s} {
        left: 0 !important;
        border-left: none !important;
        border-top-left-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
        clip-path: inset(-10px -10px -10px 0) !important;
      }
      ${f}.${g} > ${s} {
        background: rgba(250, 204, 21, 0.65) !important;
        border-color: rgba(234, 179, 8, 0.95) !important;
        border-width: 1.5px !important;
        box-shadow: 0 2px 8px rgba(234, 179, 8, 0.45) !important;
      }
    `,(document.head||document.documentElement).appendChild(W));const oe=()=>{const e=document.querySelectorAll(f),i=new Set;for(let x=0;x<e.length;x++){const a=e[x],c=a.parentNode;if(!c)continue;const l=a.querySelectorAll(s);for(let m=0;m<l.length;m++)l[m].remove();for(;a.firstChild;)c.insertBefore(a.firstChild,a);c.removeChild(a),i.add(c)}for(const x of i)x.normalize();d=[]},j=document.createElement("div");j.id=t,j.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;";const pe=j.attachShadow({mode:"open"}),ce=document.createElement("style");ce.textContent=`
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
  `;const v=document.createElement("div");v.className="panel",v.innerHTML=`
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
  `,pe.appendChild(ce),pe.appendChild(v),document.documentElement.appendChild(j);const le=v.querySelector(".header"),re=v.querySelector('[data-role="counter"]'),fe=v.querySelector('[data-role="close"]'),F=v.querySelector('[data-role="input"]'),he=v.querySelector('[data-role="add"]'),Y=v.querySelector('[data-role="case"]'),ue=v.querySelector('[data-role="word"]'),be=v.querySelector('[data-role="regex"]'),o=v.querySelector('[data-role="prev"]'),r=v.querySelector('[data-role="next"]'),b=v.querySelector('[data-role="terms"]'),I=v.querySelector('[data-role="clear"]');v.addEventListener("keydown",e=>{e.key!=="Escape"&&e.stopPropagation()});let n=!1,y=0,T=0;le.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;n=!0;const i=v.getBoundingClientRect();v.style.left=`${i.left}px`,v.style.top=`${i.top}px`,v.style.right="auto",y=e.clientX-i.left,T=e.clientY-i.top,le.setPointerCapture(e.pointerId)}),le.addEventListener("pointermove",e=>{if(!n)return;const i=Math.max(8,Math.min(window.innerWidth-v.offsetWidth-8,e.clientX-y)),x=Math.max(8,Math.min(window.innerHeight-v.offsetHeight-8,e.clientY-T));v.style.left=`${i}px`,v.style.top=`${x}px`}),le.addEventListener("pointerup",()=>{n=!1});const k=e=>e.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,"").replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\t\r\n ]+/g," "),O=e=>e===32||e===9||e===10||e===13||e===160||e===5760||e>=8192&&e<=8202||e===8239||e===8287||e===12288,Q=e=>e===8203||e===8204||e===8205||e===65279||e===173,ae=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),$=e=>{if(!e)return null;try{const i=P?e:k(e);let x=P?i:ae(i);X&&(x=`\\b(?:${x})\\b`);const a=U?"g":"gi";return new RegExp(x,a)}catch{return _=!0,null}},Z=new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","INPUT","SELECT","SVG"]),ee=new Set(["inline","inline-block","inline-flex","inline-grid","contents"]),Ae=()=>{const e=document.body;if(!e)return[];const i=new Map,x=B=>{const L=i.get(B);if(L!==void 0)return L;const q=getComputedStyle(B).display,K=!ee.has(q);return i.set(B,K),K},a=[];let c=null,l=[],m=[],p=[],h=!1;const E=()=>{l.length>0&&(a.push({text:l.join(""),nodes:m,offsets:p}),l=[],m=[],p=[]),h=!1},z=B=>{let L=B;for(;L&&L!==e;){if(x(L))return L;L=L.parentElement}return e},te=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(B){if(B.nodeType===Node.ELEMENT_NODE){const R=B;if(R.id===t||R.tagName.toLowerCase()===s||Z.has(R.tagName))return NodeFilter.FILTER_REJECT;const G=R.checkVisibility;return typeof G=="function"&&!G.call(R)?NodeFilter.FILTER_REJECT:((R.tagName==="BR"||R.tagName==="HR")&&E(),NodeFilter.FILTER_SKIP)}const L=B,q=L.nodeValue;if(!q)return NodeFilter.FILTER_REJECT;const K=L.parentElement;if(!K||K.closest(`#${t}, ${s}`))return NodeFilter.FILTER_REJECT;const me=z(K);me!==c&&(E(),c=me);for(let R=0;R<q.length;R++){const G=q.charCodeAt(R);Q(G)||(O(G)?h||(l.push(" "),m.push(L),p.push(R),h=!0):(l.push(q[R]),m.push(L),p.push(R),h=!1))}return NodeFilter.FILTER_ACCEPT}});for(;te.nextNode(););return E(),a},Ie=(e,i,x,a)=>{e.splitText(x);const c=e.splitText(i),l=document.createElement(f),m=document.createElement(s);return m.style.background=a.bg,m.style.border=`1px solid ${a.border}`,m.style.boxShadow=a.shadow,c.parentNode?.insertBefore(l,c),l.appendChild(c),l.appendChild(m),l},Ee=e=>{for(let i=0;i<d.length;i++){const x=i===H;for(const a of d[i].els)a.classList.toggle(g,x)}e&&H>=0&&H<d.length&&d[H].els[0]?.scrollIntoView({behavior:"smooth",block:"center",inline:"nearest"}),_?(re.textContent="Invalid regex",re.className="badge err"):d.length===0?(re.textContent="0 / 0",re.className="badge empty"):(re.textContent=`${H+1} / ${d.length}`,re.className="badge"),o.disabled=d.length===0,r.disabled=d.length===0},se=(e=!1)=>{oe(),_=!1;for(const c of C)c.count=0;const i=F.value.trim(),x=C.some(c=>U?c.text===i:c.text.toLowerCase()===i.toLowerCase()),a=[];for(const c of C){if(!c.enabled)continue;const l=$(c.text);l&&a.push({id:c.id,regex:l,swatch:c.swatch,term:c})}if(i&&!x){const c=$(i);c&&a.push({id:-1,regex:c,swatch:S})}if(a.length>0){let c=0;for(const l of a){if(c>=5e3)break;const m=Ae(),p=new Map;for(const h of m){if(c>=5e3)break;l.regex.lastIndex=0;let E;for(;(E=l.regex.exec(h.text))!==null;){if(E[0].length===0){l.regex.lastIndex++;continue}const z=E.index,te=E.index+E[0].length-1,B={els:[],orderNode:h.nodes[z]};let L=z;for(;L<=te;){const q=h.nodes[L];let K=L;for(;K+1<=te&&h.nodes[K+1]===q;)K++;const me=h.offsets[L],R=h.offsets[K]+1;let G=p.get(q);G||(G=[],p.set(q,G)),G.push({node:q,start:me,end:R,swatch:l.swatch,group:B}),L=K+1}if(d.push(B),l.term&&l.term.count++,c++,c>=5e3)break}}for(const[h,E]of p.entries()){E.sort((z,te)=>te.start-z.start);for(const z of E){const te=Ie(h,z.start,z.end,z.swatch);z.group.els.unshift(te)}}}for(const l of d){const m=l.els.length;if(m>1){l.els.sort((p,h)=>{if(p===h)return 0;const E=p.compareDocumentPosition(h);return E&Node.DOCUMENT_POSITION_FOLLOWING?-1:E&Node.DOCUMENT_POSITION_PRECEDING?1:0});for(let p=0;p<m;p++)p===0?l.els[p].classList.add("sg-seg-first"):p===m-1?l.els[p].classList.add("sg-seg-last"):l.els[p].classList.add("sg-seg-mid")}}a.length>1&&d.length>1&&d.sort((l,m)=>{const p=l.els[0],h=m.els[0];if(!p||!h||p===h)return 0;const E=p.compareDocumentPosition(h);return E&Node.DOCUMENT_POSITION_FOLLOWING?-1:E&Node.DOCUMENT_POSITION_PRECEDING?1:0})}d.length===0?H=-1:(!e||H<0||H>=d.length)&&(H=0),Ce(),Ee(!1)},Ce=()=>{if(b.innerHTML="",C.length===0){const e=document.createElement("div");e.className="empty-state",e.textContent="Add multiple keywords above to highlight them together.",b.appendChild(e);return}for(const e of C){const i=document.createElement("div");i.className=`term-row${e.enabled?"":" muted"}`;const x=document.createElement("div");x.className="term-left";const a=document.createElement("span");a.className="dot",a.style.background=e.swatch.hex,a.title=e.enabled?"Click to mute term":"Click to enable term",a.addEventListener("click",()=>{e.enabled=!e.enabled,se()});const c=document.createElement("span");c.className="term-text",c.textContent=e.text,c.title=e.text,x.appendChild(a),x.appendChild(c);const l=document.createElement("div");l.className="term-right";const m=document.createElement("span");m.className="term-count",m.textContent=String(e.count);const p=document.createElement("button");p.className="rm-btn",p.textContent="×",p.title="Remove term",p.addEventListener("click",()=>{const h=C.findIndex(E=>E.id===e.id);h>=0&&(C.splice(h,1),se())}),l.appendChild(m),l.appendChild(p),i.appendChild(x),i.appendChild(l),b.appendChild(i)}},ke=e=>{const i=e.trim();if(!i)return;C.some(a=>U?a.text===i:a.text.toLowerCase()===i.toLowerCase())||C.push({id:A++,text:i,swatch:ne(C),enabled:!0,count:0}),F.value="",se()},ge=e=>{d.length!==0&&(H=(H+e+d.length)%d.length,Ee(!0))};he.addEventListener("click",()=>{ke(F.value),F.focus()}),F.addEventListener("input",()=>{J!==null&&window.clearTimeout(J),J=window.setTimeout(()=>se(),120)}),F.addEventListener("keydown",e=>{if(e.key==="Enter"){if(e.preventDefault(),e.shiftKey){ge(-1);return}F.value.trim()?ke(F.value):ge(1)}}),Y.addEventListener("click",()=>{U=!U,Y.classList.toggle("on",U),se()}),ue.addEventListener("click",()=>{X=!X,ue.classList.toggle("on",X),se()}),be.addEventListener("click",()=>{P=!P,be.classList.toggle("on",P),se()}),o.addEventListener("click",()=>ge(-1)),r.addEventListener("click",()=>ge(1)),I.addEventListener("click",()=>{C.length=0,F.value="",se(),F.focus()});const Me=e=>{e.key==="Escape"&&(xe(),j.remove())};window.addEventListener("keydown",Me,!0);const xe=()=>{J!==null&&window.clearTimeout(J),window.removeEventListener("keydown",Me,!0),oe(),W?.remove()};j.__cleanup=xe,fe.addEventListener("click",()=>{xe(),j.remove()}),Ce(),window.setTimeout(()=>F.focus(),30)}const de=new Set;chrome.debugger.onDetach.addListener(t=>{t.tabId!=null&&de.delete(t.tabId)});chrome.tabs.onRemoved.addListener(t=>{de.delete(t)});async function Le(t){de.has(t)||(await chrome.debugger.attach({tabId:t},"1.3"),de.add(t))}async function Pe(t){if(de.has(t)){de.delete(t);try{await chrome.debugger.detach({tabId:t})}catch{}}}async function De(t,u,f){await Le(t);const s={tabId:t};await chrome.debugger.sendCommand(s,"Input.dispatchMouseEvent",{type:"mouseMoved",x:u,y:f,button:"none",buttons:0}),await chrome.debugger.sendCommand(s,"Input.dispatchMouseEvent",{type:"mousePressed",x:u,y:f,button:"left",buttons:1,clickCount:1}),await chrome.debugger.sendCommand(s,"Input.dispatchMouseEvent",{type:"mouseReleased",x:u,y:f,button:"left",buttons:0,clickCount:1})}function Re(){const t="super-god-ocr-capture-host",u=document.getElementById(t);if(u){u.remove();return}const f=document.createElement("div");f.id=t,f.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;";const s=f.attachShadow({mode:"open"}),g=document.createElement("style");g.textContent=`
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
  `,s.appendChild(g);const M=document.createElement("div");M.className="overlay";const D=document.createElement("div");D.className="banner",D.textContent="Drag to select text region for OCR (Esc to cancel)";const N=document.createElement("div");N.className="selection",s.appendChild(M),s.appendChild(N),s.appendChild(D),(document.body||document.documentElement).appendChild(f);let S=0,w=0,V=!1;const ie=()=>{window.removeEventListener("keydown",ne,!0),f.remove()},ne=A=>{A.key==="Escape"&&(A.preventDefault(),ie())};window.addEventListener("keydown",ne,!0),M.addEventListener("mousedown",A=>{A.preventDefault(),V=!0,S=A.clientX,w=A.clientY,N.style.display="block",N.style.left=`${S}px`,N.style.top=`${w}px`,N.style.width="0px",N.style.height="0px"}),M.addEventListener("mousemove",A=>{if(!V)return;const U=Math.min(S,A.clientX),X=Math.min(w,A.clientY),P=Math.abs(A.clientX-S),C=Math.abs(A.clientY-w);N.style.left=`${U}px`,N.style.top=`${X}px`,N.style.width=`${P}px`,N.style.height=`${C}px`}),M.addEventListener("mouseup",A=>{if(!V)return;V=!1;const U=Math.min(S,A.clientX),X=Math.min(w,A.clientY),P=Math.abs(A.clientX-S),C=Math.abs(A.clientY-w);ie(),!(P<8||C<8)&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{chrome.runtime.sendMessage({type:"OCR_CAPTURE_REGION",rect:{x:U,y:X,width:P,height:C,dpr:window.devicePixelRatio||1}})})})})}const ve="feat:settings:config",Fe=500,Oe=460;async function we(t,u,f){const g=(await chrome.windows.getLastFocused({windowTypes:["normal"],populate:!0}))?.tabs?.find(M=>M.active);return g?.id?!g.url||/^(chrome|edge|about|chrome-extension):/i.test(g.url)?{ok:!1,message:`${u} cannot run on browser internal pages`}:(await chrome.scripting.executeScript({target:{tabId:g.id},func:t}),{ok:!0,message:f}):{ok:!1,message:"No active browser tab found"}}const ze={"sort-tabs":async()=>{const{sortedCount:t,windowCount:u}=await Ne();return{ok:!0,message:`Sorted ${t} tab(s) across ${u} window(s)`}},"auto-click":()=>we(_e,"Auto Click","Auto Click menu toggled"),"search-screen":()=>we($e,"Search Screen","Search Screen menu toggled"),"ocr-capture-start":()=>we(Re,"Screen scan","Select a region on screen")};async function Te(){const t=await chrome.windows.getCurrent(),u=Fe+16,f=Oe+36,s=Math.round((t.left??0)+((t.width??1200)-u)/2),g=Math.round((t.top??0)+((t.height??800)-f)/2);await chrome.windows.create({url:chrome.runtime.getURL("shell/popup.html"),type:"popup",width:u,height:f,left:s,top:g,focused:!0})}async function ye(){try{const u=(await chrome.storage.local.get(ve))[ve];return u?.launchMode==="centered-window"||u?.launchMode==="side-panel"?u.launchMode:"popup"}catch{return"popup"}}async function Se(t){try{const u=t??await ye();await chrome.action.setPopup({popup:u==="popup"?"shell/popup.html":""}),await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:u==="side-panel"})}catch{}}Se();chrome.storage.onChanged.addListener((t,u)=>{if(u!=="local")return;const f=t[ve];if(f){const s=f.newValue;Se(s?.launchMode??"popup")}});chrome.action.onClicked.addListener(async()=>{await ye()==="centered-window"&&await Te()});chrome.runtime.onMessage.addListener((t,u,f)=>t?.type==="AUTO_CLICK_CDP_ATTACH"||t?.type==="AUTO_CLICK_CDP_DETACH"||t?.type==="AUTO_CLICK_CDP_CLICK"?((async()=>{const s=u.tab?.id;if(s==null){f({ok:!1,message:"No sender tab"});return}try{t.type==="AUTO_CLICK_CDP_ATTACH"?await Le(s):t.type==="AUTO_CLICK_CDP_DETACH"?await Pe(s):await De(s,t.x,t.y),f({ok:!0})}catch(g){f({ok:!1,message:g instanceof Error?g.message:"CDP error"})}})(),!0):t?.type==="OCR_CAPTURE_REGION"?((async()=>{try{const s=u.tab?.windowId,g=await chrome.tabs.captureVisibleTab(s,{format:"png"});if(await chrome.storage.local.set({"shell:pendingOcrCapture":{dataUrl:g,rect:t.rect},"shell:pendingFeature":"ocr"}),await ye()==="popup"&&typeof chrome.action.openPopup=="function")try{await chrome.action.openPopup({windowId:s});return}catch{}await Te()}catch{}})(),!1):t?.type!=="EXECUTE_ACTION"?!1:((async()=>{try{const s=ze[t.actionId];if(!s){f({ok:!1,message:`Unknown action: ${t.actionId}`});return}const g=await s(t.payload);f(g)}catch(s){f({ok:!1,message:s instanceof Error?s.message:"Service worker error"})}})(),!0));
