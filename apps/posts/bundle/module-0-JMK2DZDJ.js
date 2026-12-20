import{a as U}from"./chunk-JHNMGWIY.js";import{a as tc}from"./chunk-PQLN4WFH.js";import{D as Fn,U as Zl,V as ec,a as Ys,b as Bo,c as At,d as Kl,e as xe,n as Ae,na as Ce,o as je,oa as at,pa as bt,q as ce,qa as qo,ra as sc,s as Yl,sa as nc,ta as rc,ua as W,x as Gl}from"./chunk-4ULCCZLF.js";import"./chunk-AMJUQETR.js";import{a as Ue,b as ne,c as Te,d as oc,e as ds,f as us,g as yt,h as ps,i as Gs,j as Un,k as ms,m as Vn,n as Bn}from"./chunk-4TKZ7C6W.js";import{B as Ql,C as Jl,D as Xl,a as Tl,b as Je,c as Il,d as _t,e as El,f as Dl,h as ot,i as Ws,j as as,k as ls,l as Ol,m as Cl,n as Ml,o as Pl,p as Nn,q as jn,r as jo,s as St,t as jl,u as zl,v as Fl,w as zo,x as Ul,y as zn,z as N}from"./chunk-J5O6TOKO.js";import{a as Hs,b as Ks,c as gt,i as it,j as No,k as Rn,l as Ln,m as Rl,n as Ll,o as Nl}from"./chunk-YBI3YIHO.js";import{e as Lo,h as Vl,j as Bl,k as Fo,n as ql,o as Uo,p as Wl,q as Hl,s as ve,t as Vo,u as q}from"./chunk-POGLCZHN.js";import{a as qn,b as hs}from"./chunk-OHFVLBGN.js";import{a as _l,d as u,j as P,m as l,n as qs,p as Al,s as V,t as I,u as is}from"./chunk-LRVWTZ2R.js";import{c as Fe,d as Sl,e as Ro}from"./chunk-W3AUBLU2.js";import{a as fe}from"./chunk-HYY52EYC.js";import{ja as Ut,pa as cs}from"./chunk-VGC22SII.js";import"./chunk-SQE76S5B.js";var Wo=class{values={};string(t){let s=this.values[t];return typeof s=="string"?s:void 0}flag(t){return this.values[t]===!0}list(t){let s=this.values[t];return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}},Ho=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Wo;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let s=t.locales??[];if(this.locales=s.length>0?[...s]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=Lo(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let n={};n.main={};let r=t.stores??{};for(let i of Object.keys(r))n[i]=r[i]??{};this.stores=n,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let o=t.profiles??{};for(let i of Object.keys(o))if(!/^[a-z][a-z0-9-]*$/.test(i))throw new Error(`The profile name "${i}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=o,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},ic=e=>new Ho(e);var Tt=(e,t,s)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,s),()=>e.removeEventListener?.(t,s);if(typeof e.on=="function"){let n=e.on(t,s);return typeof n=="function"?n:()=>{}}throw new TypeError("port has no addEventListener or on")};var Tg=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},n=JSON.parse(JSON.stringify(e)??"{}");if(typeof n=="object"&&n!==null&&!Array.isArray(n)){let r=n;for(let o of Object.keys(r))t[o]=r[o]}return t},Ig=e=>{let t=new Error(e.message);t.name=e.name;for(let s of Object.keys(e))s!=="name"&&s!=="message"&&Reflect.set(t,s,e[s]);return t},Wn=e=>e.data,ac=(e,t)=>({dispose:Tt(e,"message",n=>{let r=Wn(n);if(typeof r!="object"||r===null)return;let o=r;if(o.kind!=="request"||typeof o.id!="string"||typeof o.name!="string")return;let i=o.id,a=o.name,c=o.payload,d=f=>e.postMessage(f),p=t[a];if(typeof p!="function"){d({kind:"response",id:i,ok:!1,error:{name:"Error",message:"unknown request"}});return}let g={progress:f=>e.postMessage({kind:"progress",id:i,value:f})};Promise.resolve().then(()=>p(c,g)).then(f=>d({kind:"response",id:i,ok:!0,value:f}),f=>d({kind:"response",id:i,ok:!1,error:Tg(f)}))})}),Hn=(e,t={})=>{let s=t.timeoutMs??5e3,n=t.idPrefix??"",r=0,o=!1,i=new Map,a=v=>{let _=i.get(v);if(_)return i.delete(v),_.timer!==null&&clearTimeout(_.timer),_},c=Tt(e,"message",v=>{let _=Wn(v);if(typeof _!="object"||_===null)return;let m=_;if(typeof m.id!="string")return;if(m.kind==="progress"){let b=i.get(m.id);b&&b.onProgress?.(m.value);return}if(m.kind!=="response")return;let h=a(m.id);h&&(m.ok?h.resolve(m.value):h.reject(Ig(m.error??{name:"Error",message:"the request failed"})))}),d=()=>{if(o)return;o=!0;let v=[...i.values()];i.clear();for(let _ of v)_.timer!==null&&clearTimeout(_.timer),_.reject(new Error(`rpc: closed with request "${_.name}" in flight`));c()},p=Tt(e,"error",d),g=Tt(e,"messageerror",d),f=(v,_,m={})=>{if(o)return Promise.reject(new Error(`rpc: request "${v}" sent after close`));let h=`${n}${r++}`,b=m.timeoutMs??s;return new Promise((x,E)=>{let L={name:v,resolve:x,reject:E,timer:null,onProgress:m.onProgress};b>0&&(L.timer=setTimeout(()=>{let T=a(h);T&&T.reject(new Error(`rpc: request "${v}" timed out after ${b}ms`))},b)),i.set(h,L);try{e.postMessage({kind:"request",id:h,name:v,payload:_},m.transfer)}catch(T){let z=a(h);z&&z.reject(T instanceof Error?T:new Error(String(T)))}})},y=(v,_,m={})=>{e.postMessage({kind:"request",id:`${n}${r++}`,name:v,payload:_},m.transfer)},w=()=>{p(),g()};return{request:f,post:y,close:()=>{d(),w()}}},Kn=(e,t)=>{let s=[],n=new Map,r=!1,o=0;for(let a of Object.keys(t)){let c=t[a];c!==void 0&&(n.set(a,c),s.push(c.on(d=>{r||e.postMessage({kind:"event",event:a,value:d})})))}let i=Tt(e,"message",a=>{let c=Wn(a);if(typeof c!="object"||c===null)return;let d=c;if(d.kind!=="event"||typeof d.event!="string")return;let p=n.get(d.event);if(!p){o++;return}r=!0;try{p.emit(d.value)}finally{r=!1}});return{dispose:()=>{i();for(let a of s)a()},ignored:()=>o}},Qs=(e,t,s,n)=>{let r=n.owner,o=[],i=!0;r&&o.push(s.subscribe(c=>{if(i){i=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let a=Tt(e,"message",c=>{let d=Wn(c);if(typeof d!="object"||d===null)return;let p=d;if(p.signal===t){if(r&&p.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:s.peek()});return}!r&&p.kind==="mirror"&&(s.value=p.value)}});return o.push(a),r||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of o)c()}}};var Eg=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","assistant.acting","tasks.done","terminal.data","terminal.exit","window.fullscreen","workout.control","workout.sample","workout.state"]);var lc=new WeakMap,cc=null,Yn=(e=3e3)=>new Promise(t=>{let s=Date.now(),n=()=>{let r=globalThis.carlos;if(r!==void 0){let o=lc.get(r);if(o!==void 0){cc=o,t(o.carlos);return}let i=Hn(r.port),a={};for(let f of Eg)a[f]=fe();Kn(r.port,a);let c=null,p={present:!0,ready:i.request("app.info",[]).then(f=>(f!==null&&typeof f=="object"&&(c=f),f)),can:f=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(f),request:(f,y,w)=>i.request(f,y===void 0?[]:y,w),on:(f,y)=>a[f]?.on(y)??(()=>{}),port:r.port},g={port:r.port,carlos:p};lc.set(r,g),cc=g,t(p)}else Date.now()-s>e?t(null):setTimeout(n,20)};n()});var Gn=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Dg=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),Qn=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(s=>s+s).join(""):null},gs=(e,t,s)=>{let[n,r]=[Gn(e),Gn(t)];return Dg(n.map((o,i)=>o*s+r[i]*(1-s)))},bs=e=>{let t=o=>{let i=o/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4},[s,n,r]=Gn(e);return .2126*t(s)+.7152*t(n)+.0722*t(r)},fs=(e,t)=>{let[s,n]=[bs(e),bs(t)].sort((r,o)=>o-r);return(s+.05)/(n+.05)};var Ko=(e,t,s)=>{for(let n=.5;n<=1;n+=.02){let r=gs(e,t,n);if(fs(r,t)>=s)return r}return e},dc=(e,t)=>{let[s,n,r]=Gn(e);return`rgba(${s}, ${n}, ${r}, ${t})`},Og=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),Cg=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Yo=(e,t="calm")=>{let s=e.roles??{},n=s.ground??e.ground??"";if(t==="bold"){let r=s.text??e.ink??"",o=bs(n)<.03?s.accent??e.accent??r:r;return{layer:o,layerText:n,layerText2:Ko(n,o,4.5),layerQuiet:gs(n,o,.1),layerPrimary:n,onLayerPrimary:o}}return e.scheme==="light"||bs(n)>.4?Cg:Og},uc=(e,t,s="calm")=>{let{ground:n,ink:r,accent:o,scheme:i}=e,a=p=>gs(r,n,p),c=fs(n,o)>=4.5?n:["#ffffff","#000000"].sort((p,g)=>fs(g,o)-fs(p,o))[0],d={ground:n,bar:a(.025),pane:a(.04),surface:a(.06),chrome:a(.09),raised:a(.11),field:gs("#000000",n,i==="dark"?.12:.05),hover:a(.14),scrim:dc(gs("#000000",n,.7),.6),text:r,text2:Ko(r,n,4.5),text3:Ko(r,n,3),accent:o,onAccent:c,accentSoft:dc(o,.2),accentText:fs(o,n)>=4.5?o:r,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...d,...Yo({...e,roles:d},s)}};var Js=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),pc="cobalt";var mc=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",gallery:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Mg=(e,t="calm")=>{let s=Js[e.scheme==="dark"?"night":"day"].roles;return uc(e,{secure:s.secure,warning:s.warning,danger:s.danger,shadow1:s.shadow1,shadow2:s.shadow2,shadow3:s.shadow3,shadow4:s.shadow4},t)},Jn=(e,t={})=>{let s=(typeof e=="string"?Js[e]:void 0)??Js[pc],n=t.layers==="bold"?"bold":"calm",r=Qn(t.ground),o=Qn(t.ink),i=Qn(t.accent);if(r===null&&o===null&&i===null)return{...s,roles:{...s.roles,...Yo(s,n)}};let a={scheme:r===null?s.scheme:bs(r)>.35?"light":"dark",ground:r??s.ground,ink:o??s.ink,accent:i??o??s.accent};return{...s,...a,roles:Mg(a,n)}};var Xn=e=>{let t=e.roles,s=r=>t[r]??"",n=Object.fromEntries(Object.entries(mc).map(([r,o])=>["app-"+r,e.apps[o]??o]));return{name:"carlos-"+e.id,canvas:{background:s("ground"),backdrop:s("scrim")},text:{color:s("text"),secondary:s("text2"),muted:s("text3"),accent:s("accentText")},color:{primary:s("accent"),"on-primary":s("onAccent"),"primary-soft":s("accentSoft"),bar:s("bar"),pane:s("pane"),surface:s("surface"),chrome:s("chrome"),raised:s("raised"),field:s("field"),hover:s("hover"),layer:s("layer"),"layer-text":s("layerText"),"layer-text-secondary":s("layerText2"),"layer-quiet":s("layerQuiet"),"layer-primary":s("layerPrimary"),"on-layer-primary":s("onLayerPrimary"),success:s("secure"),warning:s("warning"),danger:s("danger"),...e.apps,...n},border:{color:s("hover"),width:"1px"},shadow:{1:s("shadow1"),2:s("shadow2"),3:s("shadow3"),4:s("shadow4"),field:"none",box:s("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":s("hover"),"checked-track-background":s("accent"),"thumb-background":s("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":s("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:s("text2"),"hover-color":s("text"),"hover-background":s("hover"),"selected-background":s("accent"),"selected-color":s("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":s("text3"),shadow:"none","focus-shadow":"none","focus-background":s("field"),transition:"none"},search:{background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","icon-color":s("text3"),placeholder:s("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:s("hover"),color:s("text"),"default-hover-background":s("chrome"),"primary-background":s("accent"),"primary-border-color":s("accent"),"primary-color":s("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":s("text"),"track-background":s("hover")},"empty-state":{gap:"0",padding:"16px",color:s("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:s("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":s("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":s("text3"),"hover-background":s("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:s("raised"),"border-width":"0","text-gap":"2px","label-color":s("text"),"description-color":s("text2"),"control-gap":"12px"}}}};var j0=new Map(Object.entries(Js.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Pg=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","window.fullscreen","window.keepAwake","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Rg=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Lg=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Ng={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},hc=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,n=e<600?"phone":"desktop",r=e<600?"compact":e<1200?"medium":"expanded";return{mode:n,size:r,width:e,height:t,input:{touch:s,keyboard:!s,pointer:!s}}},jg={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},zg=Jn("night"),Fg={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Ug=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Vg={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Bg={present:!0,level:76,charging:"no"},qg=e=>{let t=e,s=new Set;return{get value(){return t},set value(n){if(!Object.is(t,n)){t=n;for(let r of[...s])r(t)}},peek:()=>t,subscribe:n=>(s.add(n),n(t),()=>s.delete(n))}},Wg=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",fc=({id:e,name:t,kind:s=Wg(e),answers:n={}})=>{let r=globalThis;if(r.carlos!==void 0||globalThis.top!==globalThis.self)return null;let i=typeof r.__carlosDev=="object"&&r.__carlosDev!==null?r.__carlosDev:{},a="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",d=new Map,p=S=>{try{let R=globalThis.localStorage?.getItem(S);if(R!==void 0)return R}catch{}return d.get(S)??null},g=(S,R)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(S,R);return}}catch{}d.set(S,R)},f={id:e,name:t,version:"dev",capabilities:[],window:typeof i.window=="string"?i.window:"dev-window",resumed:i.resumed===!0},y={...jg},w={layout:"lines",marks:"square"},v={top:44,bottom:62},_={name:"Alan"},m={messages:"names",task:"title",weather:!0,music:!0,live:!0},h=Ug.map(S=>({...S})),b=JSON.parse(JSON.stringify(Fg)),x=JSON.parse(JSON.stringify(Vg)),E={...Bg},L={online:!0,wifi:!0,cell:!0},T={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},z=T,G=S=>T.playing?T.position+(S-T.at)/1e3:T.position,H=()=>z===null?null:{...T},de=()=>({theme:{...y},options:{...w},insets:{...v},person:{..._},now:Date.now()}),oe={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},ie=()=>({...oe,figures:oe.figures.map(S=>({...S}))}),ae=(S,R)=>{let B=Array.isArray(S)?S:[S];return String(B[R])},O=S=>(S==="pause"?oe.state="paused":S==="resume"&&(oe.state="recording"),ie()),M=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],D=40,$=()=>M.map(S=>S.action===null?{...S}:{...S,action:{...S.action}}),C=(S,R)=>{let B=M[0];return B!==void 0&&B.action!==null&&S==="fitness"&&R==="count"&&(D+=20,B.text="6,240 steps \xB7 "+String(D)+" push-ups"),$()},F=[],Q=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],he=S=>({...S,tags:[...S.tags]}),_e=S=>({...he(S),paths:[S.name],missing:!1}),kt=[],Se=S=>{let R=Array.isArray(S)?S[0]:S;return typeof R=="object"&&R!==null&&!Array.isArray(R)?R:{}},Qe=new Map,Mo=S=>{if(typeof S!="string")throw new Error("nothing to write");let R=atob(S),B=new Uint8Array(R.length);for(let te=0;te<R.length;te+=1)B[te]=R.charCodeAt(te);return B},xg=S=>{let R="";for(let B of S)R+=String.fromCharCode(B);return btoa(R)};Qe.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Qe.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let $g={"app.info":()=>({...f}),"system.battery":()=>({...E}),"system.network":()=>({...L}),notify:()=>null,"lock.info":()=>({theme:{...y},privacy:{...m},pinRequired:!1,now:Date.now()}),"lock.lines":()=>h,"lock.glance":()=>b,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>H(),"lock.music.toggle":()=>{let S=Date.now();return Object.assign(T,{position:G(S),at:S,playing:!T.playing}),H()},"lock.music.next":()=>H(),"lock.music.previous":()=>H(),"lock.workout":()=>ie(),"lock.workout.control":S=>O(ae(S,0)),"lock.live":()=>$(),"lock.live.action":S=>C(ae(S,0),ae(S,1)),"home.info":()=>de(),"home.lines":()=>h,"home.apps":()=>x,"home.music":()=>H(),"home.music.toggle":()=>{let S=Date.now();return Object.assign(T,{position:G(S),at:S,playing:!T.playing}),H()},"home.music.next":()=>H(),"home.music.previous":()=>H(),"home.workout":()=>ie(),"home.workout.control":S=>O(ae(S,0)),"home.live":()=>$(),"home.live.action":S=>C(ae(S,0),ae(S,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":S=>(typeof document<"u"&&(document.title=String(S)),null),"window.fullscreen":()=>!0,"window.keepAwake":()=>!0,"games.save":S=>(g(a,JSON.stringify(S)),!0),"games.load":()=>{let S=p(a);if(S===null)return null;try{return{data:JSON.parse(S),intact:!0}}catch{return null}},"games.progress":S=>(g(c,JSON.stringify(S)),!0),"games.progressRead":()=>{let S=p(c);if(S===null)return null;try{return{progress:JSON.parse(S),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":S=>{let R={tap:10,drop:30,win:80},B=globalThis.navigator;return typeof B?.vibrate=="function"&&B.vibrate(R[String(S)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":S=>{let R=Se(S),B=String(R.path??""),te=Qe.get(B);if(te===void 0)throw new Error("no such file");return R.as==="bytes"?{data:xg(te)}:{text:new TextDecoder().decode(te)}},"files.write":S=>{let R=Se(S),B=String(R.path??""),te=typeof R.text=="string"?new TextEncoder().encode(R.text):Mo(R.data);return Qe.set(B,te),!0},"files.stat":S=>{let R=String(Se(S).path??""),B=Qe.get(R);return B===void 0?R.length===0||R.endsWith("/Projects")||R.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:B.length,mtime:Date.now()}},"media.pick":()=>({items:Q.slice(0,2).map(he)}),"media.transcode":S=>{let R=Se(S),B=String(R.path??""),te=typeof R.to=="string"?R.to:B.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>os["media.transcode"].emit({input:B,output:te,pct:100,state:"done"}),0),{path:te}},"library.list":()=>({items:Q.map(he),total:Q.length}),"library.search":S=>{let R=String(Se(S).query??"").toLowerCase();return Q.filter(B=>B.title.toLowerCase().includes(R)||B.name.toLowerCase().includes(R)).map(he)},"library.get":S=>{let R=Se(S),B=typeof R.path=="string"?R.path.split("/").pop()??"":"",te=B.length>0?Q.find(ft=>ft.name===B):Q.find(ft=>ft.hash===String(R.hash??""));return te===void 0?null:_e(te)},"library.thumbs":()=>({thumbs:[]}),"library.update":S=>{let R=Se(S),B=Q.find(te=>te.hash===String(R.hash??""));if(B===void 0)throw new Error("no such asset");return typeof R.title=="string"&&(B.title=R.title),Array.isArray(R.tags)&&(B.tags=R.tags.map(String)),typeof R.notes=="string"&&(B.notes=R.notes),_e(B)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":S=>{let R=String(Se(S).hash??""),B=Q.find(te=>te.hash===R);return B!==void 0&&B.hasTranscript?{text:"A field recording."}:null},"library.transcribe":S=>{let R=String(Se(S).hash??"");if(Q.find(Ag=>Ag.hash===R)===void 0)throw new Error("no such asset");let te="dev-transcribe-"+String(kt.length+1),ft={id:te,hash:R,state:"done",pct:100};return kt.push(ft),setTimeout(()=>os["library.transcribe"].emit({...ft}),0),{id:te}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:kt.map(S=>({...S}))}),"tasks.contribute":S=>{let R=Se(S).tasks;return F=Array.isArray(R)?R.filter(B=>typeof B=="object"&&B!==null).map(B=>({...B})):[],!0},"tasks.contributed":()=>({tasks:F.map(S=>({...S}))})},vl=s==="home"?Lg:s==="lockscreen"?Rg:["system.battery","system.theme","system.window"],Us={},kg={"lock.theme":y,"lock.lines":h,"lock.music":H(),"lock.workout":ie(),"lock.live":$(),"lock.glance":b,"home.info":de(),"home.lines":h,"home.apps":x,"home.music":H(),"home.workout":ie(),"home.live":$(),"system.battery":E,"system.theme":zg,"system.window":hc()};for(let S of vl){let R=n[S];Us[S]=qg(R===void 0?kg[S]:R())}let xl={};for(let S of Pg){let R=n[S]??$g[S];xl[S]=(...B)=>{console.info("carlos (dev):",S);let te=R===void 0?null:R(...B),ft=Us[Ng[S]??S];return ft!==void 0&&(ft.value=te),te}}let os={"lock.pin":fe(),"lock.wake":fe(),"app.paused":fe(),"app.resumed":fe(),"library.changed":fe(),"library.transcribe":fe(),"media.transcode":fe(),"tasks.done":fe(),"assistant.acting":fe(),"window.fullscreen":fe()},$l=new MessageChannel,Vs=$l.port1,Pn=$l.port2,Bs=[ac(Vs,xl)];for(let S of vl){let R=Us[S];R!==void 0&&Bs.push(Qs(Vs,S,R,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let S=()=>{let R=Us["system.window"];R!==void 0&&(R.value=hc())};globalThis.addEventListener("resize",S),Bs.push({dispose:()=>globalThis.removeEventListener("resize",S)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let S=()=>os[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",S),Bs.push({dispose:()=>document.removeEventListener("visibilitychange",S)})}Bs.push(Kn(Vs,os));let Po=Hn(Pn,{idPrefix:"dev:"}),_g=Po.request("app.info",[]);r.carlos={present:!0,ready:_g,can:()=>!0,request:(S,R)=>Po.request(S,R===void 0?[]:R),on:(S,R)=>os[S]?.on(R)??(()=>{}),port:Pn};let kl=(S,R)=>{let B=Us[S];B!==void 0?B.value=R:os[S]?.emit(R),S==="lock.theme"&&Object.assign(y,R)},Sg=()=>{for(let S of Bs)try{S.dispose()}catch{}Po.close(),typeof Vs.close=="function"&&Vs.close(),typeof Pn.close=="function"&&Pn.close(),Reflect.get(globalThis,"carlos")===r.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:kl}),{emit:kl,close:Sg}};var Hg=Object.freeze([{id:"selawik",name:"Selawik",family:"Selawik",faces:[{file:"selawkl.ttf",weight:"300"},{file:"selawksl.ttf",weight:"350"},{file:"selawk.ttf",weight:"400"},{file:"selawksb.ttf",weight:"600"},{file:"selawkb.ttf",weight:"700"}]},{id:"geist",name:"Geist",family:"Geist",faces:[{file:"geist.ttf",weight:"100 900"}]},{id:"sora",name:"Sora",family:"Sora",faces:[{file:"sora.ttf",weight:"100 900"}]},{id:"bricolage",name:"Bricolage Grotesque",family:"Bricolage Grotesque",faces:[{file:"bricolagegrotesque.ttf",weight:"200 800"}]},{id:"outfit",name:"Outfit",family:"Outfit",faces:[{file:"outfit.ttf",weight:"100 900"}]},{id:"ubuntu-sans",name:"Ubuntu Sans",family:"Ubuntu Sans",faces:[{file:"ubuntusans.ttf",weight:"100 800"}]}]),Kg=Object.freeze([{id:"cascadia-code",name:"Cascadia Code",family:"Cascadia Code",faces:[{file:"cascadiacode.woff2",weight:"200 700"}]},{id:"annotation-mono",name:"Annotation Mono",family:"Annotation Mono",faces:[{file:"annotationmono.ttf",weight:"100 1000"}]},{id:"dm-mono",name:"DM Mono",family:"DM Mono",faces:[{file:"dmmono-regular.ttf",weight:"400"},{file:"dmmono-medium.ttf",weight:"500"}]},{id:"syne-mono",name:"Syne Mono",family:"Syne Mono",faces:[{file:"synemono.ttf",weight:"400"}]},{id:"ubuntu-sans-mono",name:"Ubuntu Sans Mono",family:"Ubuntu Sans Mono",faces:[{file:"ubuntusansmono.ttf",weight:"400 700"}]}]),Yg='"Segoe UI", "Noto Sans", "DejaVu Sans", sans-serif',Gg='"DejaVu Sans Mono", "Noto Sans Mono", monospace',gc=e=>'"'+e+'", '+Yg,bc=e=>'"'+e+'", '+Gg,q0=Object.freeze(Object.fromEntries([...Hg,...Kg].map(e=>[e.id,Object.freeze({family:e.family,faces:Object.freeze(e.faces.map(t=>Object.freeze({...t})))})])));var yc=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},Qg=e=>Xn(e),Jg=e=>{if(typeof e!="object"||e===null)return!1;let t=e,s=n=>{if(typeof n!="object"||n===null)return!1;let r=n;return typeof r.family=="string"&&Array.isArray(r.faces)&&r.faces.every(o=>typeof o=="object"&&o!==null&&typeof Reflect.get(o,"file")=="string"&&typeof Reflect.get(o,"weight")=="string")};return s(t.text)&&s(t.mono)},Xg=e=>{let t=n=>n.endsWith(".woff2")?"woff2":n.endsWith(".otf")?"opentype":"truetype",s=n=>n.faces.map(r=>["@font-face {",`  font-family: "${n.family}";`,"  font-style: normal;",`  font-weight: ${r.weight};`,"  font-display: block;",`  src: url("/.carlos/fonts/${r.file}") format("${t(r.file)}");`,"}"].join(`
`)).join(`
`);return s(e.text)+`
`+s(e.mono)},Zg=(e,t=globalThis.document)=>{if(!yc(e)||!Jg(e.fonts)||t===void 0)return;let s=e.fonts,n=t.documentElement;n!==void 0&&(n.style.setProperty("--font-family-base",gc(s.text.family)),n.style.setProperty("--font-mono",bc(s.mono.family)));let r=t.head;if(r==null)return;let o=t.getElementById("carlos-fonts");o===null&&(o=t.createElement("style"),o.id="carlos-fonts",r.appendChild(o)),o.textContent=Xg(s)},wc=e=>{let t=Fe(null),s=()=>{let o=t.value;if(!yc(o))return;Il(Qg(o)),El(o.scheme);let i=globalThis.document?.documentElement;i!==void 0&&(i.dataset.scheme=o.scheme,i.dataset.colors=o.id),Zg(o)},n=Ro(s);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",s,{once:!0});let r=Qs(e.port,"system.theme",t,{owner:!1});return()=>{n.dispose(),r.dispose()}};var Go=e=>e.replace(/\/+$/,""),vc={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},xc=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Zn=class{entries=new Map;async read(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){this.entries.set(t,s)}async delete(t){let s=`${Go(t)}/`;for(let n of[...this.entries.keys()])(n===t||n.startsWith(s))&&this.entries.delete(n)}async list(t){let s=Go(t),n=s===""?"":`${s}/`,r=new Set;for(let i of this.entries.keys()){if(!i.startsWith(n))continue;let a=i.slice(n.length),c=a.indexOf("/");r.add(c<0?a:a.slice(0,c))}let o=[];for(let i of[...r].sort()){let a=`${s}/${i}`,c=this.entries.get(a);o.push({path:a,name:i,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return o}async exists(t){if(this.entries.has(t))return!0;let s=`${Go(t)}/`;for(let n of this.entries.keys())if(n.startsWith(s))return!0;return!1}};var $c=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",eb=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,24)},er=class{constructor(t,s){this.files=t,this.root=s}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let s=$c(t.name??""),n=await eb(await t.arrayBuffer()),r=`${this.prefix(n)}.${s}`;return await this.files.exists(r)||await this.files.write(r,t),await this.files.write(`${this.prefix(n)}.md`,JSON.stringify({type:"asset",hash:n,ext:s,kind:xc(s),mimeType:t.type||vc[s]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${n}.${s}`}libraryHashFromUri(t){let s=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return s?s[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),s=[];for(let n of t){if(n.kind!=="file"||/\.(md|json)$/i.test(n.name))continue;let[r]=n.name.split("."),o=$c(n.name);s.push({uri:`file:///media/_library/${n.name}`,hash:r,name:n.name,title:n.name,kind:xc(o),ext:o,size:n.size,mimeType:vc[o]||"application/octet-stream"})}return s}async readTranscript(t){let s=this.newHashSource(t),n=await this.files.read(`${this.prefix(s)}.transcript.json`);if(n===null)return null;try{return JSON.parse(n)}catch{return null}}async removeFromLibrary(t){let s=this.newHashSource(t);if(s==="")return 0;let n=`${s}.`,r=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),o=0;for(let i of r)i.name.startsWith(n)&&(await this.files.delete(i.path),o+=1);return o}importerFor(t){return null}async runImporter(){return null}};var tr=12e4,Vt=8*1024*1024,tb=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(e=>e.toString(16).padStart(2,"0")).join(""),Ve=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},Ie=e=>typeof e=="string"?e:"",Xs=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",kc=e=>{let t="";for(let s of e)t+=String.fromCharCode(s);return btoa(t)},_c=e=>{let t=atob(e),s=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)s[n]=t.charCodeAt(n);return s},Sc=async e=>{try{let s=Ve(await e.ready).served;return typeof s=="number"?s:0}catch{return 0}},Ac=(e,t)=>{try{return e.can(t)}catch{return!1}},Tc=e=>({async read(t){try{let s=Ve(await e.request("files.read",[{path:t,as:"text"}]));return typeof s.text=="string"?s.text:null}catch{return null}},async readBlob(t){try{let s=Ve(await e.request("files.stat",[{path:t}])),n=typeof s.size=="number"?s.size:0;if(n>Vt){let a=[];for(let c=0;c<n;c+=Vt){let d=Ve(await e.request("files.read",[{path:t,as:"bytes",range:{offset:c,length:Vt}}],{timeoutMs:tr}));a.push(_c(Ie(d.data)).buffer)}return new Blob(a,{type:Ys(Xs(t))})}let r=Ve(await e.request("files.read",[{path:t,as:"bytes"}],{timeoutMs:tr})),o=Ie(r.data);if(o==="")return null;let i=_c(o);return new Blob([i.buffer],{type:Ys(Xs(t))})}catch{return null}},async write(t,s){if(typeof s=="string")await e.request("files.write",[{path:t,text:s}]);else if(s.size<=Vt)await e.request("files.write",[{path:t,data:kc(new Uint8Array(await s.arrayBuffer()))}],{timeoutMs:tr});else{let n=tb(),r=Math.ceil(s.size/Vt);for(let o=0;o<r;o+=1){let i=s.slice(o*Vt,(o+1)*Vt),a=kc(new Uint8Array(await i.arrayBuffer()));await e.request("files.write",[{path:t,data:a,part:{id:n,index:o,last:o===r-1}}],{timeoutMs:tr})}}},async delete(t){await e.request("files.remove",[t])},async list(t){let s=Ve(await e.request("files.list",[t]));return(Array.isArray(s.entries)?s.entries:[]).map(r=>{let o=Ve(r),i=Ie(o.name),a=o.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${i}`,name:i,kind:a?"dir":"file",size:typeof o.size=="number"?o.size:0,modified:typeof o.modified=="number"?o.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var sb=new Map([[2207042,"quota"],[2207051,"spam"],[2207050,"restricted"],[2207003,"media-fetch"],[2207052,"media-fetch"],[2207005,"media-format"],[2207026,"media-format"],[2207004,"media-size"],[2207009,"aspect-ratio"],[2207010,"caption"],[2207028,"carousel"],[2207027,"container"],[2207008,"container"],[2207001,"transient"],[2207032,"transient"],[2207053,"transient"]]),nb=new Map([[-2,"transient"],[-1,"transient"],[1,"transient"],[2,"transient"],[4,"rate-limit"],[17,"rate-limit"],[32,"rate-limit"],[613,"rate-limit"],[9,"quota"],[10,"auth"],[102,"auth"],[190,"auth"],[25,"restricted"],[368,"restricted"],[24,"container"],[9007,"container"],[9004,"media-fetch"],[36e3,"media-size"],[36001,"media-format"],[36003,"aspect-ratio"],[36004,"caption"],[352,"media-format"],[100,"params"]]),rb=new Set(["transient","rate-limit","quota"]),ob=new Set([2207003,2207027,2207008]),ib=new Set([9007,24]),ab=e=>e>=200&&e<300?"auth":e>=80001&&e<=80014?"rate-limit":nb.get(e),lb=e=>{if(e===429)return"rate-limit";if(e===401||e===403)return"auth";if(e>=500)return"transient";if(e===400)return"params"},ys=e=>{if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"&&/^-?\d+$/.test(e))return Number(e)},It=e=>{if(!e||typeof e!="object")return{kind:"unknown",retryable:!1};let t=e;if(typeof t.kind=="string"&&typeof t.retryable=="boolean")return{kind:t.kind,retryable:t.retryable};let s=ys(t.code),n=ys(t.subcode),r=ys(t.status),o=(n===void 0?void 0:sb.get(n))??(s===void 0?void 0:ab(s))??(r===void 0?void 0:lb(r));return o?{kind:o,retryable:rb.has(o)||n!==void 0&&ob.has(n)||n===void 0&&s!==void 0&&ib.has(s)}:e instanceof TypeError?{kind:"transient",retryable:!0}:{kind:"unknown",retryable:!1}},ue=class extends Error{constructor(t,s={}){super(t),this.name="InstagramError",this.code=s.code,this.subcode=s.subcode,this.type=s.type,this.fbtraceId=s.fbtraceId,this.status=s.status,s.cause!==void 0&&(this.cause=s.cause);let n=It(this);this.kind=s.kind??n.kind,this.retryable=s.retryable??n.retryable}},Qo=(e,t)=>{if(!e||typeof e!="object")return null;let s=e;if(s.error&&typeof s.error=="object"){let n=s.error;return new ue(n.message||`Instagram request failed${t?` (HTTP ${t})`:""}`,{code:ys(n.code),subcode:ys(n.error_subcode),type:n.type,fbtraceId:n.fbtrace_id,status:t})}return typeof s.error_type=="string"||typeof s.error_message=="string"?new ue(String(s.error_message??s.error_type),{code:ys(s.code),type:typeof s.error_type=="string"?s.error_type:void 0,status:t}):null};var Zs="instagram_business_manage_messages",sr=Object.freeze({instagram:Object.freeze({id:"instagram",authorizeUrl:"https://www.instagram.com/oauth/authorize",tokenUrl:"https://api.instagram.com/oauth/access_token",graphHost:"https://graph.instagram.com",exchangePath:"/access_token",exchangeGrant:"ig_exchange_token",refreshPath:"/refresh_access_token",refreshGrant:"ig_refresh_token",mePath:"/me",meFields:"user_id,username,name,account_type,profile_picture_url,followers_count,follows_count,media_count",scopes:Object.freeze(["instagram_business_basic","instagram_business_content_publish","instagram_business_manage_comments","instagram_business_manage_insights"]),optionalScopes:Object.freeze([Zs]),scopeSeparator:",",extraAuthorizeParams:Object.freeze({enable_fb_login:"0",force_reauth:"true"})}),facebook:Object.freeze({id:"facebook",authorizeUrl:"https://www.facebook.com/v23.0/dialog/oauth",tokenUrl:"https://graph.facebook.com/v23.0/oauth/access_token",graphHost:"https://graph.facebook.com",exchangePath:"/oauth/access_token",exchangeGrant:"fb_exchange_token",refreshPath:null,refreshGrant:null,mePath:"/me/accounts",meFields:"id,name,instagram_business_account{id,username,name,profile_picture_url,followers_count,follows_count,media_count}",scopes:Object.freeze(["instagram_basic","instagram_content_publish","instagram_manage_comments","instagram_manage_insights","pages_show_list","business_management"]),optionalScopes:Object.freeze([]),scopeSeparator:",",extraAuthorizeParams:Object.freeze({})})});var vs="v23.0",Zo="id,caption,media_type,media_product_type,media_url,permalink,thumbnail_url,timestamp,like_count,comments_count,children{id,media_type,media_url,thumbnail_url}",Oc="id,text,timestamp,username,like_count,hidden,parent_id,from,replies{id,text,timestamp,username,like_count,hidden,parent_id,from}",Cc="id,created_time,from,to,message,attachments",Mc=`id,updated_time,participants,messages{${Cc}}`,Pc=Object.freeze(["reach","views","accounts_engaged","total_interactions","likes","comments","shares","saves","replies","follows_and_unfollows","profile_links_taps"]),Ic=Object.freeze(["reach","likes","comments","saved","shares","total_interactions","views"]),ei=Object.freeze({FEED:Ic,REELS:Object.freeze([...Ic,"ig_reels_avg_watch_time","ig_reels_video_view_total_time"]),STORY:Object.freeze(["reach","replies","navigation","follows","profile_visits","shares","views"])}),ws=86400,cb=e=>typeof e=="string"?e:typeof e=="number"||typeof e=="boolean"?String(e):Array.isArray(e)&&e.every(t=>["string","number","boolean"].includes(typeof t))?e.join(","):JSON.stringify(e),Ec=(e,t={})=>{for(let[s,n]of Object.entries(t))n!=null&&e.append(s,cb(n));return e},db=async e=>{try{return await e.json()}catch{return null}},en=e=>{if(typeof e=="number")return Math.floor(e>1e11?e/1e3:e);let t=e instanceof Date?e.getTime():Date.parse(e);if(Number.isNaN(t))throw new TypeError(`Not a date: ${String(e)}`);return Math.floor(t/1e3)},Dc=e=>Math.floor(e/ws)*ws,nr=e=>new Date(e*1e3).toISOString().slice(0,10),ub=e=>nr(en(e.replace(/([+-]\d{2})(\d{2})$/,"$1:$2"))-ws),pb=e=>{let t=e.total_value?e.total_value.value:e.values?.[0]?.value;return typeof t=="number"?t:void 0},Jo=(e,t)=>{let s=new Map,n=(r,o,i)=>{if(typeof i!="number")return;let a=s.get(r)??{day:r};a[o]=i,s.set(r,a)};for(let r of e){r.total_value&&n(t,r.name,r.total_value.value);for(let o of r.values??[])o.end_time&&n(ub(o.end_time),r.name,o.value)}return[...s.values()].sort((r,o)=>r.day.localeCompare(o.day))},Xo=e=>({data:e.data??[],after:e.paging?.next?e.paging.cursors?.after??null:null}),mb=e=>{let t=/\b(2207\d{3})\b/.exec(e??"");return t?Number(t[1]):void 0},hb=(e,t)=>new Promise((s,n)=>{let r=setTimeout(s,e);t?.addEventListener("abort",()=>{clearTimeout(r),n(t.reason)},{once:!0})}),ti=({setup:e=sr.instagram,token:t,fetch:s=globalThis.fetch,version:n=vs,userId:r})=>{let o=d=>d||r||"me",i=async(d,{method:p="GET",params:g,body:f,signal:y,versioned:w=!0}={})=>{let v=new URL(`${e.graphHost}${w?`/${n}`:""}${d}`);Ec(v.searchParams,g);let _={method:p};if(y&&(_.signal=y),p==="POST"){let x=Ec(new URLSearchParams,f);x.set("access_token",t),_.headers={"Content-Type":"application/x-www-form-urlencoded"},_.body=x.toString()}else v.searchParams.set("access_token",t);let m=await s(v.toString(),_),h=await db(m),b=Qo(h,m.status);if(b)throw b;if(!m.ok)throw new ue(`Instagram request failed with HTTP ${m.status}`,{status:m.status});return h},a=async(d,{signal:p}={})=>{let g=await i(`/${d}`,{params:{fields:"status_code,status"},signal:p});return{id:g.id??d,statusCode:g.status_code,status:g.status}},c=async({limit:d=25,fields:p=Zo,after:g,igUserId:f,signal:y}={})=>Xo(await i(`/${o(f)}/media`,{params:{fields:p,limit:d,after:g},signal:y}));return{request:i,me:(d=e.meFields)=>i(e.mePath,{params:{fields:d}}),media:c,async*mediaPages({max:d=1/0,after:p,...g}={}){let f=p,y=d;for(;y>0;){let w=await c({...g,after:f}),v=w.data.slice(0,y);if(!v.length||(y-=v.length,yield v,!w.after))return;f=w.after}},mediaItem:(d,p=Zo)=>i(`/${d}`,{params:{fields:p}}),createContainer:(d,p)=>i(`/${o(d)}/media`,{method:"POST",body:p}),containerStatus:a,waitForContainer:async(d,{intervalMs:p=5e3,timeoutMs:g=3e5,signal:f,sleep:y=hb,onStatus:w}={})=>{for(let v=0;;v+=p){f?.throwIfAborted();let _=await a(d,{signal:f});if(w?.(_),_.statusCode==="FINISHED"||_.statusCode==="PUBLISHED")return _;if(_.statusCode==="EXPIRED")throw new ue(`Container ${d} expired before it was published`,{code:24,subcode:2207008});if(_.statusCode==="ERROR"){let m=mb(_.status);throw new ue(`Container ${d} failed: ${_.status||"ERROR"}`,{subcode:m,kind:"container",retryable:m===void 0?!1:It({subcode:m}).retryable})}if(v+p>g)throw new ue(`Container ${d} was still ${_.statusCode} after ${g} ms`,{kind:"container",retryable:!0});await y(p,f)}},publishContainer:(d,p)=>i(`/${o(d)}/media_publish`,{method:"POST",body:{creation_id:p}}),permalink:async d=>(await i(`/${d}`,{params:{fields:"permalink"}})).permalink??null,publishingLimit:async d=>{let g=(await i(`/${o(d)}/content_publishing_limit`,{params:{fields:"quota_usage,config"}})).data?.[0]??{},f=g.config??{};return{used:g.quota_usage??0,total:f.quota_total??100,config:f}},comments:async(d,{limit:p=50,fields:g=Oc,after:f,signal:y}={})=>Xo(await i(`/${d}/comments`,{params:{fields:g,limit:p,after:f},signal:y})),addComment:(d,p)=>i(`/${d}/comments`,{method:"POST",body:{message:p}}),replyToComment:(d,p)=>i(`/${d}/replies`,{method:"POST",body:{message:p}}),hideComment:(d,p=!0)=>i(`/${d}`,{method:"POST",body:{hide:p}}),deleteComment:d=>i(`/${d}`,{method:"DELETE"}),setCommentsEnabled:(d,p)=>i(`/${d}`,{method:"POST",body:{comment_enabled:p}}),accountInsights:async(d,{metrics:p=Pc,period:g="day",since:f,until:y,metricType:w="total_value",signal:v}={})=>{let _=y===void 0?Dc(Date.now()/1e3):en(y),m=f===void 0?_-ws:en(f),h=`/${o(d)}/insights`;if(w!=="total_value"){let x=await i(h,{params:{metric:p,period:g,metric_type:w,since:m,until:_},signal:v});return Jo(x.data??[],nr(m))}let b=[];for(let x=Dc(m);x<_;x+=ws){let E=await i(h,{params:{metric:p,period:g,metric_type:"total_value",since:x,until:Math.min(x+ws,_)},signal:v});b.push(...Jo(E.data??[],nr(x)))}return b},followerCount:async(d,{since:p,until:g,signal:f}={})=>{let y=await i(`/${o(d)}/insights`,{params:{metric:"follower_count",period:"day",since:p===void 0?void 0:en(p),until:g===void 0?void 0:en(g)},signal:f});return Jo(y.data??[],nr(Date.now()/1e3))},mediaInsights:async(d,{productType:p="FEED",metrics:g,signal:f}={})=>{let y=g??(p==="REELS"||p==="STORY"?ei[p]:ei.FEED),w=await i(`/${d}/insights`,{params:{metric:y},signal:f}),v={};for(let _ of w.data??[]){let m=pb(_);m!==void 0&&(v[_.name]=m)}return v},sendMessage:(d,p,{igUserId:g}={})=>i(`/${o(g)}/messages`,{method:"POST",body:{recipient:typeof d=="string"?{id:d}:d,message:{text:p}}}),conversations:async({limit:d=25,fields:p="id,updated_time,participants",after:g,igUserId:f,signal:y}={})=>Xo(await i(`/${o(f)}/conversations`,{params:{platform:"instagram",fields:p,limit:d,after:g},signal:y})),conversation:(d,{fields:p=Mc,limit:g=20,signal:f}={})=>i(`/${d}`,{params:{fields:p.replace(/\bmessages\{/,`messages.limit(${g}){`)},signal:f}),refreshToken:()=>!e.refreshPath||!e.refreshGrant?Promise.reject(new ue(`The ${e.id} setup has no token refresh`,{kind:"params",retryable:!1})):i(e.refreshPath,{params:{grant_type:e.refreshGrant},versioned:!1})}};var fb=new Map([[413,"media-size"],[415,"media-format"]]),Rc=e=>{let t=String(e??"").trim().replace(/\/+$/,"");if(!t)throw new ue("No media host is configured: set the Instagram worker URL in Posts.",{kind:"params",retryable:!1});return t},gb=e=>e.split("/").map(encodeURIComponent).join("/"),bb=async e=>{try{let t=await e.json();return t&&typeof t=="object"?t:{}}catch{return{}}},Lc=async(e,t,s,n)=>{try{await e(`${t}/media/${gb(n)}`,{method:"DELETE",headers:{Authorization:`Bearer ${s}`}})}catch{}},rr=({serverUrl:e,key:t,fetch:s=globalThis.fetch})=>{let n=Rc(e);return{async host(r,{accountId:o,mime:i,name:a}){let c={Authorization:`Bearer ${t}`,"Content-Type":i,"X-Instagram-Account":o};a&&(c["X-File-Name"]=encodeURIComponent(a));let d=await s(`${n}/media`,{method:"POST",headers:c,body:r}),p=await bb(d);if(!d.ok){let v=typeof p.error=="string"&&p.error?p.error:`The media upload failed with HTTP ${d.status}.`,_=fb.get(d.status);throw new ue(v,{status:d.status,..._?{kind:_,retryable:!1}:{}})}let{key:g,url:f,expiresAt:y}=p;if(typeof g!="string"||typeof f!="string")throw new ue("The media host answered without the uploaded file's key and url.",{status:d.status,kind:"unknown",retryable:!1});return{url:f,key:g,expiresAt:typeof y=="string"?y:"",release:()=>Lc(s,n,t,g)}},release:r=>or({serverUrl:e,key:t,fetch:s},r)}},or=async({serverUrl:e,key:t,fetch:s=globalThis.fetch},n)=>{if(!n.length)return;let r=Rc(e);await Promise.all(n.map(o=>Lc(s,r,t,o)))};var xs="image/jpeg",yb=new Set(["png","webp","gif","bmp","x-ms-bmp","avif","tiff"]),wb=Object.freeze({"image/jpeg":"jpg","video/mp4":"mp4","video/quicktime":"mov"}),Nc=e=>String(e??"").split(";")[0].trim().toLowerCase(),Bt=e=>{let[t,s=""]=Nc(e).split("/");return t==="image"&&yb.has(s)},si=e=>`${String(e??"").trim().replace(/\.[^./\\]*$/,"")||"image"}.jpg`,ir=e=>wb[Nc(e)]??null,jc=e=>e.map(t=>({...t,convert:!!t.blob&&Bt(t.mime||t.blob?.type)}));var ni=async(e,{quality:t=.92,background:s="#ffffff"}={})=>{if(!Bt(e.type))return e;let n=await createImageBitmap(e);try{let r=new OffscreenCanvas(n.width,n.height),o=r.getContext("2d");if(!o)throw new Error("This browser cannot draw the image to convert it to JPEG.");return o.fillStyle=s,o.fillRect(0,0,n.width,n.height),o.drawImage(n,0,0),await r.convertToBlob({type:xs,quality:t})}finally{n.close()}};var vb=Object.freeze(["image","carousel","reel","story"]),zc=2200,Fc=30,Uc=20,Vc=2,Bc=10,xb=9007,$b=2207027,kb=12e4,_b=/(?<![\p{L}\p{N}_&#])#[\p{L}\p{N}_]+/gu,Sb=/(?<![A-Za-z0-9_.@])@[A-Za-z0-9_.]+/g,Ab=/\.(?:mp4|mov|m4v)(?:[?#]|$)/i,qc=Object.freeze({image:"An image post",carousel:"A carousel",reel:"A reel",story:"A story"}),ar=e=>(e.mime||e.blob?.type||"").split(";")[0].trim().toLowerCase(),oi=e=>{let t=ar(e);return t?t.startsWith("video/"):Ab.test(e.url??"")},Tb=e=>{try{return new URL(String(e)).protocol==="https:"}catch{return!1}},Ib=e=>Bt(e)||ir(e)!==null,Eb=e=>Bt(e)||ir(e)==="jpg",Wc=e=>{let{name:t}=e;return typeof t=="string"?t:""},Hc=(e,t)=>!t||e.type===t?e:e.slice(0,e.size,t),Yc=(e,t)=>new Promise((s,n)=>{if(t?.aborted)return n(t.reason);let r=setTimeout(s,e);t?.addEventListener("abort",()=>{clearTimeout(r),n(t.reason)},{once:!0})}),Db=e=>{let{code:t,subcode:s}=e??{};return s===$b||s===void 0&&t===xb},ii=async e=>{await Promise.all(e.map(t=>t.release().catch(()=>{})))},Gc=e=>{if(!e||typeof e!="object")return"There is nothing to publish.";let{kind:t,items:s,caption:n}=e;if(!vb.includes(t))return`Instagram does not publish "${String(t)}": use image, carousel, reel or story.`;if(!Array.isArray(s)||!s.length)return"Add the media to publish.";if(t==="carousel"&&(s.length<Vc||s.length>Bc))return`A carousel takes ${Vc} to ${Bc} items; this one has ${s.length}.`;if(t!=="carousel"&&s.length!==1)return`${qc[t]} takes exactly one item; this one has ${s.length}.`;for(let[c,d]of s.entries()){let p=`Item ${c+1}`;if(!d||!d.blob&&!d.url)return`${p} has no media: give it a file or a URL.`;if(!d.blob&&!Tb(d.url))return`${p} is not at an https: address, and Instagram only fetches media over HTTPS.`;let g=ar(d);if(g&&!Ib(g))return`${p} is ${g}. Instagram publishes JPEG, PNG, WebP, GIF, BMP, AVIF and TIFF images, and MP4 or MOV video.`;if(g&&t==="image"&&oi(d))return"An image post takes an image. Publish a video as a reel.";if(g&&t==="reel"&&!oi(d))return`${qc[t]} takes a video, not ${g}.`}let r=e.options?.cover;if(r&&!(r.blob&&Eb(r.mime||r.blob.type)))return"The cover must be an image file.";if(t==="story"||!n)return null;if(typeof n!="string")return"The caption must be text.";let o=[...n].length;if(o>zc)return`The caption is ${o} characters long; Instagram allows ${zc}.`;let i=n.match(_b)?.length??0;if(i>Fc)return`The caption has ${i} hashtags; Instagram allows ${Fc}.`;let a=n.match(Sb)?.length??0;return a>Uc?`The caption mentions ${a} accounts; Instagram allows ${Uc}.`:null},Ob=e=>({...typeof e.isAiGenerated=="boolean"?{is_ai_generated:e.isAiGenerated}:{},...typeof e.isPaidPartnership=="boolean"?{is_paid_partnership:e.isPaidPartnership}:{},...e.locationId?{location_id:e.locationId}:{},...e.userTags?.length?{user_tags:e.userTags}:{}}),ri=(e,t,{caption:s,options:n={},isChild:r=!1,childrenIds:o=[]}={})=>{let i=oi(t),a=i?{video_url:t.url}:{image_url:t.url};if(r)return{...a,...i?{media_type:"VIDEO"}:{},is_carousel_item:!0};let c=s?{caption:s}:{},d={...t.coverUrl?{cover_url:t.coverUrl}:{},...typeof t.thumbOffset=="number"?{thumb_offset:t.thumbOffset}:{}};return{...{image:()=>({image_url:t.url,...c,...t.alt?{alt_text:t.alt}:{}}),carousel:()=>({media_type:"CAROUSEL",children:[...o],...c}),reel:()=>({media_type:"REELS",video_url:t.url,...c,share_to_feed:n.shareToFeed??!0,...d}),story:()=>({media_type:"STORIES",...a})}[e](),...Ob(n)}},Kc=(e,t,s)=>({url:t,...s?{mime:s}:{},...e.alt?{alt:e.alt}:{},...e.coverUrl?{coverUrl:e.coverUrl}:{},...typeof e.thumbOffset=="number"?{thumbOffset:e.thumbOffset}:{}}),ai=async(e,t,{toJpeg:s=ni,onProgress:n,signal:r}={})=>{let{cover:o,...i}=e.options??{},a=i.jpegQuality,c=jc(e.items),d=c.length;if((o||c.some(f=>f.blob))&&!t)throw new ue("There are files to upload and no media host to upload them to.",{kind:"params",retryable:!1});let p=[],g=async(f,y,w)=>{let v=await t.host(f,{accountId:e.accountId,mime:y,name:w});return p.push(v),v.url};try{let f=[];for(let[m,h]of c.entries()){if(r?.throwIfAborted(),!h.blob){f.push({item:h,blob:null,mime:ar(h),name:""});continue}let b=ar(h),x=Hc(h.blob,b),E=Wc(h.blob)||`${e.kind}-${m+1}.${ir(h.convert?xs:b)??"bin"}`;if(!h.convert){f.push({item:h,blob:x,mime:b,name:E});continue}n?.({step:"converting",index:m,total:d}),f.push({item:h,blob:await s(x,{quality:a}),mime:xs,name:si(E)})}let y=o?Hc(o.blob,o.mime||o.blob.type):null,w=si(o&&Wc(o.blob)||"cover");y&&Bt(y.type)&&(n?.({step:"converting"}),y=await s(y,{quality:a}));let v=[];for(let[m,{item:h,blob:b,mime:x,name:E}]of f.entries()){if(r?.throwIfAborted(),!b){v.push(Kc(h,String(h.url),x));continue}n?.({step:"hosting",index:m,total:d}),v.push(Kc(h,await g(b,x,E),x))}return y&&(n?.({step:"hosting"}),v[0]={...v[0],coverUrl:await g(y,xs,w)}),{request:{accountId:e.accountId,kind:e.kind,items:v,...e.caption?{caption:e.caption}:{},...Object.keys(i).length?{options:i}:{},...e.ref?{ref:e.ref}:{}},hosted:p}}catch(f){throw await ii(p),f}},Cb=async(e,t,{kind:s,items:n,caption:r,options:o},i,a)=>{if(s!=="carousel")return a({step:"creating-container"}),(await e.createContainer(t,ri(s,n[0],{caption:r,options:o}))).id;let c=n.length,d=[];for(let[p,g]of n.entries()){i.signal?.throwIfAborted(),a({step:"creating-children",index:p,total:c});let{id:f}=await e.createContainer(t,ri(s,g,{isChild:!0}));a({step:"waiting-children",index:p,total:c,containerId:f}),await e.waitForContainer(f,i),d.push(f)}return a({step:"creating-container"}),(await e.createContainer(t,ri(s,n[0],{caption:r,options:o,childrenIds:d}))).id},Mb=async(e,t,s,{intervalMs:n=5e3,signal:r,sleep:o=Yc})=>{let i=Math.max(n,1);for(let a=0;;a+=i)try{return await e.publishContainer(t,s)}catch(c){if(!Db(c)||a+i>kb)throw c;await o(n,r)}};var lr=async(e,t,s,{onProgress:n,signal:r,pollIntervalMs:o=5e3,pollTimeoutMs:i=3e5,toJpeg:a=ni,sleep:c=Yc}={})=>{let d=Gc(s);if(d)throw new ue(d,{kind:"params",retryable:!1});let p=m=>n?.(m),{request:g,hosted:f}=await ai(s,t,{toJpeg:a,onProgress:n,signal:r}),y={intervalMs:o,timeoutMs:i,signal:r,sleep:c},w=s.accountId,v="",_="";try{v=await Cb(e,w,g,y,p),p({step:"waiting-container",containerId:v}),await e.waitForContainer(v,y),r?.throwIfAborted(),p({step:"publishing",containerId:v}),{id:_}=await Mb(e,w,v,y)}catch(m){throw m&&typeof m=="object"&&It(m).retryable?Object.assign(m,{hostedKeys:f.map(h=>h.key)}):f.length&&(p({step:"releasing"}),await ii(f)),m}try{p({step:"fetching-permalink",containerId:v});let m=await e.permalink(_).catch(()=>"");return{mediaId:_,permalink:m,containerId:v,hostedUrls:g.items.map(h=>String(h.url))}}finally{f.length&&(p({step:"releasing"}),await ii(f)),p({step:"done",containerId:v})}};var Pb=5,Jc=6e4,Xc=60*Jc,ci=46*Xc,Qc=Object.freeze([1,5,15,60].map(e=>e*Jc)),Zc=Object.freeze({kind:"expired-media",message:"The hosted media expired before the post was published.",retryable:!1}),ed=Object.freeze({kind:"unknown",message:"Publishing stopped before Instagram confirmed the post. Check the account before trying again.",retryable:!1}),li=e=>new Date(e).toISOString(),td=(e,t)=>e.filter(s=>s.status==="queued"&&Date.parse(s.dueAt)<=t).sort((s,n)=>Date.parse(s.dueAt)-Date.parse(n.dueAt)),Rb=(e,t,s=Date.now())=>{if(t==="quota"){let n=new Date(s);return Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1,0,5)-s}return t==="rate-limit"?Xc:Qc[Math.min(Math.max(e,1),Qc.length)-1]},Et=(e,t,s=Date.now())=>{let n=li(s);if(t.type==="started")return{...e,status:"publishing",updatedAt:n};if(t.type==="published")return{...e,status:"published",attempts:e.attempts+1,lastError:null,result:t.result,updatedAt:n};if(t.type==="cancelled")return{...e,status:"cancelled",updatedAt:n};if(t.type==="retried")return{...e,status:"queued",dueAt:li(s),updatedAt:n};let{error:r}=t,o=e.attempts+1,i=r.retryable&&o<Pb;return{...e,status:i?"queued":"failed",attempts:o,lastError:r,dueAt:i?li(s+Rb(o,r.kind,s)):e.dueAt,updatedAt:n}},sd=(e,t,s=ci)=>e.status==="queued"&&e.hosted.length>0&&t-Date.parse(e.createdAt)>s,nd=e=>{let{kind:t,retryable:s}=It(e),{code:n,subcode:r,message:o}=e&&typeof e=="object"?e:{};return{...typeof n=="number"?{code:n}:{},...typeof r=="number"?{subcode:r}:{},message:typeof o=="string"&&o?o:String(e),kind:t,retryable:s}};var id="posts.instagram.workerUrl",ad="posts.instagram.workerKey",rd="posts.instagram.queue",Lb=3e4,Nb=5*6e4,jb=2e3,di=new Map,$s=()=>{try{if(typeof localStorage<"u")return localStorage}catch{}return{getItem:e=>di.get(e)??null,setItem:(e,t)=>{di.set(e,String(t))},removeItem:e=>{di.delete(e)}}},Me=()=>({url:($s().getItem(id)??"").trim().replace(/\/+$/,""),key:($s().getItem(ad)??"").trim()}),pi=({url:e,key:t})=>(typeof e=="string"&&$s().setItem(id,e.trim().replace(/\/+$/,"")),typeof t=="string"&&$s().setItem(ad,t.trim()),Dt().configure(),Me());var zb=e=>Number.isFinite(Date.parse(e)),od=e=>e instanceof Error?e.message:String(e),ld=()=>{let e={accounts:[],queue:[],available:!1,connecting:!1,error:""},t=new Map,s=null,n=!1,r=null,o=(O,M)=>{for(let D of t.get(O)??[])try{D(M,void 0)}catch{}},i=(O,M)=>{let D=t.get(O)??new Set;return D.add(M),t.set(O,D),()=>D.delete(M)},a=(O,M)=>{e[O]=M,o(O,M)},c=async()=>{try{let O=$s().getItem(rd),M=O?JSON.parse(O):[];return Array.isArray(M)?M:[]}catch{return[]}},d=async O=>{$s().setItem(rd,JSON.stringify(O)),a("queue",O)},p=async(O,{method:M="GET",body:D}={})=>{let{url:$,key:C}=Me();if(!$||!C)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");let F=await fetch(`${$}${O}`,{method:M,headers:{Authorization:`Bearer ${C}`,"Content-Type":"application/json"},...D===void 0?{}:{body:JSON.stringify(D)}}),Y=await F.json().catch(()=>({}));if(!F.ok)throw new Error(typeof Y.error=="string"&&Y.error?Y.error:`The Instagram worker answered HTTP ${F.status}.`);return Y},g=async()=>{let{url:O,key:M}=Me(),D=!!(O&&M);if(e.available=D,!D){a("accounts",[]);return}try{let $=await p("/accounts");a("accounts",Array.isArray($.accounts)?$.accounts:[]),e.error&&a("error","")}catch($){a("error",od($))}o("available",e.available)},f=async()=>a("queue",await c()),y=O=>{let{url:M,key:D}=Me();if(!M||!D)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");return ti({token:"worker",fetch:async(C,F={})=>{let Y=new URL(String(C)),Q=Y.pathname.startsWith(`/${vs}/`),he=Q?Y.pathname.slice(vs.length+1):Y.pathname,_e={};for(let[Qe,Mo]of Y.searchParams)Qe!=="access_token"&&(_e[Qe]=Mo);let kt;if(F.method==="POST"){let Qe=new URLSearchParams(String(F.body??""));Qe.delete("access_token"),kt=Object.fromEntries(Qe)}return await fetch(`${M}/graph`,{method:"POST",headers:{Authorization:`Bearer ${D}`,"Content-Type":"application/json"},body:JSON.stringify({account:O,path:he,method:F.method??"GET",params:_e,body:kt,versioned:Q})})},version:vs,userId:O})},w=async()=>{let O=new Map(e.accounts.map(D=>[D.id,`${D.connectedAt}|${D.refreshedAt}`])),M=Date.now()+Nb;for(;Date.now()<M;){await new Promise($=>setTimeout($,jb)),await g();let D=e.accounts.find($=>O.get($.id)!==`${$.connectedAt}|${$.refreshedAt}`);if(D)return D}throw new Error("The Instagram login did not finish. If the window is still open, finish the login there and tap Refresh.")},v=async({messages:O=!1}={})=>{let{url:M}=Me();if(!M)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");if(typeof window>"u")throw new Error("Connect Instagram from the Posts app.");if(e.connecting)throw new Error("An Instagram login is already open.");a("connecting",!0);try{if(!window.open(`${M}/oauth/start${O?"?messages=1":""}`,"instagram-oauth","popup,width=600,height=760"))throw new Error(`The login window was blocked. Open ${M}/oauth/start in a browser, then tap Refresh.`);return await w()}finally{a("connecting",!1)}},_=async(O,{accountId:M}={})=>{let D=await p("/accounts/token",{method:"POST",body:{access_token:O,...M?{accountId:M}:{}}});return await g(),D.account},m=async O=>{await p(`/accounts/${encodeURIComponent(O)}`,{method:"DELETE"}),await g()},h=async O=>{let M=await p(`/accounts/${encodeURIComponent(O)}/refresh`,{method:"POST"});return await g(),M.account??null},b=async(O,M)=>{let{url:D,key:$}=Me();if(!(!M.length||!D||!$))try{await or({serverUrl:D,key:$,fetch},M)}catch{}},x=async O=>{let{url:M,key:D}=Me();if(!M||!D)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");let $=rr({serverUrl:M,key:D,fetch}),C=await lr(y(O.accountId),$,O);return{mediaId:C.mediaId,permalink:C.permalink,containerId:C.containerId,hostedUrls:C.hostedUrls}},E=async(O,M,{id:D=crypto.randomUUID(),ref:$}={})=>{if(!O.accountId)throw new Error("Choose the Instagram account to publish to.");if(!zb(M))throw new Error(`"${M}" is not a time to publish at.`);let{url:C,key:F}=Me();if(!C||!F)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");let Y=rr({serverUrl:C,key:F,fetch}),Q=await ai(O,Y),he=new Date().toISOString(),_e={id:D,...$?{ref:$}:{},accountId:O.accountId,request:Q.request,hosted:Q.hosted.map(Se=>({key:Se.key})),dueAt:new Date(M).toISOString(),attempts:0,lastError:null,status:"queued",createdAt:he,updatedAt:he},kt=(await c()).filter(Se=>Se.id!==D);return await d([...kt,_e]),de(),_e},L=async O=>{let M=await c(),D=M.find(C=>C.id===O);if(!D||D.status==="publishing"||D.status==="published"||D.status==="cancelled")return D??null;let $={...Et(D,{type:"cancelled"}),hosted:[]};return await d(M.map(C=>C.id===O?$:C)),await b(D.accountId,D.hosted.map(({key:C})=>C)),$},T=async O=>{let M=await c(),D=M.find(C=>C.id===O);if(!D||D.status==="publishing"||D.status==="published"||D.released)return D??null;let $=Et(D,{type:"retried"});return await d(M.map(C=>C.id===O?$:C)),de(),$},z=async O=>{let M=await c(),D=M.find($=>$.id===O);D&&(await d(M.filter($=>$.id!==O)),D.status!=="publishing"&&await b(D.accountId,D.hosted.map(({key:$})=>$)))},G=async O=>{let M=await c(),D=M.find(C=>C.id===O.id);if(!D||D.status!=="queued")return D??O;let $=Et(D,{type:"started"});await d(M.map(C=>C.id===D.id?$:C));try{let C=await lr(y(D.accountId),null,D.request),F=(await c()).find(Q=>Q.id===D.id)??$,Y={...Et(F,{type:"published",result:C}),hosted:[]};return await d((await c()).map(Q=>Q.id===D.id?Y:Q)),await b(D.accountId,D.hosted.map(({key:Q})=>Q)),Y}catch(C){let F=nd(C),Y=(await c()).find(_e=>_e.id===D.id)??$,Q=Et(Y,{type:"failed",error:F}),he=Q.status==="failed"?{...Q,hosted:[]}:Q;return await d((await c()).map(_e=>_e.id===D.id?he:_e)),he.status==="failed"&&await b(D.accountId,D.hosted.map(({key:_e})=>_e)),he}},H=async()=>{if(!(n||!Me().url)){n=!0;try{let O=await c();for(let D of O.filter($=>$.status==="publishing")){let $=Et(D,{type:"failed",error:ed});await d((await c()).map(C=>C.id===D.id?{...$,hosted:[]}:C))}for(let D of O.filter($=>sd($,Date.now(),ci))){let $=Et(D,{type:"failed",error:Zc});await d((await c()).map(C=>C.id===D.id?{...$,hosted:[]}:C))}let M=new Set;for(let D of td(await c(),Date.now())){if(M.has(D.accountId))continue;let $=await G(D);$.lastError&&$.status!=="published"&&M.add(D.accountId)}}finally{n=!1}}},de=()=>{s!==null||typeof setInterval>"u"||!Me().url||(s=setInterval(()=>{H()},Lb),s.unref?.())},oe=async()=>r||(r=(async()=>{await f(),await g(),Me().url&&(await H(),de())})().finally(()=>{r=null}),r),ie=O=>{if(O)return O;let M=e.accounts[0];if(!M)throw new Error("Connect an Instagram account first.");return M.id},ae={get accounts(){return e.accounts},get queue(){return e.queue},get available(){return e.available},get connecting(){return e.connecting},get error(){return e.error},get activeId(){return e.accounts[0]?.id??""},get progress(){return null},get running(){return""},$ready:Promise.resolve(),$state:{subscribe:i},configure(){oe()},account:O=>e.accounts.find(M=>M.id===O)??null,connect:(O={})=>v({messages:!!O.scopes?.includes(Zs)}),connectWithToken:_,disconnect:m,refreshAccount:h,async enableMessages(O){try{return await v({messages:!0}),await h(O).catch(()=>null),""}catch(M){return od(M)}},canMessage:O=>!!e.accounts.find(D=>D.id===O)?.scopes?.includes(Zs),publishNow:x,schedule:E,cancel:L,retry:T,remove:z,job:O=>e.queue.find(M=>M.id===O)??null,media:(O,M)=>y(O).media({...M,igUserId:O}),comments:(O,M,D)=>y(ie(D)).comments(O,M),insights:(O,M)=>y(O).accountInsights(O,M),messages:(O,M)=>y(O).conversations({...M,igUserId:O}),conversation:(O,M,D)=>y(O).conversation(M,D),sendMessage:(O,M,D)=>y(O).sendMessage(M,D,{igUserId:O}),refresh:oe};return ae.$ready=oe(),ae},ui=null,Dt=()=>(ui===null&&(ui=ld()),ui);var Fb=e=>e.split(".").pop()?.replace(/-/g," ")??e,cd=new Map,pe=(e,t,s={})=>(cd.set(e,{id:e,title:s.title??Fb(e),...s.icon===void 0?{}:{icon:s.icon},palette:s.palette===!0,run:t}),()=>cd.delete(e));var Ee=fe(),Pe=Fe([]),ud=Sl(()=>as.value),cr=Fe(0),mi=fe(),Yk=Fe([]),Gk=fe(),ge=(e,t)=>{let s=e.peek();return e.subscribe(n=>{n!==s&&(s=n,t(n))})};var dd=!1;Bl.subscribe(e=>{dd||e===null||(dd=!0,mi.emit({newMode:null}))});ge(Vl.changed,()=>{Pe.value=Pe.peek().slice(),Ee.emit({})});ge(Wl,()=>{cr.value=cr.peek()+1});ge(Hl,()=>{cr.value=cr.peek()+1});var wt=new Map,Ub=(e,t)=>`${e}/${t}`,dr=async()=>{wt.clear();for(let[e,t]of[[Gs,"social-post"],[Un,"social-profile"],[ms,"social-experiment"]])for(let s of await yt(e)){if(s.kind!=="file"||!s.name.endsWith(".md"))continue;let n=await ne(`${e}/${s.name}`);if(n===null)continue;let r=Ae(n);r.type===t&&wt.set(Ub(e,s.name.replace(/\.md$/,"")),r)}},hi=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,pd=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),fi=e=>[...wt.entries()].find(([,t])=>t.type==="social-post"&&t.id===e)?.[0]??null,Vb=async(e,t)=>{let s=pd(e)||t,n=`${Gs}/${s}`,r=2;for(;await tn(n);)n=`${Gs}/${s}-${r++}`;return n},gi=e=>[...wt.entries()].find(([,t])=>t.type==="social-profile"&&t.id===e)?.[0]??null,Bb=async(e,t,s)=>{let n=`${Un}/${pd(e)||t}`;if(n===s)return n;let r=n,o=2;for(;;){let i=await tn(r);if(!i||i.id===t)return r;r=`${n}-${o++}`}},qt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),tn=async e=>{let t=await ne(`${e}.md`);return t===null?null:Ae(t)},bi=async(e,t,s="Save social record")=>{await ve.snapshot([Ue(`${e}.md`)],s,()=>Te(`${e}.md`,je(t))),wt.set(e,{...t})},sn=async(e,t="Delete social record")=>{await ve.snapshot([Ue(`${e}.md`)],t,()=>us(`${e}.md`)),wt.delete(e)};var yi=e=>({id:e.id,type:e.type,title:e.title||"",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:qt(e.postedUrls)?e.postedUrls:{},captions:qt(e.captions)?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:qt(e.publications)?e.publications:{},remoteMedia:qt(e.remoteMedia)?e.remoteMedia:null,about:Array.isArray(e.about)?e.about.filter(t=>typeof t=="string"&&t):[],createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),ur=e=>({id:e.id,type:e.type,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),Xe=()=>{let e=[...wt.entries()].filter(([t])=>t.startsWith(`${Gs}/`)).map(([t,s])=>({...yi(s),slug:t}));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},be=()=>{let e=[...wt.entries()].filter(([t])=>t.startsWith(`${Un}/`)).map(([t,s])=>({...ur(s),slug:t}));return e.sort((t,s)=>(t.displayName||t.handle||"").localeCompare(s.displayName||s.handle||"")),e},pr=async()=>{let e=be();if(!e.length)return null;let{getSettings:t}=await import("./settings-YAGGCWIO.js"),s=await t();return e.find(n=>n.id===s.defaultProfileId)||e[0]},Be=async e=>{let t=fi(e);if(!t)return null;let s=await tn(t);return s?{...yi(s),body:String(s.body||""),slug:t}:null},lt=async e=>{let t=gi(e);if(!t)return null;let s=await tn(t);return s?{...ur(s),body:String(s.body||""),slug:t}:null},qb=e=>(String(e||"").split(`
`).map(s=>s.trim()).find(Boolean)||"").slice(0,80)||null,Ot=async e=>{if(!e?.id)throw new Error("Post id required");let t=new Date().toISOString(),s={type:"social-post",id:e.id,title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:e.postedUrls||{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},...e.perSlideCaptions?{perSlideCaptions:!0}:{},...Array.isArray(e.slideCaptions)&&e.slideCaptions.some(r=>r)?{slideCaptions:e.slideCaptions}:{},tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||qb(e.body),templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],...e.placement==="reel"||e.placement==="story"?{placement:e.placement}:{},...qt(e.publications)&&Object.keys(e.publications).length?{publications:e.publications}:{},...e.remoteMedia?{remoteMedia:e.remoteMedia}:{},...e.about?.length?{about:e.about}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},n=e.slug||fi(e.id)||await Vb(String(s.title),e.id);return await bi(n,s,`Save post ${s.title}`),{...yi(s),body:String(s.body),slug:n}},Ct=async e=>{if(!e?.id)throw new Error("Profile id required");let t=new Date().toISOString(),s={type:"social-profile",id:e.id,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],...e.instagramAccountId?{instagramAccountId:e.instagramAccountId}:{},...e.connectedAt?{connectedAt:e.connectedAt}:{},...e.insightsPulledAt?{insightsPulledAt:e.insightsPulledAt}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},n=gi(e.id),r=await Bb(String(s.handle),e.id,n);return await bi(r,s,`Save account ${s.handle||s.displayName}`),n&&n!==r&&await sn(n,"Move account record"),{...ur(s),body:String(s.body),slug:r}},md=async(e,t)=>{let s=await lt(e);if(!s)return null;let n=[...s.followerSnapshots||[],{at:new Date().toISOString(),count:Number(t)||0}];return Ct({...s,followerSnapshots:n})},hd=async e=>{let t=fi(e);t&&await sn(t,"Delete post")},mr=async e=>{let t=gi(e);t&&await sn(t,"Delete account")},fd=async()=>{let e=[];try{e=await yt(`${ps}/profiles`)}catch{return}for(let t of e){if(t.kind!=="file"||!t.name.endsWith(".md"))continue;let s=await ne(`${ps}/profiles/${t.name}`);if(s===null)continue;let n=Ae(s);n.type!=="social-profile"||!n.id||(await Ct({...ur(n),body:String(n.body||"")}),await sn(`${ps}/profiles/${t.name.replace(/\.md$/,"")}`,"Move account record"))}},Mt=(e,t)=>{if(!e||e.status===t)return e;let s=new Date,n={status:t,updatedAt:s.toISOString()};if(t==="posted"&&!e.postedAt&&(n.postedAt=s.toISOString()),t==="scheduled"&&!e.scheduledAt){let r=Ce(),[o,i,a]=(bt(s.toISOString(),r).date||"").split("-").map(Number),c=new Date(Date.UTC(o,i-1,a));c.setUTCDate(c.getUTCDate()+1);let d=g=>String(g).padStart(2,"0"),p=`${c.getUTCFullYear()}-${d(c.getUTCMonth()+1)}-${d(c.getUTCDate())}`;n.scheduledAt=at(p,"09:00",r)}return{...e,...n}},Pt=(e={})=>({id:hi("post"),type:"social-post",title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:e.profileIds||[],assets:e.assets||[],coverUri:e.coverUri||null,postedUrls:qt(e.postedUrls)?e.postedUrls:{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:e.tags||[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:qt(e.publications)?e.publications:{},remoteMedia:e.remoteMedia||null,about:e.about??[],body:e.body||""}),gd=(e,t)=>e?.captions&&e.captions[t]||e?.body||"",bd=(e,t)=>e?.perSlideCaptions&&Array.isArray(e.slideCaptions)&&e.slideCaptions[t]||"",wi=[{id:"keep",label:"Keep",icon:"check",variant:"success",hint:"It works. Make it part of the playbook."},{id:"kill",label:"Kill",icon:"x",variant:"danger",hint:"It didn't move the numbers. Stop doing it."},{id:"scale",label:"Scale",icon:"trending-up",variant:"info",hint:"It works big. Double down next week."}],yd=e=>wi.find(t=>t.id===e)||null,Wb=3,vi=e=>{let t=Math.floor(Number(e));return Number.isFinite(t)&&t>0?t:Wb},xi=e=>{let t=e.decision;return{id:e.id,type:e.type,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:vi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:t&&["keep","kill","scale"].includes(t.verdict||"")?{verdict:t.verdict,notes:t.notes||"",at:t.at||null}:null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}},$i=()=>{let e=[...wt.entries()].filter(([t])=>t.startsWith(`${ms}/`)).map(([,t])=>xi(t));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},wd=async e=>{let t=await tn(`${ms}/${e}`);return t?{...xi(t),body:String(t.body||"")}:null},hr=async e=>{if(!e?.id)throw new Error("Experiment id required");let t=new Date().toISOString(),s={type:"social-experiment",id:e.id,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:vi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:e.decision&&["keep","kill","scale"].includes(e.decision.verdict)?{verdict:e.decision.verdict,notes:e.decision.notes||"",at:e.decision.at||t}:null,createdAt:e.createdAt||t,updatedAt:t,body:e.body||""};return await bi(`${ms}/${e.id}`,s,`Save experiment ${s.title}`),xi(s)},vd=async e=>{await sn(`${ms}/${e}`,"Delete experiment")},fr=(e={})=>({id:hi("exp"),type:"social-experiment",title:e.title||"New experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:e.variants||["A","B"],durationWeeks:vi(e.durationWeeks),status:"running",conclusion:"",decision:null,body:""}),xd=e=>Xe().find(t=>t.carouselSlug===e)||null,Wt=(e={})=>({id:hi("prof"),type:"social-profile",platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:e.defaultHashtags||[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null,body:e.body||""});var gr=864e5,Hb=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],K=e=>{let t=e?.metrics;return Array.isArray(t)&&t.length?t[t.length-1]:null},Ze=e=>{if(!e)return 0;let t=Number(e.views)||0;return t?((Number(e.likes)||0)+(Number(e.comments)||0)+(Number(e.saves)||0)+(Number(e.shares)||0))/t:0},qe=(e,t=Date.now())=>{if(e?.status!=="posted"||!e.postedAt)return null;let s=new Date(e.postedAt).getTime();if(!Number.isFinite(s))return null;let n=t-s,r=Array.isArray(e.metrics)?e.metrics:[];return r.length?!r.some(i=>{let a=new Date(i.at).getTime();return Number.isFinite(a)&&a-s>=6*gr})&&n>=7*gr&&n<=21*gr?"7d":null:n>=gr?"24h":null},rn=e=>{if(e?.format==="carousel")return"carousel";let t=e?.assets?.[0]||"";return!t&&e?.remoteMedia?e.remoteMedia.mediaType==="VIDEO"?"video":"image":/\.(mp4|webm|mov|mkv)$/i.test(t)?"video":"image"},Kb=e=>{if(!e.length)return 0;let t=[...e].sort((n,r)=>n-r),s=Math.floor(t.length/2);return t.length%2?t[s]:(t[s-1]+t[s])/2},kd=(e,t,s)=>{let n=s.map(o=>Number(K(o)?.views)||0),r=s.map(o=>Ze(K(o)));return{key:e,label:t,n:s.length,avgViews:n.length?Math.round(n.reduce((o,i)=>o+i,0)/n.length):0,medianViews:Math.round(Kb(n)),avgER:r.length?r.reduce((o,i)=>o+i,0)/r.length:0}},nn=(e,t,s=n=>String(n))=>{let n=new Map;for(let r of e){let o=t(r);o!=null&&(n.has(o)||n.set(o,[]),n.get(o).push(r))}return[...n.entries()].map(([r,o])=>kd(r,s(r),o))},$d=[[0,"00\u201303"],[3,"03\u201306"],[6,"06\u201309"],[9,"09\u201312"],[12,"12\u201315"],[15,"15\u201318"],[18,"18\u201321"],[21,"21\u201324"]],on=(e,t)=>{let s=(e||[]).filter(o=>o.status==="posted"&&o.postedAt&&K(o)),n=o=>nc(o.postedAt,t),r=o=>{let i=sc(o.postedAt,t);return $d.reduce((a,[c])=>i>=c?c:a,0)};return{byDay:nn(s,n,o=>Hb[o]||String(o)).sort((o,i)=>Number(o.key)-Number(i.key)),byHour:nn(s,r,o=>$d.find(([i])=>i===o)?.[1]||String(o)).sort((o,i)=>Number(o.key)-Number(i.key)),byKind:nn(s,rn).sort((o,i)=>i.avgViews-o.avgViews),bySeries:nn(s,o=>o.series||null).sort((o,i)=>i.avgViews-o.avgViews),byTemplate:nn(s,o=>o.templateId||null).sort((o,i)=>i.avgViews-o.avgViews)}},_d=(e,t)=>{let s=(t||[]).filter(i=>i.experimentId===e.id),n=(e.variants||[]).map(i=>{let a=s.filter(c=>c.variant===i);return{...kd(i,i,a),posts:a}}),r=new Set(e.variants||[]),o=s.filter(i=>!i.variant||!r.has(i.variant));return{variants:n,unassigned:o,total:s.length}},br=(e,t)=>{let s=(e||[]).filter(c=>c.status==="posted"),n=s.filter(c=>K(c)),r=n.map(c=>Number(K(c)?.views)||0),o=n.map(c=>Ze(K(c))),i=on(e,t),a=c=>c.length?c.reduce((d,p)=>p.avgViews>d.avgViews?p:d):null;return{published:s.length,withMetrics:n.length,avgViews:r.length?Math.round(r.reduce((c,d)=>c+d,0)/r.length):0,avgER:o.length?o.reduce((c,d)=>c+d,0)/o.length:0,bestDay:a(i.byDay),bestHour:a(i.byHour)}},se=e=>{let t=Number(e)||0;return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,"")}M`:t>=1e3?`${(t/1e3).toFixed(1).replace(/\.0$/,"")}K`:String(t)},vt=e=>`${((Number(e)||0)*100).toFixed(1)}%`,Ht=e=>{let t=ec(e?.objective);if(!t)return null;let s=K(e);if(!s)return null;let{key:n,label:r}=t.primaryMetric,o=n==="engagementRate"?vt(Ze(s)):se(s[n]);return{key:n,label:r,icon:t.icon,formatted:o}};var ct=[{id:"instagram",label:"Instagram",icon:"instagram",captionLimit:2200,hashtagLimit:30,defaultHashtags:[]},{id:"x",label:"X (Twitter)",icon:"twitter",captionLimit:280,hashtagLimit:5,defaultHashtags:[]},{id:"tiktok",label:"TikTok",icon:"music-2",captionLimit:2200,hashtagLimit:8,defaultHashtags:[]},{id:"youtube",label:"YouTube",icon:"youtube",captionLimit:5e3,hashtagLimit:15,defaultHashtags:[]},{id:"linkedin",label:"LinkedIn",icon:"linkedin",captionLimit:3e3,hashtagLimit:5,defaultHashtags:[]},{id:"threads",label:"Threads",icon:"at-sign",captionLimit:500,hashtagLimit:10,defaultHashtags:[]},{id:"facebook",label:"Facebook",icon:"facebook",captionLimit:63206,hashtagLimit:30,defaultHashtags:[]},{id:"custom",label:"Custom",icon:"globe",captionLimit:0,hashtagLimit:0,defaultHashtags:[]}],Sd=new Map(ct.map(e=>[e.id,e])),re=e=>Sd.get(e)||Sd.get("custom")||ct[ct.length-1],dt=[{id:"draft",label:"Draft",variant:"default",icon:"pencil",color:"var(--text-muted)"},{id:"scheduled",label:"Scheduled",variant:"warning",icon:"clock",color:"#f59e0b"},{id:"posted",label:"Posted",variant:"success",icon:"circle-check",color:"#10b981"},{id:"failed",label:"Failed",variant:"danger",icon:"circle-x",color:"#ef4444"},{id:"archived",label:"Archived",variant:"default",icon:"archive",color:"var(--text-muted)"}],Ad=new Map(dt.map(e=>[e.id,e])),Kt=e=>Ad.get(e)||Ad.get("draft")||dt[0],Td=[{id:"feed",label:"Feed"},{id:"reel",label:"Reel"},{id:"story",label:"Story"}];var Id=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),Yb=e=>Date.parse(String(e||"")),ki=(e,t)=>`${e}:${t}`,Ed=(e,t)=>{let s=e.from;if(s?.id&&t.instagramAccountId&&s.id===t.instagramAccountId)return!0;let n=Id(s?.username||e.username);return!!n&&n===Id(t.handle)},Gb=(e,t)=>(e.replies?.data||[]).some(s=>Ed(s,t)),Dd=(e,t,{privateReplies:s={}}={})=>{let n=[];for(let{post:o,profile:i}of e)for(let a of t[ki(o.id,i.id)]||[])Ed(a,i)||n.push({postId:o.id,profileId:i.id,post:o,profile:i,comment:a,answered:Gb(a,i)||!!(a.id&&s[a.id]),hidden:!!a.hidden});let r=o=>Yb(o.comment.timestamp)||0;return n.sort((o,i)=>r(i)-r(o))},Qb=e=>!e.answered&&!e.hidden,Od=e=>{let t=e.filter(Qb);return{items:e,unanswered:t.length,hidden:e.filter(s=>s.hidden).length,posts:new Set(t.map(s=>s.postId)).size}};var Cd=20,Md=2,Pd=10,Jb=/\.(mp4|mov|webm)$/i,Xb=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,Zb=/(?<![\p{L}\p{N}_.@])@[A-Za-z0-9._]+/gu,ey={expired:"The Instagram connection expired. Reconnect the account.",revoked:"Instagram access was removed for this account. Reconnect it."},ty={converting:"hosting",hosting:"hosting","creating-children":"container","waiting-children":"container","creating-container":"container","waiting-container":"processing",publishing:"publishing","fetching-permalink":"publishing",releasing:"publishing",done:"done"};var _i=e=>e.match(Xb)||[],sy=e=>e.match(Zb)||[],ny=e=>`#${String(e).replace(/\s+/g,"").replace(/^#+/,"")}`,ry=(e,t)=>e.perSlideCaptions&&e.slideCaptions[t]||"",oy=e=>{let t=Date.parse(e);return Number.isFinite(t)?new Date(t).toISOString():e},Rd=e=>{let t=String(e||"").trim();return/instagram\.com\/(?:[^/?#]+\/)?(?:p|reels?|tv)\/([\w-]+)/i.exec(t)?.[1]||t.replace(/[?#].*$/,"").replace(/\/+$/,"")},yr=e=>{if(e.format==="carousel"||e.assets.length>1)return"carousel";let t=e.placement==="story";return Jb.test(e.assets[0]||"")?t?"story":"reel":t?"story":"image"},Ld=(e,t)=>{let{captionLimit:s,hashtagLimit:n}=re("instagram"),r=String(e.captions.instagram||e.body||"").trim(),o=new Set(_i(r).map(c=>c.toLowerCase())),i=_i(r).length,a=[];for(let c of t.defaultHashtags.map(ny)){let d=c.toLowerCase();if(c.length<2||o.has(d))continue;let p=[r,[...a,c].join(" ")].filter(Boolean).join(`
`);if(i+1>n||p.length>s)break;o.add(d),a.push(c),i++}return[r,a.join(" ")].filter(Boolean).join(`
`).trim()},iy=e=>{let{captionLimit:t,hashtagLimit:s}=re("instagram"),n=String(e||""),r=_i(n).length,o=sy(n).length,i=[];return n.length>t&&i.push(`The caption has ${n.length} characters. Instagram allows ${t}.`),r>s&&i.push(`The caption has ${r} hashtags. Instagram allows ${s}.`),o>Cd&&i.push(`The caption mentions ${o} accounts. Instagram allows ${Cd}.`),i},Si=({post:e,profile:t,account:s,quota:n})=>{let r=[];t.platform!=="instagram"&&r.push("This profile is not an Instagram account."),s?s.status!=="active"&&r.push(ey[s.status]||"The Instagram account is not active. Reconnect it."):r.push("Connect the Instagram account first.");let o=e.assets.length,i=yr(e);return!o&&!e.remoteMedia&&r.push("Add an image or a video to the post."),e.placement==="story"&&i==="carousel"?r.push("A story takes one image or one video, not a carousel."):i==="carousel"&&o&&(o<Md||o>Pd)&&r.push(`A carousel takes ${Md} to ${Pd} items. This one has ${o}.`),e.placement!=="story"&&r.push(...iy(Ld(e,t))),n&&n.used>=n.total&&r.push(`The account used its ${n.total} posts for the last 24 hours. Try again later.`),r},Ai=({post:e,profile:t,account:s,items:n,cover:r})=>{let o=yr(e),i={};return r&&(i.cover=r),o==="reel"&&(i.shareToFeed=e.placement!=="reel"),{accountId:s.id,kind:o,items:n.map((a,c)=>{let d=a.alt||ry(e,c);return d?{...a,alt:d}:a}),caption:o==="story"?"":Ld(e,t),options:i}},Nd=e=>ty[e]||"hosting",ay=e=>e.media_product_type==="STORY"?"story":e.media_product_type==="REELS"?"reel":e.media_type==="CAROUSEL_ALBUM"?"carousel":e.media_type==="VIDEO"?"reel":"image",jd=(e,t,s=new Date().toISOString())=>{let n=String(e.caption||""),r=e.timestamp?oy(e.timestamp):s,o=e.permalink||"",i=n.split(`
`).map(p=>p.trim()).find(Boolean)||"",a=e.children?.data[0],c=e.media_product_type==="REELS"?"reel":e.media_product_type==="STORY"?"story":"feed",d={mediaId:e.id,...o?{permalink:o}:{},publishedAt:r,kind:ay(e)};return{title:i.slice(0,80)||`Instagram ${r.slice(0,10)}`,body:n,status:"posted",postedAt:r,format:e.media_type==="CAROUSEL_ALBUM"?"carousel":"single",placement:c,profileIds:[t.id],assets:[],remoteMedia:{id:e.id,mediaType:e.media_type||"",thumbnailUrl:e.thumbnail_url||e.media_url||a?.thumbnail_url||a?.media_url||"",permalink:o,...e.media_url?{mediaUrl:e.media_url}:{},fetchedAt:s},postedUrls:o?{[t.id]:o}:{},publications:{[t.id]:d},tags:["instagram-sync"]}},zd=(e,t)=>{let s=e.find(r=>Object.values(r.publications).some(o=>o.mediaId===t.id));if(s)return s;if(!t.permalink)return null;let n=Rd(t.permalink);return e.find(r=>Object.values(r.postedUrls).some(o=>o&&Rd(o)===n))||null};var Fd=e=>{let t={};for(let s of e){let n=String(s.day).slice(0,10),r=t[n]||{reach:0,views:0,accountsEngaged:0};s.reach!=null&&(r.reach=Number(s.reach)),s.views!=null&&(r.views=Number(s.views)),s.accounts_engaged!=null&&(r.accountsEngaged=Number(s.accounts_engaged)),s.follower_count!=null&&(r.followers=Number(s.follower_count)),t[n]=r}return t},ly=e=>e.replies?.data||[],Ti=(e,t)=>{let s=Date.parse(t||""),n=[],r=o=>{for(let i of o)(!Number.isFinite(s)||Date.parse(i.timestamp||"")>s)&&n.push(i),r(ly(i))};return r(e),n};var Vd=e=>`${ps}/insights/${e}.json`,Ud=e=>({profileId:e,pulledAt:null,days:{}}),an=async e=>{let t=Vd(e);try{if(!await oc(t))return Ud(e);let s=await ne(t),n=s===null?null:JSON.parse(s),r=n?.days;return{profileId:e,pulledAt:typeof n?.pulledAt=="string"?n.pulledAt:null,days:r&&typeof r=="object"&&!Array.isArray(r)?r:{}}}catch{return Ud(e)}},Bd=async(e,t,s=new Date().toISOString())=>{let r={...(await an(e)).days};for(let[i,a]of Object.entries(t))r[i]={...r[i],...a};let o={profileId:e,pulledAt:s,days:Object.fromEntries(Object.entries(r).sort(([i],[a])=>i.localeCompare(a)))};return await Te(Vd(e),JSON.stringify(o,null,2)),o};var qd=null;var cy=()=>ql()?.providers?.instagram??null,Wd=async()=>{if(!qd)try{return cy()}catch{return null}try{return(await qd()).instagram}catch{return null}};var uy=300,Qd=36e5,Ei=24*Qd,Hd=6*Qd,py=30*Ei,my=90*Ei,hy=15*6e4,fy=10*6e4,gy=500,Kd="The scheduled time passed before the post was queued. Publish it now or schedule it again.",ln="The Instagram tool does not expose comment replies, hiding or deleting yet.",wr=(e,t)=>`${e}:${t}`,Yt=e=>e instanceof Error?e.message:String(e),by=(e,t)=>Date.parse(e)===Date.parse(t),Yd=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),yy=e=>decodeURIComponent(e.split("/").pop()||e),Gd=(e,t)=>{let s=/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"";return Ys(s==="jpeg"?"jpg":s,t.type||void 0)},wy=e=>{let t=Number.NEGATIVE_INFINITY;for(let s of Ti(e,null))t=Math.max(t,Date.parse(s.timestamp||""));return Number.isFinite(t)?new Date(t).toISOString():null},Ii=()=>({enqueued:0,cancelled:0,failed:0,published:0}),Jd={props:{publishing:{},insightsPulledAt:"",commentsSeen:{},commentsUnread:0,privateReplies:{},instagramSyncedAt:{},syncingInstagram:!1,instagramAvailable:!1,instagramAccounts:[]},sync:{insightsPulledAt:{to:"local",key:"social_insights_pulled_at"},commentsSeen:{to:"local",key:"social_comments_seen"},privateReplies:{to:"local",key:"social_private_replies"},instagramSyncedAt:{to:"local",key:"social_instagram_synced_at"}},_instagram:null,_commentResources:new Map,_commentsInbox:null,_syncing:null,_inboxWatch:new Map,_editFlushers:new Map,_reconciling:null,_reconcileAgain:!1,_reconcileTimer:0,_autoPullAt:0,async connected(){this.$own([()=>{clearTimeout(this._reconcileTimer);for(let t of this._inboxWatch.values())t();this._inboxWatch.clear(),this._commentsInbox?.dispose();for(let t of this._commentResources.values())t.dispose()},this.$state.subscribe("scope",()=>this._commentsInbox?.invalidate())]);let e=await Wd();e&&(this._instagram=e,await e.$ready.catch(()=>{}),e.available&&(this.instagramAvailable=!0,this.instagramAccounts=[...e.accounts],this.$own([e.$state.subscribe("available",t=>{this.instagramAvailable=!!t}),e.$state.subscribe("accounts",t=>{this.instagramAccounts=Array.isArray(t)?[...t]:[],this._queueReconcile()}),e.$state.subscribe("queue",()=>this._queueReconcile())]),this._queueReconcile()))},available(){return this.instagramAvailable&&!!this._instagram},_requireInstagram(){if(!this.available()||!this._instagram)throw new Error("This app does not include Instagram publishing.");return this._instagram},accountFor(e){return!e?.instagramAccountId||!this.available()||!this._instagram?null:this._instagram.account(e.instagramAccountId)},connection(e){let t=this.accountFor(e);return t?t.status==="active"?"connected":t.status:"none"},hasConnectedProfiles(){return this.available()&&be().some(e=>this.connection(e)==="connected")},_connectedProfile(e){let t=be().find(s=>s.id===e);if(!t)throw new Error("Profile not found.");if(!t.instagramAccountId||this.connection(t)!=="connected")throw new Error("This profile is not connected to Instagram.");return{profile:t,accountId:t.instagramAccountId}},async connectInstagram({profileId:e=null}={}){let t=this._requireInstagram();return this.linkProfile(e,await t.connect())},async connectInstagramWithToken(e,t){let s=this._requireInstagram();return this.linkProfile(e,await s.connectWithToken(t))},async replaceInstagramToken(e,t){let s=this._requireInstagram(),n=be().find(r=>r.id===e);if(!n?.instagramAccountId)throw new Error("This account is not connected to Instagram yet.");return this.linkProfile(e,await s.connectWithToken(t,{accountId:n.instagramAccountId}))},async linkProfile(e,t){let s=be(),n=Yd(t.username),r=s.find(d=>d.id===e)??s.find(d=>d.instagramAccountId===t.id)??s.find(d=>d.platform==="instagram"&&Yd(d.handle)===n)??null,o=r&&await lt(r.id)||Wt({platform:"instagram"}),i=new Date().toISOString(),a=t.followersCount,c=await this.saveProfile({...o,platform:"instagram",handle:t.username,displayName:t.name||o.displayName||t.username,avatar:t.profilePictureUrl||o.avatar,instagramAccountId:t.id,connectedAt:i,...typeof a=="number"?{followerSnapshots:[...o.followerSnapshots??[],{at:i,count:a}]}:{}});return this._queueReconcile(),c},async refreshProfile(e){let t=this._requireInstagram(),{accountId:s}=this._connectedProfile(e);return this._recordProfile(e,await t.refreshAccount(s))},async _recordProfile(e,t,s={},n=null){let r=n??await lt(e);if(!r)return null;let o=t?.followersCount;return this.saveProfile({...r,...t?.profilePictureUrl?{avatar:t.profilePictureUrl}:{},...typeof o=="number"?{followerSnapshots:[...r.followerSnapshots,{at:new Date().toISOString(),count:o}]}:{},...s})},async disconnectInstagram(e){let t=this._requireInstagram(),s=await lt(e);if(!s)throw new Error("Profile not found.");let n=s.instagramAccountId,r=be().some(i=>i.id!==e&&i.instagramAccountId===n);n&&!r&&t.account(n)&&await t.disconnect(n);let o=await this.saveProfile({...s,instagramAccountId:null,connectedAt:null});return this._queueReconcile(),o},async enableMessages(e){let t=this._requireInstagram(),s=await t.enableMessages(e);return s||(this.instagramAccounts=[...t.accounts]),s},holdPostEdits(e,t){return this._editFlushers.set(e,t),()=>{this._editFlushers.get(e)===t&&this._editFlushers.delete(e)}},async flushPostEdits(e){await this._editFlushers.get(e)?.()},async schedulePost(e){await this.flushPostEdits(e);let t=await Be(e);if(!t)throw new Error("Post not found.");if(t.status==="posted")throw new Error("This post is already published.");let s=Mt(t,"scheduled");if(Date.parse(s.scheduledAt||"")<Date.now())throw new Error("The time under When has passed. Pick a later one.");return s===t?t:this.savePost(s)},blockers(e,t){let s=be().find(n=>n.id===t);return s?Si({post:e,profile:s,account:this.accountFor(s)}):["The account is not in this workspace."]},quota(e){return xe((async()=>{throw new Error("The publishing limit is unavailable through the Instagram tool.")}),{name:`social:quota:${e}`,ready:!1})},async _loadMedia(e){let t=[];for(let r of e.assets){let o=await ds(r);if(!o)throw new Error(`Could not read ${yy(r)}.`);t.push({blob:o,mime:Gd(r,o)})}let s=yr(e)==="reel"?e.coverUri:null,n=s?await ds(s):null;return{items:t,cover:s&&n?{blob:n,mime:Gd(s,n)}:null}},_trackPublish(e,t){let s={...this.publishing};t?s[e]=t:delete s[e],this.publishing=s},async publishPost(e,{profileIds:t,onProgress:s}={}){let n=this._requireInstagram();await this.flushPostEdits(e);let r=await Be(e);if(!r)throw new Error("Post not found.");let o=be(),i=!!t?.length,a=t?.length?t:r.profileIds.filter(f=>!r.publications[f]?.mediaId),c=[];for(let f of a){let y=o.find(_=>_.id===f);if(!y||!i&&this.connection(y)!=="connected")continue;let w=this.blockers(r,y.id);if(w.length)throw new Error(w[0]);let v=this.accountFor(y);if(!v)throw new Error("Connect the Instagram account first.");if(n.queue.some(_=>_.id===wr(r.id,v.id)&&_.status==="publishing"))throw new Error("This post is publishing on schedule right now.");c.push({profile:y,account:v})}if(!c.length)throw new Error("Connect an Instagram account to this post first.");let d=await this._loadMedia(r),p={},g=[];try{for(let{profile:f,account:y}of c){this._trackPublish(r.id,{profileId:f.id,stage:"hosting"});try{let w=n.queue.find(b=>b.id===wr(r.id,y.id)&&b.status==="queued");w&&await n.cancel(w.id);let v=Ai({post:r,profile:f,account:y,...d}),_=await n.publishNow(v),m=Nd("done");s?.({step:"done",profileId:f.id,stage:m});let h=await this.writePublication(r.id,f.id,{mediaId:_.mediaId,permalink:_.permalink,publishedAt:new Date().toISOString(),kind:v.kind});h&&(p[f.id]=h),this._notify("success","Published on Instagram",`${r.title} on @${f.handle}.`)}catch(w){g.push(w);let v=await this.writePublication(r.id,f.id,{error:Yt(w)});v&&(p[f.id]=v),this._notify("error","Publishing failed",`${r.title} on @${f.handle}: ${Yt(w)}`)}}}finally{this._trackPublish(r.id,null)}if(g.length)throw g[0];return p},async writePublication(e,t,s){let n=await Be(e);if(!n)return null;let r={...n.publications[t],...s},o={...n,publications:{...n.publications},postedUrls:{...n.postedUrls}};s.mediaId?(Object.assign(r,{jobId:null,dueAt:null,error:null}),o.status="posted",o.postedAt=n.postedAt||s.publishedAt||new Date().toISOString(),s.permalink&&(o.postedUrls[t]=s.permalink)):s.error&&(Object.assign(r,{jobId:null,dueAt:null}),Object.entries(n.publications).some(([a,c])=>a!==t&&c.mediaId)||(o.status="failed"));let i=Object.fromEntries(Object.entries(r).filter(([,a])=>a!=null));return Object.keys(i).length?o.publications[t]=i:delete o.publications[t],await this.savePost(o),o.publications[t]??null},_queueReconcile(){clearTimeout(this._reconcileTimer),this._reconcileTimer=globalThis.setTimeout(()=>{this._reconcileTimer=0,this.reconcileJobs().catch(e=>console.warn("[social] syncing posts with the Instagram queue failed:",Yt(e))).then(()=>this._autoPullInsights())},uy)},reconcileJobs(){if(!this.available())return Promise.resolve(Ii());if(this._reconciling)return this._reconcileAgain=!0,this._reconciling;let e=async()=>{try{let t=Ii();do{this._reconcileAgain=!1;let s=await this._reconcilePass();for(let n of Object.keys(t))t[n]+=s[n]}while(this._reconcileAgain);return t}finally{this._reconciling=null}};return this._reconciling=e(),this._reconciling},async _reconcilePass(){let e=this._requireInstagram(),t=Ii(),s=Date.now(),n=new Map(e.queue.map(c=>[c.id,c])),r=new Map(be().map(c=>[c.id,c])),o=Xe(),i=new Set;for(let c of o)for(let d of c.profileIds){let p=r.get(d),g=c.publications[d]||{};if(!p||p.platform!=="instagram"||g.mediaId)continue;let{keep:f,change:y}=await this._reconcileTarget(c,p,g,n,s);f&&i.add(f),y&&t[y]++}let a=new Set(o.map(c=>c.id));for(let c of e.queue)c.status==="queued"&&c.ref&&a.has(c.ref)&&c.id===wr(c.ref,c.accountId)&&!i.has(c.id)&&(await e.cancel(c.id),t.cancelled++);return t},async _reconcileTarget(e,t,s,n,r){let o=this._requireInstagram(),i=this.accountFor(t),a=i?wr(e.id,i.id):null,c=s.jobId&&n.get(s.jobId)||a&&n.get(a)||null,d=!!c&&c?.id===s.jobId;if(c?.status==="published"&&c.result)return await this.writePublication(e.id,t.id,{mediaId:c.result.mediaId,permalink:c.result.permalink,publishedAt:c.updatedAt,kind:c.request.kind}),{change:"published"};if(c?.status==="publishing")return{keep:c.id};let p=!!c&&d&&c?.status==="failed"&&c.lastError?.kind==="expired-media";if(c&&d&&c.status==="failed"&&!p)return await this.writePublication(e.id,t.id,{error:c.lastError?.message||"Publishing failed."}),{change:"failed"};let g=e.status==="scheduled"?Date.parse(e.scheduledAt||""):Number.NaN;if(!Number.isFinite(g))return(s.jobId||s.dueAt)&&await this.writePublication(e.id,t.id,{jobId:null,dueAt:null}),{};if(!a||!i||i.status!=="active")return{};let f=new Date(g).toISOString(),y=d&&s.dueAt?s.dueAt:c?.dueAt;if(c?.status==="queued"&&c.id===a&&y&&by(y,f))return(s.jobId!==a||s.dueAt!==f||s.error)&&await this.writePublication(e.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a};for(let w of new Set([s.jobId,a])){let v=w?n.get(w):null;v&&(v.status==="queued"&&await o.cancel(v.id),await o.remove(v.id))}if(!p&&g<r-(s.jobId&&!c?0:fy))return await this.writePublication(e.id,t.id,{error:Kd}),this._notify("error","Scheduled post missed",`${e.title} on @${t.handle}. ${Kd}`),{change:"failed"};try{let w=await Be(e.id);if(!w)return{};let v=Si({post:w,profile:t,account:i});if(v.length)throw new Error(v[0]);let _=Ai({post:w,profile:t,account:i,...await this._loadMedia(w)}),m=p?new Date(Math.max(g,r)).toISOString():f;return await o.schedule(_,m,{id:a,ref:w.id}),await this.writePublication(w.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a,change:"enqueued"}}catch(w){return await this.writePublication(e.id,t.id,{error:Yt(w)}),this._notify("error","Could not schedule the post",`${e.title} on @${t.handle}: ${Yt(w)}`),{change:"failed"}}},async syncInstagram(e=null,{limit:t=200}={}){let s=this._requireInstagram(),n=e?[this._connectedProfile(e)]:be().filter(i=>this.connection(i)==="connected").map(i=>this._connectedProfile(i.id)),r=0,o=0;for(let{profile:i,accountId:a}of n){let c=Xe(),d,p=0;do{let g=await s.media(a,{limit:Math.min(t-p,50),...d?{after:d}:{}});for(let f of g.data){let y=jd(f,i),w=zd(c,f);if(!w){c=[...c,await this.savePost(Pt(y))],r++;continue}o++;let v=y.publications?.[i.id];v&&!Object.values(w.publications).some(_=>_.mediaId===f.id)&&await this.writePublication(w.id,i.id,v)}p+=g.data.length,d=g.after??void 0}while(d&&p<t)}return{created:r,matched:o}},syncRecent({force:e=!1,limit:t=50}={}){if(this._syncing)return this._syncing;let s=Date.now(),n=this.available()?this.scopedProfiles().filter(o=>this.connection(o)==="connected"&&(e||!(s-Date.parse(this.instagramSyncedAt[o.id]||"")<hy))):[];if(!n.length)return Promise.resolve({created:0,matched:0});this.syncingInstagram=!0;let r=async()=>{let o=0,i=0;try{for(let a of n){let c=await this.syncInstagram(a.id,{limit:t});o+=c.created,i+=c.matched,this.instagramSyncedAt={...this.instagramSyncedAt,[a.id]:new Date().toISOString()}}}finally{this.syncingInstagram=!1,this._syncing=null,this._commentsInbox?.invalidate()}return{created:o,matched:i}};return this._syncing=r(),this._syncing},async pullInsights({profileIds:e}={}){let t=this._requireInstagram(),s=Date.now(),n=new Date(s).toISOString(),r=e?.length?new Set(e):null,o=be().filter(c=>(!r||r.has(c.id))&&this.connection(c)==="connected"),i=[],a=0;for(let c of o){let d=c.instagramAccountId;try{let p=await an(c.id),g=Date.parse(p.pulledAt||""),f=new Date(Math.max(Number.isFinite(g)?g-Ei:0,s-py)),y=await t.insights(d,{since:f});await Bd(c.id,Fd(y),n),await this._recordProfile(c.id,t.account(d),{insightsPulledAt:n},c),a++}catch(p){i.push(p),console.warn(`[social] pulling insights for @${c.handle} failed:`,Yt(p))}}if(!a&&i.length)throw i[0];return a&&(this.insightsPulledAt=n),{posts:0,profiles:a}},async _autoPullInsights(){let e=Date.now(),t=Date.parse(this.insightsPulledAt||"");if(Number.isFinite(t)&&e-t<Hd||e-this._autoPullAt<Hd||!this.hasConnectedProfiles())return null;this._autoPullAt=e;try{return await this.pullInsights()}catch(s){return console.warn("[social] pulling Instagram insights failed:",Yt(s)),null}},_commentTarget(e,t){let s=Xe().find(r=>r.id===e)?.publications[t]?.mediaId,n=be().find(r=>r.id===t)?.instagramAccountId;return s&&n?{mediaId:s,accountId:n}:null},comments(e,t){let s=this._commentTarget(e,t);if(!s)return null;let n=this._commentResources.get(s.mediaId);if(n)return n;let r=xe(async()=>{let o=this._requireInstagram(),i=[],a;do{let c=await o.comments(s.mediaId,a?{after:a}:{},s.accountId);i.push(...c.data),a=c.after??void 0}while(a&&i.length<gy);return i},{name:`social:comments:${s.mediaId}`,ready:!1,eager:!1});return this._commentResources.set(s.mediaId,r),r},async replyComment(e,t,s,n){throw new Error(ln)},async createComment(e,t,s){throw new Error(ln)},async hideComment(e,t,s,n=!0){throw new Error(ln)},async deleteComment(e,t,s){throw new Error(ln)},async setCommentsEnabled(e,t,s){throw new Error(ln)},async replyPrivately(e,t,s,n){let r=this._requireInstagram(),o=this._commentTarget(e,t);if(!o)throw new Error("This post is not published on that account.");let i=await r.sendMessage(o.accountId,{comment_id:s},n);return this.privateReplies={...this.privateReplies,[s]:new Date().toISOString()},this._commentsInbox?.invalidate(),i},commentTargets(){if(!this.available())return[];let e=Date.now(),t=new Map(be().filter(n=>this.connection(n)==="connected").map(n=>[n.id,n])),s=[];for(let n of Xe())if(this.inScope(n))for(let[r,o]of Object.entries(n.publications)){let i=t.get(r),a=Date.parse(o.publishedAt||n.postedAt||"");!i||!o.mediaId||this.scope!=="all"&&r!==this.scope||Number.isFinite(a)&&e-a<=my&&s.push({post:n,profile:i})}return s},commentsInbox(){if(this._commentsInbox)return this._commentsInbox;let e=xe(()=>this._loadCommentsInbox(),{name:"social:comments-inbox",ready:!1});return this._commentsInbox=e,e},async _loadCommentsInbox(){let e=this.commentTargets(),t={},s=[];if(await Promise.all(e.map(async({post:r,profile:o})=>{let i=this.comments(r.id,o.id);if(i){this._watchComments(i);try{t[ki(r.id,o.id)]=await i.ensure()}catch(a){s.push(a)}}})),s.length&&s.length===e.length)throw s[0];let n=Od(Dd(e,t,{privateReplies:this.privateReplies}));return this.commentsUnread=n.unanswered,n},_watchComments(e){if(this._inboxWatch.has(e))return;let t={first:!0};this._inboxWatch.set(e,e.subscribe(()=>{t.first?t.first=!1:this._commentsInbox?.invalidate()}))},async refreshCommentsInbox(){let e=this.commentsInbox();return await Promise.allSettled(this.commentTargets().map(({post:t,profile:s})=>this.comments(t.id,s.id)?.refresh())),e.refresh()},async checkComments(e,t){this._requireInstagram();let s=this._commentTarget(e,t),n=this.comments(e,t);if(!s||!n)return[];let r=await n.refresh(),o=this.commentsSeen[s.mediaId]||null,i=Ti(r,o),a=wy(r);if(a&&a!==o&&(this.commentsSeen={...this.commentsSeen,[s.mediaId]:a}),o&&i.length){let c=Xe().find(d=>d.id===e)?.title||"A post";this._notify("info",i.length===1?"1 new comment":`${i.length} new comments`,c)}return i},_notify(e,t,s){q.notify({title:t,body:s,kind:e==="warn"?"warning":e})}};var Gt=e=>Date.parse(String(e||"").replace(/([+-]\d{2})(\d{2})$/,"$1:$2")),ks=e=>[...e?.messages?.data??[]].sort((t,s)=>(Gt(t.created_time)||0)-(Gt(s.created_time)||0)),Di=(e,t)=>!!e.from?.id&&e.from?.id!==t,Oi=(e,t,s=Date.now())=>{let n=Number.NEGATIVE_INFINITY;for(let o of e)Di(o,t)&&(n=Math.max(n,Gt(o.created_time)||Number.NEGATIVE_INFINITY));if(!Number.isFinite(n))return{open:!1,closesAt:null};let r=n+864e5;return{open:s<r,closesAt:new Date(r).toISOString()}};var Xd=e=>{if(!e)return"";if(e.message)return e.message;let t=e.attachments?.data[0];return t?t.video_data?"Video":t.image_data?"Photo":"Attachment":""};var vy=(e,t,s="")=>{let n=s.replace(/^@+/,"").toLowerCase(),r=i=>!!i?.id&&i?.id!==t&&(!n||String(i?.username||"").toLowerCase()!==n),o=(e?.participants?.data??[]).find(r)??ks(e).map(i=>i.from).find(r);return{id:o?.id??"",username:o?.username??""}},xy=(e,t,s="")=>{let n=s.replace(/^@+/,"").toLowerCase();return(n?e?.participants?.data.find(o=>String(o.username||"").toLowerCase()===n):void 0)?.id||t},cn=e=>Gt(e.updated_time)||Gt(ks(e).at(-1)?.created_time)||0,Zd=e=>[...e].sort((t,s)=>cn(s)-cn(t));var eu=({profile:e,accountId:t,conversation:s,done:n,now:r=Date.now()})=>{let o=xy(s,t,e.handle),i=ks(s),a=i.at(-1)??null;return{profileId:e.id,profile:e,selfId:o,conversation:s,other:vy(s,o,e.handle),last:a,inbound:!!(a&&Di(a,o)),window:Oi(i,o,r),done:n}},Ci=(e,t)=>{let s=new Set(t),n=e.map(r=>r.done===s.has(r.conversation.id)?r:{...r,done:s.has(r.conversation.id)});return{items:n,open:n.filter(r=>!r.done).length}},tu=(e,t,s)=>{let n=s?Gt(s):Number.NEGATIVE_INFINITY;return e.filter(r=>Di(r,t)&&Gt(r.created_time)>n)};var su=50,$y="id,updated_time,participants,messages.limit(10){id,created_time,from,to,message,attachments}",ky="The reply window closed 24 hours after their last message. Instagram lets you answer once they write again.",_y=e=>e instanceof Error?e.message:String(e),nu=(e,t)=>`${e}:${t}`,ru={props:{messagesDone:[],messagesSeen:{},messagesOpen:0},sync:{messagesDone:{to:"local",key:"social_messages_done"},messagesSeen:{to:"local",key:"social_messages_seen"}},_conversationResources:new Map,_threadResources:new Map,_inbox:null,_inboxKey:"",async connected(){this.$own([()=>{for(let e of[...this._conversationResources.values(),...this._threadResources.values()])e.dispose();this._inbox?.dispose()},this.$state.subscribe("scope",()=>this._watchInbox()),this.$state.subscribe("profiles",()=>this._watchInbox()),this.$state.subscribe("instagramAccounts",()=>this._watchInbox())])},_watchInbox(){let e=this.messagingProfiles().map(t=>`${t.id}:${t.instagramAccountId}`).join(",");e!==this._inboxKey&&(this._inboxKey=e,this._inbox?.invalidate())},messagesAvailable(e){return!e?.instagramAccountId||this.connection(e)!=="connected"?!1:this._instagram?.canMessage(e.instagramAccountId)??!1},messagingProfiles(){return this.available()?this.scopedProfiles().filter(e=>this.messagesAvailable(e)):[]},conversations(e){let t=this._conversationResources.get(e);if(t)return t;let s=xe(async()=>{let n=this._requireInstagram(),{accountId:r}=this._connectedProfile(e),o=[],i;do{let a=await n.messages(r,{fields:$y,...i?{after:i}:{}});o.push(...a.data),i=a.after??void 0}while(i&&o.length<su);return Zd(o.slice(0,su))},{name:`social:conversations:${e}`,ready:!1});return this._conversationResources.set(e,s),s},conversation(e,t){let s=nu(e,t),n=this._threadResources.get(s);if(n)return n;let r=xe(async()=>{let o=this._requireInstagram(),{accountId:i}=this._connectedProfile(e);return await o.conversation(i,t)},{name:`social:conversation:${s}`,ready:!1});return this._threadResources.set(s,r),r},messagesInbox(){if(this._inbox)return this._inbox;let e=xe(async()=>{let t=Date.now(),s=[],n=[];for(let o of this.messagingProfiles())try{let i=await this.conversations(o.id).refresh(),a=String(o.instagramAccountId);for(let c of i)s.push(eu({profile:o,accountId:a,conversation:c,done:!1,now:t}))}catch(i){n.push({profileId:o.id,handle:o.handle,message:_y(i)})}s.sort((o,i)=>cn(i.conversation)-cn(o.conversation));let r=Ci(s,this.messagesDone);return this.messagesOpen=r.open,{...r,errors:n}},{name:"social:messages",ready:!1});return this._inbox=e,e},async refreshMessages(){for(let e of this._threadResources.values())e.invalidate();await this.messagesInbox().refresh()},async sendMessage(e,t,s){let n=this._requireInstagram(),r=s.trim();if(!r)throw new Error("Write a message to send.");let{accountId:o}=this._connectedProfile(e),i=this._inbox?.peek()?.items.find(d=>d.profileId===e&&d.other.id===t)??null,a=i?this._threadResources.get(nu(e,i.conversation.id))?.peek():void 0;if(i&&!Oi(ks(a??i.conversation),i.selfId).open)throw new Error(ky);let c=await n.sendMessage(o,t,r);return i&&await this.conversation(e,i.conversation.id).refresh(),await this.messagesInbox().refresh(),c},markConversationDone(e){this.messagesDone.includes(e)||(this.messagesDone=[...this.messagesDone,e]),this._applyDone()},reopenConversation(e){this.messagesDone=this.messagesDone.filter(t=>t!==e),this._applyDone()},_applyDone(){let e=this._inbox,t=e?.peek();if(!e||!t)return;let s=Ci(t.items,this.messagesDone);this.messagesOpen=s.open,e.mutate(()=>({...t,...s}))},async checkMessages(){if(!this.available())return[];await this.refreshMessages();let e=this.messagesInbox().peek();if(!e)return[];let t=!Object.keys(this.messagesSeen).length,s={...this.messagesSeen},n=[],r=[];for(let o of e.items){let i=o.conversation.id,a=tu(ks(o.conversation),o.selfId,s[i]),c=a.at(-1);if(c?.created_time&&(s[i]=c.created_time,!t)){for(let d of a)n.push({handle:o.other.username,message:d});o.done&&r.push(i)}}if(Object.keys(s).some(o=>s[o]!==this.messagesSeen[o])&&(this.messagesSeen=s),r.length&&(this.messagesDone=this.messagesDone.filter(o=>!r.includes(o)),this._applyDone()),n.length){let o=[...new Set(n.map(c=>c.handle).filter(Boolean))],i=n[n.length-1],a=o.length===1?`@${o[0]}: ${Xd(i.message)}`:`From ${o.map(c=>`@${c}`).join(", ")}`;this._notify("info",n.length===1?"1 new message":`${n.length} new messages`,a)}return n.map(o=>o.message)}};var ou="file:///media/_social/";var Sy=ot({name:"social",mixins:[Jd,ru],props:{posts:[],profiles:[],experiments:[],scope:"all",savedReplies:[]},sync:{scope:{to:"local",key:"social_scope"}},async connected(){this.$own([Ee.on(()=>this.refresh()),ge(Pe,()=>this.refresh()),this.$state.subscribe("profiles",()=>{this.profiles.length&&!this.scopeProfile()&&(this.scope="all")})])},setScope(e){return this.scope=e!=="all"&&this.profiles.some(t=>t.id===e)?e:"all",this.scope},scopeProfile(){return this.scope==="all"?null:this.profiles.find(e=>e.id===this.scope)??null},inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},scopedPosts(){return this.posts.filter(e=>this.inScope(e))},scopedProfiles(){let e=this.scopeProfile();return e?[e]:this.profiles},scopedExperiments(){if(this.scope==="all")return this.experiments;let e=new Set(this.scopedPosts().map(t=>t.experimentId).filter(Boolean));return this.experiments.filter(t=>e.has(t.id))},async saveReply({id:e,title:t,text:s}){let n=await this.getSettings(),r={id:e||`reply_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,title:t,text:s},i=n.savedReplies.some(a=>a.id===r.id)?n.savedReplies.map(a=>a.id===r.id?r:a):[...n.savedReplies,r];return await this.saveSettings({...n,savedReplies:i}),this.savedReplies=i,r},async removeReply(e){let t=await this.getSettings(),s=t.savedReplies.filter(n=>n.id!==e);await this.saveSettings({...t,savedReplies:s}),this.savedReplies=s},async refresh(){if(!(await ce()).ready)return this.posts;await dr(),this.posts=Xe(),this.profiles=be(),this.experiments=$i();let e=await this.getSettings();return this.savedReplies=e.savedReplies,this.posts},listPosts(){return Xe()},listProfiles(){return be()},listExperiments(){return $i()},getPost(e){return Be(e)},getProfile(e){return lt(e)},getExperiment(e){return wd(e)},newPost(e){return Pt(e)},newProfile(e){return Wt(e)},newExperiment(e){return fr(e)},async savePost(e){let t=await Ot(e);return await this.refresh(),t},async saveProfile(e){let t=await Ct(e);return await this.refresh(),t},async saveExperiment(e){let t=await hr(e);return await this.refresh(),t},async deletePost(e){await hd(e),await this.refresh()},async deleteProfile(e){await mr(e),await this.refresh()},async deleteExperiment(e){await vd(e),await this.refresh()},setPostStatus(e,t){return Mt(e,t)},async logFollowerCount(e,t){let s=await md(e,t);return await this.refresh(),s},getActiveProfile(){return pr()},findPostByCarousel(e){return xd(e)},postsAbout(e){return Xe().filter(t=>t.about.includes(e))},captionForPlatform(e,t){return gd(e,t)},slideCaption(e,t){return bd(e,t)},migrateProfilesToAccounts(){return fd()},platforms(){return ct},platform(e){return re(e)},statusList(){return dt},status(e){return Kt(e)},verdicts(){return wi},verdictMeta(e){return yd(e)},latestSnapshot(e){return K(e)},engagementRate(e){return Ze(e)},metricsDue(e,t){return qe(e,t)},contentKind(e){return rn(e)},buildCuts(e){return on(e,Ce())},experimentSummary(e,t){return _d(e,t)},kpis(e){return br(e,Ce())},compactNumber(e){return se(e)},formatER(e){return vt(e)},objectiveMetric(e){return Ht(e)},getSettings(){return Vn()},async saveSettings(e){return Bn(e)},resolveCta(e,t){return Xl(e,t)},defaultSettings(){return Jl},defaultElementToggles(){return Ql},createTrialVariants(){return Promise.resolve(null)},async fetchPostStats(e,t){return{}},async importerAvailable(e){return!1},socialRoot(){return ou}}),A=Sy;var Ri=864e5,Ay=36e5,Ty="2024-01-01",Iy="16:00",Ey=500,Li=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],lu=e=>{let[t,s,n]=e.split("-").map(Number);return Math.round(Date.UTC(t,s-1,n)/Ri)},iu=e=>new Date(e*Ri).toISOString().slice(0,10),au=e=>new Date(e*Ri).getUTCDay(),Dy=(e,t)=>new Date(Date.UTC(e,t+1,0)).getUTCDate(),Oy=e=>e.tz||Intl.DateTimeFormat().resolvedOptions().timeZone,Mi=e=>/^\d{1,2}:\d{2}$/.test(e.time||"")?e.time:Iy,Pi=e=>{let t=Number(e.weekday);return Number.isInteger(t)&&t>=0&&t<=6?t:5},Cy=(e,t)=>{if(au(t)!==Pi(e))return!1;if(e.every!=="2-weeks")return!0;let s=lu(e.anchor||Ty),n=s+(Pi(e)-au(s)+7)%7;return t>=n&&(t-n)%14===0},My=(e,t,s)=>{let n=Dy(t,s);if(e.day==="last")return n;let r=Number(e.day);return Math.min(Number.isInteger(r)&&r>=1?r:1,n)},dn=(e,t)=>{if(!e||e.every==="after-event")return null;let s=Date.parse(t),n=Oy(e),r=Mi(e),o=lu(bt(new Date(s).toISOString(),n).date);if(e.every==="month"){let[i,a]=iu(o).split("-").map(Number);for(let c=0;c<14;c++){let d=i+Math.floor((a-1+c)/12),p=(a-1+c)%12,g=`${d}-${String(p+1).padStart(2,"0")}-${String(My(e,d,p)).padStart(2,"0")}`,f=at(g,r,n);if(f&&Date.parse(f)>s)return f}return null}for(let i=o-1;i<=o+15;i++){if(!Cy(e,i))continue;let a=at(iu(i),r,n);if(a&&Date.parse(a)>s)return a}return null},Ni=(e,t,s)=>{let n=Date.parse(s),r=[],o=dn(e,new Date(Date.parse(t)-1).toISOString());for(;o&&Date.parse(o)<n&&r.length<Ey;)r.push(o),o=dn(e,o);return r},cu=(e,t)=>new Date(Date.parse(e)-(Number(t)||0)*Ay).toISOString(),Py=e=>{let t=e%100;return t>=11&&t<=13?`${e}th`:`${e}${["th","st","nd","rd"][e%10]||"th"}`},du=e=>{if(!e)return"";if(e.every==="after-event")return"After each event";if(e.every==="month")return e.day==="last"?"Monthly on the last day":`Monthly on the ${Py(Number(e.day)||1)}`;let t=Li[Pi(e)];return e.every==="2-weeks"?`Every other ${t} ${Mi(e)}`:`Every ${t} ${Mi(e)}`},uu=(e,t)=>bt(e,t||Intl.DateTimeFormat().resolvedOptions().timeZone).date;var pu={complete:{from:["listed"],to:"filled"},incomplete:{from:["filled"],to:"listed"},start:{from:["listed","filled"],to:"rendering"},defer:{from:["rendering"],to:"listed"},render:{from:["rendering"],to:"rendered"},auto:{from:["rendering"],to:"approved"},approve:{from:["rendered"],to:"approved"},unapprove:{from:["approved"],to:"rendered"},publish:{from:["approved"],to:"published"},skip:{from:["listed","filled"],to:"skipped"},fail:{from:["rendering"],to:"failed"},retry:{from:["failed"],to:"rendering"},refill:{from:["rendered","approved"],to:"rendering"}},mu=["listed","filled","rendering","rendered","approved","published","skipped","failed"],hu=(e,t)=>!!pu[t]?.from.includes(e),We=(e,t,s={})=>{let n=pu[t];if(!n)throw new Error(`unknown edition event "${t}"`);if(!n.from.includes(e.status))throw new Error(`an edition that is ${e.status} cannot ${t}`);return{...e,...s,status:n.to,updatedAt:s.updatedAt||new Date().toISOString()}},Qt=(e,t={})=>({at:e,ideaId:t.ideaId??null,inputs:t.inputs??{},projects:[],renders:{},postId:null,status:"listed",startedAt:null,notifiedAt:null,error:null,updatedAt:t.updatedAt||new Date().toISOString()}),vr=e=>e!=="published"&&e!=="skipped",fu=e=>e.status==="rendered"||e.status==="failed"||e.status==="listed"&&!!e.notifiedAt,gu={listed:{label:"Listed",variant:"default"},filled:{label:"Ready",variant:"info"},rendering:{label:"Rendering",variant:"info"},rendered:{label:"To review",variant:"warning"},approved:{label:"Approved",variant:"success"},published:{label:"Published",variant:"success"},skipped:{label:"Skipped",variant:"default"},failed:{label:"Failed",variant:"danger"}};var xr="series",bu="series",Ry=["week","2-weeks","month","after-event"],_s=new Map,yu=e=>`series://${e}`,Ly=()=>`ser_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,Ny=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48),Fi=e=>!!e&&typeof e=="object"&&!Array.isArray(e),$r=(e,t)=>e===""||e==null||!Number.isFinite(Number(e))?t:Number(e),jy=e=>{let t=Fi(e)?e:{};return{every:Ry.includes(String(t.every))?t.every:"week",weekday:Math.min(6,Math.max(0,Math.trunc($r(t.weekday,5)))),day:t.day==="last"?"last":Math.min(31,Math.max(1,Math.trunc($r(t.day,1)))),time:/^\d{1,2}:\d{2}$/.test(String(t.time||""))?String(t.time):"16:00",tz:String(t.tz||"")||Intl.DateTimeFormat().resolvedOptions().timeZone,anchor:/^\d{4}-\d{2}-\d{2}$/.test(String(t.anchor||""))?String(t.anchor):""}},ye=e=>typeof e=="string"&&e?e:null,un=e=>Fi(e)?e:{},zy=e=>mu.includes(e),Fy=e=>{let t=un(e),s=Qt(new Date(String(t.at)).toISOString(),{updatedAt:ye(t.updatedAt)||void 0}),n=Array.isArray(t.projects)?t.projects.map(un).filter(r=>ye(r.slug)):[];return{...s,ideaId:ye(t.ideaId),inputs:un(t.inputs),projects:n.map(r=>({output:String(r.output||""),slug:String(r.slug)})),renders:un(t.renders),postId:ye(t.postId),status:zy(t.status)?t.status:"listed",startedAt:ye(t.startedAt),notifiedAt:ye(t.notifiedAt),error:ye(t.error)}},Uy=e=>[...e].sort((t,s)=>Date.parse(t.at)-Date.parse(s.at)),Rt=(e,t)=>({id:String(e.id||""),type:bu,title:ye(e.title)||"Untitled series",accountId:ye(e.accountId),templateId:ye(e.templateId),kind:ye(e.kind),sourceId:ye(e.sourceId)||"list",sourceOptions:un(e.sourceOptions),cadence:jy(e.cadence),mode:e.mode==="auto"?"auto":"review",leadTimeHours:$r(e.leadTimeHours,20),enabled:e.enabled!==!1,minItems:Math.max(0,Math.trunc($r(e.minItems,0))),nextAt:ye(e.nextAt),lastAt:ye(e.lastAt),editions:Uy(Array.isArray(e.editions)?e.editions.filter(s=>Fi(s)&&!Number.isNaN(Date.parse(String(s.at)))).map(Fy):[]),createdAt:ye(e.createdAt),updatedAt:ye(e.updatedAt),body:String(e.body||""),slug:t||ye(e.slug)||""}),ji=e=>{let{slug:t,...s}=Rt(e);return s},Ui=async()=>{_s.clear();for(let e of await yt(xr)){if(e.kind!=="file"||!e.name.endsWith(".md"))continue;let t=await ne(`${xr}/${e.name}`);if(t===null)continue;let s=Ae(t);s.type===bu&&_s.set(`${xr}/${e.name.replace(/\.md$/,"")}`,s)}},pn=()=>{let e=[..._s.entries()].map(([t,s])=>Rt(s,t));return e.sort((t,s)=>t.title.localeCompare(s.title)),e},kr=e=>[..._s.entries()].find(([,t])=>t.id===e)?.[0]??null,mn=async e=>{let t=kr(e);if(!t)return null;let s=await ne(`${t}.md`);return s===null?null:Rt(Ae(s),t)},Vy=async(e,t)=>{let s=`${xr}/${Ny(e)||t.replace(/_/g,"-")}`,n=s,r=2;for(;await ne(`${n}.md`);)n=`${s}-${r++}`;return n},wu=(e={})=>Rt({minItems:3,...e,id:e.id||Ly()}),zi=(e,t)=>_s.set(e,t),By=e=>_s.delete(e),vu=async e=>{if(!e?.id)throw new Error("series id required");let t=kr(e.id),s=new Date().toISOString();if(t){let o=Ue(`${t}.md`),i=await ve.snapshot([o],`Edit ${e.title}`,async()=>{let a=ji(e);return await Te(`${t}.md`,je(a)),a});return zi(t,i),Rt(i,t)}let n=await Vy(e.title,e.id),r={...ji(e),createdAt:e.createdAt||s,updatedAt:s};return await Te(`${n}.md`,je(r)),zi(n,r),Rt(r,n)},He=async(e,t,s)=>{let n=kr(e);if(!n)throw new Error(`unknown series "${e}"`);let r=Ue(`${n}.md`),o=await ve.snapshot([r],t,async()=>{let i=await ne(`${n}.md`),a=Rt(i===null?{}:Ae(i),n),c=ji(await s(a));return await Te(`${n}.md`,je(c)),c});return zi(n,o),Rt(o,n)},xu=async e=>{let t=kr(e);t&&(await ve.snapshot([Ue(`${t}.md`)],"Delete series",()=>us(`${t}.md`)),By(t))};var Vi=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var et=e=>e.id||e.key||"",_r=e=>e.defaultValue!==void 0?e.defaultValue:e.default;var Hy=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Ky=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),$u=(e,t)=>{let s=et(e),n={name:s,label:e.label||Vi(s),type:Hy(e),required:!!e.required};if(e.placeholder&&(n.placeholder=e.placeholder),e.help&&(n.help=e.help),e.options&&(n.options=Ky(e.options)),_r(e)!==void 0&&(n.defaultValue=_r(e)),e.min!==void 0&&(n.min=e.min),e.step!==void 0&&(n.step=e.step),e.media&&(n.accept=e.media),e.type!=="list")return e.max!==void 0&&(n.max=e.max),n;n.itemFields=(e.itemSchema??[]).filter(i=>et(i)).map(i=>$u(i,t)),n.addLabel=t.addLabel??"Add",n.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let r=e.dataImporter,o=t.onImportClick;return r!==void 0&&r.length>0&&o!==void 0&&(n.actions=[{label:"Import",icon:"import",title:`Import data from ${r}`,onClick:()=>o(r)}]),n},Sr=(e=[],t={})=>e.filter(s=>et(s)).map(s=>$u(s,t));var Ar=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Bi=(e,t)=>{let s=e;for(let n of Ar(t)){if(s==null||typeof s!="object")return;s=s[n]}return s},ku=(e,t,s)=>{let n=Ar(t);if(!n.length)return e;let r=e;for(let o=0;o<n.length-1;o++){let i=n[o],a=r[i];(a==null||typeof a!="object")&&(r[i]=typeof n[o+1]=="number"?[]:{}),r=r[i]}return r[n[n.length-1]]=s,e};var Ir=e=>Ar(e).join("."),Ss=new Map,_u={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},De=(e,t)=>{Ss.set(e,t)},Su=e=>Ss.get(e);var Au=e=>{let t=new Set,s=n=>{let r=n.cmsType||n.type,o=_u[r]??(Ss.has(r)?[]:_u.text);for(let i of o)t.add(i);if(n.type==="object")for(let i of n.fields||[])s(i);if(n.type==="array"){n.itemField&&s(n.itemField);for(let i of n.itemFields||[])s(i)}};for(let n of e)s(n);return t},Tr=(e,t,s=()=>{},n=l)=>(Ss.get(e.cmsType||e.type)||Ss.get("text"))(e,t,s,n),Ke=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let s=e.target;return s?.type==="checkbox"?!!s.checked:s?.value},Wi=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Gy=(e,t="")=>((s,n,r,o)=>o`
    <lc-input
      @input=${i=>r(Ke(i))}
      @change=${i=>r(Ke(i))}
      type=${e}
      name=${s.name}
      label=${s.label}
      value=${n??""}
      ?required=${s.required}
      ?disabled=${s.disabled}
      ?readonly=${s.readonly}
      placeholder=${s.placeholder||t}
      prefix=${s.prefix||""}
      inputmode=${s.inputmode||P}
      autocomplete=${s.autocomplete||P}
      autocapitalize=${s.autocapitalize||P}
      .min=${s.min??null}
      .max=${s.max??null}
      .step=${s.step??(e==="number"?"any":null)}
    ></lc-input>
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])De(e,Gy(e,t));De("color",(e,t,s,n)=>n`
  <lc-color-picker
    @input=${r=>s(Ke(r))}
    @change=${r=>s(Ke(r))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Wi(e.options).map(r=>String(r.value))}
  ></lc-color-picker>
`);De("week-hours",(e,t,s,n)=>n`
  <lc-week-hours
    @change=${r=>s(Ke(r))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);De("textarea",(e,t,s,n)=>n`
  <lc-textarea
    @input=${r=>s(Ke(r))}
    @change=${r=>s(Ke(r))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);De("select",(e,t,s,n)=>n`
  <lc-select
    @change=${r=>s(Ke(r))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||U("lc-select","placeholder")}
    .options=${Wi(e.options)}
  ></lc-select>
`);De("multi-select",(e,t,s,n)=>n`
  <lc-select
    @change=${r=>s(Ke(r))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Wi(e.options)}
  ></lc-select>
`);var Tu=((e,t,s,n)=>n`
  <lc-checkbox
    @change=${r=>s(Ke(r))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);De("checkbox",Tu);De("switch",Tu);De("file",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${r=>s(r.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);De("files",(e,t,s,n)=>n`
  <lc-file-upload
    @change=${r=>s(r.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);De("json",(e,t,s,n)=>n`
  <lc-textarea
    @input=${r=>s(Ke(r))}
    @change=${r=>s(Ke(r))}
    name=${e.name}
    label=${e.label}
    value=${typeof t=="string"?t:t==null?"":JSON.stringify(t,null,2)}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||"{}"}
    rows=${e.rows||6}
    class="lc-form-json"
  ></lc-textarea>
`);var qi=(e,t,s,n,r)=>{let o=e.errors??{},i=o[Ir(t.name)],a={...t,errors:o};return i?r`
    <div class="form-field has-error">
      ${Tr(a,s,n,r)}
      <span class="form-error" role="alert">${i}</span>
    </div>
  `:Tr(a,s,n,r)};De("object",(e,t,s,n)=>{let r=(e.fields||[]).map(o=>qi(e,{...o,name:`${e.name}.${o.name}`},Bi(t,o.name),i=>s({...t&&typeof t=="object"?t:{},[o.name]:i}),n));return e.collapsible?n`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${r}</div>
      </lc-accordion>
    `:n`
    <fieldset class="lc-form-group">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${r}
    </fieldset>
  `});De("array",(e,t,s,n)=>{let r=Array.isArray(t)?t:[],o=e.itemFields||[],i=!o.length&&e.itemField?e.itemField:null,a=()=>i?i.defaultValue??null:Object.fromEntries(o.map(f=>[f.name,f.defaultValue??null])),c=(f,y)=>s(r.map((w,v)=>v===f?y:w)),d=(f,y)=>{let w=f+y;if(w<0||w>=r.length)return;let v=[...r];[v[f],v[w]]=[v[w],v[f]],s(v)},p=e.max!=null&&r.length>=Number(e.max),g=e.emptyLabel??U("lc-field","nothingYet");return n`
    <fieldset class="lc-form-list">
      ${e.label?n`<legend>${e.label}</legend>`:""}
      ${r.length===0&&g?n`<p class="lc-form-list-empty">${g}</p>`:""}
      ${r.map((f,y)=>n`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${i?qi(e,{...i,name:`${e.name}[${y}]`,label:i.label||""},f,w=>s(r.map((v,_)=>_===y?w:v)),n):o.map(w=>qi(e,{...w,name:`${e.name}[${y}].${w.name}`},Bi(f,w.name),v=>c(y,{...f&&typeof f=="object"?f:{},[w.name]:v}),n))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${y===0}
              @click=${()=>d(y,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${y===r.length-1}
              @click=${()=>d(y,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>s(r.filter((w,v)=>v!==y))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${p||e.disabled}
          @click=${()=>s([...r,a()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(f=>n`
          <lc-button size="sm" ghost icon=${f.icon||P} title=${f.title||f.label}
            ?disabled=${e.disabled}
            @click=${()=>f.onClick?.(r)}>${f.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Qy=new Set(Ss.keys()),Iu=e=>Qy.has(e.cmsType||e.type);De("media-uri",(e,t,s,n)=>n`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${r=>s(r.detail?.value)}
  ></library-uri-field>
`);var Eu=(e,t,s,n={})=>l`
  <lc-form
    layout="stacked"
    .fields=${Sr(e,n)}
    .data=${t||{}}
    @field-change=${r=>s(r.detail.name,r.detail.value)}
  ></lc-form>
`;var Jy=["coverTitle","title"],Du=e=>e.creates?e.variables.find(t=>t.type==="list"&&et(t))??null:null,Xy=()=>W.templateKinds().filter(e=>Du(e)),Ou=e=>e.kind?W.templateKind(e.kind):null,Er=e=>{let t=Ou(e);return t?Du(t):null},Cu=(e,t)=>{let s=e?t.inputs[et(e)]:null;return Array.isArray(s)?s:[]},Mu=(e,t)=>{let s=e?.itemSchema?.map(et).find(Boolean);return s?String(t?.[s]??"").trim()!=="":t!=null&&Object.values(t).some(n=>String(n??"").trim()!=="")},Zy=(e,t)=>{let s=Er(e);return Cu(s,t).filter(n=>Mu(s,n)).length},ew=e=>String(Er(e)?.label||"entries").toLowerCase(),tw={id:"list",label:"A list per edition",description:"Type in each edition's title and its entries: places, tips, picks.",icon:"list-ordered",kinds:()=>Xy().map(e=>e.id),fields(e){let t=Er(e),s=[{key:"title",label:"Edition title",type:"text",required:!0,placeholder:"5 bars in Copacabana"}];return t?[...s,{...t,default:[],itemSchema:(t.itemSchema||[]).filter(n=>!n.advanced)}]:s},editionLabel(e,t){return String(t.inputs.title||"").trim()||e.title},async ready(e,t){let s=Math.max(1,e.minItems||0),n=Zy(e,t);return n>=s?{ok:!0}:{ok:!1,missing:`${n} of ${s} ${ew(e)} filled`}},async inputs(e,t){let s=Ou(e),n=Er(e),{title:r,...o}=t.inputs,i={...o};n&&(i[et(n)]=Cu(n,t).filter(c=>Mu(n,c)));let a=s?Jy.find(c=>s.variables.some(d=>et(d)===c)):null;return a&&String(r||"").trim()&&(i[a]=String(r).trim()),i}},Pu=tw;var Ru=zo("studio.series.sources");var Lu=36e5,sw=24*Lu,nw=30*6e4,rw=3,ow=100*sw,me=e=>new Date(e).toISOString(),Nu=e=>e instanceof Error?e.message:String(e),ut=e=>console.warn("[series]",Nu(e)),iw=e=>/^\/?series\//.test(String(e?.path||"")),tt=(e,t)=>e.editions.find(s=>Date.parse(s.at)===Date.parse(t))??null,Lt=(e,t,s)=>{if(!tt(e,t))throw new Error(`"${e.title}" has no edition at ${t}`);return{...e,editions:e.editions.map(n=>Date.parse(n.at)===Date.parse(t)?s(n):n)}},Dr=(e,t)=>{let s=Date.parse(t);return e.editions.filter(r=>vr(r.status)&&Date.parse(r.at)>s).sort((r,o)=>Date.parse(r.at)-Date.parse(o.at))[0]?.at??dn(e.cadence,t)},aw=e=>!!e&&(e.status==="posted"||Object.values(e.publications||{}).some(t=>!!t?.mediaId)),Hi=()=>A.listPosts(),lw=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),cw=(e,t)=>{let s={startedAt:t,error:null};if(e.status==="rendering"){if(Date.parse(t)-Date.parse(e.startedAt||t)<nw)throw new Error("this edition is already rendering");return We(We(e,"fail",{error:"the last render stalled"}),"retry",s)}return We(e,{listed:"start",filled:"start",failed:"retry",rendered:"refill",approved:"refill"}[e.status]??"start",s)},dw=ot({name:"series",props:{series:[],busy:{},lastTickAt:""},sync:{lastTickAt:{to:"local",key:"series_tick_at"}},_list:null,_timer:0,async connected(){this._list=xe(async()=>(await Ui(),pn()),{name:"series:index",ready:!1,invalidateOn:Ee,filter:(t,s)=>s!==Ee||iw(t)});let e=globalThis.navigator?.webdriver===!0;e||(this._timer=window.setInterval(()=>this.tick().catch(ut),Lu)),this.$own([this._list.subscribe(t=>{this.series=t??[]}),ge(Pe,()=>this._list.refresh().catch(ut)),mi.on(()=>{this._list.refresh().then(()=>e?void 0:this.tick()).catch(ut)}),()=>clearInterval(this._timer),()=>this._list.dispose()]),(await ce()).ready&&(await this._list.ensure(),await A.$ready,e||await this.tick().catch(ut))},async refresh(){return(await ce()).ready?(await Ui(),await this._list.refresh()??[]):this.series},listSeries(){return pn()},getSeries(e){return mn(e)},newSeries(e={}){return wu({...e,cadence:{tz:W.audienceTz(),...e.cadence||{}}})},async saveSeries(e){let t=e.templateId&&!e.kind?await this._kindOf(e):e.kind,s=new Date().toISOString(),n=await vu({...e,kind:t,nextAt:Dr(e,s)});return await this.refresh(),n},async deleteSeries(e){await xu(e),await this.refresh()},sources(){return[Pu,...Ru.items.value]},source(e){return this.sources().find(t=>t.id===e)??null},sourceKinds(e){return e?typeof e.kinds=="function"?e.kinds():e.kinds:[]},sourceFields(e){let t=this.source(e.sourceId)?.fields;return t?typeof t=="function"?t(e):t:[]},editionLabel(e,t){return this.source(e.sourceId)?.editionLabel(e,t)||e.title},describeCadence(e){return du(e)},nextEdition(e,t=Date.now()){let s=Date.parse(me(t)),n=e.editions.filter(o=>vr(o.status)&&Date.parse(o.at)>s);if(n.length)return n[0];let r=dn(e.cadence,me(t));return r?Qt(r):null},async ensureUpcoming(e,t=Date.now()){let s=me(t),n=me(Date.parse(s)+ow),r=this.source(e.sourceId),o=e.cadence.every==="after-event"?await r?.occurrences?.(e,s,n)??[]:Ni(e.cadence,s,n),i=new Set(e.editions.map(d=>Date.parse(d.at))),a=o.slice(0,rw).map(me).filter(d=>!i.has(Date.parse(d)));if(!a.length)return e;let c=await He(e.id,"List upcoming editions",d=>{let p=new Set(d.editions.map(y=>Date.parse(y.at))),g=a.filter(y=>!p.has(Date.parse(y))).map(y=>Qt(y,r?.defaults?.(d,y)??{})),f=[...d.editions,...g].sort((y,w)=>Date.parse(y.at)-Date.parse(w.at));return{...d,editions:f,nextAt:Dr({...d,editions:f},s)}});return await this.refresh(),c},async edition(e,t){let s=await mn(e);return s?tt(s,me(t)):null},async setEdition(e,t,s){let n=me(t),r={...s};delete r.status,delete r.at;let o=new Date().toISOString(),i=await this._settle(await He(e,"Edit edition",a=>Lt(a,n,c=>({...c,...r,updatedAt:o}))),n);return await this.refresh(),tt(i,n)},async addEdition(e,t,s={}){let n=me(t),r=await mn(e);if(!r)throw new Error(`unknown series "${e}"`);if(tt(r,n))return this.setEdition(e,n,s.inputs?{inputs:s.inputs}:{});let o=this.source(r.sourceId),i=new Date().toISOString(),a=await He(e,"Add edition",d=>{let p=Qt(n,{...o?.defaults?.(d,n)??{},...s}),g=[...d.editions,p].sort((f,y)=>Date.parse(f.at)-Date.parse(y.at));return{...d,editions:g,nextAt:Dr({...d,editions:g},i)}}),c=await this._settle(a,n);return await this.refresh(),tt(c,n)},async _settle(e,t){let s=tt(e,t),n=this.source(e.sourceId);if(!s||!n||s.status!=="listed"&&s.status!=="filled")return e;let{ok:r}=await n.ready(e,s),o=r&&s.status==="listed"?"complete":!r&&s.status==="filled"?"incomplete":null;return o?He(e.id,r?"Edition ready":"Edition incomplete",i=>Lt(i,t,a=>hu(a.status,o)?We(a,o):a)):e},async _kindOf(e){return e.kind?e.kind:e.templateId?(await W.templateEntries()).find(t=>t.id===e.templateId)?.kind??null:null},_notify(e,t,s,n){let r=s==="warn"?"warning":s==="error"?"error":"info";q.notify({title:e,body:t,kind:r}),console.info(`[series] ${e} (${n}): ${t}`)},async fillEdition(e,t){let s=me(t);if(this.busy[e])throw new Error(`this series is already filling the edition of ${this.busy[e]}`);this.busy={...this.busy,[e]:s};let n=!1;try{let r=new Date().toISOString(),o=await He(e,"Fill edition",E=>Lt(E,s,L=>cw(L,r)));n=!0,await this.refresh();let i=tt(o,s),a=this.source(o.sourceId);if(!a)throw new Error(`no source "${o.sourceId}" is installed`);let c=await a.ready(o,i);if(!c.ok){let E=a.editionLabel(o,i)||o.title;return o=await He(e,"Edition waits for input",L=>Lt(L,s,T=>We(T,"defer",{startedAt:null,notifiedAt:T.notifiedAt||r}))),i.notifiedAt||this._notify(`${o.title} needs input`,`${E}: ${c.missing||"the edition is not complete"}.`,"warn",e),{ok:!1,missing:c.missing,edition:tt(o,s)??void 0}}if(!o.templateId)throw new Error("the series has no template");let d=await a.inputs(o,i),p=a.editionLabel(o,i)||o.title,g=await a.caption?.(o,i,d)||p,f=i.projects;if(f.length)for(let E of f)await W.refillTemplate(E.slug,{templateId:o.templateId,inputs:d});else f=(await W.createFromTemplate({templateId:o.templateId,inputs:d,name:p,slug:`${o.slug}/${uu(s,o.cadence.tz)}`,open:!1})).projects.map(({output:L,slug:T})=>({output:L,slug:T})),await He(e,"Record edition projects",L=>Lt(L,s,T=>({...T,projects:f})));let y={},w=[];for(let[E,L]of f.entries()){let T=await W.renderProject({slug:L.slug});if(!T.outputs)throw new Error("the render was cancelled");let z=i.renders[L.output];z&&z!==T.id&&await W.deleteRender(L.slug,z).catch(()=>{}),y[L.output]=T.id;let G=W.projectRenderUri(L.slug,T.id,"");E===0&&(w=T.outputs.map(H=>H.uri).filter(H=>H.startsWith(G)))}let _=W.templateKind(await this._kindOf(o)||"")?.creates==="carousel",m=o.mode==="auto",b=(i.postId?await A.getPost(i.postId):null)??A.newPost({profileIds:o.accountId?[o.accountId]:[]}),x=await A.savePost({...b,profileIds:o.accountId?[o.accountId]:b.profileIds,title:p,body:g,format:_?"carousel":"single",carouselSlug:_?f[0].slug:null,assets:w,coverUri:w[0]||null,series:o.id,templateId:o.templateId,scheduledAt:s,status:m?"scheduled":"draft"});return o=await He(e,m?"Schedule edition":"Edition ready to review",E=>{let L=Lt(E,s,T=>We(T,m?"auto":"render",{projects:f,renders:y,postId:x.id,error:null,notifiedAt:null}));return{...L,lastAt:r,nextAt:Dr(L,r)}}),m&&A.reconcileJobs().catch(ut),{ok:!0,edition:tt(o,s)??void 0,postId:x.id}}catch(r){if(!n)throw r;let o=Nu(r);await He(e,"Edition failed",a=>Lt(a,s,c=>c.status==="rendering"?We(c,"fail",{error:o}):{...c,error:o})).catch(ut);let i=this.series.find(a=>a.id===e);return this._notify(`${i?.title||"A series"} could not make its edition`,o,"error",e),{ok:!1,error:o}}finally{this.busy=lw(this.busy,e),await this.refresh().catch(ut)}},async _move(e,t,s,n,r={}){let o=me(t),i=await He(e,n,a=>Lt(a,o,c=>We(c,s,r)));return await this.refresh(),tt(i,o)},async _post(e,t){let s=await this.edition(e,t);if(!s)throw new Error(`no edition at ${t}`);return{edition:s,post:s.postId?await A.getPost(s.postId):null}},async approveEdition(e,t){let s=me(t),{edition:n,post:r}=await this._post(e,s);We(n,"approve"),r&&await A.savePost({...A.setPostStatus(r,"scheduled"),scheduledAt:s});let o=await this._move(e,s,"approve","Approve edition");return A.reconcileJobs().catch(ut),o},async unapproveEdition(e,t){let s=me(t),{edition:n,post:r}=await this._post(e,s);We(n,"unapprove"),r&&await A.savePost(A.setPostStatus(r,"draft"));let o=await this._move(e,s,"unapprove","Unapprove edition");return A.reconcileJobs().catch(ut),o},skipEdition(e,t){return this._move(e,t,"skip","Skip edition")},async retryEdition(e,t){if((await this.edition(e,t))?.status!=="failed")throw new Error("only a failed edition is retried");return this.fillEdition(e,t)},async runNow(e,{at:t,inputs:s}={}){let n=await mn(e);if(!n)throw new Error(`unknown series "${e}"`);let r=t?me(t):this.nextEdition(n)?.at;if(!r)throw new Error("this series has no next edition; name one with at");return tt(n,r)?s&&await this.setEdition(e,r,{inputs:s}):await this.addEdition(e,r,s?{inputs:s}:{}),this.fillEdition(e,r)},tick(e=Date.now()){let t=globalThis.navigator?.locks;return t?t.request("series:tick",{ifAvailable:!0},s=>s?this._tick(e):null):this._tick(e)},async _tick(e){let t=me(e),s=Date.parse(t),n=0;for(let o of pn()){if(!o.enabled)continue;let i=await this.ensureUpcoming(o,t),a=this.source(i.sourceId);for(let c of i.editions){if(c.status!=="listed"&&c.status!=="filled"||Date.parse(cu(c.at,i.leadTimeHours))>s||s>=Date.parse(c.at)||this.busy[i.id]||c.notifiedAt&&a&&!(await a.ready(i,c)).ok)continue;(await this.fillEdition(i.id,c.at).catch(p=>(ut(p),{ok:!1}))).ok&&n++}}let r=await this.mirrorPublished();return this.lastTickAt=new Date().toISOString(),{filled:n,published:r}},async mirrorPublished(){let e=new Map(Hi().map(s=>[s.id,s])),t=0;for(let s of pn()){let n=s.editions.filter(o=>o.status==="approved"&&o.postId&&aw(e.get(o.postId)));if(!n.length)continue;let r=new Set(n.map(o=>Date.parse(o.at)));await He(s.id,"Mark editions published",o=>({...o,editions:o.editions.map(i=>r.has(Date.parse(i.at))&&i.status==="approved"?We(i,"publish"):i)})),t+=n.length}return t&&await this.refresh(),t},forecast(e,t,{scope:s="all"}={}){let n=Date.parse(me(e)),r=Date.parse(me(t)),o=new Map(Hi().map(a=>[a.id,a])),i=[];for(let a of this.series){if(!a.enabled||s&&s!=="all"&&a.accountId!==s)continue;let c=p=>({seriesId:a.id,title:a.title,at:p.at,status:p.status,mode:a.mode,label:this.editionLabel(a,p),postId:p.postId,accountId:a.accountId}),d=new Set(a.editions.map(p=>Date.parse(p.at)));for(let p of a.editions){let g=Date.parse(p.at);g<n||g>=r||!vr(p.status)||p.postId&&o.get(p.postId)?.status==="scheduled"||i.push(c(p))}for(let p of Ni(a.cadence,me(n),me(r)))d.has(Date.parse(p))||i.push(c(Qt(p)))}return i.sort((a,c)=>Date.parse(a.at)-Date.parse(c.at))},pastEditions(e){let t=Hi(),s=new Map(t.map(i=>[i.id,i])),n=i=>{let a=A.latestSnapshot(i),c=Number(a?.reach);return Number.isFinite(c)&&c>0?c:null},r=t.filter(i=>i.status==="posted"&&(!e.accountId||i.profileIds.includes(e.accountId))).map(n).filter(i=>i!=null),o=r.length?r.reduce((i,a)=>i+a,0)/r.length:null;return e.editions.filter(i=>i.status==="published").sort((i,a)=>Date.parse(a.at)-Date.parse(i.at)).map(i=>{let a=i.postId?s.get(i.postId):null,c=n(a);return{at:i.at,label:this.editionLabel(e,i),postId:i.postId,publishedAt:a?.postedAt||null,reach:c,vsAvg:c!=null&&o?c/o:null}})},waitingCount(){return this.series.filter(e=>e.enabled).reduce((e,t)=>e+t.editions.filter(fu).length,0)},uri(e){return yu(e)}}),Z=dw;var ju=e=>String(e?.id||""),zu=async e=>{try{return await e()}catch(t){return q.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},uw=()=>[pe("series.new",()=>N("series://new"),{title:"New series",icon:"plus"}),pe("series.list",()=>N("series://list"),{title:"Show series",icon:"repeat"}),pe("series.open",e=>N(`series://${ju(e)}`),{title:"Open series",icon:"repeat"}),pe("series.edit",e=>N(`series://edit/${ju(e)}`),{title:"Edit series",icon:"pencil"}),pe("series.runNow",e=>zu(async()=>{let t=e,s=await Z.runNow(t.id,{at:t.at});return s.ok?q.message("The edition is rendered and its post is ready.",{kind:"info"}):q.message(s.missing||s.error||"The edition was not made.",{kind:s.missing?"warning":"error"}),s}),{title:"Run series now",icon:"play"}),pe("series.approve",e=>zu(()=>{let t=e;return Z.approveEdition(t.id,t.at)}),{title:"Approve edition",icon:"check"})],Fu={name:"series",routes:{"/series":{view:"series-list-view"},"/series/new":{view:"series-editor"},"/series/edit/:id":{view:"series-editor"},"/series/:id":{view:"series-list-view"}},sections:[{id:"series",title:"Series",icon:"repeat",path:"/series",order:30}],addresses:{fixed:[{uri:"series://list",path:"/series"},{uri:"series://new",path:"/series/new"}],parameterized:[{scheme:"series://edit/",route:"/series/edit/",param:"id"},{scheme:"series://",route:"/series/",param:"id"}]},controllers:[Z],register(){return uw()}};var ee=e=>typeof e=="string"?e:e==null?"":String(e),Or=(e,t,s)=>e.includes(t)?t:s,Uu=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,Ki=e=>ee(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),hn=async e=>{let t=await ne(`${e}.md`);return t===null?null:Ae(t)},As=(e,t)=>Te(`${e}.md`,je(t)),Vu=e=>us(`${e}.md`),Cr=async(e,t)=>{let s=[];for(let n of await yt(e)){if(n.kind!=="file"||!n.name.endsWith(".md"))continue;let r=`${e}/${n.name.replace(/\.md$/,"")}`,o=await ne(`${r}.md`);if(o===null)continue;let i=Ae(o);i.type===t&&s.push({slug:r,frontmatter:i})}return s},Bu=async(e,t,s)=>{let n=Ki(t)||Ki(s)||"record",r=`${e}/${n}`,o=2;for(;await ne(`${r}.md`);)r=`${e}/${n}-${o++}`;return r},Ts=e=>Ue(`${e}.md`);var Ku="ideas",Yu="idea",Is=["captured","scripted","filming","studio","done"],pw=["reel","carousel","image","story",""],mw=["manual","inbox","hook","series"],Jt=new Map;var hw=e=>Array.isArray(e)?e.map(t=>typeof t=="string"?{text:t,done:!1}:{text:ee(t?.text),done:!!t?.done}).filter(t=>t.text.trim()):[],Mr=(e={})=>{let t=Number(e.score);return{id:ee(e.id),type:Yu,...e.slug?{slug:ee(e.slug)}:{},title:ee(e.title).trim()||"Untitled idea",stage:Or(Is,e.stage,"captured"),hook:ee(e.hook),topic:ee(e.topic),accountId:ee(e.accountId),format:Or(pw,e.format,""),scriptId:ee(e.scriptId),shotList:hw(e.shotList),projectSlug:ee(e.projectSlug),postId:ee(e.postId),seriesId:ee(e.seriesId),editionAt:ee(e.editionAt),source:Or(mw,e.source,"manual"),thoughtId:ee(e.thoughtId),score:e.score===null||e.score===void 0||e.score===""||!Number.isFinite(t)?null:t,createdAt:e.createdAt?ee(e.createdAt):null,updatedAt:e.updatedAt?ee(e.updatedAt):null,body:ee(e.body)}},qu=e=>Is.indexOf(e),Gu=(e,t)=>t?.postedAt?"done":e.projectSlug&&qu(e.stage)<qu("studio")?"studio":e.stage,Qu=e=>e.filter(t=>t.stage==="scripted"&&!t.projectSlug),Wu=e=>ee(e).slice(0,10),Ju=(e,t,s)=>e.find(n=>n.seriesId===t&&!!n.editionAt&&Wu(n.editionAt)===Wu(s))??null,Hu=e=>new Set(ee(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(t=>t.length>2)),fw=(e,t)=>{let s=Hu(e),n=Hu(t);if(!s.size||!n.size)return 0;let r=0;for(let o of s)n.has(o)&&r++;return r/Math.max(s.size,n.size)},gw=.3,Xu=(e,t)=>{if(!e.hook.trim())return null;let s=null,n=0;for(let o of t){let i=fw(e.hook,o.hook);i>n&&(s=o,n=i)}if(!s||n<gw)return null;if(s.verdict==="kill")return 1;let r=s.verdict==="keep"||s.verdict==="scale"?1:0;return Math.max(1,Math.min(10,Math.round((s.reach??1)*5*n+r)))},Zu=async()=>{Jt.clear();for(let{slug:e,frontmatter:t}of await Cr(Ku,Yu))Jt.set(e,t)},Yi=()=>[...Jt.entries()].map(([e,t])=>Mr({...t,slug:e})).sort((e,t)=>(t.updatedAt||"")<(e.updatedAt||"")?-1:1),Gi=e=>[...Jt.entries()].find(([,t])=>t.id===e)?.[0]??null,Qi=async e=>{let t=Gi(e);if(!t)return null;let s=await hn(t);return s?Mr({...s,slug:t}):null},ep=(e={})=>Mr({source:"manual",stage:"captured",...e,id:Uu("idea")}),tp=async e=>{if(!e?.id)throw new Error("Idea id required");let t=new Date().toISOString(),{slug:s,...n}=Mr({...e}),r={...n,createdAt:n.createdAt||t,updatedAt:t},o=s||Gi(e.id);if(o)return await ve.snapshot([Ts(o)],`Edit ${r.title}`,()=>As(o,r)),Jt.set(o,r),{...r,slug:o};let i=await Bu(Ku,r.title,e.id);return await As(i,r),Jt.set(i,r),{...r,slug:i}},sp=async e=>{let t=Gi(e);t&&(await ve.snapshot([Ts(t)],"Delete idea",()=>Vu(t)),Jt.delete(t))};var bw=/^\s*[-*]\s+["“](.+?)["”]\s*(.*)$/,yw=new Set(["keep","kill","scale"]),Es=e=>e.trim().toLowerCase(),np=e=>Math.round(e*100)/100,ww=(e,t)=>{let s=/posts:\s*(\d+)/i.exec(t),n=/reach:\s*(\d+(?:\.\d+)?)\s*x?/i.exec(t),r=t.split("|").map(i=>i.trim().toLowerCase()).find(i=>yw.has(i))??"",o=/^\(from\s/i.test(t.trim());return{hook:e.trim(),posts:s?Number(s[1]):o?1:0,reach:n?Number(n[1]):null,verdict:r}},Ji=e=>{let t=new Map;for(let s of String(e||"").split(`
`)){let n=bw.exec(s);if(!n||!n[1].trim())continue;let r=ww(n[1],n[2]),o=t.get(Es(r.hook));if(!o){t.set(Es(r.hook),r);continue}o.posts+=r.posts,r.reach!==null&&(o.reach=r.reach),r.verdict&&(o.verdict=r.verdict)}return[...t.values()]},vw=e=>e.map(t=>[`- "${t.hook}"`,`posts: ${t.posts}`,t.reach===null?"":`reach: ${np(t.reach)}x`,t.verdict].filter(Boolean).join(" | ")).join(`
`),rp=(e,t)=>{let s=vw([t]),n=!1,r=String(e||"").split(`
`).flatMap(i=>{let a=Ji(i)[0];return!a||Es(a.hook)!==Es(t.hook)?[i]:n?[]:(n=!0,[s])});if(n)return r.join(`
`);let o=String(e||"").trimEnd();return`${o?`${o}
`:""}${s}
`},op=(e,t,s)=>{let n=i=>{let a=s(i),c=Number(a?.reach??a?.views);return Number.isFinite(c)&&c>0?c:null},r=i=>{let a=i.filter(c=>c!==null);return a.length?a.reduce((c,d)=>c+d,0)/a.length:null},o=r(t.map(n));return e.map(i=>{let a=t.filter(d=>typeof d.hook=="string"&&Es(d.hook)===Es(i.hook)),c=r(a.map(n));return{...i,posts:a.length||i.posts,reach:c!==null&&o?np(c/o):i.reach,avgReach:c===null?null:Math.round(c)}})},ip=e=>e.filter(t=>t.verdict!=="kill"&&t.reach!==null).reduce((t,s)=>{if(!t)return s;let n=s.reach,r=t.reach;return n>r||n===r&&s.posts>t.posts?s:t},null);var Nt="strategy",fn="strategy",u1=`${Nt}/hooks-library`,gn=new Map,Xi=(e,t)=>{let s=e.metadata&&typeof e.metadata=="object"?e.metadata:{};return{id:ee(e.id)||t.split("/").pop()||"strategy",slug:t,type:ee(e.type)||fn,title:ee(e.title)||"Untitled strategy",tags:Array.isArray(e.tags)?e.tags.map(ee).filter(Boolean):[],template:ee(s.template),body:ee(e.body)}},ap=async()=>{gn.clear();for(let{slug:e,frontmatter:t}of await Cr(Nt,fn))gn.set(e,t)},lp=()=>[...gn.entries()].map(([e,t])=>Xi(t,e)).sort((e,t)=>e.title.localeCompare(t.title)),Zi=async e=>{let t=e.startsWith(`${Nt}/`)?e:`${Nt}/${e}`,s=await hn(t);return s?Xi(s,t):null},cp=async e=>{let t=e.slug.startsWith(`${Nt}/`)?e.slug:`${Nt}/${e.slug}`,s={id:e.id||t.split("/").pop()||"strategy",slug:t.split("/").pop()||"strategy",type:fn,title:e.title,tags:e.tags,metadata:{template:e.template||t.split("/").pop()||"strategy"},body:e.body};return await ve.snapshot([Ts(t)],`Edit ${e.title}`,()=>As(t,s)),gn.set(t,s),Xi(s,t)},dp=async(e,t,s)=>{let n=e.startsWith(`${Nt}/`)?e:`${Nt}/${e}`;return ve.snapshot([Ts(n)],t,async()=>{let o=await hn(n)||{type:fn,tags:[fn]};return s(o),await As(n,o),gn.set(n,o),o})};var xw=["board","hooks"],$w={reel:"video",carousel:"carousel",image:"image",story:"image"},up=()=>A.listPosts(),pp=e=>console.warn("[planning]",e instanceof Error?e.message:String(e)),kw=ot({name:"planning",props:{ideas:[],ideasMode:"board",hooks:[],strategyDocs:[]},sync:{ideasMode:{to:"local",key:"planning_ideas_mode"}},_list:null,_hooks:null,_docs:null,async connected(){this._list=xe(()=>this._load(),{name:"planning:ideas",ready:!1,eager:!0}),this._hooks=xe(()=>this.hookLibrary(),{name:"planning:hooks",ready:!1,invalidateOn:Ee,filter:e=>e.path===Fn}),this._docs=xe(async()=>(await ap(),lp()),{name:"planning:strategy",ready:!1}),this.$own([this._list.subscribe(()=>{this.ideas=this._list.peek()||[]}),this._hooks.subscribe(()=>{this.hooks=this._hooks.peek()||[]}),this._docs.subscribe(()=>{this.strategyDocs=this._docs.peek()||[]}),ge(Pe,()=>this._list.refresh().catch(pp)),Ee.on(()=>this._list.refresh().catch(pp)),()=>this._list.dispose(),()=>this._hooks.dispose(),()=>this._docs.dispose()]),(await ce()).ready&&await Promise.all([this._list.ensure(),this._hooks.ensure(),this._docs.ensure()])},async _load(){await Zu();let e=up(),t=new Map(e.map(s=>[s.id,s]));return Yi().map(s=>({...s,stage:Gu(s,s.postId?t.get(s.postId):null)}))},refresh(){return this._list.refresh()},listIdeas(){return Yi()},getIdea(e){return Qi(e)},newIdea(e){return ep(e)},async saveIdea(e){let t=await tp(e);return await this._list.refresh(),t},async deleteIdea(e){await sp(e),await this._list.refresh()},async _require(e){let t=await Qi(e);if(!t)throw new Error(`unknown idea "${e}"`);return t},async moveIdea(e,t){if(!Is.includes(t))throw new Error(`unknown stage "${t}"`);let s=await this._require(e);return this.saveIdea({...s,stage:t})},async scriptIdea(e){let t=await this._require(e),s=Is.indexOf(t.stage)<Is.indexOf("scripted")?"scripted":t.stage;return this.saveIdea({...t,stage:s})},async startProject(e,{templateId:t}={}){let s=await this._require(e),n=s.format?$w[s.format]:"video",r=await W.createProject({name:s.title,templateId:t,kind:n});return this.saveIdea({...s,projectSlug:r.slug,stage:"studio"})},ideasReady(){return Qu(this.ideas)},ideaForSeries(e,t){return Ju(this.ideas,e,t)},setIdeasMode(e){if(!xw.includes(e))throw new Error(`unknown ideas mode "${e}"`);return this.ideasMode=e,e},loadHooks(){return this._hooks.ensure()},async writeHook(e,t){return await dp(Fn,e,s=>{s.title||="Hooks Library",s.type||="strategy",s.tags||=["strategy"],s.body=rp(String(s.body||""),t)}),this._hooks.refresh()},async hookLibrary(){let e=await Zi(Fn).catch(()=>null);return Ji(String(e?.body||""))},saveHookToLibrary(e,t){return W.saveHookToLibrary(e,t)},async hookStats(){return op(await this.hookLibrary(),up(),K)},async bestHook(){return ip(await this.hookStats())},async scoreIdea(e){return Xu(e,await this.hookStats())},async refreshStrategy(){return await this._docs.refresh()??[]},getStrategyDoc(e){return Zi(e)},async saveStrategyDoc(e){let t=await cp(e);return await this._docs.refresh(),t}}),X=kw;var _w=async e=>{try{return await e()}catch(t){return q.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},Sw=()=>[pe("planning.openIdeas",()=>N("planning://ideas"),{title:"Show ideas",icon:"lightbulb",palette:!0}),pe("planning.newIdea",()=>_w(async()=>{let e=await X.saveIdea(X.newIdea());return await N(`planning://idea/${e.id}`),e}),{title:"New idea",icon:"plus",palette:!0}),pe("planning.openHooks",()=>N("planning://hooks"),{title:"Open the hook library",icon:"zap"}),pe("planning.openStrategy",()=>N("planning://strategy"),{title:"Open strategy docs",icon:"compass",palette:!0})],mp={name:"planning",routes:{"/planning":{view:"planning-ideas-view"},"/planning/idea/:id":{view:"planning-idea-editor"},"/planning/hooks":{view:"planning-ideas-view"},"/planning/strategy":{view:"planning-strategy-view"},"/planning/strategy/:id":{view:"planning-strategy-view"}},sections:[{id:"planning",title:"Planning",icon:"lightbulb",path:"/planning",order:33}],addresses:{fixed:[{uri:"planning://ideas",path:"/planning"},{uri:"planning://hooks",path:"/planning/hooks"},{uri:"planning://strategy",path:"/planning/strategy"}],parameterized:[{scheme:"planning://idea/",route:"/planning/idea/",param:"id"},{scheme:"planning://strategy/",route:"/planning/strategy/",param:"id"}]},controllers:[X],register(){return Sw()}};var Aw="media/_social",ea="reviews",bn=e=>`${Aw}/${e}`;var Tw=bn("progression.json"),hp={followers:[1e3,5e3,1e4,5e4,1e5],posts:[10,25,50,100,250],bestViews:[1e4,1e5,1e6],totalViews:[5e4,5e5,5e6],streakWeeks:[4,8,12,26,52]},Iw=10,Pr={creator:{id:"creator",levels:[{name:"Rookie",icon:"sprout",points:0},{name:"Creator",icon:"pencil-line",points:30},{name:"Storyteller",icon:"clapperboard",points:80},{name:"Influencer",icon:"flame",points:150},{name:"Icon",icon:"crown",points:230}],ladders:hp,categories:{followers:{label:"Followers",icon:"users",description:"Total followers across profiles"},posts:{label:"Posts published",icon:"send",description:"Content shipped"},bestViews:{label:"Best post views",icon:"trending-up",description:"Your biggest hit"},totalViews:{label:"Total views",icon:"eye",description:"All-time reach"},streakWeeks:{label:"Posting streak",icon:"flame",description:"Consecutive weeks with a post"}}},travel:{id:"travel",levels:[{name:"Wanderer",icon:"footprints",points:0},{name:"Explorer",icon:"compass",points:30},{name:"Globetrotter",icon:"earth",points:80},{name:"Jetsetter",icon:"plane",points:150},{name:"Legend",icon:"mountain-snow",points:230}],ladders:hp,categories:{followers:{label:"Followers",icon:"users",description:"Total followers"},posts:{label:"Posts",icon:"send",description:"Posts published"},bestViews:{label:"Best post",icon:"trending-up",description:"Views on your biggest post"},totalViews:{label:"Total views",icon:"eye",description:"Views across all posts"},streakWeeks:{label:"Streak",icon:"flame",description:"Consecutive weeks posting"}}}},Ew=e=>{if(!e||typeof e!="object")return null;let t=e,n=(typeof t.preset=="string"?Pr[t.preset]:null)||Pr.creator;return{id:typeof t.id=="string"?t.id:n.id,levels:Array.isArray(t.levels)&&t.levels.length?t.levels:n.levels,ladders:{...n.ladders,...t.ladders&&typeof t.ladders=="object"?t.ladders:{}},categories:{...n.categories,...t.categories&&typeof t.categories=="object"?t.categories:{}}}},fp=async(e="creator")=>{try{let t=await ne(Tw);if(t!==null){let s=Ew(JSON.parse(t));if(s)return s}}catch{}return Pr[e]||Pr.creator},gp=Iw;var bp=bn("goals.json"),yp=bn("achievements.json"),wp=async(e,t)=>{try{let s=await ne(e);return s===null?t:JSON.parse(s)??t}catch{return t}},vp=(e,t)=>Te(e,JSON.stringify(t,null,2)),xp=async()=>{let e=await wp(bp,[]);return Array.isArray(e)?e:[]},ta=e=>vp(bp,e),$p=({metric:e="posts",target:t=3,period:s="week",profileId:n=null,note:r=""}={})=>({id:`goal_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,metric:e,target:t,period:s,profileId:n,note:r,createdAt:new Date().toISOString()}),kp=async()=>wp(yp,{unlocked:{}}),_p=e=>vp(yp,e);var ra=e=>{let t=e?.followerSnapshots||[];return t.length&&Number(t[t.length-1].count)||0},Sp=(e,t=null)=>(e||[]).filter(s=>!t||s.id===t).reduce((s,n)=>s+ra(n),0);var Rr=e=>{let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),s=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-s);let n=new Date(Date.UTC(t.getUTCFullYear(),0,1)),r=Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(r).padStart(2,"0")}`},sa=(e,t)=>new Date(e.getTime()+t*7*864e5),Dw=(e,t)=>{let s=new Date(t);if(e==="week"){let n=s.getDay()||7;return new Date(s.getFullYear(),s.getMonth(),s.getDate()-(n-1)).getTime()}return e==="month"?new Date(s.getFullYear(),s.getMonth(),1).getTime():0},na=(e,t,s)=>{let n=Dw(t,s);return(e||[]).filter(r=>{if(!r.postedAt)return!1;let o=new Date(r.postedAt).getTime();return Number.isFinite(o)&&o>=n&&o<=s})},Ap=e=>e.reduce((t,s)=>t+(Number(K(s)?.views)||0),0),Tp=(e,{posts:t,profiles:s,now:n=Date.now()})=>{let r=e.profileId?(t||[]).filter(a=>(a.profileIds||[]).includes(e.profileId)):t||[],o=0;if(e.metric==="followers")o=Sp(s,e.profileId);else if(e.metric==="posts")o=na(r,e.period,n).length;else if(e.metric==="views")o=Ap(na(r,e.period,n));else if(e.metric==="er"){let a=na(r,e.period,n).filter(d=>K(d)),c=a.reduce((d,p)=>d+Ze(K(p)),0);o=a.length?c/a.length*100:0}let i=Number(e.target)||0;return{current:o,target:i,pct:i>0?Math.min(1,o/i):0}},Ow=(e,t=Date.now())=>{let s=new Set((e||[]).filter(f=>f.postedAt).map(f=>Rr(new Date(f.postedAt)))),n=new Date(t),r=Rr(n),o=s.has(r),i=0,a=o?n:sa(n,-1);for(;s.has(Rr(a));)i+=1,a=sa(a,-1);let c=0,d=[...s].sort(),p=0,g=null;for(let f of d){if(g){let[y,w]=g.split("-W").map(Number),v=sa(new Date(Date.UTC(y,0,4+(w-1)*7)),1);p=Rr(v)===f?p+1:1}else p=1;c=Math.max(c,p),g=f}return{current:i,best:c,postedThisWeek:o}},Ip=(e,{posts:t,profiles:s,now:n=Date.now()})=>{let r=(t||[]).filter(c=>c.postedAt),o=Ow(t,n),i={followers:Sp(s),posts:r.length,bestViews:r.reduce((c,d)=>Math.max(c,Number(K(d)?.views)||0),0),totalViews:Ap(r),streakWeeks:o.best},a=Object.entries(e.ladders).map(([c,d])=>{let p=e.categories[c]||{label:c,icon:"circle",description:""},g=i[c]||0,f=d.map(w=>({id:`${c}-${w}`,value:w,achieved:g>=w})),y=d.find(w=>g<w)??null;return{category:c,...p,rungs:f,current:g,next:y}});return{values:i,ladders:a,streak:o}},Ep=(e,t)=>{let s=t?.unlocked||{},n=[];for(let r of e.ladders)for(let o of r.rungs)o.achieved&&!s[o.id]&&n.push({id:o.id,category:r.category,label:`${r.label} \xB7 ${o.value.toLocaleString()}`,icon:r.icon});return n},Dp=(e,t)=>{let s=Object.keys(t?.unlocked||{}).length*gp,n=e.levels||[],r=n[0]||{name:"Level 1",icon:"sprout",points:0};for(let a of n)s>=a.points&&(r=a);let o=n.find(a=>a.points>s)||null,i=o?o.points-r.points:1;return{points:s,level:r,next:o,pctToNext:o?Math.min(1,(s-r.points)/i):1}};var Cw=["January","February","March","April","May","June","July","August","September","October","November","December"],Ds=[{key:"worked",heading:"What worked"},{key:"didNot",heading:"What did not"},{key:"change",heading:"One change for next week"}],Lr=e=>/^##\s+(.*)$/.exec(e.trim())?.[1]?.trim()??null,Mw=e=>{let t=e.trim();return/^-\s*$/.test(t)?"":t},Op=e=>{let t=String(e||"").split(`
`),s={worked:"",didNot:"",change:""};for(let{key:n,heading:r}of Ds){let o=t.findIndex(a=>Lr(a)===r);if(o===-1)continue;let i=t.length;for(let a=o+1;a<t.length;a++)if(Lr(t[a])!=null){i=a;break}s[n]=Mw(t.slice(o+1,i).join(`
`))}return{worked:s.worked,didNot:s.didNot,change:s.change}},Cp=(e,t)=>{let s=String(e||"").split(`
`);for(let{key:n,heading:r}of Ds){let o=t[n];if(o==null)continue;let i=["",o.trim()||"-",""],a=s.findIndex(d=>Lr(d)===r);if(a===-1){for(;s.length&&!s[s.length-1].trim();)s.pop();s=[...s,...s.length?[""]:[],`## ${r}`,...i];continue}let c=s.length;for(let d=a+1;d<s.length;d++)if(Lr(s[d])!=null){c=d;break}s=[...s.slice(0,a+1),...i,...s.slice(c)]}for(;s.length>1&&!s[s.length-1].trim()&&!s[s.length-2].trim();)s.pop();return s.join(`
`)},oa=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),yn=e=>{let t=new Date(Date.parse(`${oa(e,3)}T00:00:00Z`)),s=new Date(t.getTime()+(3-(t.getUTCDay()+6)%7)*864e5),n=Date.UTC(s.getUTCFullYear(),0,1);return Math.floor((s.getTime()-n)/864e5/7)+1},Os=e=>{let t=oa(e,6),s=r=>Number(r.slice(8)),n=r=>Cw[Number(r.slice(5,7))-1];return n(e)===n(t)?`${s(e)} to ${s(t)} ${n(t)}`:`${s(e)} ${n(e)} to ${s(t)} ${n(t)}`},Mp=(e,t)=>{if(typeof e.week=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.week))return e.week;let s=/(\d{4}-\d{2}-\d{2})/.exec(e.path)?.[1];return s?t(s):null},Pp=(e,t,s=6)=>Array.from({length:s},(n,r)=>{let o=oa(t,-7*r),i=e.find(a=>a.week===o)??null;return{start:o,number:yn(o),state:r===0?"now":i?"done":"skipped",review:i}}),Rp=e=>{let t=e.review?.sections.change.split(`
`).map(s=>s.replace(/^[-*]\s*/,"").trim()).find(Boolean);return t||(e.state==="now"?e.review?"Review started":"Numbers ready":e.review?"No change written":"No review")};var Nr=async(e,t=12)=>{let s=(await yt(ea)).filter(r=>r.kind==="file"&&r.name.endsWith(".md")).sort((r,o)=>r.name<o.name?1:-1).slice(0,t),n=[];for(let r of s){let o=`${ea}/${r.name.replace(/\.md$/,"")}`,i=await ne(`${o}.md`);if(i===null)continue;let a=Ae(i);a.type==="review"&&n.push({path:o,title:typeof a.title=="string"?a.title:r.name.replace(/\.md$/,""),updatedAt:typeof a.updatedAt=="string"?a.updatedAt:null,week:Mp({week:a.week,path:o},e),sections:Op(String(a.body||""))})}return n};var zp=864e5,Pw=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Rw={video:"Reels",carousel:"Carousels",image:"Images"},Lw=new Set(["instagram-sync"]),Nw=["7","30","90"],ua=e=>Nw.includes(String(e))?Number(e):30,Fp=e=>new Date(e).toISOString().slice(0,10),Ur=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},Fr=e=>e.length?e.reduce((t,s)=>t+s,0)/e.length:0,st=e=>e.reduce((t,s)=>t+s,0),Up=e=>Number(e?.reach)||Number(e?.views)||0,Vp=e=>e.status==="posted"&&Ur(e.postedAt)!=null,Bp=e=>(e.followerSnapshots||[]).map(t=>({at:Ur(t.at),count:Number(t.count)||0})).filter(t=>t.at!=null).map(t=>({at:t.at,count:t.count})).sort((t,s)=>t.at-s.at),Xt=(e,t)=>st(e.map(s=>{let n=Bp(s);return n.length?(n.filter(o=>o.at<=t).at(-1)??n[0]).count:0})),qp=e=>e.some(t=>Bp(t).length>0),Lp=(e,t)=>Array.from({length:t},(s,n)=>Fp(e-(t-1-n)*zp)),jr=(e,t,s)=>st(e.map(n=>Number(n[t]?.[s])||0)),pa=(e,t)=>st(t.map(s=>jr(e,s,"reach"))),da=(e,t,s)=>e.filter(n=>{let r=Ur(n.postedAt);return Vp(n)&&r!=null&&r>=t&&r<s}),Cs=(e,t,s)=>{let n=e-t,r=n>0?"up":n<0?"down":"flat",o=n>0?"+":n<0?"-":"";return s==="percent"?t?{delta:`${o}${Math.round(Math.abs(n/t)*100)}%`,trend:r}:null:s==="points"?{delta:`${o}${Math.abs(n*100).toFixed(1)}`,trend:r}:{delta:`${o}${Math.abs(Math.round(n)).toLocaleString("en-US")}`,trend:r}},ia=(e,t,s)=>{let n=new Map;for(let r of e){let o=Fp(Ur(r.postedAt));n.set(o,[...n.get(o)||[],r])}return t.map(r=>s(n.get(r)||[]))},zr=e=>e.filter(t=>K(t)),aa=e=>Fr(zr(e).map(t=>Ze(K(t)))),la=e=>st(e.map(t=>Number(K(t)?.saves)||0)),Np=e=>st(e.map(t=>Up(K(t)))),Wp=({posts:e,profiles:t,accounts:s,days:n,now:r})=>{let o=n*zp,i=Lp(r,n),a=Lp(r-o,n),c=da(e,r-o,r+1),d=da(e,r-2*o,r-o),p=s.some(b=>Object.keys(b).length>0),g=Xt(t,r),f=Xt(t,r-o),y=p?i.map(b=>jr(s,b,"reach")):ia(c,i,Np),w=st(y),v=p?st(a.map(b=>jr(s,b,"reach"))):Np(d),_=st(p?i.map(b=>jr(s,b,"views")):c.map(b=>Number(K(b)?.views)||0)),m=aa(c),h=la(c);return{days:n,followers:{value:g,known:qp(t),change:Cs(g,f,"count"),series:i.map(b=>Xt(t,Date.parse(`${b}T23:59:59Z`)))},reach:{value:w,views:_,change:Cs(w,v,"percent"),series:y},engagement:{value:m,change:zr(c).length&&zr(d).length?Cs(m,aa(d),"points"):null,series:ia(c,i,aa)},saves:{value:h,change:zr(d).length?Cs(h,la(d),"count"):null,series:ia(c,i,la)}}},Hp=(e,t,s=6)=>{if(!qp(e))return[];let n=new Date(t);return Array.from({length:s},(r,o)=>{let i=s-1-o,a=n.getUTCFullYear(),c=n.getUTCMonth()-i,d=i===0?t:Date.UTC(a,c+1,1)-1;return{label:Pw[(c%12+12)%12],value:Xt(e,d)}})},ca=e=>{let t=String(e).replace(/[-_]+/g," ").trim();return t?t[0].toUpperCase()+t.slice(1):""},jw=e=>{let t=st(e.map(s=>s.n));return t?{n:t,avgViews:st(e.map(s=>s.avgViews*s.n))/t}:null},jp=e=>e.length?e.reduce((t,s)=>s.avgViews>t.avgViews?s:t):null,Kp=(e,{limit:t=6,templateLabel:s=ca,tz:n}={})=>{let r=on(e,n),o=e.filter(f=>Vp(f)&&K(f)),i=Fr(o.map(f=>Number(K(f)?.views)||0));if(!i)return[];let a=[],c=jp(r.byHour);c&&a.push({label:`After ${String(c.key).padStart(2,"0")}:00`,n:c.n,avgViews:c.avgViews});for(let f of r.byKind)a.push({label:Rw[String(f.key)]||ca(String(f.key)),n:f.n,avgViews:f.avgViews});let d=jw(r.bySeries);d&&a.push({label:"Series",...d});let p=jp(r.byTemplate);p&&a.push({label:s(String(p.key)),n:p.n,avgViews:p.avgViews});let g=new Map;for(let f of o){let y=Number(K(f)?.views)||0,w=f.topic,v=new Set([...f.tags||[],...typeof w=="string"&&w?[w]:[]].map(_=>String(_).toLowerCase()));for(let _ of v)Lw.has(_)||g.set(_,[...g.get(_)||[],y])}for(let[f,y]of g)y.length>=2&&a.push({label:ca(f),n:y.length,avgViews:Fr(y)});return a.filter(f=>f.n>0).map(f=>({label:f.label,n:f.n,ratio:Math.round(f.avgViews/i*10)/10})).sort((f,y)=>y.ratio-f.ratio).slice(0,t)},Vr=(e,t,s)=>{let n=da(e,t,s).filter(o=>K(o)).map(o=>{let i=K(o);return{post:o,reach:Up(i),views:Number(i?.views)||0,likes:Number(i?.likes)||0,saves:Number(i?.saves)||0}}),r=Fr(n.map(o=>o.reach));return n.map(o=>({...o,vsAvg:r?o.reach/r:0})).sort((o,i)=>i.reach-o.reach)},ma=e=>`${(Math.round(e*10)/10).toFixed(1)}x`;var Gp=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],zw=/^\d{4}-\d{2}-\d{2}$/,Qp=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Fw={reel:"Reel",video:"Reel",carousel:"Carousel",image:"Image",story:"Story"},Uw={posted:{tone:"success",note:"Posted"},scheduled:{tone:"info",note:"Scheduled"},draft:{tone:"warning",note:"Draft"}},Zt=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},Br=(e,t)=>{let s={},n=o=>new Intl.DateTimeFormat("en-US",{timeZone:o,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),r;try{r=n(t||void 0)}catch{r=n(void 0)}for(let o of r.formatToParts(new Date(e)))s[o.type]=o.value;return s},Ye=(e,t)=>{let s=Br(e,t);return`${s.year}-${s.month}-${s.day}`},Ms=(e,t)=>{let s=Br(e,t);return`${String(Number(s.hour)%24).padStart(2,"0")}:${s.minute}`},jt=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),ha=e=>new Date(`${e}T00:00:00Z`).getUTCDay(),wn=(e,t,s)=>{let[n,r,o]=e.split("-").map(Number),[i,a]=String(t||"00:00").split(":").map(Number),c=Date.UTC(n,r-1,o,i||0,a||0),d=Br(c,s),p=Date.UTC(+d.year,+d.month-1,+d.day,+d.hour%24,+d.minute,+d.second)-c;return new Date(c-p).toISOString()},Vw=(e,t,s=Date.now())=>{if(zw.test(e))return e;let n=Zt(e);return Ye(n??s,t)},$e=(e,t,s=0,n=Date.now())=>{let r=Vw(e,t,n),o=jt(r,-((ha(r)-s+7)%7)),i=Ye(n,t),a=Array.from({length:7},(c,d)=>{let p=jt(o,d);return{date:p,label:String(Number(p.slice(8))),weekday:Gp[ha(p)],isToday:p===i}});return{start:o,end:a[6].date,from:wn(o,"00:00",t),to:wn(jt(o,7),"00:00",t),days:a}},Bw=e=>{let t=String(e??"").trim().toLowerCase();return/^[0-6]$/.test(t)?Number(t):Gp.findIndex(n=>n.toLowerCase().startsWith(t.slice(0,3))&&t.length>=2)},qw=e=>new Set((e?.days||[]).map(Bw).filter(t=>t>=0)),Jp=e=>(e?.times||[]).map(t=>Qp.exec(String(t).trim())).filter(t=>!!t).map(t=>`${String(Number(t?.[1])).padStart(2,"0")}:${t?.[2]}`).sort(),Ww=e=>Math.max(0,Math.floor(Number(e?.postsPerWeek)||0)),Yp=e=>{let[t,s]=e.split(":").map(Number);return(t||0)*60+(s||0)},Hw=e=>{let t=Array.isArray(e.metrics)?e.metrics:[],s=t[t.length-1],n=Number(s?.views);return Number.isFinite(n)&&n>0?n:null},fa=e=>`${String(e%24).padStart(2,"0")}:00`,Kw=(e,t)=>{let s=new Map;for(let o of e||[]){let i=o.status==="posted"?Zt(o.postedAt):null,a=Hw(o);if(i==null||a==null)continue;let c=Math.floor(Number(Br(i,t).hour)%24/3)*3;s.set(c,[...s.get(c)||[],a])}let n=null,r=0;for(let[o,i]of[...s.entries()].sort((a,c)=>a[0]-c[0])){let a=i.reduce((c,d)=>c+d,0)/i.length;a>r&&(n=o,r=a)}return n==null?null:{start:n,end:n+3,label:`${fa(n)} to ${fa(n+3)}`}},qr=({posts:e=[],editions:t=[],cadence:s,now:n,tz:r,day:o,weekStart:i=0})=>{let a=$e(o||new Date(n).toISOString(),r,i,n),c=Date.parse(a.from),d=Date.parse(a.to),p=v=>{let _=Zt(v);return _!=null&&_>=c&&_<d},g=e.filter(v=>v.status==="posted"&&p(v.postedAt)).length,f=e.filter(v=>v.status==="scheduled"&&p(v.scheduledAt)).length,y=t.filter(v=>p(v.at)).length,w=Ww(s);return{posted:g,scheduled:f,editions:y,target:w,openSlots:Math.max(0,w-g-f-y),bestHours:Kw(e,r),streak:Yw(e,w,n,r,i)}},Yw=(e,t,s,n,r=0)=>{if(!t)return 0;let o=new Map;for(let c of e||[]){let d=c.status==="posted"?Zt(c.postedAt):null;if(d==null||d>s)continue;let p=$e(Ye(d,n),n,r,s).start;o.set(p,(o.get(p)||0)+1)}let i=$e(Ye(s,n),n,r,s).start,a=0;for((o.get(i)||0)>=t&&a++;;){if(i=jt(i,-7),(o.get(i)||0)<t)return a;a++}},ga=(e,t,s,{bestHours:n=null}={})=>{let r=qw(s);if(r.size&&!r.has(ha(e)))return[];let o=(t||[]).filter(a=>a.date===e).map(a=>a.time).filter(a=>Qp.test(a)),i=Jp(s);return i.length?i.filter(a=>!o.some(c=>Math.abs(Yp(c)-Yp(a))<60)):(t||[]).some(a=>a.date===e)?[]:[n?fa(n.start):"12:00"]},Gw=e=>typeof e.body=="string"&&!e.body.trim()&&!Object.values(e.captions||{}).some(t=>!!String(t||"").trim()),Xp=(e,t)=>{let s=e.status==="posted"&&e.postedAt||e.scheduledAt,n=Zt(s);if(n==null||!s)return null;let r=Uw[e.status]??{tone:"default",note:e.status?e.status[0].toUpperCase()+e.status.slice(1):"Draft"},o=e.status==="scheduled"&&Gw(e),i=Fw[e.format]||"";return{id:`post:${e.id}`,date:Ye(n,t),time:Ms(n,t),at:s,title:e.title||"Untitled post",detail:[i,r.note.toLowerCase()].filter(Boolean).join(", "),kind:"post",accountId:e.profileIds?.[0]||null,status:e.status,tone:o?"danger":r.tone,note:o?"Caption missing":r.note,thumb:e.coverUri||e.remoteMedia?.thumbnailUrl||null,uri:`social://post/${e.id}`,postId:e.id,seriesId:typeof e.series=="string"&&e.series?e.series:null}},Zp=(e,t,s="")=>{let n=Zt(e.at)??0,r=e.mode==="auto";return{id:`edition:${e.seriesId}:${e.at}`,date:Ye(n,t),time:Ms(n,t),at:e.at,title:e.label||e.title,detail:`${e.title} series, ${r?"auto-publish":"review first"}`,kind:"edition",accountId:e.accountId||null,status:e.status,tone:r?"info":"warning",note:r?"Auto":"Review",thumb:null,uri:e.postId?`social://post/${e.postId}`:s,postId:e.postId||null,seriesId:e.seriesId}},em=(e,{source:t,space:s,kind:n,tz:r})=>{let o=Zt(e.at)??0;return{id:`${t}:${e.id}`,date:Ye(o,r),time:Ms(o,r),at:e.at,title:e.title,detail:e.detail||"",kind:"entry",accountId:null,status:"",tone:"default",note:n?.label||e.kind,thumb:e.thumb||null,uri:e.uri||"",postId:null,seriesId:null,space:s,icon:n?.icon||"calendar",color:n?.color||""}},tm=({days:e,events:t,cadence:s=null,openSlots:n,bestHours:r=null,today:o})=>{if(!n)return[];let i=Jp(s),a=e.filter(d=>d.date>=o).map(d=>ga(d.date,t,s,{bestHours:r}).map(p=>({date:d.date,time:p}))),c=[];for(let d=0;c.length<n&&a.some(p=>p.length>d);d++)for(let p of a)p[d]&&c.length<n&&c.push(p[d]);return c.map(({date:d,time:p})=>({id:`slot:${d}:${p}`,date:d,time:p,title:"Open slot",kind:"slot",reason:i.includes(p)?`${p} is free`:r?`${p} suggested from your best hours`:`${p} is open`}))};var Qw=(e,t)=>{let s=W.audienceTz(),n=$e(t||new Date().toISOString(),s),r=Date.parse(n.from),o=Date.parse(n.to),i=(e||[]).filter(f=>{let y=Date.parse(f.postedAt||"");return f.status==="posted"&&y>=r&&y<o}),a=br(e||[],s),c=W.positioningCached()?.cadence?.postsPerWeek,d=i.map(f=>{let y=K(f),w=y?`${se(y.views)} views`:"no metrics yet",v=Ht(f);return v&&v.key!=="views"&&(w+=`, ${v.formatted} ${v.label.toLowerCase()}`),`- ${f.title||"Untitled"} (${w})`}).join(`
`),p=c?` of ${c} planned`:"",g=Ds.map(({heading:f})=>`## ${f}

-
`).join(`
`);return`## This week

- Posts published: ${i.length}${p}
- All-time average: ${se(a.avgViews)} views and ${vt(a.avgER)} engagement over ${a.withMetrics} measured posts

### Published this week

${d||"- Nothing published this week."}

${g}`},Wr=e=>$e(e||new Date().toISOString(),W.audienceTz()).start,ba=async({week:e=Wr()}={})=>{let s=(await Nr(a=>$e(a,W.audienceTz()).start)).find(a=>a.week===e);if(s)return{path:s.path,week:e,created:!1};let n=`reviews/${e}-weekly`,r=n,o=2;for(;await ne(`${r}.md`)!==null;)r=`${n}-${o++}`;let i={id:r.split("/").pop(),type:"review",title:`Week ${yn(e)}, ${Os(e)}`,week:e,tags:["review"],body:Qw(A.listPosts(),e)};return await ve.snapshot([Ue(`${r}.md`)],"Start the weekly review",()=>Te(`${r}.md`,je(i))),{path:r,week:e,created:!0}},Jw=async e=>{let t=await ne(`${e}.md`);return t===null?null:Ae(t)},sm=async(e,t)=>{let s=await Jw(e);if(!s)throw new Error(`The review "${e}" is missing.`);let n={...s,body:t(String(s.body||""))};await ve.snapshot([Ue(`${e}.md`)],"Save the review",()=>Te(`${e}.md`,je(n)))};var Xw=["series","planning","insights"];var nm=()=>Xw;var ya=864e5,Zw=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*ya).toISOString().slice(0,10),ev=e=>e.length===1?`@${String(e[0].handle||e[0].displayName).replace(/^@+/,"")}`:e.length===2?"both accounts":e.length?"all accounts":"no accounts yet",tv=e=>e instanceof Error?e.message:String(e),sv=()=>{let e=Fo("studio").insights;return typeof e?.preset=="string"?e.preset:"creator"},nv=ot({name:"insights",props:{posts:[],profiles:[],experiments:[],period:"30",accountDays:{},reviews:[],selectedWeek:"",goals:[],achievements:{unlocked:{}},theme:null,growthState:null,progression:null},sync:{period:{to:"local",key:"insights_period"}},_inflight:null,_restart:!1,connected(){let e=()=>this.refresh().catch(()=>{});return this.$own([Ee.on(e),ge(Pe,e),A.$state.subscribe("profiles",e)]),e()},refresh(){return this._inflight?(this._restart=!0,this._inflight):(this._inflight=(async()=>{if((await ce()).ready)do this._restart=!1,await this._load();while(this._restart)})().finally(()=>{this._inflight=null}),this._inflight)},async _load(){let e=A.listPosts(),t=A.listProfiles(),[s,n,r,o,i]=await Promise.all([fp(sv()),xp(),kp(),Promise.all(t.map(d=>an(d.id))),Nr(d=>Wr(d))]),a=Ip(s,{posts:e,profiles:t}),c=Ep(a,r);if(c.length){let d=new Date().toISOString();for(let p of c)r.unlocked[p.id]=d;await _p(r);for(let p of c)q.notify({title:`Milestone reached: ${p.label}`,body:"Logged on your achievements wall.",kind:"info"})}this.posts=e,this.profiles=t,this.experiments=A.listExperiments(),this.accountDays=Object.fromEntries(o.map(d=>[d.profileId,d.days])),this.reviews=i,this.goals=n,this.achievements=r,this.theme=s,this.growthState=a,this.progression=Dp(s,r)},periodDays(){return ua(this.period)},setPeriod(e){return this.period=String(ua(e)),this.period},_scoped(){let e=A.scopeProfile(),t=this.posts.filter(n=>A.inScope(n)),s=e?this.profiles.filter(n=>n.id===e.id):this.profiles;return{posts:t,profiles:s,accounts:s.map(n=>this.accountDays[n.id]||{})}},results(e=Date.now()){let{posts:t,profiles:s,accounts:n}=this._scoped(),r=this.periodDays();return{stats:Wp({posts:t,profiles:s,accounts:n,days:r,now:e}),months:Hp(s,e),works:Kp(t,{tz:W.audienceTz()}),posts:Vr(t,e-r*ya,e+1)}},currentWeek(){return Wr()},selectWeek(e){this.selectedWeek=e},weekSummary(e,t=Date.now()){let{posts:s,profiles:n,accounts:r}=this._scoped(),o=W.audienceTz(),i=$e(e,o,0,t),a=Date.parse(i.from),c=Date.parse(i.to),d=qr({posts:s,cadence:W.positioningCached()?.cadence??null,now:t,tz:o,day:i.start}),p=i.days.map(_=>_.date),g=p.map(_=>Zw(_,-7)),f=Vr(s,a,c),y=r.some(_=>Object.keys(_).length>0),w=y?pa(r,p):f.reduce((_,m)=>_+m.reach,0),v=y?pa(r,g):Vr(s,a-7*ya,a).reduce((_,m)=>_+m.reach,0);return{start:i.start,number:yn(i.start),range:Os(i.start),accounts:ev(n),posted:d.posted,target:d.target,followers:Xt(n,Math.min(c,t))-Xt(n,a),reach:w,reachChange:Cs(w,v,"percent"),bestPost:f[0]?.post??null,bestReach:f[0]?.reach??0,hookPost:f.find(_=>String(_.post.hook||"").trim())?.post??null,editions:this._editions(a,c)}},_editions(e,t){return nm().includes("series")?Z.listSeries().filter(s=>A.scope==="all"||s.accountId===A.scope).flatMap(s=>Z.pastEditions(s)).filter(s=>{let n=Date.parse(s.publishedAt||s.at);return n>=e&&n<t}).length:null},async saveReview(e,t){let{path:s}=await ba({week:e});return await sm(s,n=>Cp(n,t)),await this.refresh(),s},async startWeeklyReview(){let e=await ba();return this.selectWeek(e.week),N("insights://reviews"),e},async addGoal(e){try{await ta([...this.goals,$p(e)]),await this.refresh()}catch(t){q.message(tv(t),{kind:"error"})}},async removeGoal(e){await ta(this.goals.filter(t=>t.id!==e)),await this.refresh()}}),le=nv;var rv=e=>q.message(e instanceof Error?e.message:String(e),{kind:"error"}),ov=()=>[pe("insights.openResults",()=>N("insights://results"),{title:"Open results",icon:"chart-bar",palette:!0}),pe("insights.openReviews",()=>N("insights://reviews"),{title:"Open reviews",icon:"refresh-cw",palette:!0}),pe("insights.openGoals",()=>N("insights://goals"),{title:"Open goals",icon:"target"}),pe("insights.openLog",()=>N("insights://log"),{title:"Log metrics",icon:"clipboard-list"}),pe("insights.startWeeklyReview",()=>le.startWeeklyReview().catch(rv),{title:"Start weekly review",icon:"plus",palette:!0})],rm={name:"insights",routes:{"/insights":{view:"insights-results-view"},"/insights/results":{view:"insights-results-view"},"/insights/reviews":{view:"insights-reviews-view"},"/insights/goals":{view:"insights-goals-view"},"/insights/log":{view:"insights-journal-view"}},sections:[{id:"insights",title:"Insights",icon:"chart-line",path:"/insights",order:34}],addresses:{fixed:[{uri:"insights://results",path:"/insights/results"},{uri:"insights://dashboard",path:"/insights/results"},{uri:"insights://reviews",path:"/insights/reviews"},{uri:"insights://goals",path:"/insights/goals"},{uri:"insights://log",path:"/insights/log"}]},controllers:[le],register(){return ov()}};var iv="posts",pt="files",av=1,wa=e=>new Promise((t,s)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>s(e.error)}),va=class{#s=null;#t(){return this.#s??=new Promise((t,s)=>{let n=indexedDB.open(iv,av);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(pt)||n.result.createObjectStore(pt)},n.onsuccess=()=>t(n.result),n.onerror=()=>s(n.error)}),this.#s}async#e(t){let s=await this.#t();return await wa(t(s.transaction(pt,"readonly").objectStore(pt)))}async read(t){let s=await this.#e(n=>n.get(t));return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=await this.#e(n=>n.get(t));return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){let n=await this.#t();await wa(n.transaction(pt,"readwrite").objectStore(pt).put(s,t))}async delete(t){let s=await this.#t(),n=`${t.replace(/\/+$/,"")}/`,r=await wa(s.transaction(pt,"readonly").objectStore(pt).getAllKeys()),o=s.transaction(pt,"readwrite");for(let i of r)typeof i=="string"&&(i===t||i.startsWith(n))&&o.objectStore(pt).delete(i);await new Promise(i=>{o.oncomplete=()=>i(void 0),o.onerror=()=>i(void 0)})}async list(t){let s=t.replace(/\/+$/,""),n=s===""?"":`${s}/`,r=await this.#e(a=>a.getAllKeys()),o=new Set;for(let a of r){if(typeof a!="string"||!a.startsWith(n))continue;let c=a.slice(n.length),d=c.indexOf("/");c!==""&&o.add(d<0?c:c.slice(0,d))}let i=[];for(let a of[...o].sort()){let c=s===""?a:`${s}/${a}`,d=await this.readBlob(c);i.push({path:c,name:a,kind:d===null?"dir":"file",size:d?.size??0,modified:0})}return i}async exists(t){if(await this.#e(o=>o.get(t))!==void 0)return!0;let n=await this.#e(o=>o.getAllKeys()),r=`${t.replace(/\/+$/,"")}/`;return n.some(o=>typeof o=="string"&&o.startsWith(r))}},im=()=>typeof indexedDB>"u"?new Zn:new va,xa=(e,t,s)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900"><rect width="720" height="900" fill="${t}"/><rect y="560" width="720" height="340" fill="${s}"/><text x="360" y="780" text-anchor="middle" font-family="sans-serif" font-size="56" font-weight="700" fill="#ffffff">${e}</text></svg>`)}`,we=(e,t)=>{let s=new Date;return s.setUTCDate(s.getUTCDate()+e),s.setUTCHours(t,0,0,0),s.toISOString()},vn=xa("Sunrise run","#f97316","#d80073"),om=xa("The beaches","#0ea5e9","#22c55e"),am=async(e,t)=>{if((await e.list(`${t}/posts`)).length>0)return;let n=new Date().toISOString(),r=(o,i)=>e.write(`${t}/${o}.md`,je(i));await r("accounts/maya-makes",{type:"social-profile",id:"prof_maya",platform:"instagram",handle:"maya.makes",displayName:"Maya Makes",followerSnapshots:[{at:we(-30,12),count:1820},{at:we(-1,12),count:1974}],createdAt:we(-90,12),updatedAt:n,body:"Weekend trips around Rio, made at home."}),await r("posts/sunrise-run",{type:"social-post",id:"post_sunrise",title:"Sunrise run at Ipanema",status:"posted",format:"single",postedAt:we(-1,18),profileIds:["prof_maya"],assets:[vn],coverUri:vn,tags:["rio","running"],series:"Weekend agenda",metrics:[{at:we(0,8),views:12800,likes:940,comments:61,saves:120,reach:15200}],createdAt:we(-4,12),updatedAt:we(-1,18),body:"Six kilometres before the beach filled up. The light at six is the whole point."}),await r("posts/beaches-carousel",{type:"social-post",id:"post_beaches",title:"The three beaches locals go to",status:"posted",format:"carousel",carouselSlug:"beaches",postedAt:we(0,9),profileIds:["prof_maya"],assets:[om,vn,xa("Carousel 3","#22c55e","#0ea5e9")],coverUri:om,tags:["rio","beaches"],series:"Weekend agenda",metrics:[{at:we(0,10),views:21400,likes:1680,comments:133,saves:410,reach:24800}],createdAt:we(-6,12),updatedAt:we(-3,12),body:"A carousel made in Carousel, framed and handed to Posts as three slides."}),await r("posts/friday-costs",{type:"social-post",id:"post_friday",title:"What a Friday costs",status:"scheduled",format:"single",scheduledAt:we(3,9),profileIds:["prof_maya"],assets:[vn],coverUri:vn,tags:["rio"],metrics:[],createdAt:we(-1,9),updatedAt:we(-1,9),body:"The receipts from one Friday: transport, food, the beach kiosk."}),await r("series/weekend-agenda",{type:"series",id:"ser_weekend",title:"Weekend agenda",accountId:"prof_maya",sourceId:"list",sourceOptions:{},cadence:{every:"week",weekday:5,time:"18:00",tz:"America/Sao_Paulo",day:1,anchor:""},mode:"review",leadTimeHours:20,enabled:!0,minItems:3,editions:[],createdAt:we(-20,12),updatedAt:n,body:"Three places worth the trip, every Friday."}),await r("ideas/sunrise-swim",{type:"idea",id:"idea_sunrise_swim",title:"Sunrise swim at Diabo",stage:"scripted",hook:"The beach before the city wakes",topic:"Rio mornings",accountId:"prof_maya",format:"reel",shotList:[{text:"Wide of the sand",done:!1},{text:"Close on the water",done:!1}],source:"manual",score:7,createdAt:we(-2,8),updatedAt:we(-2,8),body:"Open on the empty sand, cut to the first swimmer."})};var Hr="Posts",lv="media",$a="Documents/Posts",cv="Media",dv=6;zn(Fu.addresses??{});zn(mp.addresses??{});zn(rm.addresses??{});var mt=null,lm=(e,t,s)=>{let n=new er(t,s),r=new Map,o=d=>{let p=r.get(d);if(p!==void 0)return p;try{let f=n.libraryHashFromUri(d);if(f!==null)return f}catch{}let g=/\/library\/([a-f0-9]+)\b/i.exec(d);return g?g[1]:null},i=async()=>{if(e===null)return[];try{let d=Ve(await e.request("library.list",[{limit:300}]));return(Array.isArray(d.items)?d.items:[]).map(g=>{let f=Ve(g),y=Ie(f.hash),w=Ie(f.url),v=Ie(f.name)||Ie(f.title)||y,_=Xs(v);return r.set(w,y),{uri:w,hash:y,name:v,title:Ie(f.title)||v,kind:Ie(f.kind)||Bo(_),ext:_,size:typeof f.size=="number"?f.size:0,mimeType:Ie(f.mime),...typeof f.width=="number"?{width:f.width}:{},...typeof f.height=="number"?{height:f.height}:{},...typeof f.duration=="number"?{duration:f.duration}:{}}})}catch{return[]}};return{library:{importToLibrary:d=>n.importToLibrary(d),removeFromLibrary:d=>n.removeFromLibrary(d),async mediaItems(){let[d,p]=await Promise.all([i(),n.mediaItems()]);return[...d,...p]},libraryHashFromUri:o,async readTranscript(){return null},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null)return[];try{let d=Ve(await e.request("media.pick",[{kinds:["image","video"]}])),p=Array.isArray(d.items)?d.items:[],g=[];for(let f of p){let y=Ve(f),w=Ie(y.url);if(w==="")continue;let v=Ie(y.name)||Ie(y.title)||"asset",_=Xs(v);g.push({uri:w,kind:Ie(y.kind)||Bo(_),ext:_,name:v})}return g}catch{return[]}}}},uv=async()=>{let e=im(),t=lm(null,e,Hr);Uo({files:e,root:Hr,media:lv,config:{title:"Posts",folders:[Hr]},library:t.library,social:{providers:{instagram:Dt()}}}),await am(e,Hr);let s=await Yn();if(s===null||await Sc(s)<dv||!Ac(s,"files:documents"))return;let n=Tc(s),r=lm(s,n,$a);Uo({files:n,root:$a,media:cv,config:{title:"Posts",folders:[$a]},library:r.library,social:{providers:{instagram:Dt()}}}),mt!==null&&(mt.pick=r.pick)},ka=()=>(mt!==null||(mt={ready:Promise.resolve(),pick:null},mt.ready=uv()),mt.ready),cm=async()=>(await ka(),mt===null||mt.pick===null?[]:await mt.pick());var dm=typeof window>"u"?null:fc({id:"posts",name:"Posts"});dm!==null&&Reflect.set(window,"__dev",dm);typeof window<"u"&&await ka();if(typeof window<"u"){let e=await Yn();e!==null&&wc(e)}var um=ic({name:"posts",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:Xn(Jn("night"))});var pv=e=>{let t=Object.entries(e);if(!t.some(([,n])=>n.sync))return e;let s=Object.fromEntries(t.map(([n,r])=>[n,r.sync?{...r,attribute:!1}:r]));return!s.dataPending&&t.some(([,n])=>n.sync&&n.query)&&(s.dataPending=u.boolean({defaultValue:!1})),s},pm={name:"syncProps",props:pv,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let s=e;e.$own(Object.entries(t.properties||{}).filter(([,n])=>n.sync).map(([n,r])=>Dl({store:e.$state,key:n,prop:r,host:s}).unbind))}}};V.use(pm);var mv=e=>typeof e=="function"&&e.prototype instanceof V,j=(e,t)=>{if(mv(t)){V.register(e,t);return}V.define(t)};var mm=I({tag:"lc-badge",props:{variant:"default",size:"md",outline:u.boolean(),soft:u.boolean(),dot:u.boolean(),corner:u.boolean(),place:u.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:u.boolean(),secondary:u.boolean(),success:u.boolean(),danger:u.boolean(),warning:u.boolean(),info:u.boolean()},style:!0});var hv=[[1e12,"T"],[1e9,"B"],[1e6,"M"],[1e3,"K"]],fm=e=>{let t=Math.abs(e);for(let[s,n]of hv)if(t>=s)return`${hm(e/s)}${n}`;return hm(e)},hm=e=>String(Number(e.toFixed(Math.abs(e)>=100?0:1))),gm=(e,t=4)=>{if(!(e>0))return t;let s=e/t,n=10**Math.floor(Math.log10(s));return([1,2,2.5,5,10].map(o=>o*n).find(o=>o>=s-1e-9)??10*n)*t};var bm=I({tag:"lc-bar-chart",style:!0,props:{data:u.array({defaultValue:[]}),height:200,variant:u.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error","info"]}),showLabels:!0,showValues:!1,horizontal:!1,gap:4,currentIndex:-1,showAxis:u.boolean(),formatValue:u.object({attribute:!1,defaultValue:null}),callout:u.string()},_format(e){return this.formatValue?this.formatValue(e):fm(e)},_bars(e,t){return this.data.map((s,n)=>{let r=s.value||0,o=n===this.currentIndex,i=o?"current":r?"filled":"empty",a=`${r/e*100}%`,c=o&&this.callout&&!this.horizontal;return this.horizontal?l`
          <div class="bar-group" data-state=${i}>
            ${t?l`<span class="bar-label" title=${s.label}>${s.label}</span>`:""}
            <div class="bar-track"><div class="bar" style=${`width:${a}`} title="${s.label}: ${r}"></div></div>
            ${this.showValues||o?l`<span class="bar-value">${r}</span>`:""}
          </div>`:l`
        <div class="bar-group" data-state=${i}>
          ${(this.showValues||o)&&!c?l`<span class="bar-value">${r}</span>`:""}
          <div
            class="bar"
            style=${`height:${a}`}
            title="${s.label}: ${r}"
          >${c?l`<span class="bar-callout">${this.callout}</span>`:""}</div>
          ${t?l`<span class="bar-label" title=${s.label}>${s.label}</span>`:""}
        </div>`})},render(){if(!this.data.length)return l`<div class="bar-chart-empty">${U("lc-chart","noData")}</div>`;let e=Math.max(...this.data.map(o=>o.value||0),1),t=`bar-chart bar-chart-${this.variant}${this.horizontal?" is-horizontal":""}`,s=this.callout&&!this.horizontal&&this.data[this.currentIndex]?" has-callout":"";if(!this.showAxis||this.horizontal)return l`
        <div
          class=${t+s}
          style="height:${this.horizontal?"auto":`${this.height}px`};gap:${this.gap}px"
        >
          ${this._bars(e,this.showLabels)}
        </div>`;let n=gm(e),r=[0,1,2,3,4].map(o=>({value:n*o/4,at:o*25}));return l`
      <div class="bar-chart-frame${s}" style="height:${this.height}px">
        <div class="bar-axis">
          ${r.map(o=>l`<span class="bar-tick" style="bottom:${o.at}%">${this._format(o.value)}</span>`)}
        </div>
        <div class="bar-plot">
          ${r.map(o=>l`<span class="bar-gridline" style="bottom:${o.at}%"></span>`)}
          <div class=${t} style="height:100%;gap:${this.gap}px">
            ${this._bars(n,!1)}
          </div>
        </div>
      </div>
      ${this.showLabels?l`<div class="bar-chart-labels" style="gap:${this.gap}px">
            ${this.data.map((o,i)=>l`<span class="bar-label" data-state=${i===this.currentIndex?"current":""} title=${o.label}>${o.label}</span>`)}
          </div>`:""}`}});var fv=(e,t,s)=>{if(!e.isRecurring)return[];let n=[],r=new Date(t),o=new Date(s),i=e.recurrenceEndDate?new Date(e.recurrenceEndDate):new Date(r.getTime()+31536e6),a=new Date(e.date),c=(p,g,f)=>{switch(g.recurrencePattern){case"daily":return!0;case"weekly":return p.getDay()===f.getDay();case"monthly":return p.getDate()===f.getDate();case"custom":return g.recurrenceDays?.includes(p.getDay());default:return!1}},d=(p,g)=>{switch(g){case"daily":p.setDate(p.getDate()+1);break;case"weekly":p.setDate(p.getDate()+7);break;case"monthly":p.setMonth(p.getMonth()+1);break;case"custom":p.setDate(p.getDate()+1);break}};for(;r<=o&&r<=i;)c(r,e,a)&&n.push({...e,id:`${e.id}-${Oe(r)}`,date:Oe(r),recurrenceParentId:e.id,isRecurring:!1}),d(r,e.recurrencePattern);return n},Aa=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate(),Oe=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Yr=e=>{let[t,s,n]=String(e).split("-").map(Number);return new Date(t,(s||1)-1,n||1)},Kr=e=>/^\d{4}-\d{2}-\d{2}$/.test(e)?Yr(e):new Date(e),Ta=e=>Oe(Kr(e.date)),_a=e=>{let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()-e.getDay());return Array.from({length:7},(s,n)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+n))},gv=e=>{let t=new Date,s=new Date(t.getTime()+6048e5);return e>=t&&e<=s},bv=(e,t)=>{let s=Yr(e),n=new Date;n.setHours(0,0,0,0);let r=new Date(n);return r.setDate(r.getDate()+1),Aa(s,n)?"TODAY":Aa(s,r)?"TOMORROW":gv(s)?s.toLocaleDateString(t,{weekday:"long"}).toUpperCase():s.toLocaleDateString(t,{month:"short",day:"numeric"}).toUpperCase()},ym=e=>e.reduce((t,s)=>({...t,[Ta(s)]:[...t[Ta(s)]||[],s]}),{}),Sa=(e,t,s)=>{let n=new Date(e);n.setHours(0,0,0,0);let r=new Date(t);r.setHours(23,59,59,999);let o=[];return s.forEach(i=>{if(i.isRecurring)o.push(...fv(i,n,r));else{let a=Kr(i.date);a>=n&&a<=r&&o.push(i)}}),o.sort((i,a)=>Kr(i.date).getTime()-Kr(a.date).getTime())},yv=(e,t,s)=>new Date(t,e,1).toLocaleDateString(s,{month:"long",year:"numeric"}).toUpperCase(),wv=(e,t,s)=>{let n=[],r=new Date(e,t,1),o=new Date(e,t+1,0),i=r.getDay(),a=o.getDate(),c=new Date;c.setHours(0,0,0,0);let d=ym(s);for(let g=i-1;g>=0;g--){let f=new Date(e,t,-g),y=Oe(f);n.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:d[y]||[]})}for(let g=1;g<=a;g++){let f=new Date(e,t,g),y=Oe(f);f.setHours(0,0,0,0),n.push({date:f,day:g,isCurrentMonth:!0,isToday:f.getTime()===c.getTime(),events:d[y]||[]})}let p=42-n.length;for(let g=1;g<=p;g++){let f=new Date(e,t+1,g),y=Oe(f);n.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:d[y]||[]})}return n},wm=I({tag:"lc-calendar",style:!0,props:{events:u.array({defaultValue:[]}),viewMode:u.string({defaultValue:"month",enum:["list","month","week"]}),currentMonth:u.number(new Date().getMonth()),currentYear:u.number(new Date().getFullYear()),selectedDate:"",showDayPanel:!1,dayPanel:!0,showViewToggle:!0,showNavigation:!0,showTodayButton:!0,locale:"en",monthsAhead:3,renderEvent:u.function(),onDayDrop:u.function()},_handleDayDrop(e,t){t.preventDefault();let s=t.dataTransfer?.getData("text/plain");if(!s)return;let n=Oe(e.date);this.onDayDrop?.(n,s,t)},getEventsForCalendar(){if(this.viewMode==="list"){let s=new Date,n=new Date(s);return n.setMonth(n.getMonth()+this.monthsAhead),Sa(s,n,this.events)}if(this.viewMode==="week"){let s=_a(this._weekAnchor());return Sa(s[0],s[6],this.events)}let e=new Date(this.currentYear,this.currentMonth-this.monthsAhead,1),t=new Date(this.currentYear,this.currentMonth+this.monthsAhead+1,0);return Sa(e,t,this.events)},handleNav(e){e===-1?this.currentMonth===0?(this.currentMonth=11,this.currentYear--):this.currentMonth--:this.currentMonth===11?(this.currentMonth=0,this.currentYear++):this.currentMonth++,this.showDayPanel=!1,this.$emit("month-change",{month:this.currentMonth,year:this.currentYear})},_weekAnchor(){return this.selectedDate?Yr(this.selectedDate):new Date},handleWeekNav(e){let t=this._weekAnchor();t.setDate(t.getDate()+e*7),this.selectedDate=Oe(t);let s=_a(t);this.$emit("week-change",{start:Oe(s[0]),end:Oe(s[6])})},handleWeekDayClick(e){let t=Oe(e.date);this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleTodayClick(){let e=new Date;this.viewMode==="week"&&(this.selectedDate=Oe(e)),this.currentMonth=e.getMonth(),this.currentYear=e.getFullYear(),this.showDayPanel=!1},handleViewToggle(e){this.viewMode=e},handleDayClick(e){let t=Oe(e.date),s=e.events.length>0;this.dayPanel?this.selectedDate===t?this.showDayPanel=!this.showDayPanel&&s:(this.selectedDate=t,this.showDayPanel=s):this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleClosePanel(){this.showDayPanel=!1},handleEventClick(e,t){t?.stopPropagation(),this.$emit("event-click",{event:e})},getEventsForSelectedDay(){return this.selectedDate?this.getEventsForCalendar().filter(e=>Ta(e)===this.selectedDate):[]},render(){let e=this.getEventsForCalendar(),t=ym(e);return l`
      <div class="calendar-container" part="lc-calendar-container">
        ${this.showViewToggle?this.renderViewToggle():null}
        ${this.viewMode==="list"?this.renderListView(t):this.viewMode==="week"?this.renderWeekView(t):this.renderGridView(e)}
      </div>
    `},renderViewToggle(){return l`
      <div class="view-toggle" part="lc-calendar-view-toggle">
        ${["list","week","month"].map(e=>l`
            <button type="button"
              @click=${()=>this.handleViewToggle(e)}
              class="toggle-btn ${this.viewMode===e?"active":""}"
              part="lc-calendar-toggle-btn ${this.viewMode===e?"lc-calendar-toggle-btn-active":""}"
            >
              ${U("lc-calendar",e)}
            </button>
          `)}
      </div>
    `},renderWeekView(e){let t=new Date,s=_a(this._weekAnchor()),n=new Intl.DateTimeFormat(this.locale,{month:"short",day:"numeric",year:"numeric"}).formatRange(s[0],s[6]),r=!!this.onDayDrop;return l`
      <div class="week-view" part="lc-calendar-week-view">
        ${this.showNavigation?l`
          <div class="grid-header" part="lc-calendar-header">
            <button type="button" @click=${()=>this.handleWeekNav(-1)} class="nav-btn" part="lc-calendar-nav-btn lc-calendar-nav-btn-prev">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <h2 class="month-label" part="lc-calendar-month-label lc-calendar-week-label">${n}</h2>
            <button type="button" @click=${()=>this.handleWeekNav(1)} class="nav-btn" part="lc-calendar-nav-btn lc-calendar-nav-btn-next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        `:null}
        ${s.map(o=>{let i=Oe(o),a={date:o,day:o.getDate(),isCurrentMonth:!0,isToday:Aa(o,t),events:e[i]||[]},c=this.selectedDate===i;return l`
            <div
              class="week-day"
              part="lc-calendar-week-day ${a.isToday?"lc-calendar-week-day-today":""} ${c?"lc-calendar-week-day-selected":""}"
              data-date=${i}
              @click=${()=>this.handleWeekDayClick(a)}
              @dragover=${r?d=>{d.preventDefault(),d.dataTransfer&&(d.dataTransfer.dropEffect="move")}:null}
              @drop=${r?d=>this._handleDayDrop(a,d):null}
            >
              <div class="week-day-label" part="lc-calendar-week-day-label">
                <span part="lc-calendar-day-number lc-calendar-week-day-number ${a.isToday?"lc-calendar-week-day-number-today":""}">${a.day}</span>
                <span part="lc-calendar-weekday-name">${o.toLocaleDateString(this.locale,{weekday:"long"})}</span>
              </div>
              <div class="week-events" part="lc-calendar-week-events">
                ${a.events.map(d=>l`
                    <div
                      class="week-event"
                      part="lc-calendar-week-event"
                      data-category="${d.category||""}"
                      @click=${p=>this.handleEventClick(d,p)}
                    >
                      ${this.renderEvent?this.renderEvent(d):l`
                              <div part="lc-calendar-week-event-card">
                                ${d.time?l`<span part="lc-calendar-week-event-time">${d.time}</span>`:null}
                                <span part="lc-calendar-week-event-title">${d.title}</span>
                              </div>
                            `}
                    </div>
                  `)}
              </div>
            </div>
          `})}
      </div>
    `},renderListView(e){let t=Object.keys(e).sort();return t.length===0?l`
        <div class="empty-state" part="lc-calendar-empty">
          <div class="empty-icon">📅</div>
          <p class="empty-text">${U("lc-calendar","noneScheduled")}</p>
        </div>
      `:l`
      <div class="list-view" part="lc-calendar-list">
        ${t.map(s=>{let n=e[s],r=bv(s,this.locale);return l`
            <div class="list-section" part="lc-calendar-list-section">
              <h2 class="list-section-title" part="lc-calendar-list-section-title">${r}</h2>
              <div class="list-items">
                ${n.map(o=>l`
                    <div
                      @click=${i=>this.handleEventClick(o,i)}
                      class="list-item"
                      part="lc-calendar-list-item"
                      data-category="${o.category||""}"
                    >
                      ${o.image?l`<img
                            src="${o.image}"
                            alt="${o.title}"
                            class="list-item-image"
                            part="lc-calendar-list-item-image"
                          />`:null}
                      <div class="list-item-content" part="lc-calendar-list-item-content">
                        <div class="list-item-header">
                          <h3 class="list-item-title" part="lc-calendar-list-item-title">${o.title}</h3>
                          ${o.recurrenceParentId?l`<span class="recurring-badge" part="lc-calendar-recurring-badge">🔁</span>`:null}
                        </div>
                        <p class="list-item-meta" part="lc-calendar-list-item-meta">
                          ${o.time||""} ${o.venue||o.address?`\u2022 ${o.venue||o.address}`:""}
                        </p>
                        <slot name="list-item-extra" .event=${o}></slot>
                      </div>
                    </div>
                  `)}
              </div>
            </div>
          `})}
      </div>
    `},renderGridView(e){let t=wv(this.currentYear,this.currentMonth,e),s=yv(this.currentMonth,this.currentYear,this.locale),n=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];return l`
      <div class="grid-view" part="lc-calendar-grid-view">
        ${this.showNavigation?l`
          <div class="grid-header" part="lc-calendar-header">
            <button type="button"
              @click=${()=>this.handleNav(-1)}
              class="nav-btn"
              part="lc-calendar-nav-btn lc-calendar-nav-btn-prev"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <h2 class="month-label" part="lc-calendar-month-label">${s}</h2>
            <button type="button"
              @click=${()=>this.handleNav(1)}
              class="nav-btn"
              part="lc-calendar-nav-btn lc-calendar-nav-btn-next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        `:null}

        ${this.showTodayButton?l`
          <button type="button"
            @click=${this.handleTodayClick.bind(this)}
            class="today-btn"
            part="lc-calendar-today-btn"
          >
            Jump to Today
          </button>
        `:null}

        <div class="grid-container" part="lc-calendar-grid">
          <div class="weekday-header" part="lc-calendar-weekday-header">
            ${n.map(r=>l`<div class="weekday" part="lc-calendar-weekday">${r}</div>`)}
          </div>
          <div class="days-grid" part="lc-calendar-days-grid">
            ${t.map(r=>{let o=this.selectedDate===Oe(r.date),i=r.events.length>0,a=!!this.onDayDrop;return l`
                <div
                  @click=${()=>this.handleDayClick(r)}
                  @dragover=${a?c=>{c.preventDefault(),c.dataTransfer&&(c.dataTransfer.dropEffect="move")}:null}
                  @drop=${a?c=>this._handleDayDrop(r,c):null}
                  class="day-cell ${r.isToday?"today":""} ${o?"selected":""} ${r.isCurrentMonth?"":"other-month"} ${i?"has-events":""}"
                  part="lc-calendar-day ${r.isToday?"lc-calendar-day-today":""} ${o?"lc-calendar-day-selected":""} ${r.isCurrentMonth?"":"lc-calendar-day-other-month"}"
                >
                  <span class="day-number" part="lc-calendar-day-number">${r.day}</span>
                  ${i?l`
                        <div class="day-events" part="lc-calendar-day-events">
                          ${r.events.slice(0,2).map(c=>this.renderEvent?this.renderEvent(c):l`
                                  <div
                                    class="event-indicator"
                                    part="lc-calendar-event"
                                    data-category="${c.category||""}"
                                  >
                                    ${c.title.length>12?c.title.substring(0,12)+"...":c.title}
                                  </div>
                                `)}
                          ${r.events.length>2?l`<div class="more-events" part="lc-calendar-more-events">+${r.events.length-2} more</div>`:null}
                        </div>
                      `:null}
                </div>
              `})}
          </div>
        </div>

        ${this.showDayPanel?this.renderDayDetailPanel():null}
      </div>
    `},renderDayDetailPanel(){let e=this.getEventsForSelectedDay(),s=Yr(this.selectedDate).toLocaleDateString(this.locale,{weekday:"long",month:"short",day:"numeric"}).toUpperCase();return l`
      <div
        @click=${this.handleClosePanel.bind(this)}
        class="panel-overlay"
        part="lc-calendar-panel-overlay"
        style="animation: fadeIn 0.2s ease-out;"
      ></div>
      <div class="day-panel" part="lc-calendar-panel" style="animation: slideUp 0.3s ease-out;">
        <div class="panel-header" part="lc-calendar-panel-header">
          <h3 class="panel-title" part="lc-calendar-panel-title">${s}</h3>
          <button type="button"
            @click=${this.handleClosePanel.bind(this)}
            class="panel-close"
            part="lc-calendar-panel-close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="panel-content" part="lc-calendar-panel-content">
          ${e.length===0?l`<p class="panel-empty" part="lc-calendar-panel-empty">${U("lc-calendar","noneThisDay")}</p>`:e.map(n=>l`
                  <div
                    @click=${r=>this.handleEventClick(n,r)}
                    class="panel-item"
                    part="lc-calendar-panel-item"
                    data-category="${n.category||""}"
                  >
                    ${n.image?l`<img
                          src="${n.image}"
                          alt="${n.title}"
                          class="panel-item-image"
                          part="lc-calendar-panel-item-image"
                        />`:null}
                    <div class="panel-item-content" part="lc-calendar-panel-item-content">
                      <div class="panel-item-header">
                        <h4 class="panel-item-title" part="lc-calendar-panel-item-title">${n.title}</h4>
                        ${n.recurrenceParentId?l`<span class="recurring-badge" part="lc-calendar-recurring-badge">🔁</span>`:null}
                      </div>
                      <p class="panel-item-meta" part="lc-calendar-panel-item-meta">
                        ${n.time||""} ${n.venue||n.address?`\u2022 ${n.venue||n.address}`:""}
                      </p>
                    </div>
                  </div>
                `)}
        </div>
      </div>
    `}});var vm=I({tag:"lc-container",style:!0,props:{padding:u.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:u.string({enum:["visible","hidden","auto","scroll"]}),variant:u.string({enum:["default","filled","outlined","elevated"]})}});var xm=I({tag:"lc-device",props:{device:u.string({defaultValue:"iphone",enum:["iphone","android","ipad","desktop"]}),width:"375px",height:"812px",scale:"1",showNotch:!0,showControls:!0},style:!0,updated(){this.style.setProperty("--device-width",this.width),this.style.setProperty("--device-height",this.height),this.style.setProperty("--device-scale",this.scale)},render(){return l`

      <div part="lc-device-container" class="device-container">
        <div part="lc-device-screen" class="device-screen">
          ${this.showNotch&&this.device==="iphone"?l`<div part="lc-device-notch" class="device-notch"></div>`:""}

          <slot></slot>

          ${this.showControls&&this.device==="iphone"?l`<div part="lc-device-home-indicator" class="device-home-indicator"></div>`:""}
        </div>
      </div>
    `}});var $m=I({tag:"lc-draggable",style:!0,props:{"dragged-id":u.string(),handle:"",target:u.string(),onDragged:u.function(),_lastDownTarget:u.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(s=>this.handleDragStart(s)),t=(s=>this.handleDragEnd(s));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let s=(n=>{this._lastDownTarget=n.target});this.addEventListener("mousedown",s,!0),this.$own(()=>this.removeEventListener("mousedown",s,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var km=I({tag:"lc-droparea",style:!0,props:{_dropIndex:u.number({reactive:!1,defaultValue:-1}),onDropped:u.function(),"droparea-id":u.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),s=this.handleDragEnter.bind(this),n=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",s),this.addEventListener("dragleave",n),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",s),this.removeEventListener("dragleave",n)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),s=this["droparea-id"],n={draggedId:t,targetId:s,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(n),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),s=this.direction==="horizontal",n=t.length;for(let a=0;a<t.length;a++){let c=t[a].getBoundingClientRect();if(s){let d=c.left+c.width/2;if(e<d){n=a;break}}else{let d=c.top+c.height/2;if(e<d){n=a;break}}}this._dropIndex=n;let r=this.getBoundingClientRect(),o;if(t.length===0)o=4;else if(n<t.length){let a=t[n].getBoundingClientRect();o=s?a.left-r.left:a.top-r.top}else{let c=t[t.length-1].getBoundingClientRect();o=s?c.right-r.left:c.bottom-r.top}let i=s?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(i,`${o}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var _m=(e,t,s=["xs","sm","md","lg","xl","xxl"])=>{let n=_t.breakpoint,r=s.indexOf(n);for(let o=r;o>=0;o--){let i=s[o],a=i==="xs"?t:`${t}-${i}`;if(e.hasAttribute(a))return e.getAttribute(a);if(e[a]!==void 0&&e[a]!==null)return e[a]}return null};var Sm=I({tag:"lc-grid",props:{columns:"auto-fit",minColumnWidth:"250px",cols:u.string(),rows:u.string(),gap:u.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:u.string({defaultValue:"stretch",enum:["start","center","end","stretch"]}),justify:u.string({defaultValue:"start",enum:["start","center","end","stretch"]}),_effectiveCols:u.string({attribute:!1}),_breakpoint:u.string({reactive:!1,defaultValue:""})},style:!0,connected(){this._breakpoint=_t.breakpoint,this._updateResponsiveCols(),this.$own(_t.subscribe(({breakpoint:e})=>{e!==this._breakpoint&&(this._breakpoint=e,this._updateResponsiveCols())}))},_updateResponsiveCols(){let e=_m(this,"columns");this._effectiveCols=e?String(e):this.columns},render(){let e=this._effectiveCols||this.columns,t=[],s=/^\d+$/.test(e);this.cols?t.push(`--lc-grid-cols: repeat(${this.cols}, 1fr)`):s&&t.push(`--lc-grid-cols: repeat(${e}, 1fr)`),this.rows&&t.push(`--lc-grid-rows: ${this.rows}`),this.minColumnWidth&&t.push(`--lc-grid-min-column-width: ${this.minColumnWidth}`);let n=t.length>0?t.join("; "):"";return l`
      <div part="lc-grid-container" class="grid" style=${n}>
        <slot></slot>
      </div>
    `}});var Ia=/^[a-z][a-z0-9-]*$/,vv=/stroke-width="[\d.]+"/g;var xv=({body:e,width:t,height:s},{solid:n=!1,bold:r=!1}={})=>{let o=e.replaceAll("currentColor","#000"),i=n?o.replaceAll('fill="none"','fill="#000"'):o,a=r?i.replace(vv,'stroke-width="2.5"'):i;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${s}">${a}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},$v=({body:e})=>e.includes('fill="none"'),kv=({body:e})=>/stroke-width="[\d.]+"/.test(e),Am=(e,t,{solid:s=!1,bold:n=!1}={})=>{if(!Ia.test(e)||s&&!$v(t)||n&&!kv(t))return"";let r=`:where(.lc-icon,lc-icon)[name="${e}"]${s?"[solid]":""}${n?"[bold]":""}`,o=xv(t,{solid:s,bold:n});return s||n?`${r}{--lc-icon-mask:url("${o}")}`:`${r}{--lc-icon-mask:url("${o}");--lc-icon-paint:currentColor}`};var Tm=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Ea=e=>typeof e=="string"&&Ia.test(e),Im=new Map,Oa=new Set,Em=new Set,xn=null,Gr="",Dm=e=>`@layer light-components {
${e}
}`,Om=()=>{let e=globalThis.document;return xn||!e||typeof CSSStyleSheet>"u"||(xn=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,xn]),xn};var _v=e=>{if(Em.has(e))return;let t=Om();t&&(Em.add(e),Gr+=`${Tm(e)}
`,t.replaceSync(Dm(Gr)))},Sv=e=>{let t=Im.get(e);return t||Im.set(e,t=cs.load?cs.load(e):Promise.resolve(null)),t},Da=new Set,Av=(e,t)=>{let s=globalThis.document;if(Da.has(t)||!s||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let n=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Da.has(t)||cs.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Da.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});s.readyState==="complete"?n():globalThis.addEventListener("load",n,{once:!0})},Cm=(e,t)=>t?`${e}[${t}]`:e,Mm=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],Tv=async(e,t,s)=>{let n=await Sv(e),r=Om();if(!n||!r)return;let o="";for(let i of Mm(t,s)){let a=Cm(e,i);if(Oa.has(a))continue;Oa.add(a);let c=Am(e,n,{solid:i==="solid",bold:i==="bold"});c&&(o+=`${c}
`)}o&&(Gr+=o,r.replaceSync(Dm(Gr)))},Pm=I({tag:"lc-icon",style:!0,props:{name:u.string(),solid:u.boolean(),bold:u.boolean(),size:u.string(),color:u.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,s=!1){if(Ea(e)&&!cs.load&&Av(this,e),!(!Ea(e)||!cs.load||Mm(t,s).every(n=>Oa.has(Cm(e,n)))))return Al(Tv(e,t,s),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},n=>console.error(`Error drawing icon: ${e}`,n))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&_v(this.size)},render(){return this.name&&!Ea(this.name)?this.name:null}});var Rm=I({tag:"lc-alert",icons:["circle-check","circle-x","triangle-alert","info","sticky-note","lightbulb"],style:!0,props:{variant:u.string({defaultValue:"default",enum:["default","success","warning","error","info","note","tip"]}),icon:"",title:""},_getIcon(e){let t={success:"circle-check",error:"circle-x",warning:"triangle-alert",info:"info",note:"sticky-note",tip:"lightbulb",default:"info"};return this.icon||t[e]||t.default},render(){return l`
			<div part="lc-alert-alert" class="alert alert-${this.variant}" role="alert">
				<div part="lc-alert-icon" class="alert-icon">
					<lc-icon name=${this._getIcon(this.variant)}></lc-icon>
				</div>
				<div part="lc-alert-content" class="alert-content">
					${this.title?l`<div part="lc-alert-title" class="alert-title">${this.title}</div>`:""}
					<slot></slot>
				</div>
			</div>
		`}});var Lm=8,Nm=I({tag:"lc-avatar",props:{src:u.string(),name:u.string(),seed:u.string(),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),shape:u.string({defaultValue:"circle",enum:["circle","square","rounded"]}),status:u.string({enum:["online","offline","busy","away"]}),ring:u.string({defaultValue:"",enum:["","muted","primary","secondary","highlight","bar"]}),icon:"user",_failed:u.boolean({attribute:!1,defaultValue:!1})},style:!0,willUpdate({changedProps:e}){e.has("src")&&(this._failed=!1)},updated({changedProps:e}){if(!(e.has("seed")||e.has("name")||e.has("src")||e.has("_failed")))return;let t=this.seed||this.name;if(!t||this.src&&!this._failed)return this.style.removeProperty("--lc-avatar-fill");let s=[...String(t)].reduce((r,o)=>r+o.charCodeAt(0),0)%Lm,n=Math.round(s*360/Lm);this.style.setProperty("--lc-avatar-fill",`var(--lc-avatar-swatch-${s}, hsl(${n} 60% 85%))`)},getInitials(e){if(!e)return null;let t=e.trim().split(/\s+/);return t.length===1?t[0].substring(0,2).toUpperCase():(t[0][0]+t[t.length-1][0]).toUpperCase()},render(){let e=this.getInitials(this.name);return l`
      ${this.src&&!this._failed?l`<img src="${this.src}" alt="${this.name||U("lc-avatar","alt")}" @error=${()=>{this._failed=!0}} />`:e?l`<span class="initials">${e}</span>`:l`<lc-icon name=${this.icon}></lc-icon>`}
      ${this.status?l`<span class="status status--${this.status}"></span>`:""}
    `}});var jm=I({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:u.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:u.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:u.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:u.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:u.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:u.string(),heading:u.string(),ariaLabel:u.string()},_click(e){if(!this.href)return;let t=e.composedPath(),s=this.querySelector(":scope > a[part~=lc-card-link]"),n=s?t.indexOf(s):-1;if(t.slice(0,n===-1?t.length:n).some(o=>o instanceof Element&&o.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Je.click(e)},render(){let e=l`
      ${this.heading||this.icon?l`<div part="lc-card-header lc-card-header-row">
              ${this.icon?l`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:P}
              ${this.heading?l`<span part="lc-card-heading">${this.heading}</span>`:P}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:l`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?l`<a part="lc-card-link" href=${Je.href(this.href)} aria-label=${this.ariaLabel||P} @click=${t=>this._click(t)}>${e}</a>`:e}});var zm={sm:22,md:30,lg:40},Fm=I({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:u.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return l`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?l`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${zm[this.size]||zm.md}></lc-icon></div>`:P}
        ${this.title?l`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:P}
        ${this.description?l`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:P}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Um=I({tag:"lc-join",props:{orientation:u.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var Vm=I({tag:"lc-kanban",style:!0,props:{rows:u.array({defaultValue:[]}),columns:u.array({defaultValue:[]}),groupByField:"section",addable:!1,nestable:!1,addPlaceholder:"",onMove:u.function(),onAdd:u.function(),onSelect:u.function(),renderItem:u.function(),renderColumnActions:u.function(),newTitles:u.object({defaultValue:{}}),dropTarget:u.object({defaultValue:null})},_resolvedColumns(){if(this.columns.length)return this.columns;let e=new Set;for(let t of this.rows||[]){let s=t?.[this.groupByField];s!=null&&e.add(String(s))}return[...e].map(t=>({name:t}))},_rowsForColumn(e){return(this.rows||[]).filter(t=>String(t[this.groupByField]??"")===e)},_handleColumnDrop(e,t){if(e.defaultPrevented)return;let s=e.dataTransfer?.getData("text/plain");s&&(this.dropTarget=null,this.onMove?.(s,t,{beforeId:null,afterId:null,nestUnderId:null}))},_handleCardDragOver(e,t,s){e.preventDefault(),e.stopPropagation(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");let n=e.currentTarget.getBoundingClientRect(),o=(e.clientY-n.top)/n.height,i;this.nestable&&o>=.33&&o<=.67?i="on":o<.5?i="above":i="below";let a=String(t);(this.dropTarget?.cardId!==a||this.dropTarget?.zone!==i||this.dropTarget?.column!==s)&&(this.dropTarget={cardId:a,zone:i,column:s})},_handleCardDragLeave(e,t){e.relatedTarget&&e.currentTarget.contains(e.relatedTarget)||this.dropTarget?.cardId===String(t)&&(this.dropTarget=null)},_handleCardDrop(e,t,s){e.preventDefault(),e.stopPropagation();let n=e.dataTransfer?.getData("text/plain"),r=this.dropTarget?.zone||"below";this.dropTarget=null,n&&(String(t)===n&&r!=="on"||this.onMove?.(n,s,{beforeId:r==="above"?t:null,afterId:r==="below"?t:null,nestUnderId:r==="on"?t:null}))},_submitAdd(e){let t=(this.newTitles[e]||"").trim();t&&(this.onAdd?.(e,t),this.newTitles={...this.newTitles,[e]:""})},_defaultCard(e){let t=e.title||e.name||`#${e.id}`;return l`
      <lc-card class="lc-kanban-card" hover @click=${()=>this.onSelect?.(e)}>
        <span>${t}</span>
      </lc-card>
    `},_cardWrapperClass(e,t){let s=this.dropTarget;return!s||s.cardId!==String(e)||s.column!==t?"lc-kanban-card-wrapper":`lc-kanban-card-wrapper drop-${s.zone}`},render(){let e=this._resolvedColumns();return l`
      <div class="lc-kanban">
        ${e.map(t=>{let s=this._rowsForColumn(t.name);return l`
            <div
              class="lc-kanban-column"
              style=${t.color?`--column-accent: ${t.color}`:""}
            >
              <div class="lc-kanban-header">
                ${t.icon?l`<lc-icon name=${t.icon} size="14"></lc-icon>`:""}
                <span>${t.label||t.name}</span>
                <span class="lc-kanban-count">${s.length}</span>
                ${this.renderColumnActions?l`<span class="lc-kanban-actions">${this.renderColumnActions(t)}</span>`:""}
              </div>
              <lc-droparea
                droparea-id=${t.name}
                class="lc-kanban-body"
                .ondrop=${n=>this._handleColumnDrop(n,t.name)}
              >
                ${s.map(n=>l`
                    <lc-draggable
                      dragged-id=${n.id}
                      class=${this._cardWrapperClass(n.id,t.name)}
                      @dragover=${r=>this._handleCardDragOver(r,n.id,t.name)}
                      @dragleave=${r=>this._handleCardDragLeave(r,n.id)}
                      @drop=${r=>this._handleCardDrop(r,n.id,t.name)}
                    >
                      ${this.renderItem?this.renderItem(n):this._defaultCard(n)}
                    </lc-draggable>
                  `)}
              </lc-droparea>
              ${this.addable?l`
                    <div class="lc-kanban-footer">
                      <lc-icon name="plus" size="12"></lc-icon>
                      <input
                        type="text"
                        placeholder=${this.addPlaceholder||U("lc-kanban","addPlaceholder")}
                        .value=${this.newTitles[t.name]||""}
                        @input=${n=>{this.newTitles={...this.newTitles,[t.name]:n.target.value}}}
                        @keydown=${n=>{n.key==="Enter"&&this._submitAdd(t.name)}}
                      />
                    </div>
                  `:""}
            </div>
          `})}
      </div>
    `}});var Bm=I({tag:"lc-label",props:{for:u.string(),text:u.string(),required:!1,inline:!1},style:!0,render(){return l`
      <label class="label" for=${this.for||""}>${this.text}${this.required?l`<span class="label-required">*</span>`:""}</label>
    `}});var Wm=null,Hm=e=>{Wm=e},qm=new Map,Km=e=>{let t=Wm,s=globalThis.customElements;if(t===null||s===void 0)return null;let n=e.filter(r=>s.get(r)===void 0);return n.length===0?null:Promise.all(n.map(r=>{let o=qm.get(r);if(o!==void 0)return o;let i=t(r);return qm.set(r,i),i})).then(()=>{})};var Ca="lc-form",Ym="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",$n=(e,t,s)=>{t.includes(".")||t.includes("[")?ku(e,t,s):e[t]=s},Qr=e=>String(e).padStart(2,"0"),Iv=/^\d{4}-\d{2}-\d{2}$/,Ev=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,Gm=(e,t=!1)=>{if(typeof e=="string"){if(Iv.test(e))return t?`${e}T00:00`:e;if(Ev.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let s=new Date(e);if(Number.isNaN(s.getTime()))return e;let n=`${s.getFullYear()}-${Qr(s.getMonth()+1)}-${Qr(s.getDate())}`;return t?`${n}T${Qr(s.getHours())}:${Qr(s.getMinutes())}`:n},Qm=I({tag:"lc-form",style:!0,props:{fields:u.array({defaultValue:[]}),data:u.object({defaultValue:{}}),loading:!1,typeHandlers:u.object({attribute:!1,defaultValue:{}}),errors:u.object({defaultValue:{}}),layout:u.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:u.object({attribute:!1,defaultValue:()=>({})}),_loads:u.object({reactive:!1,defaultValue:()=>new Map}),_refusing:u.boolean({reactive:!1,defaultValue:!1}),_pendingControls:u.boolean({reactive:!1,defaultValue:!1}),_controlLoad:u.number({reactive:!1,defaultValue:0})},events:{"field-change":u.object({name:u.string(),value:u.any(),values:u.object()}),"form-invalid":u.object({errors:u.object()}),"form-submit":u.object()},connected(){for(let s of this.fields||[])s.loadOptions&&this.loadFieldOptions(s);let e=s=>this._onControlEdit(s),t=s=>this._onControlInvalid(s);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=Km([...Au(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;if(!s)return;let n=this.getFieldConfig(s);n.name&&(this.errors={...this.errors,[s]:t.validationMessage||U(Ca,"required",{label:n.label||s})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let s of this.visibleFields()){if(!s.required)continue;let n=e[s.name];(n==null||n===""||Array.isArray(n)&&n.length===0)&&(t[s.name]=U(Ca,"required",{label:s.label||s.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${Ym}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:s}=e;if(!s)return!0;let n=t??this.data;return typeof s=="function"?!!s(n):!!n[s]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let s=t.dependsOn;!s||!(Array.isArray(s)?s:[s]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let s=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:s,error:""}};try{let n=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:n||[],error:""}}}catch(n){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:n instanceof Error?n.message:U(Ca,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let s=this._options[e.name],n=s?.options??[],r=Array.isArray(t)?t:t===""||t==null?[]:[t],o=new Set(n.map(a=>typeof a=="object"?a.value:a)),i=r.filter(a=>!o.has(a)).map(a=>({value:a,label:String(a)}));return{...e,options:[...n,...i],disabled:e.disabled||!!s?.loading,...s?.error?{help:s.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},s=new Set(this.visibleFields().map(n=>n.name));for(let n of this.fields||[])s.has(n.name)&&(n.cmsType||n.type==="object"||n.type==="array"||this.typeHandlers[n.type]?.render)&&this.data[n.name]!==void 0&&(t[n.name]=this.data[n.name]);return e.forEach(n=>{let r=n.closest(Ym);if(r&&r!==n)return;let o=n.getAttribute("name")||n.name;if(!o||!s.has(o))return;let i=n.tagName.toLowerCase(),a=this.getFieldConfig(o);if(i==="lc-checkbox"||i==="lc-switch"||n.type==="checkbox"){$n(t,o,n.checked===!0);return}if(n.type==="number"||n.getAttribute("type")==="number"){let p=n.value;$n(t,o,p!==""&&p!==null&&p!==void 0?parseFloat(String(p)):null);return}if(i==="lc-file-upload"){$n(t,o,n.value??(a.type==="files"?[]:null));return}if(n.multiple||n.hasAttribute("multiple")||a.type==="multi-select"){let p=n.value;$n(t,o,Array.isArray(p)?p:p&&p!==""?[p]:[]);return}let d=n.value;$n(t,o,d===""||d===void 0?null:d)}),t},serialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!=null&&!(s.type==="file"||s.type==="files")){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].serialize?.(n,s)??n;continue}switch(s.type){case"json":if(typeof n=="string")try{t[s.name]=JSON.parse(n)}catch{}break;case"textarea":if(s.name.includes("json")||typeof s.defaultValue=="object")try{t[s.name]=JSON.parse(n)}catch{}break;case"number":typeof n=="string"&&(t[s.name]=n===""?null:parseFloat(n)||0);break;case"switch":case"checkbox":typeof n=="string"&&(t[s.name]=n==="true"||n==="1");break}}}return t},deserialize(e){let t={...e};for(let s of this.fields||[]){let n=t[s.name];if(n!==void 0){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].deserialize?.(n,s)??n;continue}switch(s.type){case"json":typeof n!="string"&&(t[s.name]=JSON.stringify(n,null,2));break;case"textarea":(Array.isArray(n)||typeof n=="object"&&n!==null)&&(t[s.name]=JSON.stringify(n,null,2));break;case"date":n&&(t[s.name]=Gm(n));break;case"datetime-local":n&&(t[s.name]=Gm(n,!0));break}}}return t},_onControlEdit(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;!s||!this.getFieldConfig(s).name||queueMicrotask(()=>this._announceEdit(s))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let s=this.collectFormData(),n=this.serialize(s);this.$emit("form-submit",n)},renderField(e,t){let s=this.typeHandlers[e.type]?.render;if(s)return s(e,t,o=>this._fieldChanged(e,o));let r=e.type==="object"||e.type==="array"||!!(e.cmsType&&Su(e.cmsType))?o=>this._fieldChanged(e,o):()=>queueMicrotask(()=>this._announceEdit(e.name));return Tr(e,t,r,l)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([s,n])=>[Ir(s),String(n)]));return l`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(s=>{let n=e[s.name],r={...this._withOptions(s,n),errors:t},o=t[Ir(r.name)],i=r.help||r.description;return l`
            <div class="form-field ${r.class||""} ${o?"has-error":""}">
              ${r.label&&!Iu(r)?l`<lc-label text=${r.label} ?required=${r.required}></lc-label>`:""}
              ${this.renderField(r,n)}
              ${i?l`<small class="form-hint">${i}</small>`:""}
              ${o?l`<span class="form-error" role="alert">${o}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Jm=I({mixins:[hs],tag:"lc-input",props:{type:u.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:u.string(),min:u.any({defaultValue:null}),max:u.any({defaultValue:null}),step:u.any({defaultValue:null}),prefix:"",ariaLabel:u.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=l`<input
        id=${e}
        name=${this.name||this.id||P}
        class="input"
        type=${this.type}
        aria-label=${this.label?P:this.ariaLabel||P}
        inputmode=${this.inputmode||P}
        autocomplete=${this.autocomplete||P}
        autocapitalize=${this.autocapitalize||P}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        min=${this.min??P}
        max=${this.max??P}
        step=${this.step??P}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      />`;return l`
      ${this.label?l`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      ${this.prefix?l`<span class="input-affixed" style=${`--lc-input-prefix-chars:${[...this.prefix].length}`}><span class="input-prefix" aria-hidden="true">${this.prefix}</span>${t}</span>`:t}
    `}});var Xm=I({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:u.boolean(),static:!1},events:{select:u.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&Je.click(e),this.$emit("select",{href:this.href})},render(){let e=l`
      <slot name="leading">
        ${this.icon?l`<span part="lc-list-row-badge"><lc-icon name=${this.icon} size=${this.iconSize}></lc-icon></span>`:""}
      </slot>
      <span part="lc-list-row-text">
        <slot name="label"><span part="lc-list-row-label">${this.label}</span></slot>
        ${this.hint?l`<span part="lc-list-row-hint">${this.hint}</span>`:""}
        ${this.wrap&&this.meta?l`<span part="lc-list-row-meta">${this.meta}</span>`:""}
      </span>
      <slot name="trailing">
        ${!this.wrap&&this.meta?l`<span part="lc-list-row-meta">${this.meta}</span>`:""}
        ${this.unread?l`<lc-badge part="lc-list-row-dot" dot></lc-badge>`:""}
        ${this.chevron?l`<lc-icon part="lc-list-row-chevron" name="chevron-right" size="17"></lc-icon>`:""}
      </slot>`;return this.static?l`<div part="lc-list-row-row" aria-current=${this.selected?"true":P}>${e}</div>`:this.href?l`<a part="lc-list-row-row" href=${Je.href(this.href)} aria-current=${this.selected?"true":P} @click=${t=>this._click(t)}>${e}</a>`:l`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":P} @click=${t=>this._click(t)}>${e}</button>`}});var Zm=I({tag:"lc-media-card",style:!0,props:{src:u.string(),alt:u.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:u.boolean({attribute:!1})},events:{close:u.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(s=>s.nodeType===Node.ELEMENT_NODE||(s.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return l`
      <div part="lc-media-card-media" class="media" style="aspect-ratio:${this.aspect}">
        ${this.src?l`<img part="lc-media-card-image" src=${this.src} alt=${this.alt||""} loading="lazy" />`:P}
        ${this.scrim?l`<div part="lc-media-card-scrim" class="scrim"></div>`:P}
        <div part="lc-media-card-top" class="top"><slot name="top"></slot></div>
        ${this.closable?l`<button
              type="button"
              part="lc-media-card-close"
              class="close"
              aria-label=${U("lc-media-card","close",{label:this.alt})}
              @click=${this._close}
            ><lc-icon name="x" size="xs"></lc-icon></button>`:P}
        <div part="lc-media-card-bottom" class="bottom"><slot name="bottom"></slot></div>
      </div>
      <div part="lc-media-card-body" class="body" ?hidden=${!this._hasBody}><slot @slotchange=${e=>this._onBodyChange(e)}></slot></div>
    `}});var Dv=0,eh=!1,Ov=e=>{if(e.key!=="Escape")return;let t=Re.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},th=()=>{document.body.style.overflow=Re.stack.value.some(e=>e.lockScroll)?"hidden":""},Re={stack:Fe([]),open(e,{dismiss:t,dismissible:s=!0,lockScroll:n=!1,restoreFocus:r=!0}={}){eh||(document.addEventListener("keydown",Ov,!0),eh=!0);let o=document.activeElement,i=r&&o instanceof HTMLElement?o:null,a=`ov${Dv+=1}`;return Re.stack.value=[...Re.stack.value,{id:a,host:e,dismiss:t,dismissible:s,lockScroll:n,opener:i}],th(),a},close(e){let t=Re.stack.value.find(s=>s.id===e);t&&(Re.stack.value=Re.stack.value.filter(s=>s.id!==e),th(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&Re.stack.value.at(-1)?.id===e},closeTop(){Re.close(Re.stack.value.at(-1)?.id??null)}};var sh=({prop:e="open",lockScroll:t=!1,restoreFocus:s=!0,dismissible:n}={})=>is({props:{_overlayId:u.string({attribute:!1,defaultValue:null})},updated({changedProps:r}){if(!r.has(e))return;let o=this;this[e]&&!this._overlayId?this._overlayId=Re.open(this,{lockScroll:t,restoreFocus:s,dismissible:n??typeof o.onEscape=="function",dismiss:()=>o.onEscape?.()}):!this[e]&&this._overlayId&&(Re.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(Re.close(this._overlayId),this._overlayId=null)}});var nh=I({mixins:[sh({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:u.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:u.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:u.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let s=e.getBoundingClientRect();s.top<=t.clientY&&t.clientY<=s.top+s.height&&s.left<=t.clientX&&t.clientX<=s.left+s.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return l`
      <slot name="trigger" @click=${this.showModal.bind(this)}></slot>
      <dialog part="lc-modal-dialog">
        <div part="lc-modal-header" class="modal-header">
          <slot name="header"></slot>
          <button type="button"
            part="lc-modal-close-button"
            class="modal-close-button"
            @click=${()=>this.close()}
            aria-label=${U("lc-modal","close")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div part="lc-modal-body" class="modal-body">
          <slot></slot>
        </div>
        <slot part="lc-modal-footer" class="modal-footer" name="footer"></slot>
        ${this.caption?l`<div part="lc-modal-caption">${this.caption}</div>`:""}
      </dialog>
    `}});var rh=I({tag:"lc-pie-chart",style:!0,props:{data:u.array({defaultValue:[]}),size:200,donut:!1,donutWidth:40,showLabels:!1,showLegend:!0,centerLabel:u.string(),centerSub:u.string()},_colors:["var(--color-primary)","var(--color-secondary)","var(--color-success)","var(--color-warning)","var(--color-danger)","var(--color-info, #3b82f6)","#8b5cf6","#ec4899","#14b8a6","#f97316"],render(){if(!this.data||this.data.length===0)return l`<div class="pie-chart-empty">${U("lc-chart","noData")}</div>`;let e=this.data.reduce((i,a)=>i+(a.value||0),0);if(e===0)return l`<div class="pie-chart-empty">${U("lc-chart","noData")}</div>`;let t=this.size/2,s=t-10,n=this.donut?s-this.donutWidth:0,r=-90,o=this.data.map((i,a)=>{let c=(i.value||0)/e,d=c*360,p=r,g=r+d;return r=g,{...i,percentage:c,startAngle:p,endAngle:g,color:i.color||this._colors[a%this._colors.length]}});return l`
			<div class="pie-chart">
				<div class="pie-figure">
				<svg
					class="pie-chart-svg"
					width="${this.size}"
					height="${this.size}"
					viewBox="0 0 ${this.size} ${this.size}"
				>
					${o.map(i=>{let a=this._createSlicePath(t,s,n,i.startAngle,i.endAngle);return qs`
							<path
								class="pie-slice"
								d="${a}"
								fill="${i.color}"
							>
								<title>${i.label}: ${i.value} (${Math.round(i.percentage*100)}%)</title>
							</path>
						`})}

					${this.donut?qs`
						<circle
							class="pie-center"
							cx="${t}"
							cy="${t}"
							r="${n-2}"
							fill="var(--color-surface)"
						></circle>
					`:""}
				</svg>
				${this.donut&&(this.centerLabel||this.centerSub)?l`
					<div class="pie-center-text" style="max-width:${Math.max(n*1.6,0)}px">
						${this.centerLabel?l`<span class="pie-center-label">${this.centerLabel}</span>`:""}
						${this.centerSub?l`<span class="pie-center-sub">${this.centerSub}</span>`:""}
					</div>
				`:""}
				</div>

				${this.showLegend?l`
					<div class="pie-legend">
						${o.map(i=>l`
							<div class="pie-legend-item">
								<span class="pie-legend-color" style="background: ${i.color}"></span>
								<span class="pie-legend-label">${i.label}</span>
								<span class="pie-legend-value">${Math.round(i.percentage*100)}%</span>
							</div>
						`)}
					</div>
				`:""}
			</div>
		`},_createSlicePath(e,t,s,n,r){let o=n*Math.PI/180,i=r*Math.PI/180,a=e+t*Math.cos(o),c=e+t*Math.sin(o),d=e+t*Math.cos(i),p=e+t*Math.sin(i),g=r-n>180?1:0;if(s>0){let f=e+s*Math.cos(i),y=e+s*Math.sin(i),w=e+s*Math.cos(o),v=e+s*Math.sin(o);return`
				M ${a} ${c}
				A ${t} ${t} 0 ${g} 1 ${d} ${p}
				L ${f} ${y}
				A ${s} ${s} 0 ${g} 0 ${w} ${v}
				Z
			`}return`
			M ${e} ${e}
			L ${a} ${c}
			A ${t} ${t} 0 ${g} 1 ${d} ${p}
			Z
		`}});var oh=I({tag:"lc-progress-bar",props:{value:0,max:100,variant:u.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return l`
      <div part="lc-progress-bar-container" class="progress-container">
        <div
          part="lc-progress-bar-bar"
          class="progress-bar"
          role="progressbar"
          aria-valuenow="${this.value}"
          aria-valuemin="0"
          aria-valuemax="${this.max}"
        >
          <div
            part="lc-progress-bar-fill"
            class="progress-fill"
            style="width: ${e}%"
          >
            ${this.showLabel?l`<span part="lc-progress-bar-label" class="progress-label"
                  >${Math.round(e)}%</span
                >`:""}
          </div>
        </div>
      </div>
    `}});var ih=I({tag:"lc-segmented",props:{options:u.array({defaultValue:[]}),value:"",values:u.array({defaultValue:[]}),multiple:!1,disabled:!1,size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:u.object({value:u.string(),values:u.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let s=this._options().map(r=>r.value),n=[...s.filter(r=>t.has(r)),...[...t].filter(r=>!s.includes(r))];this.values=n,this.$emit("change",{value:e,values:n})},render(){let e=this._options(),t=this.multiple;return l`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||P} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(s=>{let n=this._isOn(s.value);return l`
          <button
            type="button"
            role=${t?P:"radio"}
            aria-checked=${t?P:n?"true":"false"}
            aria-pressed=${t?n?"true":"false":P}
            class="segmented-option${n?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(s.value)}
            aria-label=${s.icon?String(s.label??s.value):P}
            title=${s.icon?String(s.label??s.value):P}
          >${s.icon?l`<lc-icon name=${s.icon} size="14"></lc-icon>`:s.label??s.value}${s.count?l`<span class="segmented-count">${s.count}</span>`:P}</button>`})}
      </div>`}});var ah=I({tag:"lc-sparkline",style:!0,props:{data:u.array({defaultValue:[]}),width:80,height:24,variant:u.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),showArea:!1,smooth:!0,_gradientId:u.string({reactive:!1,defaultValue:""})},render(){let e=this._normalizeData();if(e.length===0)return l`<span class="sparkline-empty">–</span>`;let t=Math.max(...e,1),s=Math.min(...e,0),n=t-s||1,r=2,o=this.width-r*2,i=this.height-r*2,a=e.length>1?o/(e.length-1):0,c=e.map((g,f)=>{let y=r+f*a,w=(g-s)/n,v=r+i-w*i;return{x:y,y:v,value:g}}),d=this._createPath(c),p=this._createAreaPath(c,this.height-r);return l`
			<svg
				class="sparkline sparkline-${this.variant}"
				width="${this.width}"
				height="${this.height}"
				viewBox="0 0 ${this.width} ${this.height}"
			>
				${this.showArea?this._area(p):""}
				<path
					class="sparkline-line"
					d="${d}"
					fill="none"
					stroke-linecap="round"
					stroke-linejoin="round"
				></path>
			</svg>
		`},_normalizeData(){return!this.data||this.data.length===0?[]:this.data.map(e=>typeof e=="number"?e:e.value||0)},_area(e){return this._gradientId||=qn("sparkline-area-"),qs`
			<defs>
				<linearGradient id=${this._gradientId} x1="0" y1="0" x2="0" y2="1">
					<stop class="sparkline-area-top" offset="0"></stop>
					<stop class="sparkline-area-bottom" offset="1"></stop>
				</linearGradient>
			</defs>
			<path class="sparkline-area" d="${e}" fill="url(#${this._gradientId})"></path>
		`},_createPath(e){return e.length===0?"":e.length===1?`M ${e[0].x} ${e[0].y}`:this.smooth&&e.length>2?this._createSmoothPath(e):e.map((t,s)=>`${s===0?"M":"L"} ${t.x} ${t.y}`).join(" ")},_createSmoothPath(e){let t=`M ${e[0].x} ${e[0].y}`;for(let n=0;n<e.length-1;n++){let r=e[n],o=e[n+1],i=(r.x+o.x)/2;t+=` Q ${r.x} ${r.y}, ${i} ${(r.y+o.y)/2}`}let s=e[e.length-1];return t+=` T ${s.x} ${s.y}`,t},_createAreaPath(e,t){if(e.length===0)return"";let s=this._createPath(e),n=e[0],r=e[e.length-1];return`${s} L ${r.x} ${t} L ${n.x} ${t} Z`}});var lh=I({tag:"lc-spinner",props:{variant:u.string({defaultValue:"circular",enum:["circular","dots","bars"]}),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),primary:u.boolean(),secondary:u.boolean(),success:u.boolean(),danger:u.boolean(),warning:u.boolean(),info:u.boolean()},style:!0,render(){return this.variant==="circular"?l``:this.variant==="dots"?l`
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      `:this.variant==="bars"?l`
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      `:l``}});var ch=I({tag:"lc-stat",props:{title:"",value:u.any(""),desc:"",size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:u.string({defaultValue:"default",enum:["default","primary","secondary","success","danger","warning","info"]}),centered:!1,delta:u.string(),trend:u.string({enum:["up","down","flat"],defaultValue:"flat"})},style:!0,render(){return l`
      <div part="lc-stat-figure">
        <slot name="figure"></slot>
      </div>
      <div part="lc-stat-body">
        ${this.title?l`<div part="lc-stat-title">${this.title}</div>`:P}
        ${this.delta?l`<div part="lc-stat-headline">
                ${this.value!==""?l`<div part="lc-stat-value">${this.value}</div>`:P}
                <span part=${`lc-stat-delta lc-stat-delta-${this.trend}`}>
                  ${this.trend==="flat"?P:l`<lc-icon name=${this.trend==="up"?"arrow-up-right":"arrow-down-right"} size="12" aria-hidden="true"></lc-icon>`}${this.delta}
                </span>
              </div>`:this.value!==""?l`<div part="lc-stat-value">${this.value}</div>`:P}
        <div part="lc-stat-desc">
          ${this.desc?this.desc:l`<slot></slot>`}
        </div>
      </div>
    `}});var Cv=(e,t,s)=>t===-1?s==="done"?"done":"pending":e<t?"done":e>t?"pending":s==="idle"?"active":s,Mv=(e,t,s)=>e==="done"?l`<lc-icon name="check"></lc-icon>`:e==="failed"?l`<lc-icon name="x"></lc-icon>`:s?P:e==="running"?l`<lc-spinner size="xs"></lc-spinner>`:String(t),dh=I({tag:"lc-stepper",style:!0,props:{steps:u.array({defaultValue:[]}),current:"",state:u.string({defaultValue:"idle",enum:["idle","running","done","failed"]}),error:"",size:u.string({defaultValue:"md",enum:["sm","md"]}),vertical:u.boolean()},render(){let e=this.steps.findIndex(t=>t.id===this.current);return l`
      <ol class="stepper-steps" part="lc-stepper-steps">
        ${this.steps.map((t,s)=>{let n=t.done?"done":Cv(s,e,this.state);return l`
            <li
              class="stepper-step"
              part="lc-stepper-step"
              data-step=${t.id}
              data-state=${n}
              aria-current=${s===e?"step":P}
            >
              <span class="stepper-dot" part="lc-stepper-dot">${Mv(n,s+1,this.vertical)}</span>
              ${this.vertical?l`<span class="stepper-text" part="lc-stepper-text">
                      <span class="stepper-label" part="lc-stepper-label">${t.label}</span>
                      ${t.description?l`<span class="stepper-description" part="lc-stepper-description">${t.description}</span>`:P}
                    </span>`:l`<span class="stepper-label" part="lc-stepper-label">${t.label}</span>`}
            </li>
          `})}
      </ol>
      ${this.state==="failed"&&this.error?l`<p class="stepper-error" part="lc-stepper-error" role="alert">${this.error}</p>`:""}
    `}});var uh=["aria-label","aria-labelledby","aria-describedby"],ph=I({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:u.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:u.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:uh}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of uh){let s=this.getAttribute(t);s===null?e.removeAttribute(t):e.setAttribute(t,s)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return l`
      <label class="switch-wrapper">
        <input
          type="checkbox"
          role="switch"
          class="switch-native"
          .checked=${this.checked}
          ?disabled=${this.disabled}
          name=${this.name}
          value=${this.value}
          @change=${this.handleChange.bind(this)}
        />
        <div class="switch-control">
          <div class="switch-thumb"></div>
        </div>
        ${this.label?l`<span class="switch-label">${this.label}</span>`:""}
      </label>
    `}});var Jr=e=>typeof e=="string"?e:e.name,Pv=(e,t)=>{if(typeof t=="object"&&t.sortValue)return t.sortValue(e);let s=e[Jr(t)];if(s!==void 0||typeof t!="object"||!t.render)return s;let n=t.render(void 0,e);return typeof n=="string"||typeof n=="number"?n:void 0},Rv=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),mh=e=>e==null||e===""||typeof e=="number"&&Number.isNaN(e),Lv=(e,t)=>typeof e=="number"&&typeof t=="number"?e-t:typeof e=="boolean"||typeof t=="boolean"?Number(e)-Number(t):Rv.compare(String(e),String(t)),hh=(e,t,s,n)=>{let r=s?t.find(i=>Jr(i)===s):null;if(!r)return e;let o=n==="desc"?-1:1;return e.map((i,a)=>({row:i,i:a,value:Pv(i,r)})).sort((i,a)=>{let c=mh(i.value),d=mh(a.value);return c||d?c===d?i.i-a.i:c?1:-1:Lv(i.value,a.value)*o||i.i-a.i}).map(({row:i})=>i)},Ma=(e,t)=>Math.max(1,Math.ceil(e/Math.max(1,t))),Xr=(e,t,s)=>Math.min(Math.max(1,Math.floor(e)||1),Ma(t,s)),fh=(e,t,s)=>e.slice((t-1)*s,t*s),gh=(e,t,s)=>s>0?{from:(e-1)*t+1,to:Math.min(s,e*t),total:s}:{from:0,to:0,total:0};var Nv={boolean:e=>e?l`<lc-icon name="check"></lc-icon>`:null},jv=e=>typeof e=="string"&&/^https?:\/\//.test(e),bh=Jr,yh=e=>typeof e=="object"?e.align:null,zv=(e,t,s)=>{if(typeof t=="object"&&typeof t.render=="function")return t.render(e,s);let n=typeof t=="string"?"string":t.type??"string",r=Nv[n];return r?r.call(null,e)??e:jv(e)?l`<a class="lc-table-link" href=${e} target="_blank" rel="noopener noreferrer" @click=${o=>o.stopPropagation()}>${e}</a>`:e},wh=I({tag:"lc-table",style:!0,dataQuery:!0,props:{columns:u.array({defaultValue:[]}),rows:u.array({defaultValue:[]}),selectRow:u.function(),isSelected:u.function(),sortable:!1,sortBy:u.string(),sortDir:"asc",emptyMessage:""},handleSort(e){this.sortDir=this.sortBy===e&&this.sortDir==="asc"?"desc":"asc",this.sortBy=e,this.dispatchEvent(new CustomEvent("sort",{detail:{sortBy:this.sortBy,sortDir:this.sortDir},bubbles:!0,composed:!0}))},renderHead(e){let t=bh(e),s=typeof e=="string"?e:e.label||e.name||"",n=this.sortable&&(typeof e=="object"?e.sortable!==!1:!0),r=n?this.sortBy===t?this.sortDir==="desc"?"descending":"ascending":"none":null;return l`
      <th align=${yh(e)??null} aria-sort=${r??null}
        @click=${n?()=>this.handleSort(t):null}>
        ${s}${n?l`<lc-icon class="lc-table-sort" name="chevron-up" size="14"></lc-icon>`:""}
      </th>`},render(){let e=this.rows.length>0;return l`
      <div class="lc-table-scroll">
        <table>
          <thead>
            <tr>${this.columns.map(t=>this.renderHead(t))}</tr>
          </thead>
          <tbody>
            ${this.rows.map(t=>{let s=this.selectRow;return l`
                <tr class=${[s?"clickable":"",this.isSelected?.(t)?"is-selected":""].filter(Boolean).join(" ")}
                  @click=${s?n=>s(t,n):null}>
                  ${this.columns.map(n=>l`<td align=${yh(n)??null}>${zv(t[bh(n)],n,t)}</td>`)}
                </tr>`})}
          </tbody>
        </table>
      </div>
      ${e?"":l`<div class="lc-table-empty">${this.emptyMessage||U("lc-table","noData")}</div>`}
    `}});var Zr=(e,t,s,{wrap:n=!1,orientation:r="vertical",homeEnd:o=!1}={})=>{if(s<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===s-1?null:s-1;let i=r!=="horizontal",a=r!=="vertical",c=i&&e==="ArrowDown"||a&&e==="ArrowRight";if(!c&&!(i&&e==="ArrowUp"||a&&e==="ArrowLeft"))return null;if(t<0)return c?0:n?s-1:0;let p=c?1:-1,g=n?(t+p+s)%s:Math.min(s-1,Math.max(0,t+p));return g===t?null:g};var Fv="lc-tabs",vh=I({tag:"lc-tabs",props:{_tabsBaseId:u.string({reactive:!1,defaultValue:""}),_raf:u.number({reactive:!1,defaultValue:0}),_suppressClick:u.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:u.array({attribute:!1,defaultValue:[],itemType:{id:u.string(),label:u.string(),icon:u.string(),badge:u.string(),closable:u.boolean(),disabled:u.boolean()}}),variant:u.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:u.boolean(),responsive:u.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":u.number(),"tab-close":u.object(),"tab-reorder":u.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let s=this._tabEls();if(!s.length)return;let r=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),o=t.composedPath(),i=s.find(d=>o.includes(d));if(r||!i)return;let a=s.indexOf(i);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(i)){t.preventDefault(),this._emitClose(a);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let d=this._reorderStep(t.key);if(d===0)return;let p=a+d;if(p<0||p>=s.length)return;t.preventDefault(),this._emitReorder(a,p);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=Zr(t.key,this.activeTab,s.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),s[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let s=e.closest("[data-lc-tab], [slot=tab]");return s instanceof HTMLElement?s:null},_indexFromPath(e,t){for(let s of e){let n=this._tabFromNode(s);if(n&&t.includes(n))return t.indexOf(n)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let s=this._tabEls();!s[e]||!s[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(s[e],e),toId:this._tabId(s[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(s=>{let n=s.getBoundingClientRect().width;n>t&&(t=n)}),!(t<=0)&&e.forEach(s=>{s.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],s=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||qn("lc-tabs-"));let n=this._tabsBaseId;s.forEach((r,o)=>{let i=`${n}-tab-${o}`,a=`${n}-panel-${o}`;if(!r.hasAttribute("data-lc-tab")&&!r.dataset.lcId){let c=r.getAttribute("value")??r.getAttribute("data-id");c&&(r.dataset.lcId=c)}r.setAttribute("role","tab"),r.setAttribute("id",i),r.setAttribute("aria-selected",o===this.activeTab?"true":"false"),r.setAttribute("tabindex",o===this.activeTab?"0":"-1"),t[o]&&r.setAttribute("aria-controls",a),o===this.activeTab?r.setAttribute("active",""):r.removeAttribute("active")}),t.forEach((r,o)=>{let i=`${n}-panel-${o}`,a=`${n}-tab-${o}`;r.setAttribute("role","tabpanel"),r.setAttribute("id",i),s[o]&&r.setAttribute("aria-labelledby",a),t.length>1&&(o===this.activeTab?r.removeAttribute("hide"):r.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);if(s===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let n=t[s];n.hasAttribute("disabled")||n.disabled||s!==this.activeTab&&(this.activeTab=s,this.updateActivePanels(),this.$emit("tab-change",s))},_onTabListClick(e){let t=e.composedPath().find(s=>s instanceof Element&&s.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let s=this._tabEls(),n=t instanceof Element?this._tabFromNode(t):null,r=n?s.indexOf(n):-1;r!==-1&&this._emitClose(r);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);s===-1||!this._isClosable(t[s])||(e.preventDefault(),this._emitClose(s))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(f=>f instanceof Element&&f.matches?.("[part~=lc-tabs-close]")))return;let s=this._tabEls(),n=this._indexFromPath(t,s);if(n===-1)return;let r=s[n],o=r.closest("[part~=lc-tabs-item]")??r,i=e.clientX,a=e.clientY,c=null,d=!1,p=f=>{let y=f.clientX-i,w=f.clientY-a;if(!d&&Math.hypot(y,w)<6)return;d||(d=!0,o.setAttribute("dragging","")),o.style.transform=this.vertical?`translateY(${w}px)`:`translateX(${y}px)`;let v=document.elementFromPoint(f.clientX,f.clientY),_=this._tabFromNode(v),m=_&&s.includes(_)?_:null;c&&c!==m&&c.removeAttribute("drag-over"),m&&m!==r&&m.setAttribute("drag-over",""),c=m===r?null:m},g=()=>{if(window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g),o.removeAttribute("dragging"),o.style.transform="",c?.removeAttribute("drag-over"),!d||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===r))return;let f=s.indexOf(c);f!==-1&&f!==n&&this._emitReorder(n,f)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g)},_renderDataTab(e){return l`
      <div
        class="tab-item"
        role="presentation"
        part="lc-tabs-item"
        ?closable=${!!e.closable}
        ?disabled=${!!e.disabled}
      >
        <div
          slot="tab"
          part="lc-tabs-tab"
          data-lc-tab
          ?closable=${!!e.closable}
          ?disabled=${!!e.disabled}
          aria-disabled=${e.disabled?"true":P}
        >
          ${e.icon?l`<lc-icon name=${e.icon} size="sm"></lc-icon>`:P}
          <span class="label">${e.label}</span>
          ${e.badge?l`<span part="lc-tabs-badge" class="badge">${e.badge}</span>`:P}
        </div>
        ${e.closable?l`
            <button
              type="button"
              tabindex="-1"
              part="lc-tabs-close"
              class="close"
              aria-label=${U(Fv,"close",{label:e.label})}
            >
              <lc-icon name="x" size="xs"></lc-icon>
            </button>
          `:P}
      </div>
    `},render(){return l`
        <div
          part="lc-tabs-tab-list"
          role="tablist"
          aria-orientation=${this.vertical?"vertical":"horizontal"}
          @click=${this._onTabListClick}
          @auxclick=${this._onAuxClick}
          @pointerdown=${this._onPointerDown}
        >
          ${this.tabs.length?this.tabs.map(e=>this._renderDataTab(e)):l`<slot name="tab" part="lc-tabs-tab"></slot>`}
        </div>
        <slot name="panel" part="lc-tabs-panel"></slot>

    `}});var xh=I({tag:"lc-tag",props:{variant:u.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:u.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return l`
      <span
        part="lc-tag-container"
        class="tag ${this.outlined?"outlined":""} ${this.rounded?"rounded":""}"
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        <slot name="icon"></slot>
        <span part="lc-tag-label" class="tag-label">
          <slot></slot>
        </span>
        ${this.count!=null?l`<span part="lc-tag-count" class="tag-count">${this.count}</span>`:""}
        ${this.closable?l`
              <button type="button"
                part="lc-tag-close"
                class="tag-close"
                @click=${this.handleClose}
                ?disabled=${this.disabled}
                aria-label=${U("lc-tag","remove")}
              >
                <lc-icon name="x" size="xs"></lc-icon>
              </button>
            `:""}
      </span>
    `}});var $h=({events:e="click",capture:t=!0,defer:s=!0}={})=>is({connected(){let n=Array.isArray(e)?e:[e],r=i=>{i.composedPath().includes(this)||this.onClickOutside?.(i)},o=()=>{if(!(typeof document>"u"))for(let i of n)document.addEventListener(i,r,{capture:t}),this.$own(()=>document.removeEventListener(i,r,{capture:t}))};if(s){let i=setTimeout(o,0);this.$own(()=>clearTimeout(i))}else o()}});var kh=I({mixins:[hs,$h()],tag:"lc-select",style:!0,props:{options:u.array({defaultValue:[]}),multiple:u.boolean(),searchable:u.boolean(),max:0,open:u.boolean({attribute:!1}),search:u.string({attribute:!1,defaultValue:""}),highlightIndex:u.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let n=this._optionOf(s);return n?this._getLabel(n):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let n of this.options){let r=this._getLabel(n).toLowerCase();r.startsWith(e)||r.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(n):r.includes(e)&&s.push(n)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=Zr(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(n=>n!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>l`<input type="hidden" name=${this.name} .value=${String(t)} />`):P},renderTags(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,o=this.selected,i=this._full(),a=this._getFilteredOptions();return l`
      ${n?l`<div class="select-label-row"><lc-label for=${r} text=${n} ?required=${t}></lc-label>${this.max>0?l`<span class="select-count">${U("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(c=>{let d=this._optionOf(c),p=this._getLeading(d);return l`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${g=>{g.stopPropagation(),this._remove(c)}}>${p?l`<span slot="icon" class="select-leading">${p}</span>`:""}${d?this._getLabel(d):c}</lc-tag>`})}
        ${i?"":l`<input
          type="text"
          id=${r}
          .value=${this.search}
          ?disabled=${e}
          placeholder=${s||U("lc-select","add")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${c=>c.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input select-tags-input"
        />`}
        ${this.open&&!i?l`
          <div class="select-dropdown" role="listbox">
            ${a.length===0?l`<div class="select-option select-no-results">${U("lc-select","noResults")}</div>`:a.map((c,d)=>{let p=this._getLeading(c);return l`<div
                  role="option"
                  data-value=${String(this._getValue(c))}
                  aria-selected=${this.isSelected(this._getValue(c))?"true":"false"}
                  class="select-option ${d===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(c))?"selected":""}"
                  @mousedown=${g=>{g.preventDefault(),this._selectOption(c)}}
                  @mouseenter=${()=>{this.highlightIndex=d}}
                >${p?l`<span class="select-leading">${p}</span>`:""}<span class="select-option-label">${this._getLabel(c)}</span>${this.isSelected(this._getValue(c))?l`<lc-icon name="check" size="14" class="select-check"></lc-icon>`:""}</div>`})}
          </div>`:P}
      </div>
      ${this._hiddenValues()}
    `},renderSearchable(){let{disabled:e,required:t,placeholder:s,label:n}=this,r=this.selectId,o=this._getFilteredOptions(),i=this.open?this.search:this._getSelectedLabel();return l`
      ${n?l`<lc-label for=${r} text=${n} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${r}
          .value=${i}
          ?disabled=${e}
          placeholder=${s||U("lc-select","search")}
          autocomplete="off"
          @focus=${this._onSearchFocus}
          @input=${this._onSearchInput}
          @change=${a=>a.stopPropagation()}
          @keydown=${this._onSearchKeydown}
          class="select-search-input"
        />
        <lc-icon name="chevron-down" class="select-arrow select-arrow-toggle"
          @mousedown=${this._toggleDropdown}></lc-icon>
        ${this.open?l`
          <div class="select-dropdown">
            ${o.length===0?l`<div class="select-option select-no-results">${U("lc-select","noResults")}</div>`:o.map((a,c)=>l`
                <div
                  class="select-option ${c===this.highlightIndex?"highlighted":""} ${this.isSelected(this._getValue(a))?"selected":""}"
                  @mousedown=${d=>{d.preventDefault(),this._selectOption(a)}}
                  @mouseenter=${()=>{this.highlightIndex=c}}
                >
                  ${this._getLeading(a)?l`<span class="select-leading">${this._getLeading(a)}</span>`:""}${this._getLabel(a)}
                </div>
              `)}
          </div>
        `:P}
      </div>
      ${this._hiddenValues()}
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:s,placeholder:n,name:r,label:o,options:i}=this,a=this.selectId;return l`
        ${o?l`<lc-label for=${a} text=${o} ?required=${s}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${a}
            name=${r||P}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${s}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${n&&!this.multiple&&!e&&!i.some(c=>String(this._getValue(c))==="")?l`<option value="" disabled selected hidden>
                  ${n}
                </option>`:""}
            ${i.map(c=>l`
                <option
                  value=${c.value??c}
                  ?selected=${this.isSelected(c.value??c)}
                >
                  ${c.label??c}
                </option>
              `)}
          </select>
          <lc-icon name="chevron-down" class="select-arrow"></lc-icon>
        </div>
    `}});var _h=I({mixins:[hs],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:u.number({defaultValue:null}),minlength:u.number({defaultValue:null}),resize:u.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return l`
      ${this.label?l`<lc-label for=${e} text=${this.label} ?required=${this.required}></lc-label>`:""}
      <textarea
        id=${e}
        class="textarea"
        name=${this.name}
        .value=${this.value??""}
        placeholder=${this.placeholder}
        rows=${this.rows}
        maxlength=${this.maxlength??P}
        minlength=${this.minlength??P}
        autocomplete=${this.autocomplete||P}
        autocapitalize=${this.autocapitalize||P}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        @input=${this.handleInput.bind(this)}
        @change=${this.handleChange.bind(this)}
      ></textarea>
    `}});var Uv=["top","bottom","left","right"],Ah=(e,t="center")=>{let[s,n]=String(e??"").split("-"),r=Uv.includes(s)?s:"bottom";return{side:r,align:n==="left"||n==="top"||n==="start"?"start":n==="right"||n==="bottom"||n==="end"?"end":r==="left"||r==="right"?"center":t}},Sh=(e,t,s,n)=>{let r=e+t>s?s-t-n:e;return r<n?n:r},Th=({trigger:e,floating:t,side:s,align:n,offset:r=0,viewport:o,gutter:i=8})=>{let a=(p,g,f)=>n==="center"?p+g/2-f/2:n==="end"?p+g-f:p,c=0,d=0;return s==="top"||s==="bottom"?(c=s==="bottom"?e.bottom+r:e.top-t.height-r,d=a(e.left,e.width,t.width)):(d=s==="right"?e.right+r:e.left-t.width-r,c=a(e.top,e.height,t.height)),{left:Sh(d,t.width,o.width,i),top:Sh(c,t.height,o.height,i)}};var Vv=6,Ih=I({tag:"lc-tooltip",style:!0,props:{_parent:u.object({reactive:!1,defaultValue:null}),_showTimer:u.object({reactive:!1,defaultValue:null}),position:u.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:u.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:s}=Ah(this.position),{top:n,left:r}=Th({trigger:e,floating:this.getBoundingClientRect(),side:t,align:s,offset:Vv,viewport:{width:_t.width,height:_t.height}});this.style.top=`${n}px`,this.style.left=`${r}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),s=()=>this.hide();for(let n of["mouseenter","focusin"])e.addEventListener(n,t);for(let n of["mouseleave","focusout"])e.addEventListener(n,s);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let n of["mouseenter","focusin"])e.removeEventListener(n,t);for(let n of["mouseleave","focusout"])e.removeEventListener(n,s);this._parent=null})}});var Eh=(e,t,s=!1)=>t?s||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var Dh=I({tag:"lc-link",style:!0,props:{content:u.object(),external:u.boolean(),skipRoute:u.boolean(),hideLabel:u.boolean(),disabled:u.boolean(),name:u.string(),alt:u.string(),label:u.string(),type:u.string(),href:u.string(),rel:u.string(),related:u.string(),ref:u.string(),icon:u.string(),iconSize:"md",tooltip:u.string(),tooltipPosition:u.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:u.boolean(),activeMatch:u.string(),exact:u.boolean(),confirmation:u.string(),popovertarget:u.string(),popovertargetaction:u.string(),tabindex:u.string(),ariaLabel:u.string(),ariaPressed:u.string()},_isActive(){return Eh(Je.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(Tl.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Je.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let s=this,n=this.popovertargetaction||"toggle";return n==="toggle"?t.toggle(s):n==="show"?t._open(s):n==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Je.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Je.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=l`
      ${this.icon?l`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?l`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,s=this.tabindex!=null?"-1":P,n=this.ariaLabel||this.alt||this.label||P;if(t)return l`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${n}
          aria-pressed=${this.ariaPressed||P}
          aria-current=${this.active?"true":P}
          aria-disabled=${this.disabled?"true":"false"}
          ?disabled=${this.disabled}
          type=${this.type==="submit"||this.type==="reset"?this.type:"button"}
          tabindex=${s}
        >
          ${e}
        </button>
      `;let r=this._getHref();return l`
      <a
        part="lc-link-anchor"
        href=${this.disabled?P:r||"#"}
        target=${this.external?"_blank":P}
        rel=${this.rel||(this.external?"noopener":P)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${n}
        aria-pressed=${this.ariaPressed||P}
        aria-current=${this.active?"page":P}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${s}
      >
        ${e}
      </a>
    `}});var Oh=I({tag:"lc-button",props:{variant:u.string(),primary:u.boolean(),secondary:u.boolean(),danger:u.boolean(),success:u.boolean(),ghost:u.boolean(),outline:u.boolean(),border:u.boolean(),flat:u.boolean(),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var Ch=[{id:"posts",label:"Posts published",unit:"posts"},{id:"followers",label:"Followers",unit:"followers"},{id:"views",label:"Views",unit:"views"},{id:"er",label:"Engagement rate",unit:"%"}],Mh=[{id:"week",label:"per week"},{id:"month",label:"per month"},{id:"total",label:"total"}],Bv=e=>Ch.find(t=>t.id===e)?.label||e,qv=e=>Mh.find(t=>t.id===e)?.label||e,Ph=I({tag:"insights-goals-view",props:{uri:"",posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),goals:u.array({defaultValue:[],sync:"insights"}),achievements:u.object({defaultValue:{unlocked:{}},sync:"insights"}),theme:u.object({sync:"insights"}),growthState:u.object({sync:"insights"}),progression:u.object({sync:"insights"}),formOpen:!1,formMetric:"posts",formTarget:"3",formPeriod:"week"},async _addGoal(){let e=Number(this.formTarget);!Number.isFinite(e)||e<=0||(await le.addGoal({metric:this.formMetric,target:e,period:this.formPeriod}),this.formOpen=!1)},async _removeGoal(e){await le.removeGoal(e)},_renderLevelHeader(){let e=this.progression;return e?.level?l`
      <lc-card padding="sm" gap="sm">
        <div class="flex items-center gap-3">
          <div class="flex items-center justify-center w-10 h-10 rounded-lg" style="background: color-mix(in srgb, var(--color-primary) 14%, transparent);">
            <lc-icon name=${e.level.icon} size="20" class="text-primary"></lc-icon>
          </div>
          <div class="flex flex-col gap-0.5 flex-1 min-w-0">
            <div class="text-sm font-bold">${e.level.name}</div>
            <div class="text-[11px] text-muted">
              ${e.points} points${e.next?l` · ${e.next.points-e.points} to ${e.next.name}`:" \xB7 top level reached"}
            </div>
          </div>
          ${e.next?l`
            <div class="w-40 max-md:hidden">
              <lc-progress-bar value=${Math.round(e.pctToNext*100)} max="100"></lc-progress-bar>
            </div>
          `:""}
        </div>
      </lc-card>
    `:""},_renderStreak(){let e=this.growthState?.streak;return e?l`
      <lc-card padding="sm" gap="sm">
        <div class="flex items-center gap-3">
          <lc-icon name="flame" size="20" class=${e.current>0?"text-warning":"text-muted"}></lc-icon>
          <div class="flex flex-col gap-0.5 flex-1">
            <div class="text-sm font-bold">${e.current} week${e.current===1?"":"s"} streak</div>
            <div class="text-[11px] text-muted">
              best ${e.best}w · ${e.postedThisWeek?"you posted this week":"post this week to keep it alive"}
            </div>
          </div>
        </div>
      </lc-card>
    `:""},_renderGoals(){let e=this.goals;return l`
      <section class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Goals</h2>
          <lc-button size="xs" variant="ghost" @click=${()=>this.formOpen=!this.formOpen}>
            <lc-icon name="plus" size="12"></lc-icon> New goal
          </lc-button>
        </div>
        ${this.formOpen?l`
          <lc-card padding="sm" gap="sm">
            <div class="flex items-center gap-2 flex-wrap">
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formMetric}
                @change=${t=>this.formMetric=t.target.value}>
                ${Ch.map(t=>l`<option value=${t.id} ?selected=${this.formMetric===t.id}>${t.label}</option>`)}
              </select>
              <input type="number" min="1" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
                .value=${this.formTarget}
                @input=${t=>this.formTarget=t.target.value} />
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formPeriod}
                @change=${t=>this.formPeriod=t.target.value}>
                ${Mh.map(t=>l`<option value=${t.id} ?selected=${this.formPeriod===t.id}>${t.label}</option>`)}
              </select>
              <lc-button size="xs" variant="primary" @click=${()=>this._addGoal()}>Add</lc-button>
            </div>
          </lc-card>
        `:""}
        ${e.length===0&&!this.formOpen?l`
          <lc-card padding="sm">
            <div class="text-xs text-muted">No goals yet. Set a posting cadence or a follower target.</div>
          </lc-card>
        `:""}
        ${e.map(t=>{let s=Tp(t,{posts:this.posts,profiles:this.profiles}),n=t.metric==="er"?`${s.current.toFixed(1)}%`:se(s.current);return l`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold flex-1">${Bv(t.metric)} · ${se(t.target)} ${qv(t.period)}</span>
                <span class="text-xs ${s.pct>=1?"text-success font-semibold":"text-muted"}">${n} / ${se(t.target)}</span>
                <button class="bg-transparent border-none cursor-pointer text-muted hover:text-danger p-0.5" title="Delete goal" @click=${()=>this._removeGoal(t.id)}>
                  <lc-icon name="x" size="12"></lc-icon>
                </button>
              </div>
              <lc-progress-bar value=${Math.round(s.pct*100)} max="100"></lc-progress-bar>
            </lc-card>
          `})}
      </section>
    `},_renderLadders(){let e=this.growthState;return e?.ladders?l`
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Milestones</h2>
        <div class="grid grid-cols-2 gap-3 max-md:grid-cols-1">
          ${e.ladders.map(t=>l`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <lc-icon name=${t.icon} size="13" class="text-primary"></lc-icon>
                <span class="text-xs font-semibold flex-1">${t.label}</span>
                <span class="text-xs text-muted">${se(t.current)}${t.next?` / next ${se(t.next)}`:" \xB7 complete"}</span>
              </div>
              <div class="flex items-center gap-1">
                ${t.rungs.map(s=>l`
                  <div class="flex-1 flex flex-col items-center gap-1" title=${`${t.label} ${s.value.toLocaleString()}`}>
                    <div class="w-full h-1.5 rounded-full" style="background: ${s.achieved?"var(--color-primary)":"var(--color-surface-light)"};"></div>
                    <span class="text-[9px] ${s.achieved?"text-primary font-semibold":"text-muted"}">${se(s.value)}</span>
                  </div>
                `)}
              </div>
            </lc-card>
          `)}
        </div>
      </section>
    `:""},_renderAchievements(){let e=this.growthState,t=this.achievements.unlocked||{};if(!e?.ladders)return"";let s=e.ladders.flatMap(n=>n.rungs.map(r=>({...r,label:`${n.label} \xB7 ${se(r.value)}`,icon:n.icon})));return l`
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Achievements</h2>
        <div class="grid grid-cols-4 gap-2 max-md:grid-cols-2">
          ${s.map(n=>{let r=t[n.id];return l`
              <div class="flex flex-col items-center gap-1 px-2 py-3 rounded border text-center ${r?"":"opacity-35"}"
                style="border-color: ${r?"color-mix(in srgb, var(--color-primary) 40%, transparent)":"var(--border-color)"}; background: var(--color-surface-darker);">
                <lc-icon name=${n.icon} size="18" class=${r?"text-primary":"text-muted"}></lc-icon>
                <span class="text-[10px] font-semibold leading-tight">${n.label}</span>
                <span class="text-[9px] text-muted">${r?new Date(r).toLocaleDateString():"locked"}</span>
              </div>
            `})}
        </div>
      </section>
    `},render(){return l`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[900px] mx-auto px-8 pt-6 pb-16 flex flex-col gap-4">
          <header class="flex flex-col gap-0.5">
            <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Goals</h1>
            <p class="m-0 text-[13px] text-muted">Targets, milestones and the streak that keeps you shipping.</p>
          </header>
          <div class="grid grid-cols-2 gap-3 max-md:grid-cols-1">
            ${this._renderLevelHeader()}
            ${this._renderStreak()}
          </div>
          ${this._renderGoals()}
          ${this._renderLadders()}
          ${this._renderAchievements()}
        </div>
      </div>
    `}});var Wv=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],zt=(e,t="en",s=Date.now())=>{let n=Date.parse(e||"");if(Number.isNaN(n))return"";let r=n-s;try{let o=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[i,a]of Wv)if(Math.abs(r)>=a)return o.format(Math.round(r/a),i);return o.format(0,"second")}catch{return""}};var Pa=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],Hv=e=>{if(!e)return"";let t=Date.now()-new Date(e).getTime();if(!Number.isFinite(t))return"";let s=Math.floor(t/864e5);return s<1?`${Math.max(1,Math.floor(t/36e5))}h ago`:`${s}d ago`},Kv=e=>A.platforms().find(t=>t.id===e)?.icon||"globe",Rh=e=>Object.values(e.publications||{}).some(t=>t.mediaId),Lh=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Nh=I({tag:"insights-journal-view",props:{uri:"",posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),drafts:u.object({defaultValue:{}}),followerDrafts:u.object({defaultValue:{}}),savingAll:!1,canFetchStats:!1,fetchingId:"",statsError:"",insightsPulledAt:u.string({defaultValue:"",sync:"social"}),pulling:!1},connected(){A.importerAvailable("yt-dlp").then(e=>{this.canFetchStats=e}).catch(()=>{})},_openPost(e){N(`social://post/${e.id}`)},_logRows(){return this.posts.filter(t=>t.status==="posted"&&t.postedAt).sort((t,s)=>{let n=qe(t)?0:1,r=qe(s)?0:1;return n!==r?n-r:(s.postedAt||"")<(t.postedAt||"")?-1:1})},_setDraft(e,t,s){let n=this.drafts;this.drafts={...n,[e]:{...n[e]||{},[t]:s}}},_draftHasEdits(e){let t=this.drafts[e];return t&&Object.values(t).some(s=>s!==""&&s!=null)},async _logRow(e){let t=this.drafts[e.id]||{},s=K(e)||{},n={at:new Date().toISOString()};for(let[o]of Pa)n[o]=t[o]!==void 0&&t[o]!==""?Number(t[o])||0:Number(s[o])||0;await A.savePost({...e,metrics:[...e.metrics||[],n]});let r={...this.drafts};delete r[e.id],this.drafts=r},async _logAll(){if(!this.savingAll){this.savingAll=!0;try{let e=this._logRows().filter(t=>this._draftHasEdits(t.id));for(let t of e)await this._logRow(t);e.length&&q.notify({title:"Metrics logged",body:`${e.length} post${e.length===1?"":"s"} updated`,kind:"info"})}finally{this.savingAll=!1}}},async _logFollowers(e){let t=this.followerDrafts[e.id];t===void 0||t===""||(await A.logFollowerCount(e.id,Number(t)),this.followerDrafts={...this.followerDrafts,[e.id]:""},le.refresh())},_postUrl(e){return Object.values(e.postedUrls||{}).find(Boolean)||""},async _fetchRow(e){let t=this._postUrl(e);if(!t)return!1;this.fetchingId=e.id;try{let s=await A.fetchPostStats(t),n=this.drafts,r={...n[e.id]||{}},o=!1;for(let i of["views","likes","comments"])s?.[i]!=null&&(r[i]=String(s[i]),o=!0);return this.drafts={...n,[e.id]:r},o}catch(s){return this.statsError=s?.message||String(s),!1}finally{this.fetchingId=""}},async _pullInstagram(){if(!this.pulling){this.pulling=!0;try{let{posts:e,profiles:t}=await A.pullInsights();await le.refresh(),q.notify({title:"Insights pulled",body:`${Lh(t,"account")} and ${Lh(e,"post")} updated from Instagram.`,kind:"info"})}catch(e){q.notify({title:"Pulling insights failed",body:e instanceof Error?e.message:String(e),kind:"error"})}finally{this.pulling=!1}}},async _fetchAllDue(){this.statsError="";let e=this._logRows().filter(t=>qe(t)&&this._postUrl(t)&&!Rh(t));for(let t of e)await this._fetchRow(t)},_renderProfilesSection(){let e=this.profiles;return e.length?l`
      <lc-card padding="sm" gap="sm">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">Follower counts</div>
        <div class="flex flex-col gap-1.5">
          ${e.map(t=>{let s=ra(t),n=t.followerSnapshots||[];return l`
              <div class="flex items-center gap-2">
                <lc-icon name=${Kv(t.platform)} size="13" class="text-primary flex-shrink-0"></lc-icon>
                <span class="text-xs truncate flex-1">${t.displayName||t.handle}</span>
                ${n.length>1?l`<lc-sparkline .data=${n.map(r=>Number(r.count)||0)} width="60" height="16"></lc-sparkline>`:""}
                <span class="text-xs text-muted w-16 text-right">${s?se(s):"-"}</span>
                <input type="number" min="0"
                  class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[88px] text-right"
                  placeholder="new count"
                  .value=${this.followerDrafts[t.id]??""}
                  @input=${r=>this.followerDrafts={...this.followerDrafts,[t.id]:r.target.value}}
                  @keydown=${r=>{r.key==="Enter"&&this._logFollowers(t)}} />
                <lc-button size="xs" variant="ghost" @click=${()=>this._logFollowers(t)}>Log</lc-button>
              </div>
            `})}
        </div>
      </lc-card>
    `:""},render(){let e=this._logRows(),t=e.some(s=>this._draftHasEdits(s.id));return l`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[1100px] mx-auto px-8 pt-6 pb-16 flex flex-col gap-4">
          <header class="flex items-start justify-between gap-4 flex-wrap">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Log metrics</h1>
              <p class="m-0 text-[13px] text-muted">Snapshot follower counts and post performance: the data behind the dashboard.</p>
            </div>
            <div class="flex items-center gap-2">
              ${this.insightsPulledAt?l`<span class="text-[11px] text-muted">Last pulled ${zt(this.insightsPulledAt)}</span>`:""}
              ${A.hasConnectedProfiles()?l`
                <lc-button size="sm" variant="ghost" ?disabled=${this.pulling} @click=${()=>this._pullInstagram()}>
                  <lc-icon name="instagram" size="13"></lc-icon> ${this.pulling?"Pulling\u2026":"Pull from Instagram"}
                </lc-button>
              `:""}
              ${this.canFetchStats?l`
                <lc-button size="sm" variant="ghost" ?disabled=${!!this.fetchingId} @click=${()=>this._fetchAllDue()}>
                  <lc-icon name="download" size="13"></lc-icon> Fetch due
                </lc-button>
              `:""}
              <lc-button size="sm" variant="primary" ?disabled=${!t||this.savingAll} @click=${()=>this._logAll()}>
                ${this.savingAll?"Saving\u2026":"Save all"}
              </lc-button>
            </div>
          </header>

          ${this._renderProfilesSection()}
          ${this.statsError?l`<div class="text-[11px] text-warning leading-snug">${this.statsError}</div>`:""}

          ${e.length===0?l`
            <lc-empty-state icon="send" description="Nothing posted yet. Mark a post as posted to log metrics."></lc-empty-state>
          `:l`
            <div class="overflow-x-auto">
              <table class="w-full text-xs" style="min-width:760px;">
                <thead>
                  <tr class="text-[10px] text-muted text-left">
                    <th class="font-medium py-1 pr-2">Post</th>
                    <th class="font-medium pr-2">Posted</th>
                    <th class="font-medium pr-2">Trend</th>
                    ${Pa.map(([,s])=>l`<th class="font-medium text-right pr-1">${s}</th>`)}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${e.map(s=>{let n=qe(s),r=K(s)||{},o=this.drafts[s.id]||{},i=s.metrics||[];return l`
                      <tr class="border-t border-dim align-middle">
                        <td class="py-1.5 pr-2 max-w-[220px]">
                          <div class="flex items-center gap-1.5">
                            ${n?l`<span class="w-1.5 h-1.5 rounded-full bg-warning flex-shrink-0" title="Snapshot due (${n})"></span>`:""}
                            <a class="truncate text-default hover:text-primary cursor-pointer" @click=${()=>this._openPost(s)}>
                              ${s.title||"Untitled"}
                            </a>
                            ${n?l`<lc-tag size="sm" variant="warning">${n}</lc-tag>`:""}
                          </div>
                        </td>
                        <td class="pr-2 text-muted whitespace-nowrap">${Hv(s.postedAt)}</td>
                        <td class="pr-2">
                          ${i.length>1?l`<lc-sparkline .data=${i.map(a=>Number(a.views)||0)} width="60" height="18"></lc-sparkline>`:l`<span class="text-[10px] text-muted">${i.length?se(r.views):"-"}</span>`}
                        </td>
                        ${Pa.map(([a])=>l`
                          <td class="text-right pr-1">
                            <input type="number" min="0"
                              class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[64px] text-right"
                              placeholder=${String(r[a]??0)}
                              .value=${o[a]??""}
                              @input=${c=>this._setDraft(s.id,a,c.target.value)} />
                          </td>
                        `)}
                        <td class="pl-1 whitespace-nowrap">
                          ${Rh(s)?l`
                            <lc-tag size="sm" variant="info" class="align-middle mr-1" title="Pulled from Instagram">auto</lc-tag>
                          `:this.canFetchStats&&this._postUrl(s)?l`
                            <button class="text-muted hover:text-primary align-middle mr-1 bg-transparent border-none cursor-pointer" title="Fetch views/likes/comments"
                              ?disabled=${!!this.fetchingId}
                              @click=${()=>{this.statsError="",this._fetchRow(s)}}>
                              <lc-icon name=${this.fetchingId===s.id?"loader":"download"} size="13"></lc-icon>
                            </button>
                          `:""}
                          <lc-button size="xs" variant="ghost" ?disabled=${!this._draftHasEdits(s.id)}
                            @click=${()=>this._logRow(s)}>Log</lc-button>
                        </td>
                      </tr>
                    `})}
                </tbody>
              </table>
            </div>
          `}
        </div>
      </div>
    `}});var Ra=5,Yv=/\.(png|jpe?g|webp|gif|avif)$/i,Gv={video:"Reel",carousel:"Carousel",image:"Image"},es=e=>Math.round(e).toLocaleString("en-US"),La=e=>e.coverUri||e.assets.find(t=>Yv.test(t))||"",Qv=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";let s=t.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),n=t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return`${s} ${n}`},Jv=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),jh=I({tag:"insights-results-view",style:!0,props:{uri:"",scope:u.string({defaultValue:"all",sync:"social"}),posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),accountDays:u.object({defaultValue:{},sync:"insights"}),period:u.string({defaultValue:"30",sync:"insights"}),_all:!1,_thumbs:u.object({defaultValue:{}})},connected(){return this._loadThumbs()},updated({changedProps:e}){if(e.has("posts"))return this._loadThumbs()},async _loadThumbs(){let e=this.posts.filter(n=>!(n.id in this._thumbs)&&(La(n)||n.remoteMedia?.thumbnailUrl));if(!e.length)return;let t=await At(e.map(La).filter(Boolean)),s={...this._thumbs};for(let n of e)s[n.id]=t[La(n)]||n.remoteMedia?.thumbnailUrl||"";this._thumbs=s},_renderStats(e){let t=e.days,s=r=>r?`vs previous ${t} days`:`last ${t} days`,n=(r,o,i,a,c,d="")=>l`
      <lc-card class="rv-stat" padding="md" gap="sm" data-stat=${r}>
        <lc-stat title=${o} value=${i} delta=${a?.delta??""} trend=${a?.trend??"flat"} desc=${s(a)}></lc-stat>
        <lc-sparkline class="rv-spark" .data=${c} width="220" height="36" show-area></lc-sparkline>
        ${d}
      </lc-card>
    `;return l`
      <lc-grid class="rv-stats" min-column-width="200px" gap="md">
        ${n("followers","Followers",e.followers.known?es(e.followers.value):"0",e.followers.known?e.followers.change:null,e.followers.series,e.followers.known?"":l`<span class="rv-muted">No follower counts yet.</span>`)}
        ${n("reach","Reach",es(e.reach.value),e.reach.change,e.reach.series,l`<span class="rv-muted">${se(e.reach.views)} views</span>`)}
        ${n("engagement","Engagement",vt(e.engagement.value),e.engagement.change,e.engagement.series)}
        ${n("saves","Saves",es(e.saves.value),e.saves.change,e.saves.series)}
      </lc-grid>
    `},_renderFollowers(e){let t=e.at(-1)?.value??0,s=e.at(-2)?.value??t,n=t-s,r=`${n>0?"+":n<0?"-":""}${Math.abs(n).toLocaleString("en-US")} followers`;return l`
      <lc-card class="rv-followers" icon="users" heading="Followers" padding="md">
        <span slot="actions" class="rv-muted">${e.length} months</span>
        ${e.length?l`<lc-bar-chart .data=${e} height="180" show-axis .currentIndex=${e.length-1} callout=${r}></lc-bar-chart>`:l`<lc-empty-state size="sm" icon="users" description="Pull insights or connect an account to track followers."></lc-empty-state>`}
      </lc-card>
    `},_renderWorks(e){let t=Math.max(...e.map(s=>s.ratio),1);return l`
      <lc-card class="rv-works" icon="sparkles" heading="What works" padding="md">
        <span slot="actions" class="rv-muted">Views vs your average</span>
        ${e.length?e.map(s=>l`
              <div class="rv-work" data-work=${s.label}>
                <span class="rv-work-label" title=${`${s.n} posts`}>${s.label}</span>
                <lc-progress-bar class="rv-work-bar" size="sm" .value=${s.ratio} .max=${t} variant=${s.ratio>=1?"success":"default"}></lc-progress-bar>
                <span class="rv-work-value" ?data-up=${s.ratio>=1}>${ma(s.ratio)}</span>
              </div>
            `):l`<lc-empty-state size="sm" icon="sparkles" description="Posts with numbers show what works here."></lc-empty-state>`}
      </lc-card>
    `},_renderPosts(e){let t=this.scope==="all"&&this.profiles.length>1,s=this._all?e:e.slice(0,Ra),n=new Map(s.map(a=>[a.post.id,a.post])),r=a=>{let c=this.profiles.find(d=>a.profileIds.includes(d.id));return t&&c?l`<lc-badge soft dot size="xs">@${Jv(c)}</lc-badge>`:""},o=[{name:"Post",render:(a,c)=>{let d=n.get(String(c.id));if(!d)return"";let p=this._thumbs[d.id];return l`
            <span class="rv-post">
              <span class="rv-thumb">${p?l`<img src=${p} alt="" />`:l`<lc-icon name="image" size="14"></lc-icon>`}</span>
              <span class="rv-post-text">
                <span class="rv-post-title">${d.title||"Untitled"}</span>
                <span class="rv-post-meta">${r(d)} ${Gv[rn(d)]||"Post"}, ${Qv(d.postedAt)}</span>
              </span>
            </span>
          `}},{name:"Reach",align:"right"},{name:"Views",align:"right"},{name:"Likes",align:"right"},{name:"Saves",align:"right"},{name:"vs avg",align:"right",render:(a,c)=>l`<span class="rv-ratio" ?data-up=${!!c.up}>${a}</span>`}],i=s.map(a=>({id:a.post.id,Reach:es(a.reach),Views:es(a.views),Likes:es(a.likes),Saves:es(a.saves),"vs avg":ma(a.vsAvg),up:a.vsAvg>=1}));return l`
      <lc-card class="rv-posts" icon="send" heading="Posts" padding="none">
        ${e.length>Ra?l`<lc-button slot="actions" size="xs" ghost data-all @click=${()=>{this._all=!this._all}}>
              ${this._all?`Top ${Ra}`:`All ${e.length} posts`}
            </lc-button>`:""}
        ${e.length?l`<lc-table .columns=${o} .rows=${i}
              .selectRow=${a=>N(`social://post/${String(a.id)}`)}></lc-table>`:l`<lc-empty-state size="sm" icon="send" description="No measured posts in this period."></lc-empty-state>`}
      </lc-card>
    `},render(){let e=le.results();return l`
      <div class="rv-inner">
        ${this._renderStats(e.stats)}
        <div class="rv-row">
          ${this._renderFollowers(e.months)}
          ${this._renderWorks(e.works)}
        </div>
        ${this._renderPosts(e.posts)}
      </div>
    `}});var Xv={worked:"",didNot:"",change:""},zh={now:{label:"Now",variant:"info"},done:{label:"Done",variant:"success"},skipped:{label:"Skipped",variant:"default"}},Zv={worked:"The posts, times and hooks that pulled their weight, and why.",didNot:"What missed, and what it cost.",change:"One thing to do differently next week."},ex=e=>e instanceof Error?e.message:String(e),Fh=I({tag:"insights-reviews-view",style:!0,props:{uri:"",scope:u.string({defaultValue:"all",sync:"social"}),posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),accountDays:u.object({defaultValue:{},sync:"insights"}),reviews:u.array({defaultValue:[],sync:"insights"}),selectedWeek:u.string({defaultValue:"",sync:"insights"}),_drafts:u.object({defaultValue:null}),_busy:""},willUpdate({changedProps:e}){e.has("selectedWeek")&&(this._drafts=null)},_selected(){return this.selectedWeek||le.currentWeek()},_values(e){return this._drafts??e?.sections??Xv},_edit(e,t,s){this._drafts={...this._values(e),[t]:s}},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return q.message(ex(s),{kind:"error"}),null}finally{this._busy=""}},async _save(e,t){let s=this._values(t);await this._run("save",()=>le.saveReview(e,s))&&(this._drafts=null,q.message("Review saved.",{kind:"info"}))},_promote(e){let t=e.hookPost;return t?this._run("promote",()=>W.saveHookToLibrary(t,{views:se(e.bestReach)})):null},_renderWeeks(e,t){return l`
      <lc-card class="rvw-weeks" icon="calendar" heading="Weeks" padding="none">
        ${e.map(s=>l`
          <lc-list-row flat class="rvw-week" data-week=${s.start} ?selected=${s.start===t}
            label=${s.state==="now"?`Week ${s.number}, ${Os(s.start)}`:`Week ${s.number}`}
            hint=${Rp(s)}
            @click=${()=>le.selectWeek(s.start)}>
            <lc-badge slot="trailing" soft size="sm" variant=${zh[s.state].variant} data-state=${s.state}>${zh[s.state].label}</lc-badge>
          </lc-list-row>
        `)}
      </lc-card>
    `},_renderDonut(e){let t=Math.max(0,e.target-e.posted),s=e.posted||t?[{label:"Posted",value:e.posted,color:"var(--color-primary)"},{label:"To go",value:t,color:"var(--color-surface-darker, var(--color-surface-dark))"}]:[{label:"To go",value:1,color:"var(--color-surface-darker, var(--color-surface-dark))"}];return l`
      <lc-pie-chart class="rvw-donut" donut .size=${104} .donutWidth=${12} .showLegend=${!1} .data=${s}
        center-label=${e.target?`${e.posted}/${e.target}`:String(e.posted)} center-sub="posts"></lc-pie-chart>
    `},_renderStrip(e){let t=e.followers;return l`
      <lc-grid class="rvw-strip" min-column-width="120px" gap="sm">
        <lc-stat size="sm" data-stat="followers" value=${`${t>0?"+":t<0?"-":""}${Math.abs(t).toLocaleString("en-US")}`} desc="followers"></lc-stat>
        <lc-stat size="sm" data-stat="reach" value=${e.reach.toLocaleString("en-US")} delta=${e.reachChange?.delta??""} trend=${e.reachChange?.trend??"flat"} desc="reach"></lc-stat>
        <lc-stat size="sm" data-stat="best" value=${e.bestReach.toLocaleString("en-US")} desc="best post reach"></lc-stat>
        ${e.editions==null?"":l`<lc-stat size="sm" data-stat="editions" value=${String(e.editions)} desc="series editions"></lc-stat>`}
      </lc-grid>
    `},_renderCard(e,t){let s=this._values(t),n=!!this._busy;return l`
      <lc-card class="rvw-card" padding="lg" gap="lg" data-review=${e.start}>
        <div class="rvw-head">
          <span class="rvw-number">${e.number}</span>
          <div class="rvw-titles">
            <span class="rvw-title">Week ${e.number}</span>
            <span class="rvw-sub">${e.range}, ${e.accounts}</span>
          </div>
          ${this._renderDonut(e)}
        </div>
        ${this._renderStrip(e)}
        ${Ds.map(({key:r,heading:o})=>l`
          <div class="rvw-field" data-section=${r}>
            <span class="rvw-label">${o}</span>
            <lc-textarea rows="3" fullWidth resize="vertical" placeholder=${Zv[r]} .value=${s[r]}
              @input=${i=>this._edit(t,r,i.detail.value)}></lc-textarea>
          </div>
        `)}
        <div class="rvw-actions">
          <lc-button size="sm" primary data-save ?disabled=${n} @click=${()=>this._save(e.start,t)}>Save the review</lc-button>
          <lc-button size="sm" ghost data-promote ?disabled=${n||!e.hookPost}
            title=${e.hookPost?`From ${e.hookPost.title||"the best post"}`:"No post of this week has a hook"}
            @click=${()=>this._promote(e)}>Promote the hook to the library</lc-button>
        </div>
      </lc-card>
    `},render(){let e=this._selected(),t=Pp(this.reviews,le.currentWeek()),s=this.reviews.find(n=>n.week===e)??null;return l`
      <div class="rvw-inner">
        ${this._renderWeeks(t,e)}
        ${this._renderCard(le.weekSummary(e),s)}
      </div>
    `}});var tx=/^[a-z][a-z\d+.-]*:/i,sx=(e,t)=>{let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString(t,{dateStyle:"medium",timeStyle:"short"})}catch{return s.toISOString()}},Uh=I({tag:"lc-comment",style:!0,props:{author:"",avatar:"",at:"",body:"",concealed:!1,href:"",actions:u.function({defaultValue:null})},render(){let e=typeof document>"u"?"en":document.documentElement.lang||"en",t=zt(this.at,e);return l`
      <lc-avatar class="comment-avatar" part="lc-comment-avatar" size="sm" src=${this.avatar} name=${this.author}></lc-avatar>
      <div class="comment-main" part="lc-comment-main">
        <div class="comment-header" part="lc-comment-header">
          ${this.href?l`<lc-link
                class="comment-author"
                part="lc-comment-author"
                href=${this.href}
                label=${this.author}
                ?external=${tx.test(this.href)}
              ></lc-link>`:l`<span class="comment-author" part="lc-comment-author">${this.author}</span>`}
          ${t?l`<time class="comment-time" part="lc-comment-time" datetime=${this.at} title=${sx(this.at,e)}>${t}</time>`:""}
          ${this.concealed?l`<lc-badge class="comment-hidden" part="lc-comment-hidden" size="xs">${U("lc-comment","hidden")}</lc-badge>`:""}
        </div>
        ${this.body?l`<p class="comment-body" part="lc-comment-body">${this.body}</p>`:""}
        ${this.actions?l`<div class="comment-actions" part="lc-comment-actions">${this.actions()}</div>`:""}
      </div>
    `}});var ze="lc-pagination",Vh=I({tag:"lc-pagination",props:{current:1,total:1,siblings:1,showFirst:!0,showLast:!0,showPrevNext:!0,size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:u.string({defaultValue:"default",enum:["default","simple","loadmore","pager"]}),previousLink:u.object({attribute:!1,defaultValue:null}),nextLink:u.object({attribute:!1,defaultValue:null}),loadmoreText:"",hasMore:!0,hrefFor:u.function()},style:!0,goToPage(e){e<1||e>this.total||e===this.current||(this.current=e,this.$emit("change",{page:this.current}))},next(){this.goToPage(this.current+1)},prev(){this.goToPage(this.current-1)},_loadMore(){this.$emit("loadmore")},_getPageNumbers(){let e=[],t=Math.max(1,this.current-this.siblings),s=Math.min(this.total,this.current+this.siblings);this.showFirst&&t>1&&(e.push(1),t>2&&e.push("..."));for(let n=t;n<=s;n++)e.push(n);return this.showLast&&s<this.total&&(s<this.total-1&&e.push("..."),e.push(this.total)),e},_ctrl(e,{cls:t="",label:s,content:n,disabled:r=!1}){let o=e===this.current,i=`pagination-button ${t} ${o?"active":""} ${r?"disabled":""}`.replace(/\s+/g," ").trim();return this.hrefFor?r?l`<span class=${i} aria-label=${s} aria-disabled="true">${n}</span>`:l`<lc-link class=${i} href=${this.hrefFor(e)} aria-label=${s} aria-current=${o?"page":P}>${n}</lc-link>`:l`<button type="button" class=${i} ?disabled=${r} @click=${()=>this.goToPage(e)} aria-label=${s} aria-current=${o?"page":"false"}>${n}</button>`},renderDefault(){let e=this._getPageNumbers(),t=this.current>1,s=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${U(ze,"nav")}>
        <ul class="pagination-list">
          ${this.showPrevNext?l`<li>${this._ctrl(this.current-1,{cls:"prev",label:U(ze,"prevPage"),disabled:!t,content:l`<lc-icon name="chevron-left" size="14"></lc-icon>`})}</li>`:P}

          ${e.map(n=>n==="..."?l`<li><span class="pagination-ellipsis">&hellip;</span></li>`:l`<li>${this._ctrl(n,{label:U(ze,"page",{page:n}),content:n})}</li>`)}

          ${this.showPrevNext?l`<li>${this._ctrl(this.current+1,{cls:"next",label:U(ze,"nextPage"),disabled:!s,content:l`<lc-icon name="chevron-right" size="14"></lc-icon>`})}</li>`:P}
        </ul>
      </nav>
    `},renderSimple(){let e=this.current>1,t=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${U(ze,"nav")}>
        <div class="pagination-simple">
          ${this._ctrl(this.current-1,{cls:"prev",label:U(ze,"prevPage"),disabled:!e,content:l`<lc-icon name="chevron-left" size="14"></lc-icon><span>${U(ze,"prev")}</span>`})}
          <span class="pagination-info">${U(ze,"pageOf",{current:this.current,total:this.total})}</span>
          ${this._ctrl(this.current+1,{cls:"next",label:U(ze,"nextPage"),disabled:!t,content:l`<span>${U(ze,"next")}</span><lc-icon name="chevron-right" size="14"></lc-icon>`})}
        </div>
      </nav>
    `},renderLoadmore(){return l`
      <div class="pagination-loadmore">
        <button type="button"
          class="pagination-button loadmore"
          ?disabled=${!this.hasMore}
          @click=${this._loadMore}
        >
          ${this.loadmoreText||U(ze,"loadMore")}
        </button>
      </div>
    `},_pagerLink(e,t){let s=t==="previous"?"chevron-left":"chevron-right",n=U(ze,t==="previous"?"prevPage":"nextPage");return e?l`
      <lc-link class="pagination-pager-link ${t}" href=${e.href} aria-label=${`${n}: ${e.label}`}>
        ${t==="previous"?l`<lc-icon name=${s} size="16"></lc-icon>`:P}
        <span class="pagination-pager-text">
          <span class="pagination-pager-hint">${e.hint||n}</span>
          <span class="pagination-pager-label">${e.label}</span>
        </span>
        ${t==="next"?l`<lc-icon name=${s} size="16"></lc-icon>`:P}
      </lc-link>
    `:l`<span class="pagination-pager-link ${t}" aria-disabled="true"></span>`},renderPager(){return l`
      <nav class="pagination pagination-pager" role="navigation" aria-label=${U(ze,"nav")}>
        ${this._pagerLink(this.previousLink,"previous")}
        ${this._pagerLink(this.nextLink,"next")}
      </nav>
    `},render(){return this.variant==="pager"?this.renderPager():this.variant==="simple"?this.renderSimple():this.variant==="loadmore"?this.renderLoadmore():this.renderDefault()}});var kn="MODEL:GET",_n="MODEL:QUERY",eo="MODEL:COUNT",to="MODEL:EXISTS",so="MODEL:FACETS",no="MODEL:ADD",ro="MODEL:ADD_MANY",Sn="MODEL:EDIT",oo="MODEL:REMOVE",io="MODEL:REMOVE_MANY";var nx=[];var Bh=e=>{let t=e.opts;for(let s of[...nx])t=s({...e,opts:t})??t;return t};var rx="abcdefghijklmnopqrstuvwxyz0123456789",qh=()=>{let e="";for(let t=0;t<15;t++)e+=rx[Math.floor(Math.random()*36)];return e},Wh=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},Hh=Wh,Kh=qh,Na=(e={})=>{Hh=e.request??Wh,Kh=e.makeId??qh},ja=()=>Hh,za=()=>Kh();var Le=e=>{let t={};for(let[s,n]of e)t[s]=n;return t},ao=(e,t)=>{let s=new Map;return Ln(e,(n,r)=>{r.relationship&&s.set(n,r)}),s.size===0?t:Le(Object.entries(t).flatMap(([n,r])=>{let o=s.get(n);return o===void 0?[[n,r]]:o.belongs?r===void 0?[[n,r]]:[[n,o.relationship==="belongs_many"&&Array.isArray(r)?r.map(St):St(r)]]:[]}))},ox=(e,t)=>{let s=[];return Ln(e,(n,r)=>{if(t[n]!==void 0||r.defaultValue===void 0||r.relationship&&!r.belongs)return;let o=r.defaultValue;s.push([n,typeof o=="function"?o():o&&typeof o=="object"?structuredClone(o):o])}),s.length===0?t:Le([...Object.entries(t),...s])},Yh=(e,t)=>{let s=new Set;return Ln(e,(n,r)=>{r.immutable&&n!=="id"&&s.add(n)}),s.size===0?t:Le(Object.entries(t).filter(([n])=>!s.has(n)))},ix=e=>(e?Rn(e,"id"):void 0)?.$type==="number",Gh=(e,t,s=null)=>t.id!==void 0&&t.id!==null?t:s!==null?Le([...Object.entries(t),["id",s()]]):ix(e)?t:Le([...Object.entries(t),["id",za()]]),Qh=(e,t,s)=>{let n=t in e?e[t]:void 0,r=ox(n,ao(n,s)),{valid:o,errors:i}=jn(e,t,r,{operation:"add"});if(!o)throw new Nn(t,i);return r},Jh=(e,t,s,n,r)=>{let o=t in e?e[t]:void 0,i=ao(o,Le([...Object.entries(s),...Object.entries(n),["id",r]])),{valid:a,errors:c}=jn(e,t,i,{operation:"edit"});if(!a)throw new Nn(t,c);return i};var Xh=null;var ax=e=>typeof e=="string"&&e.startsWith("data:"),lx=e=>{let[t="",s=""]=e.split(","),n=t.match(/:(.*?);/)?.[1]||"application/octet-stream",r=atob(s),o=new Uint8Array(r.length);for(let i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return new Blob([o],{type:n})},Zh=async(e,t,s)=>{let n=ax(t)?lx(t):t;return n instanceof Blob?(await e.upload(n,s)).url:t},cx=(e,t,s)=>new Promise((n,r)=>{let o=[...t],i=t.length;i===0&&n(o),t.forEach((a,c)=>{Zh(e,a,s).then(d=>{o[c]=d,i-=1,i===0&&n(o)},r)})}),Fa=async(e,t,s)=>{if(!Xh||!e)return s;let n=Xh,r=[];for(let o of Object.keys(e)){if(o.startsWith("$"))continue;let i=Rn(e,o).fieldType,a=s[o];i==="file"?r.push([o,await Zh(n,a,{field:o,model:t})]):i==="files"&&Array.isArray(a)&&r.push([o,await cx(n,a,{field:o,model:t})])}return Le([...Object.entries(s),...r])};var lo=new Map,ef=!1,dx=e=>{let t=lo.get(e.model);if(t){for(let{match:s,cb:n}of[...t])if(e.action==="remove"||e.action==="sync"||s(e.row))try{n(e)}catch(r){Ks.emit({type:"change_callback_failed",model:e.model,error:r})}}},ux=()=>{ef||(ef=!0,Hs.on(dx))},co=(e,t,s)=>{ux();let n={match:Ll(t),cb:s},r=lo.get(e);return r||lo.set(e,r=new Set),r.add(n),()=>{r.delete(n),r.size===0&&lo.delete(e)}};var tf=Symbol.for("lightstart.model.api"),Ua=e=>(typeof e=="object"||typeof e=="function")&&e!==null&&Reflect.get(e,tf)===!0,px=e=>typeof e=="string"||typeof e=="number",An=(e,t)=>t?{...e,opts:t}:e,sf=(e,t)=>{let s=(o,i)=>ja()(o,e,i),n=o=>Bh({model:e,schema:t(),opts:o});return{[tf]:!0,name:e,get schema(){return t()},get(o,i){return px(o)?s(kn,{id:o,opts:n(i??{})}):s(kn,{opts:n(o??{})})},async getAll(o){let a=o?Object.fromEntries(Object.entries(o)):{};return a.total=!1,(await s(_n,{opts:n(a)})).rows},query(o){return s(_n,{opts:n(o??{})})},count(o){return s(eo,{opts:n(o??{})})},exists(o){return s(to,{where:o??{}})},facets(o,i){return s(so,{fields:o,opts:i??{}})},add:(o,i)=>s(no,An({row:o},i)),addMany:(o,i)=>s(ro,An({rows:o},i)),edit(o,i,a){let c=p=>s(Sn,An({id:p,patch:i??{}},a));if(typeof o=="string"||typeof o=="number")return c(o);let d=o;return s(Sn,An({id:d.id,patch:{...d}},i))},remove:(o,i)=>s(oo,An({id:o},i)),removeAll:(o={})=>s(io,{where:o})}};var mx=(e,t)=>{let s=e.schema?.[t]?.targetModel;return Array.isArray(s)?s:typeof s=="string"&&s!=="*"?[s]:[]},hx=e=>{let t={};for(let[s,n]of Object.entries(e))t[s]=n;return t},fx=(e,t,{name:s,eager:n,ready:r})=>{let o=0,i=!1,a=!1,c=!1,d=()=>{if(!i){a=!0;return}c||(c=!0,queueMicrotask(()=>{c=!1,p.refresh().catch(()=>{})}))},p=xe(async()=>{a=!1;let g=await e.query(t);return o=g.total,i=!0,a&&queueMicrotask(d),g.rows},{name:`query:${s}`,eager:n,ready:r});p.own(co(e.name,void 0,d));for(let g of t.includes??[])for(let f of mx(e,g))p.own(co(f,void 0,d));return{name:p.name,value:p.value,pending:p.pending,error:p.error,ensure:()=>p.ensure(),refresh:()=>p.refresh(),invalidate:()=>p.invalidate(),mutate:g=>p.mutate(g),peek:()=>p.peek(),subscribe:g=>p.subscribe(g),own:g=>p.own(g),dispose:()=>p.dispose(),get total(){return o}}},nf=(e,t={})=>{let{name:s=e.name,eager:n=!0,ready:r,...o}=t;return fx(e,hx(o),{name:s,eager:n,ready:r})};var uo="lc-data-table",rf=I({tag:"lc-data-table",style:!0,props:{columns:u.array({defaultValue:[]}),rows:u.array({defaultValue:[]}),query:u.object({attribute:!1,defaultValue:null}),pageSize:25,pageSizes:u.array({defaultValue:[25,50,100]}),page:1,sortBy:"",sortDir:u.string({defaultValue:"asc",enum:["asc","desc"]}),sortable:!0,selectRow:u.function(),isSelected:u.function(),emptyMessage:"",compact:!1,_queryKey:u.string({reactive:!1,defaultValue:""}),_resource:u.object({reactive:!1,defaultValue:null}),_queryOffs:u.array({reactive:!1,defaultValue:[]})},events:{"page-change":u.object({page:u.number(),pageSize:u.number()}),sort:u.object({sortBy:u.string(),sortDir:u.string()})},connected(){this._syncQuery(),this.$own(()=>this._disposeQuery())},willUpdate({changedProps:e}){let t=e.get("rows"),s=e.has("rows")&&t!==void 0&&t.length!==this.rows.length,n=["sortBy","sortDir","pageSize"].some(o=>e.has(o)&&e.get(o)!==void 0),r=e.has("query")&&e.get("query")!==void 0&&JSON.stringify(e.get("query"))!==JSON.stringify(this.query);(s||n||r)&&(this.page=1),this._syncQuery()},_syncQuery(){let e=this.query;if(!e?.model){this._resource!==null&&(this._disposeQuery(),this._queryKey="");return}let t=typeof e.model=="string"?sf(e.model,()=>{}):e.model;if(!Ua(t))return;let s=JSON.stringify([t.name,e.where??null,e.includes??null,this.page,this.pageSize,this.sortBy,this.sortDir]);if(s===this._queryKey&&this._resource!==null)return;this._queryKey=s,this._disposeQuery();let n=nf(t,{where:e.where,includes:e.includes,order:this.sortBy?this.sortDir==="desc"?`-${this.sortBy}`:this.sortBy:void 0,limit:this.pageSize,offset:(this.page-1)*this.pageSize}),r=()=>this.$requestUpdate();this._resource=n,this._queryOffs=[n.value.subscribe(r),n.pending.subscribe(r),n.error.subscribe(r)],n.ensure().catch(()=>{})},_disposeQuery(){let e=this._queryOffs;this._queryOffs=[];for(let s of e)s();let t=this._resource;this._resource=null,t?.dispose()},_count(){if(this.query?.model){let e=this._resource;return e!==null?e.total:0}return this.rows.length},_queryRows(){let e=this._resource,t=e!==null?e.value.value:void 0;return Array.isArray(t)?t:[]},_emptyMessage(){let e=this._resource;return e===null?this.emptyMessage:e.error.value?U(uo,"failed"):e.pending.value&&this._queryRows().length===0?U(uo,"loading"):this.emptyMessage},_go(e){let t=Xr(e,this._count(),this.pageSize);t!==this.page&&(this.page=t,this.$emit("page-change",{page:t,pageSize:this.pageSize}))},_resize(e){!(e>0)||e===this.pageSize||(this.pageSize=e,this.$emit("page-change",{page:1,pageSize:e}))},_sort(e){e.stopPropagation(),this.sortBy=e.detail.sortBy,this.sortDir=e.detail.sortDir,this.$emit("sort",{sortBy:this.sortBy,sortDir:this.sortDir})},_renderFooter(){let e=this._count();if(!e)return"";let t=Ma(e,this.pageSize),s=Xr(this.page,e,this.pageSize),n=this.pageSizes.filter(r=>r>0);return l`
      <div class="lc-data-table-footer" data-range>
        <span class="lc-data-table-range">${U(uo,"range",gh(s,this.pageSize,e))}</span>
        ${n.length>1&&e>Math.min(...n)?l`
          <label class="lc-data-table-size">
            <span>${U(uo,"perPage")}</span>
            <lc-select size="sm" data-page-size .value=${String(this.pageSize)} .options=${n.map(r=>({value:String(r),label:String(r)}))}
              @change=${r=>this._resize(Number(r.detail.value))}></lc-select>
          </label>
        `:""}
        ${t>1?l`<lc-pagination size="sm" .current=${s} .total=${t} @change=${r=>this._go(r.detail.page)}></lc-pagination>`:""}
      </div>
    `},render(){let e=r=>this._sort(r),t=!!this.query?.model,s=Xr(this.page,this._count(),this.pageSize),n=t?this._queryRows():fh(hh(this.rows,this.columns,this.sortBy,this.sortDir),s,this.pageSize);return l`
      <lc-table
        .columns=${this.columns}
        .rows=${n}
        .selectRow=${this.selectRow}
        .isSelected=${this.isSelected}
        ?sortable=${this.sortable}
        .sortBy=${this.sortBy}
        .sortDir=${this.sortDir}
        .emptyMessage=${this._emptyMessage()}
        ?compact=${this.compact}
        @sort=${e}
      ></lc-table>
      ${this._renderFooter()}
    `}});var gx=400,bx=[{value:"",label:"Not decided"},{value:"reel",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],yx=[{value:"captured",label:"Captured"},{value:"scripted",label:"Scripted"},{value:"filming",label:"Filming"},{value:"studio",label:"In the studio"},{value:"done",label:"Done"}],of=I({tag:"planning-idea-editor",style:!0,props:{id:"",idea:u.object({attribute:!1,defaultValue:null}),niches:u.array({attribute:!1,defaultValue:[]}),missing:!1,busy:!1,_current:u.object({reactive:!1,defaultValue:null}),_dirty:u.boolean({reactive:!1,defaultValue:!1}),_timer:u.number({reactive:!1,defaultValue:0})},connected(){return this.$own(A.$state.subscribe("profiles",()=>this.$requestUpdate())),this.$own(()=>{this.flush()}),Promise.all([this._load(),W.getPositioning().then(e=>{this.niches=e?.niches??[]}).catch(()=>{})])},willUpdate({changedProps:e}){if(e.has("id")&&this.id!==this.idea?.id)return this._load()},async _load(){await this.flush();let e=this.id?await X.getIdea(this.id):null;this._current=e,this.idea=e,this.missing=!e},_fields(){let e=this.idea,t=[...new Set([...this.niches,e?.topic||""].filter(Boolean))],s=A.profiles;return[{name:"title",label:"Title",type:"text",required:!0},{name:"hook",label:"Hook",type:"text",placeholder:"The first line they hear"},{name:"topic",label:"Topic",type:"select",options:[{value:"",label:"No topic"},...t.map(n=>({value:n,label:n}))]},{name:"accountId",label:"Account",type:"select",options:[{value:"",label:"Any account"},...s.map(n=>({value:n.id,label:`@${String(n.handle||n.displayName||"").replace(/^@+/,"")}`}))]},{name:"format",label:"Format",type:"select",options:bx},{name:"stage",label:"Stage",type:"select",options:yx},{name:"shotList",label:"Shot list",type:"array",addLabel:"Add a shot",emptyLabel:"No shots listed yet.",itemFields:[{name:"text",label:"Shot",type:"text"},{name:"done",label:"Done",type:"checkbox"}]},{name:"body",label:"Script",type:"textarea",rows:10,placeholder:"What you say, beat by beat"}]},edit(e,t){this._current&&(this._current={...this._current,[e]:t},this._dirty=!0,clearTimeout(this._timer),this._timer=window.setTimeout(()=>this.flush(),gx))},async flush(){clearTimeout(this._timer);let e=this._current;return!e||!this._dirty?e:(this._dirty=!1,X.saveIdea(e))},async _run(e){let t=this.idea;if(!t||this.busy)return null;this.busy=!0;try{await this.flush();let s=await e(t.id);return this._current=s,this.idea=s,s}finally{this.busy=!1}},_script(){return this._run(e=>X.scriptIdea(e))},async _startProject(){let e=await this._run(t=>X.startProject(t));e?.projectSlug&&await N(`studio://project/${e.projectSlug}`)},async _delete(){let e=this._current;e&&await q.confirm(`Delete "${e.title}"?`,{confirmLabel:"Delete"})&&(clearTimeout(this._timer),this._dirty=!1,await X.deleteIdea(e.id),this._current=null,this.idea=null,await N("planning://ideas"))},render(){let e=this.idea;return e?l`
      <div class="idea-editor-page">
        <div class="idea-editor-actions">
          <lc-button size="sm" ghost icon="arrow-left" @click=${()=>N("planning://ideas")}>Ideas</lc-button>
          <span class="idea-editor-spacer"></span>
          <lc-button size="sm" icon="file-text" data-script ?disabled=${this.busy} @click=${()=>this._script()}>Script it</lc-button>
          ${e.projectSlug?l`<lc-button size="sm" primary icon="clapperboard" @click=${()=>N(`studio://project/${e.projectSlug}`)}>Open in Projects</lc-button>`:l`<lc-button size="sm" primary icon="clapperboard" data-start ?disabled=${this.busy} @click=${()=>this._startProject()}>Start a project</lc-button>`}
          <lc-button size="sm" ghost icon="trash-2" data-delete ?disabled=${this.busy} @click=${()=>this._delete()}>Delete</lc-button>
        </div>
        <lc-card class="idea-editor-card">
          <lc-form class="idea-editor-form" layout="stacked" .fields=${this._fields()} .data=${e}
            @field-change=${t=>this.edit(t.detail.name,t.detail.value)}></lc-form>
        </lc-card>
      </div>
    `:l`
        <div class="idea-editor-page">
          ${this.missing?l`<lc-empty-state icon="lightbulb" title="This idea is gone" description="It was deleted or never saved.">
            <lc-button size="sm" @click=${()=>N("planning://ideas")}>Back to ideas</lc-button>
          </lc-empty-state>`:""}
        </div>
      `}});var af=[{name:"captured",label:"Captured",icon:"lightbulb"},{name:"scripted",label:"Scripted",icon:"file-text"},{name:"filming",label:"Filming",icon:"video"},{name:"studio",label:"In the studio",icon:"clapperboard"}],wx=af.map(e=>e.name),vx={reel:"Reel",carousel:"Carousel",image:"Image",story:"Story"},xx=(e,t)=>{let s=e.postId?A.posts.find(n=>n.id===e.postId):null;return s?.scheduledAt&&qo(s.scheduledAt,W.audienceTz())===t?{label:"Today",variant:"warning"}:e.seriesId?{label:"Series",variant:"info"}:e.projectSlug?{label:"Editing",variant:"primary"}:e.stage==="scripted"?{label:"Ready",variant:"success"}:e.score!=null?{label:`Hook ${Math.round(e.score)}/10`,variant:"success"}:null},$x=e=>e.projectSlug?{label:"Open in Projects",uri:`studio://project/${e.projectSlug}`}:e.stage==="captured"?{label:"Script it",uri:`planning://idea/${e.id}`}:{label:"Continue",uri:`planning://idea/${e.id}`},kx=e=>{let t=e.shotList.length?`shot list ${e.shotList.filter(s=>s.done).length} of ${e.shotList.length}`:"";return[vx[e.format]||"",t,e.topic].filter(Boolean).join(", ")},lf=I({tag:"planning-ideas-view",style:!0,props:{id:"",ideas:u.array({defaultValue:[],sync:"planning"}),ideasMode:u.string({defaultValue:"board",sync:"planning"}),topic:"",draft:"",niches:u.array({attribute:!1,defaultValue:[]}),covers:u.object({attribute:!1,defaultValue:{}}),best:u.object({attribute:!1,defaultValue:null}),busy:!1,_covering:u.object({reactive:!1,defaultValue:null})},connected(){this._covering=new Set;let e=()=>this.$requestUpdate();return this.$own([A.$state.subscribe("scope",e),A.$state.subscribe("profiles",e)]),this.$own(Gl(Yl,()=>this._loadNiches())),this._loadCovers(),Promise.all([this._loadNiches(),this._loadBest()])},updated({changedProps:e}){if(e.has("ideas"))return this._loadCovers()},focusCapture(){requestAnimationFrame(()=>this.querySelector("[data-capture] input")?.focus())},async _loadNiches(){let e=await W.getPositioning().catch(()=>null);this.niches=e?.niches??[]},async _loadBest(){this.best=await X.bestHook().catch(()=>null)},async _loadCovers(){let e=this.ideas.filter(t=>t.projectSlug&&!this._covering.has(t.projectSlug));for(let t of e){this._covering.add(t.projectSlug);let s=await W.projectCover({slug:t.projectSlug,name:t.title}).catch(()=>null);s&&(this.covers={...this.covers,[t.projectSlug]:s})}},_scope(){return A.scope},_visible(){let e=this._scope(),t=this.topic.toLowerCase();return this.ideas.filter(s=>s.stage!=="done"&&(e==="all"||!s.accountId||s.accountId===e)&&(!t||s.topic.toLowerCase()===t))},async capture(){let e=this.draft.trim();if(!e||this.busy)return null;let t=this._scope();this.busy=!0;try{let s=await X.saveIdea(X.newIdea({title:e,topic:this.topic,source:"manual",accountId:t==="all"?"":t}));return this.draft="",s}finally{this.busy=!1}},async _useHook(){let e=this.best;if(!e)return;let t=this._scope(),s=await X.saveIdea(X.newIdea({title:e.hook,hook:e.hook,topic:this.topic,source:"hook",accountId:t==="all"?"":t}));await N(`planning://idea/${s.id}`)},async _move(e,t){let s=this.ideas.find(n=>n.id===e);!s||s.stage===t||!wx.includes(t)||await X.moveIdea(e,t)},_pickTopic(e){this.topic=this.topic===e?"":e},_renderAccount(e){let t=e?A.profiles.find(s=>s.id===e):null;return t?l`<span class="ideas-account"><span class="ideas-dot" style="background:${Ut(t.id)}"></span>@${String(t.handle||t.displayName||"").replace(/^@+/,"")}</span>`:""},_renderCard(e,t){let s=xx(e,t),n=$x(e),r=e.projectSlug?this.covers[e.projectSlug]:"",o=kx(e),i=l`
      ${r?"":s?l`<lc-badge soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
      <span class="ideas-card-title">${e.title}</span>
      ${this._renderAccount(e.accountId)||o?l`<span class="ideas-card-meta">${this._renderAccount(e.accountId)}<span>${o}</span></span>`:""}
      <lc-button size="xs" ghost class="ideas-card-action" data-action
        @click=${a=>{a.stopPropagation(),N(n.uri)}}>${n.label}</lc-button>
    `;return r?l`
        <lc-media-card class="ideas-card" aspect="16/9" src=${r} data-idea=${e.id} @click=${()=>N(`planning://idea/${e.id}`)}>
          ${s?l`<lc-badge slot="top" soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
          <div class="ideas-card-body">${i}</div>
        </lc-media-card>
      `:l`
        <lc-card class="ideas-card" hover padding="sm" data-idea=${e.id} @click=${()=>N(`planning://idea/${e.id}`)}>
          <div class="ideas-card-body">${i}</div>
        </lc-card>
      `},_renderCapture(){return l`
      <lc-card class="ideas-capture" padding="sm">
        <div class="ideas-capture-row">
          <lc-icon name="lightbulb" size="16"></lc-icon>
          <lc-input class="ideas-capture-input" data-capture size="sm" full-width
            placeholder=${this.topic?`An idea about ${this.topic}`:"An idea, a hook, a place to film"}
            .value=${this.draft}
            @input=${e=>{this.draft=e.detail.value}}
            @keydown=${e=>{e.key==="Enter"&&this.capture()}}></lc-input>
          <lc-button size="sm" primary data-capture-add ?disabled=${this.busy||!this.draft.trim()} @click=${()=>this.capture()}>Add</lc-button>
        </div>
      </lc-card>
    `},_renderTopics(){return this.niches.length?l`
      <div class="ideas-topics">
        ${this.niches.map(e=>l`
          <lc-tag clickable ?selected=${this.topic===e} data-topic=${e} @click=${()=>this._pickTopic(e)}>${e}</lc-tag>
        `)}
      </div>
    `:""},_renderHookNotice(){let e=this.best;if(!e)return"";let t=e.reach,s=[`${e.posts} ${e.posts===1?"post":"posts"}`,t?`${t}x average reach`:""].filter(Boolean).join(", ");return l`
      <lc-alert variant="tip" title="Hook library." data-hook-notice>
        <span>"${e.hook}" is your best pattern: ${s}.</span>
        <div class="ideas-notice-actions">
          <lc-button size="xs" data-use-hook @click=${()=>this._useHook()}>Use it again</lc-button>
        </div>
      </lc-alert>
    `},render(){if(this.ideasMode==="hooks")return l`<div class="ideas-page"><planning-hooks-view></planning-hooks-view></div>`;let e=qo(new Date().toISOString(),W.audienceTz())||"";return l`
      <div class="ideas-page">
        ${this._renderTopics()}
        ${this._renderCapture()}
        <lc-kanban class="ideas-board"
          .rows=${this._visible()}
          .columns=${af}
          group-by-field="stage"
          .renderItem=${t=>this._renderCard(t,e)}
          .onMove=${(t,s)=>this._move(t,s)}></lc-kanban>
        ${this._renderHookNotice()}
      </div>
    `}});var cf=I({tag:"planning-strategy-view",style:!0,props:{id:"",strategyDocs:u.array({defaultValue:[],sync:"planning"}),doc:u.object({attribute:!1,defaultValue:null})},connected(){return this._load()},willUpdate({changedProps:e}){if(e.has("id"))return this._load()},async _load(){let e=this.id||this.strategyDocs[0]?.slug||"";this.doc=e?await X.getStrategyDoc(e):null},_select(e){N(`planning://strategy/${e.slug.split("/").pop()}`)},render(){let e=this.strategyDocs;if(!e.length)return l`
        <lc-empty-state icon="compass" title="No strategy docs yet"
          description="Strategy docs live under strategy/ in the workspace. Add one there and it shows here."></lc-empty-state>
      `;let t=this.doc;return l`
      <div class="strategy-page">
        <lc-card class="strategy-list" icon="compass" heading="Strategy docs" padding="none">
          ${e.map(s=>l`
            <lc-list-row flat class="strategy-row" label=${s.title} meta=${s.template||s.tags.join(", ")}
              ?selected=${t?.slug===s.slug} data-strategy=${s.slug} @click=${()=>this._select(s)}></lc-list-row>
          `)}
        </lc-card>
        ${t?l`
            <lc-card class="strategy-doc" icon="file-text" heading=${t.title} padding="md">
              <pre class="strategy-body" data-strategy-body>${t.body}</pre>
            </lc-card>
          `:P}
      </div>
    `}});var _x=[{value:"week",label:"Every week"},{value:"2-weeks",label:"Every other week"},{value:"month",label:"Every month"},{value:"after-event",label:"After each event"}],Sx=[...Array.from({length:28},(e,t)=>({value:String(t+1),label:String(t+1)})),{value:"last",label:"Last day"}],Ax=e=>({title:e.title,accountId:e.accountId||"",sourceId:e.sourceId,templateId:e.templateId||"",every:e.cadence.every,weekday:String(e.cadence.weekday),day:String(e.cadence.day),time:e.cadence.time,tz:e.cadence.tz,anchor:e.cadence.anchor,mode:e.mode,leadTimeHours:e.leadTimeHours,minItems:e.minItems,enabled:e.enabled}),Tx=(e,t,s)=>{let n=String(t.templateId||"")||null,r={every:t.every||"week",weekday:Number(t.weekday),day:t.day==="last"?"last":Number(t.day)||1,time:String(t.time||"16:00"),tz:String(t.tz||e.cadence.tz),anchor:String(t.anchor||"")};return{...e,title:String(t.title||"").trim()||"Untitled series",accountId:String(t.accountId||"")||null,sourceId:String(t.sourceId||"list"),templateId:n,kind:s.find(o=>o.id===n)?.kind??(n===e.templateId?e.kind:null),cadence:r,mode:t.mode==="auto"?"auto":"review",leadTimeHours:Number(t.leadTimeHours)||0,minItems:Number(t.minItems)||0,enabled:t.enabled!==!1}},df=I({tag:"series-editor",style:!0,props:{id:"",profiles:u.array({defaultValue:[],sync:"social"}),scope:u.string({defaultValue:"all",sync:"social"}),_base:u.object({defaultValue:null}),_values:u.object({defaultValue:{}}),_templates:u.array({defaultValue:[]}),_saving:!1},connected(){this._load()},_editingId(){return decodeURIComponent(String(this.id||""))},async _load(){let e=this._editingId(),t=this.scope!=="all"?this.scope:this.profiles[0]?.id,s=e?await Z.getSeries(e):Z.newSeries({accountId:t||null});s&&(this._base=s,this._values=Ax(s),this._templates=await W.templateEntries().catch(()=>[]))},_spec(){let e=this._values,t=Z.sources(),s=Z.source(String(e.sourceId||"list")),n=new Set(Z.sourceKinds(s)),r=this._templates.filter(a=>n.has(a.kind)),o=String(e.every||"week"),i=[{key:"title",label:"Title",type:"text",required:!0,placeholder:"Top 5 in Rio"},{key:"accountId",label:"Account",type:"select",options:this.profiles.map(a=>({value:a.id,label:`@${a.handle||a.displayName}`}))},{key:"sourceId",label:"Editions come from",type:"select",options:t.map(a=>({value:a.id,label:a.label}))},{key:"templateId",label:"Template",type:"select",required:!0,options:r.map(a=>({value:a.id,label:a.name}))},{key:"every",label:"Cadence",type:"select",options:_x}];return(o==="week"||o==="2-weeks")&&i.push({key:"weekday",label:"Day",type:"select",options:Li.map((a,c)=>({value:String(c),label:a}))}),o==="month"&&i.push({key:"day",label:"Day of the month",type:"select",options:Sx}),o==="2-weeks"&&i.push({key:"anchor",label:"Starting from",type:"date",help:"The first edition goes out on the chosen day on or after this date."}),o!=="after-event"&&i.push({key:"time",label:"Time",type:"time"}),i.push({key:"tz",label:"Timezone",type:"text",placeholder:"America/Sao_Paulo"},{key:"mode",label:"Mode",type:"select",options:[{value:"review",label:"Review first: each edition waits for your approval"},{value:"auto",label:"Auto-publish: each edition is scheduled as soon as it renders"}]},{key:"leadTimeHours",label:"Make each edition this many hours ahead",type:"number",min:1,step:1},{key:"minItems",label:"Fewest entries an edition goes out with",type:"number",min:1,step:1},{key:"enabled",label:"Make editions on their own",type:"boolean"}),i},async _save(){let e=this._base;if(!(!e||this._saving)){this._saving=!0;try{let t=await Z.saveSeries(Tx(e,this._values,this._templates));N(`series://${t.id}`)}catch(t){q.message(t instanceof Error?t.message:String(t),{kind:"error"})}finally{this._saving=!1}}},async _delete(){let e=this._base;!e||!await q.confirm(`Delete "${e.title}"? Its posts and projects stay.`,{confirmLabel:"Delete"})||(await Z.deleteSeries(e.id),N("series://list"))},render(){if(!this._base)return l`<lc-empty-state icon="repeat" title="Loading"></lc-empty-state>`;let e=!!this._editingId();return l`
      <div class="series-editor">
        <lc-card icon="repeat" heading=${e?"Edit series":"New series"} padding="md">
          ${Eu(this._spec(),this._values,(t,s)=>{this._values={...this._values,[t]:s}})}
          <div slot="footer" class="series-editor-actions">
            ${e?l`<lc-button variant="ghost" @click=${()=>this._delete()}>Delete</lc-button>`:P}
            <lc-button variant="primary" ?disabled=${this._saving||!String(this._values.templateId||"")} @click=${()=>this._save()}>
              ${e?"Save":"Create series"}
            </lc-button>
          </div>
        </lc-card>
      </div>`}});var Ix=(e,t,s)=>{let n={};for(let r of new Intl.DateTimeFormat("en-US",{...s,timeZone:t||void 0}).formatToParts(new Date(e)))n[r.type]=r.value;return n};var uf=(e,t)=>{let s=Ix(e,t,{weekday:"short",day:"numeric",month:"short"});return`${s.weekday} ${s.day} ${s.month}`};var pf=I({tag:"series-list-view",style:!0,props:{id:"",series:u.array({defaultValue:[],sync:"series"}),busy:u.object({defaultValue:{},sync:"series"}),scope:u.string({defaultValue:"all",sync:"social"}),profiles:u.array({defaultValue:[],sync:"social"}),selected:"",_templateNames:u.object({defaultValue:{}})},connected(){W.templateEntries().then(e=>{this._templateNames=Object.fromEntries(e.map(t=>[t.id,t.name]))}).catch(()=>{})},willUpdate({changedProps:e}){e.has("id")&&(this.selected=this.id)},_inScope(){let e=this.scope==="all"?this.series:this.series.filter(s=>s.accountId===this.scope),t=this.series.find(s=>s.id===this.selected);return t&&!e.includes(t)?[t,...e]:e},_renderAccount(e){let t=this.profiles.find(s=>s.id===e.accountId);return t?l`<span class="series-card-account"><span class="series-card-dot" style="background:${Ut(t.id)}"></span>@${String(t.handle||t.displayName).replace(/^@/,"")}</span>`:l`<span class="series-card-muted">No account</span>`},_template(e){return e.templateId?this._templateNames[e.templateId]||e.templateId:"No template"},_nextLine(e){if(this.busy[e.id])return"Rendering now";let t=Z.nextEdition(e);if(!t)return"Waits for the next event";let s=Z.editionLabel(e,t),n=uf(t.at,e.cadence.tz),r=t.status==="listed"?"":`, ${gu[t.status].label.toLowerCase()}`;return`${s===e.title?n:`${s}, ${n}`}${r}`},_renderCard(e,t){let s=e.mode==="auto";return l`
      <lc-card class=${t?"series-card series-card-active":"series-card"} icon="repeat" heading=${e.title} padding="md" hover
        data-series=${e.id} @click=${()=>{N(`series://${e.id}`)}}>
        <lc-badge slot="actions" soft dot data-mode-pill variant=${s?"success":"warning"}>${s?"Auto-publish":"Review first"}</lc-badge>
        <div class="series-card-lines">
          <span data-cadence>${Z.describeCadence(e.cadence)}${e.enabled?"":" (paused)"}</span>
          <span class="series-card-muted">${this._renderAccount(e)} · ${this._template(e)}</span>
          <span data-next><span class="series-card-muted">Next</span> ${this._nextLine(e)}</span>
        </div>
      </lc-card>`},render(){let e=this._inScope();if(!e.length)return l`
      <div class="series-list-empty">
        <lc-empty-state icon="repeat" title="No series yet" description="A series is a post that comes back on a cadence. Each edition fills one template and lands on your calendar.">
          <lc-button variant="primary" @click=${()=>N("series://new")}>
            <lc-icon name="plus" size="14"></lc-icon> New series
          </lc-button>
        </lc-empty-state>
      </div>`;let t=e.find(s=>s.id===this.selected)??e[0];return l`
      <div class="series-list-page">
        <div class="series-list-column">
          ${e.map(s=>this._renderCard(s,s.id===t.id))}
          <lc-alert variant="info" class="series-list-note">A series publishes through the same queue as a scheduled post, so an edition you approve goes out on time without you.</lc-alert>
        </div>
        ${t?l`<series-detail-view class="series-list-detail" .seriesId=${t.id}></series-detail-view>`:P}
      </div>`}});var Ps=is({props:{accounts:u.array({defaultValue:[]})},connected(){this.accounts=A.instagramAccounts,this.$own(A.$state.subscribe("instagramAccounts",e=>{this.accounts=e}))}});var Ex=ct.map(e=>({value:e.id,label:e.label})),Dx={connected:{label:"Connected",variant:"success"},expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},Ox=e=>e instanceof Error?e.message:String(e),Va=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Cx=e=>{let t=new Date(e||"");return Number.isNaN(t.getTime())?"":t.toLocaleDateString(void 0,{dateStyle:"medium"})},Mx=e=>({instagramAccountId:e.instagramAccountId,connectedAt:e.connectedAt,insightsPulledAt:e.insightsPulledAt,followerSnapshots:e.followerSnapshots}),Px=[{term:"Profile and media",detail:"posts, reach, views"},{term:"Publishing",detail:"reels, carousels, images, stories"},{term:"Comments",detail:"read, reply, hide"},{term:"Messages",detail:"reply within 24 hours"}],Tn=e=>{let t=String(e||"").match(/^social:\/\/account\/([^?]+)/);return t?decodeURIComponent(t[1]):"new"},mf=I({tag:"social-account-view",style:!0,mixins:[Ps],props:{_loadedUri:u.object({reactive:!1,defaultValue:null}),uri:"",account:u.object(),profiles:u.array({defaultValue:[],sync:"social"}),loading:!0,saving:!1,_busy:"",_tokenOpen:!1,_token:"",_isDefault:!1,_byHand:!1},async connected(){(await ce()).ready&&(this._loadedUri=this.uri,await this._load())},updated(){if(this.uri!==this._loadedUri)return this._loadedUri=this.uri,this._load()},async _load(){this.loading=!0;let e=Tn(this.uri);this.account=e==="new"?Wt({platform:"instagram"}):await lt(e)||Wt({platform:"instagram"}),this._isDefault=e!=="new"&&(await A.getSettings()).defaultProfileId===this.account.id,this.loading=!1},async _setDefault(e){let t=await A.getSettings(),s=e?this.account.id:t.defaultProfileId===this.account.id?"":t.defaultProfileId;await A.saveSettings({...t,defaultProfileId:s}),this._isDefault=s===this.account.id},_patch(e){this.account={...this.account,...e}},async _save(){if(!this.account?.handle?.trim()||this.saving)return;this.saving=!0;let e=Tn(this.uri)==="new",t=e?null:await lt(this.account.id),s=await Ct(t?{...this.account,...Mx(t)}:this.account);this.saving=!1,this.account={...this.account,...s},e&&N(`social://account/${s.id}`)},_stored(){let e=this.profiles.find(t=>t.id===this.account.id);return e&&(e.updatedAt||"")>=(this.account.updatedAt||"")?e:this.account},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return q.message(Ox(s),{kind:"error"}),null}finally{this._busy=""}},_linked(e){if(this._token="",this._tokenOpen=!1,Tn(this.uri)!=="new"){this.account={...this.account,...e};return}N(`social://account/${e.id}`)},_profileIdForLink(){return Tn(this.uri)==="new"?null:this.account.id},async _connect(){let e=await this._run("connect",()=>A.connectInstagram({profileId:this._profileIdForLink()}));e&&this._linked(e)},async _connectWithToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>A.connectInstagramWithToken(this._profileIdForLink(),e));t&&this._linked(t)},async _replaceToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>A.replaceInstagramToken(this.account.id,e));t&&(this._linked(t),q.message("The new token is in place.",{kind:"info"}))},async _disconnect(){let t=`Disconnect @${String(this.account.handle||"").replace(/^@+/,"")} from Instagram? Posts queued for it are cancelled.`;if(!await q.confirm(t,{confirmLabel:"Disconnect"}))return;let s=await this._run("disconnect",()=>A.disconnectInstagram(this.account.id));s&&(this.account={...this.account,...s})},async _sync(){let e=await this._run("sync",()=>A.syncInstagram(this.account.id));e&&q.message(`Added ${Va(e.created,"post")} from Instagram. Matched ${Va(e.matched,"existing post")}.`,{kind:"info"})},async _pull(){let e=await this._run("pull",()=>A.pullInsights({profileIds:[this.account.id]}));e&&q.message(`Updated insights for ${Va(e.posts,"post")}.`,{kind:"info"})},async _enableMessages(e){let t=await this._run("messages",()=>A.enableMessages(e));t&&q.message(t,{kind:"error"})},_renderMessages(e,t){return A.messagesAvailable(e)?l`
        <div class="sa-section">
          <span class="sa-note">Direct messages are on for this account.</span>
          <lc-button size="sm" ghost icon="message-circle" @click=${()=>N("social://messages")}>Open messages</lc-button>
        </div>
      `:l`
      <div class="sa-section" data-enable-messages>
        <span class="sa-note">Reading and answering direct messages needs Meta's instagram_business_manage_messages permission. You sign in to Instagram once more to grant it.</span>
        <lc-button size="sm" icon="message-circle" ?disabled=${!!this._busy} @click=${()=>this._enableMessages(t)}>
          ${this._busy==="messages"?"Enabling\u2026":"Enable messages"}
        </lc-button>
      </div>
    `},_renderTokenRow({replace:e=!1}={}){return l`
      <div class="sa-token">
        <lc-input class="sa-token-input" type="password" fullWidth placeholder="IGAA…"
          .value=${this._token}
          @input=${t=>{this._token=t.detail.value}}></lc-input>
        <lc-button size="sm" data-token-submit ?disabled=${!this._token.trim()||!!this._busy} @click=${()=>e?this._replaceToken():this._connectWithToken()}>
          ${this._busy==="token"?e?"Replacing\u2026":"Connecting\u2026":e?"Replace":"Connect"}
        </lc-button>
      </div>
    `},_renderTokenForm({replace:e=!1}={}){return l`
      <div class="sa-section sa-section-stack" data-token-form=${e?"replace":"connect"}>
        <lc-button size="sm" ghost class="sa-toggle" icon=${this._tokenOpen?"chevron-down":"chevron-right"}
          @click=${()=>{this._tokenOpen=!this._tokenOpen}}>${e?"Replace the token":"Paste a token"}</lc-button>
        ${this._tokenOpen?l`
          <p class="sa-lead">${e?"A new long-lived token for this account, from the Meta dashboard. It takes the place of the one this browser holds.":"For testers of the Meta app. The token comes from the Meta dashboard."}</p>
          ${this._renderTokenRow({replace:e})}
        `:""}
      </div>
    `},_renderConnection(){let e=this._stored(),t=A.connection(e),s=Dx[t],n=t==="connected",r=this.accounts.find(a=>a.id===e.instagramAccountId)||null,o=!!this._busy,i=document.documentElement.lang||"en";return l`
      <lc-card class="sa-card" icon="instagram" heading="Instagram connection" data-card="connection">
        <lc-badge slot="actions" soft size="xs" variant=${s.variant}>${s.label}</lc-badge>
        ${n?l`
          ${r?.expiresAt||e.insightsPulledAt?l`
            <div class="sa-facts">
              ${r?.expiresAt?l`<span>Token valid until ${Cx(r.expiresAt)}.</span>`:""}
              ${e.insightsPulledAt?l`<span>Last pulled ${zt(e.insightsPulledAt,i)}.</span>`:""}
            </div>
          `:""}
          <div class="sa-buttons">
            <lc-button size="sm" icon="refresh-cw" ?disabled=${o} @click=${()=>this._sync()}>
              ${this._busy==="sync"?"Syncing\u2026":"Sync media"}
            </lc-button>
            <lc-button size="sm" icon="chart-line" ?disabled=${o} @click=${()=>this._pull()}>
              ${this._busy==="pull"?"Pulling\u2026":"Pull insights"}
            </lc-button>
          </div>
          ${e.instagramAccountId?this._renderMessages(e,e.instagramAccountId):""}
          ${this._renderTokenForm({replace:!0})}
        `:l`
          <div class="sa-buttons">
            <lc-button size="sm" primary icon="instagram" ?disabled=${o} @click=${()=>this._connect()}>
              ${this._busy==="connect"?"Connecting\u2026":t==="none"?"Connect Instagram":"Reconnect"}
            </lc-button>
          </div>
          ${this._renderTokenForm()}
        `}
        ${e.instagramAccountId?l`
          <div class="sa-section">
            <lc-button size="sm" ghost icon="unlink" ?disabled=${o} @click=${()=>this._disconnect()}>Disconnect</lc-button>
          </div>
        `:""}
      </lc-card>
    `},async _delete(){this.account?.id&&await q.confirm(`Delete account "${this.account.displayName||this.account.handle}"?`)&&(await mr(this.account.id),N("social://accounts"))},_field(e,t,s,n=""){return l`
      <lc-input type="text" size="sm" fullWidth label=${e} placeholder=${n}
        .value=${t||""}
        @input=${r=>this._patch({[s]:r.detail.value})}></lc-input>
    `},_renderDetails(e){let t=this.account,s=re(t.platform);return l`
      <lc-card class="sa-card" icon="at-sign" heading="Details" data-card="details">
        <div class="sa-fields">
          <lc-select size="sm" fullWidth label="Platform" .value=${t.platform} .options=${Ex}
            @change=${n=>this._patch({platform:n.detail.value})}></lc-select>
          ${this._field("Handle",t.handle,"handle","@yourhandle")}
          ${this._field("Display name",t.displayName,"displayName","Your Brand")}
          ${this._field("Avatar URL",t.avatar,"avatar","https://\u2026 or a library asset URI")}
          <lc-input class="sa-wide" type="text" size="sm" fullWidth label="Default hashtags" placeholder="#brand, #creator"
            .value=${(t.defaultHashtags||[]).join(", ")}
            @input=${n=>this._patch({defaultHashtags:n.detail.value.split(",").map(r=>r.trim()).filter(Boolean)})}></lc-input>
        </div>
        ${s.captionLimit?l`
          <span class="sa-note">${s.label} captions: up to ${s.captionLimit.toLocaleString()} chars, ${s.hashtagLimit} hashtags max.</span>
        `:""}
        <div class="sa-save">
          ${e?"":l`
            <lc-switch size="sm" label="Use as default" ?checked=${this._isDefault}
              @change=${n=>this._setDefault(!!n.detail.checked)}></lc-switch>
          `}
          <lc-button size="sm" primary icon="check" ?disabled=${!t.handle?.trim()||this.saving} @click=${()=>this._save()}>
            ${this.saving?"Saving\u2026":"Save"}
          </lc-button>
        </div>
      </lc-card>
    `},_renderNew(){return A.available()?l`
      <div class="sa-grid" data-layout="new">
        <lc-card class="sa-card" icon="instagram" heading="Log in with Instagram" data-card="login">
          <lc-badge slot="actions" soft size="xs" variant="success">Recommended</lc-badge>
          <p class="sa-lead">Instagram asks for these permissions once.</p>
          <ul class="sa-perms">
            ${Px.map(({term:e,detail:t})=>l`
              <li class="sa-perm">
                <span class="sa-check"><lc-icon name="check" size="12"></lc-icon></span>
                <span><b>${e}</b> <span class="sa-dim">${t}</span></span>
              </li>
            `)}
          </ul>
          <div class="sa-buttons sa-login">
            <lc-button size="sm" primary icon="instagram" ?disabled=${!!this._busy} @click=${()=>this._connect()}>
              ${this._busy==="connect"?"Connecting\u2026":"Log in with Instagram"}
            </lc-button>
          </div>
        </lc-card>
        <lc-card class="sa-card" icon="key" heading="Paste a token" data-card="token">
          <p class="sa-lead">For testers of the Meta app. The token comes from the Meta dashboard.</p>
          ${this._renderTokenRow()}
        </lc-card>
      </div>
      <lc-button size="sm" ghost class="sa-by-hand" data-by-hand icon=${this._byHand?"chevron-down":"chevron-right"}
        @click=${()=>{this._byHand=!this._byHand}}>Add by hand</lc-button>
      ${this._byHand?l`<div class="sa-grid" data-layout="new">${this._renderDetails(!0)}</div>`:""}
    `:l`<div class="sa-grid" data-layout="new">${this._renderDetails(!0)}</div>`},_renderAccount(){let e=this.account,t=re(e.platform),s=String(e.handle||"").replace(/^@+/,""),n=e.platform==="instagram"&&A.available();return l`
      <header class="sa-head">
        <lc-avatar size="lg" src=${e.avatar||""} name=${e.displayName||s}></lc-avatar>
        <div class="sa-head-text">
          <h1 class="sa-title">${s?`@${s}`:"Account"}</h1>
          <span class="sa-sub">${t.label} account</span>
        </div>
      </header>
      <div class="sa-grid" data-layout=${n?"account":"single"}>
        ${n?this._renderConnection():""}
        ${this._renderDetails(!1)}
      </div>
      <lc-button size="sm" ghost class="sa-delete" icon="trash-2" @click=${()=>this._delete()}>Delete</lc-button>
    `},render(){return this.loading||!this.account?l`<div class="sa-page"><span class="sa-note">Loading…</span></div>`:l`
      <div class="sa-page">
        ${Tn(this.uri)==="new"?this._renderNew():this._renderAccount()}
      </div>
    `}});var hf=e=>{let t={};for(let s of e||[])for(let n of s.profileIds||[])t[n]=(t[n]||0)+1;return t},ff=e=>{let t=[];for(let s of e||[])typeof s.series=="string"&&s.series&&!t.includes(s.series)&&t.push(s.series);return t};var Rx={connected:{label:"Connected",variant:"success"},none:{label:"Not connected",variant:"default"},expired:{label:"Expired",variant:"warning"}},gf=I({tag:"social-accounts-view",style:!0,mixins:[Ps],props:{uri:"",profiles:u.array({defaultValue:[],sync:"social"}),posts:u.array({defaultValue:[],sync:"social"}),instagramSyncedAt:u.object({defaultValue:{},sync:"social"})},async connected(){if((await ce()).ready)return A.refresh()},_connection(e){if(e.platform!=="instagram"||!A.available())return null;let t=A.connection(e);return Rx[t]??{label:t,variant:"warning"}},_columns(){let e=hf(this.posts);return[{name:"Account",sortValue:t=>t.handle,render:(t,s)=>l`
          <span class="sav-account">
            <span class="sav-avatar" style=${s.avatar?`background-image:url(${s.avatar})`:""}>
              ${s.avatar?"":l`<lc-icon name=${re(s.platform).icon} size="16"></lc-icon>`}
            </span>
            <span class="sav-names">
              <strong>@${s.handle}</strong>
              ${s.displayName?l`<span>${s.displayName}</span>`:""}
            </span>
          </span>`},{name:"Platform",sortValue:t=>t.platform,render:(t,s)=>re(s.platform).label},{name:"Instagram",sortValue:t=>this._connection(t)?.label??"",render:(t,s)=>{let n=this._connection(s);return n?l`<lc-badge size="sm" soft variant=${n.variant}>${n.label}</lc-badge>`:""}},{name:"Messages",sortValue:t=>A.available()&&A.messagesAvailable(t)?1:0,render:(t,s)=>this._connection(s)?.label==="Connected"?A.messagesAvailable(s)?"On":"Off":""},{name:"Synced",sortValue:t=>this.instagramSyncedAt[t.id]??"",render:(t,s)=>this.instagramSyncedAt[s.id]?zt(this.instagramSyncedAt[s.id]):""},{name:"Posts",align:"right",sortValue:t=>e[t.id]??0,render:(t,s)=>String(e[s.id]??0)}]},render(){return l`
      <div class="sav-page">
        <lc-data-table
          data-social-accounts
          .columns=${this._columns()}
          .rows=${this.profiles}
          .selectRow=${e=>N(`social://account/${e.id}`)}
          emptyMessage="No accounts yet."
        ></lc-data-table>
      </div>
    `}});var Lx={danger:"danger",warning:"warning",success:"success",info:"info"},bf=I({tag:"social-calendar-event",style:!0,props:{event:u.object({attribute:!1,defaultValue:null}),profile:u.object({attribute:!1,defaultValue:null}),thumb:"",compact:!1},_dragStart(e){let t=this.event;t&&(e.stopPropagation(),e.dataTransfer?.setData("text/plain",t.id),e.dataTransfer&&(e.dataTransfer.effectAllowed="move"))},_renderAccount(){let e=this.profile;if(!e)return"";let t=`@${String(e.handle||e.displayName||"").replace(/^@+/,"")}`;return l`<span class="social-cal-account"><span class="social-cal-dot" style="background:${Ut(e.id)}"></span>${t}</span>`},render(){let e=this.event;if(!e)return"";if(e.kind==="slot")return l`
        <div class="social-cal-slot" data-slot=${e.date} data-time=${e.time}>
          <lc-icon name="plus" size="14"></lc-icon>
          <span>Open slot, ${e.reason}</span>
        </div>
      `;let t=e.color||(this.profile?Ut(this.profile.id):"var(--color-surface-darker, var(--border-color))"),s=e.kind==="entry"?e.icon||"calendar":e.kind==="edition"?"repeat":"",n=e.kind==="post"&&e.status!=="posted",r=n?o=>this._dragStart(o):null;return this.compact?l`
        <div class="social-cal-chip" data-event=${e.id} data-kind=${e.kind} style="--social-cal-edge:${t}"
          draggable=${n?"true":"false"} @dragstart=${r}>
          ${s?l`<lc-icon name=${s} size="10"></lc-icon>`:""}
          <span class="social-cal-chip-time">${e.time}</span>
          <span class="social-cal-chip-title">${e.title}</span>
        </div>
      `:l`
      <div class="social-cal-event" data-event=${e.id} data-kind=${e.kind} style="--social-cal-edge:${t}"
        draggable=${n?"true":"false"} @dragstart=${r}>
        <span class="social-cal-time">${e.time}</span>
        <span class="social-cal-thumb">
          ${this.thumb?l`<img src=${this.thumb} alt="" loading="lazy" />`:l`<lc-icon name=${s||"image"} size="16"></lc-icon>`}
        </span>
        <span class="social-cal-text">
          <span class="social-cal-title">
            ${e.kind==="edition"?l`<lc-icon name="repeat" size="12" data-repeat></lc-icon>`:""}
            <span>${e.title}</span>
          </span>
          <span class="social-cal-sub">${this._renderAccount()}<span>${e.detail}</span></span>
        </span>
        <lc-badge soft dot size="sm" variant=${Lx[e.tone]||"default"} data-note>${e.note}</lc-badge>
      </div>
    `}});var yf=Fe(0),e2=Fe(0),wf=(e,t)=>()=>{};var kf=[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"}],Ba=kf.map(e=>e.value),vf="Social",Nx=new Set(["series","planning","insights","studio","library"]),In=e=>Nx.has(e)||as.value.includes(e),jx=e=>new URLSearchParams(String(e||"").split("?")[1]||""),xf=e=>/^\d{4}-\d{2}-\d{2}$/.test(e),$f=(e,t)=>{let[s,n]=e.split("-").map(Number);return new Date(Date.UTC(s,n-1+t,1)).toISOString().slice(0,10)},po=(e,t)=>new Intl.DateTimeFormat("en",{...t,timeZone:"UTC"}).format(new Date(`${e}T00:00:00Z`)),zx=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Fx=["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"],Ux=e=>Fx[e]??String(e),_f=I({tag:"social-calendar-view",style:!0,props:{uri:"",posts:u.array({defaultValue:[],sync:"social"}),profiles:u.array({defaultValue:[],sync:"social"}),scope:u.string({defaultValue:"all",sync:"social"}),mode:u.string({defaultValue:"week",enum:Ba}),anchor:"",positioning:u.object({attribute:!1,defaultValue:null}),thumbs:u.object({attribute:!1,defaultValue:{}}),space:"all",sourced:u.array({attribute:!1,defaultValue:[]}),_sourcedKey:u.string({reactive:!1,defaultValue:""}),_thumbing:u.object({reactive:!1,defaultValue:null})},async connected(){if(!(await ce()).ready)return;this._thumbing=new Set,await A.refresh(),this._applyUri();let e=()=>this.$requestUpdate();return this.$own(wf(yf,()=>this._loadPositioning())),In("series")&&this.$own(Z.$state.subscribe("series",e)),In("planning")&&this.$own(X.$state.subscribe("ideas",e)),this.$own(ge(ud,()=>(this._sourcedKey="",this._loadSourced()))),this._loadThumbs(),this._loadPositioning().then(()=>this._loadSourced())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUri()},updated({changedProps:e}){if(e.has("anchor")||e.has("mode"))return Promise.all([this._loadThumbs(),this._loadSourced()]);if(e.has("posts"))return this._loadThumbs()},_sources(){return[]},_spaces(){return[vf,...new Set(this._sources().map(e=>e.space))]},async _loadSourced(){let e=this._sources(),{from:t,to:s}=this._range(),n=`${e.map(i=>i.id).join(",")}|${t}|${s}`;if(n===this._sourcedKey)return;this._sourcedKey=n;let r=this._tz(),o=await Promise.all(e.map(async i=>{let a=await i.entries(t,s).catch(()=>[]),c=new Map(i.kinds.map(d=>[d.id,d]));return a.map(d=>em(d,{source:i.id,space:i.space,kind:c.get(d.kind),tz:r}))}));n===this._sourcedKey&&(this.sourced=o.flat())},_inSpace(e){return this.space==="all"?!0:e.kind==="entry"?e.space===this.space:this.space===vf},_applyUri(){let e=jx(this.uri),t=e.get("view")||"",s=e.get("date")||"";Ba.includes(t)&&(this.mode=t),xf(s)&&(this.anchor=s)},async _loadPositioning(){this.positioning=null},_tz(){return this.positioning?.timezone||Ce()},_today(){return Ye(Date.now(),this._tz())},_day(){return xf(this.anchor)?this.anchor:this._today()},_inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},_scopedPosts(){return this.posts.filter(e=>this._inScope(e))},_profile(e){return this.profiles.find(t=>t.id===e)??null},_range(){let e=this._tz(),t=this._day();if(this.mode==="month"){let n=`${t.slice(0,7)}-01`;return{from:wn(jt(n,-7),"00:00",e),to:wn(jt($f(n,1),14),"00:00",e)}}let s=$e(t,e);return{from:s.from,to:s.to}},_forecast(e,t){return In("series")?Z.forecast(e,t,{scope:this.scope}):[]},_events(){let e=this._tz(),t=this._scopedPosts().map(i=>Xp(i,e)).filter(i=>!!i),s=new Set(t.map(i=>i.postId)),{from:n,to:r}=this._range(),o=this._forecast(n,r).filter(i=>!i.postId||!s.has(i.postId)).map(i=>Zp(i,e,Z.uri(i.seriesId)));return[...t,...o].sort((i,a)=>i.date===a.date?i.time.localeCompare(a.time):i.date.localeCompare(a.date))},_stats(){let e=this._tz(),t=$e(this._day(),e);return qr({posts:this._scopedPosts(),editions:this._forecast(t.from,t.to),cadence:this.positioning?.cadence??null,now:Date.now(),tz:e,day:this._day()})},_slots(e,t){return this.mode==="month"?[]:tm({days:$e(this._day(),this._tz()).days,events:e,cadence:this.positioning?.cadence??null,openSlots:t.openSlots,bestHours:t.bestHours,today:this._today()})},async _loadThumbs(){let e=this._scopedPosts().filter(r=>!this._thumbing.has(r.id)&&(r.coverUri||r.carouselSlug)&&!r.remoteMedia?.thumbnailUrl);if(!e.length)return;for(let r of e)this._thumbing.add(r.id);let t=e.map(r=>r.coverUri).filter(r=>!!r&&!/\.(mp4|webm|mov|mkv)$/i.test(r)),s=t.length?await At(t).catch(()=>({})):{},n={};for(let r of e){let o=r.coverUri?s[r.coverUri]:null;if(o)n[r.id]=o;else if(r.carouselSlug&&In("studio")){let i=await W.projectCover({slug:r.carouselSlug,name:r.title}).catch(()=>null);i&&(n[r.id]=i)}}Object.keys(n).length&&(this.thumbs={...this.thumbs,...n})},_thumbOf(e){return e.kind==="entry"?e.thumb||"":e.kind!=="post"||!e.postId?"":this.thumbs[e.postId]||(e.thumb&&/^https?:/.test(e.thumb)?e.thumb:"")},async _dropOnDay(e,t){if(!t?.startsWith("post:"))return;let s=this.posts.find(i=>i.id===t.slice(5));if(!s||s.status==="posted")return;let n=this._tz(),r=s.scheduledAt&&bt(s.scheduledAt,n).time||"12:00",o=at(e,r,n);!o||o===s.scheduledAt||await A.savePost({...s,scheduledAt:o})},async _newPost(e,t){let s=e?at(e,t||"12:00",this._tz()):null,n=A.newPost({title:"New post",scheduledAt:s,profileIds:this.scope==="all"?[]:[this.scope]}),r=await A.savePost(n);await N(`social://post/${r.id}`)},_open(e){if(e.kind==="slot")return this._newPost(e.date,e.time);if(e.uri)return N(e.uri)},_step(e){let t=this._day();this.anchor=this.mode==="month"?$f(t,e):jt(t,e*(this.mode==="day"?1:7))},_setMode(e){Ba.includes(e)&&(this.mode=e)},_renderEvent(e,t=!1){let s=e.kind!=="slot"&&e.accountId?this._profile(e.accountId):null,n=e.kind==="slot"?"":this._thumbOf(e);return l`<social-calendar-event .event=${e} .profile=${s} thumb=${n} ?compact=${t}></social-calendar-event>`},_renderTopStrip(){let e=this._day(),t=this.mode==="day"?po(e,{weekday:"long",month:"long",day:"numeric",year:"numeric"}):po(e,{month:"long",year:"numeric"});return l`
      <div class="social-cal-strip">
        <div class="social-cal-switch">
          <lc-button size="sm" ghost iconOnly icon="chevron-left" tooltip="Previous" data-nav="prev" @click=${()=>this._step(-1)}></lc-button>
          <button class="social-cal-label" type="button" title="Back to today" data-month-label @click=${()=>{this.anchor=""}}>${t}</button>
          <lc-button size="sm" ghost iconOnly icon="chevron-right" tooltip="Next" data-nav="next" @click=${()=>this._step(1)}></lc-button>
        </div>
        <lc-segmented size="sm" .options=${kf} value=${this.mode}
          @change=${s=>this._setMode(s.detail.value)}></lc-segmented>
        <lc-button size="sm" primary icon="plus" data-new-post @click=${()=>this._newPost()}>New post</lc-button>
      </div>
    `},_renderWeekCard(e){let t=$e(this._day(),this._tz()),n=t.days.some(o=>o.isToday)?"This week":`Week of ${po(t.start,{month:"short",day:"numeric"})}`,r=[{id:"posted",label:"Posted",value:String(e.posted)},{id:"scheduled",label:"Scheduled",value:String(e.scheduled)},{id:"editions",label:"Series editions",value:String(e.editions)},{id:"open",label:"Open slots",value:e.target?String(e.openSlots):"No target"},{id:"best",label:"Best hours",value:e.bestHours?.label||"Not measured yet"},{id:"streak",label:"Streak",value:zx(e.streak,"week")}];return l`
      <lc-card class="social-cal-week-card" icon="calendar-check" heading=${n} data-week-card>
        <dl class="social-cal-stats">
          ${r.map(o=>l`
            <div class="social-cal-stat" data-stat=${o.id}>
              <dt>${o.label}</dt>
              <dd data-value>${o.value}</dd>
            </div>
          `)}
        </dl>
      </lc-card>
    `},_renderNotice(e,t){let s=t[0],n=In("planning")?X.ideasReady().length:0;if(!s&&!n)return"";let r=s&&e.bestHours&&Number(s.time.slice(0,2))>=e.bestHours.start&&Number(s.time.slice(0,2))<e.bestHours.end,o=[s?`${po(s.date,{weekday:"long"})} ${s.time} is open${r?" and it is your best hour.":"."}`:"",n?`${Ux(n)} ${n===1?"idea is":"ideas are"} scripted.`:""].filter(Boolean);return l`
      <lc-alert variant="tip" data-notice>
        <span>${o.join(" ")}</span>
        <div class="social-cal-notice-actions">
          ${s?l`<lc-button size="xs" @click=${()=>this._newPost(s.date,s.time)}>Plan a post</lc-button>`:""}
          ${n?l`<lc-button size="xs" ghost @click=${()=>N("planning://ideas")}>Open ideas</lc-button>`:""}
        </div>
      </lc-alert>
    `},_renderMini(){let e=this._day(),[t,s]=e.split("-").map(Number);return l`
      <lc-card class="social-cal-mini-card" padding="sm">
        <lc-calendar class="social-cal-mini" view-mode="month"
          .showViewToggle=${!1} .showNavigation=${!1} .showTodayButton=${!1} .dayPanel=${!1}
          .currentMonth=${s-1} .currentYear=${t} .selectedDate=${e}
          @day-click=${n=>{this.anchor=n.detail.date}}></lc-calendar>
      </lc-card>
    `},_renderDay(e){let t=this._day(),s=e.filter(n=>n.date===t);return l`
      <lc-card class="social-cal-day" padding="sm" data-day=${t}>
        ${s.length?s.map(n=>l`<div class="social-cal-day-row" @click=${()=>this._open(n)}>${this._renderEvent(n)}</div>`):l`<lc-empty-state size="sm" icon="calendar" description="Nothing on this day."></lc-empty-state>`}
      </lc-card>
    `},_renderCalendar(e){let t=this._day(),[s,n]=t.split("-").map(Number),r=this.mode==="month";return l`
      <lc-calendar class=${r?"social-cal-month":"social-cal-week"} view-mode=${r?"month":"week"}
        .showViewToggle=${!1} .showNavigation=${!1} .showTodayButton=${!1} .dayPanel=${!1}
        .currentMonth=${n-1} .currentYear=${s} .selectedDate=${t}
        .events=${e}
        .renderEvent=${o=>this._renderEvent(o,r)}
        .onDayDrop=${(o,i)=>this._dropOnDay(o,i)}
        @day-click=${o=>{this.anchor=o.detail.date}}
        @event-click=${o=>this._open(o.detail.event)}></lc-calendar>
    `},_renderSpaces(){let e=this._spaces();if(e.length<2)return"";let t=[{value:"all",label:e.length===2?"Both":"All"},...e.map(n=>({value:n,label:n}))],s=this._sources().flatMap(n=>n.kinds.map(r=>({...r,space:n.space})));return l`
      <div class="social-cal-spaces">
        <lc-segmented size="sm" data-cal-spaces .options=${t} value=${this.space}
          @change=${n=>{this.space=n.detail.value}}></lc-segmented>
        <span class="social-cal-legend" data-cal-legend>
          ${s.map(n=>l`<span class="social-cal-legend-item" data-kind=${n.id}><span class="social-cal-dot" style="background:${n.color}"></span>${n.label}<span class="social-cal-legend-space">${n.space}</span></span>`)}
        </span>
      </div>
    `},render(){let e=this._events(),t=this._stats(),s=this._slots(e,t),n=[...e,...this.sourced,...s].filter(r=>this._inSpace(r)).sort((r,o)=>r.date===o.date?r.time.localeCompare(o.time):r.date.localeCompare(o.date));return l`
      <div class="social-cal-page">
        ${this._renderTopStrip()}
        ${this._renderSpaces()}
        <div class="social-cal-body">
          <aside class="social-cal-side">
            ${this._renderMini()}
            ${this._renderWeekCard(t)}
            ${this._renderNotice(t,s)}
          </aside>
          <main class="social-cal-main">
            ${this.mode==="day"?this._renderDay(n):this._renderCalendar(n)}
            ${this.mode==="month"?l`<p class="social-cal-hint">Drag a post to another day to move it.</p>`:""}
          </main>
        </div>
      </div>
    `}});var mo=(e,t,{loading:s,empty:n,error:r,ensure:o=!0}={})=>()=>{o&&Promise.resolve(e.ensure()).catch(()=>{});let i=e.value.value;if(i!=null)return n&&Array.isArray(i)&&i.length===0?n():t(i);let a=e.error.value;return a?r?r(a):l`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${U("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,s?s():l`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var Sf=e=>e instanceof Error?e.message:String(e),Af=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),qa=e=>e.username||e.from?.username||"",Wa=e=>`new:${e}`,Tf=I({tag:"social-post-comments-panel",props:{post:u.object({attribute:!1,defaultValue:null}),profiles:u.array({attribute:!1,defaultValue:[]}),_active:"",_commentsEnabled:u.object({defaultValue:{}}),_reply:u.object({defaultValue:{open:"",drafts:{}}}),_busy:"",_checked:u.object({reactive:!1,defaultValue:()=>new Set})},updated(){let e=this.post,t=this._activeTarget();if(!e||!t)return;let s=`${e.id}:${t.mediaId}`;if(!this._checked.has(s))return this._checked.add(s),A.checkComments(e.id,t.profileId).catch(()=>[])},_targets(){let e=this.post;if(!e||!A.available())return[];let t=[];for(let[s,n]of Object.entries(e.publications)){let r=this.profiles.find(o=>o.id===s);n.mediaId&&r&&t.push({profileId:s,mediaId:n.mediaId,profile:r})}return t},_activeTarget(){let e=this._targets();return e.find(t=>t.profileId===this._active)||e[0]||null},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return q.message(Sf(s),{kind:"error"}),null}finally{this._busy=""}},_setDraft(e,t){this._reply={...this._reply,drafts:{...this._reply.drafts,[e]:t}}},_clearDraft(e){let t=Object.fromEntries(Object.entries(this._reply.drafts).filter(([s])=>s!==e));this._reply={open:this._reply.open===e?"":this._reply.open,drafts:t}},_toggleReply(e){this._reply={...this._reply,open:this._reply.open===e?"":e}},async _setEnabled(e,t){let s=this.post;if(!s)return;let n=this._commentsEnabled[e.mediaId]??!0;this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:t},await this._run(`toggle:${e.mediaId}`,()=>A.setCommentsEnabled(s.id,e.profileId,t))||(this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:n})},async _refresh(e){let t=this.post;t&&await this._run(`refresh:${e.mediaId}`,()=>A.checkComments(t.id,e.profileId))},async _comment(e){let t=this.post,s=Wa(e.mediaId),n=(this._reply.drafts[s]||"").trim();if(!t||!n)return;await this._run(`comment:${e.mediaId}`,()=>A.createComment(t.id,e.profileId,n))&&this._clearDraft(s)},async _sendReply(e,t){let s=this.post,n=(this._reply.drafts[t.id]||"").trim();if(!s||!n)return;await this._run(`reply:${t.id}`,()=>A.replyComment(s.id,e.profileId,t.id,n))&&this._clearDraft(t.id)},async _hide(e,t){let s=this.post;s&&await this._run(`hide:${t.id}`,()=>A.hideComment(s.id,e.profileId,t.id,!t.hidden))},async _delete(e,t){let s=this.post;if(!s)return;let n=qa(t),r=n?`Delete the comment from @${n}? This cannot be undone.`:"Delete this comment? This cannot be undone.";await q.confirm(r,{confirmLabel:"Delete"})&&await this._run(`delete:${t.id}`,()=>A.deleteComment(s.id,e.profileId,t.id))},_renderCommentActions(e,t,s){let n=!!this._busy;return l`
      ${s?l`<lc-button size="xs" variant="ghost" @click=${()=>this._toggleReply(t.id)}>Reply</lc-button>`:""}
      <lc-button size="xs" variant="ghost" ?disabled=${n} @click=${()=>this._hide(e,t)}>${t.hidden?"Unhide":"Hide"}</lc-button>
      <lc-button size="xs" variant="ghost" ?disabled=${n} @click=${()=>this._delete(e,t)}>Delete</lc-button>
    `},_renderComment(e,t,s){let n=qa(t);return l`
      <lc-comment
        author=${n||"Instagram user"}
        at=${t.timestamp||""}
        body=${t.text||""}
        href=${n?`https://www.instagram.com/${n}`:""}
        ?concealed=${!!t.hidden}
        .actions=${()=>this._renderCommentActions(e,t,s)}
      ></lc-comment>
    `},_renderReplyComposer(e,t){let s=this._reply.drafts[t.id]||"",n=qa(t);return l`
      <div class="flex flex-col gap-1.5 pl-10">
        <lc-textarea rows="2" fullWidth placeholder=${n?`Reply to @${n}`:"Reply"}
          .value=${s}
          @input=${r=>this._setDraft(t.id,r.detail.value)}></lc-textarea>
        <div class="flex items-center justify-end gap-1.5">
          <lc-button size="sm" variant="ghost" @click=${()=>this._toggleReply(t.id)}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${!s.trim()||!!this._busy}
            @click=${()=>this._sendReply(e,t)}>Reply</lc-button>
        </div>
      </div>
    `},_renderThread(e,t){let s=t.replies?.data||[];return l`
      <div class="flex flex-col gap-2">
        ${this._renderComment(e,t,!0)}
        ${this._reply.open===t.id?this._renderReplyComposer(e,t):""}
        ${s.length?l`<div class="flex flex-col gap-2 pl-10">${s.map(n=>this._renderComment(e,n,!1))}</div>`:""}
      </div>
    `},_renderPanel(e){let t=this.post,s=A.comments(t.id,e.profileId),n=this._commentsEnabled[e.mediaId]??!0,r=!!this._busy,o=this._reply.drafts[Wa(e.mediaId)]||"",i=l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <lc-switch size="sm" label="Comments enabled" ?checked=${n} ?disabled=${!s||r}
          @change=${a=>this._setEnabled(e,a.detail.checked)}></lc-switch>
        <lc-button size="sm" variant="ghost" ?disabled=${!s||r} @click=${()=>this._refresh(e)}>
          <lc-icon name="refresh-cw" size="13"></lc-icon> Refresh
        </lc-button>
      </div>
    `;return s?l`
      ${i}
      ${mo(s,a=>l`<div class="flex flex-col gap-3">${a.map(c=>this._renderThread(e,c))}</div>`,{empty:()=>l`<lc-empty-state size="sm" icon="message-circle" description="No comments yet."></lc-empty-state>`,loading:()=>l`<div class="flex justify-center py-4"><lc-spinner size="sm"></lc-spinner></div>`,error:a=>l`<lc-alert variant="error">${Sf(a)}</lc-alert>`})}
      <div class="flex flex-col gap-1.5">
        <lc-textarea rows="2" fullWidth placeholder="Add a comment"
          .value=${o}
          @input=${a=>this._setDraft(Wa(e.mediaId),a.detail.value)}></lc-textarea>
        <lc-button size="sm" variant="primary" class="self-end" ?disabled=${!o.trim()||r}
          @click=${()=>this._comment(e)}>Comment</lc-button>
      </div>
    `:l`
        ${i}
        <span class="text-[11px] text-muted">Connect @${Af(e.profile)} to read the comments.</span>
      `},render(){let e=this._targets(),t=this._activeTarget();if(!t)return"";let s=e.indexOf(t);return l`
      <div class="flex flex-col gap-3">
        ${e.length>1?l`
            <lc-tabs variant="underline" .activeTab=${s}
              @tab-change=${n=>{this._active=e[n.detail]?.profileId||""}}>
              ${e.map(n=>l`<button slot="tab">@${Af(n.profile)}</button>`)}
              <div slot="panel" class="flex flex-col gap-3 pt-3">${this._renderPanel(t)}</div>
            </lc-tabs>
          `:l`<div class="flex flex-col gap-3">${this._renderPanel(t)}</div>`}
      </div>
    `}});var Ef=/\.(mp4|mov|webm)$/i,Vx={expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},Bx={connected:"Instagram, connected",expired:"Instagram, the connection expired",revoked:"Instagram, access removed",none:"Instagram, not connected"},qx={feed:"Reel, shared to feed",reel:"Reel only",story:"Story"},Wx=e=>e instanceof Error?e.message:String(e),Hx=e=>e?.platform==="instagram",Kx=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),If=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:Ce()})}catch{return t.toLocaleString()}},Yx=e=>e.format==="carousel"||e.assets.length>1?["feed"]:e.assets.length&&!Ef.test(e.assets[0])?["feed","story"]:["feed","reel","story"],Df=I({tag:"social-post-publish-panel",mixins:[Ps],props:{post:u.object({attribute:!1,defaultValue:null}),profiles:u.array({attribute:!1,defaultValue:[]}),publishing:u.object({defaultValue:{},sync:"social"}),_pending:"",_errors:u.object({defaultValue:{}})},events:{"placement-change":u.object({placement:u.string()})},_setPlacement(e){!this.post||e===this.post.placement||this.$emit("placement-change",{placement:e})},async _publish(e){let t=this.post;if(!t||this._pending)return;let s=`${t.id}:${e}`;this._errors=Object.fromEntries(Object.entries(this._errors).filter(([n])=>n!==s)),this._pending=e;try{await A.publishPost(t.id,{profileIds:[e]})}catch(n){this._errors={...this._errors,[s]:Wx(n)}}finally{this._pending=""}},_status(e,t,{running:s,error:n}){let r=e.publications[t.id];return s?{label:"Publishing",variant:"info"}:r?.mediaId?{label:"Published",variant:"success"}:n?{label:"Failed",variant:"danger"}:r?.jobId?{label:"Queued",variant:"warning"}:Vx[A.connection(t)]||{label:"Not published",variant:"default"}},_renderPlacement(e){let t=Yx(e),s=Ef.test(e.assets[0]||"")&&e.assets.length===1,n=Td.filter(r=>t.includes(r.id)).map(r=>({value:r.id,label:s&&qx[r.id]||r.label}));return l`
      <div class="flex flex-col gap-1.5">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Placement</span>
        <lc-segmented size="sm" block data-placement .value=${e.placement} .options=${n}
          @change=${r=>this._setPlacement(r.detail.value)}></lc-segmented>
      </div>
    `},_renderPublished(e){return l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] text-muted">${e.publishedAt?`Published ${If(e.publishedAt)}`:"Published"}</span>
        ${e.permalink?l`<lc-link class="text-[11px]" href=${e.permalink} external label="View on Instagram"></lc-link>`:""}
      </div>
    `},_renderActions(e,t,s,n){let r=A.blockers(e,t.id),o=!!this._pending||!!this.publishing[e.id],i=A.connection(t)==="connected";return l`
      <div class="flex items-center gap-2 flex-wrap">
        ${n?l`<lc-badge soft size="xs" data-quota variant=${n.used>=n.total?"danger":"success"}>${n.used} of ${n.total} today</lc-badge>`:""}
        <span class="flex-1"></span>
        ${i?l`<lc-button size="xs" ghost title=${r[0]||""} ?disabled=${r.length>0||o}
              @click=${()=>this._publish(t.id)}>
              <lc-icon name=${s?"rotate-ccw":"send"} size="12"></lc-icon> ${s?"Retry":"Publish to this account"}
            </lc-button>`:l`<lc-button size="xs" ghost @click=${()=>N(`social://account/${t.id}`)}>Open account</lc-button>`}
      </div>
    `},_renderQuotaActions(e,t,s){let n=A.connection(t)==="connected"?A.accountFor(t):null;if(!n)return this._renderActions(e,t,s,null);let r=()=>this._renderActions(e,t,s,null);return mo(A.quota(n.id),o=>this._renderActions(e,t,s,o),{loading:r,error:r})},_renderTarget(e,t){let s=e.publications[t.id]||{},n=this.publishing[e.id],r=n?.profileId===t.id?n:this._pending===t.id?{profileId:t.id,stage:"hosting"}:null,o=s.error||this._errors[`${e.id}:${t.id}`]||"",i=this._status(e,t,{running:r,error:o});return l`
      <div class="flex flex-col gap-2" data-profile=${t.id}>
        <div class="flex items-center gap-2 min-w-0">
          <lc-avatar size="sm" name=${t.displayName||t.handle} src=${t.avatar||""}></lc-avatar>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-medium text-default truncate">@${Kx(t)}</span>
            <span class="text-[11px] text-muted truncate">${Bx[A.connection(t)]||""}</span>
          </div>
          <lc-badge soft dot size="xs" variant=${i.variant}>${i.label}</lc-badge>
        </div>
        ${s.mediaId&&!r?this._renderPublished(s):l`
            ${o&&!r?l`<lc-alert variant="error">${o}</lc-alert>`:""}
            ${s.jobId?l`<span class="text-[11px] text-muted">Queued for ${If(s.dueAt)}</span>`:""}
            ${r?"":this._renderQuotaActions(e,t,o)}
          `}
      </div>
    `},render(){let e=this.post;if(!e)return"";let t=e.profileIds.map(n=>this.profiles.find(r=>r.id===n)).filter(Hx);if(!t.length)return"";let s=t.some(n=>!e.publications[n.id]?.mediaId);return l`
      <div class="flex flex-col gap-3">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Account</span>
        ${t.map(n=>this._renderTarget(e,n))}
        ${A.available()?"":l`<span class="text-[11px] text-muted">Publishing needs the host\u2019s Instagram provider; none is connected yet.</span>`}
        ${s?this._renderPlacement(e):""}
      </div>
    `}});var Gx=(e,t)=>A.fetchPostStats(e,t),Qx=e=>A.importerAvailable(e),Jx=new Set(["series","planning","insights","studio","library"]),Ft=e=>Jx.has(e),Xx=dt.map(e=>({value:e.id,label:e.label})),En=/\.(mp4|webm|mov|mkv)$/i,Zx=/\.(png|jpe?g|webp|gif|avif)$/i,e$=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,t$=/^(The caption|Add an image or a video)/,s$=[["9:16",9/16],["4:5",4/5],["1:1",1],["16:9",16/9],["3:4",3/4],["4:3",4/3],["1.91:1",1.91]],n$=[{id:"hosting",label:"Hosted"},{id:"container",label:"Container created"},{id:"processing",label:"Instagram is processing the media"},{id:"publishing",label:"Published"}],r$=(e,t)=>{let s=e/t,n=s$.find(([,r])=>Math.abs(r-s)/r<.02);return n?n[0]:`${e}x${t}`},Of=e=>(String(e||"").match(e$)||[]).length,ho=e=>e.toLocaleString("en-US"),o$=e=>bt(e||"",Ce()),i$=(e,t)=>e?at(e,t||"",Ce()):null,Ha=e=>e!==void 0,a$=(e,t)=>{if(!t)return e;let s=n=>Object.entries(t.publications).some(([r,o])=>o[n]&&o[n]!==e.publications[r]?.[n]);return{...e,publications:t.publications,remoteMedia:t.remoteMedia,...s("mediaId")||s("error")?{status:t.status,postedAt:t.postedAt,postedUrls:{...e.postedUrls,...t.postedUrls}}:{}}},Cf=e=>new URLSearchParams(String(e||"").split("?")[1]||"").get("tab")||"",l$=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:Ce()})}catch{return t.toLocaleString()}},Mf=I({tag:"social-post-editor-view",props:{_saveTimer:u.object({reactive:!1,defaultValue:null}),_inflightSave:u.object({reactive:!1,defaultValue:null}),_focusTab:u.string({reactive:!1,defaultValue:""}),_reloadSeq:u.number({reactive:!1,defaultValue:0}),uri:"",id:"",postId:"",post:u.object(),profiles:u.array({defaultValue:[],sync:"social"}),pickerOpen:!1,saving:!1,savedAt:0,error:"",slideIndex:0,dragFrom:-1,downloading:!1,experiments:u.array({defaultValue:[],sync:"social"}),posts:u.array({defaultValue:[],sync:"social"}),metricsDraft:u.object({defaultValue:{}}),fetchingStats:!1,statsError:"",canFetchStats:!1,assetUrls:u.object({defaultValue:{}}),settings:u.object({defaultValue:{}}),activeProfile:u.object(),tagDraft:"",seoDraft:"",activeChannel:"base",publishing:u.object({defaultValue:{},sync:"social"}),_pickMode:"add",_mediaFacts:u.object({defaultValue:null}),_releaseEdits:u.object({reactive:!1,defaultValue:null}),_connecting:u.object({reactive:!1,defaultValue:!0})},_assetUrl(e){return this.assetUrls[e]||""},async _refreshAssetUrls(){let e=this.post,t=[...e?.assets||[],...e?.coverUri?[e.coverUri]:[]];if(!t.length){this.assetUrls={};return}this.assetUrls=await At(t),await this._probeMedia()},async _probeMedia(){let e=this.post?.assets[0]||"";if(!e){this._mediaFacts=null;return}if(this._mediaFacts?.uri===e)return;let t=await ds(e),s=t?await Kl(t,En.test(e)?"video":"image"):{};this.post?.assets[0]===e&&(this._mediaFacts={uri:e,...s})},_holdEdits(){this._releaseEdits?.(),this._releaseEdits=this.postId?A.holdPostEdits(this.postId,()=>this._flushSave()):null},async connected(){if(this._connecting=!0,!(await ce()).ready)return;await A.refresh();let e=this._postUri();this.postId=this._idFromUri(e),this._focusTab=Cf(e),await this._load(),this._connecting=!1,Qx("yt-dlp").then(t=>{this.canFetchStats=t}).catch(()=>{}),this.$own([Ee.on(()=>this._reload())]),this.$own(ge(Pe,()=>this._reload()))},_postUri(){return this.uri?this.uri:this.id?`social://post/${this.id}`:""},disconnected(){this._saveTimer&&clearTimeout(this._saveTimer),this._releaseEdits?.(),this._releaseEdits=null},willUpdate({changedProps:e}){if(e.has("uri")||e.has("id")){let t=this._postUri();this._focusTab=Cf(t);let s=this._idFromUri(t);s!==this.postId&&(this.postId=s,this._connecting||A.refresh().then(()=>this._load()).catch(()=>this._load()))}},updated(){if(this._focusTab!=="comments")return;let e=this.querySelector("[data-section=comments]");e&&(this._focusTab="",e.scrollIntoView({block:"start",behavior:"smooth"}))},_idFromUri(e){let t=String(e||"").match(/social:\/\/post\/([^?]+)/);return t?decodeURIComponent(t[1]):""},async _load(){if(this.error="",this.activeChannel="base",await dr(),this.settings=await Vn(),this.activeProfile=await pr()||null,!this.postId||this.postId==="new"){let t=Pt({title:"New post"});await Ot(t),this.postId=t.id,this._holdEdits(),N(`social://post/${t.id}`),this.post=await Be(t.id),this._refreshAssetUrls();return}this._holdEdits();let e=await Be(this.postId);if(!e){this.error=`Post ${this.postId} not found.`;return}this.post=e,this._refreshAssetUrls()},async _reload(){if(!this.postId)return;let e=++this._reloadSeq,t=await Be(this.postId);e===this._reloadSeq&&(t&&(this.post=t),this._refreshAssetUrls())},_patch(e){this.post={...this.post||{},...e},this._scheduleSave()},_scheduleSave(){this._saveTimer&&clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>{this._saveTimer=null,this._save()},600)},async _save(){let e=this.post;if(!e?.id)return;this.saving=!0;let t=Be(e.id).then(s=>Ot(a$(e,s)));this._inflightSave=t;try{await t,this.savedAt=Date.now()}catch(s){this.error=s?.message||String(s)}this._inflightSave===t&&(this._inflightSave=null),this.saving=!1},async _flushSave(){if(this._saveTimer)return clearTimeout(this._saveTimer),this._saveTimer=null,this._save();this._inflightSave&&await this._inflightSave.catch(()=>null)},async _delete(){let e=this.post;e?.id&&await q.confirm(`Delete post "${e.title}"? This cannot be undone.`)&&(await A.deletePost(e.id),N("social://posts"))},async _saveHookToLibrary(){let e=this.post;if(e)try{await W.saveHookToLibrary(e)}catch(t){this.error=t?.message||String(t)}},_toggleProfile(e){let t=this.post,s=new Set(t?.profileIds||[]);s.has(e)?s.delete(e):s.add(e),this._patch({profileIds:[...s]})},_removeAsset(e){let t=this.post;this._patch({assets:(t?.assets||[]).filter(s=>s!==e)})},_openPicker(e){this._pickMode=e,this.pickerOpen=!0},_addAssetsFromPick(e){let t=this.post,s=Array.isArray(e?.uris)?e.uris:e?.uri?[e.uri]:[];if(this._pickMode==="cover"||this._pickMode==="replace"){s.length&&this._patch(this._pickMode==="cover"?{coverUri:s[0]}:{assets:s}),this.pickerOpen=!1,this._pickMode="add";return}let n=t?.assets||[],r=[...n];for(let o of s)o&&!r.includes(o)&&r.push(o);r.length!==n.length&&this._patch({assets:r}),this.pickerOpen=!1},_addAsset(e){let t=this.post;if(!e||(t?.assets||[]).includes(e)){this.pickerOpen=!1;return}this._patch({assets:[...t?.assets||[],e]}),this.pickerOpen=!1},_setStatus(e){let t=this.post;if(!t)return;let s=Mt(t,e);this._patch({status:s.status,postedAt:s.postedAt,scheduledAt:e==="scheduled"?s.scheduledAt:null})},_setPlacement(e){if(!(!this.post||this.post.placement===e))return this._patch({placement:e}),this._flushSave()},_hasInstagramTarget(e){return e.profileIds.some(t=>this.profiles.find(s=>s.id===t)?.platform==="instagram")},_hasPublishedMedia(e){return A.available()&&Object.values(e.publications).some(t=>t.mediaId)},_handleOf(e){let t=this.profiles.find(s=>s.id===e);return String(t?.handle||t?.displayName||e).replace(/^@+/,"")},_remoteThumb(){let e=this.post;return e&&!e.assets.length&&e.remoteMedia?.thumbnailUrl||""},_setScheduledDateTime(e,t){this._patch({scheduledAt:i$(e,t)})},_setPostedUrl(e,t){let s=this.post;this._patch({postedUrls:{...s?.postedUrls||{},[e]:t}})},_captionLimits(){let e=this.post,t=this.profiles,s=(e?.profileIds||[]).map(n=>t.find(r=>r.id===n)).filter(Boolean).map(n=>re(n.platform).captionLimit).filter(n=>n>0);return s.length?Math.min(...s):null},_channels(){let e=this.post,t=this.profiles||[],s=(e?.profileIds||[]).map(o=>t.find(i=>i.id===o)).filter(Ha).map(o=>o.platform),n=new Set([...s,...Object.keys(e?.captions||{})]);return["base",...ct.map(o=>o.id).filter(o=>n.has(o))]},_activeCaptionGet(){let e=this.post;return this.activeChannel==="base"?e?.body||"":e?.captions&&e.captions[this.activeChannel]||""},_activeCaptionSet(e){if(this.activeChannel==="base"){this._patch({body:e});return}let t={...this.post?.captions||{}};e?t[this.activeChannel]=e:delete t[this.activeChannel],this._patch({captions:t})},_setChannel(e){if(e&&e!=="base"){let t={...this.post?.captions||{}};t[e]==null&&(t[e]=this.post?.body||"",this._patch({captions:t}))}this.activeChannel=e},_limitForChannel(){if(this.activeChannel==="base")return this._captionLimits();let e=re(this.activeChannel).captionLimit;return e>0?e:null},_renderChannelTabs(){let e=this.post,t=this._channels(),s=r=>(r==="base"?e?.body||"":(e?.captions||{})[r]||"").length,n=ct.filter(r=>r.captionLimit!==0&&r.id!=="custom"&&!t.includes(r.id));return l`
      <div class="flex items-center gap-1 flex-wrap">
        ${t.map(r=>{let o=this.activeChannel===r,i=r==="base"?{label:"Base",icon:"layers"}:re(r);return l`
            <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${o?"bg-primary text-inverse border-primary":"bg-surface-darker text-muted border-dim hover:text-default"}"
              @click=${()=>this._setChannel(r)}>
              <lc-icon name=${i.icon} size="12"></lc-icon>
              <span>${i.label}</span>
              <span class="opacity-60 tabular-nums">${s(r)}</span>
            </button>
          `})}
        ${n.length?l`
          <lc-select size="sm" placeholder="+ platform" .value=${""}
            .options=${n.map(r=>({label:r.label,value:r.id}))}
            @change=${r=>{r.detail.value&&this._setChannel(r.detail.value)}}></lc-select>
        `:""}
      </div>
    `},_renderHeader(){let e=this.post,t=Kt(e.status);return l`
      <header class="flex items-center gap-3 flex-wrap" data-strip>
        <input type="text" class="bg-transparent border-0 outline-none text-lg font-semibold text-default flex-1 min-w-[200px]"
          placeholder="Post title"
          .value=${e.title||""}
          @input=${s=>this._patch({title:s.target.value})} />
        <lc-badge soft dot size="sm" variant=${t.variant} data-status=${e.status}>${t.label}</lc-badge>
        <span class="text-[11px] text-muted" data-saved>${this.saving?"Saving":this.savedAt?"Saved":""}</span>
        <lc-button size="sm" ghost @click=${()=>this._delete()}>
          <lc-icon name="trash-2" size="13"></lc-icon> Delete
        </lc-button>
      </header>
    `},_instagramCaption(){let e=this.post;return String(e.captions.instagram||e.body||"")},async _useHook(){let e=this.post;if(!e)return;let t=String(e.hook||"").trim();if(!t&&Ft("planning")&&(t=String((await X.bestHook())?.hook||"").trim()),!t){q.message("Write a hook under Strategy first.",{kind:"warning"});return}let s=this._activeCaptionGet(),[n="",...r]=s.split(`
`);n.trim()!==t&&this._activeCaptionSet(n.trim()?`${t}
${s}`:[t,...r].join(`
`))},_useDefaultHashtags(){let e=this.post,t=this.profiles.find(r=>e.profileIds.includes(r.id)&&r.defaultHashtags.length)||this.activeProfile,s=(t?.defaultHashtags||[]).map(r=>`#${String(r).replace(/^#+/,"")}`).filter(r=>!this._captionHas(r));if(!s.length){q.message(t?.defaultHashtags.length?"The default hashtags are already in.":"Set default hashtags on the account first.",{kind:"info"});return}let n=this._activeCaptionGet();this._activeCaptionSet(`${n.trimEnd()}${n.trim()?`

`:""}${s.join(" ")}`)},_renderCaption(){let e=this._limitForChannel()||re("instagram").captionLimit,t=re(this.activeChannel==="base"?"instagram":this.activeChannel).hashtagLimit||re("instagram").hashtagLimit,s=this._activeCaptionGet(),n=s.length,r=Of(s),o=this.activeChannel==="base",i=o?"":re(this.activeChannel).label;return l`
      <div class="flex flex-col gap-2">
        ${this._renderChannelTabs()}
        <lc-textarea
          rows="10"
          fullWidth
          resize="vertical"
          data-caption
          placeholder=${o?"Write your caption. Use #hashtags inline.":`Caption for ${i}; swap in this platform's handles and tags.`}
          .value=${s}
          @input=${a=>this._activeCaptionSet(a.detail.value)}></lc-textarea>
        <div class="flex items-center gap-3 flex-wrap">
          <span class="text-[11px] tabular-nums ${n>e?"text-danger":"text-muted"}" data-count="chars">${ho(n)} of ${ho(e)}</span>
          <span class="text-[11px] tabular-nums ${r>t?"text-danger":"text-muted"}" data-count="hashtags">${r} of ${t} hashtags</span>
          <span class="flex-1"></span>
          <lc-button size="xs" @click=${()=>this._useHook()}>Use the hook</lc-button>
          <lc-button size="xs" @click=${()=>this._useDefaultHashtags()}>Default hashtags</lc-button>
        </div>
        ${o?"":l`<span class="text-[10px] text-muted">Leave empty to fall back to the Base caption when posting to ${i}.</span>`}
        ${this._renderCaptionTools()}
      </div>
    `},_captionHas(e){let t=String(e||"").trim();if(!t)return!1;let s=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(^|\\s)${s}(?=\\s|$)`,"i").test(this._activeCaptionGet())},_toggleCaptionToken(e){let t=String(e||"").trim();if(!t)return;let s=this._activeCaptionGet(),n;if(this._captionHas(t)){let r=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");n=s.replace(new RegExp(`\\s*${r}(?=\\s|$)`,"i"),"")}else n=s.trimEnd()+(s.trim()?" ":"")+t;n=n.replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,`

`),this._activeCaptionSet(n)},async _addHashtag(){let e=String(this.tagDraft||"").trim().replace(/^#/,"");if(!e)return;let t=e.replace(/\s+/g,""),s=this.activeProfile;if(!s?.id)return;let n=Array.isArray(s.defaultHashtags)?s.defaultHashtags:[];if(!n.some(r=>r.replace(/^#/,"").toLowerCase()===t.toLowerCase())){let r={...s,defaultHashtags:[...n,t]};this.activeProfile=r,await Ct(r)}this.tagDraft="",this._toggleCaptionToken(`#${t}`)},async _addSeoKeyword(){let e=String(this.seoDraft||"").trim();if(!e)return;let t=this.settings||{},s=Array.isArray(t.seoKeywords)?t.seoKeywords:[];s.some(n=>n.toLowerCase()===e.toLowerCase())||(this.settings={...t,seoKeywords:[...s,e]},await Bn(this.settings)),this.seoDraft="",this._toggleCaptionToken(e)},_renderChip(e,t){let s=this._captionHas(e);return l`
      <button
        class="text-[11px] px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${s?"bg-accent text-accent-fg border-accent":"bg-surface-darker text-muted border-dim hover:text-default"}"
        @click=${()=>this._toggleCaptionToken(e)}>${t}</button>
    `},_renderCaptionTools(){let e=this.activeProfile,t=this.settings||{},s=(Array.isArray(e?.defaultHashtags)?e.defaultHashtags:[]).map(r=>`#${String(r).replace(/^#/,"")}`),n=Array.isArray(t.seoKeywords)?t.seoKeywords:[];return l`
      <div class="flex flex-col gap-2 mt-1 rounded-md border border-dim bg-surface-darker/40 p-2">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">Hashtags</span>
          <div class="flex flex-wrap items-center gap-1">
            ${s.length?s.map(r=>this._renderChip(r,r)):l`<span class="text-[11px] text-muted">No profile hashtags yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add tag"
              class="w-24"
              .value=${this.tagDraft||""}
              @input=${r=>{this.tagDraft=r.detail.value}}
              @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addHashtag())}}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${()=>this._addHashtag()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">SEO keywords</span>
          <div class="flex flex-wrap items-center gap-1">
            ${n.length?n.map(r=>this._renderChip(r,r)):l`<span class="text-[11px] text-muted">No SEO keywords yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add keyword"
              class="w-32"
              .value=${this.seoDraft||""}
              @input=${r=>{this.seoDraft=r.detail.value}}
              @keydown=${r=>{r.key==="Enter"&&(r.preventDefault(),this._addSeoKeyword())}}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${()=>this._addSeoKeyword()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
      </div>
    `},_isCarousel(){let e=this.post;return e?.format==="carousel"||(e?.assets||[]).length>1},_moveAsset(e,t){let s=[...this.post.assets||[]];if(e<0||t<0||e>=s.length||t>=s.length||e===t)return;let[n]=s.splice(e,1);s.splice(t,0,n),this._patch({assets:s})},async _collectSlideFiles(){let t=this.post.assets||[],s=[],n=0;for(let r of t){n++;let o=await ds(r);if(!o)continue;let i=(r.split(".").pop()||"png").toLowerCase();s.push({name:`${String(n).padStart(2,"0")}.${i}`,blob:o})}return s},_slug(){return(this.post.title||"carousel").replace(/[^a-z0-9]+/gi,"-").toLowerCase()},_triggerDownload(e,t){let s=document.createElement("a");s.href=URL.createObjectURL(e),s.download=t,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)},async _downloadEachSlide(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();for(let t of e)this._triggerDownload(t.blob,`${this._slug()}-${t.name}`),await new Promise(s=>setTimeout(s,250))}finally{this.downloading=!1}}},async _downloadZip(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();if(!e.length)return;this._triggerDownload(await tc(e),`${this._slug()}.zip`)}finally{this.downloading=!1}}},_renderAssets(){let e=this.post,t=e.assets||[];return this._isCarousel()?this._renderCarousel(t):l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Assets (${t.length})</label>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2">
          ${this._remoteThumb()?l`
            <div class="relative rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
              <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${e.title||""} loading="lazy" />
            </div>
          `:""}
          ${t.map(s=>{let n=/\.(mp4|webm|mov|mkv)$/i.test(s);return l`
              <div class="relative group rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
                ${n?l`
                  <div class="absolute inset-0 flex items-center justify-center text-muted">
                    <lc-icon name="film" size="32" class="opacity-60"></lc-icon>
                  </div>
                `:l`
                  <div class="absolute inset-0" style="background-image:url(${this._assetUrl(s)});background-size:cover;background-position:center;"></div>
                `}
                <div class="absolute bottom-1 left-1 right-1 text-[9px] text-white bg-black/70 px-1.5 py-0.5 rounded font-mono truncate">${s.split("/").pop()}</div>
                <button class="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer"
                  title="Remove" @click=${()=>this._removeAsset(s)}>
                  <lc-icon name="x" size="11"></lc-icon>
                </button>
              </div>
            `})}
          ${Ft("library")?l`
            <button class="flex flex-col items-center justify-center gap-1 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="aspect-ratio:1/1;"
              @click=${()=>this._openPicker("add")}>
              <lc-icon name="plus" size="22"></lc-icon>
              <span class="text-[10px]">Add asset</span>
            </button>
          `:""}
        </div>
      </div>
    `},_renderCarousel(e){let t=this.post,s=Math.max(0,Math.min(this.slideIndex,e.length-1)),n=e[s],r=n&&/\.(mp4|webm|mov|mkv)$/i.test(n);return l`
      <div class="flex flex-col gap-2.5">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Carousel · ${e.length} slide${e.length===1?"":"s"}</label>
          <div class="flex items-center gap-1.5">
            ${t.carouselSlug?l`
              <lc-button size="xs" variant="ghost" @click=${()=>N(`studio://project/${t.carouselSlug}`)}>
                <lc-icon name="pencil" size="12"></lc-icon> Edit slides
              </lc-button>
            `:""}
            <lc-join>
              <lc-button size="xs" border ?disabled=${this.downloading} @click=${()=>this._downloadEachSlide()}>
                <lc-icon name="download" size="12"></lc-icon> ${this.downloading?"Downloading\u2026":"Download all"}
              </lc-button>
              <lc-button size="xs" border ?disabled=${this.downloading} title="Download as .zip" @click=${()=>this._downloadZip()}>
                <lc-icon name="file-archive" size="12"></lc-icon>
              </lc-button>
            </lc-join>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-[300px] rounded-xl overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:4/5;">
          ${n&&!r?l`
            <div class="absolute inset-0" style="background-image:url(${this._assetUrl(n)});background-size:cover;background-position:center;"></div>
          `:!n&&this._remoteThumb()?l`
            <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${t.title||""} loading="lazy" />
          `:l`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${r?"film":"image"} size="36" class="opacity-40"></lc-icon>
            </div>
          `}
          ${e.length>1?l`
            <button class="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
              @click=${()=>this.slideIndex=(s-1+e.length)%e.length}>
              <lc-icon name="chevron-left" size="16"></lc-icon>
            </button>
            <button class="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center"
              @click=${()=>this.slideIndex=(s+1)%e.length}>
              <lc-icon name="chevron-right" size="16"></lc-icon>
            </button>
          `:""}
          ${e.length?l`<div class="absolute top-2 right-2 text-[10px] text-white bg-black/60 px-2 py-0.5 rounded-full">${s+1}/${e.length}</div>`:""}
        </div>

        ${e.length>1?l`
          <div class="flex items-center justify-center gap-1.5">
            ${e.map((o,i)=>l`
              <span class="w-1.5 h-1.5 rounded-full ${i===s?"bg-primary":"bg-surface-light"}"
                @click=${()=>this.slideIndex=i}></span>
            `)}
          </div>
        `:""}

        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          ${e.map((o,i)=>{let a=/\.(mp4|webm|mov|mkv)$/i.test(o);return l`
              <div class="relative group flex-shrink-0 rounded-md overflow-hidden border-2 ${i===s?"border-primary":"border-dim"} bg-surface-darker cursor-pointer"
                style="width:54px;height:67px;" draggable="true"
                @click=${()=>this.slideIndex=i}
                @dragstart=${()=>this.dragFrom=i}
                @dragover=${c=>c.preventDefault()}
                @drop=${c=>{c.preventDefault(),this._moveAsset(this.dragFrom,i),this.dragFrom=-1}}>
                ${a?l`<div class="absolute inset-0 flex items-center justify-center text-muted"><lc-icon name="film" size="18"></lc-icon></div>`:l`<div class="absolute inset-0" style="background-image:url(${this._assetUrl(o)});background-size:cover;background-position:center;"></div>`}
                <span class="absolute top-0.5 left-0.5 text-[8px] text-white bg-black/60 px-1 rounded">${i===0?"\u2605":i+1}</span>
                ${t.perSlideCaptions&&(t.slideCaptions||[])[i]?l`<span class="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-primary text-inverse flex items-center justify-center"><lc-icon name="pencil" size="8"></lc-icon></span>`:""}
                <button class="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100"
                  @click=${c=>{c.stopPropagation(),this._removeAsset(o)}}>
                  <lc-icon name="x" size="9"></lc-icon>
                </button>
              </div>
            `})}
          ${Ft("library")?l`
            <button class="flex-shrink-0 flex flex-col items-center justify-center gap-0.5 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="width:54px;height:67px;" @click=${()=>this._openPicker("add")}>
              <lc-icon name="plus" size="16"></lc-icon>
            </button>
          `:""}
        </div>

        ${this._renderSlideCaptions(s,e.length)}
      </div>
    `},_togglePerSlide(e){this._patch({perSlideCaptions:!!e})},_setSlideCaption(e,t){let s=this.post,n=Array.isArray(s?.slideCaptions)?[...s.slideCaptions]:[];for(;n.length<=e;)n.push("");n[e]=t,this._patch({slideCaptions:n})},_renderSlideCaptions(e,t){let s=this.post,n=!!s?.perSlideCaptions,r=(Array.isArray(s?.slideCaptions)?s.slideCaptions[e]:"")||"";return l`
      <div class="flex flex-col gap-2 mt-1 pt-2.5 border-t border-dim">
        <label class="flex items-center justify-between cursor-pointer">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Per-slide captions</span>
          <input type="checkbox" .checked=${n}
            @change=${o=>this._togglePerSlide(o.target.checked)} />
        </label>
        ${n?l`
          <div class="flex items-center justify-between">
            <span class="text-[11px] text-muted">Caption · Slide ${e+1}/${t}</span>
            <span class="text-[10px] text-muted">${r.length} chars</span>
          </div>
          <lc-textarea rows="4" fullWidth resize="vertical"
            placeholder=${`Caption for slide ${e+1}\u2026 Instagram shows this under this image.`}
            .value=${r}
            @input=${o=>this._setSlideCaption(e,o.detail.value)}></lc-textarea>
          <span class="text-[10px] text-muted">Navigate the slides above to caption each one. Empty slides fall back to the main caption.</span>
        `:""}
      </div>
    `},_renderProfiles(){if(!this.profiles.length)return l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Profiles</label>
        <div class="text-[11px] text-muted p-3 border border-dim border-dashed rounded">
          No profiles yet.
          <a class="text-primary cursor-pointer hover:underline"
            @click=${()=>N("social://account/new")}>Add one</a>
        </div>
      </div>
    `;let e=this.post,t=new Set(e.profileIds||[]);return l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Channels (${t.size})</label>
        <div class="flex flex-wrap gap-1.5">
          ${this.profiles.map(s=>{let n=t.has(s.id),r=re(s.platform);return l`
              <button class="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border text-xs font-medium ${n?"bg-primary text-inverse border-primary":"bg-surface-darker text-default border-dim hover:border-primary"}"
                title=${r.label}
                @click=${()=>this._toggleProfile(s.id)}>
                <lc-avatar size="xs" name=${s.displayName||s.handle} src=${s.avatar||""}></lc-avatar>
                <lc-icon name=${r.icon} size="11"></lc-icon>
                <span>${s.handle||s.displayName}</span>
              </button>
            `})}
        </div>
      </div>
    `},_renderSchedule(){let e=this.post,{date:t,time:s}=o$(e.scheduledAt),n=Object.entries(e.publications).filter(([,r])=>r.jobId);return l`
      <div class="flex flex-col gap-1.5" data-section="when">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">When <span class="text-muted/70 normal-case">(${rc(Ce())})</span></label>
        <div class="flex items-center gap-2">
          <input type="date" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default flex-1"
            .value=${t}
            @change=${r=>this._setScheduledDateTime(r.target.value,s)} />
          <input type="time" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
            .value=${s}
            @change=${r=>this._setScheduledDateTime(t,r.target.value)} />
        </div>
        ${e.status==="scheduled"?l`
          <div class="flex flex-col gap-1">
            ${n.map(([r,o])=>l`
              <span class="text-[11px] text-muted">Queued for ${l$(o.dueAt)} on @${this._handleOf(r)}</span>
            `)}
            <lc-button size="xs" variant="ghost" class="self-start" @click=${()=>this._setStatus("draft")}>
              <lc-icon name="calendar-x" size="12"></lc-icon> Unschedule
            </lc-button>
          </div>
        `:l`<span class="text-[11px] text-muted">Schedule puts the post in the queue for this time.</span>`}
      </div>
    `},_renderPostedUrls(){let e=this.post,t=this.profiles,s=(e.profileIds||[]).map(n=>t.find(r=>r.id===n)).filter(Ha);return s.length?l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Posted URLs</label>
        <div class="flex flex-col gap-2">
          ${s.map(n=>{let r=re(n.platform);return l`
              <div class="flex flex-col gap-1">
                <div class="inline-flex items-center gap-1 text-[11px] text-muted">
                  <lc-icon name=${r.icon} size="11"></lc-icon>
                  <span class="truncate">${n.handle||n.displayName}</span>
                </div>
                <lc-input type="url" size="sm" fullWidth
                  placeholder="https://…"
                  .value=${(e.postedUrls||{})[n.id]||""}
                  @input=${o=>this._setPostedUrl(n.id,o.detail.value)}></lc-input>
              </div>
            `})}
        </div>
      </div>
    `:""},_seriesOptions(){return ff(this.posts)},_seriesSelectOptions(){let e=String(this.post?.series||""),t=[{value:"",label:"None"},...Z.listSeries().map(s=>({value:s.id,label:s.title}))];return e&&!t.some(s=>s.value===e)&&t.push({value:e,label:e}),t},async _createExperiment(){let e=this.post,t=fr({title:e.series?`${e.series} experiment`:"New experiment"});await hr(t),this._patch({experimentId:t.id,variant:t.variants?.[0]||null}),N(`social://experiment/${t.id}`)},_renderStrategy(){let e=this.post,t=this.experiments.filter(o=>o.status==="running"),s=this.experiments.find(o=>o.id===e.experimentId),n=[{value:"",label:"None"},...t.map(o=>({value:o.id,label:o.title}))];e.experimentId&&!t.some(o=>o.id===e.experimentId)&&s&&n.push({value:s.id,label:`${s.title} (concluded)`});let r=s?[{value:"",label:"-"},...(s.variants||[]).map(o=>({value:o,label:o}))]:[];return l`
      <div class="flex flex-col gap-2.5">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Series</span>
          ${Ft("series")?l`
            <lc-select size="sm" fullWidth .value=${String(e.series||"")} .options=${this._seriesSelectOptions()}
              @change=${o=>this._patch({series:o.detail.value||null})}></lc-select>
          `:l`
            <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
              list="series-options" placeholder="e.g. places-pt"
              .value=${e.series||""}
              @change=${o=>this._patch({series:o.target.value.trim()||null})} />
            <datalist id="series-options">
              ${this._seriesOptions().map(o=>l`<option value=${o}></option>`)}
            </datalist>
          `}
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex items-center justify-between">
            <span class="text-[10px] text-muted">Hook</span>
            ${e.hook&&Ft("insights")?l`
              <button class="text-[10px] text-primary hover:underline inline-flex items-center gap-0.5"
                @click=${()=>this._saveHookToLibrary()}>
                <lc-icon name="bookmark-plus" size="10"></lc-icon> Save to library
              </button>
            `:""}
          </div>
          <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
            placeholder="Auto-derived from caption"
            .value=${e.hook||""}
            @change=${o=>this._patch({hook:o.target.value.trim()||null})} />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] text-muted">Objective</span>
          <lc-select size="sm" fullWidth .value=${e.objective||""}
            .options=${[{value:"",label:"None"},...Zl.map(o=>({value:o.id,label:o.label}))]}
            @change=${o=>this._patch({objective:o.detail.value||null})}></lc-select>
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex items-center justify-between">
            <span class="text-[10px] text-muted">Experiment</span>
            <button class="text-[10px] text-primary hover:underline inline-flex items-center gap-0.5"
              @click=${()=>this._createExperiment()}>
              <lc-icon name="plus" size="10"></lc-icon> New
            </button>
          </div>
          <lc-select size="sm" fullWidth .value=${e.experimentId||""}
            .options=${n}
            @change=${o=>this._patch({experimentId:o.detail.value||null,variant:null})}></lc-select>
          ${s?l`
            <a class="text-[10px] text-muted hover:text-primary hover:underline mt-0.5"
              @click=${()=>N(`social://experiment/${s.id}`)}>
              Edit hypothesis & variants ↗
            </a>
          `:""}
        </div>
        ${s?l`
          <div class="flex flex-col gap-1">
            <span class="text-[10px] text-muted">Variant</span>
            <lc-select size="sm" fullWidth .value=${e.variant||""}
              .options=${r}
              @change=${o=>this._patch({variant:o.detail.value||null})}></lc-select>
          </div>
        `:""}
      </div>
    `},_logSnapshot(){let e=this.post,t=this.metricsDraft||{},s={at:new Date().toISOString(),views:Number(t.views)||0,likes:Number(t.likes)||0,comments:Number(t.comments)||0,saves:Number(t.saves)||0,shares:Number(t.shares)||0,follows:Number(t.follows)||0};this._patch({metrics:[...e.metrics||[],s]}),this.metricsDraft={}},async _fetchStats(){let e=this.post,t=Object.values(e.postedUrls||{}).find(Boolean);if(!t){this.statsError="Add a posted URL first.";return}this.statsError="",this.fetchingStats=!0;try{let s=await Gx(t),n={...this.metricsDraft};for(let r of["views","likes","comments"])s[r]!=null&&(n[r]=String(s[r]));this.metricsDraft=n,s.views==null&&s.likes==null&&s.comments==null&&(this.statsError="Fetched, but the platform exposed no counts. Enter manually.")}catch(s){this.statsError=s?.message||String(s)}finally{this.fetchingStats=!1}},_renderMetrics(){let e=this.post,t=e.metrics||[],s=K(e),n=this.metricsDraft||{},r=Object.values(e.postedUrls||{}).find(Boolean),o=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],i=(a,c)=>{this.metricsDraft={...n,[a]:c}};return l`
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Metrics</label>
          ${r?l`
            <a class="text-[10px] text-primary hover:underline" href=${r} target="_blank" rel="noopener">open ↗</a>
          `:""}
        </div>
        ${this.canFetchStats&&r?l`
          <lc-button size="xs" variant="ghost" fullWidth ?disabled=${this.fetchingStats} @click=${()=>this._fetchStats()}>
            <lc-icon name=${this.fetchingStats?"loader":"download"} size="12"></lc-icon>
            ${this.fetchingStats?"Fetching\u2026":"Fetch views/likes/comments"}
          </lc-button>
        `:""}
        ${this.statsError?l`<div class="text-[10px] text-warning leading-snug">${this.statsError}</div>`:""}
        <div class="grid grid-cols-3 gap-1.5">
          ${o.map(([a,c])=>l`
            <div class="flex flex-col gap-0.5">
              <span class="text-[9px] text-muted">${c}</span>
              <input type="number" min="0" class="bg-surface-darker border border-dim rounded px-1.5 py-1 text-xs text-default w-full"
                placeholder=${s?String(s[a]??0):"0"}
                .value=${n[a]??""}
                @input=${d=>i(a,d.target.value)} />
            </div>
          `)}
        </div>
        <lc-button size="sm" variant="primary" fullWidth @click=${()=>this._logSnapshot()}>
          <lc-icon name="plus" size="12"></lc-icon> Log snapshot
        </lc-button>
        ${t.length?l`
          <div class="flex flex-col gap-1 pt-1 border-t border-dim">
            ${t.length>1?l`
              <lc-sparkline .data=${t.map(a=>Number(a.views)||0)} width="220" height="28" showArea></lc-sparkline>
            `:""}
            ${[...t].reverse().slice(0,5).map(a=>l`
              <div class="flex items-center justify-between text-[10px] text-muted">
                <span>${new Date(a.at).toLocaleString()}</span>
                <span class="text-default">${se(a.views)} views · ${vt(Ze(a))} ER</span>
              </div>
            `)}
          </div>
        `:l`<div class="text-[10px] text-muted">No snapshots yet. Log views at ~24h and ~7d.</div>`}
      </div>
    `},_instagramTargets(){return this.post.profileIds.map(t=>this.profiles.find(s=>s.id===t)).filter(Ha).filter(t=>t.platform==="instagram")},_renderPreview(){let e=this.post,t=e.assets[0]||"",s=En.test(t),n=e.coverUri&&this._assetUrl(e.coverUri)||(t&&!s?this._assetUrl(t):"")||e.remoteMedia?.thumbnailUrl||"",r=this._instagramTargets()[0]||this.profiles.find(a=>e.profileIds.includes(a.id))||null,o=this._instagramCaption().trim(),i=Ft("library");return l`
      <lc-device width="264px" height="540px" data-preview>
        <lc-media-card src=${n} alt=${e.title||""} aspect="240/516">
          ${n?"":l`<lc-icon slot="top" name=${s?"film":"image"} size="28"></lc-icon>`}
          <span slot="bottom" class="flex flex-col gap-1">
            <span class="text-xs font-semibold">@${r?this._handleOf(r.id):"account"}</span>
            <span class="text-[11px] leading-snug whitespace-pre-line line-clamp-5" data-preview-caption>${o||"Your caption shows here as it will read on Instagram."}</span>
          </span>
        </lc-media-card>
      </lc-device>
      <div class="flex items-center justify-center gap-2 flex-wrap">
        ${i?l`<lc-button size="sm" @click=${()=>this._openPicker("replace")}>Change the render</lc-button>`:""}
        ${e.carouselSlug?l`<lc-button size="sm" @click=${()=>N(`studio://project/${e.carouselSlug}`)}>Edit in Projects</lc-button>`:""}
      </div>
    `},_renderCover(){let e=this.post,t=[...new Set([e.coverUri,...e.assets.filter(n=>Zx.test(n))].filter(Boolean))],s=En.test(e.assets[0]||"");return l`
      <lc-card icon="image" heading="Cover" data-section="cover">
        ${e.coverUri&&this._assetUrl(e.coverUri)?l`<a slot="actions" class="text-[11px] text-primary hover:underline" href=${this._assetUrl(e.coverUri)} download="cover.jpg">Download</a>`:""}
        <div class="flex flex-wrap gap-2">
          ${t.map(n=>l`
            <button class="relative w-[72px] rounded-md overflow-hidden border-2 cursor-pointer bg-surface-darker ${n===e.coverUri?"border-primary":"border-dim"}"
              style="aspect-ratio:9/16;" title=${n.split("/").pop()||""} data-cover=${n}
              @click=${()=>this._patch({coverUri:n===e.coverUri?null:n})}>
              <div class="absolute inset-0" style="background-image:url(${this._assetUrl(n)});background-size:cover;background-position:center;"></div>
            </button>
          `)}
          ${Ft("library")?l`
            <button class="w-[72px] flex flex-col items-center justify-center gap-1 text-muted bg-surface-darker border border-dashed border-dim rounded-md cursor-pointer hover:border-primary hover:text-primary"
              style="aspect-ratio:9/16;" @click=${()=>this._openPicker("cover")}>
              <lc-icon name="plus" size="16"></lc-icon>
              <span class="text-[10px]">Pick</span>
            </button>
          `:""}
        </div>
        <span class="text-[11px] text-muted">${s?"The frame Instagram shows before the reel plays.":"The image the grid and the preview show first."}</span>
      </lc-card>
    `},_renderPublish(){let e=this.post;return l`
      <lc-card icon="send" heading="Publish" data-section="publish">
        ${this._renderProfiles()}
        ${this._hasInstagramTarget(e)?l`
          <social-post-publish-panel
            .post=${e}
            .profiles=${this.profiles}
            @placement-change=${t=>this._setPlacement(t.detail.placement)}
          ></social-post-publish-panel>
        `:""}
        ${this._renderSchedule()}
        <div class="flex flex-col gap-1.5">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Status</label>
          <lc-select size="sm" fullWidth .value=${e.status}
            .options=${Xx}
            @change=${t=>this._setStatus(t.detail.value)}></lc-select>
        </div>
      </lc-card>
    `},_mediaStep(){let e=this.post,t=e.assets.length;if(!t&&!e.remoteMedia)return{id:"media",label:"Add an image or a video",done:!1};if(this._isCarousel())return{id:"media",label:`${t} slides`,done:!0};let s=this._mediaFacts?.uri===e.assets[0]?this._mediaFacts:null,n=En.test(e.assets[0]||""),r=s?.width&&s.height?r$(s.width,s.height):"",o=s?.duration?Math.round(s.duration/1e3):0;return n?{id:"media",label:[r?`Render is ${r}`:"Render added",o?`${o} seconds`:""].filter(Boolean).join(", "),done:!0}:{id:"media",label:r?`Image is ${r}`:"Image added",done:!0}},_readiness(){let e=this.post,{captionLimit:t,hashtagLimit:s}=re("instagram"),n=[this._mediaStep()];if(En.test(e.assets[0]||"")&&n.push({id:"cover",label:"Cover chosen",description:e.coverUri?"":"Pick one under Cover.",done:!!e.coverUri}),e.placement!=="story"){let o=this._instagramCaption(),i=Of(o);n.push({id:"caption",label:"Caption",description:o.trim()?`${ho(o.length)} of ${ho(t)} characters`:"Write the caption.",done:!!o.trim()&&o.length<=t}),n.push({id:"hashtags",label:`Hashtags within ${s}`,description:`${i} of ${s}`,done:i<=s})}if(!A.available())return n;let r=this._instagramTargets();r.length||n.push({id:"account",label:"Pick an Instagram account",description:"Choose one under Publish.",done:!1});for(let o of r)A.blockers(e,o.id).filter(i=>!t$.test(i)).forEach((i,a)=>n.push({id:`${o.id}:${a}`,label:i,description:r.length>1?`@${this._handleOf(o.id)}`:"",done:!1}));return n},_renderStages(e){let t=e.stage==="done",s=n$.map(n=>n.id===e.stage&&e.total&&e.total>1&&e.index!=null?{...n,description:`Item ${e.index+1} of ${e.total}`}:n);return l`
      <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Publishing${this._instagramTargets().length>1?` to @${this._handleOf(e.profileId)}`:""}</label>
      <lc-stepper vertical size="sm" data-stages .steps=${s} current=${t?"":e.stage} state=${t?"done":"running"}></lc-stepper>
    `},_renderChecklist(){let e=this.post,t=this._readiness(),s=t.find(r=>!r.done),n=this.publishing[e.id];return l`
      <lc-card icon="list-checks" heading="Before it goes out" data-section="checklist">
        <lc-stepper vertical size="sm" data-checklist .steps=${t} current=${s?.id||""} state=${s?"idle":"done"}></lc-stepper>
        ${n?this._renderStages(n):""}
      </lc-card>
    `},_renderExperiment(){let e=this.post;if(!e.experimentId)return"";let t=this.experiments.find(r=>r.id===e.experimentId),s=t?t.title:"an experiment",n=e.variant?`, variant ${e.variant}`:"";return l`<lc-alert variant="info" data-experiment>Part of ${s}${n}. Its numbers land in Results after 48 hours.</lc-alert>`},_renderStrategyCard(){let e=this.post;return l`
      <lc-card icon="compass" heading="Strategy">
        ${this._renderStrategy()}
        <div class="flex flex-col gap-1.5">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Tags</label>
          <lc-input type="text" size="sm" fullWidth
            placeholder="comma,separated"
            .value=${(e.tags||[]).join(", ")}
            @input=${t=>this._patch({tags:t.detail.value.split(",").map(s=>s.trim()).filter(Boolean)})}></lc-input>
        </div>
        <div class="text-[10px] text-muted pt-2 border-t border-dim">
          <div>Created ${e.createdAt?new Date(e.createdAt).toLocaleString():"-"}</div>
          <div>Updated ${e.updatedAt?new Date(e.updatedAt).toLocaleString():"-"}</div>
        </div>
      </lc-card>
    `},render(){if(!this.post)return l`
      <div class="w-full h-full flex items-center justify-center text-muted text-sm">
        ${this.error?this.error:"Loading post"}
      </div>
    `;let e=this.post,t=e.status==="posted";return l`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[1320px] mx-auto px-6 pt-4 pb-16 flex flex-col gap-4">
          ${this._renderHeader()}
          ${this.error?l`<lc-alert variant="error">${this.error}</lc-alert>`:""}
          <div class="grid grid-cols-[288px_minmax(0,1fr)_340px] gap-5 items-start max-lg:grid-cols-1">
            <div class="flex flex-col items-center gap-3">${this._renderPreview()}</div>
            <div class="min-w-0 flex flex-col gap-4">
              <lc-card icon="type" heading="Caption" data-section="caption">${this._renderCaption()}</lc-card>
              <lc-card icon="images" heading="Media" data-section="media">${this._renderAssets()}</lc-card>
              ${this._renderCover()}
              ${this._hasPublishedMedia(e)?l`
                <lc-card icon="message-circle" heading="Comments" data-section="comments">
                  <span slot="actions" class="text-[11px] text-muted">On the last published version</span>
                  <social-post-comments-panel .post=${e} .profiles=${this.profiles}></social-post-comments-panel>
                </lc-card>
              `:""}
              ${t?l`
                <lc-card icon="chart-bar" heading="Results" data-section="results">
                  ${this._renderPostedUrls()}
                  ${this._renderMetrics()}
                </lc-card>
              `:""}
            </div>
            <div class="min-w-0 flex flex-col gap-4">
              ${this._renderPublish()}
              ${this._renderChecklist()}
              ${this._renderExperiment()}
              ${this._renderStrategyCard()}
            </div>
          </div>
        </div>

        ${Ft("library")?l`
          <library-asset-picker-modal
            ?open=${this.pickerOpen}
            ?multi=${this._pickMode==="add"&&this._isCarousel()}
            @pick=${s=>this._addAssetsFromPick(s.detail)}
            @close=${()=>{this.pickerOpen=!1,this._pickMode="add"}}>
          </library-asset-picker-modal>
        `:""}
      </div>
    `}});var c$=[{id:"all",label:"All"},...dt.map(e=>({id:e.id,label:e.label})),{id:"needs-metrics",label:"Needs metrics"}],d$=[{value:"updated",label:"Last updated"},{value:"scheduled",label:"Scheduled date"},{value:"title",label:"Title"}],u$=["grid","kanban"],p$=[{value:"here",label:"Made here"},{value:"instagram",label:"On Instagram"}],m$="instagram-sync",Pf=e=>Object.values(e.publications).map(t=>t.publishedAt||"").sort().pop()||e.postedAt||"",h$=[{id:"grid",icon:"layout-grid",label:"Grid"},{id:"kanban",icon:"square-kanban",label:"Kanban"}],ts=e=>{if(!e)return"";let t=new Date(e).getTime();if(!Number.isFinite(t))return"";let s=t-Date.now(),n=Math.abs(s),r=s<0?"ago":"in";return n<6e4?s<0?"just now":"soon":n<36e5?`${r==="ago"?"":"in "}${Math.round(n/6e4)}m${r==="ago"?" ago":""}`:n<864e5?`${r==="ago"?"":"in "}${Math.round(n/36e5)}h${r==="ago"?" ago":""}`:n<30*864e5?`${r==="ago"?"":"in "}${Math.round(n/864e5)}d${r==="ago"?" ago":""}`:new Date(e).toLocaleDateString()},Rf=I({tag:"social-posts-list-view",props:{uri:"",posts:u.array({defaultValue:[],sync:"social"}),profiles:u.array({defaultValue:[],sync:"social"}),scope:u.string({defaultValue:"all",sync:"social"}),instagramSyncedAt:u.object({defaultValue:{},sync:"social"}),syncingInstagram:u.boolean({defaultValue:!1,sync:"social"}),source:"here",statusFilter:"all",search:"",sortBy:"updated",viewMode:"grid",thumbs:u.object({defaultValue:{}})},async connected(){(await ce()).ready&&(await A.refresh(),this._refresh(),this.$own(Ee.on(()=>this._refresh())),this.$own(ge(Pe,()=>this._refresh())),this._applyUriParams())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUriParams()},_applyUriParams(){try{let e=this.uri.split("?")[1];if(!e)return;let t=new URLSearchParams(e);t.get("status")&&(this.statusFilter=t.get("status")||""),t.get("q")&&(this.search=t.get("q")||""),t.get("source")==="instagram"&&this._setSource("instagram");let s=t.get("view");if(s==="calendar"){let n=t.get("date");N(n&&/^\d{4}-\d{2}-\d{2}$/.test(n)?`social://calendar?date=${n}`:"social://calendar");return}s&&u$.includes(s)&&(this.viewMode=s)}catch{}},_refresh(){this._refreshThumbs()},async _refreshThumbs(){let e=this.posts.map(t=>t.coverUri||t.assets?.[0]).filter(t=>t&&!/\.(mp4|webm|mov|mkv)$/i.test(t));e.length&&(this.thumbs={...this.thumbs,...await At(e)})},_setSource(e){this.source=e==="instagram"?"instagram":"here",this.source==="instagram"&&this._sync()},_sync(e){return A.syncRecent(e).catch(t=>q.message(`Instagram: ${t?.message||t}`,{kind:"error"}))},_onInstagram(e){return Object.entries(e.publications).some(([t,s])=>!!s.mediaId&&(this.scope==="all"||t===this.scope))},_inSource(){return this.posts.filter(e=>(this.scope==="all"||e.profileIds.includes(this.scope))&&(this.source==="instagram"?this._onInstagram(e):!e.tags.includes(m$)))},_connectedInScope(){return A.available()?A.scopedProfiles().filter(e=>A.connection(e)==="connected"):[]},_filtered(){let e=this.search.trim().toLowerCase(),t=this.source==="instagram";return this._inSource().filter(s=>t||this.statusFilter==="all"?!0:this.statusFilter==="needs-metrics"?!!qe(s):s.status===this.statusFilter).filter(s=>e?(s.title||"").toLowerCase().includes(e)||(s.body||"").toLowerCase().includes(e)||(s.tags||[]).some(n=>n.toLowerCase().includes(e)):!0).sort((s,n)=>t?Pf(n).localeCompare(Pf(s)):this.sortBy==="title"?(s.title||"").localeCompare(n.title||""):this.sortBy==="scheduled"?(s.scheduledAt||"9999")<(n.scheduledAt||"9999")?-1:1:(n.updatedAt||"")<(s.updatedAt||"")?-1:1)},_statusCounts(){let e=this._inSource(),t={all:e.length,"needs-metrics":0};for(let s of dt)t[s.id]=0;for(let s of e)t[s.status||""]!=null&&t[s.status||""]++,qe(s)&&t["needs-metrics"]++;return t},_profileById(e){return this.profiles.find(t=>t.id===e)},async _create(){let e=Pt({title:"New post",profileIds:this.scope==="all"?[]:[this.scope]});await Ot(e),N(`social://post/${e.id}`)},_open(e){N(`social://post/${e.id}`)},_switchView(e){if(this.viewMode===e)return;this.viewMode=e;let t=(this.uri||"social://posts").split("?")[0],s=new URLSearchParams;e!=="grid"&&s.set("view",e),this.statusFilter&&this.statusFilter!=="all"&&s.set("status",this.statusFilter),this.search&&s.set("q",this.search);let n=s.toString();N(n?`${t}?${n}`:t)},_renderStatusPill(e){let t=Kt(e||"");return l`
      <lc-tag size="sm" variant=${t.variant==="default"?"outlined":t.variant}>
        <lc-icon name=${t.icon} size="10"></lc-icon> ${t.label}
      </lc-tag>
    `},_renderProfileChips(e,t=3){return e?.length?l`
      <div class="flex items-center gap-1 flex-wrap">
        ${e.slice(0,t).map(s=>{let n=this._profileById(s);if(!n)return l`<span class="text-[10px] text-muted">@unknown</span>`;let r=re(n.platform);return l`
            <span class="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-surface-light text-muted">
              <lc-icon name=${r.icon} size="10"></lc-icon>${n.handle||n.displayName}
            </span>
          `})}
        ${e.length>t?l`<span class="text-[10px] text-muted">+${e.length-t}</span>`:""}
      </div>
    `:""},_renderCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),n=t?this.thumbs[t]:"",r=t?"":e.remoteMedia?.thumbnailUrl||"",o=Object.values(e.publications).some(c=>c.mediaId),i=e.format==="carousel"||(e.assets||[]).length>1,a=(e.assets||[]).length;return l`
      <lc-card class="cursor-pointer overflow-hidden" hover gap="none" @click=${()=>this._open(e)}>
        <div class="relative w-full bg-surface-darker ${i?"carousel-cover":""}" style="aspect-ratio:16/9;">
          ${n&&!s?l`
            <div class="absolute inset-0" style="background-image:url(${n});background-size:cover;background-position:center;"></div>
          `:""}
          ${r?l`<img class="absolute inset-0 w-full h-full object-cover" src=${r} alt=${e.title||""} loading="lazy" />`:""}
          ${(!n||s)&&!r?l`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${s?"film":"image"} size="32" class="opacity-30"></lc-icon>
            </div>
          `:""}
          <div class="absolute top-1.5 left-1.5">${this._renderStatusPill(e.status)}</div>
          ${i&&a?l`
            <div class="absolute top-1.5 right-1.5 inline-flex items-center gap-1 text-[10px] text-white bg-black/65 px-1.5 py-0.5 rounded-full">
              <lc-icon name="layers" size="10"></lc-icon> ${a}
            </div>
          `:""}
          ${o?l`
            <div class="absolute bottom-1.5 left-1.5">
              <lc-badge size="xs" variant="primary"><lc-icon name="instagram" size="10"></lc-icon> Instagram</lc-badge>
            </div>
          `:""}
        </div>
        <div class="p-2.5 flex flex-col gap-1">
          <div class="text-sm font-semibold text-default truncate">${e.title||"Untitled"}</div>
          ${e.body?l`<div class="text-[11px] text-muted line-clamp-2 leading-snug">${e.body}</div>`:""}
          <div class="flex items-center justify-between gap-2 mt-1">
            ${this._renderProfileChips(e.profileIds)}
            <span class="inline-flex items-center gap-2 text-[10px] text-muted">
              ${(()=>{let c=K(e),d=qe(e),p=Ht(e);return l`
                  ${e.series?l`<span class="px-1.5 py-0.5 rounded bg-surface-light">${e.series}</span>`:""}
                  ${p?l`<span class="inline-flex items-center gap-0.5 text-default" title=${p.label}><lc-icon name=${p.icon} size="10"></lc-icon>${p.formatted}</span>`:c?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${se(c.views)}</span>`:""}
                  ${d?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics snapshot due (${d})"></span>`:""}
                `})()}
              ${e.status==="scheduled"&&e.scheduledAt?ts(e.scheduledAt):e.status==="posted"&&e.postedAt?ts(e.postedAt):ts(e.updatedAt)}
            </span>
          </div>
        </div>
      </lc-card>
    `},_renderKanbanCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),n=t?this.thumbs[t]:"",r=Kt(e.status),o=e.status==="scheduled"&&e.scheduledAt?ts(e.scheduledAt):e.status==="posted"&&e.postedAt?ts(e.postedAt):ts(e.updatedAt);return l`
      <lc-card hover gap="none" class="cursor-pointer overflow-hidden" @click=${()=>this._open(e)}>
        ${n&&!s?l`
          <div class="w-full h-[80px] bg-surface-darker" style="background-image:url(${n});background-size:cover;background-position:center;"></div>
        `:l`
          <div class="w-full h-[6px]" style="background:${r.color};"></div>
        `}
        <div class="p-2 flex flex-col gap-1">
          <div class="text-[13px] font-semibold text-default leading-tight" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
            ${e.title||"Untitled"}
          </div>
          <div class="flex items-center justify-between gap-2">
            ${this._renderProfileChips(e.profileIds,2)}
            <span class="inline-flex items-center gap-1.5 text-[10px] text-muted whitespace-nowrap">
              ${(()=>{let i=K(e),a=qe(e),c=Ht(e);return l`
                  ${c?l`<span class="inline-flex items-center gap-0.5 text-default" title=${c.label}><lc-icon name=${c.icon} size="10"></lc-icon>${c.formatted}</span>`:i?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${se(i.views)}</span>`:""}
                  ${a?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics due (${a})"></span>`:""}
                `})()}
              ${o}
            </span>
          </div>
        </div>
      </lc-card>
    `},async _handleKanbanMove(e,t){let s=this.posts.find(r=>r.id===e);if(!s||s.status===t)return;let n=Mt(s,t);await Ot(n)},_renderKanban(e){let t=dt.map(s=>({name:s.id,label:s.label,icon:s.icon,color:s.color}));return l`
      <div class="studio-posts-kanban">
        <lc-kanban
          .rows=${e}
          .columns=${t}
          groupByField="status"
          .renderItem=${s=>this._renderKanbanCard(s)}
          .onMove=${(s,n)=>this._handleKanbanMove(s,n)}
          .onSelect=${s=>this._open(s)}
        ></lc-kanban>
      </div>
    `},_renderViewToggle(){return l`
      <div class="inline-flex items-center rounded border border-muted bg-surface overflow-hidden">
        ${h$.map(e=>l`
          <button
            class="px-2 py-1 text-xs flex items-center gap-1 transition-colors ${this.viewMode===e.id?"bg-primary text-inverse":"text-muted hover:bg-surface-light hover:text-default"}"
            title=${e.label}
            @click=${()=>this._switchView(e.id)}>
            <lc-icon name=${e.icon} size="13"></lc-icon>
          </button>
        `)}
      </div>
    `},_renderInstagramAside(){let e=this._connectedInScope();return l`
      <lc-card gap="md" data-instagram-sync>
        <div class="text-[10px] font-semibold tracking-wider uppercase text-muted">On Instagram</div>
        ${e.length?l`
            <div class="flex flex-col gap-1.5">
              ${e.map(t=>l`
                <div class="flex flex-col text-xs">
                  <span class="text-default font-medium">@${t.handle}</span>
                  <span class="text-muted">${this.instagramSyncedAt[t.id]?`Synced ${ts(this.instagramSyncedAt[t.id])}`:"Not synced yet"}</span>
                </div>
              `)}
            </div>
            <lc-button size="sm" variant="ghost" icon="refresh-cw" ?disabled=${this.syncingInstagram} @click=${()=>this._sync({force:!0})}>
              ${this.syncingInstagram?"Syncing":"Sync now"}
            </lc-button>`:l`
            <span class="text-xs text-muted">No Instagram account connected here.</span>
            <lc-button size="sm" variant="ghost" icon="user-plus" @click=${()=>N("social://account/new")}>Connect account</lc-button>`}
      </lc-card>
    `},_renderInstagramEmpty(){return this._connectedInScope().length?this.syncingInstagram?l`<lc-empty-state icon="refresh-cw" description="Reading the posts on Instagram."></lc-empty-state>`:l`<lc-empty-state icon="instagram" description="Nothing on Instagram yet."></lc-empty-state>`:l`<lc-empty-state icon="instagram" description="Connect an Instagram account to see its posts here."></lc-empty-state>`},render(){let e=this._filtered(),t=this._statusCounts(),s=this.source==="instagram",n=this.viewMode==="kanban"&&!s,r=!n;return l`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="mx-auto px-8 pt-6 pb-16 ${n?"max-w-none":"max-w-[1200px]"}">
          <header class="mb-5 flex items-start justify-between gap-4 flex-wrap">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Posts</h1>
              <p class="m-0 text-[13px] text-muted">Plan, schedule, and track everything you publish.</p>
            </div>
            <div class="flex items-center gap-2">
              <lc-segmented size="sm" data-posts-source .value=${this.source} .options=${p$}
                @change=${o=>this._setSource(o.detail.value)}></lc-segmented>
              ${s?"":this._renderViewToggle()}
              <lc-button size="sm" variant="ghost"
                @click=${()=>N("social://account/new")}>
                <lc-icon name="user-plus" size="13"></lc-icon> Connect account
              </lc-button>
              <lc-button size="sm" variant="primary" @click=${()=>this._create()}>
                <lc-icon name="plus" size="13"></lc-icon> New post
              </lc-button>
            </div>
          </header>

          ${r?l`
            <div class="grid grid-cols-[220px_minmax(0,1fr)] gap-6 items-start max-md:grid-cols-1">
              <aside class="sticky top-0">
                ${s?this._renderInstagramAside():l`
                <lc-card gap="md">
                  <div class="flex flex-col gap-2">
                    <div class="text-[10px] font-semibold tracking-wider uppercase text-muted">Status</div>
                    <div class="flex flex-col gap-1">
                      ${c$.map(o=>l`
                        <button class="flex items-center justify-between gap-2 px-2 py-1 rounded text-xs ${this.statusFilter===o.id?"bg-primary text-inverse":"hover:bg-surface-light text-default"}"
                          @click=${()=>this.statusFilter=o.id}>
                          <span>${o.label}</span>
                          <span class="text-[10px] opacity-70 px-1.5 ${this.statusFilter===o.id?"":"bg-surface-light"} rounded-full">${t[o.id]||0}</span>
                        </button>
                      `)}
                    </div>
                  </div>
                </lc-card>
                `}
              </aside>

              <div class="min-w-0 flex flex-col gap-4">
                <div class="flex items-center gap-3 flex-wrap">
                  <div class="flex-1 min-w-[220px]">
                    <lc-input type="search" size="sm" fullWidth
                      placeholder="Search posts…"
                      .value=${this.search}
                      @input=${o=>this.search=o.detail.value}></lc-input>
                  </div>
                  <span class="text-xs text-muted">${e.length} ${e.length===1?"post":"posts"}</span>
                  ${s?"":l`<lc-select size="sm" .value=${this.sortBy} .options=${d$}
                    @change=${o=>this.sortBy=o.detail.value}></lc-select>`}
                </div>

                ${e.length===0&&s?this._renderInstagramEmpty():e.length===0?l`
                  <lc-empty-state icon="send" description=${`No posts ${this.statusFilter==="all"?"yet":"with this status"}.`}>
                    ${this.statusFilter==="all"?l`
                      <lc-button size="sm" variant="primary" @click=${()=>this._create()}>
                        <lc-icon name="plus" size="13"></lc-icon> Create your first post
                      </lc-button>
                    `:l`
                      <lc-button size="sm" variant="ghost" @click=${()=>this.statusFilter="all"}>Show all</lc-button>
                    `}
                  </lc-empty-state>
                `:l`
                  <div class="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
                    ${e.map(o=>this._renderCard(o))}
                  </div>
                `}
              </div>
            </div>
          `:l`
            <div class="flex flex-col gap-4 min-w-0">
              <div class="flex items-center gap-3 flex-wrap">
                <div class="flex-1 min-w-[220px] max-w-[360px]">
                  <lc-input type="search" size="sm" fullWidth
                    placeholder="Search posts…"
                    .value=${this.search}
                    @input=${o=>this.search=o.detail.value}></lc-input>
                </div>
                <span class="text-xs text-muted ml-auto">${e.length} ${e.length===1?"post":"posts"}</span>
              </div>

              ${e.length===0?l`
                <lc-empty-state icon="send" description=${`No posts ${this.statusFilter==="all"?"yet":"with this status"}.`}>
                  ${this.statusFilter==="all"?l`
                    <lc-button size="sm" variant="primary" @click=${()=>this._create()}>
                      <lc-icon name="plus" size="13"></lc-icon> Create your first post
                    </lc-button>
                  `:l`
                    <lc-button size="sm" variant="ghost" @click=${()=>this.statusFilter="all"}>Show all</lc-button>
                  `}
                </lc-empty-state>
              `:this._renderKanban(e)}
            </div>
          `}
        </div>
      </div>
    `}});j("lc-badge",mm);j("lc-bar-chart",bm);j("lc-calendar",wm);j("lc-container",vm);j("lc-device",xm);j("lc-draggable",$m);j("lc-droparea",km);j("lc-grid",Sm);j("lc-icon",Pm);j("lc-alert",Rm);j("lc-avatar",Nm);j("lc-card",jm);j("lc-empty-state",Fm);j("lc-join",Um);j("lc-kanban",Vm);j("lc-label",Bm);j("lc-form",Qm);j("lc-input",Jm);j("lc-list-row",Xm);j("lc-media-card",Zm);j("lc-modal",nh);j("lc-pie-chart",rh);j("lc-progress-bar",oh);j("lc-segmented",ih);j("lc-sparkline",ah);j("lc-spinner",lh);j("lc-stat",ch);j("lc-stepper",dh);j("lc-switch",ph);j("lc-table",wh);j("lc-tabs",vh);j("lc-tag",xh);j("lc-select",kh);j("lc-textarea",_h);j("lc-tooltip",Ih);j("lc-link",Dh);j("lc-button",Oh);j("insights-goals-view",Ph);j("insights-journal-view",Nh);j("insights-results-view",jh);j("insights-reviews-view",Fh);j("lc-comment",Uh);j("lc-pagination",Vh);j("lc-data-table",rf);j("planning-idea-editor",of);j("planning-ideas-view",lf);j("planning-strategy-view",cf);j("series-editor",df);j("series-list-view",pf);j("social-account-view",mf);j("social-accounts-view",gf);j("social-calendar-event",bf);j("social-calendar-view",_f);j("social-post-comments-panel",Tf);j("social-post-publish-panel",Df);j("social-post-editor-view",Mf);j("social-posts-list-view",Rf);Hm(e=>e==="lc-accordion"?import("./accordion-NVLZF56X.js").then(t=>j("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-HXGCVJ6I.js").then(t=>j("lc-checkbox",t.default)):e==="lc-color-picker"?import("./color-picker-BL4HLUAW.js").then(t=>j("lc-color-picker",t.default)):e==="lc-file-upload"?import("./file-upload-KE7H3EYL.js").then(t=>j("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-Y3RUFBW6.js").then(t=>j("lc-week-hours",t.default)):Promise.resolve());var Nf=Symbol("light.jsonSchema"),f$=new Set(["string","number","integer","boolean","array","object","null"]),g$=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),b$=new Set([...g$,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),nt=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),fo=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),y$=(e,t)=>{switch(t){case"null":return e===null;case"object":return nt(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},go=(e,t)=>e?`${e}.${t}`:t,w$=(e,t)=>`${e}[${t}]`,ke=(e,t,s)=>({code:t,message:e?`${e}: ${s}`:s}),bo=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((o,i)=>bo(o,t[i]));let s=e,n=t,r=Object.keys(s);return r.length!==Object.keys(n).length?!1:r.every(o=>fo(n,o)&&bo(s[o],n[o]))},Lf=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},v$=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},x$=e=>{switch(e){case"string":return u.string();case"number":case"integer":return u.number();case"boolean":return u.boolean();case"array":return u.array();case"object":return u.object();default:return u.any()}},Dn=(e,t)=>{if(!nt(e))return{problem:`schema must be an object at ${t}`};let s=e;for(let $ of Object.keys(s))if(!b$.has($))return{problem:`unsupported keyword ${$} at ${t}`};for(let $ of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let C=s[$];if(C!==void 0&&!(typeof C=="number"&&Number.isFinite(C)))return{problem:`malformed ${$} at ${t}`}}if(typeof s.multipleOf=="number"&&s.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let $ of["minLength","maxLength","minItems","maxItems"]){let C=s[$];if(C!==void 0&&!(typeof C=="number"&&Number.isInteger(C)&&C>=0))return{problem:`malformed ${$} at ${t}`}}let n=null;if(s.pattern!==void 0){if(typeof s.pattern!="string")return{problem:`malformed pattern at ${t}`};try{n=new RegExp(s.pattern)}catch($){let C=$ instanceof Error?$.message:String($);return{problem:`pattern at ${t} does not compile: ${C}`}}}let r=null;if(s.type!==void 0){if(typeof s.type=="string")r=[s.type];else if(Array.isArray(s.type)){let $=s.type;if(!$.every(C=>typeof C=="string"))return{problem:`malformed type at ${t}`};r=$}else return{problem:`malformed type at ${t}`};if(r.length===0)return{problem:`malformed type at ${t}`};for(let $ of r)if(!f$.has($))return{problem:`unsupported type "${$}" at ${t}`}}let o=!1;if(s.nullable!==void 0){if(typeof s.nullable!="boolean")return{problem:`malformed nullable at ${t}`};o=s.nullable}let i=o||r!==null&&r.includes("null"),a=null,c;if(s.properties!==void 0){if(!nt(s.properties))return{problem:`malformed properties at ${t}`};a=[],c={};for(let[$,C]of Object.entries(s.properties)){let F=Dn(C,`${t}.properties.${$}`);if("problem"in F)return F;a.push([$,F]),c[$]=F.descriptor}}let d=null;if(s.required!==void 0){if(!Array.isArray(s.required))return{problem:`malformed required at ${t}`};let $=s.required;if(!$.every(C=>typeof C=="string"))return{problem:`malformed required at ${t}`};d=$}let p=null;if(s.enum!==void 0){if(!Array.isArray(s.enum))return{problem:`malformed enum at ${t}`};p=s.enum}let g=fo(s,"const"),f=s.const,y=null;if(s.items!==void 0){if(Array.isArray(s.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!nt(s.items))return{problem:`malformed items at ${t}`};let $=Dn(s.items,`${t}.items`);if("problem"in $)return $;y=$}let w=null;if(s.additionalProperties!==void 0)if(typeof s.additionalProperties=="boolean")w=s.additionalProperties;else if(nt(s.additionalProperties)){let $=Dn(s.additionalProperties,`${t}.additionalProperties`);if("problem"in $)return $;w=$}else return{problem:`malformed additionalProperties at ${t}`};let v=$=>{let C=s[$];if(C===void 0)return{nodes:null,problem:null};if(!Array.isArray(C))return{nodes:null,problem:`malformed ${$} at ${t}`};let F=C,Y=[];for(let Q=0;Q<F.length;Q+=1){let he=Dn(F[Q],`${t}.${$}[${Q}]`);if("problem"in he)return{nodes:null,problem:he.problem};Y.push(he)}return{nodes:Y,problem:null}},_=v("anyOf");if(_.problem)return{problem:_.problem};let m=v("oneOf");if(m.problem)return{problem:m.problem};let h=v("allOf");if(h.problem)return{problem:h.problem};let b=s.minimum,x=s.maximum,E=s.exclusiveMinimum,L=s.exclusiveMaximum,T=s.multipleOf,z=s.minLength,G=s.maxLength,H=s.minItems,de=s.maxItems,oe=new Set(a?a.map(([$])=>$):[]),ie=($,C)=>{if(r!==null&&!r.some(F=>y$($,F))&&!(o&&$===null))return ke(C,"type",`must be ${v$(r)}`);if(g&&!bo($,f))return ke(C,"const",`must equal ${Lf(f)}`);if(p!==null&&!p.some(F=>bo($,F)))return ke(C,"enum",`must be one of ${Lf(p)}`);if(typeof $=="string"){let F=[...$].length;if(z!==void 0&&F<z)return ke(C,"minLength",`must be at least ${z} characters`);if(G!==void 0&&F>G)return ke(C,"maxLength",`must be at most ${G} characters`);if(n!==null&&!n.test($))return ke(C,"pattern",`must match ${n}`)}if(typeof $=="number"&&Number.isFinite($)){if(b!==void 0&&$<b)return ke(C,"minimum",`must be at least ${b}`);if(x!==void 0&&$>x)return ke(C,"maximum",`must be at most ${x}`);if(E!==void 0&&$<=E)return ke(C,"exclusiveMinimum",`must be greater than ${E}`);if(L!==void 0&&$>=L)return ke(C,"exclusiveMaximum",`must be less than ${L}`);if(T!==void 0){let F=$/T;if(Math.abs(F-Math.round(F))>1e-9)return ke(C,"multipleOf",`must be a multiple of ${T}`)}}if(Array.isArray($)){if(H!==void 0&&$.length<H)return ke(C,"minItems",`must have at least ${H} items`);if(de!==void 0&&$.length>de)return ke(C,"maxItems",`must have at most ${de} items`);if(y!==null)for(let F=0;F<$.length;F+=1){let Y=y.check($[F],w$(C,F));if(Y)return Y}}if(nt($)){if(d!==null){for(let F of d)if(!fo($,F))return ke(go(C,F),"required","required")}if(a!==null){for(let[F,Y]of a)if(fo($,F)){let Q=Y.check($[F],go(C,F));if(Q)return Q}}if(w!==null&&w!==!0){for(let F of Object.keys($))if(!oe.has(F)){if(w===!1)return{code:"additionalProperties",message:C?`${C}: extra key: ${F}`:`extra key: ${F}`};let Y=w.check($[F],go(C,F));if(Y)return Y}}}if(_.nodes!==null&&!_.nodes.some(Y=>Y.check($,C)===null))return ke(C,"anyOf","must match at least one schema in anyOf");if(m.nodes!==null){let F=m.nodes.filter(Y=>Y.check($,C)===null).length;if(F!==1)return ke(C,"oneOf",`must match exactly one schema in oneOf (matched ${F})`)}if(h.nodes!==null)for(let F of h.nodes){let Y=F.check($,C);if(Y)return Y}return null},O={nullable:i,customValidator:$=>{let C=ie($,"");return C?[C.code,C.message]:[null,$]}},M=r===null?null:r.filter($=>$!=="null"),D;if(M===null||M.length===0)D=u.any(O);else if(M.length===1){let $=M[0];switch($){case"string":D=u.string(O);break;case"number":case"integer":D=u.number({...O,...b!==void 0?{min:b}:{},...x!==void 0?{max:x}:{},...$==="integer"?{integer:!0}:{}});break;case"boolean":D=u.boolean(O);break;case"array":D=u.array({...O,...y!==null?{itemType:y.descriptor}:{}});break;case"object":D=u.object({...O,...c!==void 0?{props:c}:{}});break;default:D=u.any(O)}}else D=u.union({...O,types:M.map($=>x$($))});return{descriptor:$$(D,s),check:ie}},$$=(e,t)=>{let s=t;try{s=structuredClone(t)}catch{s=t}return Object.defineProperty(e,Nf,{value:s,enumerable:!0,configurable:!0}),e},Ka=e=>{let t=Dn(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},jf=(e,t)=>{let s=Ka(e);if("problem"in s)return{ok:!1,problem:s.problem};let n=s.type.validate(t);return n.valid?{ok:!0,value:n.value}:{ok:!1,problem:typeof n.details=="string"?n.details:n.error??"invalid"}},Ya=e=>nt(e)&&"$type"in e,Rs=e=>nt(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,k$=e=>{try{return structuredClone(e)}catch{return e}},_$=(e,t)=>{let s={...e};return typeof t.title=="string"&&(s.title=t.title),typeof t.description=="string"&&(s.description=t.description),s},S$=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,Ga=(e,t)=>{let s={},n=[];for(let[r,o]of Object.entries(e)){let i=_l(o),a=yo(i,go(t,r));if(Rs(a))return{problem:a.problem};s[r]=a,i.required===!0&&n.push(r)}return{properties:s,required:n}},A$=(e,t)=>{if(Ya(e))return yo(e,t);if(nt(e)){let s=Ga(e,t);return Rs(s)?s:{type:"object",properties:s.properties,...s.required.length>0?{required:s.required}:{}}}return{problem:`malformed itemType at ${t}`}},yo=(e,t)=>{if(!Ya(e))return{problem:`descriptor must be an object at ${t}`};let s=e,n=s[Nf];if(n!==void 0)return k$(n);if(s.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(s.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(s.fieldType==="file"||s.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof s.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let r;switch(s.$type){case"any":r={};break;case"string":r={type:"string"},Array.isArray(s.enum)&&(r.enum=[...s.enum]);break;case"number":r={type:s.integer===!0?"integer":"number"},typeof s.min=="number"&&(r.minimum=s.min),typeof s.max=="number"&&(r.maximum=s.max);break;case"boolean":r={type:"boolean"};break;case"array":{if(r={type:"array"},s.itemType!==void 0){let i=A$(s.itemType,`${t}.items`);if(Rs(i))return i;r.items=i}typeof s.minItems=="number"&&(r.minItems=s.minItems),typeof s.maxItems=="number"&&(r.maxItems=s.maxItems);break}case"object":{if(r={type:"object"},s.props!==void 0){if(!nt(s.props))return{problem:`malformed props at ${t}`};let i=Ga(s.props,`${t}.properties`);if(Rs(i))return i;r.properties=i.properties,i.required.length>0&&(r.required=i.required)}break}case"union":{let i=Array.isArray(s.types)?s.types:[],a=[];for(let c=0;c<i.length;c+=1){let d=yo(i[c],`${t}.anyOf[${c}]`);if(Rs(d))return d;a.push(d)}r={anyOf:a};break}default:return{problem:`unsupported type "${String(s.$type)}" at ${t}`}}let o=_$(r,s);return s.nullable===!0?S$(o):o},zf=e=>{if(Ya(e))return yo(e,"$");if(nt(e)){let t=Ga(e,"$.properties");return Rs(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var T$=/^[A-Za-z0-9_.-]{1,128}$/,I$=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),Bf=globalThis,Ls=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Ff=e=>Ls(e)&&typeof e.$type=="string",qf=e=>Ls(e)&&typeof e.registerTool=="function",Wf=e=>Ls(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,E$=()=>{let e=Bf.document;if(!Ls(e))return null;let t=e.modelContext;return qf(t)?t:null},D$=()=>{let e=Bf.window;if(!Ls(e))return null;let t=e.toolManager;return qf(t)?t:null},O$=()=>{let e=D$();if(e!==null)return{kind:"v2",registerTool:(s,n)=>e.registerTool(s,n)};let t=E$();return t!==null?{kind:"v1",registerTool:(s,n)=>t.registerTool(s,n)}:null};var Uf=(e,t,s)=>{let n=zf(e);if(Wf(n))throw new Error(`webmcp: tool "${t}" has ${s} JSON Schema cannot express: ${n.problem}`);return n},Vf=(e,t,s)=>{if(Ls(e)&&!Ff(e)){let n=Object.keys(e),r=Object.values(e);if(!(r.some(Ff)||r.length>0&&!n.some(i=>I$.has(i)))){let i=Ka(e);if(Wf(i))throw new Error(`webmcp: tool "${t}" has ${s} schema that cannot be checked: ${i.problem}`);return Uf(i.type,t,s)}}return Uf(e,t,s)},C$=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},M$=e=>{if(typeof e.name!="string"||!T$.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Vf(e.input,e.name,"an input"),s=e.output===void 0?void 0:Vf(e.output,e.name,"an output"),n=C$(e.annotations),r=async(a,c)=>{let d=jf(t,a);if(!d.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${d.problem}`);return await e.execute(a,{signal:c?.signal??new AbortController().signal})},o={name:e.name,description:e.description,inputSchema:t,execute:r};e.title!==void 0&&(o.title=e.title),s!==void 0&&(o.outputSchema=s),n!==void 0&&(o.annotations=n);let i={description:e.description,inputSchema:t,outputSchema:s??{}};return e.title!==void 0&&(i.title=e.title),n!==void 0&&(i.annotations=n),{v1:o,v2:{name:e.name,naturalLanguageProperties:i,execute:r}}},Hf=(e,t={})=>{let s=O$();if(s===null)return()=>{};let n=e.map(i=>M$(i)),r=n.map(()=>new AbortController),o=()=>{for(let i of r)i.abort()};t.signal?.aborted?o():t.signal?.addEventListener("abort",o,{once:!0});for(let i=0;i<n.length;i+=1){let a=r[i],c=s.kind==="v2"?n[i].v2:n[i].v1;a.signal.aborted||s.registerTool(c,{signal:a.signal})}return o};var P$=20,wo=e=>e!==null&&typeof e=="object"?e:{},ss=(e,t)=>{let s=e[t];return typeof s=="string"?s:""},R$=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],vo=e=>e.status==="posted"&&e.postedAt||e.scheduledAt,Kf=e=>({id:e.id,title:e.title,status:e.status,format:e.format,at:vo(e),profileIds:e.profileIds}),Yf=(e,t,s=Date.now())=>[{name:"week",title:"The week",description:"The current week's posts and its open posting slots.",input:{},annotations:{readOnly:!0},execute:()=>{let n=$e(new Date(s).toISOString()),r=Date.parse(n.from),o=Date.parse(n.to),i=e.posts.filter(d=>{let p=vo(d),g=p===null?Number.NaN:Date.parse(p);return Number.isFinite(g)&&g>=r&&g<o}),a=i.map(d=>{let p=Date.parse(vo(d));return{date:Ye(p),time:Ms(p)}}),c=n.days.flatMap(d=>ga(d.date,a,null).map(p=>({date:d.date,time:p})));return{start:n.start,end:n.end,days:n.days,posts:i.map(d=>{let p=Date.parse(vo(d));return{...Kf(d),date:Ye(p),time:Ms(p)}}),slots:c}}},{name:"find_posts",title:"Find posts",description:"Search the person's posts by title, caption or tag.",input:{query:u.string({required:!0})},annotations:{readOnly:!0},execute:n=>{let r=ss(wo(n),"query").trim().toLowerCase();return{posts:e.posts.filter(i=>{let a=[i.title,i.body??"",...i.tags??[]].join(" ").toLowerCase();return r.length===0||a.includes(r)}).slice(0,P$).map(Kf)}}},{name:"draft_post",title:"Draft a post",description:"Create a draft post with a caption, optional media and an optional scheduled time.",input:{caption:u.string({required:!0}),media:u.array({itemType:u.string()}),at:u.string()},annotations:{readOnly:!1,consequential:!1},execute:async n=>{let r=wo(n),o=ss(r,"caption"),i=ss(r,"at").trim(),a=o.split(`
`).map(p=>p.trim()).find(Boolean)?.slice(0,80)||"Untitled post",c=e.newPost({title:a,body:o,assets:R$(r.media),status:"draft",...i.length>0?{scheduledAt:i}:{}}),d=await e.savePost(c);return{id:d.id,status:d.status,at:d.scheduledAt??null}}},{name:"schedule_post",title:"Schedule a post",description:"Schedule an existing post at a time.",input:{id:u.string({required:!0}),at:u.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async n=>{let r=wo(n),o=ss(r,"id").trim(),i=ss(r,"at").trim(),a=e.posts.find(d=>d.id===o);if(a===void 0)throw new Error(`Posts has no post "${o}".`);let c=await e.savePost({...a,status:"scheduled",scheduledAt:i});return{id:c.id,status:c.status,at:c.scheduledAt??i}}},{name:"add_idea",title:"Add an idea",description:"Add an idea to the planning board, with an optional note.",input:{title:u.string({required:!0}),note:u.string()},annotations:{readOnly:!1,consequential:!1},execute:async n=>{let r=wo(n),o=t.newIdea({title:ss(r,"title").trim(),body:ss(r,"note")}),i=await t.saveIdea(o);return{id:i.id,title:i.title,stage:i.stage}}}];var Gf=ot({name:"tools",connected(){this.$own(Hf(Yf(A,X)))}});var Qf={"/":{name:"posts-home",title:"Posts",view:"posts-page"},"/social":{name:"posts",title:"Posts",view:"posts-page"},"/social/calendar":{name:"posts-calendar",title:"Calendar",view:"calendar-page"},"/social/accounts":{name:"posts-accounts",title:"Accounts",view:"accounts-page"},"/social/account/:id":{name:"posts-account",title:"Account",view:"account-page"},"/social/post/:id":{name:"posts-post",title:"Post",view:"post-page"},"/planning":{name:"posts-ideas",title:"Ideas",view:"ideas-page"},"/planning/idea/:id":{name:"posts-idea",title:"Idea",view:"idea-page"},"/planning/hooks":{name:"posts-hooks",title:"Ideas",view:"ideas-page"},"/planning/strategy":{name:"posts-strategy",title:"Strategy",view:"strategy-page"},"/planning/strategy/:id":{name:"posts-strategy-doc",title:"Strategy",view:"strategy-page"},"/series":{name:"posts-series",title:"Series",view:"series-page"},"/series/new":{name:"posts-series-new",title:"Series",view:"series-editor-page"},"/series/edit/:id":{name:"posts-series-editor",title:"Series",view:"series-editor-page"},"/series/:id":{name:"posts-series-detail",title:"Series",view:"series-page"},"/insights":{name:"posts-insights",title:"Results",view:"results-page"},"/insights/results":{name:"posts-results",title:"Results",view:"results-page"},"/insights/reviews":{name:"posts-reviews",title:"Reviews",view:"reviews-page"},"/insights/goals":{name:"posts-goals",title:"Goals",view:"goals-page"},"/insights/log":{name:"posts-log",title:"Log metrics",view:"log-page"}};var Qa=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-account-view .uri=${`social://account/${this.id}`}></social-account-view></div>`}};V.register("account-page",Qa);var Ne=()=>{let e=Ws.value;if(e===null)return"";let t=new URLSearchParams(e.query).toString();return t===""?e.path:`${e.path}?${t}`};var L$=e=>e instanceof Error?e.message:String(e),Ja=class extends V{instagramUrl="";instagramKey="";instagramMessage="";instagramBusy=!1;connected(){let t=Me();this.instagramUrl=t.url,this.instagramKey=t.key}_setMessage(t){this.instagramMessage=t,this.$requestUpdate()}async _saveWorker(){pi({url:this.instagramUrl,key:this.instagramKey}),await Dt().refresh(),this._setMessage("Saved. The worker's accounts are listed below.")}async _refresh(){await Dt().refresh(),this._setMessage("Refreshed.")}async _connect(){if(!this.instagramBusy){this.instagramBusy=!0,this._setMessage("Opening the Instagram login in a window\u2026");try{await A.connectInstagram(),this._setMessage("Connected. The account's profile is linked.")}catch(t){this._setMessage(L$(t))}finally{this.instagramBusy=!1,this.$requestUpdate()}}}_workerCard(){let t=!!(this.instagramUrl.trim()&&this.instagramKey.trim());return l`
      <section class="posts-worker" aria-label="Instagram worker">
        <div>
          <h2>Instagram worker</h2>
          <p>
            Posts publishes through your own Cloudflare worker, which holds the Meta app secret and the
            accounts' tokens. Paste the worker's address and the device key it printed when you deployed it.
          </p>
        </div>
        <label>
          <span>Worker URL</span>
          <lc-input type="url" fullWidth placeholder="https://my-instagram.example.workers.dev"
            .value=${this.instagramUrl}
            @input=${s=>{this.instagramUrl=s.detail.value}}></lc-input>
        </label>
        <label>
          <span>Device key</span>
          <lc-input type="password" fullWidth placeholder="the key the deploy script printed"
            .value=${this.instagramKey}
            @input=${s=>{this.instagramKey=s.detail.value}}></lc-input>
        </label>
        <p class="posts-worker-note">
          The key is kept in Posts' own app storage. carlOS's password store cannot be reached from an app
          yet, so it is not kept there; treat this app's storage like the rest of the phone's data.
        </p>
        <div class="posts-worker-actions">
          <lc-button size="sm" variant="primary" @click=${()=>{this._saveWorker()}}>Save</lc-button>
          <lc-button size="sm" ghost @click=${()=>{this._refresh()}}>Refresh accounts</lc-button>
          <lc-button size="sm" ?disabled=${!t||this.instagramBusy} @click=${()=>{this._connect()}}>
            ${this.instagramBusy?"Connecting\u2026":"Connect an account"}
          </lc-button>
        </div>
        ${this.instagramMessage?l`<p class="posts-worker-message">${this.instagramMessage}</p>`:""}
      </section>
    `}render(){return l`
      <div class="posts-page posts-accounts">
        ${this._workerCard()}
        <social-accounts-view .uri=${Ne()}></social-accounts-view>
      </div>
    `}};V.register("accounts-page",Ja);var N$=()=>{let e=document.getElementById("posts-dialogs");return e===null&&(e=document.createElement("div"),e.id="posts-dialogs",document.body.append(e)),e},Jf=()=>{let e=Vo.value,t=N$();if(e===null){t.replaceChildren();return}let s=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="posts-dialog-title">${s?"Confirm":"Enter a value"}</h2>
      <p class="posts-dialog-text"></p>
      ${s?"":'<input class="posts-dialog-input" type="text" />'}
      <div slot="footer" class="posts-dialog-actions">
        <lc-button class="posts-dialog-cancel">Cancel</lc-button>
        <lc-button class="posts-dialog-confirm" variant="${s&&e.danger?"danger":"primary"}">${s?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let n=t.querySelector(".posts-dialog-text");n!==null&&(n.textContent=e.text);let r=t.querySelector(".posts-dialog-input");r!==null&&e.kind==="prompt"&&(r.value=e.value,r.placeholder=e.placeholder);let o=t.querySelector("lc-modal");o!==null&&(o.open=!0);let i=()=>{s?q.settle(!0):q.settle(r===null?e.value:r.value)},a=()=>q.settle(s?!1:null);t.querySelector(".posts-dialog-cancel")?.addEventListener("click",a),t.querySelector(".posts-dialog-confirm")?.addEventListener("click",i),t.querySelector("lc-modal")?.addEventListener("modal-close",a),r!==null&&r.addEventListener("keydown",c=>{c.key==="Enter"&&i()}),r?.focus()},Xf=!1,Zf=()=>{Xf||(Xf=!0,Vo.subscribe(Jf),Jf())};Zf();var eg=[{path:"/social/calendar",name:"Calendar",icon:"calendar-days"},{path:"/social",name:"Posts",icon:"send",match:["/social/post"]},{path:"/planning",name:"Ideas",icon:"lightbulb",match:["/planning"]},{path:"/series",name:"Series",icon:"repeat",match:["/series"]},{path:"/insights/results",name:"Results",icon:"chart-line",match:["/insights"]},{path:"/social/accounts",name:"Accounts",icon:"at-sign"}],Ns=e=>typeof e?.name=="string"?e.name:"",tg=(e,t=[])=>{let s=Ws.value?.path??"";return s===e||e==="/social"&&s==="/"?!0:t.some(n=>s===n||s.startsWith(`${n}/`))},Xa=class extends V{render(){let t=Ws.value,s=Ns(t).startsWith("posts-post")||Ns(t).startsWith("posts-idea")||Ns(t).startsWith("posts-series-editor")||Ns(t).startsWith("posts-series-new")||Ns(t).startsWith("posts-account")||Ns(t).startsWith("posts-strategy");return l`
      <main class="posts-app ${s?"editing":"browsing"}">
        <aside class="posts-nav" aria-label="Posts">
          <div class="posts-brand">Posts</div>
          <nav class="posts-places">
            ${eg.map(n=>l`
              <button class="posts-place ${tg(n.path,n.match)?"on":""}" @click=${()=>ls(n.path)}>
                <lc-icon name=${n.icon} size="16"></lc-icon>
                <span>${n.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="posts-bar">
          <button class="posts-title" aria-label="Posts" @click=${()=>ls("/social")}>Posts</button>
          <span class="posts-spacer"></span>
          <button class="posts-link" @click=${()=>ls("/social")}>Posts</button>
          <button class="posts-link" @click=${()=>ls("/social/calendar")}>Calendar</button>
        </header>
        <section class="posts-body"><app-container></app-container></section>
        <nav class="posts-tabs" aria-label="Posts">
          ${eg.map(n=>l`
            <button class="posts-tab ${tg(n.path,n.match)?"on":""}" @click=${()=>ls(n.path)}>
              <lc-icon name=${n.icon} size="18"></lc-icon>
              <span>${n.name}</span>
            </button>`)}
        </nav>
      </main>
    `}};V.register("app-root",Xa);var Za=class extends V{render(){return l`<div class="posts-page"><social-calendar-view .uri=${Ne()}></social-calendar-view></div>`}};V.register("calendar-page",Za);var el=class extends V{render(){return l`<div class="posts-page"><insights-goals-view .uri=${Ne()}></insights-goals-view></div>`}};V.register("goals-page",el);var tl=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-idea-editor .id=${this.id}></planning-idea-editor></div>`}};V.register("idea-page",tl);var sl=class extends V{render(){return l`<div class="posts-page"><planning-ideas-view></planning-ideas-view></div>`}};V.register("ideas-page",sl);var TL=I({tag:"library-asset-picker-modal",props:{open:u.boolean({defaultValue:!1}),multi:u.boolean({defaultValue:!1}),_busy:!1},events:{pick:u.object({uri:u.string(),uris:u.array()}),close:u.object({})},updated({changedProps:e}){if(e.has("open")&&this.open)return this._choose()},async _choose(){if(!this._busy){this._busy=!0;try{let e=await cm();if(e.length===0){this.$emit("close",{});return}this.$emit("pick",this.multi?{uris:e.map(t=>t.uri)}:{uri:e[0].uri})}finally{this._busy=!1}}},render(){return l`<lc-modal ?open=${this.open} variant="sheet" size="sm" @close=${()=>this.$emit("close",{})}>
      <h2 slot="header">Choose media</h2>
      <p>${this._busy?"Choosing from the library\u2026":"The library is not connected."}</p>
    </lc-modal>`}});var nl=class extends V{render(){return l`<div class="posts-page"><insights-journal-view .uri=${Ne()}></insights-journal-view></div>`}};V.register("log-page",nl);var rl=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-post-editor-view .uri=${`social://post/${this.id}`}></social-post-editor-view></div>`}};V.register("post-page",rl);var ol=class extends V{render(){return l`<div class="posts-page"><social-posts-list-view .uri=${Ne()}></social-posts-list-view></div>`}};V.register("posts-page",ol);var il=class extends V{render(){return l`<div class="posts-page"><insights-results-view .uri=${Ne()}></insights-results-view></div>`}};V.register("results-page",il);var al=class extends V{render(){return l`<div class="posts-page"><insights-reviews-view .uri=${Ne()}></insights-reviews-view></div>`}};V.register("reviews-page",al);var ll=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-editor .id=${this.id}></series-editor></div>`}};V.register("series-editor-page",ll);var cl=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-list-view .id=${this.id}></series-list-view></div>`}};V.register("series-page",cl);var dl=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-strategy-view .id=${this.id}></planning-strategy-view></div>`}};V.register("strategy-page",dl);var j$={app:um,models:[],seeds:[],controllers:[{name:"insights",controller:le},{name:"planning",controller:X},{name:"series",controller:Z},{name:"social",controller:A},{name:"studio",controller:W},{name:"tools",controller:Gf}],routes:Qf,views:["account-page","accounts-page","app-root","calendar-page","dialogs","goals-page","idea-page","ideas-page","library-picker","log-page","post-page","posts-page","results-page","reviews-page","series-editor-page","series-page","strategy-page"]},sg=j$;var z$=(e,t,s,n)=>import("./indexeddb-P4NXBGVB.js").then(async r=>{Ml("indexeddb")||Ol("indexeddb",r.default);let o=Cl("indexeddb",{name:e,appStore:t,version:1,models:s,isDefaultAdapter:n});return await o.init(),o}),xo=class extends jl{name="indexeddb";open(t,s,n,r,o){return z$(n.length>0?n:o?t.name:t.name+":"+s,s,r,o)}};async function ul(e,t,s,n,r){if(r.length===0)return n;let o=it(t,s);if(!o)return gt.emit({type:"model_not_found",model:s}),n;let i=[];for(let a of r){let c=No(o,a);if(!c){gt.emit({type:"relationship_not_found",model:s,relationship:a});continue}if(!c.relationship){gt.emit({type:"not_a_relationship",model:s,field:a});continue}try{i.push([a,await F$(e,t,s,n,a,c)])}catch(d){Ks.emit({type:"relationship_load_failed",model:s,relationship:a,error:d}),i.push([a,c.many?[]:null])}}return Le([...Object.entries(n),...i])}async function ng(e,t,s,n,r){if(!r||r.length===0||!n||n.length===0)return n;let o=it(t,s);if(!o)return n;let i=[],a=[];for(let d of r){let p=No(o,d);p?.polymorphic&&p?.relationship==="belongs"?i.push(d):a.push(d)}let c=n.map(d=>Le(Object.entries(d)));if(a.length>0){let d=[];for(let p of c)d.push(ul(e,t,s,p,a));c=await Promise.all(d)}for(let d of i){let p=`${d}Type`,g=[];for(let y=0;y<c.length;y++)g.push(null);let f=new Map;for(let y=0;y<c.length;y++){let w=c[y],v=w[p],_=St(w[d]);if(!v||!_||!it(t,v))continue;let m=f.get(v);m===void 0&&(m=new Map,f.set(v,m));let h=String(_),b=m.get(h);b===void 0?m.set(h,[y]):b.push(y)}await Promise.all([...f.entries()].map(async([y,w])=>{let v=await e.getAll(y,{where:{id:{in:[...w.keys()]}}});for(let _ of v)for(let m of w.get(String(_.id))??[])g[m]=_})),c=c.map((y,w)=>{let v=[d,g[w]];return Le([...Object.entries(y),v])})}return c}async function F$(e,t,s,n,r,o){let{relationship:i,targetModel:a,many:c,polymorphic:d}=o;if(i==="belongs"&&d){let f=St(n[r]);if(!f)return null;let y=`${r}Type`,w=n[y];return w?it(t,w)?e.get(w,f):(gt.emit({type:"polymorphic_model_not_found",model:s,field:r,targetModel:w}),null):(gt.emit({type:"polymorphic_type_missing",model:s,field:r,typeField:y}),null)}let p=a;if(i==="belongs"){let f=St(n[r]);return f?e.get(p,f):null}if(i==="belongs_many"){let f=n[r];return!Array.isArray(f)||f.length===0?[]:e.getAll(p,{where:{id:{in:f.map(St)}}})}return i==="many"?e.getAll(p,{where:jo(s,n,o)}):i==="one"?(await e.getAll(p,{where:jo(s,n,o),limit:1}))[0]??null:(gt.emit({type:"unknown_relationship_type",relationship:o.relationship}),c?[]:null)}var $o=e=>e===void 0?{}:e,ko=e=>e,rg=e=>({[kn]:async({model:t,id:s,opts:n})=>{let r=$o(n);return await e().get(t,s??r.where??null,r)},[_n]:async({model:t,opts:s})=>await e().query(t,$o(s)),[eo]:async({model:t,opts:s})=>await e().count(t,$o(s)),[to]:async({model:t,where:s})=>await e().exists(t,s),[so]:async({model:t,fields:s,opts:n})=>await e().facets(t,s,$o(n)),[no]:async({model:t,row:s,opts:n})=>await e().add(t,s,ko(n)),[ro]:async({model:t,rows:s,opts:n})=>await e().addMany(t,s,ko(n)),[Sn]:async({model:t,id:s,patch:n,opts:r})=>await e().edit(t,s,n,ko(r)),[oo]:async({model:t,id:s,opts:n})=>await e().remove(t,s,ko(n)),[io]:async({model:t,where:s})=>await e().removeAll(t,s)}),pl=e=>{let t=rg(()=>e);return(s,n,r={})=>t[s]({model:n,...r})};var U$=e=>typeof e=="string"||typeof e=="number",og=e=>Object.fromEntries(Object.entries(e)),ml=(e,t,s,n)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(s,n)},ig=(e,t)=>{let s=e instanceof Error?e:new Error(String(e));return Reflect.set(s,"index",t),s},ag=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),_o=e=>e===void 0?{}:e,So=e=>e===void 0?{}:e,V$=(...e)=>Le(e.flatMap(t=>Object.entries(t)));function lg({models:e,databases:t={},defaultAdapter:s="indexeddb",changed:n=r=>Hs.emit(r)}){let r=n??(()=>{}),o=new Map,i=new Map,a=()=>{i.clear();for(let[b,x]of Object.entries(e)){if(b.startsWith("$"))continue;let E=x.$extension?`ext:${x.$extension}`:x.$store||s,L=it(t,E);L||console.warn(`[store] no "${E}" database for model "${b}"; using "${s}"`),o.set(b,L?E:s)}},c=b=>{let x=o.get(b),E=x?it(t,x):void 0;if(!E)throw new Error(`Model "${b}" is not mapped to any database. Registered models: ${[...o.keys()].join(", ")}`);return E},d=b=>{let x=g(b)?.$shadow;return x?it(t,x)??null:null},p=b=>{let x=i.get(b);if(x)return x;let E=g(b),L=c(b);for(let T of Pl(E))L=T(L,{model:b,schema:E,store:h,shadow:d(b),changed:r});return i.set(b,L),L},g=b=>it(e,b),f=(b,x)=>g(b)?.$hooks?.[x],y=(b,x,E)=>{r({model:b,action:x,row:E})},w=(b,x,E={})=>({model:b,store:h,operation:x,...E}),v=async(b,x,E,L)=>{let T=f(b,x);if(!T)return E;let z=await ml(x,T,E,L);return z??E},_=async(b,x,E,L)=>{let T=f(b,x);T&&await ml(x,T,E,L)},m=async(b,x,E)=>{let L=g(b),T=await v(b,"beforeAdd",og(x),w(b,"add",{importing:!!E.importing})),z=p(b),G=z.nextId,H=Gh(L,T,typeof G=="function"?()=>G.call(z,b,T):null);return Fa(L,b,Qh(e,b,H))},h={models:e,databases:t,defaultAdapter:s,adapterFor:p,baseAdapterFor:c,shadowFor:d,addDatabase(b,x){t[b]=x,a()},addModels(b){for(let x of Object.keys(b))x in e||(e[x]=b[x]);a()},supportsOperator(b,x){let E=p(b),L=E.supportsOperator;return typeof L=="function"?L.call(E,x):!1},async get(b,x,E){let L=E===void 0?{}:E,T=p(b),z=null,G=L.locale?{locale:L.locale}:{};if(U$(x))z=await T.get(b,x,G);else if(x&&typeof x=="object"){let de={where:x,order:L.order,limit:1,total:!1};L.locale&&(de.locale=L.locale);let{rows:oe}=await T.query(b,de),ie=oe[0]??null;z=ie;let ae=g(b)?.$heavy??[];ie&&ae.some(O=>!(O in ie))&&(z=await T.get(b,ie.id,G)??ie)}if(!z)return null;let H=L.includes??[];return H.length&&(z=await ul(h,e,b,z,H)),L.fields?.length?Nl([z],[...L.fields,...H])[0]:z},async query(b,x){let E=_o(x);Rl(E);let{includes:L}=E,T=ag(E,"includes"),{rows:z,total:G}=await p(b).query(b,T);return{rows:L?.length?await ng(h,e,b,z,L):z,total:G}},async getAll(b,x){let E=og(_o(x));return E.total=!1,(await h.query(b,E)).rows},async count(b,x){let E=_o(x);return E.locale===void 0?p(b).count(b,E.where):p(b).count(b,E.where,{locale:E.locale})},async exists(b,x){let E=p(b),L=E.exists;return typeof L=="function"?L.call(E,b,x):await E.count(b,x)>0},async facets(b,x,E){let L=p(b),T=L.facets;return typeof T=="function"?T.call(L,b,x,_o(E)):{}},async add(b,x,E){let L=So(E),T=await m(b,x,L),z=await p(b).insert(b,T,L);return y(b,"add",z),await _(b,"afterAdd",z,w(b,"add",{importing:!!L.importing})),z},async addMany(b,x,E){let L=So(E),T=p(b),z=[];for(let[oe,ie]of x.entries())try{z.push(await m(b,ie,L))}catch(ae){throw ig(ae,oe)}let G=[],H=T.insertMany;if(typeof H=="function")G=await H.call(T,b,z,L);else for(let[oe,ie]of z.entries())try{G.push(await T.insert(b,ie,L))}catch(ae){throw ig(ae,oe)}let de=w(b,"add",{importing:!!L.importing});for(let oe of G)y(b,"add",oe);for(let oe of G)await _(b,"afterAdd",oe,de);return G},async edit(b,x,E,L){let T=So(L),z=g(b),G=p(b),H=w(b,"edit",{id:x}),de=await v(b,"beforeEdit",V$(ao(z,Yh(z,E)),{id:x}),H),oe=await G.get(b,x);if(!oe)throw new Error(`Record ${x} not found in model "${b}"`);let ie=await Fa(z,b,Jh(e,b,oe,de,x)),ae=ag(de,"id"),O;T.importing!==void 0?O=T.direct!==void 0?{importing:T.importing,direct:T.direct,patch:ae}:{importing:T.importing,patch:ae}:O=T.direct!==void 0?{direct:T.direct,patch:ae}:{patch:ae};let M=await G.update(b,ie,O);return y(b,"edit",M),await _(b,"afterEdit",M,H),M},async remove(b,x,E){let L=So(E),T=p(b),z=w(b,"remove",{id:x}),G=f(b,"beforeRemove"),H=G||f(b,"afterRemove")?await T.get(b,x):null;return G&&await ml("beforeRemove",G,H,z)===!1?!1:(await T.delete(b,x,L),y(b,"remove",H??{id:x}),await _(b,"afterRemove",H,z),!0)},async removeAll(b,x){let E=await h.getAll(b,{where:x,fields:["id"]}),L=0;for(let T of E)await h.remove(b,T.id)&&(L+=1);return L},async truncate(b){let x=p(b),E=x.truncate;typeof E=="function"&&await E.call(x,b)},async runAfterAdd(b,x){await _(b,"afterAdd",x,w(b,"add"))},async exportData(){let b={};for(let x of o.keys())b[x]=(await c(x).query(x,{})).rows;return b},async importData(b){for(let[x,E]of Object.entries(b)){if(!o.has(x)){console.warn(`[store] import skips "${x}": no such model`);continue}Array.isArray(E)&&E.length&&await h.addMany(x,E,{importing:!0})}},async close(){for(let b of Object.values(t))await b.close()}};return a(),h}var cg=async(e,t,s=!1)=>{let n=zl(e),r={};for(let i of Fl(e,t,s))r[i.store]=await i.type.open(e.app,i.store,i.at,n,i.store==="main");let o=lg({models:n,databases:r,defaultAdapter:"main"});return Na({request:pl(o)}),o};var Ao=class{open(t,s,n){return cg(t,s,n)}};var dg=(e,t)=>{let s=[],n=0,r=0;for(let o=0;o<e.length;o++){let i=e[o];i==="["||i==="("?n++:i==="]"||i===")"?n--:i===t&&n===0&&(s.push(e.slice(r,o)),r=o+1)}return s.push(e.slice(r)),s},hl=e=>{if(typeof e!="string"||!e)return null;let t=dg(e,":"),s=[];for(let p of t){let g=s[s.length-1];g!==void 0&&g.includes("[")&&!B$(g)?s[s.length-1]=`${g}:${p}`:s.push(p)}let n=s.pop(),r=s;if(n===void 0||n==="")return null;let o=!1;n.startsWith("!")?(o=!0,n=n.slice(1)):n.endsWith("!")&&(o=!0,n=n.slice(0,-1));let i=!1;n.startsWith("-")&&n.length>1&&!n.startsWith("-[")&&(i=!0,n=n.slice(1));let a=n,c=null,d=dg(n,"/");if(d.length>1){let p=d[d.length-1];(/^\d+(?:\.\d+)?$/.test(p)||/^\[.*\]$/.test(p))&&(c=p.startsWith("[")?p.slice(1,-1):p,a=d.slice(0,-1).join("/"))}return{raw:e,variants:r,important:o,negative:i,base:n,stem:a,modifier:c}},B$=e=>{let t=0;for(let s of e)s==="["?t++:s==="]"&&t--;return t<=0},js=e=>{let t="",s=0;for(let n=0;n<e.length;n++){let r=e[n];e.slice(n,n+4).toLowerCase()==="url("&&s++,s>0&&r===")"&&s--,r==="\\"&&e[n+1]==="_"?(t+="_",n++):r==="_"&&s===0?t+=" ":t+=r}return q$(t)},q$=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,J=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let s=/^([a-z-]+):(.+)$/.exec(t);return s&&!s[1].startsWith("--")&&W$.has(s[1])?{type:s[1],value:js(s[2])}:{type:null,value:js(t)}},W$=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var mg=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,H$=new Set(["transparent","currentColor","inherit"]),K$=e=>mg.test(e)||H$.has(e),Y$=e=>mg.test(e),zs=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",G$=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},Q$=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let s=Number(t[1])/Number(t[2])*100;return`${Number(s.toFixed(6))}%`};function xt(e,t={},s={}){let{keywords:n={},fractions:r=!0,arbitraryTypes:o=["length","size","percentage"]}=s;if(n[e]!==void 0)return n[e];if(t[e]!==void 0)return t[e];let i=G$(e);if(i!==null)return i;if(r){let c=Q$(e);if(c!==null)return c}let a=J(e);return a&&(a.type===null||o.includes(a.type))?a.type===null&&Y$(a.value)&&!a.value.startsWith("var(")?null:a.value:null}var On=(e,t,s)=>{let n=t===void 0?{}:t;if(n[e]!==void 0)return n[e];let r=J(e);return r?s!==null?s(r.value,r.type):r.value:null},ug=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},pg=(e,t)=>{if(e[t]!==void 0)return ug(e[t]);let s=t.split("-");for(let n=s.length-1;n>0;n--){let r=s.slice(0,n).join("-"),o=s.slice(n).join("-"),i=e[r];if(i&&typeof i=="object"&&i[o]!==void 0)return ug(i[o])}return null},fl=(e,t)=>{if(t==null)return e;let s=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${s}, transparent)`},To=(e,t,s,n={})=>{let r=pg(n,e),o=r!==null?r:pg(s,e);if(o!==null)return fl(o,t);let i=J(e);return i&&(i.type==="color"||i.type===null&&K$(i.value))?fl(i.value,t):null},Fs=(e,t={})=>{let s=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let r=Number(e);if(r<=s*2)return String(r/100)}let n=J(e);return n&&(n.type===null||n.type==="number"||n.type==="percentage")?n.value:null};function Ge(e,t={}){let s=t.keywords===void 0?{}:t.keywords;if(s[e]!==void 0)return s[e];if(/^\d+$/.test(e))return e;let n=J(e);return n&&(n.type===null||n.type==="number")?n.value:null}var ht=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,J$={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},X$=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),Io=e=>Array.isArray(e)?e.join(","):e,ns=(e,t)=>{let s=Io(t);return e.map(n=>`${n}:${s}`)},rs=" > :not([hidden]) ~ :not([hidden])",Z$={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},e0={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},gl=class{constructor(t,s){this.prefix=t,this.fn=s,this.order=0}},k=(e,t)=>new gl(e,t),hg=e=>{let t=(m,h)=>b=>{if(b.negative&&!h.negative)return null;let x=xt(b.restBase,e.spacing,h);return x===null?null:ns(m,b.negative?ht(x):x)},s=(m,h)=>b=>{if(b.negative)return null;let x=To(b.restStem,b.modifier,e.colors,h);return x===null?null:ns(m,x)},n=(m,h,b,x)=>E=>{if(E.negative&&!b.negative)return null;let L=E.restBase===""?"DEFAULT":E.restBase,T=On(L,h,x);return T===null?null:E.negative?typeof T=="string"?ns(m,ht(T)):null:ns(m,T)},r=(m,h,b)=>[k(m,t([h],b)),k(`${m}x`,t([`${h}-left`,`${h}-right`],b)),k(`${m}y`,t([`${h}-top`,`${h}-bottom`],b)),k(`${m}t`,t([`${h}-top`],b)),k(`${m}r`,t([`${h}-right`],b)),k(`${m}b`,t([`${h}-bottom`],b)),k(`${m}l`,t([`${h}-left`],b))],o=m=>h=>{if(h.negative)return null;if(h.restBase==="")return ns(m,"1px");if(/^\d+(?:\.\d+)?$/.test(h.restBase))return ns(m,`${h.restBase}px`);let b=J(h.restBase);return b&&(b.type==="length"||b.type==="line-width"||b.type===null&&zs(b.value))?ns(m,b.value):null},i=(m,h,b)=>x=>{if(x.negative)return null;let E=b?Fs(x.restBase):Ge(x.restBase);return E===null?null:[`${m}:${h}(${E})`]},a=(m,h)=>b=>{let x=null;if(/^\d+(?:\.\d+)?$/.test(b.restBase))x=`${b.restBase}deg`;else{let E=J(b.restBase);E&&(E.type===null||E.type==="angle")&&(x=E.value)}return x===null?null:(b.negative&&(x=ht(x)),h?[`${m}:${h}(${x})`]:[`${m}:${x}`])},c=m=>{let h=e.fontSize[m.restStem];if(h!==void 0){let x=Array.isArray(h)?h[0]:h,E=Array.isArray(h)?h[1]??null:null,T=(m.modifier!==null?xt(m.modifier,e.spacing):null)??E;return T?[`font-size:${x}`,`line-height:${T}`]:[`font-size:${x}`]}let b=J(m.restBase);return b&&(b.type==="length"||b.type==="absolute-size"||b.type==="relative-size"||b.type===null&&zs(b.value))?[`font-size:${b.value}`]:null},d=m=>h=>{if(h.negative)return null;let b=To(h.restStem,h.modifier,e.colors);return b===null?null:m==="from"?[`--tw-gradient-from:${b}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:m==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${b}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${b}`]},p=[k("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("z",m=>{let h=Ge(m.restBase,{keywords:{auto:"auto",...e.zIndex}});return h===null?null:[`z-index:${m.negative?ht(h):h}`]}),k("order",m=>{let h=Ge(m.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return h===null?null:[`order:${m.negative?ht(h):h}`]}),k("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),k("flex",m=>{let h=J(m.restBase);return h?[`flex:${h.value}`]:null}),k("grow",m=>{let h=Ge(m.restBase);return h===null?null:[`flex-grow:${h}`]}),k("shrink",m=>{let h=Ge(m.restBase);return h===null?null:[`flex-shrink:${h}`]}),k("grid-cols",m=>{if(m.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(m.restBase))return[`grid-template-columns:repeat(${m.restBase}, minmax(0, 1fr))`];let h=J(m.restBase);return h?[`grid-template-columns:${h.value}`]:null}),k("grid-rows",m=>{if(m.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(m.restBase))return[`grid-template-rows:repeat(${m.restBase}, minmax(0, 1fr))`];let h=J(m.restBase);return h?[`grid-template-rows:${h.value}`]:null}),k("col-span",m=>m.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(m.restBase)?[`grid-column:span ${m.restBase} / span ${m.restBase}`]:null),k("col-start",m=>{let h=Ge(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-column-start:${h}`]}),k("col-end",m=>{let h=Ge(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-column-end:${h}`]}),k("col",m=>{if(m.restBase==="auto")return["grid-column:auto"];let h=J(m.restBase);return h?[`grid-column:${h.value}`]:null}),k("row-span",m=>m.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(m.restBase)?[`grid-row:span ${m.restBase} / span ${m.restBase}`]:null),k("row-start",m=>{let h=Ge(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-row-start:${h}`]}),k("row-end",m=>{let h=Ge(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-row-end:${h}`]}),k("row",m=>{if(m.restBase==="auto")return["grid-row:auto"];let h=J(m.restBase);return h?[`grid-row:${h.value}`]:null}),k("gap",t(["gap"],{})),k("gap-x",t(["column-gap"],{})),k("gap-y",t(["row-gap"],{})),k("space-x",m=>{let h=xt(m.restBase,e.spacing);return h===null?null:{decls:[`margin-left:${m.negative?ht(h):h}`],childSelector:rs,keyframes:null}}),k("space-y",m=>{let h=xt(m.restBase,e.spacing);return h===null?null:{decls:[`margin-top:${m.negative?ht(h):h}`],childSelector:rs,keyframes:null}}),k("divide-x",m=>m.restBase===""?{decls:["border-left-width:1px"],childSelector:rs,keyframes:null}:/^\d+$/.test(m.restBase)?{decls:[`border-left-width:${m.restBase}px`],childSelector:rs,keyframes:null}:null),k("divide-y",m=>m.restBase===""?{decls:["border-top-width:1px"],childSelector:rs,keyframes:null}:/^\d+$/.test(m.restBase)?{decls:[`border-top-width:${m.restBase}px`],childSelector:rs,keyframes:null}:null),k("divide",m=>{let h=To(m.restStem,m.modifier,e.colors,e.borderColor);return h===null?null:{decls:[`border-color:${h}`],childSelector:rs,keyframes:null}}),k("columns",m=>{let h=Ge(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`columns:${h}`]})],g=[];for(let m of p)g.push(m);for(let m of r("p","padding",{}))g.push(m);for(let m of r("m","margin",{negative:!0,keywords:{auto:"auto"}}))g.push(m);let f=[k("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),k("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),k("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),k("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),k("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),k("max-w",m=>{if(m.negative)return null;let h=/^screen-(.+)$/.exec(m.restBase);if(h&&e.screens[h[1]])return[`max-width:${e.screens[h[1]]}`];let b=e.maxWidth[m.restBase];if(b!==void 0)return[`max-width:${b}`];let x=xt(m.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return x===null?null:[`max-width:${x}`]}),k("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),k("text",c),k("text",s(["color"],e.textColor)),k("font",n(["font-weight"],e.fontWeight,{},(m,h)=>h==="number"||h===null&&/^\d+$/.test(m)?m:null)),k("font",n(["font-family"],e.fontFamily,{},(m,h)=>h==="family-name"||h==="generic-name"||h===null?m:null)),k("leading",m=>{let h=e.lineHeight[m.restBase];if(h!==void 0)return[`line-height:${h}`];let b=xt(m.restBase,e.spacing,{fractions:!1});return b===null?null:[`line-height:${b}`]}),k("tracking",n(["letter-spacing"],e.letterSpacing,{negative:!0},null)),k("line-clamp",m=>{let h=Ge(m.restBase);return h===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${h}`]}),k("indent",t(["text-indent"],{negative:!0})),k("decoration",s(["text-decoration-color"],{})),k("decoration",m=>{if(m.restBase==="auto")return["text-decoration-thickness:auto"];if(m.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(m.restBase))return[`text-decoration-thickness:${m.restBase}px`];let h=J(m.restBase);return h&&(h.type==="length"||h.type===null&&zs(h.value))?[`text-decoration-thickness:${h.value}`]:null}),k("underline-offset",m=>{if(/^\d+$/.test(m.restBase))return[`text-underline-offset:${m.restBase}px`];let h=J(m.restBase);return h?[`text-underline-offset:${h.value}`]:null}),k("bg",s(["background-color"],e.backgroundColor)),k("bg",m=>{let h=J(m.restBase);return h?h.type==="url"||h.type==="image"||/^url\(/.test(h.value)?[`background-image:${h.value}`]:h.type==="length"||h.type==="size"?[`background-size:${h.value}`]:h.type==="position"?[`background-position:${h.value}`]:null:null}),k("from",d("from")),k("via",d("via")),k("to",d("to")),k("border",o(["border-width"])),k("border",s(["border-color"],e.borderColor)),k("border-x",o(["border-left-width","border-right-width"])),k("border-x",s(["border-left-color","border-right-color"],e.borderColor)),k("border-y",o(["border-top-width","border-bottom-width"])),k("border-y",s(["border-top-color","border-bottom-color"],e.borderColor)),k("border-t",o(["border-top-width"])),k("border-t",s(["border-top-color"],e.borderColor)),k("border-r",o(["border-right-width"])),k("border-r",s(["border-right-color"],e.borderColor)),k("border-b",o(["border-bottom-width"])),k("border-b",s(["border-bottom-color"],e.borderColor)),k("border-l",o(["border-left-width"])),k("border-l",s(["border-left-color"],e.borderColor)),k("border-spacing",t(["border-spacing"],{})),k("rounded",n(["border-radius"],e.borderRadius,{},null)),k("rounded-t",n(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),k("rounded-r",n(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),k("rounded-b",n(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),k("rounded-l",n(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),k("rounded-tl",n(["border-top-left-radius"],e.borderRadius,{},null)),k("rounded-tr",n(["border-top-right-radius"],e.borderRadius,{},null)),k("rounded-br",n(["border-bottom-right-radius"],e.borderRadius,{},null)),k("rounded-bl",n(["border-bottom-left-radius"],e.borderRadius,{},null)),k("outline",m=>{if(/^\d+$/.test(m.restBase))return[`outline-width:${m.restBase}px`];let h=J(m.restBase);return h&&(h.type==="length"||h.type===null&&zs(h.value))?[`outline-width:${h.value}`]:null}),k("outline",s(["outline-color"],{})),k("outline-offset",m=>{let h=null;if(/^\d+$/.test(m.restBase))h=`${m.restBase}px`;else{let b=J(m.restBase);b&&(h=b.value)}return h===null?null:[`outline-offset:${m.negative?ht(h):h}`]}),k("shadow",n(["box-shadow"],e.boxShadow,{},(m,h)=>h===null||h==="shadow"?m:null)),k("ring",m=>{let h=null;return m.restBase===""?h="3px":/^\d+$/.test(m.restBase)&&(h=`${m.restBase}px`),h===null?null:[`box-shadow:0 0 0 ${h} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),k("ring",s(["--tw-ring-color"],{})),k("opacity",m=>{let h=Fs(m.restBase);return h===null?null:[`opacity:${h}`]}),k("blur",m=>{let h=On(m.restBase===""?"DEFAULT":m.restBase,e.blur,null);return h===null?null:[`filter:blur(${Io(h)})`]}),k("brightness",i("filter","brightness",!0)),k("contrast",i("filter","contrast",!0)),k("saturate",i("filter","saturate",!0)),k("hue-rotate",a("filter","hue-rotate")),k("drop-shadow",m=>{let h=On(m.restBase===""?"DEFAULT":m.restBase,e.dropShadow,null);return h===null?null:[`filter:drop-shadow(${Io(h)})`]}),k("backdrop-blur",m=>{let h=On(m.restBase===""?"DEFAULT":m.restBase,e.blur,null);return h===null?null:[`backdrop-filter:blur(${Io(h)})`]}),k("backdrop-brightness",i("backdrop-filter","brightness",!0)),k("backdrop-contrast",i("backdrop-filter","contrast",!0)),k("backdrop-saturate",i("backdrop-filter","saturate",!0)),k("backdrop-opacity",i("backdrop-filter","opacity",!0)),k("transition",m=>{let h=e0[m.restBase===""?"DEFAULT":m.restBase];if(h===void 0){let b=J(m.restBase);return b?[`transition-property:${b.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${h}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),k("duration",m=>{if(/^\d+$/.test(m.restBase))return[`transition-duration:${m.restBase}ms`];let h=J(m.restBase);return h?[`transition-duration:${h.value}`]:null}),k("delay",m=>{if(/^\d+$/.test(m.restBase))return[`transition-delay:${m.restBase}ms`];let h=J(m.restBase);return h?[`transition-delay:${h.value}`]:null}),k("ease",n(["transition-timing-function"],e.transitionTimingFunction,{},null)),k("animate",m=>{if(m.restBase==="none")return["animation:none"];let h=Z$[m.restBase];if(h)return{decls:[`animation:${h[0]}`],childSelector:null,keyframes:h[1]};let b=J(m.restBase);return b?[`animation:${b.value}`]:null}),k("translate-x",m=>{let h=xt(m.restBase,e.spacing,{keywords:{full:"100%"}});return h===null?null:[`--tw-translate-x:${m.negative?ht(h):h}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),k("translate-y",m=>{let h=xt(m.restBase,e.spacing,{keywords:{full:"100%"}});return h===null?null:[`--tw-translate-y:${m.negative?ht(h):h}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),k("rotate",a("rotate",null)),k("scale",m=>{let h=Fs(m.restBase);return h===null?null:[`scale:${h}`]}),k("scale-x",m=>{let h=Fs(m.restBase);return h===null?null:[`scale:${h} 1`]}),k("scale-y",m=>{let h=Fs(m.restBase);return h===null?null:[`scale:1 ${h}`]}),k("skew-x",a("transform","skewX")),k("skew-y",a("transform","skewY")),k("cursor",m=>{if(X$.has(m.restBase))return[`cursor:${m.restBase}`];let h=J(m.restBase);return h?[`cursor:${h.value}`]:null}),k("will-change",m=>{let h=J(m.restBase);return h?[`will-change:${h.value}`]:null}),k("caret",s(["caret-color"],{})),k("accent",s(["accent-color"],{})),k("placeholder",s(["color"],{})),k("fill",s(["fill"],{})),k("stroke",s(["stroke"],{})),k("stroke",m=>{if(/^\d+$/.test(m.restBase))return[`stroke-width:${m.restBase}`];let h=J(m.restBase);return h&&(h.type==="length"||h.type==="number"||h.type===null&&zs(h.value))?[`stroke-width:${h.value}`]:null}),k("aspect",m=>{let h=J(m.restBase);return h?[`aspect-ratio:${h.value}`]:null}),k("object",m=>{let h=J(m.restBase);return h?[`object-position:${h.value}`]:null}),k("content",m=>{let h=J(m.restBase);return h?[`content:${h.value}`]:null}),k("align",m=>{let h=J(m.restBase);return h?[`vertical-align:${h.value}`]:null}),k("list",m=>{let h=J(m.restBase);return h?[`list-style-type:${h.value}`]:null})];for(let m of f)g.push(m);let y=new Map,w=0;for(let[m,h]of Object.entries(J$))y.set(m,{decls:h.split(";"),childSelector:null,keyframes:null,order:w++});for(let m of g)m.order=w++;let v=m=>{let h=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(m);return h?{decls:[`${h[1]}:${h[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:w}:null};return{match:m=>{if(!m.negative&&!m.modifier){let h=y.get(m.base);if(h)return h}for(let h of g){let b=null;if(m.base===h.prefix?b="":m.base.startsWith(`${h.prefix}-`)&&(b=m.base.slice(h.prefix.length+1)),b===null)continue;let x=m.stem===h.prefix?"":m.stem.startsWith(`${h.prefix}-`)?m.stem.slice(h.prefix.length+1):b,E=h.fn({raw:m.raw,variants:m.variants,important:m.important,negative:m.negative,base:m.base,stem:m.stem,modifier:m.modifier,restBase:b,restStem:x});if(E!==null)return Array.isArray(E)?{decls:E,childSelector:null,keyframes:null,order:h.order}:{decls:E.decls,childSelector:E.childSelector,keyframes:E.keyframes,order:h.order}}return m.base.startsWith("[")?v(m.base):null}}};var bl=e=>{let t="";for(let s=0;s<e.length;s++){let n=e[s];s===0&&/\d/.test(n)?t+=`\\3${n} `:/[a-zA-Z0-9_-]/.test(n)?t+=n:t+=`\\${n}`}return t},Eo={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},fg={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},gg={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},bg=e=>{let t=s=>parseInt(e[s]??"",10)||0;return(s,n)=>{let r=[],o="",i=[],a=0;for(let p of s){if(Eo[p]!==void 0){o+=Eo[p];continue}if(fg[p]!==void 0){o+=fg[p];continue}if(e[p]!==void 0){i.push(`(min-width: ${e[p]})`),a=Math.max(a,t(p));continue}if(p.startsWith("max-")&&e[p.slice(4)]!==void 0){let g=p.slice(4);i.push(`(max-width: ${parseInt(e[g]??"",10)-.02}px)`),a=Math.max(a,1e5+(1e5-t(g)));continue}if(gg[p]!==void 0){let[g,f]=gg[p];i.push(g),a=Math.max(a,f);continue}if(p==="dark"){r.push(":root.dark");continue}if(p==="ltr"||p==="rtl"){r.push(`[dir="${p}"]`);continue}if(p.startsWith("group-")){let g=Eo[p.slice(6)];if(g===void 0)return null;r.push(`.group${g}`);continue}if(p.startsWith("peer-")){let g=Eo[p.slice(5)];if(g===void 0)return null;r.push(`.peer${g} ~`);continue}if(p.startsWith("aria-")){let g=p.slice(5);g.startsWith("[")&&g.endsWith("]")?o+=`[aria-${js(g.slice(1,-1))}]`:o+=`[aria-${g}="true"]`;continue}if(p.startsWith("data-")){let g=p.slice(5);g.startsWith("[")&&g.endsWith("]")?o+=`[data-${js(g.slice(1,-1))}]`:o+=`[data-${g}]`;continue}if(p.startsWith("[")&&p.endsWith("]")){let g=js(p.slice(1,-1));if(!g.includes("&"))return null;let f=`.${bl(n)}${o}`,y=g.replaceAll("&",f);return{selector:r.length?`${r.join(" ")} ${y}`:y,medias:i,weight:a}}return null}let c=`.${bl(n)}${o}`;return{selector:r.length?`${r.join(" ")} ${c}`:c,medias:i,weight:a}}};var Do=e=>{let t=new Map,s=new Set;for(let o of e){o.keyframes&&s.add(o.keyframes);let i=o.medias.join(" and "),a=t.get(i);a||t.set(i,a={weight:o.weight,rules:[]}),a.weight=Math.max(a.weight,o.weight),a.rules.push(o)}let n=Array.from(t.entries()).sort((o,i)=>o[0]===""?-1:i[0]===""?1:o[1].weight-i[1].weight||(o[0]<i[0]?-1:1)),r=[...Array.from(s).sort()];for(let[o,i]of n){i.rules.sort((c,d)=>c.order-d.order||(c.cls<d.cls?-1:c.cls>d.cls?1:0));let a=i.rules.map(c=>{let d=c.important?c.decls.map(p=>`${p} !important`).join(";"):c.decls.join(";");return`${c.selector}{${d}}`});o===""?r.push(...a):r.push(`@media ${o}{${a.join("")}}`)}return r.join(`
`)};var t0=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,Oo=e=>typeof e=="string"&&t0.test(e.trim()),yl=(e={})=>{let t={};for(let[s,n]of Object.entries(e?.color??{}))Oo(n)&&(t[s]=`var(--color-${s})`);for(let[s,n]of Object.entries(e?.text??{}))s==="color"||t[s]||!Oo(n)||(t[s]=`var(--text-${s})`);return t},s0=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"&&/^[\d.]+(?:rem|px|em)$/.test(n.trim())&&(t[s]=`var(--text-${s})`);return t},$t=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),yg={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:$t("surface"),accent:$t("accent"),inverse:$t("inverse"),primary:$t("primary"),secondary:$t("secondary"),success:$t("success"),danger:$t("danger"),warning:$t("warning"),info:$t("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},n0={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},rt={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...n0,...yg},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},Cn=(e,t,s=()=>!0)=>{let n={};for(let[r,o]of Object.entries(e??{}))typeof o=="string"&&s(r,o)&&(n[r]=`var(--${t}-${r})`);return n},r0=e=>{let t={};for(let[s,n]of Object.entries(e))typeof n=="string"&&!s.startsWith("on-")&&!e[`on-${s}`]&&(t[`on-${s}`]=`var(--color-on-${s})`);return t},o0=e=>{let t={};for(let[s,n]of Object.entries(e??{}))typeof n=="string"?t[s]=n:typeof n=="number"&&(t[s]=String(n));return t},Mn=(e={},t={})=>{let s=t.palette===void 0?null:t.palette,n=yl(e),r=yl({color:e?.color}),o=s!==null?{...s,...rt.colors}:{...rt.colors};for(let[i,a]of Object.entries({...n,...r0(r)})){let c=o[i];o[i]=c&&typeof c=="object"?{...c,DEFAULT:a}:a}return{...rt,screens:{...rt.screens,...o0(e?.screens)},colors:o,spacing:{...rt.spacing,...Cn(e?.spacing,"spacing")},borderRadius:{...rt.borderRadius,...Cn(e?.radius,"radius")},boxShadow:{...rt.boxShadow,...Cn(e?.shadow,"shadow")},lineHeight:{...rt.lineHeight,...Cn(e?.leading,"leading")},fontSize:{...rt.fontSize,...s0(e?.text)},fontFamily:{...rt.fontFamily,...Cn(e?.font,"font",(i,a)=>i!=="google"&&i!=="size"&&!/^\d/.test(a)&&!Oo(a))}}};var wl=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var wg=(e={})=>{let t=e.theme===void 0?Mn():e.theme,s=e.safelist===void 0?[]:e.safelist,n=hg(t),r=bg(t.screens),o=new Map,i=d=>{if(o.has(d))return o.get(d)??null;let p=a(d);return o.set(d,p),p},a=d=>{let p=hl(d);if(!p)return null;let g=n.match(p);if(!g)return null;let f=r(p.variants,d);return f?{cls:d,selector:g.childSelector!==null?f.selector+g.childSelector:f.selector,medias:f.medias,weight:f.weight,decls:g.decls,order:g.order,important:p.important,keyframes:g.keyframes===null?void 0:g.keyframes}:null};return{compile:i,generate:(d=[])=>{let p=[],g=[],f=[],y=new Set;for(let w of[...s,...d]){if(y.has(w))continue;y.add(w);let v=i(w);v?(p.push(w),f.push(v)):g.push(w)}return{css:Do(f),matched:p,unknown:g}},stringify:Do,theme:t}};var vg=(e,t={})=>{let s=t.doc??globalThis.document,n=t.raf??(T=>requestAnimationFrame(T)),r=t.preflight??!0,o=new Set,i=[],a=null,c=!1,d=null,p=()=>a||(a=s.querySelector("style[data-tw-runtime]"),a||(a=s.createElement("style"),a.setAttribute("data-tw-runtime",""),s.head.appendChild(a)),a),g=()=>{c=!1;let T=e.stringify(i),z=r?`${wl}
${T}`:T;p().textContent=z},f=()=>{c||(c=!0,n(g))},y=T=>{if(o.has(T))return;o.add(T);let z=e.compile(T);z?(i.push(z),f()):/[:[/]/.test(T)&&/[a-z]/i.test(T)&&!/^[a-z]+\/[a-z.+-]+$/.test(T)&&console.warn(`[tw] unknown class: ${T}`)},w=T=>{for(let z of T)y(z)},v=T=>{if(T.classList)for(let z of T.classList)y(z)},_=T=>{if(v(T),T.querySelectorAll)for(let z of T.querySelectorAll("[class]"))v(z)},m=T=>{for(let z of T)if(z.type==="attributes")v(z.target);else for(let G of z.addedNodes)G.nodeType===1&&_(G)},h={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},b=typeof WeakSet<"u"?new WeakSet:null,x=T=>{!T||b?.has(T)||(b?.add(T),_(T),d?.observe(T,h))};return{start:()=>{typeof MutationObserver<"u"&&(d=new MutationObserver(m)),x(s.documentElement),f()},stop:()=>{d?.disconnect(),d=null},addClasses:w,flush:g,seen:o,unknown:()=>[...o].filter(T=>!e.compile(T))}};var Co=class{runtime=null;start(t){if(this.runtime!==null)return;let s=wg({theme:Mn(t)}),n=vg(s);n.start(),this.runtime=n}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await Ul(sg,{adapters:[new xo],stores:new Ao,utilities:new Co});
