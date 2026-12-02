(function(){"use strict";/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var gi=Object.defineProperty,dg=Object.getOwnPropertyDescriptor,pg=Object.getOwnPropertyNames,cg=Object.prototype.hasOwnProperty,hg=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),W=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(i){throw r=[i],i}},Gt=(e,t)=>{for(var r in t)gi(e,r,{get:t[r],enumerable:!0})},fg=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of pg(t))!cg.call(e,n)&&n!==r&&gi(e,n,{get:()=>t[n],enumerable:!(i=dg(t,n))||i.enumerable});return e},tr=e=>fg(gi({},"__esModule",{value:!0}),e),Ft,at,yi,Tt,wi,Xa,Ya,_i=W(()=>{"use strict";Ft=new Map,at=[],yi=new WeakMap,Tt=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Ft.get(e);if(i===void 0)Ft.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=at.indexOf(e);n!==-1&&at.splice(n,1);for(let a=0;a<at.length;a++)if(Ft.get(at[a]).priority<=r){at.splice(a,0,e);return}at.push(e)}return}throw new TypeError("not a valid backend")},wi=async e=>{let t=Ft.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let i=t.backend,n=yi.get(i);t.initPromise=n?n.then(async()=>i.init(e),async()=>i.init(e)):i.init(e),yi.set(i,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Xa=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),i=r.length===0?at:r,n,a=[],s=new Set;for(let u of i){let d=await wi(u);typeof d=="string"?a.push({name:u,err:d}):(n||(n=d),n===d&&s.add(u))}if(!n)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[n,new Proxy(e,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]},Ya=async()=>{let e=[];for(let r of at){if(typeof Ft.get(r).backend.createLoraAdapterHandler!="function")continue;let i=await wi(r);if(typeof i!="string")return i;e.push({name:r,err:i})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),mg=W(()=>{"use strict";_i()}),Qa,gg=W(()=>{"use strict";Qa="1.31.1"}),bi,Oe,Ja=W(()=>{"use strict";gg(),bi="warning",Oe={wasm:{},webgl:{},webgpu:{},versions:{common:Qa},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);bi=e}},get logLevel(){return bi}},Object.defineProperty(Oe,"logLevel",{enumerable:!0})}),me,yg=W(()=>{"use strict";Ja(),me=Oe}),rr,$i,Pe,Ne,ht,ft,vi=W(()=>{"use strict";Ja(),rr=(e,t)=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||console.timeStamp(`${e}::ORT::${t}`)},$i=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let n=0;n<r.length;n++){if(i&&!r[n].includes("TRACE_FUNC")){let a=`FUNC_${e}::${r[n].trim().split(" ")[1]}`;t&&(a+=`::${t}`),rr("CPU",a);return}r[n].includes("TRACE_FUNC")&&(i=!0)}},Pe=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||$i("BEGIN",e)},Ne=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||$i("END",e)},ht=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||console.time(`ORT::${e}`)},ft=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||console.timeEnd(`ORT::${e}`)}}),xi,es=W(()=>{"use strict";_i(),vi(),xi=class og{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Pe(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Ya(),i=await r.createLoraAdapterHandler(t);return Ne(),new og(r,i)}async release(){return this.handler.dispose()}}}),ts,rs,wg=W(()=>{"use strict";ts=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let n,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],a=e.dims[3]):(n=e.dims[3],a=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let p=a*n,h=0,f=p,m=p*2,y=-1;s==="RGBA"?(h=0,f=p,m=p*2,y=p*3):s==="RGB"?(h=0,f=p,m=p*2):s==="RBG"&&(h=0,m=p,f=p*2);for(let $=0;$<a;$++)for(let x=0;x<n;x++){let b=(e.data[h++]-d[0])*u[0],_=(e.data[f++]-d[1])*u[1],T=(e.data[m++]-d[2])*u[2],I=y===-1?255:(e.data[y++]-d[3])*u[3];i.fillStyle="rgba("+b+","+_+","+T+","+I+")",i.fillRect(x,$,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},rs=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let n,a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],a=e.dims[1],s=e.dims[3]):(n=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let h=a*n;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let f=4,m=0,y=1,$=2,x=3,b=0,_=h,T=h*2,I=-1;o==="RGBA"?(b=0,_=h,T=h*2,I=h*3):o==="RGB"?(b=0,_=h,T=h*2):o==="RBG"&&(b=0,T=h,_=h*2),i=r.createImageData(n,a);for(let k=0;k<a*n;m+=f,y+=f,$+=f,x+=f,k++)i.data[m]=(e.data[b++]-p[0])*d[0],i.data[y]=(e.data[_++]-p[1])*d[1],i.data[$]=(e.data[T++]-p[2])*d[2],i.data[x]=I===-1?255:(e.data[I++]-p[3])*d[3]}else throw new Error("Can not access image data");return i}}),Ir,is,ns,as,ss,os,_g=W(()=>{"use strict";Ti(),Ir=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,n=t.norm??{mean:255,bias:0},a,s;typeof n.mean=="number"?a=[n.mean,n.mean,n.mean,n.mean]:a=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?s=[n.bias,n.bias,n.bias,n.bias]:s=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*i,p=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),h=4,f=0,m=1,y=2,$=3,x=0,b=d,_=d*2,T=-1;o==="RGB"&&(h=3,f=0,m=1,y=2,$=-1),u==="RGBA"?T=d*3:u==="RBG"?(x=0,_=d,b=d*2):u==="BGR"&&(_=0,b=d,x=d*2);for(let I=0;I<d;I++,f+=h,y+=h,m+=h,$+=h)p[x++]=(e[f]+s[0])/a[0],p[b++]=(e[m]+s[1])/a[1],p[_++]=(e[y]+s[2])/a[2],T!==-1&&$!==-1&&(p[T++]=(e[$]+s[3])/a[3]);return u==="RGBA"?new Ue("float32",p,[1,4,r,i]):new Ue("float32",p,[1,3,r,i])},is=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=p=>typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||p instanceof OffscreenCanvas?p.getContext("2d"):null;if(r){let p=u();p.width=e.width,p.height=e.height;let h=d(p);if(h!=null){let f=e.height,m=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(f=t.resizedHeight,m=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=f,o.width=m}else o.tensorFormat="RGBA",o.height=f,o.width=m;h.drawImage(e,0,0),s=h.getImageData(0,0,m,f).data}else throw new Error("Can not access image data")}else if(i){let p,h;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(p=t.resizedHeight,h=t.resizedWidth):(p=e.height,h=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=p,o.width=h,t!==void 0){let f=u();f.width=h,f.height=p;let m=d(f);if(m!=null)m.putImageData(e,0,0),s=m.getImageData(0,0,h,p).data;else throw new Error("Can not access image data")}else s=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let p=u();p.width=e.width,p.height=e.height;let h=d(p);if(h!=null){let f=e.height,m=e.width;return h.drawImage(e,0,0,m,f),s=h.getImageData(0,0,m,f).data,o.height=f,o.width=m,Ir(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((p,h)=>{let f=u(),m=d(f);if(!e||!m)return h();let y=new Image;y.crossOrigin="Anonymous",y.src=e,y.onload=()=>{f.width=y.width,f.height=y.height,m.drawImage(y,0,0,f.width,f.height);let $=m.getImageData(0,0,f.width,f.height);o.height=f.height,o.width=f.width,p(Ir($.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return Ir(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},ns=(e,t)=>{let{width:r,height:i,download:n,dispose:a}=t,s=[1,i,r,4];return new Ue({location:"texture",type:"float32",texture:e,dims:s,download:n,dispose:a})},as=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:a}=t;return new Ue({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:n,dispose:a})},ss=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:a}=t;return new Ue({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:n,dispose:a})},os=(e,t,r)=>new Ue({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),It,ir,Si,us,bg=W(()=>{"use strict";It=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),ir=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Si=!1,us=()=>{if(!Si){Si=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(It.set("int64",BigInt64Array),ir.set(BigInt64Array,"int64")),t&&(It.set("uint64",BigUint64Array),ir.set(BigUint64Array,"uint64")),i?(It.set("float16",r),ir.set(r,"float16")):It.set("float16",Uint16Array)}}}),ls,ds,$g=W(()=>{"use strict";Ti(),ls=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},ds=(e,t)=>{switch(e.location){case"cpu":return new Ue(e.type,e.data,t);case"cpu-pinned":return new Ue({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Ue({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Ue({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Ue({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Ue,Ti=W(()=>{"use strict";wg(),_g(),bg(),$g(),Ue=class{constructor(e,t,r){us();let i,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,n=e.dims,e.location){case"cpu-pinned":{let s=It.get(i);if(!s)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=It.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")i="string",s=e;else if(u==="boolean")i="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",s=Uint8Array.from(e);else{let u=ir.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");n=o,this.cpuData=s,this.dataLocation="cpu"}let a=ls(n);if(this.cpuData&&a!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=n,this.size=a}static async fromImage(e,t){return is(e,t)}static fromTexture(e,t){return ns(e,t)}static fromGpuBuffer(e,t){return as(e,t)}static fromMLTensor(e,t){return ss(e,t)}static fromPinnedBuffer(e,t,r){return os(e,t,r)}toDataURL(e){return ts(this,e)}toImageData(e){return rs(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return ds(this,e)}}}),Ve,ps=W(()=>{"use strict";Ti(),Ve=Ue}),cs,vg=W(()=>{"use strict";_i(),es(),ps(),vi(),cs=class ug{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,i){Pe(),ht("InferenceSession.run");let n={},a={};if(typeof t!="object"||t===null||t instanceof Ve||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Ve)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);n[p]=null}if(typeof i=="object"&&i!==null)a=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,h=Object.getOwnPropertyNames(r);for(let f of this.outputNames)if(h.indexOf(f)!==-1){let m=r[f];(m===null||m instanceof Ve)&&(p=!0,s=!1,n[f]=m)}if(p){if(typeof i=="object"&&i!==null)a=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(s)for(let p of this.outputNames)n[p]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(p=>{if(!(p instanceof xi))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(p.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return p.handler})}let u=await this.handler.run(t,n,a,o),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let h=u[p];h instanceof Ve?d[p]=h:d[p]=new Ve(h.type,h.data,h.dims)}return ft("InferenceSession.run"),Ne(),d}async release(){return this.handler.dispose()}static async create(t,r,i,n){Pe(),ht("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let p=t,h=0,f=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(h=r,!Number.isSafeInteger(h))throw new RangeError("'byteOffset' must be an integer.");if(h<0||h>=p.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${p.byteLength}).`);if(f=t.byteLength-h,typeof i=="number"){if(f=i,!Number.isSafeInteger(f))throw new RangeError("'byteLength' must be an integer.");if(f<=0||h+f>p.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${p.byteLength-h}].`);if(typeof n=="object"&&n!==null)s=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(p,h,f)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Xa(s),d=await o.createInferenceSessionHandler(a,u);return ft("InferenceSession.create"),Ne(),new ug(d,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),kr,xg=W(()=>{"use strict";vg(),kr=cs}),Ii,Sg=W(()=>{"use strict";es(),Ii=xi}),Tg=W(()=>{"use strict"}),Ig=W(()=>{"use strict"}),kg=W(()=>{"use strict"}),Eg=W(()=>{"use strict"}),hs={};Gt(hs,{InferenceSession:()=>kr,LoraAdapter:()=>Ii,TRACE:()=>rr,TRACE_EVENT_BEGIN:()=>ht,TRACE_EVENT_END:()=>ft,TRACE_FUNC_BEGIN:()=>Pe,TRACE_FUNC_END:()=>Ne,Tensor:()=>Ve,env:()=>me,registerBackend:()=>Tt});var Le=W(()=>{"use strict";mg(),yg(),xg(),Sg(),ps(),Tg(),Ig(),vi(),kg(),Eg()}),ki=W(()=>{"use strict"}),fs={};Gt(fs,{default:()=>ms});var Ei,Ci,ms,Cg=W(()=>{"use strict";sh(),kt(),Ri(),Ei="ort-wasm-proxy-worker",Ci=globalThis.self?.name===Ei,Ci&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":Pi(r.wasm).then(()=>{ea(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:n}=r;ta(n,i).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})});break}case"copy-from":{let{buffer:i}=r,n=Kr(i);postMessage({type:t,out:n});break}case"create":{let{model:i,options:n}=r;ia(i,n).then(a=>{postMessage({type:t,out:a})},a=>{postMessage({type:t,err:a})});break}case"release":na(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:n,inputs:a,outputIndices:s,options:o}=r;sa(i,n,a,s,new Array(s.length).fill(null),o).then(u=>{u.some(d=>d[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},ua([...a,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":oa(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),ms=Ci?null:e=>new Worker(e??We,{type:"module",name:Ei})}),gs={};Gt(gs,{default:()=>ws});async function ys(e={}){var t=e,r=!!globalThis.window,i=!!globalThis.WorkerGlobalScope,n=i&&self.name?.startsWith("em-pthread");t.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,c)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=l=>async(...c)=>{try{if(t.hd)throw Error("Session already started");let w=t.hd={Vd:c[0],errors:[]},g=await l(...c);if(t.hd!==w)throw Error("Session mismatch");t.pd?.flush();let S=w.errors;if(0<S.length){let E=await Promise.all(S);if(E=E.filter(O=>O),0<E.length)throw Error(E.join(`
`))}return g}finally{t.hd=null}};t.jsepInit=(l,c)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=c;let w=t.pd;t.jsepRegisterBuffer=(g,S,E,O)=>w.registerBuffer(g,S,E,O),t.jsepGetBuffer=g=>w.getBuffer(g),t.jsepCreateDownloader=(g,S,E)=>w.createDownloader(g,S,E),t.jsepOnCreateSession=g=>{w.onCreateSession(g)},t.jsepOnReleaseSession=g=>{w.onReleaseSession(g)},t.jsepOnRunStart=g=>w.onRunStart(g),t.Td=(g,S)=>{w.upload(g,S)}}else if(l==="webnn"){let w=c[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=c.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=g=>w.onRunStart(g),t.webnnOnRunEnd=w.onRunEnd.bind(w),t.webnnOnReleaseSession=g=>{w.onReleaseSession(g)},t.webnnCreateMLTensorDownloader=(g,S)=>w.createMLTensorDownloader(g,S),t.webnnRegisterMLTensor=(g,S,E,O)=>w.registerMLTensor(g,S,E,O),t.webnnCreateMLContext=g=>w.createMLContext(g),t.webnnRegisterGraphInput=w.registerGraphInput.bind(w),t.webnnIsGraphInput=w.isGraphInput.bind(w),t.webnnRegisterGraphOutput=w.registerGraphOutput.bind(w),t.webnnIsGraphOutput=w.isGraphOutput.bind(w),t.webnnCreateTemporaryTensor=w.createTemporaryTensor.bind(w),t.webnnIsGraphInputOutputTypeSupported=w.isGraphInputOutputTypeSupported.bind(w)}};let s=()=>{let l=c=>(...w)=>{let g=it;return w=c(...w),it!=g?new Promise((S,E)=>{Na={resolve:S,reject:E}}):w};(c=>{for(let w of c)t[w]=l(t[w])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s?.()};var o,u,d=(l,c)=>{throw c},p=self.location.href,h="";if(r||i){try{h=new URL(".",p).href}catch{}i&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(z(l))return new Promise((w,g)=>{var S=new XMLHttpRequest;S.open("GET",l,!0),S.responseType="arraybuffer",S.onload=()=>{S.status==200||S.status==0&&S.response?w(S.response):g(S.status)},S.onerror=g,S.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var f,m,y,$,x,b,_=console.log.bind(console),T=console.error.bind(console),I=_,k=T,C=!1,z=l=>l.startsWith("file://");function v(){bt.buffer!=P.buffer&&H()}if(n){let l=function(c){try{var w=c.data,g=w.bd;if(g==="load"){let S=[];self.onmessage=E=>S.push(E),b=()=>{postMessage({bd:"loaded"});for(let E of S)l(E);self.onmessage=l};for(let E of w.Hd)t[E]&&!t[E].proxy||(t[E]=(...O)=>{postMessage({bd:"callHandler",Fd:E,args:O})},E=="print"&&(I=t[E]),E=="printErr"&&(k=t[E]));bt=w.Zd,H(),m=w.$d,Be(),fi()}else if(g==="run"){(function(S){var E=(v(),N)[S+52>>>2>>>0];S=(v(),N)[S+56>>>2>>>0],mm(E,E-S),oe(E)})(w.ad),qa(w.ad,0,0,1,0,0),mf(),Ba(w.ad),B||(lm(),B=!0);try{mw(w.Xd,w.nd)}catch(S){if(S!="unwind")throw S}}else w.target!=="setimmediate"&&(g==="checkMailbox"?B&&oi():g&&(k(`worker: received unknown command ${g}`),k(w)))}catch(S){throw dm(),S}};var B=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var P,F,G,q,A,N,X,U,ie,re,te,L=!1;function H(){var l=bt.buffer;t.HEAP8=P=new Int8Array(l),G=new Int16Array(l),t.HEAPU8=F=new Uint8Array(l),q=new Uint16Array(l),t.HEAP32=A=new Int32Array(l),t.HEAPU32=N=new Uint32Array(l),X=new Float32Array(l),U=new Float64Array(l),ie=new BigInt64Array(l),re=new BigUint64Array(l)}function K(){L=!0,n?b():ct.vb()}function j(l){throw k(l="Aborted("+l+")"),C=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),x?.(l),l}function ve(){return{a:{na:P_,jb:N_,g:gw,G:yw,f:ww,o:_w,h:bw,$:$w,b:vw,S:xw,Ja:$f,n:Sw,aa:Tf,_a:If,Fa:kf,Ha:Ef,$a:Cf,Ya:zf,Ra:Af,Xa:Of,la:Mf,Ga:Bf,Da:Rf,Za:Df,Ea:Nf,eb:Tw,ga:Iw,ya:kw,wa:Cw,fa:Aw,N:Ow,I:Mw,xa:Bw,_:Ww,za:qw,Ua:Vw,Ba:Fw,Ka:Hw,ua:jw,ha:Kw,Ta:Ba,bb:Zw,Q:Jw,r:n_,c:Oa,kb:a_,y:s_,M:o_,D:u_,m:l_,s:Ff,lb:d_,J:p_,R:c_,j:h_,u:f_,q:m_,k:g_,Oa:y_,Pa:w_,Qa:__,Ma:Zf,Na:Xf,va:Yf,gb:$_,db:x_,v:S_,ba:T_,ia:I_,cb:v_,V:k_,ab:E_,Ca:C_,F:b_,U:z_,ma:ci,Aa:O_,ib:A_,hb:M_,Va:tm,Wa:rm,Ia:ka,T:im,La:nm,ka:am,Sa:sm,ja:om,nb:vb,oa:yb,ob:$b,pa:gb,H:ab,e:q_,t:L_,w:U_,B:J_,pb:hb,Z:cb,x:H_,qa:fb,X:wb,ca:pb,qb:db,ea:G_,O:eb,sb:ob,ra:lb,tb:sb,L:ib,Y:mb,d:W_,A:F_,l:V_,mb:xb,p:K_,z:Z_,C:j_,E:X_,K:tb,sa:nb,P:_b,da:rb,W:bb,ub:Q_,ta:Y_,rb:ub,i:R_,a:bt,fb:dt}}}async function Be(){function l(g,S){var E=ct=g.exports;g={};for(let[O,R]of Object.entries(E))typeof R=="function"?(E=Xw(R),g[O]=E):g[O]=R;return ct=g,ct=(function(){var O=ct,R=Z=>se=>Z(se)>>>0,V=Z=>()=>Z()>>>0;return(O=Object.assign({},O)).wb=R(O.wb),O.ec=V(O.ec),O.gc=R(O.gc),O.uc=R(O.uc),O.vc=V(O.vc),O.zc=R(O.zc),O})(),hf.push(ct.hc),um=(g=ct).wb,lm=g.xb,t._OrtInit=g.yb,t._OrtGetLastError=g.zb,t._OrtCreateSessionOptions=g.Ab,t._OrtAppendExecutionProvider=g.Bb,t._OrtGetEpDevices=g.Cb,t._OrtEpDevice_EpName=g.Db,t._OrtAppendExecutionProviderV2=g.Eb,t._OrtAddFreeDimensionOverride=g.Fb,t._OrtAddSessionConfigEntry=g.Gb,t._OrtReleaseSessionOptions=g.Hb,t._OrtCreateSession=g.Ib,t._OrtReleaseSession=g.Jb,t._OrtGetInputOutputCount=g.Kb,t._OrtGetInputOutputMetadata=g.Lb,t._OrtFree=g.Mb,t._OrtCreateTensor=g.Nb,t._OrtGetTensorData=g.Ob,t._OrtReleaseTensor=g.Pb,t._OrtCreateLoraAdapter=g.Qb,t._OrtReleaseLoraAdapter=g.Rb,t._OrtCreateRunOptions=g.Sb,t._OrtAddRunConfigEntry=g.Tb,t._OrtRunOptionsAddActiveLoraAdapter=g.Ub,t._OrtReleaseRunOptions=g.Vb,t._OrtCreateBinding=g.Wb,t._OrtBindInput=g.Xb,t._OrtBindOutput=g.Yb,t._OrtClearBoundOutputs=g.Zb,t._OrtReleaseBinding=g._b,t._OrtRunWithBinding=g.$b,t._OrtRun=g.ac,t._OrtEndProfiling=g.bc,t._JsepOutput=g.cc,t._JsepGetNodeName=g.dc,hi=g.ec,nt=t._free=g.fc,Sr=t._malloc=g.gc,qa=g.jc,dm=g.kc,pm=g.lc,cm=g.mc,Va=g.nc,hm=g.oc,fm=g.pc,le=g.qc,Tr=g.rc,mm=g.sc,oe=g.tc,Ga=g.uc,ue=g.vc,gm=g.wc,Fa=g.xc,ym=g.yc,wm=g.zc,_m=g.Ac,Ha=g.Bc,bm=g.Cc,$m=g.Dc,vm=g.Ec,xm=g.Fc,Sm=g.Gc,Tm=g.Hc,Im=g.Ic,km=g.Jc,Em=g.Kc,Cm=g.Lc,zm=g.Mc,Am=g.Nc,Om=g.Oc,Mm=g.Pc,Bm=g.Qc,Rm=g.Rc,Dm=g.Sc,Nm=g.Tc,Pm=g.Uc,Um=g.Vc,Lm=g.Wc,Wm=g.Xc,qm=g.Yc,Vm=g._c,Gm=g.$c,Fm=g.kd,Hm=g.ld,jm=g.qd,Km=g.vd,Zm=g.wd,Xm=g.xd,Ym=g.yd,Qm=g.zd,Jm=g.Ad,eg=g.Bd,tg=g.Gd,rg=g.Jd,ig=g.fe,ng=g.ge,ag=g.he,sg=g.ie,m=S,ct}var c,w=ve();return t.instantiateWasm?new Promise(g=>{t.instantiateWasm(w,(S,E)=>{g(l(S,E))})}):n?l(new WebAssembly.Instance(m,ve()),m):(te??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",h):h+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",self.location.href).href,self.location.href).href,c=await(async function(g){var S=te;if(!f&&!z(S))try{var E=fetch(S,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(E,g)}catch(O){k(`wasm streaming compile failed: ${O}`),k("falling back to ArrayBuffer instantiation")}return(async function(O,R){try{var V=await(async function(Z){if(!f)try{var se=await o(Z);return new Uint8Array(se)}catch{}if(Z==te&&f)Z=new Uint8Array(f);else{if(!u)throw"both async and sync fetching of the wasm failed";Z=u(Z)}return Z})(O);return await WebAssembly.instantiate(V,R)}catch(Z){k(`failed to asynchronously prepare wasm: ${Z}`),j(Z)}})(S,g)})(w),l(c.instance,c.module))}class ke{name="ExitStatus";constructor(c){this.message=`Program terminated with exit(${c})`,this.status=c}}var _e=l=>{l.terminate(),l.onmessage=()=>{}},Se=[],Re=0,be=null,$e=l=>{_t.length==0&&(yf(),gf(_t[0]));var c=_t.pop();if(!c)return 6;vr.push(c),Wt[l.ad]=c,c.ad=l.ad;var w={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return c.postMessage(w,l.ud),0},Ee=0,ge=(l,c,...w)=>{var g,S=16*w.length,E=ue(),O=Ga(S),R=O>>>3;for(g of w)typeof g=="bigint"?((v(),ie)[R++>>>0]=1n,(v(),ie)[R++>>>0]=g):((v(),ie)[R++>>>0]=0n,(v(),U)[R++>>>0]=g);return l=pm(l,0,S,O,c),oe(E),l};function dt(l){if(n)return ge(0,1,l);if(y=l,!(0<Ee)){for(var c of vr)_e(c);for(c of _t)_e(c);_t=[],vr=[],Wt={},C=!0}d(0,new ke(l))}function Lt(l){if(n)return ge(1,0,l);ka(l)}var ka=l=>{if(y=l,n)throw Lt(l),"unwind";dt(l)},_t=[],vr=[],hf=[],Wt={},ff=l=>{var c=l.ad;delete Wt[c],_t.push(l),vr.splice(vr.indexOf(l),1),l.ad=0,cm(c)};function mf(){hf.forEach(l=>l())}var gf=l=>new Promise(c=>{l.onmessage=S=>{var E=S.data;if(S=E.bd,E.md&&E.md!=hi()){var O=Wt[E.md];O?O.postMessage(E,E.ud):k(`Internal error! Worker sent a message "${S}" to target pthread ${E.md}, but that thread no longer exists!`)}else S==="checkMailbox"?oi():S==="spawnThread"?$e(E):S==="cleanupThread"?si(()=>{ff(Wt[E.Yd])}):S==="loaded"?(l.loaded=!0,c(l)):E.target==="setimmediate"?l.postMessage(E):S==="uncaughtException"?l.onerror(E.error):S==="callHandler"?t[E.Fd](...E.args):S&&k(`worker sent an unknown command ${S}`)},l.onerror=S=>{throw k(`worker sent an error! ${S.filename}:${S.lineno}: ${S.message}`),S};var w,g=[];for(w of[])t.propertyIsEnumerable(w)&&g.push(w);l.postMessage({bd:"load",Hd:g,Zd:bt,$d:m})});function yf(){var l=new Worker((()=>{let c=URL;return self.location.href>"file:"&&self.location.href<"file;"?new c("ort.bundle.min.mjs",self.location.href):new URL(self.location.href)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});_t.push(l)}var bt,mw=(l,c)=>{Ee=0,l=Ha(l,c),0<Ee?y=l:Va(l)},ii=[],ni=0;function gw(l){var c=new Ea(l>>>=0);return(v(),P)[c.cd+12>>>0]==0&&(wf(c,!0),ni--),_f(c,!1),ii.push(c),wm(l)}var Jt=0,yw=()=>{le(0,0);var l=ii.pop();gm(l.od),Jt=0};function wf(l,c){c=c?1:0,(v(),P)[l.cd+12>>>0]=c}function _f(l,c){c=c?1:0,(v(),P)[l.cd+13>>>0]=c}class Ea{constructor(c){this.od=c,this.cd=c-24}}var Ca=l=>{var c=Jt;if(!c)return Tr(0),0;var w=new Ea(c);(v(),N)[w.cd+16>>>2>>>0]=c;var g=(v(),N)[w.cd+4>>>2>>>0];if(!g)return Tr(0),c;for(var S of l){if(S===0||S===g)break;if(ym(S,g,w.cd+16))return Tr(S),c}return Tr(g),c};function ww(){return Ca([])}function _w(l){return Ca([l>>>0])}function bw(l,c,w,g){return Ca([l>>>0,c>>>0,w>>>0,g>>>0])}var $w=()=>{var l=ii.pop();l||j("no exception to throw");var c=l.od;throw(v(),P)[l.cd+13>>>0]==0&&(ii.push(l),_f(l,!0),wf(l,!1),ni++),Fa(c),Jt=c};function vw(l,c,w){var g=new Ea(l>>>=0);throw c>>>=0,w>>>=0,(v(),N)[g.cd+16>>>2>>>0]=0,(v(),N)[g.cd+4>>>2>>>0]=c,(v(),N)[g.cd+8>>>2>>>0]=w,Fa(l),ni++,Jt=l}var xw=()=>ni;function bf(l,c,w,g){return n?ge(2,1,l,c,w,g):$f(l,c,w,g)}function $f(l,c,w,g){if(l>>>=0,c>>>=0,w>>>=0,g>>>=0,!globalThis.SharedArrayBuffer)return 6;var S=[];return n&&S.length===0?bf(l,c,w,g):(l={Wd:w,ad:l,nd:g,ud:S},n?(l.bd="spawnThread",postMessage(l,S),0):$e(l))}function Sw(l){throw Jt||=l>>>0,Jt}var vf=globalThis.TextDecoder&&new TextDecoder,xf=(l,c,w,g)=>{if(w=c+w,g)return w;for(;l[c]&&!(c>=w);)++c;return c},Sf=(l,c=0,w,g)=>{if(16<(w=xf(l,c>>>=0,w,g))-c&&l.buffer&&vf)return vf.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,w):l.slice(c,w));for(g="";c<w;){var S=l[c++];if(128&S){var E=63&l[c++];if((224&S)==192)g+=String.fromCharCode((31&S)<<6|E);else{var O=63&l[c++];65536>(S=(240&S)==224?(15&S)<<12|E<<6|O:(7&S)<<18|E<<12|O<<6|63&l[c++])?g+=String.fromCharCode(S):(S-=65536,g+=String.fromCharCode(55296|S>>10,56320|1023&S))}}else g+=String.fromCharCode(S)}return g},Ce=(l,c,w)=>(l>>>=0)?Sf((v(),F),l,c,w):"";function Tf(l,c,w){return n?ge(3,1,l,c,w):0}function If(l,c){if(n)return ge(4,1,l,c)}function kf(l,c){if(n)return ge(5,1,l,c)}function Ef(l,c,w){if(n)return ge(6,1,l,c,w)}function Cf(l,c,w){return n?ge(7,1,l,c,w):0}function zf(l,c){if(n)return ge(8,1,l,c)}function Af(l,c,w){if(n)return ge(9,1,l,c,w)}function Of(l,c,w,g){if(n)return ge(10,1,l,c,w,g)}function Mf(l,c,w,g){if(n)return ge(11,1,l,c,w,g)}function Bf(l,c,w,g){if(n)return ge(12,1,l,c,w,g)}function Rf(l){if(n)return ge(13,1,l)}function Df(l,c){if(n)return ge(14,1,l,c)}function Nf(l,c,w){if(n)return ge(15,1,l,c,w)}var Tw=()=>j(""),rt=l=>{l>>>=0;for(var c="";;){var w=(v(),F)[l++>>>0];if(!w)return c;c+=String.fromCharCode(w)}},za={},Aa={},er=class extends Error{constructor(l){super(l),this.name="BindingError"}};function pt(l,c,w={}){return(function(g,S,E={}){var O=S.name;if(!g)throw new er(`type "${O}" must have a positive integer typeid pointer`);if(Aa.hasOwnProperty(g)){if(E.Id)return;throw new er(`Cannot register type '${O}' twice`)}Aa[g]=S,za.hasOwnProperty(g)&&(S=za[g],delete za[g],S.forEach(R=>R()))})(l,c,w)}var Pf=(l,c,w)=>{switch(c){case 1:return w?g=>(v(),P)[g>>>0]:g=>(v(),F)[g>>>0];case 2:return w?g=>(v(),G)[g>>>1>>>0]:g=>(v(),q)[g>>>1>>>0];case 4:return w?g=>(v(),A)[g>>>2>>>0]:g=>(v(),N)[g>>>2>>>0];case 8:return w?g=>(v(),ie)[g>>>3>>>0]:g=>(v(),re)[g>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function Iw(l,c,w,g,S){l>>>=0,w>>>=0,c=rt(c>>>0);let E=O=>O;if(g=g===0n){let O=8*w;E=R=>BigInt.asUintN(O,R),S=E(S)}pt(l,{name:c,Zc:E,ed:(O,R)=>(typeof R=="number"&&(R=BigInt(R)),R),dd:Pf(c,w,!g),gd:null})}function kw(l,c,w,g){pt(l>>>=0,{name:c=rt(c>>>0),Zc:function(S){return!!S},ed:function(S,E){return E?w:g},dd:function(S){return this.Zc((v(),F)[S>>>0])},gd:null})}var Uf=[],qt=[0,1,,1,null,1,!0,1,!1,1];function Oa(l){9<(l>>>=0)&&--qt[l+1]===0&&(qt[l]=void 0,Uf.push(l))}var Fe=l=>{if(!l)throw new er(`Cannot use deleted val. handle = ${l}`);return qt[l]},Qe=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=Uf.pop()||qt.length;return qt[c]=l,qt[c+1]=1,c}};function Ma(l){return this.Zc((v(),N)[l>>>2>>>0])}var Ew={name:"emscripten::val",Zc:l=>{var c=Fe(l);return Oa(l),c},ed:(l,c)=>Qe(c),dd:Ma,gd:null};function Cw(l){return pt(l>>>0,Ew)}var zw=(l,c)=>{switch(c){case 4:return function(w){return this.Zc((v(),X)[w>>>2>>>0])};case 8:return function(w){return this.Zc((v(),U)[w>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function Aw(l,c,w){w>>>=0,pt(l>>>=0,{name:c=rt(c>>>0),Zc:g=>g,ed:(g,S)=>S,dd:zw(c,w),gd:null})}function Ow(l,c,w,g,S){l>>>=0,w>>>=0,c=rt(c>>>0);let E=R=>R;if(g===0){var O=32-8*w;E=R=>R<<O>>>O,S=E(S)}pt(l,{name:c,Zc:E,ed:(R,V)=>V,dd:Pf(c,w,g!==0),gd:null})}function Mw(l,c,w){function g(E){var O=(v(),N)[E>>>2>>>0];return E=(v(),N)[E+4>>>2>>>0],new S((v(),P).buffer,E,O)}var S=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];pt(l>>>=0,{name:w=rt(w>>>0),Zc:g,dd:g},{Id:!0})}var $t=(l,c,w)=>{var g=(v(),F);if(c>>>=0,0<w){var S=c;w=c+w-1;for(var E=0;E<l.length;++E){var O=l.codePointAt(E);if(127>=O){if(c>=w)break;g[c++>>>0]=O}else if(2047>=O){if(c+1>=w)break;g[c++>>>0]=192|O>>6,g[c++>>>0]=128|63&O}else if(65535>=O){if(c+2>=w)break;g[c++>>>0]=224|O>>12,g[c++>>>0]=128|O>>6&63,g[c++>>>0]=128|63&O}else{if(c+3>=w)break;g[c++>>>0]=240|O>>18,g[c++>>>0]=128|O>>12&63,g[c++>>>0]=128|O>>6&63,g[c++>>>0]=128|63&O,E++}}g[c>>>0]=0,l=c-S}else l=0;return l},ai=l=>{for(var c=0,w=0;w<l.length;++w){var g=l.charCodeAt(w);127>=g?c++:2047>=g?c+=2:55296<=g&&57343>=g?(c+=4,++w):c+=3}return c};function Bw(l,c){pt(l>>>=0,{name:c=rt(c>>>0),Zc(w){var g=(v(),N)[w>>>2>>>0];return g=Ce(w+4,g,!0),nt(w),g},ed(w,g){g instanceof ArrayBuffer&&(g=new Uint8Array(g));var S=typeof g=="string";if(!(S||ArrayBuffer.isView(g)&&g.BYTES_PER_ELEMENT==1))throw new er("Cannot pass non-string to std::string");var E=S?ai(g):g.length,O=Sr(4+E+1),R=O+4;return(v(),N)[O>>>2>>>0]=E,S?$t(g,R,E+1):(v(),F).set(g,R>>>0),w!==null&&w.push(nt,O),O},dd:Ma,gd(w){nt(w)}})}var Lf=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Rw=(l,c,w)=>{if(l>>>=1,16<(c=xf((v(),q),l,c/2,w))-l&&Lf)return Lf.decode((v(),q).slice(l,c));for(w="";l<c;++l){var g=(v(),q)[l>>>0];w+=String.fromCharCode(g)}return w},Dw=(l,c,w)=>{if(w??=2147483647,2>w)return 0;var g=c;w=(w-=2)<2*l.length?w/2:l.length;for(var S=0;S<w;++S){var E=l.charCodeAt(S);(v(),G)[c>>>1>>>0]=E,c+=2}return(v(),G)[c>>>1>>>0]=0,c-g},Nw=l=>2*l.length,Pw=(l,c,w)=>{var g="";l>>>=2;for(var S=0;!(S>=c/4);S++){var E=(v(),N)[l+S>>>0];if(!E&&!w)break;g+=String.fromCodePoint(E)}return g},Uw=(l,c,w)=>{if(c>>>=0,w??=2147483647,4>w)return 0;var g=c;w=g+w-4;for(var S=0;S<l.length;++S){var E=l.codePointAt(S);if(65535<E&&S++,(v(),A)[c>>>2>>>0]=E,(c+=4)+4>w)break}return(v(),A)[c>>>2>>>0]=0,c-g},Lw=l=>{for(var c=0,w=0;w<l.length;++w)65535<l.codePointAt(w)&&w++,c+=4;return c};function Ww(l,c,w){if(l>>>=0,c>>>=0,w=rt(w>>>=0),c===2)var g=Rw,S=Dw,E=Nw;else g=Pw,S=Uw,E=Lw;pt(l,{name:w,Zc:O=>{var R=(v(),N)[O>>>2>>>0];return R=g(O+4,R*c,!0),nt(O),R},ed:(O,R)=>{if(typeof R!="string")throw new er(`Cannot pass non-string to C++ string type ${w}`);var V=E(R),Z=Sr(4+V+c);return(v(),N)[Z>>>2>>>0]=V/c,S(R,Z+4,V+c),O!==null&&O.push(nt,Z),Z},dd:Ma,gd(O){nt(O)}})}function qw(l,c){pt(l>>>=0,{Kd:!0,name:c=rt(c>>>0),Zc:()=>{},ed:()=>{}})}function Vw(l){qa(l>>>0,!i,1,!r,131072,!1),mf()}var si=l=>{if(!C)try{if(l(),!(0<Ee))try{n?hi()&&Va(y):ka(y)}catch(c){c instanceof ke||c=="unwind"||d(0,c)}}catch(c){c instanceof ke||c=="unwind"||d(0,c)}},Gw=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Ba(l){l>>>=0,Gw||(Atomics.waitAsync((v(),A),l>>>2,l).value.then(oi),l+=128,Atomics.store((v(),A),l>>>2,1))}var oi=()=>si(()=>{var l=hi();l&&(Ba(l),fm())});function Fw(l,c){(l>>>=0)==c>>>0?setTimeout(oi):n?postMessage({md:l,bd:"checkMailbox"}):(l=Wt[l])&&l.postMessage({bd:"checkMailbox"})}var Ra=[];function Hw(l,c,w,g,S){for(c>>>=0,S>>>=0,Ra.length=0,w=S>>>3,g=S+g>>>3;w<g;){var E;E=(v(),ie)[w++>>>0]?(v(),ie)[w++>>>0]:(v(),U)[w++>>>0],Ra.push(E)}return(c?ja[c]:D_[l])(...Ra)}var jw=()=>{Ee=0};function Kw(l){l>>>=0,n?postMessage({bd:"cleanupThread",Yd:l}):ff(Wt[l])}function Zw(l){}var ui=l=>{try{l()}catch(c){j(c)}};function Xw(l){var c=(...w)=>{li.push(l);try{return l(...w)}finally{C||(li.pop(),it&&vt===1&&li.length===0&&(vt=0,Ee+=1,ui(ng),typeof Fibers<"u"&&Fibers.ne()))}};return Vf.set(l,c),c}var vt=0,it=null,Wf=0,li=[],Da=new Map,qf=new Map,Vf=new Map,Yw=0,Na=null,Qw=[],Gf=l=>(function(c){if(!C){if(vt===0){var w=!1,g=!1;c((S=0)=>{if(!C&&(Wf=S,w=!0,g)){vt=2,ui(()=>ag(it)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),S=!1;try{var E=(function(){var V=(v(),A)[it+8>>>2>>>0];return V=qf.get(V),V=Vf.get(V),--Ee,V()})()}catch(V){E=V,S=!0}var O=!1;if(!it){var R=Na;R&&(Na=null,(S?R.reject:R.resolve)(E),O=!0)}if(S&&!O)throw E}}),g=!0,w||(vt=1,it=(function(){var S=Sr(65548),E=S+12;if((v(),N)[S>>>2>>>0]=E,(v(),N)[S+4>>>2>>>0]=E+65536,E=li[0],!Da.has(E)){var O=Yw++;Da.set(E,O),qf.set(O,E)}return E=Da.get(E),(v(),A)[S+8>>>2>>>0]=E,S})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),ui(()=>ig(it)))}else vt===2?(vt=0,ui(sg),nt(it),it=null,Qw.forEach(si)):j(`invalid state: ${vt}`);return Wf}})(c=>{l().then(c)});function Jw(l){return l>>>=0,Gf(async()=>{var c=await Fe(l);return Qe(c)})}var Pa=[],e_=l=>{var c=Pa.length;return Pa.push(l),c},t_=(l,c)=>{for(var w=Array(l),g=0;g<l;++g){var S=g,E=(v(),N)[c+4*g>>>2>>>0],O=Aa[E];if(O===void 0)throw l=`parameter ${g}`,E=um(E),c=rt(E),nt(E),new er(`${l} has unknown type ${c}`);w[S]=O}return w},r_=(l,c,w)=>{var g=[];return l=l(g,w),g.length&&((v(),N)[c>>>2>>>0]=Qe(g)),l},i_={},di=l=>{var c=i_[l];return c===void 0?rt(l):c};function n_(l,c,w){var[g,...S]=t_(l,c>>>0);c=g.ed.bind(g);var E=S.map(V=>V.dd.bind(V));l--;var O={toValue:Fe};switch(l=E.map((V,Z)=>{var se=`argFromPtr${Z}`;return O[se]=V,`${se}(args${Z?"+"+8*Z:""})`}),w){case 0:var R="toValue(handle)";break;case 2:R="new (toValue(handle))";break;case 3:R="";break;case 1:O.getStringOrSymbol=di,R="toValue(handle)[getStringOrSymbol(methodName)]"}return R+=`(${l})`,g.Kd||(O.toReturnWire=c,O.emval_returnValue=r_,R=`return emval_returnValue(toReturnWire, destructorsRef, ${R})`),R=`return function (handle, methodName, destructorsRef, args) {
  ${R}
  }`,w=new Function(Object.keys(O),R)(...Object.values(O)),R=`methodCaller<(${S.map(V=>V.name)}) => ${g.name}>`,e_(Object.defineProperty(w,"name",{value:R}))}function a_(l,c){return c>>>=0,(l=Fe(l>>>0))==Fe(c)}function s_(l){return(l>>>=0)?(l=di(l),Qe(globalThis[l])):Qe(globalThis)}function o_(l){return l=di(l>>>0),Qe(t[l])}function u_(l,c){return c>>>=0,l=Fe(l>>>0),c=Fe(c),Qe(l[c])}function l_(l){9<(l>>>=0)&&(qt[l+1]+=1)}function Ff(l,c,w,g,S){return Pa[l>>>0](c>>>0,w>>>0,g>>>0,S>>>0)}function d_(l,c,w,g,S){return Ff(l>>>0,c>>>0,w>>>0,g>>>0,S>>>0)}function p_(){return Qe([])}function c_(l){l=Fe(l>>>0);for(var c=Array(l.length),w=0;w<l.length;w++)c[w]=l[w];return Qe(c)}function h_(l){return Qe(di(l>>>0))}function f_(){return Qe({})}function m_(l){for(var c=Fe(l>>>=0);c.length;){var w=c.pop();c.pop()(w)}Oa(l)}function g_(l,c,w){c>>>=0,w>>>=0,l=Fe(l>>>0),c=Fe(c),w=Fe(w),l[c]=w}function y_(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(v(),A)[c>>>2>>>0]=l.getUTCSeconds(),(v(),A)[c+4>>>2>>>0]=l.getUTCMinutes(),(v(),A)[c+8>>>2>>>0]=l.getUTCHours(),(v(),A)[c+12>>>2>>>0]=l.getUTCDate(),(v(),A)[c+16>>>2>>>0]=l.getUTCMonth(),(v(),A)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,(v(),A)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(v(),A)[c+28>>>2>>>0]=l}var Hf=l=>l%4==0&&(l%100!=0||l%400==0),jf=[0,31,60,91,121,152,182,213,244,274,305,335],Kf=[0,31,59,90,120,151,181,212,243,273,304,334];function w_(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(v(),A)[c>>>2>>>0]=l.getSeconds(),(v(),A)[c+4>>>2>>>0]=l.getMinutes(),(v(),A)[c+8>>>2>>>0]=l.getHours(),(v(),A)[c+12>>>2>>>0]=l.getDate(),(v(),A)[c+16>>>2>>>0]=l.getMonth(),(v(),A)[c+20>>>2>>>0]=l.getFullYear()-1900,(v(),A)[c+24>>>2>>>0]=l.getDay();var w=(Hf(l.getFullYear())?jf:Kf)[l.getMonth()]+l.getDate()-1|0;(v(),A)[c+28>>>2>>>0]=w,(v(),A)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),w=new Date(l.getFullYear(),6,1).getTimezoneOffset();var g=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(w!=g&&l.getTimezoneOffset()==Math.min(g,w)),(v(),A)[c+32>>>2>>>0]=l}function __(l){l>>>=0;var c=new Date((v(),A)[l+20>>>2>>>0]+1900,(v(),A)[l+16>>>2>>>0],(v(),A)[l+12>>>2>>>0],(v(),A)[l+8>>>2>>>0],(v(),A)[l+4>>>2>>>0],(v(),A)[l>>>2>>>0],0),w=(v(),A)[l+32>>>2>>>0],g=c.getTimezoneOffset(),S=new Date(c.getFullYear(),6,1).getTimezoneOffset(),E=new Date(c.getFullYear(),0,1).getTimezoneOffset(),O=Math.min(E,S);return 0>w?(v(),A)[l+32>>>2>>>0]=+(S!=E&&O==g):0<w!=(O==g)&&(S=Math.max(E,S),c.setTime(c.getTime()+6e4*((0<w?O:S)-g))),(v(),A)[l+24>>>2>>>0]=c.getDay(),w=(Hf(c.getFullYear())?jf:Kf)[c.getMonth()]+c.getDate()-1|0,(v(),A)[l+28>>>2>>>0]=w,(v(),A)[l>>>2>>>0]=c.getSeconds(),(v(),A)[l+4>>>2>>>0]=c.getMinutes(),(v(),A)[l+8>>>2>>>0]=c.getHours(),(v(),A)[l+12>>>2>>>0]=c.getDate(),(v(),A)[l+16>>>2>>>0]=c.getMonth(),(v(),A)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Zf(l,c,w,g,S,E,O){return n?ge(16,1,l,c,w,g,S,E,O):-52}function Xf(l,c,w,g,S,E){if(n)return ge(17,1,l,c,w,g,S,E)}var xr={},b_=()=>performance.timeOrigin+performance.now();function Yf(l,c){if(n)return ge(18,1,l,c);if(xr[l]&&(clearTimeout(xr[l].id),delete xr[l]),!c)return 0;var w=setTimeout(()=>{delete xr[l],si(()=>hm(l,performance.timeOrigin+performance.now()))},c);return xr[l]={id:w,me:c},0}function $_(l,c,w,g){l>>>=0,c>>>=0,w>>>=0,g>>>=0;var S=new Date().getFullYear(),E=new Date(S,0,1).getTimezoneOffset();S=new Date(S,6,1).getTimezoneOffset();var O=Math.max(E,S);(v(),N)[l>>>2>>>0]=60*O,(v(),A)[c>>>2>>>0]=+(E!=S),l=(c=R=>{var V=Math.abs(R);return`UTC${0<=R?"-":"+"}${String(Math.floor(V/60)).padStart(2,"0")}${String(V%60).padStart(2,"0")}`})(E),c=c(S),S<E?($t(l,w,17),$t(c,g,17)):($t(l,g,17),$t(c,w,17))}var v_=()=>Date.now();function x_(l,c,w){return w>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(v(),ie)[w>>>3>>>0]=BigInt(l),0):28}var Ua=[],Qf=(l,c)=>{Ua.length=0;for(var w;w=(v(),F)[l++>>>0];){var g=w!=105;c+=(g&=w!=112)&&c%8?4:0,Ua.push(w==112?(v(),N)[c>>>2>>>0]:w==106?(v(),ie)[c>>>3>>>0]:w==105?(v(),A)[c>>>2>>>0]:(v(),U)[c>>>3>>>0]),c+=g?8:4}return Ua};function S_(l,c,w){return l>>>=0,c=Qf(c>>>0,w>>>0),ja[l](...c)}function T_(l,c,w){return l>>>=0,c=Qf(c>>>0,w>>>0),ja[l](...c)}var I_=()=>{};function k_(l,c){return k(Ce(l>>>0,c>>>0))}var E_=()=>{throw Ee+=1,"unwind"};function C_(){return 4294901760}var z_=()=>navigator.hardwareConcurrency,Vt={},pi=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},Jf=l=>{for(var c of l)(l=pi(c))&&(Vt[l]=c)};function A_(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),Jf(l),Vt.sd=pi(l[3]),Vt.Ud=l,Vt.sd}function ci(l){if(!(l=Vt[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}nt(ci.td??0),c=ai(l)+1;var w=Sr(c);return w&&$t(l,w,c),ci.td=w,ci.td}function O_(l){l>>>=0;var c=(v(),F).length;if(l<=c||4294901760<l)return!1;for(var w=1;4>=w;w*=2){var g=c*(1+.2/w);g=Math.min(g,l+100663296);e:{g=(Math.min(4294901760,65536*Math.ceil(Math.max(l,g)/65536))-bt.buffer.byteLength+65535)/65536|0;try{bt.grow(g),H();var S=1;break e}catch{}S=void 0}if(S)return!0}return!1}function M_(l,c,w){if(l>>>=0,c>>>=0,Vt.sd==l)var g=Vt.Ud;else(g=Error().stack.toString().split(`
`))[0]=="Error"&&g.shift(),Jf(g);for(var S=3;g[S]&&pi(g[S])!=l;)++S;for(l=0;l<w&&g[l+S];++l)(v(),A)[c+4*l>>>2>>>0]=pi(g[l+S]);return l}var La,Wa={},em=()=>{if(!La){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in Wa)Wa[l]===void 0?delete c[l]:c[l]=Wa[l];var w=[];for(l in c)w.push(`${l}=${c[l]}`);La=w}return La};function tm(l,c){if(n)return ge(19,1,l,c);l>>>=0,c>>>=0;var w,g=0,S=0;for(w of em()){var E=c+g;(v(),N)[l+S>>>2>>>0]=E,g+=$t(w,E,1/0)+1,S+=4}return 0}function rm(l,c){if(n)return ge(20,1,l,c);l>>>=0,c>>>=0;var w=em();for(var g of((v(),N)[l>>>2>>>0]=w.length,l=0,w))l+=ai(g)+1;return(v(),N)[c>>>2>>>0]=l,0}function im(l){return n?ge(21,1,l):52}function nm(l,c,w,g,S){return n?ge(22,1,l,c,w,g,S):52}function am(l,c,w,g){return n?ge(23,1,l,c,w,g):52}function sm(l,c,w,g){return n?ge(24,1,l,c,w,g):70}var B_=[null,[],[]];function om(l,c,w,g){if(n)return ge(25,1,l,c,w,g);c>>>=0,w>>>=0,g>>>=0;for(var S=0,E=0;E<w;E++){var O=(v(),N)[c>>>2>>>0],R=(v(),N)[c+4>>>2>>>0];c+=8;for(var V=0;V<R;V++){var Z=l,se=(v(),F)[O+V>>>0],he=B_[Z];se===0||se===10?((Z===1?I:k)(Sf(he)),he.length=0):he.push(se)}S+=R}return(v(),N)[g>>>2>>>0]=S,0}function R_(l){return l>>>0}n||(function(){for(var l=t.numThreads-1;l--;)yf();Se.push(async()=>{var c=(async function(){if(!n)return Promise.all(_t.map(gf))})();Re++,await c,--Re==0&&be&&(c=be,be=null,c())})})(),n||(bt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),H()),t.wasmBinary&&(f=t.wasmBinary),t.stackSave=()=>ue(),t.stackRestore=l=>oe(l),t.stackAlloc=l=>Ga(l),t.setValue=function(l,c,w="i8"){switch(w.endsWith("*")&&(w="*"),w){case"i1":case"i8":(v(),P)[l>>>0]=c;break;case"i16":(v(),G)[l>>>1>>>0]=c;break;case"i32":(v(),A)[l>>>2>>>0]=c;break;case"i64":(v(),ie)[l>>>3>>>0]=BigInt(c);break;case"float":(v(),X)[l>>>2>>>0]=c;break;case"double":(v(),U)[l>>>3>>>0]=c;break;case"*":(v(),N)[l>>>2>>>0]=c;break;default:j(`invalid type for setValue: ${w}`)}},t.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return(v(),P)[l>>>0];case"i16":return(v(),G)[l>>>1>>>0];case"i32":return(v(),A)[l>>>2>>>0];case"i64":return(v(),ie)[l>>>3>>>0];case"float":return(v(),X)[l>>>2>>>0];case"double":return(v(),U)[l>>>3>>>0];case"*":return(v(),N)[l>>>2>>>0];default:j(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Ce,t.stringToUTF8=$t,t.lengthBytesUTF8=ai;var um,lm,hi,nt,Sr,qa,dm,pm,cm,Va,hm,fm,le,Tr,mm,oe,Ga,ue,gm,Fa,ym,wm,_m,Ha,bm,$m,vm,xm,Sm,Tm,Im,km,Em,Cm,zm,Am,Om,Mm,Bm,Rm,Dm,Nm,Pm,Um,Lm,Wm,qm,Vm,Gm,Fm,Hm,jm,Km,Zm,Xm,Ym,Qm,Jm,eg,tg,rg,ig,ng,ag,sg,ct,D_=[dt,Lt,bf,Tf,If,kf,Ef,Cf,zf,Af,Of,Mf,Bf,Rf,Df,Nf,Zf,Xf,Yf,tm,rm,im,nm,am,sm,om],ja={1124124:(l,c,w,g,S)=>{if(t===void 0||!t.jd)return 1;if((l=Ce(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(c=Number(c>>>0),w=Number(w>>>0),g=Number(g>>>0),c+w>l.byteLength)return 3;try{let E=l.subarray(c,c+w);switch(S){case 0:(v(),F).set(E,g>>>0);break;case 1:t.ae?t.ae(g,E):t.Td(g,E);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,c,w)=>{t.Dd(l,(v(),F).subarray(c>>>0,c+w>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,c,w)=>{t.rd(Number(l),Number(c),Number(w),!0)},1125376:(l,c,w)=>{t.rd(Number(l),Number(c),Number(w))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,c,w)=>{t.ic("HardSigmoid",l,{alpha:c,beta:w})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,c,w)=>{t.ic("Clip",l,{min:c,max:w})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,c)=>{t.ic("Elu",l,{alpha:c})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,c)=>{t.ic("LeakyRelu",l,{alpha:c})},1127173:(l,c)=>{t.ic("ThresholdedRelu",l,{alpha:c})},1127243:(l,c)=>{t.ic("Cast",l,{to:c})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,c,w,g,S)=>{t.ic("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1128012:(l,c,w,g,S)=>{t.ic("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1128186:(l,c,w,g,S)=>{t.ic("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1128360:(l,c,w,g,S)=>{t.ic("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1128535:(l,c,w,g,S)=>{t.ic("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1128709:(l,c,w,g,S)=>{t.ic("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1128882:(l,c,w,g,S)=>{t.ic("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1129055:(l,c,w,g,S)=>{t.ic("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1129232:(l,c,w,g,S)=>{t.ic("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1129412:(l,c,w,g,S)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,c,w)=>{t.ic("Transpose",l,{perm:c?Array.from((v(),A).subarray(Number(c)>>>0,Number(w)>>>0)):[]})},1129769:(l,c,w,g)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ce(w),format:g?"NHWC":"NCHW"})},1129902:(l,c,w,g)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ce(w),format:g?"NHWC":"NCHW"})},1130035:(l,c,w,g)=>{t.ic("DFT",l,{axis:c,inverse:w,onesided:g})},1130127:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe,xt)=>{t.ic("ConvTranspose",l,{format:V?"NHWC":"NCHW",autoPad:c,dilations:[w],group:g,kernelShape:[S],pads:[E,O],strides:[R],wIsConst:()=>!!(v(),P)[Z>>>0],outputPadding:se?Array.from((v(),A).subarray(Number(se)>>>0,Number(he)>>>0)):[],outputShape:we?Array.from((v(),A).subarray(Number(we)>>>0,Number(xe)>>>0)):[],activation:Ce(xt)})},1130560:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe)=>{t.ic("ConvTranspose",l,{format:R?"NHWC":"NCHW",autoPad:c,dilations:Array.from((v(),A).subarray(Number(w)>>>0,(Number(w)>>>0)+2>>>0)),group:g,kernelShape:Array.from((v(),A).subarray(Number(S)>>>0,(Number(S)>>>0)+2>>>0)),pads:Array.from((v(),A).subarray(Number(E)>>>0,(Number(E)>>>0)+4>>>0)),strides:Array.from((v(),A).subarray(Number(O)>>>0,(Number(O)>>>0)+2>>>0)),wIsConst:()=>!!(v(),P)[V>>>0],outputPadding:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],outputShape:he?Array.from((v(),A).subarray(Number(he)>>>0,Number(we)>>>0)):[],activation:Ce(xe)})},1131221:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe,xt)=>{t.ic("ConvTranspose",l,{format:V?"NHWC":"NCHW",autoPad:c,dilations:[w],group:g,kernelShape:[S],pads:[E,O],strides:[R],wIsConst:()=>!!(v(),P)[Z>>>0],outputPadding:se?Array.from((v(),A).subarray(Number(se)>>>0,Number(he)>>>0)):[],outputShape:we?Array.from((v(),A).subarray(Number(we)>>>0,Number(xe)>>>0)):[],activation:Ce(xt)})},1131654:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe)=>{t.ic("ConvTranspose",l,{format:R?"NHWC":"NCHW",autoPad:c,dilations:Array.from((v(),A).subarray(Number(w)>>>0,(Number(w)>>>0)+2>>>0)),group:g,kernelShape:Array.from((v(),A).subarray(Number(S)>>>0,(Number(S)>>>0)+2>>>0)),pads:Array.from((v(),A).subarray(Number(E)>>>0,(Number(E)>>>0)+4>>>0)),strides:Array.from((v(),A).subarray(Number(O)>>>0,(Number(O)>>>0)+2>>>0)),wIsConst:()=>!!(v(),P)[V>>>0],outputPadding:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],outputShape:he?Array.from((v(),A).subarray(Number(he)>>>0,Number(we)>>>0)):[],activation:Ce(xe)})},1132315:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132406:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe)=>{t.ic("AveragePool",l,{format:xe?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:S,dilations:E?Array.from((v(),A).subarray(Number(E)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from((v(),A).subarray(Number(R)>>>0,Number(V)>>>0)):[],pads:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:he?Array.from((v(),A).subarray(Number(he)>>>0,Number(we)>>>0)):[]})},1132885:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132976:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe)=>{t.ic("AveragePool",l,{format:xe?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:S,dilations:E?Array.from((v(),A).subarray(Number(E)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from((v(),A).subarray(Number(R)>>>0,Number(V)>>>0)):[],pads:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:he?Array.from((v(),A).subarray(Number(he)>>>0,Number(we)>>>0)):[]})},1133455:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1133542:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe)=>{t.ic("MaxPool",l,{format:xe?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:S,dilations:E?Array.from((v(),A).subarray(Number(E)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from((v(),A).subarray(Number(R)>>>0,Number(V)>>>0)):[],pads:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:he?Array.from((v(),A).subarray(Number(he)>>>0,Number(we)>>>0)):[]})},1134017:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1134104:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe)=>{t.ic("MaxPool",l,{format:xe?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:S,dilations:E?Array.from((v(),A).subarray(Number(E)>>>0,Number(O)>>>0)):[],kernel_shape:R?Array.from((v(),A).subarray(Number(R)>>>0,Number(V)>>>0)):[],pads:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:he?Array.from((v(),A).subarray(Number(he)>>>0,Number(we)>>>0)):[]})},1134579:(l,c,w,g,S)=>{t.ic("Gemm",l,{alpha:c,beta:w,transA:g,transB:S})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,c,w,g)=>{t.ic("ArgMax",l,{keepDims:!!c,selectLastIndex:!!w,axis:g})},1134845:(l,c,w,g)=>{t.ic("ArgMin",l,{keepDims:!!c,selectLastIndex:!!w,axis:g})},1134953:(l,c)=>{t.ic("Softmax",l,{axis:c})},1135016:(l,c)=>{t.ic("Concat",l,{axis:c})},1135076:(l,c,w,g,S)=>{t.ic("Split",l,{axis:c,numOutputs:w,splitSizes:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,c)=>{t.ic("Gather",l,{axis:Number(c)})},1135357:(l,c)=>{t.ic("GatherElements",l,{axis:Number(c)})},1135436:(l,c)=>{t.ic("GatherND",l,{batch_dims:Number(c)})},1135515:(l,c,w,g,S,E,O,R,V,Z,se)=>{t.ic("Resize",l,{antialias:c,axes:w?Array.from((v(),A).subarray(Number(w)>>>0,Number(g)>>>0)):[],coordinateTransformMode:Ce(S),cubicCoeffA:E,excludeOutside:O,extrapolationValue:R,keepAspectRatioPolicy:Ce(V),mode:Ce(Z),nearestMode:Ce(se)})},1135877:(l,c,w,g,S,E,O)=>{t.ic("Slice",l,{starts:c?Array.from((v(),A).subarray(Number(c)>>>0,Number(w)>>>0)):[],ends:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[],axes:E?Array.from((v(),A).subarray(Number(E)>>>0,Number(O)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,c,w)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:w?"NHWC":"NCHW"})},1136307:(l,c,w)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:w?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,c)=>{t.ic("Einsum",l,{equation:Ce(c)})},1136555:(l,c,w,g,S)=>{t.ic("Pad",l,{mode:c,value:w,pads:g?Array.from((v(),A).subarray(Number(g)>>>0,Number(S)>>>0)):[]})},1136698:(l,c,w,g,S,E)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:w,spatial:!!S,trainingMode:!!g,format:E?"NHWC":"NCHW"})},1136867:(l,c,w,g,S,E)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:w,spatial:!!S,trainingMode:!!g,format:E?"NHWC":"NCHW"})},1137036:(l,c,w)=>{t.ic("CumSum",l,{exclusive:Number(c),reverse:Number(w)})},1137133:(l,c,w)=>{t.ic("DequantizeLinear",l,{axis:c,blockSize:w})},1137223:(l,c,w,g,S)=>{t.ic("GridSample",l,{align_corners:c,mode:Ce(w),padding_mode:Ce(g),format:S?"NHWC":"NCHW"})},1137393:(l,c,w,g,S)=>{t.ic("GridSample",l,{align_corners:c,mode:Ce(w),padding_mode:Ce(g),format:S?"NHWC":"NCHW"})},1137563:(l,c)=>{t.ic("ScatterND",l,{reduction:Ce(c)})},1137648:(l,c,w,g,S,E,O,R,V)=>{t.ic("Attention",l,{numHeads:c,isUnidirectional:w,maskFilterValue:g,scale:S,doRotary:E,qkvHiddenSizes:O?Array.from((v(),A).subarray(Number(R)>>>0,Number(R)+O>>>0)):[],pastPresentShareBuffer:!!V})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe,xt,Ka)=>{t.ic("Conv",l,{format:he?"NHWC":"NCHW",auto_pad:c,dilations:w?Array.from((v(),A).subarray(Number(w)>>>0,Number(g)>>>0)):[],group:S,kernel_shape:E?Array.from((v(),A).subarray(Number(E)>>>0,Number(O)>>>0)):[],pads:R?Array.from((v(),A).subarray(Number(R)>>>0,Number(V)>>>0)):[],strides:Z?Array.from((v(),A).subarray(Number(Z)>>>0,Number(se)>>>0)):[],w_is_const:()=>!!(v(),P)[Number(we)>>>0],activation:Ce(xe),activation_params:xt?Array.from((v(),X).subarray(Number(xt)>>>0,Number(Ka)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,c,w,g,S,E,O,R,V)=>{t.ic("GroupQueryAttention",l,{numHeads:c,kvNumHeads:w,scale:g,softcap:S,doRotary:E,rotaryInterleaved:O,smoothSoftmax:R,localWindowSize:V})},1138945:(l,c,w,g)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:w,simplified:!!g})},1139056:(l,c,w,g)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:w,simplified:!!g})},1139167:(l,c,w,g,S,E)=>{t.ic("MatMulNBits",l,{k:c,n:w,accuracyLevel:g,bits:S,blockSize:E})},1139294:(l,c,w,g,S,E)=>{t.ic("MultiHeadAttention",l,{numHeads:c,isUnidirectional:w,maskFilterValue:g,scale:S,doRotary:E})},1139453:(l,c)=>{t.ic("QuickGelu",l,{alpha:c})},1139517:(l,c,w,g,S)=>{t.ic("RotaryEmbedding",l,{interleaved:!!c,numHeads:w,rotaryEmbeddingDim:g,scale:S})},1139656:(l,c,w)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!w})},1139758:(l,c,w)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!w})},1139860:(l,c,w,g)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:w,blockSize:g})},1139981:l=>{t.Qd(l)},1140015:(l,c)=>t.Sd(Number(l),Number(c),t.hd.Vd,t.hd.errors)};function N_(l,c,w){return Gf(async()=>{await t.Od(Number(l),Number(c),Number(w))})}function P_(){return typeof wasmOffsetConverter<"u"}function U_(l,c,w,g){var S=ue();try{return Em(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function L_(l,c,w){var g=ue();try{return Im(l,c,w)}catch(S){if(oe(g),S!==S+0)throw S;le(1,0)}}function W_(l){var c=ue();try{Sm(l)}catch(w){if(oe(c),w!==w+0)throw w;le(1,0)}}function q_(l,c){var w=ue();try{return Ha(l,c)}catch(g){if(oe(w),g!==g+0)throw g;le(1,0)}}function V_(l,c,w){var g=ue();try{_m(l,c,w)}catch(S){if(oe(g),S!==S+0)throw S;le(1,0)}}function G_(l,c,w,g){var S=ue();try{return Mm(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function F_(l,c){var w=ue();try{Cm(l,c)}catch(g){if(oe(w),g!==g+0)throw g;le(1,0)}}function H_(l,c,w,g,S,E,O){var R=ue();try{return km(l,c,w,g,S,E,O)}catch(V){if(oe(R),V!==V+0)throw V;le(1,0)}}function j_(l,c,w,g,S,E){var O=ue();try{bm(l,c,w,g,S,E)}catch(R){if(oe(O),R!==R+0)throw R;le(1,0)}}function K_(l,c,w,g){var S=ue();try{vm(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function Z_(l,c,w,g,S){var E=ue();try{Tm(l,c,w,g,S)}catch(O){if(oe(E),O!==O+0)throw O;le(1,0)}}function X_(l,c,w,g,S,E,O){var R=ue();try{Am(l,c,w,g,S,E,O)}catch(V){if(oe(R),V!==V+0)throw V;le(1,0)}}function Y_(l,c,w,g,S,E,O){var R=ue();try{Om(l,c,w,g,S,E,O)}catch(V){if(oe(R),V!==V+0)throw V;le(1,0)}}function Q_(l,c,w,g,S,E,O,R){var V=ue();try{Nm(l,c,w,g,S,E,O,R)}catch(Z){if(oe(V),Z!==Z+0)throw Z;le(1,0)}}function J_(l,c,w,g,S){var E=ue();try{return zm(l,c,w,g,S)}catch(O){if(oe(E),O!==O+0)throw O;le(1,0)}}function eb(l,c,w){var g=ue();try{return xm(l,c,w)}catch(S){if(oe(g),S!==S+0)throw S;le(1,0)}}function tb(l,c,w,g,S,E,O,R){var V=ue();try{Pm(l,c,w,g,S,E,O,R)}catch(Z){if(oe(V),Z!==Z+0)throw Z;le(1,0)}}function rb(l,c,w,g,S,E,O,R,V,Z,se,he){var we=ue();try{Bm(l,c,w,g,S,E,O,R,V,Z,se,he)}catch(xe){if(oe(we),xe!==xe+0)throw xe;le(1,0)}}function ib(l,c,w){var g=ue();try{return Um(l,c,w)}catch(S){if(oe(g),S!==S+0)throw S;return le(1,0),0n}}function nb(l,c,w,g,S,E,O,R,V){var Z=ue();try{$m(l,c,w,g,S,E,O,R,V)}catch(se){if(oe(Z),se!==se+0)throw se;le(1,0)}}function ab(l){var c=ue();try{return Lm(l)}catch(w){if(oe(c),w!==w+0)throw w;le(1,0)}}function sb(l,c){var w=ue();try{return tg(l,c)}catch(g){if(oe(w),g!==g+0)throw g;return le(1,0),0n}}function ob(l,c,w,g){var S=ue();try{return Wm(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function ub(l,c,w,g,S,E,O){var R=ue();try{rg(l,c,w,g,S,E,O)}catch(V){if(oe(R),V!==V+0)throw V;le(1,0)}}function lb(l){var c=ue();try{return qm(l)}catch(w){if(oe(c),w!==w+0)throw w;return le(1,0),0n}}function db(l,c,w,g,S){var E=ue();try{return Km(l,c,w,g,S)}catch(O){if(oe(E),O!==O+0)throw O;le(1,0)}}function pb(l,c,w,g,S,E){var O=ue();try{return Zm(l,c,w,g,S,E)}catch(R){if(oe(O),R!==R+0)throw R;le(1,0)}}function cb(l,c,w,g,S,E){var O=ue();try{return Rm(l,c,w,g,S,E)}catch(R){if(oe(O),R!==R+0)throw R;le(1,0)}}function hb(l,c,w,g,S,E){var O=ue();try{return Xm(l,c,w,g,S,E)}catch(R){if(oe(O),R!==R+0)throw R;le(1,0)}}function fb(l,c,w,g,S,E,O,R){var V=ue();try{return Dm(l,c,w,g,S,E,O,R)}catch(Z){if(oe(V),Z!==Z+0)throw Z;le(1,0)}}function mb(l,c,w,g,S){var E=ue();try{return Ym(l,c,w,g,S)}catch(O){if(oe(E),O!==O+0)throw O;return le(1,0),0n}}function gb(l,c,w,g){var S=ue();try{return Qm(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function yb(l,c,w,g){var S=ue();try{return Jm(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function wb(l,c,w,g,S,E,O,R,V,Z,se,he){var we=ue();try{return eg(l,c,w,g,S,E,O,R,V,Z,se,he)}catch(xe){if(oe(we),xe!==xe+0)throw xe;le(1,0)}}function _b(l,c,w,g,S,E,O,R,V,Z,se){var he=ue();try{Hm(l,c,w,g,S,E,O,R,V,Z,se)}catch(we){if(oe(he),we!==we+0)throw we;le(1,0)}}function bb(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe,xt,Ka){var Sb=ue();try{jm(l,c,w,g,S,E,O,R,V,Z,se,he,we,xe,xt,Ka)}catch(Za){if(oe(Sb),Za!==Za+0)throw Za;le(1,0)}}function $b(l,c,w){var g=ue();try{return Vm(l,c,w)}catch(S){if(oe(g),S!==S+0)throw S;le(1,0)}}function vb(l,c,w){var g=ue();try{return Gm(l,c,w)}catch(S){if(oe(g),S!==S+0)throw S;le(1,0)}}function xb(l,c,w,g){var S=ue();try{Fm(l,c,w,g)}catch(E){if(oe(S),E!==E+0)throw E;le(1,0)}}function fi(){if(0<Re)be=fi;else if(n)$?.(t),K();else{for(var l=Se;0<l.length;)l.shift()(t);0<Re?be=fi:(t.calledRun=!0,C||(K(),$?.(t)))}}return n||(ct=await Be(),fi()),t.PTR_SIZE=4,L?t:new Promise((l,c)=>{$=l,x=c})}var ws,_s,zg=W(()=>{"use strict";ws=ys,_s=globalThis.self?.name?.startsWith("em-pthread"),_s&&ys()}),zi,Ai,bs,We,$s,Er,vs,xs,Oi,Ss,Mi,Ts,Bi,Is,Ri=W(()=>{"use strict";ki(),zi=typeof location>"u"?void 0:location.origin,Ai=self.location.href>"file:"&&self.location.href<"file;",bs=()=>{if(Ai){let e=URL;return new URL(new e("ort.bundle.min.mjs",self.location.href).href,zi).href}return self.location.href},We=bs(),$s=()=>{if(We&&!We.startsWith("blob:"))return We.substring(0,We.lastIndexOf("/")+1)},Er=(e,t)=>{try{let r=t??We;return(r?new URL(e,r):new URL(e)).origin===zi}catch{return!1}},vs=(e,t)=>{let r=t??We;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},xs=(e,t)=>`${t??"./"}${e}`,Oi=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Ss=async e=>(await import(e)).default,Mi=(Cg(),tr(fs)).default,Ts=async()=>{if(!We)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Er(We))return[void 0,Mi()];let e=await Oi(We);return[e,Mi(e)]},Bi=(zg(),tr(gs)).default,Is=async(e,t,r,i)=>{let n=Bi&&!(e||t);if(n)if(We)n=Er(We)||i&&!r;else if(i&&!r)n=!0;else throw new Error("cannot determine the script source URL.");if(n)return[void 0,Bi];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??vs(a,t),o=r&&s&&!Er(s,t),u=o?await Oi(s):s??xs(a,t);return[o?u:void 0,await Ss(u)]}}}),Di,Cr,nr,Ni,ks,Es,Cs,Pi,ye,kt=W(()=>{"use strict";Ri(),Cr=!1,nr=!1,Ni=!1,ks=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Es=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Cs=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Pi=async e=>{if(Cr)return Promise.resolve();if(nr)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ni)throw new Error("previous call to 'initializeWebAssembly()' failed.");nr=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Cs())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Es())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=ks();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,a=typeof n=="string"?n:void 0,s=n?.mjs,o=s?.href??s,u=n?.wasm,d=u?.href??u,p=e.wasmBinary,[h,f]=await Is(o,a,r>1,!!p||!!d),m=!1,y=[];if(t>0&&y.push(new Promise($=>{setTimeout(()=>{m=!0,$()},t)})),y.push(new Promise(($,x)=>{let b={numThreads:r};if(p)b.wasmBinary=p,b.locateFile=_=>_;else if(d||a)b.locateFile=_=>d??a+_;else if(o&&o.indexOf("blob:")!==0)b.locateFile=_=>new URL(_,o).href;else if(h){let _=$s();_&&(b.locateFile=T=>_+T)}f(b).then(_=>{nr=!1,Cr=!0,Di=_,$(),h&&URL.revokeObjectURL(h)},_=>{nr=!1,Ni=!0,x(_)})})),await Promise.race(y),m)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ye=()=>{if(Cr&&Di)return Di;throw new Error("WebAssembly is not initialized yet.")}}),He,zr,pe,Ui=W(()=>{"use strict";kt(),He=(e,t)=>{let r=ye(),i=r.lengthBytesUTF8(e)+1,n=r._malloc(i);return r.stringToUTF8(e,n,i),t.push(n),n},zr=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,a])=>{let s=t?t+n:n;if(typeof a=="object")zr(a,s+".",r,i);else if(typeof a=="string"||typeof a=="number")i(s,a.toString());else if(typeof a=="boolean")i(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},pe=e=>{let t=ye(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetLastError(n,n+i);let a=Number(t.getValue(n,i===4?"i32":"i64")),s=t.getValue(n+i,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),zs,Ag=W(()=>{"use strict";kt(),Ui(),zs=(e,t)=>{let r=ye(),i=0,n=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let s=0;e?.tag!==void 0&&(s=He(e.tag,n)),i=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),i===0&&pe("Can't create run options."),e?.extra!==void 0&&zr(e.extra,"",new WeakSet,(o,u)=>{let d=He(o,n),p=He(u,n);r._OrtAddRunConfigEntry(i,d,p)!==0&&pe(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(i,o)!==0&&pe("Can't add an active LoRA adapter.");return[i,n]}catch(s){throw i!==0&&r._OrtReleaseRunOptions(i),n.forEach(o=>r._free(o)),s}}}),As,Os,Ms,Et,Bs,Rs,Og=W(()=>{"use strict";kt(),Ui(),As=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Os=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Ms=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Et=(e,t,r,i)=>{let n=He(t,i),a=He(r,i);ye()._OrtAddSessionConfigEntry(e,n,a)!==0&&pe(`Can't set a session config entry: ${t} - ${r}.`)},Bs=async(e,t,r)=>{let i=t.executionProviders;for(let n of i){let a=typeof n=="string"?n:n.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",Et(e,"session.disable_quant_qdq","1",r),Et(e,"session.disable_qdq_constant_folding","1",r),typeof n!="string"){let f=n?.deviceType;f&&Et(e,"deviceType",f,r)}break;case"webgpu":if(a="JS",typeof n!="string"){let f=n;if(f?.preferredLayout){if(f.preferredLayout!=="NCHW"&&f.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${f.preferredLayout}`);Et(e,"preferredLayout",f.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,d=0,p=0;if(u>0){d=ye()._malloc(u*ye().PTR_SIZE),r.push(d),p=ye()._malloc(u*ye().PTR_SIZE),r.push(p);for(let f=0;f<u;f++)ye().setValue(d+f*ye().PTR_SIZE,s[f][0],"*"),ye().setValue(p+f*ye().PTR_SIZE,s[f][1],"*")}let h;if(o===void 0){let f=He(a,r);h=await ye()._OrtAppendExecutionProvider(e,f,d,p,u)}h!==0&&pe(`Can't append execution provider: ${a}.`)}},Rs=async e=>{let t=ye(),r=0,i=[],n=e||{};Ms(n);try{let a=As(n.graphOptimizationLevel??"all"),s=Os(n.executionMode??"sequential"),o=typeof n.logId=="string"?He(n.logId,i):0,u=n.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=n.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let p=typeof n.optimizedModelFilePath=="string"?He(n.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(a,!!n.enableCpuMemArena,!!n.enableMemPattern,s,!!n.enableProfiling,0,o,u,d,p),r===0&&pe("Can't create session options."),n.executionProviders&&await Bs(r,n,i),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);Et(r,"enableGraphCapture",n.enableGraphCapture.toString(),i)}if(n.freeDimensionOverrides)for(let[h,f]of Object.entries(n.freeDimensionOverrides)){if(typeof h!="string")throw new Error(`free dimension override name must be a string: ${h}`);if(typeof f!="number"||!Number.isInteger(f)||f<0)throw new Error(`free dimension override value must be a non-negative integer: ${f}`);let m=He(h,i);t._OrtAddFreeDimensionOverride(r,m,f)!==0&&pe(`Can't set a free dimension override: ${h} - ${f}.`)}return n.extra!==void 0&&zr(n.extra,"",new WeakSet,(h,f)=>{Et(r,h,f,i)}),[r,i]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&pe("Can't release session options."),i.forEach(s=>t._free(s)),a}}}),Ct,st,zt,Ar,Or,Li,Wi,qi,ee=W(()=>{"use strict";Ct=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},st=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},zt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((n,a)=>n*a,1);return r>0?Math.ceil(i*r):void 0},Ar=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Or=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Li=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wi=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",qi=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Mr,Vi=W(()=>{"use strict";ki(),Mr=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),a;try{a=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let u=Math.ceil(i/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await n.read();if(o)break;let d=u.byteLength;new Uint8Array(a,s,d).set(u),s+=d}return new Uint8Array(a,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Ds,Ns,Ps,Us,Gi,Ls,de,ot=W(()=>{"use strict";ee(),Ds=["V","I","W","E","F"],Ns=(e,t)=>{console.log(`[${Ds[e]},${new Date().toISOString()}]${t}`)},Gi=(e,t)=>{Ps=e,Us=t},Ls=(e,t)=>{let r=Or(e),i=Or(Ps);r>=i&&Ns(r,typeof t=="function"?t():t)},de=(...e)=>{Us&&Ls(...e)}}),Ws,Ht,M,Br,qs,Vs,Gs,ne=W(()=>{"use strict";Ws=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Ht=class{static calcShape(e,t,r=!1){let i=e.length,n=t.length;if(i===0)return t;if(n===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(i<2||n<2)return;let o=Ws.calcMatMulShape([e[i-2],e[i-1]],[t[n-2],t[n-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=i-o<0?1:e[i-o],d=n-o<0?1:t[n-o];if(u!==d&&u>1&&d>1)return;let p=Math.max(u,d);if(u&&d)s[a-o]=Math.max(u,d);else{if(p>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[i-n])return!1;return!0}},M=class mi{static size(t){return mi.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let n=new Array(i),a=i-1;for(;a>=0;){if(t[a]%r===0){n[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");n[a]=1,r/=t[a],a--}for(a--;a>=0;a--)n[a]=t[a];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return mi.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return mi.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let n=1;for(let a=r;a<i;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[a])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let n=r-3;n>=0;--n)i[n]=i[n+1]*t[n+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((n,a)=>n+r[a]+r[a+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,n)=>i===r[n])}},Br=class St{static adjustPoolAttributes(t,r,i,n,a,s){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<n.length){if(n[o]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let o=0;o<i.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<i.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=i[o]||s[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,n,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)St.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],i[u],n[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,i,n,a,s,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return St.computeShapeHelper(t,r,d,i,n,a,s,o,u),d}static computeConvOutputShape(t,r,i,n,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return St.computeShapeHelper(!1,t,u,i,n,a,s,o),u}static computeShapeHelper(t,r,i,n,a,s,o,u,d=0){if(t)for(let p=0;p<r.length-2;p++)i.push(1);else for(let p=0;p<r.length-2;p++)i.push(St.adjustPadAndReturnShape(r[p+2],n[p],a[p],s[p],o,p,p+r.length-2,u,d))}static computeOutputSize(t,r,i,n,a){let s=Math.floor(t/r)+1;return a===1&&(s=Math.ceil(t/r)+1,(s-1)*r>=i+n&&(s-=1)),s}static adjustPadAndReturnShape(t,r,i,n,a,s,o,u,d=0){let p=i*(n-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,St.computeOutputSize(t-p,r,t,0,d);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let h=(Math.floor((t+r-1)/r)-1)*r+n-t;return a[s]=Math.floor(u==="SAME_LOWER"?(h+1)/2:h/2),a[o]=h-a[s],St.computeOutputSize(t+a[s]+a[o]-p,r,t,a[s],d)}default:throw new Error("Unsupported AutoPad type")}else return St.computeOutputSize(t+a[s]+a[o]-p,r,t,a[s],d)}},qs=class{static getShapeOfGemmResult(e,t,r,i,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(i?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(n&&!Ht.isValidBroadcast(n,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},Vs=-34028234663852886e22,Gs=34028234663852886e22}),Fi,Fs=W(()=>{"use strict";ee(),Fi=(e,t)=>new(Ar(t))(e)}),Hi,Hs,ji,js,Ki,Ks,Zi,Xi,Yi,Zs,Xs,Mg=W(()=>{"use strict";ee(),ot(),Hi=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Hs=(e,t)=>{if(t==="int32")return e;let r=Hi.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let n=e.byteLength/i,a=new(Ar(t))(e.buffer,e.byteOffset,n);switch(t){case"int64":case"uint64":{let s=new Int32Array(n);for(let o=0;o<n;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},ji=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let n=BigInt64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"uint64":{if(i.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let n=BigUint64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"int8":{if(i.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let n=Int8Array.from(i,Number);return new Uint8Array(n.buffer)}case"uint8":{if(i.some(n=>n<0||n>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let n=Uint32Array.from(i,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},js=1,Ki=()=>js++,Ks=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Zi=(e,t)=>{let r=Hi.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,n)=>i*n)*r/8):0},Xi=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:n,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=n,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Zi(this.dataType,this.tensorShape)}destroy(){de("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=ji(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,n)=>i===r[n])}setIsDataConverted(e){this.isDataConverted=e}},Yi=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let n=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!a?.input.dataTypes.includes(t)){if(s=Ks.get(t),!s||!a?.input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);de("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Zi(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Hs(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else de("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?ji(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Zs=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Ki();return this.tensorTrackersById.set(e,new Yi(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,n){de("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${n}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,i,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){de("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let n=this.getMLContext(e),a=Ki(),s=new Xi({sessionId:e,context:n,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(a,new Yi(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,i,n,a,s){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,r)){de("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let h=this.freeTensors.splice(d,1)[0];return h.sessionId=e,h}de("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:i,writable:n,readable:a});return new Xi({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Xs=(...e)=>new Zs(...e)}),ar,Ys,Qs,Bg=W(()=>{"use strict";ee(),kt(),Fs(),Mg(),ot(),ar=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Ys=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((n,a)=>n===i[a]&&e[n]===t[n])},Qs=class{constructor(e){this.tensorManager=Xs(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Gi(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){de("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){de("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)de("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>Ys(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(n=>n.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){de("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,n){let a=ar.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,i,n)}async createTemporaryTensor(e,t,r){de("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=ar.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,i,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!ye().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");de("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Fi(r,t)}}registerMLTensor(e,t,r,i){let n=ar.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,n,i);return de("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${i}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=ar.get(Ct(t)),n=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:r?!!n?.input.dataTypes.includes(i):!!n?.output.dataTypes.includes(i)}flush(){}}}),Qi=W(()=>{"use strict"}),Ji,Rr,Dr,Js,eo,en,tn,to,ro,Rg=W(()=>{"use strict";ot(),Qi(),Ji=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Rr=[],Dr=e=>Math.ceil(Number(e)/16)*16,Js=e=>{for(let t=0;t<Rr.length;t++){let r=Rr[t];if(e<=r)return r}return Math.ceil(e/16)*16},eo=1,en=()=>eo++,tn=async(e,t,r,i)=>{let n=Dr(r),a=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,n),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(i){let u=i();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},to=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Ji)Rr.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,n=t.byteLength,a=Dr(n),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${n}`);if(a===n&&i%4===0)this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,r,i,n);else{let o=new Uint8Array(a);o.set(t),this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,o,0,a)}de("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=Dr(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return de("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=en();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),de("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),de("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Js(e),i,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||a){let o=(n?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let s={id:en(),type:0,buffer:i};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),de("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return de("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await tn(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Ji.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(de("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},ro=(...e)=>new to(...e)}),io,fe,Te=W(()=>{"use strict";io=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},fe=e=>new io(e)}),jt,Nr,ze,Ae,J,Ie,rn,Kt,mt,Q,sr,D,Y,no,nn,ao,so,ae=W(()=>{"use strict";ee(),ne(),jt=64,Nr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ze=(e,t=1)=>{let r=Nr(e,t);return typeof r=="string"?r:r[0]},Ae=(e,t=1)=>{let r=Nr(e,t);return typeof r=="string"?r:r[1]},J=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:M.computeStrides(r)})}),t},Ie=e=>e%4===0?4:e%2===0?2:1,rn=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Kt=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,mt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Q=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,sr=(e,t,r,i,n)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,d=Nr(t,n),p=typeof d=="string"?d:d[1],h=typeof d=="string"?d:d[0],f={indices:u,value:p,storage:h,tensor:t},m=L=>typeof L=="string"?L:`${L}u`,y={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},$=a?"uniforms.":"",x=`${$}${e}_shape`,b=`${$}${e}_strides`,_="";for(let L=0;L<s-1;L++)_+=`
    let dim${L} = current / ${Q(b,L,s)};
    let rest${L} = current % ${Q(b,L,s)};
    indices[${L}] = dim${L};
    current = rest${L};
    `;_+=`indices[${s-1}] = current;`;let T=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${f.indices} {
    var indices: ${f.indices};
    var current = offset;
    ${_}
    return indices;
  }`,I=L=>(y.offsetToIndices=!0,s<2?L:`o2i_${e}(${L})`),k=[];if(s>=2)for(let L=s-1;L>=0;L--)k.push(`${Q(b,L,s)} * (indices[${L}])`);let C=s<2?"":`
  fn i2o_${e}(indices: ${f.indices}) -> u32 {
    return ${k.join("+")};
  }`,z=L=>(y.indicesToOffset=!0,s<2?L:`i2o_${e}(${L})`),v=(...L)=>s===0?"0u":`${f.indices}(${L.map(m).join(",")})`,B=(L,H)=>s<2?`${L}`:`${Q(L,H,s)}`,P=(L,H,K)=>s<2?`${L}=${K};`:`${Q(L,H,s)}=${K};`,F={},G=(L,H)=>{y.broadcastedIndicesToOffset=!0;let K=`${H.name}broadcastedIndicesTo${e}Offset`;if(K in F)return`${K}(${L})`;let j=[];for(let ve=s-1;ve>=0;ve--){let Be=H.indicesGet("outputIndices",ve+H.rank-s);j.push(`${B(b,ve)} * (${Be} % ${B(x,ve)})`)}return F[K]=`fn ${K}(outputIndices: ${H.type.indices}) -> u32 {
             return ${j.length>0?j.join("+"):"0u"};
           }`,`${K}(${L})`},q=(L,H)=>(()=>{if(f.storage===f.value)return`${e}[${L}]=${H};`;if(f.storage==="vec2<u32>"&&f.value==="i32")return`${e}[${L}]=vec2<u32>(u32(${H}), select(0u, 0xFFFFFFFFu, ${H} < 0));`;if(f.storage==="vec2<u32>"&&f.value==="u32")return`${e}[${L}]=vec2<u32>(u32(${H}), 0u);`;if(f.storage==="u32"&&f.value==="vec4<bool>")return`${e}[${L}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${H}));`;throw new Error(`not supported combination of storage type ${f.storage} and value type ${f.value} yet`)})(),A=L=>(()=>{if(f.storage===f.value)return`${e}[${L}]`;if(f.storage==="vec2<u32>"&&f.value==="i32")return`i32(${e}[${L}].x)`;if(f.storage==="vec2<u32>"&&f.value==="u32")return`u32(${e}[${L}].x)`;if(f.storage==="u32"&&f.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${L}] & 0xFFu), bool(${e}[${L}] & 0xFF00u), bool(${e}[${L}] & 0xFF0000u), bool(${e}[${L}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${f.storage} and value type ${f.value} yet`)})(),N=s<2?"":`
  fn get_${e}ByIndices(indices: ${f.indices}) -> ${p} {
    return ${A(`i2o_${e}(indices)`)};
  }`,X=s<2?"":(()=>{let L=o.map(K=>`d${K}: u32`).join(", "),H=o.map(K=>`d${K}`).join(", ");return`
  fn get_${e}(${L}) -> ${p} {
    return get_${e}ByIndices(${v(H)});
  }`})(),U=(...L)=>{if(L.length!==s)throw new Error(`indices length must be ${s}`);let H=L.map(m).join(",");return s===0?A("0u"):s===1?A(H[0]):(y.get=!0,y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}(${H})`)},ie=L=>s<2?A(L):(y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}ByIndices(${L})`),re=s<2?"":`
  fn set_${e}ByIndices(indices: ${f.indices}, value: ${p}) {
    ${q(`i2o_${e}(indices)`,"value")}
  }`,te=s<2?"":(()=>{let L=o.map(K=>`d${K}: u32`).join(", "),H=o.map(K=>`d${K}`).join(", ");return`
  fn set_${e}(${L}, value: ${p}) {
    set_${e}ByIndices(${v(H)}, value);
  }`})();return{impl:()=>{let L=[],H=!1;return y.offsetToIndices&&(L.push(T),H=!0),y.indicesToOffset&&(L.push(C),H=!0),y.broadcastedIndicesToOffset&&(Object.values(F).forEach(K=>L.push(K)),H=!0),y.set&&(L.push(te),H=!0),y.setByIndices&&(L.push(re),H=!0),y.get&&(L.push(X),H=!0),y.getByIndices&&(L.push(N),H=!0),!a&&H&&L.unshift(`const ${x} = ${f.indices}(${r.join(",")});`,`const ${b} = ${f.indices}(${M.computeStrides(r).join(",")});`),L.join(`
`)},type:f,offsetToIndices:I,indicesToOffset:z,broadcastedIndicesToOffset:G,indices:v,indicesGet:B,indicesSet:P,set:(...L)=>{if(L.length!==s+1)throw new Error(`indices length must be ${s}`);let H=L[s];if(typeof H!="string")throw new Error("value must be string");let K=L.slice(0,s).map(m).join(",");return s===0?q("0u",H):s===1?q(K[0],H):(y.set=!0,y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}(${K}, ${H})`)},setByOffset:q,setByIndices:(L,H)=>s<2?q(L,H):(y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}ByIndices(${L}, ${H});`),get:U,getByOffset:A,getByIndices:ie,usage:i,name:e,strides:b,shape:x,rank:s}},D=(e,t,r,i=1)=>sr(e,t,r,"input",i),Y=(e,t,r,i=1)=>sr(e,t,r,"output",i),no=(e,t,r)=>sr(e,t,r,"atomicOutput",1),nn=(e,t,r,i=1)=>sr(e,t,r,"internal",i),ao=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=jt){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let n=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},so=(e,t)=>new ao(e,t)}),oo,an,uo,lo,po,co,qe,ho,fo,gt=W(()=>{"use strict";ee(),ne(),Te(),ae(),oo=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},an=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),uo=(e,t)=>M.sortBasedOnPerm(e,an(e.length,t)),lo=(e,t,r,i)=>{let n=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)n+=`a[${e[a]}]=i[${a}];`;return n+="return a;}"},po=(e,t)=>{let r=[],i=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&i.push(t[n]);return{newShape:r,newPerm:i}},co=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},qe=(e,t)=>{let r=e.dataType,i=e.dims.length,n=an(i,t),a=uo(e.dims,n),s=e.dims,o=a,u=i<2||co(n,e.dims),d;if(u)return d=y=>{let $=D("input",r,s,4),x=Y("output",r,o,4);return`
  ${y.registerUniform("output_size","u32").declareVariables($,x)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let y=M.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64/4)},programUniforms:[{type:12,data:Math.ceil(y/4)}]}},getShaderSource:d};let{newShape:p,newPerm:h}=po(e.dims,n),f=M.areEqual(h,[2,3,1]),m=M.areEqual(h,[3,1,2]);if(p.length===2||f||m){s=f?[p[0],p[1]*p[2]]:m?[p[0]*p[1],p[2]]:p,o=[s[1],s[0]];let y=16;return d=$=>{let x=D("a",r,s.length),b=Y("output",r,o.length);return`
  ${$.registerUniform("output_size","u32").declareVariables(x,b)}
  var<workgroup> tile : array<array<${b.type.value}, ${y+1}>, ${y}>;
  ${$.mainStart([y,y,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${y} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${y}u + local_id.x;
    let input_row = workgroup_id_x * ${y}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${x.getByIndices(`${x.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${y}u + local_id.x;
    let output_row = workgroup_id_y * ${y}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${b.setByIndices(`${b.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=M.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/y),y:Math.ceil(o[0]/y)},programUniforms:[{type:12,data:$},...J(s,o)]}},getShaderSource:d}}return d=y=>{let $=D("a",r,s.length),x=Y("output",r,o.length);return`
  ${y.registerUniform("output_size","u32").declareVariables($,x)}

  ${lo(n,i,$,x)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let y=M.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...J(s,o)]}},getShaderSource:d}},ho=(e,t)=>{oo(e.inputs,t.perm),e.compute(qe(e.inputs[0],t.perm))},fo=e=>fe({perm:e.perm})}),mo,go,yo,wo,_o,bo,$o,vo,xo,So,je,To,Io,ko,Eo,Co,zo,Ao,Oo,Mo,Bo,Dg=W(()=>{"use strict";ee(),ne(),ae(),on(),gt(),mo={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},go={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},yo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},wo={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},_o=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},bo=(e,t)=>{let r=[],i=e.length;for(let a=0;a<i;a++)t.indexOf(a)===-1&&r.push(e[a]);let n=t.map(a=>e[a]);return[r,n]},$o=(e,t)=>{let r=e.length+t.length,i=[],n=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?i.push(e[n++]):i.push(1);return i},vo=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},xo=(e,t)=>{let r=[];if(!vo(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},So=(e,t,r,i,n,a,s)=>{let o=r[0].dims,u=M.size(a),d=M.size(s),p=D("_A",r[0].dataType,o),h=Y("output",n,a),f=64;u===1&&(f=256);let m=`
          var<workgroup> aBestValues : array<f32, ${f}>;
       `,y=$=>`
        ${$.registerUniform("reduceSize","u32").declareVariables(p,h)}
        ${m}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${$.mainStart(f)}

          let outputIndex = global_idx / ${f};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${yo[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${f}) {
           let candidate = f32(${p.getByOffset("offset + k")});
           bestValue = ${mo[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${f}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${go[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${h.setByOffset("outputIndex",`${i==="mean"?`${h.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${h.type.storage}(${wo[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${f}`,inputDependencies:["type"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},je=(e,t,r,i)=>{let n=e.inputs.length===1?r:sn(e.inputs,r),a=n.axes;a.length===0&&!n.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((m,y)=>y));let s=M.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],d=xo(o,e.inputs[0].dims.length);d.length>0&&(u=e.compute(qe(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=_o(o.length,u.dims.length));let[p,h]=bo(u.dims,o),f=p;n.keepDims&&(f=$o(p,s)),e.compute(So(t,n.cacheKey,[u],i,e.inputs[0].dataType,f,h),{inputs:[u]})},To=(e,t)=>{je(e,"ReduceMeanShared",t,"mean")},Io=(e,t)=>{je(e,"ReduceL1Shared",t,"l1")},ko=(e,t)=>{je(e,"ReduceL2Shared",t,"l2")},Eo=(e,t)=>{je(e,"ReduceLogSumExpShared",t,"logSumExp")},Co=(e,t)=>{je(e,"ReduceMaxShared",t,"max")},zo=(e,t)=>{je(e,"ReduceMinShared",t,"min")},Ao=(e,t)=>{je(e,"ReduceProdShared",t,"prod")},Oo=(e,t)=>{je(e,"ReduceSumShared",t,"sum")},Mo=(e,t)=>{je(e,"ReduceSumSquareShared",t,"sumSquare")},Bo=(e,t)=>{je(e,"ReduceLogSumShared",t,"logSum")}}),Ke,Ro,Pr,sn,Ze,Do,No,Po,Uo,Lo,Wo,qo,Vo,Go,Fo,Xe,Ho,jo,Ko,Zo,Xo,Yo,Qo,Jo,eu,tu,on=W(()=>{"use strict";ee(),ne(),Te(),ae(),Dg(),Ke=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Ro=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Pr=(e,t,r,i,n,a,s=!1,o=!1)=>{let u=[],d=r[0].dims,p=d.length,h=M.normalizeAxes(n,p),f=!o&&h.length===0;d.forEach(($,x)=>{f||h.indexOf(x)>=0?s&&u.push(1):u.push($)});let m=u.length,y=M.size(u);return{name:e,shaderCache:t,getShaderSource:$=>{let x=[],b=D("_A",r[0].dataType,p),_=Y("output",a,m),T=i(b,_,h),I=T[2];for(let k=0,C=0;k<p;k++)f||h.indexOf(k)>=0?(s&&C++,I=`for(var j${k}: u32 = 0; j${k} < ${d[k]}; j${k}++) {
                  ${T[2].includes("last_index")?`let last_index = j${k};`:""}
                  ${b.indicesSet("input_indices",k,`j${k}`)}
                  ${I}
                }`):(x.push(`${b.indicesSet("input_indices",k,_.indicesGet("output_indices",C))};`),C++);return`

        ${$.registerUniform("output_size","u32").declareVariables(b,_)}

        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${b.type.indices};
          let output_indices = ${_.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${I}
          ${T[3]}
          ${T.length===4?_.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...J(d,u)]})}},sn=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),fe({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ze=(e,t,r,i)=>{let n=e.inputs,a=n.length===1?r:sn(n,r);e.compute(Pr(t,{hint:a.cacheKey,inputDependencies:["rank"]},[n[0]],a.noopWithEmptyAxes&&a.axes.length===0?Ro:i,a.axes,n[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},Do=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},No=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Po=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Uo=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Lo=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceMax",t,(r,i,n)=>{let a=[];for(let s=0;s<r.rank;s++)(n.indexOf(s)>=0||n.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},Wo=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceMean",t,(r,i,n)=>{let a=1;for(let s=0;s<r.rank;s++)(n.indexOf(s)>=0||n.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${a});`]})},qo=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceMin",t,(r,i,n)=>{let a=[];for(let s=0;s<r.rank;s++)(n.indexOf(s)>=0||n.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Vo=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Go=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Fo=(e,t)=>{Ke(e.inputs),Ze(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Xe=(e,t,r)=>{if(t.length===0)return r;let i=1,n=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?i*=e[a]:n*=e[a];return n<32&&i>1024},Ho=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wo(e,t):To(e,t)},jo=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?No(e,t):Io(e,t)},Ko=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Po(e,t):ko(e,t)},Zo=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Uo(e,t):Eo(e,t)},Xo=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Lo(e,t):Co(e,t)},Yo=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?qo(e,t):zo(e,t)},Qo=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Vo(e,t):Ao(e,t)},Jo=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Go(e,t):Oo(e,t)},eu=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fo(e,t):Mo(e,t)},tu=(e,t)=>{Xe(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Do(e,t):Bo(e,t)}}),un,ru,iu,ln,Ng=W(()=>{"use strict";ee(),Te(),on(),un=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},ru=(e,t)=>{un(e.inputs);let r=(i,n,a)=>{let s=[];for(let o=0;o<i.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Pr("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},iu=(e,t)=>{un(e.inputs);let r=(i,n,a)=>{let s=[];for(let o=0;o<i.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(Pr("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},ln=e=>fe(e)}),nu,Ur,au,su,ou,or,uu,lu,dn=W(()=>{"use strict";ee(),ne(),Qi(),ae(),nu=(e,t)=>{let r=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],d=r.dims[1],p=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==p)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let h=n.dims[0]/3,f=h,m=f;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of t.qkvHiddenSizes)if(T%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");h=t.qkvHiddenSizes[0],f=t.qkvHiddenSizes[1],m=t.qkvHiddenSizes[2]}let y=d;if(h!==f)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==h+f+m)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let $=0;if(s){if(f!==m)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==f/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||($=s.dims[3])}let x=y+$,b=-1,_=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:$,kvSequenceLength:y,totalSequenceLength:x,maxSequenceLength:b,inputHiddenSize:p,hiddenSize:h,vHiddenSize:m,headSize:Math.floor(h/t.numHeads),vHeadSize:Math.floor(m/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Ur=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,au=(e,t,r,i,n,a,s,o)=>{let u=Ie(s?1:a),d=64,p=a/u;p<d&&(d=32);let h=Math.ceil(a/u/d),f=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:p},{type:12,data:h}],m=ze(e.dataType,u),y=Ae(1,u),$=["type"];s&&$.push("type"),o&&$.push("type");let x=b=>{let _=Y("x",e.dataType,e.dims,u),T=[_],I=s?D("seq_lens",s.dataType,s.dims):void 0;I&&T.push(I);let k=o?D("total_sequence_length_input",o.dataType,o.dims):void 0;k&&T.push(k);let C=Ae(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${b.registerUniforms(z).declareVariables(...T)}
  ${b.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Ur(I,k,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${y}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${y}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${y}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${y}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${_.type.value}(${C}(1.0) / ${C}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${y}(x[offset + i]);
        x[offset + i] = ${_.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${_.type.value}(${C}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${m};${u}`,inputDependencies:$},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:n,z:t*r},programUniforms:f})}},su=(e,t,r,i,n,a,s,o,u)=>{let d=s+a.kvSequenceLength,p=[a.batchSize,a.numHeads,a.sequenceLength,d],h=e>1&&i,f=a.kvNumHeads?a.kvNumHeads:a.numHeads,m=h?[a.batchSize,f,d,a.headSize]:void 0,y=a.nReps?a.nReps:1,$=a.scale===0?1/Math.sqrt(a.headSize):a.scale,x=Ie(a.headSize),b=a.headSize/x,_=12,T={x:Math.ceil(d/_),y:Math.ceil(a.sequenceLength/_),z:a.batchSize*a.numHeads},I=[{type:12,data:a.sequenceLength},{type:12,data:b},{type:12,data:d},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:$},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:y}],k=h&&i&&M.size(i.dims)>0,C=["type","type"];k&&C.push("type"),n&&C.push("type"),o&&C.push("type"),u&&C.push("type");let z=[{dims:p,dataType:t.dataType,gpuDataType:0}];h&&z.push({dims:m,dataType:t.dataType,gpuDataType:0});let v=B=>{let P=D("q",t.dataType,t.dims,x),F=D("key",r.dataType,r.dims,x),G=[P,F];if(k){let re=D("past_key",i.dataType,i.dims,x);G.push(re)}n&&G.push(D("attention_bias",n.dataType,n.dims));let q=o?D("seq_lens",o.dataType,o.dims):void 0;q&&G.push(q);let A=u?D("total_sequence_length_input",u.dataType,u.dims):void 0;A&&G.push(A);let N=Y("output",t.dataType,p),X=[N];h&&X.push(Y("present_key",t.dataType,m,x));let U=Ae(1,x),ie=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;

  var<workgroup> tileQ: array<${P.type.storage}, ${_*_}>;
  var<workgroup> tileK: array<${P.type.storage}, ${_*_}>;
  ${B.registerUniforms(ie).declareVariables(...G,...X)}
  ${B.mainStart([_,_,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${y===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${y===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Ur(q,A,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${k&&h?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${h?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${U}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${k&&h?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${h?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${U}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${N.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${n!==void 0};${i!==void 0};${e}`,inputDependencies:C},getRunData:()=>({outputs:z,dispatchGroup:T,programUniforms:I}),getShaderSource:v}},ou=(e,t,r,i,n,a,s=void 0,o=void 0)=>{let u=a+n.kvSequenceLength,d=n.nReps?n.nReps:1,p=n.vHiddenSize*d,h=e>1&&i,f=n.kvNumHeads?n.kvNumHeads:n.numHeads,m=h?[n.batchSize,f,u,n.headSize]:void 0,y=[n.batchSize,n.sequenceLength,p],$=12,x={x:Math.ceil(n.vHeadSize/$),y:Math.ceil(n.sequenceLength/$),z:n.batchSize*n.numHeads},b=[{type:12,data:n.sequenceLength},{type:12,data:u},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:p},{type:12,data:a},{type:12,data:n.kvSequenceLength},{type:12,data:d}],_=h&&i&&M.size(i.dims)>0,T=["type","type"];_&&T.push("type"),s&&T.push("type"),o&&T.push("type");let I=[{dims:y,dataType:t.dataType,gpuDataType:0}];h&&I.push({dims:m,dataType:t.dataType,gpuDataType:0});let k=C=>{let z=D("probs",t.dataType,t.dims),v=D("v",r.dataType,r.dims),B=[z,v];_&&B.push(D("past_value",i.dataType,i.dims));let P=s?D("seq_lens",s.dataType,s.dims):void 0;s&&B.push(P);let F=o?D("total_sequence_length_input",o.dataType,o.dims):void 0;o&&B.push(F);let G=[Y("output",t.dataType,y)];h&&G.push(Y("present_value",t.dataType,m));let q=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;
  var<workgroup> tileQ: array<${z.type.value}, ${$*$}>;
  var<workgroup> tileV: array<${z.type.value}, ${$*$}>;
  ${C.registerUniforms(q).declareVariables(...B,...G)}
  ${C.mainStart([$,$,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Ur(P,F,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${_&&h?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${h?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${_&&h?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${h?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:I,dispatchGroup:x,programUniforms:b}),getShaderSource:k}},or=(e,t,r,i,n,a,s,o,u,d,p=void 0,h=void 0)=>{let f=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),m=f>1?s:void 0,y=f>1?o:void 0,$=f>1?d.pastSequenceLength:0,x=$+d.kvSequenceLength,b=u&&M.size(u.dims)>0?u:void 0,_=[t,r];m&&M.size(m.dims)>0&&_.push(m),b&&_.push(b),p&&_.push(p),h&&_.push(h);let T=e.compute(su(f,t,r,m,b,d,$,p,h),{inputs:_,outputs:f>1?[-1,1]:[-1]})[0];e.compute(au(T,d.batchSize,d.numHeads,$,d.sequenceLength,x,p,h),{inputs:p&&h?[T,p,h]:[T],outputs:[]});let I=[T,i];y&&M.size(y.dims)>0&&I.push(y),p&&I.push(p),h&&I.push(h),e.compute(ou(f,T,i,y,d,$,p,h),{inputs:I,outputs:f>1?[0,2]:[0]})},uu=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,n=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:i},{type:12,data:n},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],p=h=>{let f=Y("output_q",u[0].dataType,r),m=Y("output_k",u[0].dataType,r),y=Y("output_v",u[0].dataType,r),$=D("input",u[0].dataType,u[0].dims),x=D("weight",u[1].dataType,u[1].dims),b=D("bias",u[2].dataType,u[2].dims),_=$.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${_}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${_}, ${s*s}>;
  var<workgroup> tileWeightK: array<${_}, ${s*s}>;
  var<workgroup> tileWeightV: array<${_}, ${s*s}>;
  ${h.registerUniforms(T).declareVariables($,x,b,f,m,y)}
  ${h.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${_}(0);
    var valueK = ${_}(0);
    var valueV = ${_}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:p},{inputs:u,outputs:[-1,-1,-1]})},lu=(e,t)=>{let r=nu(e.inputs,t),[i,n,a]=uu(e,r);return or(e,i,n,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),du,pu,cu,hu,Pg=W(()=>{"use strict";Le(),ee(),ne(),Te(),ae(),du=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,n,a)=>{let s=n.length;if(s!==i.length)throw new Error(`${a}: num dimensions != ${s}`);n.forEach((o,u)=>{if(o!==i[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},pu=(e,t)=>{let{epsilon:r,spatial:i,format:n}=t,a=e[0].dims,s=i?Ie(a[a.length-1]):1,o=n==="NHWC"&&a.length>1?s:1,u=M.size(a)/s,d=i,p=d?a.length:a,h=D("x",e[0].dataType,e[0].dims,s),f=D("scale",e[1].dataType,e[1].dims,o),m=D("bias",e[2].dataType,e[2].dims,o),y=D("inputMean",e[3].dataType,e[3].dims,o),$=D("inputVar",e[4].dataType,e[4].dims,o),x=Y("y",e[0].dataType,p,s),b=()=>{let T="";if(i)T=`let cOffset = ${a.length===1?"0u":n==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(n==="NCHW")T=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${f.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let I=1;I<f.rank;I++)T+=`cIndices[${I}] = outputIndices[${I}];`;T+=`let cOffset = ${f.indicesToOffset("cIndices")};`}return T},_=T=>`
  const epsilon = ${r};
  ${T.registerUniform("outputSize","u32").declareVariables(h,f,m,y,$,x)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${s}`)};
    ${b()}
    let scale = ${f.getByOffset("cOffset")};
    let bias = ${m.getByOffset("cOffset")};
    let inputMean = ${y.getByOffset("cOffset")};
    let inputVar = ${$.getByOffset("cOffset")};
    let x = ${h.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${s}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...J(a)]:[{type:12,data:u}]})}},cu=e=>fe(e),hu=(e,t)=>{let{inputs:r,outputCount:i}=e,n=cu({...t,outputCount:i});if(me.webgpu.validateInputContent&&du(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(pu(r,n))}}),fu,mu,gu,Ug=W(()=>{"use strict";ne(),ae(),fu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},mu=e=>{let t=e[0].dims,r=e[0].dims[2],i=M.size(t)/4,n=e[0].dataType,a=D("input",n,t,4),s=D("bias",n,[r],4),o=D("residual",n,t,4),u=Y("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(a,s,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},gu=e=>{fu(e.inputs),e.compute(mu(e.inputs))}}),yu,ce,wu,_u,bu,$u,vu,xu,Su,Tu,Iu,ku,Eu,Cu,zu,Au,ur,Ou,Lr,Mu,Bu,Ru,Du,Nu,Pu,Uu,Lu,Wu,qu,Vu,Gu,Fu,Hu,ju,Ku,Zu,pn,Xu,cn,hn,Yu,Qu,Ju,el,tl,rl,fn=W(()=>{"use strict";ee(),ne(),Te(),ae(),yu=(e,t,r,i,n,a,s)=>{let o=Math.ceil(t/4),u="";typeof n=="string"?u=`${n}(a)`:u=n("a");let d=D("inputData",r,[o],4),p=Y("outputData",i,[o],4),h=[{name:"vec_size",type:"u32"}];return s&&h.push(...s),`
      ${e.registerUniforms(h).declareVariables(d,p)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${p.setByOffset("global_idx",u)}
  }`},ce=(e,t,r,i,n,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(M.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:d=>yu(d,M.size(e.dims),e.dataType,a,r,i,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(M.size(d[0].dims)/64/4)},programUniforms:u})}},wu=e=>{e.compute(ce(e.inputs[0],"Abs","abs"))},_u=e=>{e.compute(ce(e.inputs[0],"Acos","acos"))},bu=e=>{e.compute(ce(e.inputs[0],"Acosh","acosh"))},$u=e=>{e.compute(ce(e.inputs[0],"Asin","asin"))},vu=e=>{e.compute(ce(e.inputs[0],"Asinh","asinh"))},xu=e=>{e.compute(ce(e.inputs[0],"Atan","atan"))},Su=e=>{e.compute(ce(e.inputs[0],"Atanh","atanh"))},Tu=e=>fe(e),Iu=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(ce(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},ku=e=>{let t,r,i=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return fe({min:t,max:r})},Eu=(e,t)=>{let r=t||ku(e.inputs),i=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},Cu=e=>{e.compute(ce(e.inputs[0],"Ceil","ceil"))},zu=e=>{e.compute(ce(e.inputs[0],"Cos","cos"))},Au=e=>{e.compute(ce(e.inputs[0],"Cosh","cosh"))},ur=e=>fe(e),Ou=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Lr=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Mu=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Lr(t)))},Bu=e=>{e.compute(ce(e.inputs[0],"Exp","exp"))},Ru=e=>{e.compute(ce(e.inputs[0],"Floor","floor"))},Du=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Lr(t)))},Nu=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Pu=e=>{e.compute(ce(e.inputs[0],"Not",t=>`!${t}`))},Uu=e=>{e.compute(ce(e.inputs[0],"Neg",t=>`-${t}`))},Lu=e=>{e.compute(ce(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Wu=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},qu=e=>{e.compute(ce(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Vu=e=>fe(e),Gu=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Fu=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},Hu=e=>{e.compute(ce(e.inputs[0],"Sin","sin"))},ju=e=>{e.compute(ce(e.inputs[0],"Sinh","sinh"))},Ku=e=>{e.compute(ce(e.inputs[0],"Sqrt","sqrt"))},Zu=e=>{e.compute(ce(e.inputs[0],"Tan","tan"))},pn=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Xu=e=>{e.compute(ce(e.inputs[0],"Tanh",pn))},cn=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${pn("v")};
}
`,hn=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Yu=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"FastGelu",hn,cn(t),void 0,e.inputs[0].dataType))},Qu=(e,t)=>{let r=Ae(e.inputs[0].dataType);return e.compute(ce(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Ju=e=>{e.compute(ce(e.inputs[0],"Log","log"))},el=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,tl=e=>`quick_gelu_impl(${e})`,rl=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"QuickGelu",tl,el(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),il,nl,al,Lg=W(()=>{"use strict";ne(),ae(),fn(),il=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},nl=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=D("input",e[0].dataType,e[0].dims,4),i=D("bias",e[0].dataType,[e[0].dims[2]],4),n=Y("output",e[0].dataType,t,4),a=M.size(t)/4,s=ze(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,n)}

  ${Lr(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},al=e=>{il(e.inputs),e.compute(nl(e.inputs))}}),sl,ol,Ye,ul,ll,dl,pl,cl,hl,fl,ml,gl,yl,Wg=W(()=>{"use strict";ee(),ne(),ae(),sl=(e,t,r,i,n,a,s,o,u,d,p,h)=>{let f,m;typeof o=="string"?f=m=(_,T)=>`${o}((${_}),(${T}))`:typeof o=="function"?f=m=o:(f=o.scalar,m=o.vector);let y=Y("outputData",p,i.length,4),$=D("aData",u,t.length,4),x=D("bData",d,r.length,4),b;if(n)if(a){let _=M.size(t)===1,T=M.size(r)===1,I=t.length>0&&t[t.length-1]%4===0,k=r.length>0&&r[r.length-1]%4===0;_||T?b=y.setByOffset("global_idx",m(_?`${$.type.value}(${$.getByOffset("0")}.x)`:$.getByOffset("global_idx"),T?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):b=`
            let outputIndices = ${y.offsetToIndices("global_idx * 4u")};
            let offsetA = ${$.broadcastedIndicesToOffset("outputIndices",y)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",y)};
            ${y.setByOffset("global_idx",m(s||I?$.getByOffset("offsetA / 4u"):`${$.type.value}(${$.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||k?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else b=y.setByOffset("global_idx",m($.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let _=(T,I,k="")=>{let C=`aData[indexA${I}][componentA${I}]`,z=`bData[indexB${I}][componentB${I}]`;return`
            let outputIndices${I} = ${y.offsetToIndices(`global_idx * 4u + ${I}u`)};
            let offsetA${I} = ${$.broadcastedIndicesToOffset(`outputIndices${I}`,y)};
            let offsetB${I} = ${x.broadcastedIndicesToOffset(`outputIndices${I}`,y)};
            let indexA${I} = offsetA${I} / 4u;
            let indexB${I} = offsetB${I} / 4u;
            let componentA${I} = offsetA${I} % 4u;
            let componentB${I} = offsetB${I} % 4u;
            ${T}[${I}] = ${k}(${f(C,z)});
          `};p===9?b=`
            var data = vec4<u32>(0);
            ${_("data",0,"u32")}
            ${_("data",1,"u32")}
            ${_("data",2,"u32")}
            ${_("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:b=`
            ${_("outputData[global_idx]",0)}
            ${_("outputData[global_idx]",1)}
            ${_("outputData[global_idx]",2)}
            ${_("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables($,x,y)}

        ${h??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${b}
      }`},ol=(e,t,r,i,n,a,s=r.dataType)=>{let o=r.dims.map(Number),u=i.dims.map(Number),d=!M.areEqual(o,u),p=o,h=M.size(o),f=!1,m=!1,y=[d];if(d){let $=Ht.calcShape(o,u,!1);if(!$)throw new Error("Can't perform binary op on the given tensors");p=$.slice(),h=M.size(p);let x=M.size(o)===1,b=M.size(u)===1,_=o.length>0&&o[o.length-1]%4===0,T=u.length>0&&u[u.length-1]%4===0;y.push(x),y.push(b),y.push(_),y.push(T);let I=1;for(let k=1;k<p.length;k++){let C=o[o.length-k],z=u[u.length-k];if(C===z)I*=C;else break}I%4===0?(m=!0,f=!0):(x||b||_||T)&&(f=!0)}else f=!0;return y.push(f),{name:e,shaderCache:{hint:t+y.map($=>$.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:$=>sl($,o,u,p,f,d,m,n,r.dataType,i.dataType,s,a),getRunData:()=>({outputs:[{dims:p,dataType:s}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(M.size(p)/4)},...J(o,u,p)]})}},Ye=(e,t,r,i,n,a)=>{e.compute(ol(t,n??"",e.inputs[0],e.inputs[1],r,i,a))},ul=e=>{Ye(e,"Add",(t,r)=>`${t}+${r}`)},ll=e=>{Ye(e,"Div",(t,r)=>`${t}/${r}`)},dl=e=>{Ye(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},pl=e=>{Ye(e,"Mul",(t,r)=>`${t}*${r}`)},cl=e=>{let t=D("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ye(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},hl=e=>{Ye(e,"Sub",(t,r)=>`${t}-${r}`)},fl=e=>{Ye(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},ml=e=>{Ye(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},gl=e=>{Ye(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},yl=e=>{Ye(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),wl,_l,bl,$l,qg=W(()=>{"use strict";ee(),ne(),Te(),ae(),wl=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],n=i.dataType,a=i.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==n)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,d)=>{if(d!==t&&u!==i.dims[d])throw new Error("non concat dimensions must match")})}})},_l=(e,t,r,i,n=0)=>{let a=e.reduce((b,_)=>b+M.size(_.dims),0),s=new Array(e.length),o=new Array(e.length),u=new Array(e.length),d=0,p=n,h=[],f=[],m=[{type:12,data:a}];for(let b=0;b<e.length;++b)s[b]=d,o[b]=p,d+=M.size(e[b].dims),p+=e[b].dims[t],f.push(e[b].dims.length),u[b]=D(`input${b}`,i,f[b]),h.push("rank"),m.push({type:12,data:s[b]}),m.push({type:12,data:o[b]});for(let b=0;b<e.length;++b)m.push(...J(e[b].dims));m.push(...J(r));let y=Y("output",i,r.length),$=u.map((b,_)=>{let T=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${_}`};
        var outputIndices = ${b.offsetToIndices("inputOffset")};
        ${y.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${_};
        ${y.setByIndices("outputIndices",b.getByOffset("inputOffset"))}`;return e.length===1?T:_===0?`if (inputIndex == 0u) {${T}}`:_===e.length-1?`else {${T}}`:`else if (inputIndex == ${_}u) {${T}}`}).join(`
`),x=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let _=0;_<e.length;_++)b.registerUniform(`inputOffset${_}`,"u32"),b.registerUniform(`outputAxisOffset${_}`,"u32");return b.declareVariables(...u,y)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((_,T)=>`if (global_idx < uniforms.inputOffset${T+1}) {
      return ${T}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${$}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:m}),getShaderSource:x}},bl=(e,t)=>{let r=e.inputs,i=r[0].dims,n=M.normalizeAxis(t.axis,i.length);wl(r,n);let a=i.slice();a[n]=r.reduce((d,p)=>d+(p.dims.length>n?p.dims[n]:0),0);let s=r.filter(d=>M.size(d.dims)>0);if(s.length===0){e.output(0,a);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let d=0;d<s.length;d+=o){let p=s.slice(d,d+o);e.compute(_l(p,n,a,r[0].dataType,u),{inputs:p,outputs:[0]}),u+=p.reduce((h,f)=>h+f.dims[n],0)}},$l=e=>fe({axis:e.axis})}),At,Ot,Mt,mn,Bt=W(()=>{"use strict";ee(),ne(),At=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Ot=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Mt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},mn=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[Vs,Gs];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Me,vl,gn=W(()=>{"use strict";Me=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},vl=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),xl,Vg=W(()=>{"use strict";xl=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),lr,yn,wn=W(()=>{"use strict";ee(),ne(),ae(),Bt(),lr=(e,t,r,i,n)=>{let a=i-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${Q(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,Q(n,o+a,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},yn=(e,t,r,i,n=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],d=o[o.length-1],p=s[s.length-1],h=Ie(d),f=Ie(p),m=Ie(u),y=M.size(r)/h/m,$=e.length>2,x=i?i.slice(0,-2):r.slice(0,-2),b=[M.size(x),u,d],_=[{type:12,data:y},{type:12,data:u},{type:12,data:d},{type:12,data:p}];Ot(t,_),_.push(...J(x,s,o)),$&&_.push(...J(e[2].dims)),_.push(...J(b));let T=I=>{let k=nn("batch_dims",e[0].dataType,x.length),C=D("a",e[0].dataType,s.length,f),z=D("b",e[1].dataType,o.length,h),v=Y("output",e[0].dataType,b.length,h),B=ze(v.type.tensor),P=At(t,v.type.value,B),F=[C,z],G="";if($){let N=n?h:1;F.push(D("bias",e[2].dataType,e[2].dims.length,N)),G=`${n?`value += bias[col / ${N}];`:`value += ${v.type.value}(bias[row + i]);`}`}let q=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Mt(t,q);let A=()=>{let N=`var a_data: ${C.type.value};`;for(let X=0;X<f;X++)N+=`
              let b_data${X} = b[(b_offset + (k + ${X}) * uniforms.N + col) / ${h}];`;for(let X=0;X<m;X++){N+=`a_data = a[(a_offset + (row + ${X}) * uniforms.K + k) / ${f}];`;for(let U=0;U<f;U++)N+=`
            values[${X}] = fma(${z.type.value}(a_data${f===1?"":`[${U}]`}), b_data${U}, values[${X}]);
`}return N};return`
  ${I.registerUniforms(q).registerInternalVariables(k).declareVariables(...F,v)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${h})) * ${h};
    var index1 = global_idx / (uniforms.N / ${h});
    let stride1 = uniforms.M / ${m};
    let row = (index1 % stride1) * ${m};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${k.offsetToIndices("batch")};`}

    var a_indices: ${C.type.indices};
    ${lr("a_indices",C,C.rank-2,k.rank,"batch_indices")}
    ${C.indicesSet("a_indices",C.rank-2,0)}
    ${C.indicesSet("a_indices",C.rank-1,0)}
    let a_offset = ${C.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${lr("b_indices",z,z.rank-2,k.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${v.type.value}, ${m}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${f}) {
      ${A()}
    }
    for (var i = 0u; i < ${m}u; i++) {
      var value = values[i];
      ${G}
      ${P}
      let cur_indices = ${v.type.indices}(batch, row + i, col);
      let offset = ${v.indicesToOffset("cur_indices")};
      ${v.setByOffset(`offset / ${h}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${h};${f};${m};${n}`,inputDependencies:$?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:_}),getShaderSource:T}}}),Sl,Tl,_n,bn,Il,$n,kl,Wr,vn=W(()=>{"use strict";ee(),ne(),ae(),Bt(),wn(),gn(),Sl=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Tl=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,_n=(e,t,r="f32",i,n=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],d=t[0]*e[0],p=n?u:a,h=n?a:u,f=p/t[0],m=a/t[1];if(!((n&&f===4&&e[1]===4||!n&&(f===3||f===4))&&p%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${f} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${f} must be 3 or 4.
  tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${f}<${r}>, ${p/f}>, ${h}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${f};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${m};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Sl(n,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${f===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Tl(n,f)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},bn=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Il=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",$n=(e,t,r="f32",i,n=!1,a=32,s=!1,o=32,u=!1)=>{let d=e[1]*t[1],p=e[0]*t[0],h=n?d:a,f=n?a:d;if(!(f%t[1]===0&&h%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${f} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${h} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let m=f/t[1],y=h/t[0],$=a/t[1],x=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${p};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${t[0]}) {
          ${bn(n,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${m};
let tileColA = i32(localId.x) * ${y};
let tileRowB = i32(localId.y) * ${$};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${y}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${bn(n,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${$}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Il(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${h}>, ${f}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${p}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},kl=(e,t,r,i,n=!1)=>{let[a,s,o,u]=i,d=ze(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Me(e,d)} {
      var value = ${Me(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${lr("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Me(e,d)} {
      var value = ${Me(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${lr("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Me(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${Me(e,d)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Wr=(e,t,r,i,n=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),d=o.slice(0,-2),p=i?i.slice(0,-2):r.slice(0,-2),h=M.size(p),f=s[s.length-2],m=s[s.length-1],y=o[o.length-1],$=m%4===0&&y%4===0,x=f<=8?[4,1,1]:[4,4,1],b=[8,8,1],_=[Math.ceil(y/b[0]/x[0]),Math.ceil(f/b[1]/x[1]),Math.ceil(h/b[2]/x[2])],T=$?4:1,I=[...u,f,m/T],k=I.length,C=[...d,m,y/T],z=C.length,v=[h,f,y/T],B=[{type:6,data:f},{type:6,data:y},{type:6,data:m}];Ot(t,B),B.push(...J(p,I,C));let P=["rank","rank"],F=e.length>2;F&&(B.push(...J(e[2].dims)),P.push("rank")),B.push(...J(v));let G=q=>{let A=p.length,N=nn("batchDims",e[0].dataType,A,1),X=ze(e[0].dataType),U=D("a",e[0].dataType,k,T),ie=D("b",e[1].dataType,z,T),re=Y("result",e[0].dataType,v.length,T),te=[U,ie];if(F){let ve=n?T:1;te.push(D("bias",e[2].dataType,e[2].dims.length,ve))}let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Mt(t,L);let H=ze(re.type.tensor),K=At(t,re.type.value,H),j=kl(T,F,K,[N,U,ie,re],n);return`
  ${q.registerUniforms(L).registerInternalVariables(N).declareVariables(...te,re)}
  ${j}
  ${$?_n(x,b,X,N):$n(x,b,X,N)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${$};${n}`,inputDependencies:P},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:_[0],y:_[1],z:_[2]},programUniforms:B}),getShaderSource:G}}}),El,Cl,Gg=W(()=>{"use strict";ee(),ot(),ae(),Bt(),gn(),Vg(),vn(),El=(e,t,r,i,n=!1,a,s=4,o=4,u=4,d="f32")=>{let p=B=>{switch(B){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${B} is not supported.`)}},h=B=>{switch(B){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${B} is not supported.`)}},f=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,m=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,y=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",$=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",b=e?"col":"row",_=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${b} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${b} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${b} % inChannels;
    var resData = ${Me(s,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${y} && xCol >= 0 && xCol < ${$}) {
      ${f}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${p(s)}
    }
    return resData;`,T=e?t&&i?`
    let col = colIn * ${s};
    ${_}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${_}
    }
    return ${Me(s,d)}(0.0);`:i&&r?`
    let col = colIn * ${s};
    ${_}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${_}
    }
    return ${Me(s,d)}(0.0);`,I=e?i&&r?h(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${h(o)}
    }
    return ${Me(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${h(o)}
    }
    return ${Me(o,d)}(0.0);`,k=Me(u,d),C=Me(e?s:o,d),z=Me(e?o:s,d),v=At(a,k,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?T:I}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?I:T}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${k}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${m}
      ${vl(n)}
      ${v}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Cl=(e,t,r,i,n,a,s,o,u)=>{let d=t.format==="NHWC",p=d?e[0].dims[3]:e[0].dims[1],h=r[0],f=d?r[2]:r[3],m=d?r[1]:r[2],y=d?r[3]:r[1],$=d&&(p%4===0||p%3===0)&&y%4===0,x=d?y:f*m,b=d?f*m:y,_=[8,8,1],T=i<=8?[4,1,1]:[4,4,1],I=[Math.ceil(x/_[0]/T[0]),Math.ceil(b/_[1]/T[1]),Math.ceil(h/_[2]/T[2])];de("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${I}`);let k=$?d&&p%4!==0?3:4:1,C=_[1]*T[1],z=_[0]*T[0],v=Math.max(_[0]*k,_[1]),B=i%C===0,P=n%z===0,F=a%v===0,G=$?[k,4,4]:[1,1,1],q=[{type:6,data:i},{type:6,data:n},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Ot(t,q),q.push(...J(e[0].dims,e[1].dims));let A=["rank","rank"];s&&(q.push(...J(e[2].dims)),A.push("rank")),q.push(...J(r));let N=X=>{let U=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Mt(t,U);let ie=$?4:1,re=ze(e[0].dataType),te=`
      fn setOutputAtIndex(flatIndex : i32, value : ${$?`vec4<${re}>`:re}) {
        result[flatIndex] = ${$?`vec4<${re}>`:re}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${$?`vec4<${re}>`:re}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${$?"/ 4":""}, value);
      }`,L=D("x",e[0].dataType,e[0].dims.length,k===3?1:k),H=D("w",e[1].dataType,e[1].dims.length,ie),K=[L,H],j=Y("result",e[0].dataType,r.length,ie);if(s){let ve=D("bias",e[2].dataType,e[2].dims.length,ie);K.push(ve),te+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${$?`vec4<${re}>`:re} {
          return bias[coords.${d?"w":"y"}${$?"/ 4":""}];
        }`}return`
        ${xl("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${X.registerUniforms(U).declareVariables(...K,j)}
        ${te}
        ${El(d,B,P,F,s,t,G[0],G[1],G[2],re)}
        ${$?_n(T,_,re,void 0,!d,v):$n(T,_,re,void 0,!d,v,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${k};${$};${B};${P};${F};${C};${z};${v}`,inputDependencies:A},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:I[0],y:I[1],z:I[2]},programUniforms:q}),getShaderSource:N}}}),zl,xn,dr,Al,Sn,Ol,Ml,Bl,Fg=W(()=>{"use strict";ee(),ot(),ne(),ae(),Bt(),gn(),zl=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},xn=e=>typeof e=="number"?[e,e,e]:e,dr=(e,t)=>t<=1?e:e+(e-1)*(t-1),Al=(e,t,r,i=1)=>{let n=dr(t,i);return Math.floor((e[0]*(r-1)-r+n)/2)},Sn=(e,t,r,i,n)=>{n==null&&(n=Al(e,t[0],i[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*n>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*n)/i[s]+1));return a},Ol=(e,t,r,i,n,a,s,o,u,d)=>{let p,h,f,m;if(e==="VALID"&&(e=0),typeof e=="number"){p={top:e,bottom:e,left:e,right:e,front:e,back:e};let y=Sn([t,r,i,1],[o,u,d],1,[n,a,s],e);h=y[0],f=y[1],m=y[2]}else if(Array.isArray(e)){if(!e.every(($,x,b)=>$===b[0]))throw Error(`Unsupported padding parameter: ${e}`);p={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let y=Sn([t,r,i,1],[o,u,d],1,[n,a,s],e[0]);h=y[0],f=y[1],m=y[2]}else if(e==="SAME_UPPER"){h=Math.ceil(t/n),f=Math.ceil(r/a),m=Math.ceil(i/s);let y=(h-1)*n+o-t,$=(f-1)*a+u-r,x=(m-1)*s+d-i,b=Math.floor(y/2),_=y-b,T=Math.floor($/2),I=$-T,k=Math.floor(x/2),C=x-k;p={top:T,bottom:I,left:k,right:C,front:b,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:p,outDepth:h,outHeight:f,outWidth:m}},Ml=(e,t,r,i,n,a=!1,s="channelsLast")=>{let o,u,d,p,h;if(s==="channelsLast")[o,u,d,p,h]=e;else if(s==="channelsFirst")[o,h,u,d,p]=e;else throw new Error(`Unknown dataFormat ${s}`);let[f,,m,y,$]=t,[x,b,_]=xn(r),[T,I,k]=xn(i),C=dr(m,T),z=dr(y,I),v=dr($,k),{padInfo:B,outDepth:P,outHeight:F,outWidth:G}=Ol(n,u,d,p,x,b,_,C,z,v),q=a?f*h:f,A=[0,0,0,0,0];return s==="channelsFirst"?A=[o,q,P,F,G]:s==="channelsLast"&&(A=[o,P,F,G,q]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:d,inWidth:p,inChannels:h,outDepth:P,outHeight:F,outWidth:G,outChannels:q,padInfo:B,strideDepth:x,strideHeight:b,strideWidth:_,filterDepth:m,filterHeight:y,filterWidth:$,effectiveFilterDepth:C,effectiveFilterHeight:z,effectiveFilterWidth:v,dilationDepth:T,dilationHeight:I,dilationWidth:k,inShape:e,outShape:A,filterShape:t}},Bl=(e,t,r,i,n,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,d=[64,1,1],p={x:r.map((_,T)=>T)},h=[Math.ceil(zl(p.x.map(_=>r[_]))/d[0]),1,1];de("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${h}`);let f=u?s&&o%4!==0?3:4:1,m=M.size(r),y=[{type:12,data:m},{type:12,data:i},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];Ot(t,y),y.push(...J(e[0].dims,e[1].dims));let $=["rank","rank"],x=e.length===3;x&&(y.push(...J(e[2].dims)),$.push("rank")),y.push(...J(r));let b=_=>{let T=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Mt(t,T);let I=u?4:1,k=ze(e[0].dataType),C=D("x",e[0].dataType,e[0].dims.length,f===3?1:f),z=D("W",e[1].dataType,e[1].dims.length,I),v=[C,z],B=Y("result",e[0].dataType,r.length,I),P="";if(x){let q=D("bias",e[2].dataType,e[2].dims.length,I);v.push(q),P+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${k}>`:k} {
          return bias[${s?Q("coords",4,5):Q("coords",1,5)}${u?"/ 4":""}];
        }`}let F=Me(f,k),G=At(t,F,k);return`
            ${P}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${k} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${k} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${z.getByIndices("aIndices")};
            }
          ${_.registerUniforms(T).declareVariables(...v,B)}
          ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${B.offsetToIndices("global_idx")};
              let batch = ${Q("coords",0,C.rank)};
              let d2 = ${s?Q("coords",C.rank-1,C.rank):Q("coords",1,C.rank)};
              let xFRCCorner = vec3<u32>(${s?Q("coords",1,C.rank):Q("coords",2,C.rank)},
              ${s?Q("coords",2,C.rank):Q("coords",3,C.rank)},
              ${s?Q("coords",3,C.rank):Q("coords",4,C.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?Q("uniforms.x_shape",1,C.rank):Q("uniforms.x_shape",2,C.rank)};
              let xShapeZ = ${s?Q("uniforms.x_shape",2,C.rank):Q("uniforms.x_shape",3,C.rank)};
              let xShapeW = ${s?Q("uniforms.x_shape",3,C.rank):Q("uniforms.x_shape",4,C.rank)};
              let xShapeU = ${s?Q("uniforms.x_shape",4,C.rank):Q("uniforms.x_shape",1,C.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${k}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<${k}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${k}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${k}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<${k}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${k}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${k}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<${k}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${k}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${k}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${x?"value = value + getBiasByOutputCoords(coords)":""};
              ${G}
              result[global_idx] = ${k}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${f};${x}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:h[0],y:h[1],z:h[2]},programUniforms:y}),getShaderSource:b}}}),Rl,Dl,Hg=W(()=>{"use strict";ee(),ne(),ae(),Bt(),Rl=(e,t,r,i)=>{let n=e.length>2,a=n?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",d=u?r[3]:r[1],p=d/t.group,h=u&&p>=4?Ie(d):1,f=M.size(r)/h,m=[{type:12,data:f},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:p}];Ot(t,m),m.push(...J(s,[o[0],o[1],o[2],o[3]/h]));let y=n?["rank","rank","rank"]:["rank","rank"];m.push(...J([r[0],r[1],r[2],r[3]/h]));let $=x=>{let b=Y("output",e[0].dataType,r.length,h),_=ze(b.type.tensor),T=At(t,b.type.value,_),I=D("x",e[0].dataType,s.length),k=D("w",e[1].dataType,o.length,h),C=[I,k];n&&C.push(D("b",e[2].dataType,e[2].dims,h));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Mt(t,z);let v=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${I.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${k.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${I.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${k.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(z).declareVariables(...C,b)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${b.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${h} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${b.type.value} = ${b.type.value}(0);
    ${v}
    ${a}
    ${T}
    ${b.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${h}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:m}),getShaderSource:$}},Dl=(e,t,r,i)=>{let n=e.length>2,a=Ie(r[3]),s=Ie(r[2]),o=M.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],p=[r[0],r[1],r[2],r[3]/a],h=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Ot(t,h),h.push(...J(u,d,p));let f=(s-1)*t.strides[1]+d[1],m=y=>{let $=Y("output",e[0].dataType,p.length,a),x=ze($.type.tensor),b=At(t,$.type.value,x),_=D("x",e[0].dataType,u.length,a),T=D("w",e[1].dataType,d.length,a),I=[_,T];n&&I.push(D("b",e[2].dataType,e[2].dims,a));let k=n?"value += b[output_channel];":"",C=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Mt(t,C),`
  ${y.registerUniforms(C).declareVariables(...I,$)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${_.type.value}, ${f}>;
    var values: array<${$.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${f}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${_.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${_.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${T.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${k}
      ${b}
      ${$.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${f};${d[0]};${d[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:h}),getShaderSource:m}}}),Nl,qr,Pl,Vr,Tn,In,Ul,Ll,kn,jg=W(()=>{"use strict";ne(),Gg(),Fg(),vn(),Hg(),Bt(),wn(),gt(),Nl=(e,t,r,i,n,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,d=t[0],p=t.slice(2).map((f,m)=>f+(f-1)*(r[m]-1)),h=o.map((f,m)=>f+i[m]+i[m+u]).map((f,m)=>Math.floor((f-p[m]+n[m])/n[m]));return h.splice(0,0,s),h.splice(a?3:1,0,d),h},qr=[2,3,1,0],Pl=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Vr=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let i=e.pads.slice();Br.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:i}),n},Tn=e=>{let t=mn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,d=e.w_is_const();return{autoPad:i,format:r,dilations:n,group:a,kernelShape:s,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},In=(e,t,r,i)=>{let n=r.format==="NHWC",a=Nl(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let C=[t[0]];if(n){let z=e.kernelCustomData.wT??e.compute(qe(t[1],qr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),C.push(z)}else C.push(t[1]);t.length===3&&C.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Dl(C,r,a,i),{inputs:C}):e.compute(Rl(C,r,a,i),{inputs:C});return}let s=t.length===3,o=t[0].dims[n?1:2],u=t[0].dims[n?2:3],d=t[0].dims[n?3:1],p=t[1].dims[2],h=t[1].dims[3],f=a[n?1:2],m=a[n?2:3],y=a[n?3:1],$=n&&p===o&&h===u&&r.pads[0]===0&&r.pads[1]===0;if($||p===1&&h===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let C=a[0],z,v,B,P=[];if(n){let q=e.kernelCustomData.wT??e.compute(qe(t[1],qr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=q),$){let A=o*u*d;z=t[0].reshape([1,C,A]),v=q.reshape([1,A,y]),B=[1,C,y]}else z=t[0].reshape([C,o*u,d]),v=q.reshape([1,d,y]),B=[C,f*m,y];P.push(z),P.push(v)}else z=t[0].reshape([C,d,o*u]),v=t[1].reshape([1,y,d]),B=[C,y,f*m],P.push(v),P.push(z);s&&P.push(t[2]);let F=B[2],G=P[0].dims[P[0].dims.length-1];F<8&&G<8?e.compute(yn(P,r,a,B,n,i),{inputs:P}):e.compute(Wr(P,r,a,B,n,i),{inputs:P});return}let x=!0,b=e.kernelCustomData.wT??e.compute(qe(t[1],qr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=b);let _=[t[0],b];s&&_.push(t[2]);let T=n?f*m:y,I=n?y:f*m,k=p*h*d;e.compute(Cl(_,r,a,T,I,k,s,x,i),{inputs:_})},Ul=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=Vr({...t,pads:n,strides:a,dilations:s,kernelShape:o},i);In(e,i,u,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Ll=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",n=Vr(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=Ml(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,i);e.compute(Bl(t,n,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],i))},kn=(e,t)=>{if(Pl(e.inputs,t),e.inputs[0].dims.length===3)Ul(e,t);else if(e.inputs[0].dims.length===5)Ll(e,e.inputs,t);else{let r=Vr(t,e.inputs);In(e,e.inputs,r)}}}),Wl,Kg=W(()=>{"use strict";ee(),ot(),ne(),ae(),Wl=(e,t,r)=>{let i=e.length>2,n=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,d=o[3],p=a?Ie(u):1,h=a&&d===1&&u>=4,f=h?Math.floor(u/4)*4:Math.floor(u/p)*p,m=u-f,y=a?Ie(d):1,$=a?d===1?p:y:1,x=M.size(n)/y,b=[Math.ceil(x/64),1,1];de("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${b}`);let _=["rank","rank"],T=[t.strides[0],t.strides[1]],I=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],k=[t.dilations[0],t.dilations[1]],C=[I[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),I[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],z=[C[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),C[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],v=[{type:12,data:x},{type:12,data:T},{type:12,data:I},{type:12,data:k},{type:12,data:C},{type:6,data:z},{type:12,data:f},{type:12,data:u},{type:12,data:d},...J(e[0].dims,e[1].dims)];i&&(v.push(...J(e[2].dims)),_.push("rank")),v.push(...J(n));let B=P=>{let F=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:T.length},{name:"filter_dims",type:"u32",length:I.length},{name:"dilations",type:"u32",length:I.length},{name:"effective_filter_dims",type:"u32",length:C.length},{name:"pads",type:"i32",length:z.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],G=ze(e[0].dataType),q=a?1:2,A=a?2:3,N=a?3:1,X=D("W",e[1].dataType,e[1].dims.length,$),U=D("Dy",e[0].dataType,e[0].dims.length,p),ie=[U,X];i&&ie.push(D("bias",e[2].dataType,[n[N]].length,y));let re=Y("result",e[0].dataType,n.length,y),te=()=>{let K="";if(h)p===4?K+=`
        let xValue = ${U.getByOffset("x_offset")};
        let wValue = ${X.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:p===2?K+=`
          dotProd = dotProd + dot(vec4<${G}>(${U.getByOffset("x_offset")}, ${U.getByOffset("x_offset + 1u")}), vec4<${G}>(${X.getByOffset("w_offset")}, ${X.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:p===1&&(K+=`
          dotProd = dotProd + dot(vec4<${G}>(${U.getByOffset("x_offset")}, ${U.getByOffset("x_offset + 1u")}, ${U.getByOffset("x_offset + 2u")}, ${U.getByOffset("x_offset + 3u")}), vec4<${G}>(${X.getByOffset("w_offset")}, ${X.getByOffset("w_offset + 1u")}, ${X.getByOffset("w_offset + 2u")}, ${X.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(K+=`
                  let xValue = ${a?U.getByOffset(`${U.indicesToOffset(`${U.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p}`):U.get("batch","inputChannel","idyR","idyC")};
        `,p===1)K+=`
          let w_offset = ${X.indicesToOffset(`${X.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${X.getByOffset(`w_offset / ${$}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let j=0;j<p;j++)K+=`
            let wValue${j} = ${X.getByOffset(`${X.indicesToOffset(`${X.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${j}, wOutChannel)`)} / ${$}`)};
            dotProd = dotProd + xValue[${j}] * wValue${j};`;return K},L=()=>{if(m===0)return"";if(!h)throw new Error(`packInputAs4 ${h} is not true.`);let K="";if(p===1){K+="dotProd = dotProd";for(let j=0;j<m;j++)K+=`
            + ${U.getByOffset(`x_offset + ${j}`)} * ${X.getByOffset(`w_offset + ${j}`)}`;K+=";"}else if(p===2){if(m!==2)throw new Error(`Invalid inputChannelsRemainder ${m}.`);K+=`
          let xValue = ${U.getByOffset("x_offset")};
          let wValue = ${X.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return K},H=`
            let outputIndices = ${re.offsetToIndices(`global_idx * ${y}`)};
            let batch = ${re.indicesGet("outputIndices",0)};
            let d1 = ${re.indicesGet("outputIndices",N)};
            let r = ${re.indicesGet("outputIndices",q)};
            let c = ${re.indicesGet("outputIndices",A)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${re.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${G}(dyRCorner) + ${G}(wR)) / ${G}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${G}(uniforms.Dy_shape[${q}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${G}(dyCCorner) + ${G}(wC)) / ${G}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${G}(uniforms.Dy_shape[${A}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${h?`
                var x_offset = ${U.indicesToOffset(`${U.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p};
                var w_offset = ${X.indicesToOffset(`${X.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${$};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${h?4:p}) {
                  ${te()}
                  inputChannel = inputChannel + ${h?4:p};
                }
                ${L()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${y}]`:""};
            ${re.setByOffset("global_idx","value")};
          `;return`
    ${P.registerUniforms(F).declareVariables(...ie,re)}
      ${P.mainStart()}
      ${P.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${H}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${p}${$}${y}${h}${m}`,inputDependencies:_},getRunData:()=>({dispatchGroup:{x:b[0],y:b[1],z:b[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:v}),getShaderSource:B}}}),ql,Vl,Gl,En,Fl,Hl,Cn,jl,Kl,Zg=W(()=>{"use strict";Kg(),Bt(),gt(),ql=(e,t,r,i,n,a)=>(e-1)*t+r+(i-1)*n+1-a,Vl=(e,t,r,i,n)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=a,r[n]=e-a):t==="SAME_LOWER"&&(r[i]=e-a,r[n]=a)},Gl=(e,t,r,i,n,a,s,o,u,d)=>{let p=e.length-2,h=d.length===0;u.length<p&&u.push(...Array(p-u.length).fill(0));let f=e[0],m=t[o?3:1]*n;for(let y=0,$=e.length-p-(o?1:0);y<p;++y,++$){let x=e[$],b=h?x*s[y]:d[y],_=ql(x,s[y],a[y],t[$],r[y],b);Vl(_,i,a,y,y+p),h&&d.push(s[y]*(x-1)+u[y]+(t[$]-1)*r[y]+1-a[y]-a[y+p])}d.splice(0,0,f),d.splice(o?3:1,0,m)},En=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((h,f)=>h*f,1)===0){r.length=0;for(let h=2;h<t[1].dims.length;++h)r.push(t[1].dims[h])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let n=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((h,f)=>h+f,0)===0){let h=t[0].dims.length-2;u=new Array(h).fill(1)}let d=e.strides.slice();if(d.reduce((h,f)=>h+f,0)===0){let h=t[0].dims.length-2;d=new Array(h).fill(1)}Gl(o,r,u,e.autoPad,e.group,n,d,i,s,a);let p=Object.assign({},e);return Object.assign(p,{kernelShape:r,pads:n,outputPadding:s,outputShape:a,dilations:u,strides:d}),p},Fl=e=>{let t=mn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,d=e.wIsConst(),p=e.outputPadding,h=e.outputShape;return{autoPad:i,format:r,dilations:n,group:a,kernelShape:s,outputPadding:p,outputShape:h,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Hl=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Cn=(e,t,r,i)=>{let n=e.kernelCustomData.wT??e.compute(qe(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let a=[t[0],n];t.length===3&&a.push(t[2]),e.compute(Wl(a,r,i),{inputs:a})},jl=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),n=[1].concat(n);let u=t.outputPadding;u=[0].concat(u);let d=En({...t,pads:o,strides:s,dilations:a,kernelShape:n,outputPadding:u},i);Cn(e,i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Kl=(e,t)=>{if(Hl(e.inputs,t),e.inputs[0].dims.length===3)jl(e,t);else{let r=En(t,e.inputs);Cn(e,e.inputs,r)}}}),Zl,Xl,Yl,Xg=W(()=>{"use strict";ee(),ne(),Te(),ae(),Zl=(e,t,r,i)=>{let n=M.size(t),a=t.length,s=D("input",e,a),o=Y("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=M.normalizeAxis(u,a),p=h=>{let f=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,m=Q("uniforms.input_shape","uniforms.axis",a),y=i.reverse?f+(i.exclusive?" + 1":""):"0",$=i.reverse?m:f+(i.exclusive?"":" + 1");return`
                ${h.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${h.mainStart()}
                  ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${y};
                  let last : i32 = ${$};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:d},...J(t,t)]}),getShaderSource:p}},Xl=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,n=e.inputs[1];e.compute(Zl(i,r,n,t),{inputs:[0]})},Yl=e=>{let t=e.exclusive===1,r=e.reverse===1;return fe({exclusive:t,reverse:r})}}),Ql,Jl,ed,td,rd,Yg=W(()=>{"use strict";ee(),ne(),Te(),ae(),Ql=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Jl=(e,t,r,i)=>{let n=[];n.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)n.push(r.indicesSet("a",e[a],`i[${a}]`));return n.push("return a;}"),n.join(`
`)},ed=(e,t)=>{let r,i,n,a,s,o,u=t.format==="NHWC",d=t.blocksize,p=t.mode==="DCR";u?([r,i,n,a]=e.dims,s=p?[r,i,n,d,d,a/d**2]:[r,i,n,a/d**2,d,d],o=p?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,n,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=p?[r,d,d,a/d**2,i,n]:[r,a/d**2,d,d,i,n],o=p?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let h=e.reshape(s),f=h.dims.length,m=e.dataType,y=D("a",m,f),$=Y("output",m,f),x=b=>`
  ${b.registerUniform("output_size","u32").declareVariables(y,$)}

  ${Jl(o,f,y,$)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${$.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${$.setByOffset("global_idx",y.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:b=>{let _=u?[r,i*d,n*d,a/d**2]:[r,a/d**2,i*d,n*d],T=M.size(_),I=h.dims,k=M.sortBasedOnPerm(I,o);return{outputs:[{dims:_,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...J(I,k)]}},getShaderSource:x}},td=(e,t)=>{Ql(e.inputs),e.compute(ed(e.inputs[0],t))},rd=e=>fe({blocksize:e.blocksize,mode:e.mode,format:e.format})}),ut,pr,Gr,zn,yt,id,nd,ad,An,On,Mn,sd,od,Bn,ud,ld,dd,Qg=W(()=>{"use strict";ee(),ne(),Te(),ae(),ut=256,pr=512,Gr=2*Math.PI,zn=e=>{let t=[],r=e;for(let i of[4,2,3,5])for(;r%i===0;)t.push(i),r/=i;return r===1?t:void 0},yt=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},id=(e,t,r,i,n)=>{let a=r/e,s=pr-i,o=d=>`smem[${s}u + base + ${d*t}u]`,u=`  for (var t = local_idx; t < ${a}u; t += ${ut}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let d=0;d<e;d++){let p=`${i}u + t + ${d*a}u`;if(d===0)u+=`    leg[0] = smem[${p}];
`;else{let h=n*Gr*d/(e*t);u+=`    { let a = ${yt(h)} * angleUnit; leg[${d}] = cmul(smem[${p}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let d=n<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${d};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let d=0;d<e;d++){let p=["leg[0]"];for(let h=1;h<e;h++){let f=n*Gr*(h*d)/e,m=yt(Math.cos(f)),y=yt(Math.sin(f));p.push(`vec2<f32>(leg[${h}].x*${m} - leg[${h}].y*${y}, leg[${h}].x*${y} + leg[${h}].y*${m})`)}u+=`    ${o(d)} = ${p.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},nd=(e,t,r)=>{let i="",n=1,a=0;for(let s of e)i+=id(s,n,t,a,r),n*=s,a=pr-a;return{code:i,resultOffset:a}},ad=(e,t,r,i,n)=>{let a=e.dims,s=a.length,o=a[s-1],u=a[t],d=r&&i?(u-1)*2:u;n!==void 0&&(d=n);let p=r&&i?1:2,h=i&&!r?Math.floor(d/2)+1:d,f=a.slice();f[t]=h,f[s-1]=p;let m=1;for(let $=t+1;$<s-1;$++)m*=a[$];let y=M.size(a)/o/u;return{dataType:e.dataType,outputDims:f,length:d,signalLength:u,inner:m,batch:y,inputComponents:o,outputComponents:p,outputLength:h,inverse:r,onesided:i}},An=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),On=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Mn=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),sd=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:n,inverse:a,onesided:s}=e,o=Ae(t),u=a?1:-1,d=a?1/r:1,p=zn(r),h=f=>{let m=D("x",t,[1]),y=Y("y",t,[1]),$=k=>{let C=`inBase + (${k}) * uniforms.inner * ${i}u`,z=`f32(${m.getByOffset(C)})`,v=i===2?`f32(${m.getByOffset(`${C} + 1u`)})`:"0.0";return`vec2<f32>(${z}, ${v})`},x;if(a&&s){let k=Math.floor(r/2)+1,C=r%2===0?`select(provided, provided - 1u, provided == ${k}u)`:"provided";x=`
    let provided = min(uniforms.signalLength, ${k}u);
    for (var i = local_idx; i < ${r}u; i += ${ut}u) {
      if (i < provided) { smem[i] = ${$("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${C}; k += ${ut}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else x=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${ut}u) {
      if (i < loadCount) { smem[i] = ${$("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:b,resultOffset:_}=nd(p,r,u),T=d===1?`smem[${_}u + i]`:`smem[${_}u + i] * ${yt(d)}`,I=n===2?y.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${Mn(f,m,y)}
  var<workgroup> smem: array<vec2<f32>, ${2*pr}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${f.mainStart(ut)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${n}u;
    ${x}
${b}    for (var i = local_idx; i < uniforms.outputLength; i += ${ut}u) {
      let v = ${T};
      let off = outBase + i * uniforms.inner * ${n}u;
      ${y.setByOffset("off",`${o}(v.x)`)}
      ${I}
    }
  }`};return{name:"DFT",shaderCache:{hint:An(e,"fft"),inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:On(e),dispatchGroup:{x:e.batch}})}},od=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:n,inverse:a,onesided:s}=e,o=Ae(t),u=a?1:-1,d=a?1/r:1,p=h=>{let f=D("x",t,[1]),m=Y("y",t,[1]),y=T=>{let I=`inBase + (${T}) * uniforms.inner * ${i}u`,k=`f32(${f.getByOffset(I)})`,C=i===2?`f32(${f.getByOffset(`${I} + 1u`)})`:"0.0";return`vec2<f32>(${k}, ${C})`},$=a&&s?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${y("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${y("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${y("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,x=`
      let angle = ${yt(u*Gr)} * f32(knMod) / ${yt(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,b=n===2?m.setByOffset("off + 1u",`${o}(v.y)`):"",_=d===1?"acc":`acc * ${yt(d)}`;return`
  ${Mn(h,f,m)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${$}
  ${h.mainStart(ut)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${n}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${ut}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${x}
      }
      let v = ${_};
      let off = outBase + k * uniforms.inner * ${n}u;
      ${m.setByOffset("off",`${o}(v.x)`)}
      ${b}
    }
  }`};return{name:"DFT",shaderCache:{hint:An(e,"direct"),inputDependencies:["type"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:On(e),dispatchGroup:{x:e.batch}})}},Bn=e=>{if(!e||e.dataType===0)return;if(M.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},ud=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},ld=(e,t)=>{ud(e.inputs);let r=e.inputs[0],i=r.dims.length,n=t.inverse!==0,a=t.onesided!==0,s=Bn(e.inputs[1]);if(s!==void 0&&s<=0)throw new Error("dft_length must be greater than zero.");let o=M.normalizeAxis(Bn(e.inputs[2])??t.axis,i);if(o===i-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(n&&a&&r.dims[i-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=ad(r,o,n,a,s);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let d=u.length<=pr&&zn(u.length)!==void 0?sd(u):od(u);e.compute(d,{inputs:[0]})},dd=e=>fe({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),Fr,cr,Rn,pd,cd,hd,fd,Dn,md,gd,yd,Jg=W(()=>{"use strict";ee(),ne(),Te(),ae(),Fr="[a-zA-Z]|\\.\\.\\.",cr="("+Fr+")+",Rn="^"+cr+"$",pd="("+cr+",)*"+cr,cd="^"+pd+"$",hd=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},fd=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(cd)))throw new Error("Invalid LHS term");if(r.split(",").forEach((n,a)=>{let s=e[a].dims.slice();if(!n.match(RegExp(Rn)))throw new Error("Invalid LHS term");let o=this.processTerm(n,!0,s,a);this.lhs.push(o)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([n,a])=>a.count===1||n==="...").map(([n])=>n).join("");else if(!i.match(RegExp(cr)))throw new Error("Invalid RHS");i.match(RegExp(Fr,"g"))?.forEach(n=>{if(n==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(n);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let n=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(Rn))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(Fr,"g")),d=new hd(i);return u?.forEach((p,h)=>{if(p==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let f=n-u.length+1;if(f<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+f),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let m=0;m<s.length;m++){let y=String.fromCharCode(48+m);d.addSymbol(y,h+m),this.addSymbol(y,r[o++],i)}}else d.addSymbol(p,h+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(p,r[o++],i)}),d}},Dn=e=>e+"_max",md=(e,t,r,i)=>{let n=e.map(d=>d.length).map((d,p)=>D(`input${p}`,t,d)),a=M.size(i),s=Y("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),u=d=>{let p=[],h="var prod = 1.0;",f="var sum = 0.0;",m="sum += prod;",y=[],$=[],x=[],b=[],_=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((I,k)=>{if(r.rhs.symbolToIndices.has(k)){let C=r.rhs.symbolToIndices.get(k)?.[0];C!==void 0&&r.lhs.forEach((z,v)=>{if(I.inputIndices.includes(v)){let B=z.symbolToIndices.get(k);if(B===void 0)throw new Error("Invalid symbol error");B.forEach(P=>{p.push(`${n[v].indicesSet(`input${v}Indices`,P,s.indicesGet("outputIndices",C))}`)})}})}else r.lhs.forEach((C,z)=>{if(I.inputIndices.includes(z)){let v=C.symbolToIndices.get(k);if(v===void 0)throw new Error("Invalid symbol error");v.forEach(B=>{y.push(`${n[z].indicesSet(`input${z}Indices`,B,`${k}`)}`)}),b.push(`prod *= ${n[z].getByIndices(`input${z}Indices`)};`)}}),$.push(`for(var ${k}: u32 = 0; ${k} < uniforms.${Dn(k)}; ${k}++) {`),x.push("}")});let T=_?[...p,`let sum = ${n.map((I,k)=>I.getByIndices(`input${k}Indices`)).join(" * ")};`]:[...p,f,...$,...y,h,...b,m,...x];return`
            ${d.registerUniforms(o.map(I=>({name:`${Dn(I)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,s)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${n.map((I,k)=>`var input${k}Indices: ${n[k].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(h=>r.symbolToInfo.has(h)).map(h=>({type:12,data:r.symbolToInfo.get(h)?.dimValue||0}));d.push({type:12,data:a});let p=e.map((h,f)=>[...J(h)]).reduce((h,f)=>h.concat(f),d);return p.push(...J(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p}},getShaderSource:u}},gd=(e,t)=>{let r=new fd(e.inputs,t.equation),i=r.outputDims,n=e.inputs.map((a,s)=>a.dims);e.compute(md(n,e.inputs[0].dataType,r,i))},yd=e=>{let t=e.equation.replace(/\s+/g,"");return fe({equation:t})}}),wd,Nn,_d,bd,$d,e0=W(()=>{"use strict";ee(),ne(),ae(),wd=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;i<r.length&&n<t.length;++i,++n)if(r[i]!==t[n]&&r[i]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Nn=(e,t)=>{let r=e.length-t.length,i=[];for(let n=0;n<r;++n)i.push(e[n]);for(let n=0;n<t.length;++n)i.push(t[n]===1?e[n+r]:t[n]);return i},_d=(e,t)=>e.length>t.length?Nn(e,t):Nn(t,e),bd=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=_d(t,r),n=e[0].dataType,a=n===9||M.size(t)===1,s=n===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||i.length>0&&i[i.length-1]%4===0?4:1,u=Math.ceil(M.size(i)/o),d=h=>{let f=D("input",n,t.length,s),m=Y("output",n,i.length,o),y;if(n===9){let $=(x,b,_="")=>`
          let outputIndices${b} = ${m.offsetToIndices(`outputOffset + ${b}u`)};
          let offset${b} = ${f.broadcastedIndicesToOffset(`outputIndices${b}`,m)};
          let index${b} = offset${b} / 4u;
          let component${b} = offset${b} % 4u;
          ${x}[${b}] = ${_}(${f.getByOffset(`index${b}`)}[component${b}]);
        `;y=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${$("data",0,"u32")}
        ${$("data",1,"u32")}
        ${$("data",2,"u32")}
        ${$("data",3,"u32")}
        ${m.setByOffset("global_idx","data")}
      }`}else y=`
        let outputIndices = ${m.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${f.broadcastedIndicesToOffset("outputIndices",m)};
        let data = ${m.type.value}(${f.getByOffset(`inputOffset / ${s}`)});
        ${m.setByOffset("global_idx","data")}
      }`;return`
    ${h.registerUniform("vec_size","u32").declareVariables(f,m)}
    ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${y}`},p=[{type:12,data:u},...J(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p})}},$d=e=>{wd(e.inputs),e.compute(bd(e.inputs),{inputs:[0]})}}),vd,xd,t0=W(()=>{"use strict";ee(),ne(),ae(),fn(),vd=e=>{let t=e[0].dataType,r=M.size(e[0].dims),i=M.size(e[1].dims),n=i%4===0,a=s=>{let o=D("x",t,[1],4),u=D("bias",t,[1],4),d=Y("y",t,[1],4),p=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],h=m=>`
      let bias${m}_offset: u32 = (global_idx * 4 + ${m}) % uniforms.bias_size;
      let bias${m} = ${u.getByOffset(`bias${m}_offset / 4`)}[bias${m}_offset % 4];`,f=n?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${h(0)}${h(1)}${h(2)}${h(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(p).declareVariables(o,u,d)}

    ${cn(Ae(t))}

    ${s.mainStart(jt)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${f}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",hn("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/jt/4)}})}},xd=e=>{e.inputs.length<2||M.size(e.inputs[1].dims)===0?Yu(e):e.compute(vd(e.inputs))}}),Sd,Td,Id,kd,r0=W(()=>{"use strict";ee(),ne(),Te(),ae(),Sd=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Td=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,a=M.normalizeAxis(t.axis,n),s=r.slice(0);s.splice(a,1,...i);let o=r[a],u=e[0].dataType===9?4:1,d=Math.ceil(M.size(s)/u),p=[{type:12,data:d},{type:6,data:o},{type:12,data:a},...J(e[0].dims,e[1].dims,s)],h=f=>{let m=D("data",e[0].dataType,e[0].dims.length,u),y=D("inputIndices",e[1].dataType,e[1].dims.length),$=Y("output",e[0].dataType,s.length,u),x=_=>{let T=i.length,I=`var indicesIndices${_}  = ${y.type.indices}(0);`;for(let k=0;k<T;k++)I+=`${T>1?`indicesIndices${_}[${k}]`:`indicesIndices${_}`} = ${s.length>1?`outputIndices${_}[uniforms.axis + ${k}]`:`outputIndices${_}`};`;I+=`
          var idx${_} = ${y.getByIndices(`indicesIndices${_}`)};
          if (idx${_} < 0) {
            idx${_} = idx${_} + uniforms.axisDimLimit;
          }
          var dataIndices${_} : ${m.type.indices};
        `;for(let k=0,C=0;k<n;k++)k===a?(I+=`${n>1?`dataIndices${_}[${k}]`:`dataIndices${_}`} = u32(idx${_});`,C+=T):(I+=`${n>1?`dataIndices${_}[${k}]`:`dataIndices${_}`} = ${s.length>1?`outputIndices${_}[${C}]`:`outputIndices${_}`};`,C++);return I},b;if(e[0].dataType===9){let _=(T,I,k="")=>`
          let outputIndices${I} = ${$.offsetToIndices(`outputOffset + ${I}u`)};
          ${x(I)};
          let offset${I} = ${m.indicesToOffset(`dataIndices${I}`)};
          let index${I} = offset${I} / 4u;
          let component${I} = offset${I} % 4u;
          ${T}[${I}] = ${k}(${m.getByOffset(`index${I}`)}[component${I}]);
        `;b=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${_("value",0,"u32")}
        ${_("value",1,"u32")}
        ${_("value",2,"u32")}
        ${_("value",3,"u32")}
        ${$.setByOffset("global_idx","value")}
      `}else b=`
      let outputIndices = ${$.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${m.getByIndices("dataIndices")};
      ${$.setByOffset("global_idx","value")};
      `;return`
      ${f.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,y,$)}
      ${f.mainStart()}
        ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${b}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:h}},Id=e=>fe({axis:e.axis}),kd=(e,t)=>{let r=e.inputs;Sd(r),e.compute(Td(e.inputs,t))}}),Ed,Cd,zd,i0=W(()=>{"use strict";ee(),ne(),ae(),Ed=(e,t,r,i,n,a,s,o,u)=>{let d=[{type:12,data:a},{type:12,data:i},{type:12,data:n},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],p=[a];d.push(...J(t.dims,p));let h=f=>{let m=D("indices_data",t.dataType,t.dims.length),y=Y("input_slice_offsets_data",12,1,1),$=[m,y],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${f.registerUniforms(x).declareVariables(...$)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:h},{inputs:[t],outputs:[-1]})[0]},Cd=(e,t)=>{let r=e.inputs,i=r[0].dims,n=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=M.sizeToDimension(a,a.length-1),u=M.sizeFromDimension(i,t.batchDims+s),d=M.sizeToDimension(i,t.batchDims),p=M.sizeFromDimension(i,t.batchDims),h=o/d,f=new Array(s),m=u;for(let I=0;I<s;++I)f[s-1-I]=m,m*=i[t.batchDims+s-1-I];let y=Ed(e,r[1],f,t.batchDims,i,o,h,p,s),$=t.batchDims+s;if($>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=a.slice(0,-1).concat(i.slice($)),b=M.size(x),_=[{type:12,data:b},{type:12,data:u},...J(r[0].dims,y.dims,x)],T=I=>{let k=D("data",r[0].dataType,r[0].dims.length),C=D("slice_offsets",12,y.dims.length),z=Y("output",r[0].dataType,x.length);return`
          ${I.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(k,C,z)}
            ${I.mainStart()}
            ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:n}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:_}),getShaderSource:T},{inputs:[r[0],y]})},zd=e=>({batchDims:e.batch_dims,cacheKey:""})}),Ad,Od,Md,Bd,n0=W(()=>{"use strict";ee(),ne(),Te(),ae(),Ad=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=M.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,n=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==n.dims.length||!n.dims.map((o,u)=>u===r?Math.ceil(o/i)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Od=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,a=M.normalizeAxis(t.gatherAxis,n),s=M.normalizeAxis(t.quantizeAxis,n),o=r.slice(0);o.splice(a,1,...i);let u=M.size(o),d=e[2].dataType,p=e[0].dataType===22,h=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...J(...e.map((m,y)=>m.dims),o)],f=m=>{let y=D("data",e[0].dataType,e[0].dims.length),$=D("inputIndices",e[1].dataType,e[1].dims.length),x=D("scales",e[2].dataType,e[2].dims.length),b=e.length>3?D("zeroPoint",e[3].dataType,e[3].dims.length):void 0,_=Y("output",d,o.length),T=[y,$,x];b&&T.push(b);let I=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${m.registerUniforms(I).declareVariables(...T,_)}
        ${m.mainStart()}
        let output_indices = ${_.offsetToIndices("global_idx")};
        var indices_indices = ${$.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${_.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${$.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${_.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${y.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${_.indicesGet("output_indices","i")};
          ${y.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${$.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[a]};
        }
        ${y.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${_.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${y.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${y.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${y.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${b?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${b.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${b.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ae(d)}(quantized_data - zero_point) * scale;
        ${_.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((m,y)=>y!==1).map(m=>m.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(m,y)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h}),getShaderSource:f}},Md=(e,t)=>{let r=e.inputs;Ad(r,t),e.compute(Od(e.inputs,t))},Bd=e=>fe({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Rd,Dd,Nd,Pd,a0=W(()=>{"use strict";ee(),ne(),Te(),ae(),Rd=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Dd=(e,t)=>{let r=e[0].dims,i=e[0].dataType,n=r.length,a=e[1].dims,s=e[1].dataType,o=M.normalizeAxis(t.axis,n),u=r[o],d=a.slice(0),p=M.size(d),h=D("input",i,n),f=D("indicesInput",s,a.length),m=Y("output",i,d.length),y=[{type:12,data:p},{type:6,data:u},{type:12,data:o}];return y.push(...J(r,a,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:y}),getShaderSource:$=>`
      ${$.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,f,m)}
      ${$.mainStart()}
      ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${m.offsetToIndices("global_idx")};

      var idx = ${f.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${h.type.indices}(outputIndices);
      ${h.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${h.getByIndices("inputIndices")};

      ${m.setByOffset("global_idx","value")};
  }`}},Nd=e=>fe({axis:e.axis}),Pd=(e,t)=>{let r=e.inputs;Rd(r),e.compute(Dd(e.inputs,t))}}),Ud,Ld,Wd,qd,s0=W(()=>{"use strict";ee(),ne(),ae(),Ud=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Ld=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[n,a,s]=qs.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[n,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(a/u),p=Math.ceil(n/u),h=!0,f=M.size(o),m=[{type:12,data:h?d:f},{type:12,data:n},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],y=["type","type"];e.length===3&&(m.push(...J(e[2].dims)),y.push("rank")),m.push(...J(o));let $=b=>{let _="";t.transA&&t.transB?_="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?_="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?_="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(_="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=t.alpha===1?"":"value *= uniforms.alpha;",I=D("a",e[0].dataType,e[0].dims),k=D("b",e[1].dataType,e[1].dims),C=I.type.value,z=null,v=[I,k];e.length===3&&(z=D("c",e[2].dataType,e[2].dims.length),v.push(z));let B=Y("output",e[0].dataType,o.length);v.push(B);let P=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${b.registerUniforms(P).declareVariables(...v)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${C}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${_}
    }

    ${T}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",B)}; value += ${C}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=b=>{let _=D("a",e[0].dataType,e[0].dims),T=D("b",e[1].dataType,e[1].dims),I=null,k=[_,T];e.length===3&&(I=D("c",e[2].dataType,e[2].dims.length),k.push(I));let C=Y("output",e[0].dataType,o.length);k.push(C);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],v="",B="";t.transA&&t.transB?(B=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,v="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(B=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,v="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(B=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,v="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(B=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,v="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let P=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${b.registerUniforms(z).declareVariables(...k)}
  var<workgroup> tile_a: array<array<${_.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${u}>, ${u}>;
  ${b.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${C.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${B}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${v}
      }
      workgroupBarrier();
    }

    ${P}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${I!=null?`let cOffset = ${I.broadcastedIndicesToOffset("vec2(m, n)",C)}; value += ${C.type.value}(uniforms.beta) * ${I.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return h?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*p},programUniforms:m}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:m}),getShaderSource:$}},Wd=e=>{let t=e.transA,r=e.transB,i=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:i,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},qd=(e,t)=>{Ud(e.inputs),e.compute(Ld(e.inputs,t))}}),Je,lt,Rt,Dt,Vd,Gd,Fd,Hd,jd,Kd,Zd,Xd,Yd,Qd,o0=W(()=>{"use strict";ee(),ne(),Te(),ae(),[Je,lt,Rt,Dt]=[0,1,2,3],Vd=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Gd=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Fd=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Hd=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,jd=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Kd=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Je}] = batch;
     indices[${lt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Rt}] = u32(r);
            indices[${Dt}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Rt}] = u32(clamp(r, 0, H - 1));
          indices[${Dt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Rt}] = gs_reflect(r, border[1], border[3]);
          indices[${Dt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Zd=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Je}], indices[${lt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Je}], indices[${lt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Je}], indices[${lt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Je}], indices[${lt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Je}], indices[${lt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Je}], indices[${lt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Xd=(e,t)=>{let r=D("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=D("grid",e[1].dataType,i.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Je,lt,Rt,Dt]=[0,3,1,2]);let s=Y("output",e[0].dataType,a.length),o=r.type.value,u=M.size(a),d=[{type:12,data:u},...J(e[0].dims,i,a)],p=h=>`
  ${h.registerUniform("output_size","u32").declareVariables(r,n,s)}
  ${Gd}
  ${Fd(o)}
  ${Hd(t)}
  ${jd(t)}
  ${Kd(r,o,t)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Rt}]);
      let W_in = i32(uniforms.x_shape[${Dt}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Je}], indices[${Rt}], indices[${Dt}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Zd(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:h=>{let f=M.size(a);return{outputs:[{dims:a,dataType:h[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:d}},getShaderSource:p}},Yd=(e,t)=>{Vd(e.inputs),e.compute(Xd(e.inputs,t))},Qd=e=>fe({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),De,Jd,ep,Pn,tp,hr,rp,ip=W(()=>{"use strict";ee(),ne(),Te(),Qi(),dn(),ae(),gt(),De=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Jd=(e,t)=>{let r=e[0],i=De(e,1),n=De(e,2),a=De(e,3),s=De(e,4),o=De(e,5),u=De(e,6),d=De(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=r.dims[0],h=r.dims[1],f=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],m=h,y=0,$=0,x=Math.floor(f/t.numHeads);if(u&&d&&M.size(u.dims)&&M.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==p||u.dims[1]!==t.numHeads||u.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==p||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');y=u.dims[2],$=u.dims[2]}else if(u&&M.size(u.dims)||d&&M.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b;if(i&&M.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');b=2,m=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');b=5,m=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');b=0,m=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}if(a&&M.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let _=y+m,T=0;if(s&&M.size(s.dims)>0){T=8;let z=s.dims;throw z.length===1?z[0]===p?T=1:z[0]===3*p+2&&(T=3):z.length===2&&z[0]===p&&z[1]===_&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let I=!1,k=f;if(n&&M.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(m!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');k=n.dims[2]}else{if(m!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');k=n.dims[1]*n.dims[3],I=!0}}let C=!1;if(s&&M.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&M.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==p||o.dims[1]!==t.numHeads||o.dims[2]!==h||o.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:p,sequenceLength:h,pastSequenceLength:y,kvSequenceLength:m,totalSequenceLength:_,maxSequenceLength:$,inputHiddenSize:0,hiddenSize:f,vHiddenSize:k,headSize:x,vHeadSize:Math.floor(k/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:T,scale:t.scale,broadcastResPosBias:C,passPastInKv:I,qkvFormat:b}},ep=e=>fe({...e}),Pn=fe({perm:[0,2,1,3]}),tp=(e,t,r,i,n,a,s)=>{let o=[i,n,a],u=M.size(o),d=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],p=h=>{let f=Y("qkv_with_bias",t.dataType,o),m=D("qkv",t.dataType,o),y=D("bias",r.dataType,o),$=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${h.registerUniforms($).declareVariables(m,y,f)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p},{inputs:[t,r],outputs:[-1]})[0]},hr=(e,t,r,i,n,a,s,o)=>{let u=a;if(s&&M.size(s.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=tp(e,a,s,t,i,r*n,o),u=u.reshape([t,i,r,n]),r===1||i===1?u:e.compute(qe(u,Pn.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,i,r,n])),r===1||i===1?u:e.compute(qe(u,Pn.perm),{inputs:[u],outputs:[-1]})[0]},rp=(e,t)=>{let r=Jd(e.inputs,t),i=e.inputs[0],n=De(e.inputs,1),a=De(e.inputs,2),s=De(e.inputs,3),o=De(e.inputs,4),u=De(e.inputs,5),d=De(e.inputs,6),p=De(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(n?.dims.length===5)throw new Error("Packed KV is not implemented");let h=n&&a&&n.dims.length===4&&a.dims.length===4,f=hr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,s,0);if(h)return or(e,f,n,a,o,void 0,d,p,u,r);if(!n||!a)throw new Error("key and value must be provided");let m=hr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,s,r.hiddenSize),y=hr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);or(e,f,m,y,o,void 0,d,p,u,r)}}),np,ap,sp,op,Un,up,lp,dp=W(()=>{"use strict";ee(),ne(),Te(),ae(),np=e=>{if(!e||e.length<1)throw new Error("too few inputs")},ap=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),i=r.length),fe({numOutputs:i,axis:t.axis,splitSizes:r})},sp=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Q("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,op=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let n=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(n):i===0?r.push(`if (output_number == ${i}u) { ${n} }`):i===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${i}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Un=(e,t)=>{let r=e[0].dims,i=M.size(r),n=e[0].dataType,a=M.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=D("input",n,r.length),u=new Array(t.numOutputs),d=[],p=[],h=0,f=[{type:12,data:i}];for(let y=0;y<t.numOutputs;y++){h+=t.splitSizes[y],u[y]=h;let $=r.slice();$[a]=t.splitSizes[y],p.push($),s[y]=Y(`output${y}`,n,$.length),d.push({dims:p[y],dataType:e[0].dataType})}f.push({type:12,data:u},...J(r,...p));let m=y=>`
  ${y.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${sp(u.length)}
  ${op(s)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Q("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:m,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f})}},up=(e,t)=>{np(e.inputs);let r=e.inputs.length===1?t:ap(e.inputs,t);e.compute(Un(e.inputs,r),{inputs:[0]})},lp=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return fe({axis:t,numOutputs:i,splitSizes:r})}}),pp,Hr,cp,hp=W(()=>{"use strict";ee(),ne(),Te(),ae(),pp=(e,t)=>{let[r,i,n,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!M.areEqual(i.dims,[])&&!M.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!M.areEqual(n.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],d=r.dims[r.dims.length-2],p=n.dims[0],h=M.sizeFromDimension(r.dims,1)/d,f=o===0?n.dims[1]*2:h/s;if(o>f)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(u!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(d!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(d>p)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(f/2!==n.dims[1]&&o/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`)},Hr=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:n,scale:a}=t,s=e[0].dims[0],o=M.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],d=o/u,p=e[2].dims[1],h=n===0?p*2:d/i,f=new Array(s,u,d/h,h-p),m=M.computeStrides(f),y=[{type:1,data:a},{type:12,data:f},{type:12,data:m},...e[0].dims.length===3?new Array({type:12,data:[o,d,h,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,h,u*h,1]}):[],...J(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],$=x=>{let b=D("input",e[0].dataType,e[0].dims.length),_=D("position_ids",e[1].dataType,e[1].dims.length),T=D("cos_cache",e[2].dataType,e[2].dims.length),I=D("sin_cache",e[3].dataType,e[3].dims.length),k=Y("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:f.length},{name:"global_strides",type:"u32",length:m.length},{name:"input_output_strides",type:"u32",length:m.length}]),`
        ${x.declareVariables(b,_,T,I,k)}

        ${x.mainStart(jt)}
          let half_rotary_emb_dim = uniforms.${T.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${_.broadcastedIndicesToOffset("bsnh.xy",Y("",_.type.tensor,2))};
            let position_id =
                u32(${_.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${b.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} -
                ${b.getByOffset("j")} * ${I.get("position_id","bsnh[3]")};
            ${k.setByOffset("i","re")}
            let im = ${b.getByOffset("i")} * ${I.get("position_id","bsnh[3]")} +
                ${b.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${k.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${k.setByOffset("k",b.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:fe({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(M.size(f)/jt)},programUniforms:y})}},cp=(e,t)=>{pp(e.inputs,t),e.compute(Hr(e.inputs,t))}}),fp,mp,Ln,gp,yp,u0=W(()=>{"use strict";Te(),ee(),dn(),ip(),dp(),gt(),hp(),ae(),fp=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],n=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],d=r.dims[1],p=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],h=d,f=0,m=!i||i.dims.length===0,y=Math.floor(m?p/(t.numHeads+2*t.kvNumHeads):p/t.numHeads);m&&(p=y*t.numHeads);let $=a&&a.dims.length!==0,x=s&&s.dims.length!==0;if($&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===y)throw new Error("BSNH pastKey/pastValue is not supported");if($&&x){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');f=a.dims[2]}else if($||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');h=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');h=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');h=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}let _=0,T=!1,I=t.kvNumHeads?y*t.kvNumHeads:p;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(h!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=n.dims[2]}else{if(h!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');I=n.dims[1]*n.dims[3],T=!0}}let k=e.length>4?e[5]:void 0;if(k){if(k.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let C=k.dims.reduce((z,v)=>z*v,1);if(C!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${C}.`);for(let z=0;z<k.dims.length;z++)if(k.dims[z]!==1&&k.dims[z]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${z}] = ${k.dims[z]}.`)}return{batchSize:u,sequenceLength:d,pastSequenceLength:f,kvSequenceLength:h,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:p,vHiddenSize:I,headSize:y,vHeadSize:Math.floor(I/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:b}},mp=fe({perm:[0,2,1,3]}),Ln=(e,t,r)=>{let i=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),i=e.compute(qe(i,mp.perm),{inputs:[i],outputs:[-1]})[0]),i},gp=(e,t,r,i)=>{let n=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=p=>{let h=D("seq_lens",r.dataType,r.dims),f=D("total_seq_lens",i.dataType,i.dims),m=Y("pos_ids",n,s),y=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${p.registerUniforms(y).declareVariables(h,f,m)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${f.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${h.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${m.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${m.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${m.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},yp=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=fp(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,p=r.kvNumHeads?r.kvNumHeads:r.numHeads,h=fe({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,p*r.headSize,p*r.headSize]}),[f,m,y]=!n&&!a?e.compute(Un([i],h),{inputs:[i],outputs:[-1,-1,-1]}):[i,n,a],$,x;if(t.doRotary){let I=e.compute(gp(r.batchSize,r.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],k=e.inputs[7],C=e.inputs[8],z=fe({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),v=[f,I,k,C],B=[-1];$=e.compute(Hr(v,z),{inputs:v,outputs:B})[0],v.splice(0,1,m);let P=fe({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});x=e.compute(Hr(v,P),{inputs:v,outputs:B})[0]}let b=hr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?$:f,void 0,0),_=Ln(e,t.doRotary?x:m,r),T=Ln(e,y,r);or(e,b,_,T,void 0,void 0,s,o,void 0,r,u,d)}}),Wn,wp,_p,bp,l0=W(()=>{"use strict";ee(),ne(),gt(),ae(),Wn=(e,t,r,i,n,a,s,o)=>{let u=Ie(a),d=u===1?"f32":`vec${u}f`,p=u===1?"vec2f":`mat2x${u}f`,h=n*s,f=64;h===1&&(f=256);let m=[n,s,a/u],y=[n,s,2],$=["rank","type","type"],x=[];x.push(...J(m,y));let b=_=>{let T=D("x",t.dataType,3,u),I=D("scale",r.dataType,r.dims),k=D("bias",i.dataType,i.dims),C=Y("output",1,3,2),z=[T,I,k,C];return`
  var<workgroup> workgroup_shared : array<${p}, ${f}>;
  const workgroup_size = ${f}u;
  ${_.declareVariables(...z)}
  ${_.mainStart(f)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${T.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${p}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${mt("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${mt("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${f}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:y,dataType:1}],dispatchGroup:{x:h},programUniforms:x}),getShaderSource:b},{inputs:[t,r,i],outputs:[-1]})[0]},wp=(e,t,r)=>{let i=t[0].dims,n=i,a=2,s=i[0],o=i[1],u=M.sizeFromDimension(i,a),d=Ie(u),p=M.size(n)/d,h=Wn(e,t[0],t[1],t[2],s,u,o,r.epsilon),f=[s,o,u/d],m=[s,o],y=["type","none"],$=x=>{let b=D("x",t[0].dataType,f.length,d),_=D("scale_shift",1,m.length,2),T=Y("output",t[0].dataType,f.length,d),I=[b,_,T];return`
  ${x.registerUniform("output_size","u32").declareVariables(...I)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${_.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...J(f,m,f)]}),getShaderSource:$},{inputs:[t[0],h]})},_p=(e,t,r)=>{let i=t[0].dims,n=i,a=i[0],s=i[i.length-1],o=M.sizeFromDimension(i,1)/s,u=Ie(s),d=M.size(n)/u,p=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],h=["type","type"],f=!1,m=[0,i.length-1];for(let b=0;b<i.length-2;b++)f=f||i[b+1]!==1,m.push(b+1);f=f&&i[i.length-1]!==1;let y=f?e.compute(qe(e.inputs[0],m),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(b,_)=>i[m[_]])),$=Wn(e,y,t[1],t[2],a,o,s,r.epsilon),x=b=>{let _=ze(t[0].dataType),T=u===1?"vec2f":`mat${u}x2f`,I=z=>{let v=z===0?"x":"y",B=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${_}(${B}(scale.${v}))`;case 2:return`vec2<${_}>(${B}(scale[0].${v}, scale[1].${v}))`;case 4:return`vec4<${_}>(${B}(scale[0].${v}, scale[1].${v}, scale[2].${v}, scale[3].${v}))`;default:throw new Error(`Not supported compoents ${u}`)}},k=D("input",t[0].dataType,t[0].dims,u),C=Y("output",t[0].dataType,n,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${k.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${C.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${b.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${I(0)}, ${I(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:x},{inputs:[t[0],$]})},bp=(e,t)=>{t.format==="NHWC"?_p(e,e.inputs,t):wp(e,e.inputs,t)}}),$p,vp,xp,d0=W(()=>{"use strict";ee(),ne(),ae(),$p=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},vp=(e,t,r)=>{let i=t.simplified,n=e[0].dims,a=e[1],s=!i&&e[2],o=n,u=M.normalizeAxis(t.axis,n.length),d=M.sizeToDimension(n,u),p=M.sizeFromDimension(n,u),h=M.size(a.dims),f=s?M.size(s.dims):0;if(h!==p||s&&f!==p)throw new Error(`Size of X.shape()[axis:] == ${p}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${h} and bias size of ${f}`);let m=[];for(let k=0;k<n.length;++k)k<u?m.push(n[k]):m.push(1);let y=Ie(p),$=["type","type"],x=[{type:12,data:d},{type:1,data:p},{type:12,data:Math.floor(p/y)},{type:1,data:t.epsilon}];s&&$.push("type");let b=r>1,_=r>2,T=k=>{let C=ze(e[0].dataType),z=[D("x",e[0].dataType,e[0].dims,y),D("scale",a.dataType,a.dims,y)];s&&z.push(D("bias",s.dataType,s.dims,y)),z.push(Y("output",e[0].dataType,o,y)),b&&z.push(Y("mean_data_output",1,m)),_&&z.push(Y("inv_std_output",1,m));let v=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${k.registerUniforms(v).declareVariables(...z)}
  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${rn("f32",y)};
    var mean_square_vector = ${rn("f32",y)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Kt(C,y,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${mt("mean_vector",y)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${mt("mean_square_vector",y)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Kt(C,y,"x[j + offset]")};
      let f32scale = ${Kt(C,y,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Kt(C,y,"bias[j]")}`:""}
      );
    }

    ${b?"mean_data_output[global_idx] = mean":""};
    ${_?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},I=[{dims:o,dataType:e[0].dataType}];return b&&I.push({dims:m,dataType:1}),_&&I.push({dims:m,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${y};${r};${i}`,inputDependencies:$},getRunData:()=>({outputs:I,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:x}),getShaderSource:T}},xp=(e,t)=>{$p(e.inputs),e.compute(vp(e.inputs,t,e.outputCount))}}),Sp,Tp,p0=W(()=>{"use strict";ne(),wn(),vn(),Sp=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Tp=e=>{Sp(e.inputs);let t=Ht.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(yn(e.inputs,{activation:""},t));else{let n=t[t.length-2],a=M.size(e.inputs[0].dims.slice(0,-2)),s=M.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&n===1&&s===1){let o=e.inputs[0].reshape([1,a,i]),u=e.inputs[1].reshape([1,i,r]),d=[1,a,r],p=[o,u];e.compute(Wr(p,{activation:""},t,d),{inputs:p})}else e.compute(Wr(e.inputs,{activation:""},t))}}}),Ip,kp,Ep,Cp,zp,c0=W(()=>{"use strict";ee(),ne(),Te(),ae(),Ip=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!M.areEqual(s.dims,[t.n,n,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(M.size(o)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,d=t.n*(t.bits===8?n:Math.floor((n*t.bits+7)/8));if(M.size(u)!==d)throw new Error("zeroPoints input size error.")}},kp=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],a=t.k,s=t.n,o=r.slice(0,i-2),u=M.size(o),d=e[1].dims[2]/4,p=e[0].dataType,h=Ie(t.k),f=Ie(d),m=Ie(s),y=o.concat([n,s]),$=n>1&&s/m%2===0?2:1,x=M.size(y)/m/$,b=64,_=[],T=[u,n,a/h],I=M.convertShape(e[1].dims).slice();I.splice(-1,1,d/f),_.push(...J(T)),_.push(...J(I)),_.push(...J(e[2].dims)),e.length===4&&_.push(...J(M.convertShape(e[3].dims)));let k=[u,n,s/m];_.push(...J(k));let C=z=>{let v=T.length,B=D("a",e[0].dataType,v,h),P=D("b",12,I.length,f),F=D("scales",e[2].dataType,e[2].dims.length),G=[B,P,F],q=e.length===4?D("zero_points",12,e[3].dims.length):void 0;q&&G.push(q);let A=k.length,N=Y("output",e[0].dataType,A,m),X=ze(e[0].dataType),U=(()=>{switch(h){case 1:return`array<${X}, 8>`;case 2:return`mat4x2<${X}>`;case 4:return`mat2x4<${X}>`;default:throw new Error(`${h}-component is not supported.`)}})(),ie=Math.floor(32/t.bits),re=Math.floor(ie/8),te=()=>{let K="";for(let j=0;j<re;j++){let ve=j*t.bits*4,Be=ve+t.bits;K+=`
          // reuse a data (pass ${j})
            var input_offset${j>0?j:""} = ${j===0?B.indicesToOffset(`${B.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${j>0?j:""}: ${U};
            for (var j${j>0?j:""}: u32 = 0; j${j>0?j:""} < ${8/h}; j${j>0?j:""}++) {
              a_data${j>0?j:""}[j${j>0?j:""}] = ${B.getByOffset(`input_offset${j>0?j:""}`)};
              input_offset${j>0?j:""}++;
            }
          `;for(let ke=0;ke<m*$;ke++)K+=`
            b_value = ${f===1?`b${ke}_data`:`b${ke}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${j*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${ve}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${Be}u) & b_mask);`}
            b_quantized_values = ${U}(${Array.from({length:4},(_e,Se)=>`${X}(b_value_lower[${Se}]), ${X}(b_value_upper[${Se}])`).join(", ")});
            b_dequantized_values = ${h===1?`${U}(${Array.from({length:8},(_e,Se)=>`(b_quantized_values[${Se}] - ${q?`zero_point${ke}`:"zero_point"}) * scale${ke}`).join(", ")});`:`(b_quantized_values - ${U}(${Array(8).fill(`${q?`zero_point${ke}`:"zero_point"}`).join(",")})) * scale${ke};`};
            workgroup_shared[local_id.x * ${$} + ${Math.floor(ke/m)}]${m>1?`[${ke%m}]`:""} += ${Array.from({length:8/h},(_e,Se)=>`${h===1?`a_data${j>0?j:""}[${Se}] * b_dequantized_values[${Se}]`:`dot(a_data${j>0?j:""}[${Se}], b_dequantized_values[${Se}])`}`).join(" + ")};
          `}return K},L=()=>{let K=`
            var col_index = col * ${m};
            ${q?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${X}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let j=0;j<m*$;j++)K+=`
            let scale${j} = ${F.getByOffset("col_index * nBlocksPerCol + block")};
            ${q?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${j} = ${X}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return K},H=()=>{let K=`col_index = col * ${m};`;for(let j=0;j<m*$;j++)K+=`
            let b${j}_data = ${P.getByIndices(`${P.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return K+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${U};
            var b_dequantized_values: ${U};`,K};return`
        var<workgroup> workgroup_shared: array<${N.type.value}, ${$*b}>;
        ${z.declareVariables(...G,N)}
        ${z.mainStart([b,1,1])}
          let output_indices = ${N.offsetToIndices(`(global_idx / ${b}) * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${b}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/h};
            ${L()}
            for (var word: u32 = 0; word < ${d}; word += ${f}) {
              ${H()}
              for (var i: u32 = 0; i < ${f}; i++) {
                ${te()}
                word_offset += ${ie/h};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${$}) {
            var output_value: ${N.type.value} = ${N.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${b}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${$};
            }
            ${N.setByIndices(`${N.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${h};${f};${m};${$};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:p}],dispatchGroup:{x},programUniforms:_}),getShaderSource:C}},Ep=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],a=t.k,s=t.n,o=r.slice(0,i-2),u=M.size(o),d=e[1].dims[2]/4,p=e[0].dataType,h=Ie(t.k),f=Ie(d),m=o.concat([n,s]),y=128,$=s%8===0?8:s%4===0?4:1,x=y/$,b=Math.floor(32/t.bits),_=x*f*b,T=_/h,I=_/t.blockSize,k=M.size(m)/$,C=[],z=[u,n,a/h],v=M.convertShape(e[1].dims).slice();v.splice(-1,1,d/f),C.push(...J(z)),C.push(...J(v)),C.push(...J(e[2].dims)),e.length===4&&C.push(...J(M.convertShape(e[3].dims)));let B=[u,n,s];C.push(...J(B));let P=F=>{let G=z.length,q=D("a",e[0].dataType,G,h),A=D("b",12,v.length,f),N=D("scales",e[2].dataType,e[2].dims.length),X=[q,A,N],U=e.length===4?D("zero_points",12,e[3].dims.length):void 0;U&&X.push(U);let ie=B.length,re=Y("output",e[0].dataType,ie),te=ze(e[0].dataType),L=()=>{switch(h){case 1:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${te}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${te}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${h}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${q.type.value}, ${T}>;
        var<workgroup> inter_results: array<array<${re.type.value}, ${x}>, ${$}>;
        ${F.declareVariables(...X,re)}
        ${F.mainStart([x,$,1])}
          let output_indices = ${re.offsetToIndices(`workgroup_index * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${I} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${T};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${T}; a_offset += ${y})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${q.getByIndices(`${q.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${q.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${I} + local_id.x;
            ${U?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${U.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${te}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${te}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${N.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${A.getByIndices(`${A.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/h};
            for (var i: u32 = 0; i < ${f}; i++) {
              let b_value = ${f===1?"b_data":"b_data[i]"};
              ${(()=>{let H=Math.floor(b/8),K="";for(let j=0;j<H;j++){let ve=j*t.bits*4,Be=ve+t.bits;K+=`
              ${L()}
              {${t.bits===2?`
                let half_word = b_value >> ${j*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${ve}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${Be}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${te}>(${Array.from({length:4},(ke,_e)=>`${te}(b_value_lower[${_e}]), ${te}(b_value_upper[${_e}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${te}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(ke,_e)=>`${`dot(a_data${_e}, b_dequantized_values[${_e}])`}`).join(" + ")};
              }
              word_offset += ${8/h};`}return K})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${$}) {
            var output_value: ${re.type.value} = ${re.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${re.setByIndices(`${re.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${h};${f};${x};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:p}],dispatchGroup:{x:k},programUniforms:C}),getShaderSource:P}},Cp=(e,t)=>{Ip(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Ep(e.inputs,t)):e.compute(kp(e.inputs,t))},zp=e=>fe(e)}),Ap,Op,Mp,Bp,Rp,Dp,Np,Pp,Up,h0=W(()=>{"use strict";ee(),ne(),ae(),Ap=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Op=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
            k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Q("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${Q("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},Mp=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Q("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Q("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Q("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Bp=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Q("uniforms.x_shape",n,t)})) {
                  k = i32(${Q("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${Q("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Rp=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Q("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${Q("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${Q("uniforms.x_shape",n,t)})) {
                  k -= i32(${Q("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${Q("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Dp=(e,t,r)=>{switch(r.mode){case 0:return Op(e,t,r.pads.length);case 1:return Mp(e,t,r.pads.length);case 2:return Bp(e,t,r.pads.length);case 3:return Rp(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Np=(e,t)=>{let r=M.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,n=M.size(r),a=[{type:12,data:n},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...J(e[0].dims,r));let o=["rank"],u=d=>{let p=Y("output",e[0].dataType,r.length),h=D("x",e[0].dataType,i.length),f=h.type.value,m=Dp(p,i.length,t),y=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&y.push({name:"constant_value",type:s?f:"f32"}),`
            ${d.registerUniforms(y).declareVariables(h,p)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${p.offsetToIndices("global_idx")};

            var value = ${f}(0);
            ${m}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(M.size(r)/64)},programUniforms:a}),getShaderSource:u}},Pp=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,a=new Int32Array(2*n).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+n]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:i,pads:s}}else return t},Up=(e,t)=>{Ap(e.inputs);let r=Pp(e.inputs,t);e.compute(Np(e.inputs,r),{inputs:[0]})}}),fr,qn,Vn,Gn,Fn,Lp,Wp,Hn,jn,qp,Vp,Kn,Gp,Fp,Zn,Hp,jp,Kp,Zp,f0=W(()=>{"use strict";Le(),ee(),ne(),ae(),fr=e=>{if(me.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},qn=(e,t,r)=>{let i=t.format==="NHWC",n=e.dims.slice();i&&n.splice(1,0,n.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],d=t.pads.slice();Br.adjustPoolAttributes(r,n,s,o,u,d);let p=Br.computePoolOutputShape(r,n,o,u,s,d,t.autoPad,t.ceilMode),h=Object.assign({},t);a?Object.assign(h,{kernelShape:s,strides:o,pads:d,dilations:u,cacheKey:t.cacheKey}):Object.assign(h,{kernelShape:s,strides:o,pads:d,cacheKey:t.cacheKey});let f=p.slice();return f.push(f.splice(1,1)[0]),[h,i?f:p]},Vn=(e,t)=>{let r=t.format==="NHWC",i=M.size(e),n=M.size(t.kernelShape),a=[{type:12,data:i},{type:12,data:n}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],p=t.pads[t.pads.length-1],h=!!(d+p);a.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:p}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let f=!1;if(t.kernelShape.length===2){let m=t.kernelShape[t.kernelShape.length-2],y=t.strides[t.strides.length-2],$=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];f=!!($+x),a.push({type:12,data:m},{type:12,data:y},{type:12,data:$},{type:12,data:x}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,h,f]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=M.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((d,p)=>d+p);return[a,s,!!u,!1,!1]}},Gn=(e,t,r,i,n,a,s,o,u,d,p,h)=>{let f=n.format==="NHWC",m=t.type.value,y=Y("output",t.type.tensor,i);if(n.kernelShape.length<=2){let $="",x="",b="",_=r-(f?2:1);if(p?$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${_}] < 0 || xIndices[${_}]
                      >= uniforms.x_shape[${_}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,n.kernelShape.length===2){let T=r-(f?3:2);h?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${T}] < 0 || xIndices[${T}] >= uniforms.x_shape[${T}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                `,b=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var value = ${m}(${o});
              var pad = 0;
              ${x}
              ${$}
              ${b}
              ${s}

              output[global_idx] = value;
            }`}else{if(f)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let $=n.kernelShape.length,x=n.pads.length,b="";return d?b=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:b=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(u).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var offsets: array<u32, ${$}>;

              var value = ${m}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${$-1}u; j++) {
                  offsets[j] = offset / ${Q("uniforms.kernelStrides","j",$)};
                  offset -= offsets[j] * ${Q("uniforms.kernelStrides","j",$)};
                }
                offsets[${$-1}] = offset;

                isPad = false;
                for (var j = ${r-$}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Q("uniforms.strides",`j - ${r-$}u`,$)}
                    + offsets[j - ${r-$}u] - ${Q("uniforms.pads","j - 2u",x)};
                  ${b}
              }
              ${s}

              output[global_idx] = value;
            }`}},Fn=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Lp=e=>`${Fn(e)};${e.countIncludePad}`,Wp=e=>`${Fn(e)};${e.storageOrder};${e.dilations}`,Hn=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),jn=(e,t,r,i)=>{let[n,a]=qn(t,i,r),s=D("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",d="";n.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[p,h,f,m,y]=Vn(a,n);p.push(...J(t.dims,a));let $=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${f};${m};${y}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(M.size(a)/64)},programUniforms:p}),getShaderSource:x=>Gn(x,s,t.dims.length,a.length,n,u,d,0,h,f,m,y)}},qp=e=>{let t=e.count_include_pad!==0,r=Hn(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Lp(i)}},Vp=(e,t)=>{fr(e.inputs),e.compute(jn("AveragePool",e.inputs[0],!1,t))},Kn={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Gp=e=>{let t=e.format;return{format:t,...Kn,cacheKey:t}},Fp=(e,t)=>{fr(e.inputs),e.compute(jn("GlobalAveragePool",e.inputs[0],!0,t))},Zn=(e,t,r,i)=>{let[n,a]=qn(t,i,r),s=`
      value = max(x_val, value);
    `,o="",u=D("x",t.dataType,t.dims.length),d=["rank"],[p,h,f,m,y]=Vn(a,n);return p.push(...J(t.dims,a)),{name:e,shaderCache:{hint:`${i.cacheKey};${f};${m};${y}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(M.size(a)/64)},programUniforms:p}),getShaderSource:$=>Gn($,u,t.dims.length,a.length,n,s,o,t.dataType===10?-65504:-1e5,h,f,m,y)}},Hp=(e,t)=>{fr(e.inputs),e.compute(Zn("MaxPool",e.inputs[0],!1,t))},jp=e=>{let t=e.storage_order,r=e.dilations,i=Hn(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let n={storageOrder:t,dilations:r,...i,cacheKey:""};return{...n,cacheKey:Wp(n)}},Kp=e=>{let t=e.format;return{format:t,...Kn,cacheKey:t}},Zp=(e,t)=>{fr(e.inputs),e.compute(Zn("GlobalMaxPool",e.inputs[0],!0,t))}}),Xp,Yp,Qp,Jp,m0=W(()=>{"use strict";ee(),ne(),Te(),ae(),Xp=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,a)=>a===t.axis||n===e[0].dims[a]).reduce((n,a)=>n&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Yp=(e,t)=>{let r=M.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,n=i===3,a=e[0].dims,s=e[1].dataType,o=M.size(a),u=i===3||i===2,d=u?[Math.ceil(M.size(e[0].dims)/4)]:e[0].dims,p=e[1].dims,h=e.length>2?e[2]:void 0,f=h?u?[Math.ceil(M.size(h.dims)/4)]:h.dims:void 0,m=p.length===0||p.length===1&&p[0]===1,y=m===!1&&p.length===1,$=Ie(o),x=m&&(!u||$===4),b=x?$:1,_=x&&!u?$:1,T=D("input",u?12:i,d.length,_),I=D("scale",s,p.length),k=h?D("zero_point",u?12:i,f.length):void 0,C=Y("output",s,a.length,b),z=[T,I];k&&z.push(k);let v=[d,p];h&&v.push(f);let B=[{type:12,data:o/b},{type:12,data:r},{type:12,data:t.blockSize},...J(...v,a)],P=F=>{let G=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${F.registerUniforms(G).declareVariables(...z,C)}
      ${F.mainStart()}
          ${F.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${C.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${b===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

          // Set scale input
          ${m?`let scale_value= ${I.getByOffset("0")}`:y?`
            let scale_index = ${C.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${I.getByOffset("scale_index")};`:`
            var scale_indices: ${I.type.indices} = output_indices;
            let index = ${I.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${I.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${I.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${k?m?u?`
                let zero_point_input = ${k.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${k.getByOffset("0")}`:y?u?`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${k.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${k.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${I.indicesToOffset("scale_indices")};
                let zero_point_input = ${k.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${k.getByIndices("scale_indices")};`:`let zero_point_value = ${u?n?"i32":"u32":T.type.value}(0);`};
      // Compute and write output
      ${C.setByOffset("global_idx",`${C.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:k?["rank","rank","rank"]:["rank","rank"]},getShaderSource:P,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/b/64),y:1,z:1},programUniforms:B})}},Qp=(e,t)=>{Xp(e.inputs,t),e.compute(Yp(e.inputs,t))},Jp=e=>fe({axis:e.axis,blockSize:e.blockSize})}),ec,tc,rc,g0=W(()=>{"use strict";Le(),ee(),ae(),ec=(e,t,r)=>{let i=e===t,n=e<t&&r<0,a=e>t&&r>0;if(i||n||a)throw new Error("Range these inputs' contents are invalid.")},tc=(e,t,r,i)=>{let n=Math.abs(Math.ceil((t-e)/r)),a=[n],s=n,o=[{type:12,data:s},{type:i,data:e},{type:i,data:r},...J(a)],u=d=>{let p=Y("output",i,a.length),h=p.type.value,f=[{name:"outputSize",type:"u32"},{name:"start",type:h},{name:"delta",type:h}];return`
        ${d.registerUniforms(f).declareVariables(p)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${h}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},rc=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),me.webgpu.validateInputContent&&ec(t,r,i),e.compute(tc(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),ic,nc,ac,sc,y0=W(()=>{"use strict";ee(),ne(),Te(),ae(),ic=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${n}bitcast<${i}>(oldValue) + (${r})${a}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${n}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${n}min(bitcast<${i}>(oldValue), (${r}))${a}`;case"mul":return`${n}(bitcast<${i}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},nc=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r,a=1,s=Math.ceil(M.sizeToDimension(i,i.length-1)/a),o=i[i.length-1],u=M.sizeFromDimension(r,o),d=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...J(e[1].dims,e[2].dims,n)],p=h=>{let f=D("indices",e[1].dataType,e[1].dims.length),m=D("updates",e[2].dataType,e[2].dims.length,a),y=t.reduction!=="none"&&t.reduction!==""?no("output",e[0].dataType,n.length):Y("output",e[0].dataType,n.length,a);return`
      ${h.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(f,m,y)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${ic(t.reduction,"output[data_offset + i]","value",y.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:p}},ac=e=>fe({reduction:e.reduction}),sc=(e,t)=>{e.compute(nc(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),oc,uc,lc,Xn,dc,pc,cc,hc,fc,mc,gc,yc,Yn,wc,_c,bc,$c,vc,xc,Sc,w0=W(()=>{"use strict";ee(),ne(),Te(),ae(),oc=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},uc=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((n,a)=>i[n]=e[a]),i},lc=(e,t,r,i,n,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(p=>a.push(p));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(p=>i.push(p)),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");oc(i,t),t.axes.length>0&&uc(i,t.axes,d).forEach((p,h)=>i[h]=p)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(p=>n.push(Number(p))),n.length!==0&&n.length!==d&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof n<"u"&&i.length>0&&n.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},Xn=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,dc=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Xn("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Xn("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",pc=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",cc=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?i:e.slice();return t.length>0?(t.forEach((a,s)=>{i[a]=n[s],i[s+r]=n[t.length+s]}),i):n},hc=(e,t,r,i)=>{let n=[];if(r.length>0)if(i.length>0){if(e.forEach(a=>n.push(a)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((a,s)=>n[a]=r[s])}else r.forEach(a=>n.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((a,s)=>Math.round(a*t[s]))}return n},fc=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=i),r.axes.forEach(a=>n[a]=Math.round(e[a]*t[a]))):(t.fill(i,0,t.length),n.forEach((a,s)=>n[s]=Math.round(a*t[s]))),n},mc=(e,t,r,i,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Q("uniforms.scales","i",i)};
        var roi_low = ${Q("uniforms.roi","i",n)};
        var roi_hi = ${Q("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Q("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,gc=(e,t,r,i,n,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Q("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Q("uniforms.roi","i",a)};
          var roi_hi = ${Q("uniforms.roi",`i + ${r.length}`,a)};
          var input_shape_i = ${Q("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,yc=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Q("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Yn=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",wc=(e,t,r,i,n)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Yn(e,u,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${s}];
      var col:${d} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},_c=(e,t,r,i,n,a,s,o,u,d)=>{let p=r.length===2,h=!0,[f,m]=p?[0,1]:h?[2,3]:[1,2],y=e.type.value,$=x=>{let b=x===f?"row":"col";return`
      fn ${b}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",x)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[x]},
        ${i[x]}, ${r[x]}, ${a[x]}, ${a[x]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[x]} - 1))) {
          return ${u};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${b}: ${y} = originalIdx + ${y}(i);
          if (${b} < 0 || ${b} >= ${r[x]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${b} = max(0, min(${b}, ${r[x]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",x,`u32(${b})`)};
          data[i + 1] = ${x===f?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${$(f)};
    ${$(m)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${y} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},bc=(e,t,r,i,n)=>{let[a,s,o,u,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Yn(e,d,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${p} = originalIndices[${s}];
      var height:${p} = originalIndices[${o}];
      var width:${p} = originalIndices[${u}];
      ${i?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${p} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${p} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${p} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${p} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${p} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${p} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${p} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${p} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${p} = abs(depth - ${p}(depth1));
      var dx2: ${p} = abs(${p}(depth2) - depth);
      var dy1: ${p} = abs(height - ${p}(height1));
      var dy2: ${p} = abs(${p}(height2) - height);
      var dz1: ${p} = abs(width - ${p}(width1));
      var dz2: ${p} = abs(${p}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},$c=(e,t,r,i,n,a)=>{let s=e.dims,o=cc(a,t.axes,s.length),u=hc(s,i,n,t.axes),d=i.slice();i.length===0&&(d=s.map((_,T)=>_===0?1:u[T]/_),t.keepAspectRatioPolicy!=="stretch"&&(u=fc(s,d,t)));let p=Y("output",e.dataType,u.length),h=D("input",e.dataType,s.length),f=M.size(u),m=s.length===u.length&&s.every((_,T)=>_===u[T]),y=t.coordinateTransformMode==="tf_crop_and_resize",$=t.extrapolationValue,x=h.type.value,b=_=>`
      ${m?"":`
      ${dc(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${yc(h,s)};
              ${pc(t.nearestMode,r,x)};
              ${gc(h,p,s,u,d.length,o.length,y)};
              `;case"linear":return`
              ${mc(p,s,u,d.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${wc(h,p,s,y,$)}`;if(s.length===3||s.length===5)return`${bc(h,p,s,y,$)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${_c(h,p,s,u,d,o,t.cubicCoeffA,y,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${_.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(h,p)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${m?"output[global_idx] = input[global_idx];":`
        let output_indices = ${p.offsetToIndices("global_idx")};
        var input_indices: ${h.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${h.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${n.length>0?n:""}|${o.length>0?o:""}|${m}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},{type:1,data:d},{type:1,data:o},...J(s,u)]})}},vc=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},xc=(e,t)=>{let r=[],i=[],n=[],a=vc(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");lc(e.inputs,t,a,r,i,n),e.compute($c(e.inputs[0],t,a,r,i,n),{inputs:[0]})},Sc=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,n=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return fe({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:n,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),Tc,Ic,kc,_0=W(()=>{"use strict";ee(),ne(),ae(),Tc=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},Ic=(e,t,r,i)=>{let n=t.simplified,a=e[0].dims,s=M.size(a),o=a,u=s,d=a.slice(-1)[0],p=i?a.slice(0,-1).concat(1):[],h=!n&&e.length>3,f=e.length>4,m=i&&r>1,y=i&&r>2,$=r>3,x=64,b=Ie(d),_=[{type:12,data:u},{type:12,data:b},{type:12,data:d},{type:1,data:t.epsilon}],T=k=>{let C=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[D("x",e[0].dataType,e[0].dims,b),D("skip",e[1].dataType,e[1].dims,b),D("gamma",e[2].dataType,e[2].dims,b)];h&&z.push(D("beta",e[3].dataType,e[3].dims,b)),f&&z.push(D("bias",e[4].dataType,e[4].dims,b)),z.push(Y("output",e[0].dataType,o,b)),m&&z.push(Y("mean_output",1,p)),y&&z.push(Y("inv_std_output",1,p)),$&&z.push(Y("input_skip_bias_sum",e[0].dataType,o,b));let v=ze(e[0].dataType),B=ze(1,b);return`

      ${k.registerUniforms(C).declareVariables(...z)}
      var<workgroup> sum_shared : array<${B}, ${x}>;
      var<workgroup> sum_squared_shared : array<${B}, ${x}>;

      ${k.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${f?"bias[offset1d + i]":v+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${$?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Kt(v,b,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${mt("sum",b)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${mt("square_sum",b)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${m?"mean_output[global_idx] = mean;":""}
        ${y?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${v}(mean)`}) *
            ${v}(inv_std_dev) * gamma[offset1d + i]
            ${h?"+ beta[offset1d + i]":""};
        }
      }`},I=[{dims:o,dataType:e[0].dataType}];return r>1&&I.push({dims:p,dataType:1}),r>2&&I.push({dims:p,dataType:1}),r>3&&I.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${b};${m};${y};${$}`,inputDependencies:e.map((k,C)=>"type")},getShaderSource:T,getRunData:()=>({outputs:I,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:_})}},kc=(e,t)=>{Tc(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Ic(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Ec,mr,Cc,Qn,zc,Ac,Oc,Mc,b0=W(()=>{"use strict";ee(),ne(),Te(),ae(),Ec=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},mr=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Cc=(e,t)=>{if(e.length>1){let r=mr(e,1),i=mr(e,2),n=mr(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),fe({starts:r,ends:i,axes:n})}else return t},Qn=(e,t,r,i,n)=>{let a=e;return e<0&&(a+=r[i[t]]),n[t]<0?Math.max(0,Math.min(a,r[i[t]]-1)):Math.max(0,Math.min(a,r[i[t]]))},zc=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${Q("uniforms.input_shape","i",r.length)};
            let steps_i = ${Q("uniforms.steps","i",r.length)};
            let signs_i = ${Q("uniforms.signs","i",r.length)};
            let starts_i = ${Q("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Ac=(e,t)=>{let r=e[0].dims,i=M.size(r),n=t.axes.length>0?M.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=mr(e,4);a.forEach(b=>b!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(n.length).fill(1));let s=t.starts.map((b,_)=>Qn(b,_,r,n,a)),o=t.ends.map((b,_)=>Qn(b,_,r,n,a));if(n.length!==s.length||n.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let b=0;b<r.length;++b)n.includes(b)||(s.splice(b,0,0),o.splice(b,0,r[b]),a.splice(b,0,1));let u=a.map(b=>Math.sign(b));a.forEach((b,_,T)=>{if(b<0){let I=(o[_]-s[_])/b,k=s[_],C=k+I*a[_];s[_]=C,o[_]=k,T[_]=-b}});let d=r.slice(0);n.forEach((b,_)=>{d[b]=Math.ceil((o[b]-s[b])/a[b])});let p={dims:d,dataType:e[0].dataType},h=Y("output",e[0].dataType,d.length),f=D("input",e[0].dataType,e[0].dims.length),m=M.size(d),y=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],$=[{type:12,data:m},{type:12,data:s},{type:6,data:u},{type:12,data:a},...J(e[0].dims,d)],x=b=>`
      ${b.registerUniforms(y).declareVariables(f,h)}
        ${zc(f,h,r)}
        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${h.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${h.setByOffset("global_idx",f.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[p],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:$})}},Oc=(e,t)=>{Ec(e.inputs,t);let r=Cc(e.inputs,t);e.compute(Ac(e.inputs,r),{inputs:[0]})},Mc=e=>{let t=e.starts,r=e.ends,i=e.axes;return fe({starts:t,ends:r,axes:i})}}),Bc,Rc,Dc,Nc,$0=W(()=>{"use strict";ee(),ne(),Te(),gt(),ae(),Bc=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Rc=(e,t)=>{let r=e.inputs[0],i=r.dims,n=M.size(i),a=i.length,s=M.normalizeAxis(t.axis,a),o=s<i.length-1,u,d=[];o?(d=Array.from({length:a},(z,v)=>v),d[s]=a-1,d[a-1]=s,u=e.compute(qe(r,d),{inputs:[r],outputs:[-1]})[0]):u=r;let p=u.dims,h=p[a-1],f=n/h,m=Ie(h),y=h/m,$=64;f===1&&($=256);let x=(z,v)=>v===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:v===2?`max(${z}.x, ${z}.y)`:v===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,b=D("x",u.dataType,u.dims,m),_=Y("result",u.dataType,u.dims,m),T=b.type.value,I=ze(u.dataType)==="f32"?`var threadMax = ${T}(-3.4028234663852886e+38f);`:`var threadMax = ${T}(-65504.0h);`,k=z=>`
      var<workgroup> rowMaxShared : ${T};
      var<workgroup> rowSumShared : ${T};
      var<workgroup> threadShared : array<${T}, ${$}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${T} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${T}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${z.registerUniform("packedCols","i32").declareVariables(b,_)}
      ${z.mainStart($)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${$};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${I}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${T}(${x("threadShared[0]",m)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${T}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${T}(${mt("threadShared[0]",m)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${T}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,C=e.compute({name:"Softmax",shaderCache:{hint:`${m};${$}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:p,dataType:u.dataType}],dispatchGroup:{x:f},programUniforms:[{type:6,data:y}]}),getShaderSource:k},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(qe(C,d),{inputs:[C]})},Dc=(e,t)=>{Bc(e.inputs),Rc(e,t)},Nc=e=>fe({axis:e.axis})}),Jn,Pc,Uc,Lc,Wc,v0=W(()=>{"use strict";ee(),ne(),ae(),Jn=e=>Array.from(e.getBigInt64Array(),Number),Pc=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Jn(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Uc=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},Lc=(e,t)=>{let r=e[0].dims,i=t??Jn(e[1]),n=Uc(r,i),a=M.size(n),s=e[0].dataType,o=D("input",s,r.length),u=Y("output",s,n.length),d=p=>`
      const inputShape = ${o.indices(...r)};
      ${p.registerUniform("output_size","u32").declareVariables(o,u)}
      ${p.mainStart()}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...J(e[0].dims,n)]}),getShaderSource:d}},Wc=e=>{Pc(e.inputs),e.compute(Lc(e.inputs),{inputs:[0]})}}),qc,Vc,Gc,x0=W(()=>{"use strict";ee(),ne(),ae(),qc=(e,t,r,i,n)=>{let a=Y("output_data",n,r.length,4),s=D("a_data",t[1].dataType,t[1].dims.length,4),o=D("b_data",t[2].dataType,t[2].dims.length,4),u=D("c_data",t[0].dataType,t[0].dims.length,4),d,p=(h,f,m)=>`select(${f}, ${h}, ${m})`;if(!i)d=a.setByOffset("global_idx",p(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let h=(f,m,y="")=>{let $=`a_data[index_a${m}][component_a${m}]`,x=`b_data[index_b${m}][component_b${m}]`,b=`bool(c_data[index_c${m}] & (0xffu << (component_c${m} * 8)))`;return`
            let output_indices${m} = ${a.offsetToIndices(`global_idx * 4u + ${m}u`)};
            let offset_a${m} = ${s.broadcastedIndicesToOffset(`output_indices${m}`,a)};
            let offset_b${m} = ${o.broadcastedIndicesToOffset(`output_indices${m}`,a)};
            let offset_c${m} = ${u.broadcastedIndicesToOffset(`output_indices${m}`,a)};
            let index_a${m} = offset_a${m} / 4u;
            let index_b${m} = offset_b${m} / 4u;
            let index_c${m} = offset_c${m} / 4u;
            let component_a${m} = offset_a${m} % 4u;
            let component_b${m} = offset_b${m} % 4u;
            let component_c${m} = offset_c${m} % 4u;
            ${f}[${m}] = ${y}(${p($,x,b)});
          `};n===9?d=`
            var data = vec4<u32>(0);
            ${h("data",0,"u32")}
            ${h("data",1,"u32")}
            ${h("data",2,"u32")}
            ${h("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${h("output_data[global_idx]",0)}
            ${h("output_data[global_idx]",1)}
            ${h("output_data[global_idx]",2)}
            ${h("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},Vc=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,n=e[1].dataType,a=!(M.areEqual(t,r)&&M.areEqual(r,i)),s=t,o=M.size(t);if(a){let d=Ht.calcShape(Ht.calcShape(t,r,!1),i,!1);if(!d)throw new Error("Can't perform where op on the given tensors");s=d,o=M.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>qc(d,e,s,a,n),getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...J(i,t,r,s)]})}},Gc=e=>{e.compute(Vc(e.inputs))}}),Fc,S0=W(()=>{"use strict";Ng(),dn(),Pg(),Ug(),Lg(),Wg(),qg(),jg(),Zg(),Xg(),Yg(),Qg(),Jg(),e0(),t0(),r0(),i0(),n0(),a0(),s0(),o0(),u0(),l0(),d0(),p0(),c0(),ip(),h0(),f0(),m0(),g0(),y0(),on(),w0(),hp(),_0(),b0(),$0(),dp(),v0(),gt(),fn(),x0(),Fc=new Map([["Abs",[wu]],["Acos",[_u]],["Acosh",[bu]],["Add",[ul]],["ArgMax",[iu,ln]],["ArgMin",[ru,ln]],["Asin",[$u]],["Asinh",[vu]],["Atan",[xu]],["Atanh",[Su]],["Attention",[lu]],["AveragePool",[Vp,qp]],["BatchNormalization",[hu]],["BiasAdd",[gu]],["BiasSplitGelu",[al]],["Cast",[Iu,Tu]],["Ceil",[Cu]],["Clip",[Eu]],["Concat",[bl,$l]],["Conv",[kn,Tn]],["ConvTranspose",[Kl,Fl]],["Cos",[zu]],["Cosh",[Au]],["CumSum",[Xl,Yl]],["DepthToSpace",[td,rd]],["DequantizeLinear",[Qp,Jp]],["DFT",[ld,dd]],["Div",[ll]],["Einsum",[gd,yd]],["Elu",[Ou,ur]],["Equal",[dl]],["Erf",[Mu]],["Exp",[Bu]],["Expand",[$d]],["FastGelu",[xd]],["Floor",[Ru]],["FusedConv",[kn,Tn]],["Gather",[kd,Id]],["GatherElements",[Pd,Nd]],["GatherBlockQuantized",[Md,Bd]],["GatherND",[Cd,zd]],["Gelu",[Du]],["Gemm",[qd,Wd]],["GlobalAveragePool",[Fp,Gp]],["GlobalMaxPool",[Zp,Kp]],["Greater",[fl]],["GreaterOrEqual",[gl]],["GridSample",[Yd,Qd]],["GroupQueryAttention",[yp]],["HardSigmoid",[Gu,Vu]],["HardSwish",[Fu]],["InstanceNormalization",[bp]],["LayerNormalization",[xp]],["LeakyRelu",[Nu,ur]],["Less",[ml]],["LessOrEqual",[yl]],["Log",[Ju]],["MatMul",[Tp]],["MatMulNBits",[Cp,zp]],["MaxPool",[Hp,jp]],["Mul",[pl]],["MultiHeadAttention",[rp,ep]],["Neg",[Uu]],["Not",[Pu]],["Pad",[Up]],["Pow",[cl]],["QuickGelu",[rl,ur]],["Range",[rc]],["Reciprocal",[Lu]],["ReduceMin",[Yo]],["ReduceMean",[Ho]],["ReduceMax",[Xo]],["ReduceSum",[Jo]],["ReduceProd",[Qo]],["ReduceL1",[jo]],["ReduceL2",[Ko]],["ReduceLogSum",[tu]],["ReduceLogSumExp",[Zo]],["ReduceSumSquare",[eu]],["Relu",[Wu]],["Resize",[xc,Sc]],["RotaryEmbedding",[cp]],["ScatterND",[sc,ac]],["Sigmoid",[qu]],["Sin",[Hu]],["Sinh",[ju]],["Slice",[Oc,Mc]],["SkipLayerNormalization",[kc]],["Split",[up,lp]],["Sqrt",[Ku]],["Softmax",[Dc,Nc]],["Sub",[hl]],["Tan",[Zu]],["Tanh",[Xu]],["ThresholdedRelu",[Qu,ur]],["Tile",[Wc]],["Transpose",[ho,fo]],["Where",[Gc]]])}),Hc,T0=W(()=>{"use strict";Le(),ot(),ae(),Hc=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,n){Pe(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});n&&o.push({binding:o.length,resource:n});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ne(e.programInfo.name)}dispose(){}build(e,t){Pe(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&i.push(`enable ${d.extension};`)});let n=so(t,this.backend.device.limits),a=e.getShaderSource(n),s=`${i.join(`
`)}
${n.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});de("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Ne(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&i<=n)return[t,r,i];let a=t*r*i,s=Math.ceil(Math.sqrt(a));if(s>n){if(s=Math.ceil(Math.cbrt(a)),s>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),jc={};Gt(jc,{WebGpuBackend:()=>Yc});var Kc,Zc,Xc,Yc,I0=W(()=>{"use strict";Le(),ee(),ot(),Fs(),Rg(),S0(),T0(),Kc=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let n=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let a=e[i].dims.length;r.push(`${n};${a}`);break}case"dims":{let a=e[i].dims.join(",");r.push(`${n};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},Zc=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${Kc(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},Xc=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Yc=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=o=>t.features.has(o)&&r.push(o)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups"),this.device=await t.requestDevice(i);let a=t,s=t.info??(typeof a.requestAdapterInfo=="function"?await a.requestAdapterInfo():void 0);this.adapterInfo=new Xc(s),this.gpuDataManager=ro(this),this.programManager=new Hc(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Gi(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Pe(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let n=r[i],a=n.kernelId,s=this.kernels.get(a),o=s.kernelType,u=s.kernelName,d=n.programName,p=n.inputTensorViews,h=n.outputTensorViews,f=t[i*2],m=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=f);let y=Number(f-this.queryTimeBase),$=Number(m-this.queryTimeBase);if(!Number.isSafeInteger(y)||!Number.isSafeInteger($))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:p.map(x=>({dims:x.dims,dataType:st(x.dataType)})),outputsMetadata:h.map(x=>({dims:x.dims,dataType:st(x.dataType)})),kernelId:a,kernelType:o,kernelName:u,programName:d,startTime:y,endTime:$});else{let x="";p.forEach((_,T)=>{x+=`input[${T}]: [${_.dims}] | ${st(_.dataType)}, `});let b="";h.forEach((_,T)=>{b+=`output[${T}]: [${_.dims}] | ${st(_.dataType)}, `}),console.log(`[profiling] kernel "${a}|${o}|${u}|${d}" ${x}${b}start time: ${y} ns, execution time: ${$-y} ns`)}rr("GPU",`${d}::${f}::${m}`)}e.unmap(),this.pendingQueries.delete(e)}),Ne()}run(e,t,r,i,n,a){Pe(e.name);let s=[];for(let _=0;_<t.length;++_){let T=t[_].data;if(T===0)continue;let I=this.gpuDataManager.get(T);if(!I)throw new Error(`no GPU data for input: ${T}`);s.push(I)}let{outputs:o,dispatchGroup:u,programUniforms:d}=e.getRunData(t),p=r.length===0?o.map((_,T)=>T):r;if(p.length!==o.length)throw new Error(`Output size ${p.length} must be equal to ${o.length}.`);let h=[],f=[];for(let _=0;_<o.length;++_){if(!Number.isInteger(p[_])||p[_]<-3||p[_]>=a)throw new Error(`Invalid output index: ${p[_]}`);if(p[_]===-3)continue;let T=p[_]===-1,I=p[_]===-2,k=T||I?n(o[_].dataType,o[_].dims):i(p[_],o[_].dataType,o[_].dims);if(h.push(k),k.data===0)continue;let C=this.gpuDataManager.get(k.data);if(!C)throw new Error(`no GPU data for output: ${k.data}`);if(T&&this.temporaryData.push(C),I){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(C)}f.push(C)}if(s.length!==t.length||f.length!==h.length){if(f.length===0)return Ne(e.name),h;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let m;if(d){let _=0,T=[];d.forEach(z=>{let v=typeof z.data=="number"?[z.data]:z.data;if(v.length===0)return;let B=z.type===10?2:4,P,F;z.type===10?(F=v.length>4?16:v.length>2?8:v.length*B,P=v.length>4?16:B*v.length):(F=v.length<=2?v.length*B:16,P=16),_=Math.ceil(_/F)*F,T.push(_);let G=z.type===10?8:4;_+=v.length>4?Math.ceil(v.length/G)*P:v.length*B});let I=16;_=Math.ceil(_/I)*I;let k=new ArrayBuffer(_);d.forEach((z,v)=>{let B=T[v],P=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(k,B,P.length).set(P);else if(z.type===12)new Uint32Array(k,B,P.length).set(P);else if(z.type===10)new Uint16Array(k,B,P.length).set(P);else if(z.type===1)new Float32Array(k,B,P.length).set(P);else throw new Error(`Unsupported uniform type: ${st(z.type)}`)});let C=this.gpuDataManager.create(_,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(C.buffer,0,k,0,_),this.gpuDataManager.release(C.id),m={offset:0,size:_,buffer:C.buffer}}let y=this.programManager.normalizeDispatchGroupSize(u),$=y[1]===1&&y[2]===1,x=Zc(e,t,$),b=this.programManager.getArtifact(x);if(b||(b=this.programManager.build(e,y),this.programManager.setArtifact(x,b),de("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),d&&b.uniformVariablesInfo){if(d.length!==b.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${b.uniformVariablesInfo.length}, got ${d.length} in program "${b.programInfo.name}".`);for(let _=0;_<d.length;_++){let T=d[_],I=T.type,k=typeof T.data=="number"?1:T.data.length,[C,z]=b.uniformVariablesInfo[_];if(I!==C||k!==z)throw new Error(`Uniform variable ${_} mismatch: expect type ${C} with size ${z}, got type ${I} with size ${k} in program "${b.programInfo.name}".`)}}if(de("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${y[0]}x${y[1]}x${y[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let _={kernelId:this.currentKernelId,programName:b.programInfo.name,inputTensorViews:t,outputTensorViews:h};this.pendingKernels.push(_),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(_)}return this.programManager.run(b,s,f,y,m),Ne(e.name),h}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let n=Fc.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:i,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let n=i.kernelType,a=i.kernelName,s=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),de("info",()=>`[WebGPU] Start to run kernel "[${n}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${a}" failed. ${d}`)),1}finally{u&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${n}] ${a}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let a=n.get(t),s=this.gpuDataManager.registerExternalBuffer(r,i,a);return n.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await tn(this,e,t);return Fi(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){de("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){de("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){de("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let n=this.getComputePassEncoder(),a=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(a.computePipeline),n.setBindGroup(0,a.bindGroup),n.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Qc={};Gt(Qc,{init:()=>eh});var jr,Jc,eh,k0=W(()=>{"use strict";ee(),ot(),ne(),Bg(),jr=class lg{constructor(t,r,i,n){this.module=t,this.dataType=r,this.data=i,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(M.size(t)!==M.size(this.dims))throw new Error("Invalid new shape");return new lg(this.module,this.dataType,this.data,t)}},Jc=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let i=e.PTR_SIZE,n=r/e.PTR_SIZE,a=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*n++,a));let s=Number(e.getValue(i*n++,a));this.outputCount=Number(e.getValue(i*n++,a)),this.customDataOffset=Number(e.getValue(i*n++,"*")),this.customDataSize=Number(e.getValue(i*n++,a));let o=[];for(let u=0;u<s;u++){let d=Number(e.getValue(i*n++,a)),p=Number(e.getValue(i*n++,"*")),h=Number(e.getValue(i*n++,a)),f=[];for(let m=0;m<h;m++)f.push(Number(e.getValue(i*n++,a)));o.push(new jr(e,d,p,f))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,i=t?.outputs??[],n=(s,o,u)=>new jr(this.module,o,this.output(s,u),u),a=(s,o)=>{let u=zt(s,o);if(!u)throw new Error(`Unsupported data type: ${s}`);let d=u>0?this.backend.gpuDataManager.create(u).id:0;return new jr(this.module,s,d,o)};return this.backend.run(e,r,i,n,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,n=i===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*i);this.module.setValue(a,t.length,n);for(let s=0;s<t.length;s++)this.module.setValue(a+i*(s+1),t[s],n);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},eh=async(e,t,r,i)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(I0(),tr(jc)).WebGpuBackend,s=new a;await s.initialize(r,i),n("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,d,p=!1)=>{if(p)de("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),s.memcpy(Number(o),Number(u));else{de("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let h=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));s.upload(Number(u),h)}},async(o,u,d)=>{de("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>s.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,d,p)=>{de("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let h=new Jc(t,s,Number(u));return s.computeKernel(Number(o),h,p)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new Qs(r);n("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,d,p)=>a.ensureTensor(s,o,u,d,p),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),th,ea,ta,wt,rh,ra,Kr,ia,na,gr,ih,Nt,nh,ah,aa,sa,oa,ua,sh=W(()=>{"use strict";Le(),Ag(),Og(),ee(),kt(),Ui(),Vi(),th=(e,t)=>{ye()._OrtInit(e,t)!==0&&pe("Can't initialize onnxruntime.")},ea=async e=>{th(e.wasm.numThreads,Or(e.logLevel))},ta=async(e,t)=>{ye().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:n}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let i=(k0(),tr(Qc)).init;t==="webgpu"&&await i("webgpu",ye(),e,r),t==="webnn"&&await i("webnn",ye(),e)}},wt=new Map,rh=e=>{let t=ye(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,n,n+i)!==0&&pe("Can't get session input/output count.");let a=i===4?"i32":"i64";return[Number(t.getValue(n,a)),Number(t.getValue(n+i,a))]}finally{t.stackRestore(r)}},ra=(e,t)=>{let r=ye(),i=r.stackSave(),n=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&pe("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));n=Number(r.getValue(s+a,"*"));let u=r.HEAP32[n/4];if(u===0)return[o,0];let d=r.HEAPU32[n/4+1],p=[];for(let h=0;h<d;h++){let f=Number(r.getValue(n+8+h*a,"*"));p.push(f!==0?r.UTF8ToString(f):Number(r.getValue(n+8+(h+d)*a,"*")))}return[o,u,p]}finally{r.stackRestore(i),n!==0&&r._OrtFree(n)}},Kr=e=>{let t=ye(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},ia=async(e,t)=>{let r,i,n=ye();Array.isArray(e)?[r,i]=e:e.buffer===n.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=Kr(e);let a=0,s=0,o=0,u=[],d=[],p=[];try{if([s,u]=await Rs(t),t?.externalData&&n.mountExternalData){let I=[];for(let k of t.externalData){let C=typeof k=="string"?k:k.path,z=typeof k=="string"?k:k.data;I.push(Mr(z).then(v=>{n.mountExternalData(C,v)}))}await Promise.all(I)}for(let I of t?.executionProviders??[])if((typeof I=="string"?I:I.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof I!="string"){let k=I,C=k?.context,z=k?.gpuDevice,v=k?.deviceType,B=k?.powerPreference;C?n.currentContext=C:z?n.currentContext=await n.webnnCreateMLContext(z):n.currentContext=await n.webnnCreateMLContext({deviceType:v,powerPreference:B})}else n.currentContext=await n.webnnCreateMLContext();break}a=await n._OrtCreateSession(r,i,s),n.webgpuOnCreateSession?.(a),a===0&&pe("Can't create a session."),n.jsepOnCreateSession?.(),n.currentContext&&(n.webnnRegisterMLContext(a,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[h,f]=rh(a),m=!!t?.enableGraphCapture,y=[],$=[],x=[],b=[],_=[];for(let I=0;I<h;I++){let[k,C,z]=ra(a,I);k===0&&pe("Can't get an input name."),d.push(k);let v=n.UTF8ToString(k);y.push(v),x.push(C===0?{name:v,isTensor:!1}:{name:v,isTensor:!0,type:st(C),shape:z})}for(let I=0;I<f;I++){let[k,C,z]=ra(a,I+h);k===0&&pe("Can't get an output name."),p.push(k);let v=n.UTF8ToString(k);$.push(v),b.push(C===0?{name:v,isTensor:!1}:{name:v,isTensor:!0,type:st(C),shape:z});{if(m&&t?.preferredOutputLocation===void 0){_.push("gpu-buffer");continue}let B=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[v]??"cpu",P=n.webnnIsGraphOutput;if(B==="cpu"&&P&&P(a,v)){_.push("ml-tensor-cpu-output");continue}if(B!=="cpu"&&B!=="cpu-pinned"&&B!=="gpu-buffer"&&B!=="ml-tensor")throw new Error(`Not supported preferred output location: ${B}.`);if(m&&B!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${B}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(B)}}let T=null;return _.some(I=>I==="gpu-buffer"||I==="ml-tensor"||I==="ml-tensor-cpu-output")&&(o=n._OrtCreateBinding(a),o===0&&pe("Can't create IO binding."),T={handle:o,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(I=>I==="ml-tensor-cpu-output"?"ml-tensor":I).map(I=>qi(I))}),wt.set(a,[a,d,p,T,m,!1]),[a,y,$,x,b]}catch(h){throw d.forEach(f=>n._OrtFree(f)),p.forEach(f=>n._OrtFree(f)),o!==0&&n._OrtReleaseBinding(o)!==0&&pe("Can't release IO binding."),a!==0&&n._OrtReleaseSession(a)!==0&&pe("Can't release session."),h}finally{n._free(r),s!==0&&n._OrtReleaseSessionOptions(s)!==0&&pe("Can't release session options."),u.forEach(h=>n._free(h)),n.unmountExternalData?.()}},na=e=>{let t=ye(),r=wt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,n,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&pe("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&pe("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),n.forEach(u=>t._OrtFree(u)),a.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(i)!==0&&pe("Can't release session."),wt.delete(e)},gr=new Map,ih=1,Nt=new Map,nh=e=>{let t=ye(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let i=t._OrtCreateLoraAdapter(r,e.byteLength);i===0&&pe("Can't create a LoRA adapter.");let n=ih++;return gr.set(n,i),n}finally{t._free(r)}},ah=e=>{let t=ye(),r=gr.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(Nt.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&pe("Can't release LoRA adapter."),gr.delete(e)},aa=async(e,t,r,i,n,a,s=!1)=>{if(!e){t.push(0);return}let o=ye(),u=o.PTR_SIZE,d=e[0],p=e[1],h=e[3],f=h,m,y;if(d==="string"&&(h==="gpu-buffer"||h==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&h!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(h==="gpu-buffer"){let b=e[2].gpuBuffer;y=zt(Ct(d),p);{let _=o.jsepRegisterBuffer;if(!_)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');m=_(i,a,b,y)}}else if(h==="ml-tensor"){let b=e[2].mlTensor;y=zt(Ct(d),p);let _=o.webnnRegisterMLTensor;if(!_)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');m=_(i,b,Ct(d),p)}else{let b=e[2];if(Array.isArray(b)){y=u*b.length,m=o._malloc(y),r.push(m);for(let _=0;_<b.length;_++){if(typeof b[_]!="string")throw new TypeError(`tensor data at index ${_} is not a string`);o.setValue(m+_*u,He(b[_],r),"*")}}else{let _=o.webnnIsGraphInput,T=o.webnnIsGraphOutput;if(d!=="string"&&_&&T){let I=o.UTF8ToString(n);if(_(i,I)||T(i,I)){let k=Ct(d);y=zt(k,p),f="ml-tensor";let C=o.webnnCreateTemporaryTensor,z=o.webnnUploadTensor;if(!C||!z)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let v=await C(i,k,p);z(v,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),m=v}else y=b.byteLength,m=o._malloc(y),r.push(m),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,y),m)}else y=b.byteLength,m=o._malloc(y),r.push(m),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,y),m)}}let $=o.stackSave(),x=o.stackAlloc(4*p.length);try{p.forEach((_,T)=>o.setValue(x+T*u,_,u===4?"i32":"i64"));let b=o._OrtCreateTensor(Ct(d),m,y,x,p.length,qi(f));b===0&&pe(`Can't create tensor for input/output. session=${i}, index=${a}.`),t.push(b)}finally{o.stackRestore($)}},sa=async(e,t,r,i,n,a,s=[])=>{let o=ye(),u=o.PTR_SIZE,d=wt.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],h=d[1],f=d[2],m=d[3],y=d[4],$=d[5],x=[];if(s.length>0){if(m)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let A of s){let N=gr.get(A);if(N===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${A}`);x.push(N)}}let b=t.length,_=i.length,T=0,I=[],k=[],C=[],z=[],v=[],B=o.stackSave(),P=o.stackAlloc(b*u),F=o.stackAlloc(b*u),G=o.stackAlloc(_*u),q=o.stackAlloc(_*u);try{for(let U of s)Nt.set(U,(Nt.get(U)??0)+1);[T,I]=zs(a,x),ht("wasm prepareInputOutputTensor");for(let U=0;U<b;U++)await aa(r[U],k,z,e,h[t[U]],t[U],y);for(let U=0;U<_;U++)await aa(n[U],C,z,e,f[i[U]],b+i[U],y);ft("wasm prepareInputOutputTensor");for(let U=0;U<b;U++)o.setValue(P+U*u,k[U],"*"),o.setValue(F+U*u,h[t[U]],"*");for(let U=0;U<_;U++)o.setValue(G+U*u,C[U],"*"),o.setValue(q+U*u,f[i[U]],"*");if(m&&!$){let{handle:U,outputPreferredLocations:ie,outputPreferredLocationsEncoded:re}=m;if(h.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${h.length}).`);ht("wasm bindInputsOutputs");for(let te=0;te<b;te++){let L=t[te];await o._OrtBindInput(U,h[L],k[te])!==0&&pe(`Can't bind input[${te}] for session=${e}.`)}for(let te=0;te<_;te++){let L=i[te];n[te]?.[3]?(v.push(C[te]),o._OrtBindOutput(U,f[L],C[te],0)!==0&&pe(`Can't bind pre-allocated output[${te}] for session=${e}.`)):o._OrtBindOutput(U,f[L],0,re[L])!==0&&pe(`Can't bind output[${te}] to ${ie[te]} for session=${e}.`)}ft("wasm bindInputsOutputs"),wt.set(e,[p,h,f,m,y,!0])}o.jsepOnRunStart?.(p),o.webnnOnRunStart?.(p);let A;m?A=await o._OrtRunWithBinding(p,m.handle,_,G,T):A=await o._OrtRun(p,F,P,b,q,_,G,T),A!==0&&pe("failed to call OrtRun().");let N=[],X=[];ht("wasm ProcessOutputTensor");for(let U=0;U<_;U++){let ie=Number(o.getValue(G+U*u,"*"));if(ie===C[U]||v.includes(C[U])){N.push(n[U]),ie!==C[U]&&o._OrtReleaseTensor(ie)!==0&&pe("Can't release tensor.");continue}let re=o.stackSave(),te=o.stackAlloc(4*u),L=!1,H,K=0;try{o._OrtGetTensorData(ie,te,te+u,te+2*u,te+3*u)!==0&&pe(`Can't access output tensor data on index ${U}.`);let j=u===4?"i32":"i64",ve=Number(o.getValue(te,j));K=o.getValue(te+u,"*");let Be=o.getValue(te+u*2,"*"),ke=Number(o.getValue(te+u*3,j)),_e=[];for(let be=0;be<ke;be++)_e.push(Number(o.getValue(Be+be*u,j)));o._OrtFree(Be)!==0&&pe("Can't free memory for tensor dims.");let Se=_e.reduce((be,$e)=>be*$e,1);H=st(ve);let Re=m?.outputPreferredLocations[i[U]];if(H==="string"){if(Re==="gpu-buffer"||Re==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let be=[];for(let $e=0;$e<Se;$e++){let Ee=o.getValue(K+$e*u,"*"),ge=o.getValue(K+($e+1)*u,"*"),dt=$e===Se-1?void 0:ge-Ee;be.push(o.UTF8ToString(Ee,dt))}N.push([H,_e,be,"cpu"])}else if(Re==="gpu-buffer"&&Se>0){let be=o.jsepGetBuffer;if(!be)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let $e=be(K),Ee=zt(ve,Se);if(Ee===void 0||!Li(H))throw new Error(`Unsupported data type: ${H}`);L=!0,N.push([H,_e,{gpuBuffer:$e,download:o.jsepCreateDownloader($e,Ee,H),dispose:()=>{o._OrtReleaseTensor(ie)!==0&&pe("Can't release tensor.")}},"gpu-buffer"])}else if(Re==="ml-tensor"&&Se>0){let be=o.webnnEnsureTensor,$e=o.webnnIsGraphInputOutputTypeSupported;if(!be||!$e)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(zt(ve,Se)===void 0||!Wi(H))throw new Error(`Unsupported data type: ${H}`);if(!$e(e,H,!1))throw new Error(`preferredLocation "ml-tensor" for ${H} output is not supported by current WebNN Context.`);let Ee=await be(e,K,ve,_e,!1);L=!0,N.push([H,_e,{mlTensor:Ee,download:o.webnnCreateMLTensorDownloader(K,H),dispose:()=>{o.webnnReleaseTensorId(K),o._OrtReleaseTensor(ie)}},"ml-tensor"])}else if(Re==="ml-tensor-cpu-output"&&Se>0){let be=o.webnnCreateMLTensorDownloader(K,H)(),$e=N.length;L=!0,X.push((async()=>{let Ee=[$e,await be];return o.webnnReleaseTensorId(K),o._OrtReleaseTensor(ie),Ee})()),N.push([H,_e,[],"cpu"])}else{let be=Ar(H),$e=new be(Se);new Uint8Array($e.buffer,$e.byteOffset,$e.byteLength).set(o.HEAPU8.subarray(K,K+$e.byteLength)),N.push([H,_e,$e,"cpu"])}}finally{o.stackRestore(re),H==="string"&&K&&o._free(K),L||o._OrtReleaseTensor(ie)}}m&&!y&&(o._OrtClearBoundOutputs(m.handle)!==0&&pe("Can't clear bound outputs."),wt.set(e,[p,h,f,m,y,!1]));for(let[U,ie]of await Promise.all(X))N[U][2]=ie;return ft("wasm ProcessOutputTensor"),N}finally{o.webnnOnRunEnd?.(p),o.stackRestore(B),k.forEach(A=>o._OrtReleaseTensor(A)),C.forEach(A=>o._OrtReleaseTensor(A)),z.forEach(A=>o._free(A)),T!==0&&o._OrtReleaseRunOptions(T),I.forEach(A=>o._free(A));for(let A of s){let N=Nt.get(A)-1;N===0?Nt.delete(A):Nt.set(A,N)}}},oa=e=>{let t=ye(),r=wt.get(e);if(!r)throw new Error("invalid session id");let i=r[0],n=t._OrtEndProfiling(i);n===0&&pe("Can't get an profile file name."),t._OrtFree(n)},ua=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),et,Ge,Zt,yr,wr,Zr,la,Xr,Pt,Ut,oh,uh,lh,dh,ph,ch,hh,fh,mh,gh,da=W(()=>{"use strict";Le(),sh(),kt(),Ri(),Vi(),et=()=>!!me.wasm.proxy&&typeof document<"u",Zt=!1,yr=!1,wr=!1,Xr=new Map,Pt=(e,t)=>{let r=Xr.get(e);r?r.push(t):Xr.set(e,[t])},Ut=()=>{if(Zt||!yr||wr||!Ge)throw new Error("worker not ready")},oh=e=>{switch(e.data.type){case"init-wasm":Zt=!1,e.data.err?(wr=!0,la[1](e.data.err)):(yr=!0,la[0]()),Zr&&(URL.revokeObjectURL(Zr),Zr=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Xr.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},uh=async()=>{if(!yr){if(Zt)throw new Error("multiple calls to 'initWasm()' detected.");if(wr)throw new Error("previous call to 'initWasm()' failed.");if(Zt=!0,et())return new Promise((e,t)=>{Ge?.terminate(),Ts().then(([r,i])=>{try{Ge=i,Ge.onerror=a=>t(a),Ge.onmessage=oh,la=[e,t];let n={type:"init-wasm",in:me};!n.in.wasm.wasmPaths&&(r||Ai)&&(n.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",self.location.href).href,self.location.href).href}),Ge.postMessage(n),Zr=r}catch(n){t(n)}},t)});try{await Pi(me.wasm),await ea(me),yr=!0}catch(e){throw wr=!0,e}finally{Zt=!1}}},lh=async e=>{if(et())return Ut(),new Promise((t,r)=>{Pt("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:me}};Ge.postMessage(i)});await ta(me,e)},dh=async e=>et()?(Ut(),new Promise((t,r)=>{Pt("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};Ge.postMessage(i,[e.buffer])})):Kr(e),ph=async(e,t)=>{if(et()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Ut(),new Promise((r,i)=>{Pt("create",[r,i]);let n={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),Ge.postMessage(n,a)})}else return ia(e,t)},ch=async e=>{if(et())return Ut(),new Promise((t,r)=>{Pt("release",[t,r]);let i={type:"release",in:e};Ge.postMessage(i)});na(e)},hh=async e=>{if(et())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Mr(e):e;return nh(t)},fh=async e=>{if(et())throw new Error("LoRA adapter is not supported for proxy.");ah(e)},mh=async(e,t,r,i,n,a,s)=>{if(et()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Ut(),new Promise((o,u)=>{Pt("run",[o,u]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:i,options:a}};Ge.postMessage(p,ua(d))})}else return sa(e,t,r,i,n,a,s)},gh=async e=>{if(et())return Ut(),new Promise((t,r)=>{Pt("end-profiling",[t,r]);let i={type:"end-profiling",in:e};Ge.postMessage(i)});oa(e)}}),pa,yh=W(()=>{"use strict";Le(),da(),pa=class{async loadAdapter(e){Pe(),this.adapterId=await hh(e),Ne()}async dispose(){return fh(this.adapterId)}}}),ca,wh,_h,E0=W(()=>{"use strict";Le(),yh(),da(),ee(),ki(),Vi(),ca=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},wh=e=>{switch(e[3]){case"cpu":return new Ve(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Li(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:n}=e[2];return Ve.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:n})}case"ml-tensor":{let t=e[0];if(!Wi(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:n}=e[2];return Ve.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},_h=class{async fetchModelAndCopyToWasmMemory(e){return dh(await Mr(e))}async loadModel(e,t){Pe();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await ph(r,t),Ne()}async dispose(){return ch(this.sessionId)}async run(e,t,r,i=[]){Pe();let n=i.map(m=>{if(!(m instanceof pa))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return m.adapterId}),a=[],s=[];Object.entries(e).forEach(m=>{let y=m[0],$=m[1],x=this.inputNames.indexOf(y);if(x===-1)throw new Error(`invalid input '${y}'`);a.push($),s.push(x)});let o=[],u=[];Object.entries(t).forEach(m=>{let y=m[0],$=m[1],x=this.outputNames.indexOf(y);if(x===-1)throw new Error(`invalid output '${y}'`);o.push($),u.push(x)});let d=a.map((m,y)=>ca(m,()=>`input "${this.inputNames[s[y]]}"`)),p=o.map((m,y)=>m?ca(m,()=>`output "${this.outputNames[u[y]]}"`):null),h=await mh(this.sessionId,s,d,u,p,r,n),f={};for(let m=0;m<h.length;m++)f[this.outputNames[u[m]]]=o[m]??wh(h[m]);return Ne(),f}startProfiling(){}endProfiling(){gh(this.sessionId)}}}),bh,C0=W(()=>{"use strict";bh=e=>{if(e?.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),$h={};Gt($h,{OnnxruntimeWebAssemblyBackend:()=>fa,initializeFlags:()=>ha,wasmBackend:()=>vh});var ha,fa,vh,z0=W(()=>{"use strict";Le(),yh(),da(),E0(),C0(),ha=()=>{(typeof me.wasm.initTimeout!="number"||me.wasm.initTimeout<0)&&(me.wasm.initTimeout=0);let e=me.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),me.wasm.simd=!1),typeof me.wasm.proxy!="boolean"&&(me.wasm.proxy=!1),typeof me.wasm.trace!="boolean"&&(me.wasm.trace=!1),typeof me.wasm.numThreads!="number"||!Number.isInteger(me.wasm.numThreads)||me.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)me.wasm.numThreads=1;else{let t=typeof navigator>"u"?hg("node:os").cpus().length:navigator.hardwareConcurrency;me.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},fa=class{async init(e){ha(),await uh(),await lh(e)}async createInferenceSessionHandler(e,t){bh(t);let r=new _h;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new pa;return await t.loadAdapter(e),t}},vh=new fa});Le(),Le(),Le();var A0="1.31.1",O0=hs;{let e=(z0(),tr($h)).wasmBackend;Tt("webgpu",e,5),Tt("webnn",e,5),Tt("cpu",e,10),Tt("wasm",e,10)}Object.defineProperty(me.versions,"web",{value:A0,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */var xh=Object.freeze({__proto__:null,get InferenceSession(){return kr},get LoraAdapter(){return Ii},get TRACE(){return rr},get TRACE_EVENT_BEGIN(){return ht},get TRACE_EVENT_END(){return ft},get TRACE_FUNC_BEGIN(){return Pe},get TRACE_FUNC_END(){return Ne},get Tensor(){return Ve},default:O0,get env(){return me},get registerBackend(){return Tt}});let _r="https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main",M0="https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main",B0=`${_r}/correction/UVDoc_grid.onnx`,R0="https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models/raw/main";function D0(e){let t=globalThis.process?.env?.PPU_PADDLE_OCR_MODEL_MIRROR;return!t||t==="0"||t==="false"||!e.startsWith(_r)?null:R0+e.slice(_r.length)}let Xt={detection:`${_r}/detection/ort/PP-OCRv6_tiny_det.ort`,recognition:`${_r}/recognition/ort/PP-OCRv6_tiny_rec.ort`,charactersDictionary:`${M0}/recognition/ppocrv6_tiny_dict.txt`},Yr={verbose:!1,debug:!1,debugFolder:"out"},Sh={mean:[.485,.456,.406],stdDeviation:[.229,.224,.225],maxSideLength:"auto",minimumAreaThreshold:20,paddingVertical:.4,paddingHorizontal:.6},ma={imageHeight:48,strategy:"per-line",crossLineWidthFactor:1,minimumConfidence:.5,charactersDictionary:[],maxCropSourceSideLength:2e3,mainThreadYieldMs:0,recBatchSize:6,rotateVerticalCrops:!0,spaceRecovery:!1},N0=10,P0={executionProviders:["cpu"],graphOptimizationLevel:"all",enableCpuMemArena:!0,enableMemPattern:!0,executionMode:"sequential",interOpNumThreads:0,intraOpNumThreads:0},Th="opencv",ga={model:{},detection:Sh,recognition:ma,debugging:Yr,session:P0,processing:{engine:Th},unwarping:{enabled:!1}};function ya(e,...t){if(!t.length)return e;let r=t.shift();if(_a(r)){for(let i in r)if(Object.prototype.hasOwnProperty.call(r,i)){if(i==="__proto__"||i==="constructor"||i==="prototype")continue;let n=r[i],a=e[i];_a(n)?((!a||!_a(a))&&(e[i]={}),ya(e[i],n)):n!==void 0&&(e[i]=n)}}return ya(e,...t)}let Ih=6e4;function U0(e,t){if(!e)return null;let r=e.trim();if(r==="")return null;let i=Number(r);if(Number.isFinite(i))return i<=0?0:Math.min(i*1e3,Ih);let n=Date.parse(r);return Number.isNaN(n)?null:Math.min(Math.max(n-t,0),Ih)}function L0(e){let t=500*2**e;return t+Math.random()*t}async function kh(e,t={}){const{timeoutMs:r=3e5,retries:i=2,fallbackUrl:n=D0(e)}=t;let a;for(let o=0;o<=i;o++){let u=null;try{let d=await fetch(e,{signal:AbortSignal.timeout(r),referrerPolicy:"no-referrer"});if(!d.ok)throw u=U0(d.headers.get("retry-after"),Date.now()),new Error(`HTTP ${d.status} ${d.statusText}`);return await d.arrayBuffer()}catch(d){a=d,o<i&&await new Promise(p=>setTimeout(p,u??L0(o)))}}let s=new Error(`Failed to fetch ${e} after ${i+1} attempt(s): ${String(a)}`);if(!n)throw s;console.warn(`[ppu-paddle-ocr] ${s.message}
  retrying on ${n}`);try{return await kh(n,{timeoutMs:r,retries:i,fallbackUrl:null})}catch(o){throw new Error(`${s.message}; mirror also failed: ${String(o)}`,{cause:s})}}function wa(e){return(typeof e=="string"?e:new TextDecoder("utf-8").decode(e)).split(/\r?\n/)}function _a(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&!(e instanceof Date)&&!(e instanceof RegExp)&&!(e instanceof ArrayBuffer)&&!ArrayBuffer.isView(e)}function W0(e,t){return e!=="auto"?e:Math.min(1920,Math.max(960,Math.round(t*.75/32)*32))}function ba(e,t,r){let i=e,n=t,a=1;return Math.max(n,i)>r&&(a=r/(n>i?n:i),i=Math.round(i*a),n=Math.round(n*a)),{width:i,height:n,ratio:a}}function q0(e,t,r,i,n){let a=Math.round(e.height*i),s=Math.round(e.height*n),o=e.x-s,u=e.y-a;o=Math.max(0,o),u=Math.max(0,u);let d=Math.min(t,e.x+e.width+s),p=Math.min(r,e.y+e.height+a),h=d-o,f=p-u;return{x:o,y:u,width:h,height:f}}function V0(e,t,r,i){let n=e.x/t,a=e.y/t,s=e.width/t,o=e.height/t,u=Math.max(0,Math.round(n)),d=Math.max(0,Math.round(a)),p=Math.min(r-u,Math.round(s)),h=Math.min(i-d,Math.round(o));return{x:u,y:d,width:p,height:h}}function G0(e,t,r,i,n,a,s,o,u){let d=[];return e.iterate(p=>{try{let h=e.getRect(p);if(h.width*h.height<=s)return;let f=q0(h,t,r,o,u),m=V0(f,i,n,a);m.width>5&&m.height>5&&d.push(m)}finally{p.delete()}}),d}function F0(e,t,r){let i=[];for(let n of e){const{bbox:a}=n;let s={x:Math.max(0,a.x0),y:Math.max(0,a.y0),width:a.x1-a.x0,height:a.y1-a.y0};s.x+s.width>t&&(s.width=t-s.x),s.y+s.height>r&&(s.height=r-s.y),s.width>5&&s.height>5&&i.push(s)}return i}let H0=3;function j0(e,t,r,i,n){let o=e.getContext("2d").getImageData(0,0,t,r).data,u=r*t,d=new Float32Array(H0*u),p=i[0]??.485,h=i[1]??.456,f=i[2]??.406,m=n[0]??.229,y=n[1]??.224,$=n[2]??.225,x=1/(255*m),b=1/(255*y),_=1/(255*$),T=p/m,I=h/y,k=f/$,C=u,z=u*2;for(let v=0,B=0;v<u;v++,B+=4){let P=o[B],F=o[B+1],G=o[B+2];d[v]=P*x-T,d[C+v]=F*b-I,d[z+v]=G*_-k}return d}function Eh(e,t,r,i){let n=i(t,r),a=n.getContext("2d"),s=a.createImageData(t,r),o=s.data,u=t*r;for(let d=0;d<u;d++){let p=e[d]||0,h=Math.round(p*255),f=d*4;o[f]=h,o[f+1]=h,o[f+2]=h,o[f+3]=255}return a.putImageData(s,0,0),n}class Ch{options;debugging;session;platform;engine;lastDetectionCanvas=null;constructor(t,r,i={},n={},a="opencv"){this.platform=t,this.session=r,this.options={...Sh,...i},this.debugging={...Yr,...n},a==="opencv"&&!this.platform.imageProcessor?this.engine="canvas-native":this.engine=a}log(t){this.debugging.verbose&&console.log(`[DetectionService] ${t}`)}async run(t){this.log("Starting text detection process");try{let r;this.platform.isCanvas(t)?r=t:this.engine==="opencv"&&this.platform.imageProcessor?r=await this.platform.imageProcessor.prepareCanvas(t):r=await this.platform.canvas.prepareCanvas(t);let i=await this.preprocessDetection(r),n=await this.runInference(i.tensor,i.width,i.height);if(!n)return console.error("Text detection failed (output tensor is null)"),[];let a=this.postprocessDetection(n,i);if(this.debugging.debug&&this.debugging.debugFolder&&this.lastDetectionCanvas)try{await this.debugDetectionCanvas(this.lastDetectionCanvas,i.width,i.height),await this.debugDetectedBoxes(r,a)}catch(s){this.log(`Debug dump failed: ${s instanceof Error?s.message:String(s)}`)}return this.log(`Detected ${a.length} text boxes in image`),a}catch(r){return console.error("Error during text detection:",r instanceof Error?r.message:String(r)),[]}}async preprocessDetection(t){const{width:r,height:i}=t;let n=W0(this.options.maxSideLength??"auto",Math.max(r,i));const{width:a,height:s,ratio:o}=ba(r,i,n);let u=Math.ceil(a/32)*32,d=Math.ceil(s/32)*32,p=this.platform.createCanvas(u,d);p.getContext("2d").drawImage(t,0,0,r,i,0,0,a,s);let f=this.options.mean??[.485,.456,.406],m=this.options.stdDeviation??[.229,.224,.225],y=j0(p,u,d,f,m);return this.log(`Detection preprocessed: original(${r}x${i}), model_input(${u}x${d}), resize_ratio: ${o.toFixed(4)}, engine: ${this.engine}`),{tensor:y,width:u,height:d,resizeRatio:o,originalWidth:r,originalHeight:i}}async runInference(t,r,i){let n;try{this.log("Running detection inference..."),n=new this.platform.ort.Tensor("float32",t,[1,3,i,r]);let a={x:n},o=(await this.session.run(a))[this.session.outputNames[0]||"sigmoid_0.tmp_0"];return this.log("Detection inference complete!"),o?o.data:(console.error(`Output tensor ${this.session.outputNames[0]} not found in detection results`),null)}catch(a){throw console.error("Error during model inference:",a instanceof Error?a.message:String(a)),a}finally{n?.dispose()}}postprocessDetection(t,r,i=this.options.minimumAreaThreshold??50,n=this.options.paddingVertical||.4,a=this.options.paddingHorizontal||.6){this.log("Post-processing detection results...");const{width:s,height:o,resizeRatio:u,originalWidth:d,originalHeight:p}=r;if(this.engine==="opencv"&&this.platform.imageProcessor)return this.lastDetectionCanvas=this.debugging.debug&&this.debugging.debugFolder?Eh(t,s,o,this.platform.createCanvas.bind(this.platform)):null,this.postprocessWithOpenCV(t,s,o,u,d,p,i,n,a);let h=Eh(t,s,o,this.platform.createCanvas.bind(this.platform));return this.lastDetectionCanvas=h,this.postprocessWithCanvasNative(h,u,d,p,i,n,a)}postprocessWithOpenCV(t,r,i,n,a,s,o,u,d){let p=this.platform.imageProcessor,h=new p.cv.Mat(i,r,p.cv.CV_8UC1),f=h.data,m=r*i;for(let $=0;$<m;$++){let x=t[$]||0;f[$]=Math.round(Math.min(Math.max(x,0),1)*255)}let y=new p.ImageProcessor(h);try{let $=new p.Contours(y.toMat(),{mode:p.cv.RETR_LIST,method:p.cv.CHAIN_APPROX_SIMPLE});try{let x=G0($,r,i,n,a,s,o,u,d);return this.log(`Found ${x.length} potential text boxes (opencv)`),x}finally{$.destroy()}}finally{y.destroy()}}postprocessWithCanvasNative(t,r,i,n,a,s,o){let d=this.platform.canvas.createProcessor(t).grayscale().threshold({thresh:0}).findRegions({foreground:"light",minArea:a,thresh:0,padding:{vertical:s,horizontal:o},scale:1/r}),p=F0(d,i,n);return this.log(`Found ${p.length} potential text boxes (canvas-native)`),p}async debugDetectionCanvas(t,r,i){let n=this.debugging.debugFolder??"";await this.platform.saveDebugImage(t,"detection-debug",n),this.log(`Probability map visualized and saved to: ${n}`)}async debugDetectedBoxes(t,r){let i=this.platform.isCanvas(t)?t:await this.platform.canvas.prepareCanvas(t),n=this.platform.createCanvas(i.width,i.height),a=n.getContext("2d");a.drawImage(i,0,0);for(let o of r){const{x:u,y:d,width:p,height:h}=o;this.platform.canvas.getToolkit().drawLine({ctx:a,x:u,y:d,width:p,height:h})}let s=this.debugging.debugFolder??"";await this.platform.saveDebugImage(n,"boxes-debug",s),this.log(`Boxes visualized and saved to: ${s}`)}}function zh(e){return e.reason instanceof Error?e.reason:new DOMException("The batch operation was aborted.","AbortError")}function K0(e){if(Symbol.asyncIterator in e)return e[Symbol.asyncIterator]();let t=e[Symbol.iterator]();return{next:()=>Promise.resolve(t.next()),return:r=>Promise.resolve(t.return?.(r)??{done:!0,value:void 0})}}async function Ah(e,t,r,i){const{settle:n,signal:a}=t;let s=Math.max(1,Math.floor(t.concurrency));if(a?.aborted)throw zh(a);let o=0,u=0,d=!1,p=!1,h,f=Array.isArray(e)?e:null,m=f?null:K0(e),y=Promise.resolve(),$=async()=>{let _=y,T;y=new Promise(I=>{T=I}),await _;try{return await m.next()}finally{T()}},x=()=>{d=!0};a?.addEventListener("abort",x,{once:!0});let b=async()=>{for(;!d;){let _,T;if(f){if(o>=f.length)return;T=o++,_=f[T]}else{let I=await $();if(I.done||d)return;T=o++,_=I.value}try{let I=await r(_,T);if(d)return;i({index:T,status:"fulfilled",value:I})}catch(I){if(n)i({index:T,status:"rejected",reason:I});else{d=!0,p=!0,h=I;return}}finally{u++,t.onProgress?.(u,t.total)}}};try{await Promise.all(Array.from({length:s},()=>b()))}finally{a?.removeEventListener("abort",x),await m?.return?.()}if(a?.aborted)throw zh(a);if(p)throw h}function Z0(){let e=[],t=null,r=!1,i=null,n=()=>{let a=t;t=null,a?.()};return{push(a){e.push(a),n()},close(){r=!0,n()},fail(a){i={error:a},r=!0,n()},async*drain(){for(;;){for(;e.length>0;)yield e.shift();if(i)throw i.error;if(r)return;await new Promise(a=>{t=a})}}}}let X0=4;function Oh(e,t){return typeof e=="number"&&e>0?Math.floor(e):(t??[]).some(i=>{let n=(typeof i=="string"?i:i.name).toLowerCase();return n!=="cpu"&&n!=="wasm"})?1:X0}async function Y0(e,t,r,i){let n=e.canvas.getToolkit(),a=[];for(const[s,o]of r.entries()){let u=n.crop({bbox:{x0:o.x,y0:o.y,x1:o.x+o.width,y1:o.y+o.height},canvas:t});if(i.saveCropsTo&&e.saveImage){let d=`crop_${String(s).padStart(3,"0")}.png`;await e.saveImage(u,[i.saveCropsTo,d].join(e.pathSeparator))}i.crop&&a.push(await Q0(u))}return a}async function Q0(e){let t=e;if(typeof t.toBuffer=="function"){let r=t.toBuffer("image/png");return r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength)}if(typeof t.convertToBlob=="function")return(await t.convertToBlob({type:"image/png"})).arrayBuffer();if(typeof t.toBlob=="function"){let r=t.toBlob.bind(t);return(await new Promise((n,a)=>r(s=>s?n(s):a(new Error("Canvas toBlob() returned null")),"image/png"))).arrayBuffer()}throw new Error("Canvas cannot be encoded to a PNG buffer on this platform")}async function J0(e,t){let r=typeof t=="string"?await e.loadResource(t,t):t,i=wa(new TextDecoder("utf-8").decode(r));if(i.length===0)throw new Error("Custom character dictionary is empty or could not be loaded.");return i}function ey(e){if(e.length===0)return{text:"",results:[],confidence:0};let t=e.map(i=>i.text).join(" "),r=e.reduce((i,n)=>i+n.confidence,0)/e.length;return{text:t,results:e,confidence:r}}function ty(e){if(e.length===0)return{text:"",lines:[],confidence:0};let t=[],r=[],i=e[0];if(!i)return{text:"",lines:[],confidence:0};let n=i.box.y,a=i.box.height;for(let d of e){const{box:p}=d;Math.abs(p.y-n)<a/2?(r.push(d),a=(a*(r.length-1)+p.height)/r.length):(r.sort((h,f)=>h.box.x-f.box.x),t.push(r),r=[d],n=p.y,a=p.height)}r.length>0&&(r.sort((d,p)=>d.box.x-p.box.x),t.push(r));let s=t.map(d=>d.map(p=>p.text).join(" ")).join(`
`),o=t.reduce((d,p)=>d+p.reduce((h,f)=>h+f.confidence,0),0),u=t.reduce((d,p)=>d+p.length,0);return{text:s,lines:t,confidence:u>0?o/u:0}}function Mh(e){if(e.length===0)return[];let t=[...e].sort((o,u)=>o.box.y-u.box.y||o.box.x-u.box.x),r=[],i=t[0];if(!i)return[];let n=[i],a=i.box.height,s=i.box.height;for(let o=1;o<t.length;o++){let u=t[o],d=t[o-1];if(!u||!d)continue;let p=Math.abs(u.box.y-d.box.y),h=s*.5;p<=h?(n.push(u),a+=u.box.height,s=a/n.length):(n.sort((f,m)=>f.box.x-m.box.x),r.push(n),n=[u],a=u.box.height,s=u.box.height)}return n.length>0&&(n.sort((o,u)=>o.box.x-u.box.x),r.push(n)),r}let ry=4,Bh=16384;function Rh(e,t,r,i){let n=Math.min(...t.map(_=>_.box.x)),a=Math.min(...t.map(_=>_.box.y)),s=Math.max(...t.map(_=>_.box.x+_.box.width)),o=Math.max(...t.map(_=>_.box.y+_.box.height)),u={x:n,y:a,width:s-n,height:o-a},d=o-a,p=Math.max(1,Math.round(d*.4)),h=t.map(({box:_})=>Math.max(1,Math.round(_.width*Math.min(d/_.height,ry)))),f=h.reduce((_,T)=>_+T,0)+p*(t.length-1);if(f>Bh){let _=Bh/f;h=h.map(T=>Math.max(1,Math.round(T*_))),p=Math.max(1,Math.floor(p*_))}let m=h.reduce((_,T)=>_+T,0)+p*(t.length-1),y=r(m,d),$=y.getContext("2d");$.fillStyle="white",$.fillRect(0,0,m,d);let x=0,b=[];for(let _=0;_<t.length;_++){let T=t[_],I=h[_];if(!T||I===void 0)continue;const{box:k}=T;let C=i.getToolkit().crop({bbox:{x0:k.x,y0:k.y,x1:k.x+k.width,y1:k.y+k.height},canvas:e});$.drawImage(C,0,0,k.width,k.height,x,0,I,d);let z=_<t.length-1?p:0;b.push(I+z),x+=I+z}return{mergedCanvas:y,mergedBox:u,cropWidths:b}}function Dh(e,t,r){let i=[...e];if(t.length!==i.length||r.length===0)return ny(e,r);let n=r.reduce((u,d)=>u+d,0),a=r.map(()=>""),s=0,o=(r[0]??0)/n;for(let u=0;u<i.length;u++){let d=t[u]??0;for(;d>=o&&s<r.length-1;)s++,o+=(r[s]??0)/n;a[s]+=i[u]??""}return a}let iy=4;function ny(e,t){if(t.length===1)return[e];let r=t.reduce((o,u)=>o+u,0),i=[...e],n=i.length>0?r/i.length:0,a=[],s=0;for(let o=0;o<t.length;o++){if(o===t.length-1){a.push(i.slice(s).join(""));break}let u=Math.min(s+Math.round((t[o]??0)/n),i.length),d=u,p=!1;for(let h=0;h<=iy&&!p;h++)for(let f of[u-h,u+h]){let m=i[f];if(f>s&&f<i.length&&m!==void 0&&/\s/.test(m)){d=f,p=!0;break}}a.push(i.slice(s,d).join("")),s=p?d+1:d}return a}function ay(e,t,r,i){let n=[...e].sort((o,u)=>t(u)-t(o)),a=[],s=[];for(let o of n){let u=!1;for(let d=0;d<a.length;d++){let p=a[d],h=s[d];if(p===void 0||h===void 0)continue;let f=i*p.length;if(h+f+t(o)<=r){p.push(o),s[d]=h+t(o),u=!0;break}}u||(a.push([o]),s.push(t(o)))}return a}class Nh{cache=new Map;maxSize;constructor(t=10){this.maxSize=t}get(t){let r=this.cache.get(t);if(r!==void 0)return this.cache.delete(t),this.cache.set(t,r),r}set(t,r){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){let i=this.cache.keys().next().value;i!==void 0&&this.cache.delete(i)}this.cache.set(t,r)}clear(){this.cache.clear()}static generateKey(t){let r=new Uint8Array(t);if(r.length===0)return"0_0";let i=Math.min(r.length,sy),n=r.length-1,a=0;for(let s=0;s<i;s++){let o=i===1?0:Math.round(s*n/(i-1));a=(a<<5)-a+(r[o]??0),a=a&a}return`${a}_${r.length}`}}let sy=4096,Ph=new WeakMap,oy=1;function Qr(e){if(!e)return"none";let t=Ph.get(e);return t===void 0&&(t=oy++,Ph.set(e,t)),String(t)}let Uh=new Nh;function Lh(e){return!!(e?.noCache||e?.dictionary||e?.strategy!==void 0||e?.minimumConfidence!==void 0||e?.spaceRecovery!==void 0||e?.rotateVerticalCrops!==void 0||e?.recBatchSize!==void 0)}let uy="Invalid image string format. Must be an HTTP URL, an absolute path, ArrayBuffer, or Canvas";async function Wh(e,t){if(!t.startsWith("http")&&!t.startsWith("/"))throw new Error(uy);return e.loadResource(t,t)}async function ly(e,t){if(typeof t=="string")return Wh(e,t);if(t instanceof ArrayBuffer)return t;if(typeof t.toBuffer=="function"){let o=t.toBuffer("image/png");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let r=t,a=r.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,r.width,r.height).data;return a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength)}async function qh(e,t){return typeof t=="string"?e.canvas.prepareCanvas(await Wh(e,t)):t instanceof ArrayBuffer?e.canvas.prepareCanvas(t):t}let dy=.2,Vh=.02;function py(e,t){const[r,i,n,a]=t;if(t.length!==4||r!==1||i!==2||n===void 0||a===void 0||n<2||a<2)throw new Error(`Unwarping model returned shape [${t.join(", ")}], expected [1, 2, rows, columns]. The model must output the deformation grid, not a corrected image.`);let s=n*a,o=new Float32Array(s),u=new Float32Array(s);for(let d=0;d<s;d++)o[d]=(e[d]+1)/2,u[d]=(e[s+d]+1)/2;return{columns:a,rows:n,x:o,y:u}}function Gh(e,t,r){const{columns:i,rows:n,x:a,y:s}=e;let o=t*(i-1),u=r*(n-1),d=Math.min(i-2,Math.max(0,Math.floor(o))),p=Math.min(n-2,Math.max(0,Math.floor(u))),h=o-d,f=u-p,m=p*i+d,y=m+i,$=x=>(x[m]*(1-h)+x[m+1]*h)*(1-f)+(x[y]*(1-h)+x[y+1]*h)*f;return{x:$(a),y:$(s)}}function Fh(e,t){const{columns:r,rows:i,x:n,y:a}=e;let s=t.width-1,o=t.height-1,u=new Float64Array(i);for(let p=0;p<i;p++){let h=0;for(let f=1;f<r;f++){let m=p*r+f;h+=Math.hypot((n[m]-n[m-1])*s,(a[m]-a[m-1])*o)}u[p]=h}let d=new Float64Array(r);for(let p=0;p<r;p++){let h=0;for(let f=1;f<i;f++){let m=f*r+p;h+=Math.hypot((n[m]-n[m-r])*s,(a[m]-a[m-r])*o)}d[p]=h}return{width:Math.max(1,Math.round(Kh(u))+1),height:Math.max(1,Math.round(Kh(d))+1)}}function Hh(e){return hy(e)?"folded":fy(e)>dy?"out-of-frame":null}function jh(e,t){const{columns:r,rows:i,x:n,y:a}=e;let s=t.width-1,o=t.height-1,u=0,d=0;for(let p=0;p<i;p++)for(let h=0;h<r;h++){let f=p*r+h;if(h>0){let m=Math.atan2((a[f]-a[f-1])*o,(n[f]-n[f-1])*s);u+=m*m,d++}if(p>0){let m=Math.atan2((n[f]-n[f-r])*s,(a[f]-a[f-r])*o);u+=m*m,d++}}return Math.sqrt(u/d)*180/Math.PI}function cy(e,t){let r=t.x.length,i=new Float32Array(r),n=new Float32Array(r);for(let a=0;a<r;a++){let s=Gh(e,t.x[a],t.y[a]);i[a]=s.x,n[a]=s.y}return{columns:t.columns,rows:t.rows,x:i,y:n}}function hy(e){const{columns:t,rows:r,x:i,y:n}=e;let a=(s,o,u)=>(i[o]-i[s])*(n[u]-n[s])-(n[o]-n[s])*(i[u]-i[s]);for(let s=0;s<r-1;s++)for(let o=0;o<t-1;o++){let u=s*t+o,d=u+1,p=u+t,h=p+1;if(a(u,d,p)<=0||a(h,p,d)<=0)return!0}return!1}function fy(e){const{x:t,y:r}=e;let i=-Vh,n=1+Vh,a=0;for(let s=0;s<t.length;s++)(t[s]<i||t[s]>n||r[s]<i||r[s]>n)&&a++;return a/t.length}function Kh(e){let t=Float64Array.from(e).sort(),r=t.length>>1;return t.length%2===1?t[r]:(t[r-1]+t[r])/2}let br=488,$r=712,my=3;function Zh(e,t,r){let i=br*$r,n=new Float32Array(my*i),a=(t-1)/(br-1),s=(r-1)/($r-1),o=t-1,u=r-1,d=i,p=i*2,h=1/255;for(let f=0,m=0;f<$r;f++){let y=f*s,$=Math.min(u,Math.floor(y)),x=Math.min(u,$+1),b=y-$,_=$*t*4,T=x*t*4;for(let I=0;I<br;I++,m++){let k=I*a,C=Math.min(o,Math.floor(k)),z=Math.min(o,C+1),v=k-C,B=(1-v)*(1-b)*h,P=v*(1-b)*h,F=(1-v)*b*h,G=v*b*h,q=_+C*4,A=_+z*4,N=T+C*4,X=T+z*4;n[m]=e[q+2]*B+e[A+2]*P+e[N+2]*F+e[X+2]*G,n[d+m]=e[q+1]*B+e[A+1]*P+e[N+1]*F+e[X+1]*G,n[p+m]=e[q]*B+e[A]*P+e[N]*F+e[X]*G}}return n}function gy(e,t,r){let i=t.width-1,n=t.height-1,a=[],s=[],o=[];for(let d=0;d<r.x.length;d++){let p=Math.round(r.x[d]*i),h=Math.round(r.y[d]*n);if(p<0||h<0||p>i||h>n)continue;let f=(h*t.width+p)*4;a.push(e[f]),s.push(e[f+1]),o.push(e[f+2])}if(a.length===0)return[255,255,255];let u=d=>d.sort((p,h)=>p-h)[d.length>>1];return[u(a),u(s),u(o)]}function Xh(e,t,r,i,n){const{columns:a,rows:s,x:o,y:u}=r,{width:d,height:p}=t,{width:h,height:f}=i;let m=new Uint8ClampedArray(h*f*4),y=new Uint32Array(m.buffer);m[0]=n[0],m[1]=n[1],m[2]=n[2],m[3]=255;let $=y[0],x=d-1,b=p-1,_=d*4,T=new Float64Array(a),I=new Float64Array(a),k=new Int32Array(a),C=h>1?(a-1)/(h-1):0;for(let v=1;v<a;v++)k[v]=v===a-1||C===0?h:Math.min(h,Math.ceil(v/C-1e-9));let z=f>1?(s-1)/(f-1):0;for(let v=0;v<f;v++){let B=v*z,P=Math.min(s-2,Math.floor(B)),F=B-P,G=P*a,q=G+a;for(let N=0;N<a;N++)T[N]=(o[G+N]*(1-F)+o[q+N]*F)*x,I[N]=(u[G+N]*(1-F)+u[q+N]*F)*b;let A=v*h;for(let N=0;N<a-1;N++){let X=k[N],U=k[N+1];if(X>=U)continue;let ie=(T[N+1]-T[N])*C,re=(I[N+1]-I[N])*C,te=X*C-N,L=T[N]+(T[N+1]-T[N])*te,H=I[N]+(I[N+1]-I[N])*te;for(let K=X;K<U;K++,L+=ie,H+=re){if(L<0||H<0||L>x||H>b){y[A+K]=$;continue}let j=L|0,ve=H|0,Be=L-j,ke=H-ve,_e=ve*_+j*4,Se=j<x?_e+4:_e,Re=ve<b?_e+_:_e,be=j<x?Re+4:Re,$e=(1-Be)*(1-ke),Ee=Be*(1-ke),ge=(1-Be)*ke,dt=Be*ke,Lt=(A+K)*4;m[Lt]=e[_e]*$e+e[Se]*Ee+e[Re]*ge+e[be]*dt,m[Lt+1]=e[_e+1]*$e+e[Se+1]*Ee+e[Re+1]*ge+e[be+1]*dt,m[Lt+2]=e[_e+2]*$e+e[Se+2]*Ee+e[Re+2]*ge+e[be+2]*dt,m[Lt+3]=255}}}return m}class yy{grid;page;source;constructor(t,r,i){this.grid=t,this.page=r,this.source=i}pointToSource(t,r){let i=this.page.width>1?t/(this.page.width-1):0,n=this.page.height>1?r/(this.page.height-1):0,a=Gh(this.grid,i,n);return{x:a.x*(this.source.width-1),y:a.y*(this.source.height-1)}}itemsToSource(t){return t.map(r=>({...r,box:this.boxToSource(r.box)}))}boxToSource(t){let r=Number.POSITIVE_INFINITY,i=Number.POSITIVE_INFINITY,n=Number.NEGATIVE_INFINITY,a=Number.NEGATIVE_INFINITY;for(const[u,d]of $y){let p=this.pointToSource(t.x+t.width*u,t.y+t.height*d);p.x<r&&(r=p.x),p.x>n&&(n=p.x),p.y<i&&(i=p.y),p.y>a&&(a=p.y)}let s=Math.max(0,Math.floor(r+Jr)),o=Math.max(0,Math.floor(i+Jr));return{x:s,y:o,width:Math.max(0,Math.min(this.source.width,Math.ceil(n-Jr))-s),height:Math.max(0,Math.min(this.source.height,Math.ceil(a-Jr))-o)}}}class wy{platform;session;debugging;constructor(t,r,i={}){this.platform=t,this.session=r,this.debugging={...Yr,...i}}log(t){this.debugging.verbose&&console.log(`[UnwarpingService] ${t}`)}async run(t,r){let i={width:t.width,height:t.height},n=this.buildWorkCanvas(t,r),a={width:n.width,height:n.height},s=n.getContext("2d").getImageData(0,0,n.width,n.height).data,o=await this.predictGrid(Zh(s,a.width,a.height)),u=Hh(o);if(u)return this.skipped(t,u);let d=jh(o,a);if(d<_y)return this.skipped(t,"flat");let p=gy(s,a,o),h=Xh(s,a,o,$a,p),f=await this.predictGrid(Zh(h,$a.width,$a.height)),m=jh(f,Fh(o,a));if(this.log(`Distortion ${d.toFixed(2)} deg, ${m.toFixed(2)} deg after one step`),m>by*d)return this.skipped(t,"no-gain");let y=cy(o,f),$=Hh(y)===null?y:o,x=Fh($,a),b=Xh(s,a,$,x,p),_=this.platform.createCanvas(x.width,x.height),T=_.getContext("2d"),I=T.createImageData(x.width,x.height);if(I.data.set(b),T.putImageData(I,0,0),this.log(`Unwarped ${i.width}x${i.height} photo to ${x.width}x${x.height} page`),this.debugging.debug&&this.debugging.debugFolder)try{await this.platform.saveDebugImage(_,"unwarped-debug",this.debugging.debugFolder)}catch(k){this.log(`Debug dump failed: ${k instanceof Error?k.message:String(k)}`)}return{status:"unwarped",canvas:_,mapping:new yy($,x,i)}}skipped(t,r){return this.log(`Skipped: ${r}`),{status:"skipped",reason:r,canvas:t}}buildWorkCanvas(t,r){if(r===void 0)return t;const{width:i,height:n,ratio:a}=ba(t.width,t.height,r);if(a===1)return t;let s=this.platform.createCanvas(i,n);return s.getContext("2d").drawImage(t,0,0,t.width,t.height,0,0,i,n),s}async predictGrid(t){let r=this.session.inputNames[0],i=this.session.outputNames[0];if(r===void 0||i===void 0)throw new Error("Unwarping model declares no input or no output.");let n=new this.platform.ort.Tensor("float32",t,[1,3,$r,br]);try{let s=(await this.session.run({[r]:n}))[i];if(!s||!(s.data instanceof Float32Array))throw new Error(`Unwarping model output "${i}" is missing or not float32.`);let o=py(s.data,s.dims);return s.dispose(),o}finally{n.dispose()}}}let _y=1,by=.95,Jr=.001,$a={width:br,height:$r},$y=[[0,0],[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5]];class vy{options=ga;detectionSession=null;recognitionSession=null;detector=null;recognitor=null;unwarpingSession=null;unwarper=null;platform;constructor(t,r){this.platform=t,this.options=ya({},ga,r),this.options.session=this.options.session||ga.session}log(t){this.options.debugging?.verbose&&console.log(`[PaddleOcrService:Base] ${t}`)}isInitialized(){return this.detectionSession!==null&&this.recognitionSession!==null&&(!this.options.unwarping?.enabled||this.unwarpingSession!==null)}async destroy(){await this.detectionSession?.release(),await this.recognitionSession?.release(),await this.unwarpingSession?.release(),this.detectionSession=null,this.recognitionSession=null,this.unwarpingSession=null,this.detector=null,this.recognitor=null,this.unwarper=null}async initializeUnwarping(t,r){if(!this.options.unwarping?.enabled)return;let i=await t(this.options.model?.unwarping,B0);this.unwarpingSession=await r(new Uint8Array(i)),this.unwarper=new wy(this.platform,this.unwarpingSession,this.options.debugging),this.log(`Unwarping ONNX model loaded successfully
	input: ${this.unwarpingSession.inputNames}
	output: ${this.unwarpingSession.outputNames}`)}async unwarp(t){return this.requireUnwarper().run(await qh(this.platform,t))}requireUnwarper(){if(!this.unwarper)throw new Error("Unwarping is not available on this service. Construct it with `unwarping: { enabled: true }` and call initialize().");return this.unwarper}async runUnwarping(t,r){return this.wantsUnwarping(r)?this.requireUnwarper().run(t,this.options.recognition?.maxCropSourceSideLength):null}wantsUnwarping(t){return t??this.options.unwarping?.enabled??!1}cacheKeyFor(t,r){return[Nh.generateKey(t),Qr(this.detectionSession),Qr(this.recognitionSession),Qr(this.options.recognition?.charactersDictionary),r?Qr(this.unwarpingSession):"plain"].join("|")}async recognize(t,r){(!this.detector||!this.recognitor)&&await this.initSessions();try{let i=await ly(this.platform,t),n=this.cacheKeyFor(i,this.wantsUnwarping(r?.unwarp));if(!Lh(r)){let b=Uh.get(n);if(b)return this.log("Using cached OCR result"),r?.flatten?{text:b.text,results:b.lines.flat(),confidence:b.confidence}:b}let a=typeof t=="string"||t instanceof ArrayBuffer?await this.platform.canvas.prepareCanvas(i):t,s=await this.runUnwarping(a,r?.unwarp),o=s?s.canvas:a,u=await this.detector.run(o);if(u.length===0)return r?.flatten?{text:"",results:[],confidence:0}:{text:"",lines:[],confidence:0};let d=r?.dictionary?await J0(this.platform,r.dictionary):this.options.recognition?.charactersDictionary,p=r?.strategy??this.options.recognition?.strategy??"per-line",h=await this.recognitor.run(o,u,d,p,r),f=s?.status==="unwarped"?s.mapping:null,m=ty(h),y=b=>f?f.itemsToSource(b):b,$={...m,lines:m.lines.map(y)};if(Lh(r)||Uh.set(n,$),!r?.flatten)return $;let x=ey(h);return{...x,results:y(x.results)}}catch(i){if(this.options.debugging?.verbose){let n=i instanceof Error?i:new Error(String(i));console.error("recognize: error",n.message,n.stack)}throw i}}async detect(t,r){this.detector||await this.initSessions();const{crop:i,saveCropsTo:n,unwarp:a,...s}=r??{};let o=Object.keys(s).length>0?new Ch(this.platform,this.detectionSession,{...this.options.detection,...s},this.options.debugging,this.options.processing?.engine??Th):this.detector,u=await qh(this.platform,t),d=await this.runUnwarping(u,a),p=d?d.canvas:u,h=d?.status==="unwarped"?d.mapping:null,f=(await o.run(p)).filter($=>$.width>0&&$.height>0),m=h?f.map($=>h.boxToSource($)):f;if(!i&&!n)return{boxes:m};let y=await Y0(this.platform,p,f,{crop:i,saveCropsTo:n});return i?{boxes:m,crops:y}:{boxes:m}}async batchRecognize(t,r){let i=r?.settle??!1,n=[];return await Ah(t,{concurrency:Oh(r?.concurrency,this.options.session?.executionProviders),settle:i,signal:r?.signal,onProgress:r?.onProgress,total:Array.isArray(t)?t.length:void 0},a=>this.recognize(a,r),a=>{n[a.index]=a}),i?n:n.map(a=>a.status==="fulfilled"?a.value:void 0)}async*batchRecognizeStream(t,r){let i=Z0(),n=(async()=>{try{await Ah(t,{concurrency:Oh(r?.concurrency,this.options.session?.executionProviders),settle:r?.settle??!1,signal:r?.signal,onProgress:r?.onProgress,total:Array.isArray(t)?t.length:void 0},a=>this.recognize(a,r),a=>i.push(a)),i.close()}catch(a){i.fail(a)}})();yield*i.drain(),await n}}function Cb(e){return e}let Yh=new Set(["cpu","wasm"]);function xy(e){return typeof e=="string"?e:e.name}async function Sy(e,t,r,i,n){const{onSessionFallback:a,...s}=r??{};try{return await e.InferenceSession.create(t,s)}catch(o){let d=(s.executionProviders??[]).map(xy);if(d.every(x=>Yh.has(x))||d.length===0)throw o;let f=d.find(x=>Yh.has(x))??(d.includes("wasm")?"wasm":"cpu"),m=o instanceof Error?o.message:String(o);i(`executionProviders=${JSON.stringify(d)} failed (${m}); falling back to ["${f}"].`);let y={...s,executionProviders:[f]};n?.({...y,onSessionFallback:a});let $=await e.InferenceSession.create(t,y);return a?.(o),$}}let va=null;function Ty(e){va=e}function tt(){if(!va)throw new Error('No canvas platform registered. Import "ppu-ocv" (Node), "ppu-ocv/web" (browser), "ppu-ocv/canvas" (Node canvas-only), "ppu-ocv/canvas-web" (browser canvas-only), or "ppu-ocv/canvas-mobile" (React Native / Skia) to auto-register.');return va}function Iy(e){return typeof e=="object"&&e!==null&&typeof e.getContext=="function"&&typeof e.width=="number"&&typeof e.height=="number"}let Qh={createCanvas(e,t){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,t);if(typeof document<"u"){let r=document.createElement("canvas");return r.width=e,r.height=t,r}throw new Error("No canvas implementation available in this environment.")},async loadImage(e){let t;if(e instanceof ArrayBuffer)t=new Blob([e]);else if(typeof e=="string")t=await(await fetch(e)).blob();else throw new Error("loadImage: unsupported source type");let r=await createImageBitmap(t),i=Qh.createCanvas(r.width,r.height);return i.getContext("2d").drawImage(r,0,0),r.close(),i},isCanvas(e){return typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas}};class Yt{static _baseInstance=null;step=0;constructor(){}static getInstance(){return Yt._baseInstance||(Yt._baseInstance=new Yt),Yt._baseInstance}crop(t){const{bbox:r,canvas:i}=t;let n=tt().createCanvas(r.x1-r.x0,r.y1-r.y0);return n.getContext("2d").drawImage(i,r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,0,0,n.width,n.height),n}isDirty(t){const{canvas:r,threshold:i=127.5,majorColorThreshold:n=.97}=t;let a=0,s=0,o=this.crop({bbox:{x0:r.width*.1,y0:r.height*.1,x1:r.width*.9,y1:r.height*.9},canvas:r}),d=o.getContext("2d").getImageData(0,0,o.width,o.height).data;for(let h=0;h<d.length;h+=4){let f=d[h],m=d[h+1],y=d[h+2];f>=i&&m>=i&&y>=i?a++:s++}return Math.max(a,s)/(s+a)<n}drawLine(t){const{ctx:r,x:i,y:n,width:a,height:s,lineWidth:o=2,color:u="blue"}=t;r.beginPath(),r.strokeStyle=u,r.lineWidth=o,r.strokeRect(i,n,a,s),r.closePath()}drawContour(t){const{ctx:r,contour:i,strokeStyle:n="red",lineWidth:a=2}=t;let s=i.data32S;if(!(s.length<4)){r.strokeStyle=n,r.lineWidth=a,r.beginPath(),r.moveTo(s[0]??0,s[1]??0);for(let o=2;o<s.length;o+=2)r.lineTo(s[o]??0,s[o+1]??0);r.closePath(),r.stroke()}}}async function ky(e){return Iy(e)?e:tt().loadImage(e)}async function Ey(e){if(e instanceof ArrayBuffer)return e;if(typeof e.toBuffer=="function"){let a=e.toBuffer("image/png"),s=new ArrayBuffer(a.byteLength);return new Uint8Array(s).set(new Uint8Array(a)),s}let t=e.toBlob;if(typeof t=="function")return(await new Promise((s,o)=>{t.call(e,u=>u?s(u):o(new Error("toBlob returned null")),"image/png")})).arrayBuffer();if(typeof e.convertToBlob=="function")return(await e.convertToBlob({type:"image/png"})).arrayBuffer();if(typeof e.toDataURL=="function"){let s=e.toDataURL("image/png").replace(/^data:image\/png;base64,/,""),o=atob(s),u=new ArrayBuffer(o.length),d=new Uint8Array(u);for(let p=0;p<o.length;p++)d[p]=o.charCodeAt(p);return u}let i=e.getContext("2d").getImageData(0,0,e.width,e.height),n=new ArrayBuffer(i.data.byteLength);return new Uint8Array(n).set(new Uint8Array(i.data.buffer,i.data.byteOffset,i.data.byteLength)),n}function Cy(e,t,r,i={}){const{foreground:n="light",thresh:a=127,minArea:s=1,maxArea:o=1/0,padding:u,scale:d=1}=i;let p=new Uint8Array(t*r),h=[],f=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],m=y=>{let $=e[y]??0;return n==="light"?$>a:$<=a};for(let y=0;y<r;y++)for(let $=0;$<t;$++){let x=y*t+$;if(p[x]||(p[x]=1,!m(x*4)))continue;let b=[x],_=$,T=$,I=y,k=y,C=0;for(;b.length>0;){let z=b.pop();if(z===void 0)break;C++;let v=z%t,B=(z-v)/t;v<_?_=v:v>T&&(T=v),B<I?I=B:B>k&&(k=B);for(const[P,F]of f){let G=v+P,q=B+F;if(G<0||G>=t||q<0||q>=r)continue;let A=q*t+G;p[A]||(p[A]=1,m(A*4)&&b.push(A))}}if(C>=s&&C<=o){let z=_,v=I,B=T+1,P=k+1;if(u){let F=P-v,G=Math.round(F*(u.vertical??0)),q=Math.round(F*(u.horizontal??0));z=Math.max(0,z-q),v=Math.max(0,v-G),B=Math.min(t,B+q),P=Math.min(r,P+G)}d!==1&&(z=Math.max(0,Math.round(z*d)),v=Math.max(0,Math.round(v*d)),B=Math.round(B*d),P=Math.round(P*d)),h.push({bbox:{x0:z,y0:v,x1:B,y1:P},area:C})}}return h}class Jh{_canvas;constructor(t){this._canvas=t}get width(){return this._canvas.width}get height(){return this._canvas.height}resize(t){const{width:r,height:i}=t;let n=tt().createCanvas(r,i);return n.getContext("2d").drawImage(this._canvas,0,0,r,i),this._canvas=n,this}grayscale(){const{width:t,height:r}=this._canvas;let i=this._canvas.getContext("2d").getImageData(0,0,t,r),n=i.data;for(let s=0;s<n.length;s+=4){let o=Math.round(.299*(n[s]??0)+.587*(n[s+1]??0)+.114*(n[s+2]??0));n[s]=o,n[s+1]=o,n[s+2]=o}let a=tt().createCanvas(t,r);return a.getContext("2d").putImageData(i,0,0),this._canvas=a,this}convert(t={}){const{alpha:r=1,beta:i=0}=t;if(r===1&&i===0)return this;const{width:n,height:a}=this._canvas;let s=this._canvas.getContext("2d").getImageData(0,0,n,a),o=s.data;for(let d=0;d<o.length;d+=4)o[d]=Math.round((o[d]??0)*r+i),o[d+1]=Math.round((o[d+1]??0)*r+i),o[d+2]=Math.round((o[d+2]??0)*r+i);let u=tt().createCanvas(n,a);return u.getContext("2d").putImageData(s,0,0),this._canvas=u,this}invert(){const{width:t,height:r}=this._canvas;let i=this._canvas.getContext("2d").getImageData(0,0,t,r),n=i.data;for(let s=0;s<n.length;s+=4)n[s]=255-(n[s]??0),n[s+1]=255-(n[s+1]??0),n[s+2]=255-(n[s+2]??0);let a=tt().createCanvas(t,r);return a.getContext("2d").putImageData(i,0,0),this._canvas=a,this}threshold(t={}){const{thresh:r=127,maxValue:i=255}=t,{width:n,height:a}=this._canvas;let s=this._canvas.getContext("2d").getImageData(0,0,n,a),o=s.data;for(let d=0;d<o.length;d+=4){let h=(o[d]===o[d+1]&&o[d+1]===o[d+2]?o[d]??0:Math.round(.299*(o[d]??0)+.587*(o[d+1]??0)+.114*(o[d+2]??0)))>r?i:0;o[d]=h,o[d+1]=h,o[d+2]=h}let u=tt().createCanvas(n,a);return u.getContext("2d").putImageData(s,0,0),this._canvas=u,this}border(t={}){const{size:r=10,color:i="white"}=t,{width:n,height:a}=this._canvas;let s=tt().createCanvas(n+r*2,a+r*2),o=s.getContext("2d");return o.fillStyle=i,o.fillRect(0,0,s.width,s.height),o.drawImage(this._canvas,r,r),this._canvas=s,this}rotate(t){const{angle:r,cx:i=this._canvas.width/2,cy:n=this._canvas.height/2}=t;if(r===0)return this;const{width:a,height:s}=this._canvas;let o=tt().createCanvas(a,s),u=o.getContext("2d");return u.save(),u.translate(i,n),u.rotate(-r*Math.PI/180),u.drawImage(this._canvas,-i,-n),u.restore(),this._canvas=o,this}findRegions(t={}){const{width:r,height:i}=this._canvas;let n=this._canvas.getContext("2d").getImageData(0,0,r,i).data;return Cy(n,r,i,t)}toCanvas(){return this._canvas}static async prepareCanvas(t){return ky(t)}static async prepareBuffer(t){return Ey(t)}}Ty(Qh);class xa{pathSeparator="/";ort=xh;createCanvas(t,r){let i=tt().createCanvas(t,r);return i.getContext.bind(i)("2d",{willReadFrequently:!0}),i}isCanvas(t){return!!t&&typeof t.getContext=="function"}async loadResource(t,r){if(t instanceof ArrayBuffer)return t;let i=typeof t=="string"?t:r,n=await fetch(i,{referrerPolicy:"no-referrer"});if(!n.ok)throw new Error(`Failed to fetch resource from ${i}`);return n.arrayBuffer()}async saveDebugImage(t,r,i){return Promise.resolve()}canvas={prepareCanvas:t=>Jh.prepareCanvas(t),createProcessor:t=>new Jh(t),getToolkit:()=>Yt.getInstance()}}function zy(){return`https://cdn.jsdelivr.net/npm/onnxruntime-web@${me.versions.web??me.versions.common}/dist/`}function ef(){return typeof globalThis.WorkerGlobalScope=="function"}function Ay(){!(typeof window<"u"||ef())||me.wasm.wasmPaths||(me.wasm.wasmPaths=zy())}Ay();async function Oy(){if(typeof navigator>"u")return!1;let e=navigator;if(!e.gpu||typeof e.gpu.requestAdapter!="function")return!1;try{let t=await e.gpu.requestAdapter();return t!=null}catch{return!1}}async function My(){return await Oy()?["webgpu","wasm"]:["wasm"]}class tf extends Ch{constructor(t,r={},i={}){super(new xa,t,r,i,"canvas-native")}}let By=0,Ry="<unk>",Sa=8,Dy=1.5,Ny=2.5;function rf(e){return/\p{L}/u.test(e)?0:/\p{N}/u.test(e)?1:2}function Py(e,t){if(e.length<4)return;let r=[];for(let s=1;s<t.length;s++)r.push((t[s]??0)-(t[s-1]??0));let i=[...r].sort((s,o)=>s-o),n=i[Math.floor(i.length/2)]??0;if(n<=0)return;let a=i.find(s=>s>0)??0;if(!(a<=0))for(let s=e.length-1;s>=1;s--){let o=t[s-1]??0,u=t[s]??0,d=rf(e[s]??"")===rf(e[s-1]??"")?Ny:Dy;u-o>n+d*a&&e[s]!==" "&&e[s-1]!==" "&&e[s]!==e[s-1]&&(e.splice(s,0," "),t.splice(s,0,(o+u)/2))}}let Uy=65248,Ly=/[\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/;function Wy(e,t){for(let r=e.length-1;r>=1;r--)e[r]===" "&&e[r-1]===" "&&(e.splice(r,1),t.splice(r,1));if(!Ly.test(e.join("")))for(let r=0;r<e.length;r++){let i=e[r]?.codePointAt(0)??0;i>=65281&&i<=65374?e[r]=String.fromCodePoint(i-Uy):i===12288&&(e[r]=" ")}}function nf(e,t,r,i,n=!1){let a=i.length,s=a-1,o=[],u=-1,d=0,p=0,h=[];for(let m=0;m<t;m++){let y=m*r,$=e[y],x=0;for(let b=1;b<r;b++){let _=e[y+b];_>$&&($=_,x=b)}if(x===By||x===u){u=x;continue}if(x>=0&&x<a){n&&x!==s&&(e[y+s]??0)>.001&&o[o.length-1]!==" "&&(o.push(" "),h.push((m+.5)/t));let b=i[x]??"";x===s?b!==Ry&&(o.push(" "),d+=$,p++,h.push((m+.5)/t)):(o.push(b),d+=$,p++,h.push((m+.5)/t))}u=x}Py(o,h),Wy(o,h);let f=p>0?d/p:0;return{text:o.join(""),confidence:f,positions:h}}function qy(e){let t=e.length;for(;t>0&&e[t-1]==="";)t--;return e.slice(0,t)}function af(e,t){if(e.length===t)return e;let r=qy(e);if(r.length===t)return r;let i=["",...r[0]===""?r.slice(1):r];return i.length===t-1&&i.push(""),i}function Vy(e,t,r,i=!1,n=!1){let a=e.data,s=e.dims,o=s[1],u=s[2]??r;if(!t)return{text:"",confidence:0,positions:[]};let d=af(t,u);return d.length!==u&&i&&console.warn(`Warning: Model output classes (${u}) does not match dictionary length (${t.length}).
 Consider using our model & dictionary catalogue at https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models.`),nf(a,o,u,d,n)}function Gy(e,t,r,i,n=!1){let a=af(i,r);return nf(e,t,r,a,n)}async function sf(e,t,r,i){let n=e.width,a=e.height;if(a===0||n===0)throw new Error(`Crop dimensions are zero: ${n}x${a}`);let s=n/a,o=Math.max(Sa,Math.round(t*s));if(r){let p=new r.ImageProcessor(e);try{p.resize({width:o,height:t});let h=p.toMat();return h.isContinuous()&&(h.channels()===4||h.channels()===1)?{imageTensor:Hy(h,o,t),tensorWidth:o,tensorHeight:t}:{imageTensor:of(p.toCanvas(),o,t),tensorWidth:o,tensorHeight:t}}finally{p.destroy()}}let u=i(e).resize({width:o,height:t});return{imageTensor:Fy(u,o,t),tensorWidth:o,tensorHeight:t}}function Fy(e,t,r){let i=e.toCanvas();return of(i,t,r)}function of(e,t,r){let a=e.getContext("2d").getImageData(0,0,t,r).data,s=r*t,o=new Float32Array(3*s),u=1/127.5;for(let d=0,p=0;d<s;d++,p+=4)o[d]=(a[p]??0)*u-1;return o.copyWithin(s,0,s),o.copyWithin(s*2,0,s),o}function Hy(e,t,r){let i=e.channels(),n=e.data,a=r*t,s=new Float32Array(3*a),o=1/127.5;for(let u=0,d=0;u<a;u++,d+=i)s[u]=n[d]*o-1;return s.copyWithin(a,0,a),s.copyWithin(a*2,0,a),s}async function Ta(e,t,r){let i=t.options.imageHeight??48,n=Math.max(1,t.options.recBatchSize??6),a=r??t.options.charactersDictionary??[],s=t.options.spaceRecovery??!1,o=t.engine==="opencv"?t.platform.imageProcessor:void 0,u=await Promise.all(e.map(h=>sf(h,i,o,t.platform.canvas.createProcessor.bind(t.platform.canvas)))),d=u.map((h,f)=>f).sort((h,f)=>{let m=u[h]?.tensorWidth??0,y=u[f]?.tensorWidth??0;return m-y}),p=Array.from({length:e.length});for(let h=0;h<d.length;h+=n){let f=d.slice(h,h+n),m=Math.max(...f.map(b=>u[b]?.tensorWidth??1)),y=i*m,$=new Float32Array(f.length*3*y);f.forEach((b,_)=>{let T=u[b];if(!T)return;let I=_*3*y;for(let k=0;k<3;k++)for(let C=0;C<i;C++){let z=(k*i+C)*T.tensorWidth,v=I+(k*i+C)*m;$.set(T.imageTensor.subarray(z,z+T.tensorWidth),v);let B=T.imageTensor[z+T.tensorWidth-1]??0;$.fill(B,v+T.tensorWidth,v+m)}});let x;try{x=new t.platform.ort.Tensor("float32",$,[f.length,3,i,m]);let b=await t.runInference(x);const[,_,T]=b.dims;let I=b.data,k=(_??0)*(T??0);f.forEach((C,z)=>{let v=(u[C]?.tensorWidth??m)/m,B=Math.max(1,Math.min(_??0,Math.ceil((_??0)*v)));p[C]=Gy(I.subarray(z*k,z*k+B*(T??0)),B,T??0,a,s)})}finally{x?.dispose()}}return p}function jy(e){let r=e.inputMetadata?.[0]?.shape?.[0];return typeof r!="number"||r<0}function Ia(e,t){if(!(t.options.rotateVerticalCrops??!0)||e.height/e.width<1.5)return e;let r=t.platform.createCanvas(e.height,e.width),i=r.getContext("2d");return i.translate(0,e.width),i.rotate(-Math.PI/2),i.drawImage(e,0,0),r}function ei(e,t,r){return r.getToolkit().crop({bbox:{x0:t.x,y0:t.y,x1:t.x+t.width,y1:t.y+t.height},canvas:e})}async function Ky(e,t,r){let i=t.options.imageHeight??48,n=t.engine==="opencv"?t.platform.imageProcessor:void 0;const{imageTensor:a,tensorWidth:s,tensorHeight:o}=await sf(e,i,n,t.platform.canvas.createProcessor.bind(t.platform.canvas));let u;try{u=new t.platform.ort.Tensor("float32",a,[1,3,o,s]);let d=await t.runInference(u),p=r??t.options.charactersDictionary??[];return Vy(d,p,s,t.debugging.verbose)}finally{u?.dispose()}}function ti(e){return[...e].sort((t,r)=>Math.abs(t.box.y-r.box.y)<(t.box.height+r.box.height)/4?t.box.x-r.box.x:t.box.y-r.box.y)}async function Zy(e,t,r,i,n){let a=r.debugging.debugFolder?`${r.debugging.debugFolder}${r.platform.pathSeparator}crops`:"";if(r.debugging.debug&&a){let o=r.platform.canvas.getToolkit();"clearOutput"in o&&typeof o.clearOutput=="function"&&o.clearOutput(a)}if(!r.debugging.debug){let o=t.map(({box:p})=>Ia(ei(e,p,r.platform.canvas),r)),u=await Ta(o,r,n),d=t.map(({box:p},h)=>({text:u[h]?.text??"",box:p,confidence:u[h]?.confidence??0}));return ti(d)}let s=[];for(const{box:o,index:u}of t){let d=await i(e,o,u,t.length,a,n);d!==null&&s.push(d)}return ti(s)}async function Xy(e,t,r,i){let n=Mh(t),a=[],s=[];for(let d of n){let p=d[0];if(p)if(d.length===1)s.push(Ia(ei(e,p.box,r.platform.canvas),r)),a.push({lineBoxes:d,cropWidths:null});else{const{mergedCanvas:h,cropWidths:f}=Rh(e,d,r.platform.createCanvas.bind(r.platform),r.platform.canvas);s.push(h),a.push({lineBoxes:d,cropWidths:f})}}let o=await Ta(s,r,i),u=[];return a.forEach((d,p)=>{let h=o[p];if(h)if(d.cropWidths===null){let f=d.lineBoxes[0];f&&u.push({text:h.text,box:f.box,confidence:h.confidence})}else{let f=Dh(h.text,h.positions,d.cropWidths);for(let m=0;m<d.lineBoxes.length;m++){let y=d.lineBoxes[m];y&&u.push({text:(f[m]??"").trim(),box:y.box,confidence:h.confidence})}}}),ti(u)}async function Yy(e,t,r,i){let n=Mh(t),a=r.options.imageHeight??48,s=20,o=[];for(let y of n)if(y.length===1){let $=y[0];if(!$)continue;let x=ei(e,$.box,r.platform.canvas);o.push({canvas:x,boxes:y,cropWidths:[x.width]})}else{const{mergedCanvas:$,cropWidths:x}=Rh(e,y,r.platform.createCanvas.bind(r.platform),r.platform.canvas);o.push({canvas:$,boxes:y,cropWidths:x})}let u=o.map(({canvas:y,boxes:$,cropWidths:x},b)=>{let _=y.width/y.height,T=Math.max(Sa,Math.round(a*_));return{canvas:y,boxes:$,cropWidths:x,resizedWidth:T,originalHeight:y.height,index:b}}),d=Math.max(...u.map(y=>y.resizedWidth)),p=r.options.crossLineWidthFactor??1.5,h=Math.round(d*p),f=ay(u,y=>y.resizedWidth,h,s),m=[];for(let y of f){let $=[...y].sort((q,A)=>q.index-A.index),x=Math.max(...$.map(q=>q.originalHeight)),b=$.map(q=>{if(q.originalHeight>=x)return q.resizedWidth;let A=x/q.originalHeight;return Math.max(Sa,Math.round(q.resizedWidth*A))}),T=b.reduce((q,A)=>q+A,0)+s*($.length-1),I=r.platform.createCanvas(T,a),k=I.getContext("2d");k.fillStyle="white",k.fillRect(0,0,T,a);let C=0;for(let q=0;q<$.length;q++){let A=$[q],N=b[q];A===void 0||N===void 0||(k.drawImage(A.canvas,0,0,A.canvas.width,A.canvas.height,C,0,N,a),C+=N,q<$.length-1&&(C+=s))}const{text:z,confidence:v,positions:B}=await Ky(I,r,i);let P=[],F=[];for(let q=0;q<$.length;q++){let A=$[q],N=b[q];if(!A||N===void 0)continue;let X=N/A.canvas.width;for(let U=0;U<A.boxes.length;U++){let ie=A.boxes[U];if(!ie)continue;let re=(A.cropWidths[U]??0)*X;U===A.boxes.length-1&&q<$.length-1&&(re+=s),P.push(re),F.push(ie)}}let G=Dh(z,B,P);for(let q=0;q<F.length;q++){let A=F[q];A&&m.push({text:(G[q]??"").trim(),box:A.box,confidence:v})}}return ti(m)}class Qy{options;debugging;session;platform;engine;constructor(t,r,i={},n={},a="opencv"){this.platform=t,this.session=r,this.options={...ma,...i},this.debugging={...Yr,...n},a==="opencv"&&!this.platform.imageProcessor?this.engine="canvas-native":this.engine=a}log(t){this.debugging.verbose&&console.log(`[RecognitionService] ${t}`)}async run(t,r,i,n="per-line",a){this.log("Starting text recognition process");try{let s;this.platform.isCanvas(t)?s=t:this.engine==="opencv"&&this.platform.imageProcessor?s=await this.platform.imageProcessor.prepareCanvas(t):s=await this.platform.canvas.prepareCanvas(t);let o=this.filterValidBoxes(r);if(o.length===0)return[];const{canvas:u,ratio:d}=this.buildCropCanvas(s);let p=d===1?o:o.map(y=>({...y,box:lf(y.box,d)})),h=this.buildContext(a),f;switch(n){case"cross-line":f=await Yy(u,p,h,i);break;case"per-line":f=await Xy(u,p,h,i);break;case"per-box":default:f=await Zy(u,p,h,(y,$,x,b,_,T)=>this.processBox(y,$,x,b,_,h,T),i)}d!==1&&(f=f.map(y=>({...y,box:lf(y.box,1/d)})));let m=a?.minimumConfidence??this.options.minimumConfidence??ma.minimumConfidence??uf;return m>uf?f.filter(y=>{let $=/[\p{L}\p{N}]/u.test(y.text)?m:Math.min(Jy,m+tw);return y.confidence>=$}):f}catch(s){return console.error("Error during text recognition:",s instanceof Error?s.message:String(s)),[]}}buildContext(t){let r={...this.options,...t?.spaceRecovery!==void 0?{spaceRecovery:t.spaceRecovery}:{},...t?.rotateVerticalCrops!==void 0?{rotateVerticalCrops:t.rotateVerticalCrops}:{},...t?.recBatchSize!==void 0?{recBatchSize:t.recBatchSize}:{}};return{platform:this.platform,options:jy(this.session)?r:{...r,recBatchSize:ew},debugging:this.debugging,engine:this.engine,runInference:i=>this.runInference(i)}}filterValidBoxes(t){return t.map((r,i)=>({box:r,index:i})).filter(({box:r,index:i})=>this.isValidBox(r,i))}buildCropCanvas(t){const{width:r,height:i}=t;let n=this.options.maxCropSourceSideLength??2e3;const{width:a,height:s,ratio:o}=ba(r,i,n);if(o===1)return{canvas:t,ratio:1};let u=this.platform.createCanvas(a,s);return u.getContext("2d").drawImage(t,0,0,r,i,0,0,a,s),{canvas:u,ratio:o}}async processBox(t,r,i,n,a,s,o){let u=Date.now();try{let d=Ia(ei(t,r,this.platform.canvas),s);const[p]=await Ta([d],s,o);let h=p?.text??"",f=p?.confidence??0;if(this.debugging.debug&&a){await this.platform.saveDebugImage(d,`crop_${String(i).padStart(3,"0")}.png`,a);let m=Date.now()-u;this.log(`Box ${i+1}/${n}: [x:${r.x}, y:${r.y}, w:${r.width}, h:${r.height}]
	 -> "${h}" (processed in ${m}ms)
`)}return{text:h,box:r,confidence:f}}catch(d){let p=d instanceof Error?d:new Error(String(d));return console.error(`Error processing box ${i+1}: ${p.message}`,p.stack),null}}isValidBox(t,r){return t.width<=0||t.height<=0?(console.warn(`Skipping invalid box ${r+1}: w=${t.width}, h=${t.height}`),!1):!0}async runInference(t){let r=this.options.mainThreadYieldMs??0;r>0&&await new Promise(o=>setTimeout(o,r));let i={x:t},n=await this.session.run(i),a=Object.keys(n)[0],s=a?n[a]:void 0;if(!s)throw new Error(`Recognition output tensor '${a}' not found. Available keys: ${Object.keys(n)}`);return s}}let uf=0,Jy=1,ew=1,tw=.3;function lf(e,t){return{x:Math.round(e.x*t),y:Math.round(e.y*t),width:Math.max(1,Math.round(e.width*t)),height:Math.max(1,Math.round(e.height*t))}}function rw(e,t=typeof window<"u"&&!ef()){return t?{mainThreadYieldMs:N0,...e}:e}class df extends Qy{constructor(t,r={},i={}){super(new xa,t,rw(r),i,"canvas-native")}}let iw={graphOptimizationLevel:"all"};class nw extends vy{constructor(t){super(new xa,t),(this.options.session===void 0||Object.keys(this.options.session).length===0)&&(this.options.session=iw)}async initSessions(){throw new Error("Initialization is handled proactively in PaddleOcrService. Call initialize() instead.")}async _loadResource(t,r){if(t instanceof ArrayBuffer)return this.log("Loading resource from ArrayBuffer"),t;let i=typeof t=="string"?t:r;return this.log(`Fetching resource from URL: ${i}`),kh(i)}async _resolveSessionExecutionProviders(){let t=this.options.session??{};if(t.executionProviders&&t.executionProviders.length>0){this.log(`Using user-provided executionProviders: ${JSON.stringify(t.executionProviders)}`);return}let r=await My();this.options.session={...t,executionProviders:r},this.log(`Resolved executionProviders: ${JSON.stringify(r)}`)}async _createSession(t){return Sy(xh,t,this.options.session,r=>console.warn(`[PaddleOcrService] ${r}`),r=>this.options.session=r)}async initialize(){try{this.log("Initializing PaddleOcrService (Web)..."),await this._resolveSessionExecutionProviders();const[t,r,i]=await Promise.all([this._loadResource(this.options.model?.detection,Xt.detection),this._loadResource(this.options.model?.recognition,Xt.recognition),this._loadResource(this.options.model?.charactersDictionary,Xt.charactersDictionary)]),[n,a]=await Promise.all([this._createSession(new Uint8Array(t)),this._createSession(new Uint8Array(r)),this.initializeUnwarping((o,u)=>this._loadResource(o,u),o=>this._createSession(o))]);this.detectionSession=n,this.recognitionSession=a,this.options.model&&(this.options.model.detection=t),this.options.model&&(this.options.model.recognition=r),this.log(`Detection ONNX model loaded successfully
	input: ${n.inputNames}
	output: ${n.outputNames}`),this.log(`Recognition ONNX model loaded successfully
	input: ${a.inputNames}
	output: ${a.outputNames}`);let s=wa(i);if(s.length===0)throw new Error("Character dictionary is empty or could not be loaded.");this.options.model&&(this.options.model.charactersDictionary=i),this.options.recognition&&(this.options.recognition.charactersDictionary=s),this.log(`Character dictionary loaded with ${s.length} entries.`),this.detector=new tf(n,this.options.detection,this.options.debugging),this.recognitor=new df(a,this.options.recognition,this.options.debugging),this.options.model&&(this.options.model.detection=void 0),this.options.model&&(this.options.model.recognition=void 0)}catch(t){throw console.error("Failed to initialize PaddleOcrService Web:",t),t}}async changeDetectionModel(t){this.log("Changing detection model...");let r=await this._loadResource(t,Xt.detection);await this.detectionSession?.release(),this.detectionSession=await this._createSession(new Uint8Array(r)),this.detector=new tf(this.detectionSession,this.options.detection,this.options.debugging),this.options.model&&(this.options.model.detection=r),this.log("Detection model changed successfully.")}async changeRecognitionModel(t){this.log("Changing recognition model...");let r=await this._loadResource(t,Xt.recognition);await this.recognitionSession?.release(),this.recognitionSession=await this._createSession(new Uint8Array(r)),this.recognitor=new df(this.recognitionSession,this.options.recognition,this.options.debugging),this.options.model&&(this.options.model.recognition=r),this.log("Recognition model changed successfully.")}async changeTextDictionary(t){this.log("Changing text dictionary...");let r=await this._loadResource(t,Xt.charactersDictionary),i=wa(r);if(i.length===0)throw new Error("Character dictionary is empty or could not be loaded.");this.options.model&&(this.options.model.charactersDictionary=r),this.options.recognition&&(this.options.recognition.charactersDictionary=i),this.log(`Character dictionary changed successfully with ${i.length} entries.`)}async recognize(t,r){return super.recognize(t,r)}}async function aw(e,t){const r=Math.max(0,Math.round(t.x*t.dpr)),i=Math.max(0,Math.round(t.y*t.dpr)),n=Math.min(e.width-r,Math.max(1,Math.round(t.width*t.dpr))),a=Math.min(e.height-i,Math.max(1,Math.round(t.height*t.dpr))),s=new OffscreenCanvas(n,a),o=s.getContext("2d");if(!o)throw new Error("OffscreenCanvas 2D context unavailable");return o.drawImage(e,r,i,n,a,0,0,n,a),s.convertToBlob({type:"image/png"})}async function sw(e){const t=await e.arrayBuffer(),r=new Uint8Array(t);let i="";for(let n=0;n<r.length;n++)i+=String.fromCharCode(r[n]);return`data:image/png;base64,${btoa(i)}`}const ow="aAàÀảẢãÃáÁạẠăĂằẰẳẲẵẴắẮặẶâÂầẦẩẨẫẪấẤậẬbBcCdDđĐeEèÈẻẺẽẼéÉẹẸêÊềỀểỂễỄếẾệỆfFgGhHiIìÌỉỈĩĨíÍịỊjJkKlLmMnNoOòÒỏỎõÕóÓọỌôÔồỒổỔỗỖốỐộỘơƠờỜởỞỡỠớỚợỢpPqQrRsStTuUùÙủỦũŨúÚụỤưƯừỪửỬữỮứỨựỰvVwWxXyYỳỲỷỶỹỸýÝỵỴzZ0123456789!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~ ",Qt=64,pf=4,uw=32,lw=1600,cf=0;let ri=null;async function dw(e,t,r){return ri||(ri=(async()=>{me.wasm.wasmPaths=e,me.wasm.numThreads=1;const i=new nw({model:{detection:`${t}PP-OCRv6_tiny_det.ort`,recognition:`${t}PP-OCRv6_tiny_rec.ort`,charactersDictionary:`${t}ppocrv6_tiny_dict.txt`},session:{executionProviders:["wasm"],graphOptimizationLevel:"all"}});await i.initialize();const n=await kr.create(r,{executionProviders:["wasm"],graphOptimizationLevel:"all"}),a=n.inputNames[0];return{detector:i,recognizer:n,inputName:a}})().catch(i=>{throw ri=null,i})),ri}function pw(e,t){const r=Math.ceil(Qt*e/Math.max(1,t)),i=Math.ceil(r/pf)*pf;return Math.max(uw,Math.min(i,lw))}function cw(e){if(e.length<=1)return e;const t=[...e].sort((i,n)=>i.y-n.y||i.x-n.x),r=[];for(const i of t){const n=i.y+i.height/2,a=r.find(s=>{const o=s[0],u=o.y+o.height/2;return Math.abs(n-u)<Math.max(o.height,i.height)*.55});a?a.push(i):r.push([i])}return r.map(i=>{const n=Math.min(...i.map(u=>u.x)),a=Math.min(...i.map(u=>u.y)),s=Math.max(...i.map(u=>u.x+u.width)),o=Math.max(...i.map(u=>u.y+u.height));return{x:n,y:a,width:s-n,height:o-a}})}function hw(e,t){const i=Math.max(0,Math.floor(t.x-4)),n=Math.max(0,Math.floor(t.y-4)),a=Math.min(e.width,Math.ceil(t.x+t.width+4)),s=Math.min(e.height,Math.ceil(t.y+t.height+4)),o=Math.max(1,a-i),u=Math.max(1,s-n),d=pw(o,u),h=new OffscreenCanvas(d,Qt).getContext("2d");h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.drawImage(e,i,n,o,u,0,0,d,Qt);const{data:f}=h.getImageData(0,0,d,Qt),m=Qt*d,y=new Float32Array(3*m);for(let $=0;$<m;$++){const x=$*4;y[$]=(f[x]/255-.5)/.5,y[m+$]=(f[x+1]/255-.5)/.5,y[2*m+$]=(f[x+2]/255-.5)/.5}return new Ve("float32",y,[1,3,Qt,d])}function fw(e,t){const r=t.length===3?t[1]:t[0],i=t.length===3?t[2]:t[1];let n=-1,a="",s=0,o=0;for(let u=0;u<r;u++){const d=u*i;let p=-1/0,h=0;for(let f=0;f<i;f++){const m=e[d+f];m>p&&(p=m,h=f)}if(h!==cf){let f=0;for(let m=0;m<i;m++)f+=Math.exp(e[d+m]-p);s+=1/f,o++}if(h!==n&&h!==cf){const f=ow[h-1];f!==void 0&&(a+=f)}n=h}return{text:a.trim(),conf:o>0?s/o:0}}self.addEventListener("message",async e=>{const{id:t,warmupOnly:r,imageDataUrl:i,cropRect:n,ortWasmPath:a,paddleModelBaseUrl:s,vieSvtrModelUrl:o}=e.data,u=performance.now();try{const d=performance.now(),{detector:p,recognizer:h,inputName:f}=await dw(a,s,o),m=Math.round(performance.now()-d);if(r){self.postMessage({id:t,totalMs:Math.round(performance.now()-u)});return}if(!i)throw new Error("Missing image data");const $=await(await fetch(i)).blob(),x=await createImageBitmap($),b=x.width,_=x.height,T=$.size;let I=0,k,C=$,z=x;if(n){const ie=performance.now();k=await aw(x,n),x.close(),C=k,z=await createImageBitmap(k),I=Math.round(performance.now()-ie)}const v=performance.now(),B=await C.arrayBuffer(),P=await p.detect(B),F=P.boxes&&P.boxes.length>0?cw(P.boxes):[{x:0,y:0,width:z.width,height:z.height}],G=[];let q=0;for(const ie of F){const re=hw(z,ie),L=(await h.run({[f]:re}))[h.outputNames[0]],{text:H,conf:K}=fw(L.data,L.dims);H&&(G.push(H),q+=K)}const A=Math.round(performance.now()-v);z.close();const N=k?await sw(k):void 0,X=G.length>0?Math.round(q/G.length*100):0,U=Math.round(performance.now()-u);self.postMessage({id:t,text:G.join(`
`),confidence:X,originalDataUrl:N,totalMs:U,timing:{preprocessMs:I,initMs:m,recognizeMs:A,totalMs:U,passUsed:1,srcWidth:b,srcHeight:_,srcBytes:T}})}catch(d){self.postMessage({id:t,error:d instanceof Error?d.message:"VieSVTR OCR failed"})}})})();
