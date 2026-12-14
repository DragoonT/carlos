import{a as U}from"./chunk-JHNMGWIY.js";import{a as Zl}from"./chunk-PQLN4WFH.js";import{D as Nr,U as Jl,V as Xl,a as Lr,b as Uo,c as At,d as Wl,e as ve,n as Ae,na as Oe,o as je,oa as it,pa as bt,q as ce,qa as Vo,ra as ec,s as Hl,sa as tc,ta as sc,ua as W,x as Kl}from"./chunk-W5ZOVZWX.js";import"./chunk-CHXKOOYW.js";import{a as Ue,b as re,c as Ie,d as rc,e as cs,f as ds,g as yt,h as us,i as Ks,j as jr,k as ps,m as zr,n as Fr}from"./chunk-UPKYKQYD.js";import{B as Yl,C as Gl,D as Ql,a as Sl,b as Qe,c as Al,d as _t,e as Il,f as Tl,h as nt,i as qs,j as is,k as as,l as El,m as Dl,n as Ol,o as Cl,p as Mr,q as Pr,r as Lo,s as St,t as Ll,u as Nl,v as jl,w as No,x as zl,y as Rr,z as N}from"./chunk-7BZDBJ2I.js";import{a as Ws,b as Hs,c as gt,i as ot,j as Ro,k as Or,l as Cr,m as Ml,n as Pl,o as Rl}from"./chunk-YBI3YIHO.js";import{e as Po,h as Fl,j as Ul,k as jo,n as Vl,o as zo,p as Bl,q as ql,s as we,t as Fo,u as q}from"./chunk-QNM7WQWM.js";import{a as Ur,b as ms}from"./chunk-OHFVLBGN.js";import{a as $l,d as u,j as P,m as l,n as Bs,p as _l,s as V,t as T,u as os}from"./chunk-LRVWTZ2R.js";import{c as Fe,d as kl,e as Mo}from"./chunk-W3AUBLU2.js";import{a as Se}from"./chunk-HYY52EYC.js";import{ia as Ut,oa as ls}from"./chunk-EMLM7U7G.js";import"./chunk-SQE76S5B.js";var Bo=class{values={};string(t){let s=this.values[t];return typeof s=="string"?s:void 0}flag(t){return this.values[t]===!0}list(t){let s=this.values[t];return Array.isArray(s)?s.filter(r=>typeof r=="string"):[]}},qo=class{name;host;title;theme;scheme;locale;locales;localized;icons;url;base;prerender;prerenderRenderer;worker;transitions;utilities;focusOnNavigate;stores;root;layout;extensionsOff;profiles;argsSchema;args=new Bo;lifecycle=null;constructor(t){this.name=t.name,this.host=t.host,this.title=t.title,this.theme=t.theme,this.scheme=t.scheme??"system",this.locale=t.locale??"en";let s=t.locales??[];if(this.locales=s.length>0?[...s]:[this.locale],!this.locales.includes(this.locale))throw new Error(`The app's locale "${this.locale}" is not among its locales (${this.locales.join(", ")})`);this.localized=this.locales.length>1,this.icons=t.icons??"lucide",this.url=t.url===void 0?void 0:t.url.replace(/\/+$/,""),this.base=Po(t),this.prerender=t.prerender===!0||typeof t.prerender=="string",this.prerenderRenderer=t.prerender==="markup"||t.prerender==="browser"?t.prerender:void 0,this.worker=t.worker===!0,this.transitions=t.transitions===!0,this.utilities=t.utilities===!0,this.focusOnNavigate=t.focusOnNavigate!==!1;let r={};r.main={};let n=t.stores??{};for(let i of Object.keys(n))r[i]=n[i]??{};this.stores=r,this.root=t.root,this.layout=t.layout,this.extensionsOff=t.extensions?.off??[];let o=t.profiles??{};for(let i of Object.keys(o))if(!/^[a-z][a-z0-9-]*$/.test(i))throw new Error(`The profile name "${i}" is not lower-case letters, digits and dashes starting with a letter`);this.profiles=o,this.argsSchema=t.args??{}}restart(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.restart(t)}quit(t){return this.lifecycle===null?Promise.reject(new Error("the app is not running")):this.lifecycle.quit(t)}},nc=e=>new qo(e);var It=(e,t,s)=>{if(typeof e.addEventListener=="function")return e.start?.(),e.addEventListener(t,s),()=>e.removeEventListener?.(t,s);if(typeof e.on=="function"){let r=e.on(t,s);return typeof r=="function"?r:()=>{}}throw new TypeError("port has no addEventListener or on")};var wg=e=>{if(!(e instanceof Error))return{name:"Error",message:String(e)};let t={name:e.name,message:e.message},r=JSON.parse(JSON.stringify(e)??"{}");if(typeof r=="object"&&r!==null&&!Array.isArray(r)){let n=r;for(let o of Object.keys(n))t[o]=n[o]}return t},vg=e=>{let t=new Error(e.message);t.name=e.name;for(let s of Object.keys(e))s!=="name"&&s!=="message"&&Reflect.set(t,s,e[s]);return t},Vr=e=>e.data,oc=(e,t)=>({dispose:It(e,"message",r=>{let n=Vr(r);if(typeof n!="object"||n===null)return;let o=n;if(o.kind!=="request"||typeof o.id!="string"||typeof o.name!="string")return;let i=o.id,a=o.name,c=o.payload,d=f=>e.postMessage(f),p=t[a];if(typeof p!="function"){d({kind:"response",id:i,ok:!1,error:{name:"Error",message:"unknown request"}});return}let g={progress:f=>e.postMessage({kind:"progress",id:i,value:f})};Promise.resolve().then(()=>p(c,g)).then(f=>d({kind:"response",id:i,ok:!0,value:f}),f=>d({kind:"response",id:i,ok:!1,error:wg(f)}))})}),Br=(e,t={})=>{let s=t.timeoutMs??5e3,r=t.idPrefix??"",n=0,o=!1,i=new Map,a=w=>{let _=i.get(w);if(_)return i.delete(w),_.timer!==null&&clearTimeout(_.timer),_},c=It(e,"message",w=>{let _=Vr(w);if(typeof _!="object"||_===null)return;let m=_;if(typeof m.id!="string")return;if(m.kind==="progress"){let b=i.get(m.id);b&&b.onProgress?.(m.value);return}if(m.kind!=="response")return;let h=a(m.id);h&&(m.ok?h.resolve(m.value):h.reject(vg(m.error??{name:"Error",message:"the request failed"})))}),d=()=>{if(o)return;o=!0;let w=[...i.values()];i.clear();for(let _ of w)_.timer!==null&&clearTimeout(_.timer),_.reject(new Error(`rpc: closed with request "${_.name}" in flight`));c()},p=It(e,"error",d),g=It(e,"messageerror",d),f=(w,_,m={})=>{if(o)return Promise.reject(new Error(`rpc: request "${w}" sent after close`));let h=`${r}${n++}`,b=m.timeoutMs??s;return new Promise((x,E)=>{let L={name:w,resolve:x,reject:E,timer:null,onProgress:m.onProgress};b>0&&(L.timer=setTimeout(()=>{let I=a(h);I&&I.reject(new Error(`rpc: request "${w}" timed out after ${b}ms`))},b)),i.set(h,L);try{e.postMessage({kind:"request",id:h,name:w,payload:_},m.transfer)}catch(I){let z=a(h);z&&z.reject(I instanceof Error?I:new Error(String(I)))}})},y=(w,_,m={})=>{e.postMessage({kind:"request",id:`${r}${n++}`,name:w,payload:_},m.transfer)},v=()=>{p(),g()};return{request:f,post:y,close:()=>{d(),v()}}},qr=(e,t)=>{let s=[],r=new Map,n=!1,o=0;for(let a of Object.keys(t)){let c=t[a];c!==void 0&&(r.set(a,c),s.push(c.on(d=>{n||e.postMessage({kind:"event",event:a,value:d})})))}let i=It(e,"message",a=>{let c=Vr(a);if(typeof c!="object"||c===null)return;let d=c;if(d.kind!=="event"||typeof d.event!="string")return;let p=r.get(d.event);if(!p){o++;return}n=!0;try{p.emit(d.value)}finally{n=!1}});return{dispose:()=>{i();for(let a of s)a()},ignored:()=>o}},Ys=(e,t,s,r)=>{let n=r.owner,o=[],i=!0;n&&o.push(s.subscribe(c=>{if(i){i=!1;return}e.postMessage({kind:"mirror",signal:t,value:c})}));let a=It(e,"message",c=>{let d=Vr(c);if(typeof d!="object"||d===null)return;let p=d;if(p.signal===t){if(n&&p.kind==="hello"){e.postMessage({kind:"mirror",signal:t,value:s.peek()});return}!n&&p.kind==="mirror"&&(s.value=p.value)}});return o.push(a),n||e.postMessage({kind:"hello",signal:t}),{dispose:()=>{for(let c of o)c()}}};var xg=Object.freeze(["app.paused","app.resumed","bluetooth.disconnected","bluetooth.value","calls.on","capture.state","heart.rate","library.changed","library.transcribe","live.action","lock.pin","lock.wake","media.transcode","messages.onSend","stores.event","tasks.done","terminal.data","terminal.exit","workout.control","workout.sample","workout.state"]);var ic=new WeakMap,ac=null,Wr=(e=3e3)=>new Promise(t=>{let s=Date.now(),r=()=>{let n=globalThis.carlos;if(n!==void 0){let o=ic.get(n);if(o!==void 0){ac=o,t(o.carlos);return}let i=Br(n.port),a={};for(let f of xg)a[f]=Se();qr(n.port,a);let c=null,p={present:!0,ready:i.request("app.info",[]).then(f=>(f!==null&&typeof f=="object"&&(c=f),f)),can:f=>c!==null&&Array.isArray(c.capabilities)&&c.capabilities.includes(f),request:(f,y)=>i.request(f,y===void 0?[]:y),on:(f,y)=>a[f]?.on(y)??(()=>{}),port:n.port},g={port:n.port,carlos:p};ic.set(n,g),ac=g,t(p)}else Date.now()-s>e?t(null):setTimeout(r,20)};r()});var Hr=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},$g=e=>"#"+e.map(t=>Math.round(Math.min(255,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),Kr=e=>{if(typeof e!="string")return null;let t=e.trim().replace(/^#/,"").toLowerCase();return/^[0-9a-f]{6}$/.test(t)?"#"+t:/^[0-9a-f]{3}$/.test(t)?"#"+[...t].map(s=>s+s).join(""):null},fs=(e,t,s)=>{let[r,n]=[Hr(e),Hr(t)];return $g(r.map((o,i)=>o*s+n[i]*(1-s)))},gs=e=>{let t=o=>{let i=o/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4},[s,r,n]=Hr(e);return .2126*t(s)+.7152*t(r)+.0722*t(n)},hs=(e,t)=>{let[s,r]=[gs(e),gs(t)].sort((n,o)=>o-n);return(s+.05)/(r+.05)};var Wo=(e,t,s)=>{for(let r=.5;r<=1;r+=.02){let n=fs(e,t,r);if(hs(n,t)>=s)return n}return e},lc=(e,t)=>{let[s,r,n]=Hr(e);return`rgba(${s}, ${r}, ${n}, ${t})`},kg=Object.freeze({layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"}),_g=Object.freeze({layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"}),Ho=(e,t="calm")=>{let s=e.roles??{},r=s.ground??e.ground??"";if(t==="bold"){let n=s.text??e.ink??"",o=gs(r)<.03?s.accent??e.accent??n:n;return{layer:o,layerText:r,layerText2:Wo(r,o,4.5),layerQuiet:fs(r,o,.1),layerPrimary:r,onLayerPrimary:o}}return e.scheme==="light"||gs(r)>.4?_g:kg},cc=(e,t,s="calm")=>{let{ground:r,ink:n,accent:o,scheme:i}=e,a=p=>fs(n,r,p),c=hs(r,o)>=4.5?r:["#ffffff","#000000"].sort((p,g)=>hs(g,o)-hs(p,o))[0],d={ground:r,bar:a(.025),pane:a(.04),surface:a(.06),chrome:a(.09),raised:a(.11),field:fs("#000000",r,i==="dark"?.12:.05),hover:a(.14),scrim:lc(fs("#000000",r,.7),.6),text:n,text2:Wo(n,r,4.5),text3:Wo(n,r,3),accent:o,onAccent:c,accentSoft:lc(o,.2),accentText:hs(o,r)>=4.5?o:n,secure:t.secure,warning:t.warning,danger:t.danger,shadow1:t.shadow1,shadow2:t.shadow2,shadow3:t.shadow3,shadow4:t.shadow4,...e.roles??{}};return{...d,...Ho({...e,roles:d},s)}};var Gs=Object.freeze({cobalt:{id:"cobalt",name:"Cobalt",scheme:"dark",ground:"#2457c5",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#2457c5",bar:"#295bc5",pane:"#2c5dc6",surface:"#3060c6",chrome:"#3764c7",raised:"#3b67c7",field:"#204dad",hover:"#416cc8",scrim:"rgba(11, 26, 59, 0.6)",text:"#f3ead8",text2:"#dad8d6",text3:"#a4b2d1",accent:"#f3ead8",onAccent:"#2457c5",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},palette:{id:"palette",name:"Palette",scheme:"light",ground:"#0abfbc",ink:"#29221f",accent:"#29221f",roles:{ground:"#0abfbc",bar:"#0bbbb8",pane:"#0bb9b6",surface:"#0cb6b3",chrome:"#0db1ae",raised:"#0daeab",field:"#0ab5b3",hover:"#0ea9a6",scrim:"rgba(3, 57, 56, 0.6)",text:"#29221f",text2:"#224542",text3:"#1c6461",accent:"#29221f",onAccent:"#0abfbc",accentSoft:"rgba(41, 34, 31, 0.2)",accentText:"#29221f",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0abfbc",emerald:"#13747d",crimson:"#f26b78",orange:"#f26b78",magenta:"#13747d",teal:"#13747d",violet:"#29221f",steel:"#13747d",amber:"#f26b78",mauve:"#13747d",cyan:"#0abfbc",lime:"#13747d",night:"#1e2433"}},night:{id:"night",name:"Night",scheme:"dark",ground:"#0c0e15",ink:"#eef0f4",accent:"#2d7dff",roles:{ground:"#0c0e15",bar:"#121419",pane:"#16181f",surface:"#1b1e26",chrome:"#23272f",raised:"#262a35",field:"#101218",hover:"#2b2f39",scrim:"rgba(6, 7, 12, 0.6)",text:"#eef0f4",text2:"#9ca3af",text3:"#6b7280",accent:"#2d7dff",onAccent:"#ffffff",accentSoft:"rgba(45, 125, 255, 0.2)",accentText:"#8fb6ff",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},day:{id:"day",name:"Day",scheme:"light",ground:"#e6e8ee",ink:"#15171c",accent:"#1f6bf0",roles:{ground:"#e6e8ee",bar:"#f4f5f8",pane:"#eef0f4",surface:"#ffffff",chrome:"#eceef2",raised:"#f5f6f9",field:"#e4e7ec",hover:"#e1e4ea",scrim:"rgba(20, 22, 30, 0.35)",text:"#15171c",text2:"#4b5563",text3:"#8a919c",accent:"#1f6bf0",onAccent:"#ffffff",accentSoft:"rgba(31, 107, 240, 0.14)",accentText:"#1a5ad0",secure:"#1f9d55",warning:"#b86e00",danger:"#d1343b",shadow1:"0 -4px 14px rgba(20, 24, 40, 0.08)",shadow2:"0 22px 60px rgba(20, 24, 40, 0.22), 0 6px 18px rgba(20, 24, 40, 0.1)",shadow3:"0 16px 44px rgba(20, 24, 40, 0.24), 0 4px 12px rgba(20, 24, 40, 0.12)",shadow4:"0 30px 90px rgba(20, 24, 40, 0.3), 0 8px 24px rgba(20, 24, 40, 0.14)",layer:"#fbf7ef",layerText:"#2a2320",layerText2:"#6b5f57",layerQuiet:"#ece4d6",layerPrimary:"#2a2320",onLayerPrimary:"#fbf7ef"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},forest:{id:"forest",name:"Forest",scheme:"dark",ground:"#1f5c45",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#1f5c45",bar:"#246049",pane:"#27624b",surface:"#2c654e",chrome:"#326952",raised:"#366c55",field:"#1b513d",hover:"#3d705a",scrim:"rgba(9, 28, 21, 0.6)",text:"#f3ead8",text2:"#c0c8b5",text3:"#91a994",accent:"#f3ead8",onAccent:"#1f5c45",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},crimson:{id:"crimson",name:"Crimson",scheme:"dark",ground:"#9e1b32",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#9e1b32",bar:"#a02036",pane:"#a12339",surface:"#a3273c",chrome:"#a62e41",raised:"#a73244",field:"#8b182c",hover:"#aa3849",scrim:"rgba(47, 8, 15, 0.6)",text:"#f3ead8",text2:"#e0bcb3",text3:"#cf9392",accent:"#f3ead8",onAccent:"#9e1b32",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},graphite:{id:"graphite",name:"Graphite",scheme:"dark",ground:"#3a3f47",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#3a3f47",bar:"#3f434b",pane:"#41464d",surface:"#454950",chrome:"#4b4e54",raised:"#4e5257",field:"#33373e",hover:"#54575b",scrim:"rgba(17, 19, 21, 0.6)",text:"#f3ead8",text2:"#ada9a1",text3:"#979590",accent:"#f3ead8",onAccent:"#3a3f47",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}},plum:{id:"plum",name:"Plum",scheme:"dark",ground:"#5b2a6e",ink:"#f3ead8",accent:"#f3ead8",roles:{ground:"#5b2a6e",bar:"#5f2f71",pane:"#613272",surface:"#643674",chrome:"#693b78",raised:"#6c3f7a",field:"#502561",hover:"#70457d",scrim:"rgba(27, 13, 33, 0.6)",text:"#f3ead8",text2:"#bca5b2",text3:"#a78aa3",accent:"#f3ead8",onAccent:"#5b2a6e",accentSoft:"rgba(243, 234, 216, 0.2)",accentText:"#f3ead8",secure:"#6fcf97",warning:"#f0a30a",danger:"#e5484d",shadow1:"0 -6px 18px rgba(0, 0, 0, 0.22)",shadow2:"0 22px 60px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.25)",shadow3:"0 16px 44px rgba(0, 0, 0, 0.55), 0 4px 12px rgba(0, 0, 0, 0.3)",shadow4:"0 30px 90px rgba(0, 0, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35)",layer:"#2a2320",layerText:"#f3ead8",layerText2:"#b9ad9c",layerQuiet:"#3a322e",layerPrimary:"#f3ead8",onLayerPrimary:"#2a2320"},apps:{cobalt:"#0050ef",emerald:"#008a00",crimson:"#a20025",orange:"#fa6800",magenta:"#d80073",teal:"#00aba9",violet:"#6a00ff",steel:"#4d5b70",amber:"#f0a30a",mauve:"#76608a",cyan:"#1ba1e2",lime:"#60a917",night:"#1e2433"}}}),dc="cobalt";var uc=Object.freeze({browser:"cobalt",files:"amber",music:"magenta",settings:"steel",terminal:"#0b0e14",notes:"violet",photos:"emerald",calendar:"crimson",mail:"mauve",messages:"teal",store:"cyan",camera:"orange",tasks:"crimson"});var Sg=(e,t="calm")=>{let s=Gs[e.scheme==="dark"?"night":"day"].roles;return cc(e,{secure:s.secure,warning:s.warning,danger:s.danger,shadow1:s.shadow1,shadow2:s.shadow2,shadow3:s.shadow3,shadow4:s.shadow4},t)},Yr=(e,t={})=>{let s=(typeof e=="string"?Gs[e]:void 0)??Gs[dc],r=t.layers==="bold"?"bold":"calm",n=Kr(t.ground),o=Kr(t.ink),i=Kr(t.accent);if(n===null&&o===null&&i===null)return{...s,roles:{...s.roles,...Ho(s,r)}};let a={scheme:n===null?s.scheme:gs(n)>.35?"light":"dark",ground:n??s.ground,ink:o??s.ink,accent:i??o??s.accent};return{...s,...a,roles:Sg(a,r)}};var Gr=e=>{let t=e.roles,s=n=>t[n]??"",r=Object.fromEntries(Object.entries(uc).map(([n,o])=>["app-"+n,e.apps[o]??o]));return{name:"carlos-"+e.id,canvas:{background:s("ground"),backdrop:s("scrim")},text:{color:s("text"),secondary:s("text2"),muted:s("text3"),accent:s("accentText")},color:{primary:s("accent"),"on-primary":s("onAccent"),"primary-soft":s("accentSoft"),bar:s("bar"),pane:s("pane"),surface:s("surface"),chrome:s("chrome"),raised:s("raised"),field:s("field"),hover:s("hover"),layer:s("layer"),"layer-text":s("layerText"),"layer-text-secondary":s("layerText2"),"layer-quiet":s("layerQuiet"),"layer-primary":s("layerPrimary"),"on-layer-primary":s("onLayerPrimary"),success:s("secure"),warning:s("warning"),danger:s("danger"),...e.apps,...r},border:{color:s("hover"),width:"1px"},shadow:{1:s("shadow1"),2:s("shadow2"),3:s("shadow3"),4:s("shadow4"),field:"none",box:s("shadow3")},radius:{field:"0",selector:"0",box:"0"},lc:{switch:{width:"44px",height:"22px",padding:"4px","thumb-size":"14px","border-radius":"0","thumb-border-radius":"0","thumb-shadow":"none","track-background":s("hover"),"checked-track-background":s("accent"),"thumb-background":s("text2"),"thumb-checked-background":"#ffffff"},segmented:{"track-background":s("field"),"border-radius":"0",gap:"0","track-padding":"0","option-padding":"0 12px","option-min-height":"32px","font-size":"13px","line-height":"1.3","font-weight":"400","selected-font-weight":"600",color:s("text2"),"hover-color":s("text"),"hover-background":s("hover"),"selected-background":s("accent"),"selected-color":s("onAccent")},input:{width:"100%",height:"44px","padding-x":"14px","padding-y":"0",background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","font-size":"14px","font-weight":"400","line-height":"1.45","placeholder-color":s("text3"),shadow:"none","focus-shadow":"none","focus-background":s("field"),transition:"none"},search:{background:s("field"),color:s("text"),"border-width":"0","border-radius":"0","icon-color":s("text3"),placeholder:s("text3"),shadow:"none"},button:{"md-height":"32px","md-padding-x":"14px","md-font-size":"13px","line-height":"1.3","font-weight":"400","primary-font-weight":"600","border-radius":"0","border-width":"0",shadow:"none",background:s("hover"),color:s("text"),"default-hover-background":s("chrome"),"primary-background":s("accent"),"primary-border-color":s("accent"),"primary-color":s("onAccent"),"primary-hover-background":"var(--color-primary-light)","primary-hover-border-color":"var(--color-primary-light)","disabled-opacity":"0.4"},slider:{height:"32px","track-h":"4px","thumb-size":"0","thumb-border-width":"0","thumb-shadow":"none","border-radius":"0","thumb-border-radius":"0","fill-color":s("text"),"track-background":s("hover")},"empty-state":{gap:"0",padding:"16px",color:s("text2"),align:"stretch","text-align":"start","desc-size":"13px","desc-opacity":"1","desc-max-width":"none","desc-line-height":"1.3"},"list-row":{gap:"14px",padding:"0 16px",background:"transparent",color:s("text"),"border-width":"0","border-radius":"0","label-size":"14px","label-font-weight":"400","hint-size":"12px","hint-font-weight":"400","hint-color":s("text2"),"meta-size":"12px","meta-font-weight":"400","meta-color":s("text3"),"hover-background":s("hover")},"setting-row":{gap:"24px","min-height":"52px",padding:"14px 20px",background:s("raised"),"border-width":"0","text-gap":"2px","label-color":s("text"),"description-color":s("text2"),"control-gap":"12px"}}}};var S0=new Map(Object.entries(Gs.night.apps).map(([e,t])=>[t.toLowerCase(),e]));var Ag=["app.info","system.battery","system.network","notify","lock.info","lock.lines","lock.glance","lock.unlock","lock.opened","lock.shown","lock.music","lock.music.toggle","lock.music.next","lock.music.previous","lock.workout","lock.workout.control","lock.live","lock.live.action","home.info","home.lines","home.apps","home.music","home.music.toggle","home.music.next","home.music.previous","home.workout","home.workout.control","home.live","home.live.action","home.open","home.search","home.shown","window.setTitle","games.save","games.load","games.progress","games.progressRead","tile.set","system.vibrate","workout.start","workout.update","workout.pause","workout.resume","workout.lap","workout.end","workout.samples","workout.announce","workout.state","activity.today","activity.days","heart.pick","heart.connect","heart.disconnect","heart.devices","live.set","files.read","files.write","files.stat","media.pick","media.transcode","library.list","library.search","library.get","library.thumbs","library.update","library.scan","library.transcript","library.transcribe","library.transcribeState","tasks.contribute","tasks.contributed"],Ig=["lock.lines","lock.music","lock.workout","lock.live","lock.glance","lock.theme"],Tg=["home.info","home.lines","home.apps","home.music","home.workout","home.live"],Eg={"lock.music.toggle":"lock.music","lock.music.next":"lock.music","lock.music.previous":"lock.music","home.music.toggle":"home.music","home.music.next":"home.music","home.music.previous":"home.music","lock.workout.control":"lock.workout","home.workout.control":"home.workout","lock.live.action":"lock.live","home.live.action":"home.live"},pc=()=>{let e=typeof globalThis.innerWidth=="number"?globalThis.innerWidth:0,t=typeof globalThis.innerHeight=="number"?globalThis.innerHeight:0,s=typeof globalThis.matchMedia=="function"?globalThis.matchMedia("(pointer: coarse)").matches:!1,r=e<600?"phone":"desktop",n=e<600?"compact":e<1200?"medium":"expanded";return{mode:r,size:n,width:e,height:t,input:{touch:s,keyboard:!s,pointer:!s}}},Dg={id:"cobalt",name:"Cobalt",ground:"#2457c5",ink:"#f3ead8",inkDim:"#e3dcd4",accent:"#f3ead8",font:"Selawik, sans-serif",fontUrl:""},Og=Yr("night"),Cg={person:{name:"Jane Doe",picture:null},today:{done:3,total:7,next:{title:"Book the flat",time:"16:00",project:{name:"Lisbon trip",color:"#c8553d"}}},projects:[{name:"carlOS",color:"#5b4ee8",open:4,next:"Tasks: the app and Today"},{name:"Lisbon trip",color:"#c8553d",open:5,next:"Book the flat"}],hub:{total:4,apps:[]},weather:{temp:28,icon:"sun",place:"Rio de Janeiro"},wallpaper:"/.carlos/wallpapers/dunes-mist.jpg"},Mg=[{kind:"messages",label:"Messages",text:"Ana, Jo\xE3o",detail:"3 new"},{kind:"next",label:"Next",text:"Book the flat",detail:"14:00"},{kind:"weather",label:"Weather",text:"27\xB0 clear",detail:"Rio"},{kind:"playing",label:"Playing",text:"\xC1guas de Mar\xE7o",detail:"Elis & Tom"}],Pg={pinned:[{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-browser.svg",text:"",color:"#0050ef",ink:!1}},{id:"files",name:"Files",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-files.svg",text:"",color:"#f0a30a",ink:!1}},{id:"notes",name:"Notes",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-notes.svg",text:"",color:"#6a00ff",ink:!1}}],others:[{id:"camera",name:"Camera",live:"",mark:{image:"",glyph:"/.carlos/icons/os-app-camera.svg",text:"",color:"#fa6800",ink:!1}},{id:"messages",name:"Messages",live:"6 new",mark:{image:"",glyph:"/.carlos/icons/os-app-messages.svg",text:"",color:"#00aba9",ink:!1}}],dock:[{id:"phone",name:"Phone",live:"1 missed",mark:{image:"",glyph:"/.carlos/icons/os-phone.svg",text:"",color:"#60a917",ink:!1}},{id:"browser",name:"Browser",live:"",mark:{image:"",glyph:"/.carlos/icons/os-globe.svg",text:"",color:"#0050ef",ink:!1}}]},Rg={present:!0,level:76,charging:"no"},Lg=e=>{let t=e,s=new Set;return{get value(){return t},set value(r){if(!Object.is(t,r)){t=r;for(let n of[...s])n(t)}},peek:()=>t,subscribe:r=>(s.add(r),r(t),()=>s.delete(r))}},Ng=e=>e.startsWith("lock")?"lockscreen":e.startsWith("home")?"home":"light",mc=({id:e,name:t,kind:s=Ng(e),answers:r={}})=>{let n=globalThis;if(n.carlos!==void 0||globalThis.top!==globalThis.self)return null;let i=typeof n.__carlosDev=="object"&&n.__carlosDev!==null?n.__carlosDev:{},a="carlos:game:"+e+":save",c="carlos:game:"+e+":progress",d=new Map,p=S=>{try{let R=globalThis.localStorage?.getItem(S);if(R!==void 0)return R}catch{}return d.get(S)??null},g=(S,R)=>{try{if(globalThis.localStorage!==void 0){globalThis.localStorage.setItem(S,R);return}}catch{}d.set(S,R)},f={id:e,name:t,version:"dev",capabilities:[],window:typeof i.window=="string"?i.window:"dev-window",resumed:i.resumed===!0},y={...Dg},v={layout:"lines",marks:"square"},w={top:44,bottom:62},_={name:"Alan"},m={messages:"names",task:"title",weather:!0,music:!0,live:!0},h=Mg.map(S=>({...S})),b=JSON.parse(JSON.stringify(Cg)),x=JSON.parse(JSON.stringify(Pg)),E={...Rg},L={online:!0,wifi:!0,cell:!0},I={title:"\xC1guas de Mar\xE7o",artist:"Elis & Tom",playing:!0,position:84,duration:245,at:Date.now()},z=I,G=S=>I.playing?I.position+(S-I.at)/1e3:I.position,H=()=>z===null?null:{...I},de=()=>({theme:{...y},options:{...v},insets:{...w},person:{..._},now:Date.now()}),oe={app:"fitness",appName:"Fitness",kind:"run",state:"recording",title:"Run \xB7 5.24 km",figures:[{label:"Time",value:"28:41"},{label:"Pace",value:"5:28 /km"},{label:"Heart",value:"152 bpm"},{label:"Zone",value:"zone 3"}]},ie=()=>({...oe,figures:oe.figures.map(S=>({...S}))}),ae=(S,R)=>{let B=Array.isArray(S)?S:[S];return String(B[R])},O=S=>(S==="pause"?oe.state="paused":S==="resume"&&(oe.state="recording"),ie()),M=[{app:"fitness",appName:"Fitness",label:"Moved",text:"6,240 steps \xB7 40 push-ups",action:{id:"count",label:"+20"}}],D=40,$=()=>M.map(S=>S.action===null?{...S}:{...S,action:{...S.action}}),C=(S,R)=>{let B=M[0];return B!==void 0&&B.action!==null&&S==="fitness"&&R==="count"&&(D+=20,B.text="6,240 steps \xB7 "+String(D)+" push-ups"),$()},F=[],Q=[{hash:"0123456789abcdef01234567",kind:"image",mime:"image/png",name:"dunes.png",title:"Dunes",tags:["desert"],width:1024,height:768,added:17e11,notes:"",hasTranscript:!1,url:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="},{hash:"89abcdef0123456789abcdef",kind:"audio",mime:"audio/mpeg",name:"field-recording.mp3",title:"Field recording",tags:["sound"],duration:84e3,added:169999e7,notes:"",hasTranscript:!0,url:"data:audio/mpeg;base64,"}],he=S=>({...S,tags:[...S.tags]}),ke=S=>({...he(S),paths:[S.name],missing:!1}),kt=[],_e=S=>{let R=Array.isArray(S)?S[0]:S;return typeof R=="object"&&R!==null&&!Array.isArray(R)?R:{}},Ge=new Map,Oo=S=>{if(typeof S!="string")throw new Error("nothing to write");let R=atob(S),B=new Uint8Array(R.length);for(let te=0;te<R.length;te+=1)B[te]=R.charCodeAt(te);return B},mg=S=>{let R="";for(let B of S)R+=String.fromCharCode(B);return btoa(R)};Ge.set("Videos/Projects/demo/project.json",new TextEncoder().encode(JSON.stringify({format:"studio/0.1",title:"Demo project",tracks:[]},null,2)+`
`)),Ge.set("Videos/Projects/demo/notes.md",new TextEncoder().encode(`# Demo project
`));let hg={"app.info":()=>({...f}),"system.battery":()=>({...E}),"system.network":()=>({...L}),notify:()=>null,"lock.info":()=>({theme:{...y},privacy:{...m},pinRequired:!1,now:Date.now()}),"lock.lines":()=>h,"lock.glance":()=>b,"lock.unlock":()=>"open","lock.opened":()=>null,"lock.shown":()=>null,"lock.music":()=>H(),"lock.music.toggle":()=>{let S=Date.now();return Object.assign(I,{position:G(S),at:S,playing:!I.playing}),H()},"lock.music.next":()=>H(),"lock.music.previous":()=>H(),"lock.workout":()=>ie(),"lock.workout.control":S=>O(ae(S,0)),"lock.live":()=>$(),"lock.live.action":S=>C(ae(S,0),ae(S,1)),"home.info":()=>de(),"home.lines":()=>h,"home.apps":()=>x,"home.music":()=>H(),"home.music.toggle":()=>{let S=Date.now();return Object.assign(I,{position:G(S),at:S,playing:!I.playing}),H()},"home.music.next":()=>H(),"home.music.previous":()=>H(),"home.workout":()=>ie(),"home.workout.control":S=>O(ae(S,0)),"home.live":()=>$(),"home.live.action":S=>C(ae(S,0),ae(S,1)),"home.open":()=>null,"home.search":()=>null,"home.shown":()=>null,"window.setTitle":S=>(typeof document<"u"&&(document.title=String(S)),null),"games.save":S=>(g(a,JSON.stringify(S)),!0),"games.load":()=>{let S=p(a);if(S===null)return null;try{return{data:JSON.parse(S),intact:!0}}catch{return null}},"games.progress":S=>(g(c,JSON.stringify(S)),!0),"games.progressRead":()=>{let S=p(c);if(S===null)return null;try{return{progress:JSON.parse(S),intact:!0}}catch{return null}},"tile.set":()=>!0,"system.vibrate":S=>{let R={tap:10,drop:30,win:80},B=globalThis.navigator;return typeof B?.vibrate=="function"&&B.vibrate(R[String(S)]??10),!0},"workout.start":()=>({id:"dev-workout-1"}),"workout.update":()=>!0,"workout.pause":()=>!0,"workout.resume":()=>!0,"workout.lap":()=>!0,"workout.end":()=>!0,"workout.samples":()=>[],"workout.announce":()=>!0,"workout.state":()=>null,"activity.today":()=>({available:!0,steps:6240,activeMinutes:32,byHour:[0,0,0,0,0,0,40,210,780,420,160,380,620,540,310,260,430,690,750,410,150,90,0,0]}),"activity.days":()=>[],"heart.pick":()=>({device:{id:"C8:1F:2A:3B:4C:5D",name:"Polar H10"}}),"heart.connect":()=>({ok:!0,reason:""}),"heart.disconnect":()=>!0,"heart.devices":()=>[],"live.set":()=>!0,"files.read":S=>{let R=_e(S),B=String(R.path??""),te=Ge.get(B);if(te===void 0)throw new Error("no such file");return R.as==="bytes"?{data:mg(te)}:{text:new TextDecoder().decode(te)}},"files.write":S=>{let R=_e(S),B=String(R.path??""),te=typeof R.text=="string"?new TextEncoder().encode(R.text):Oo(R.data);return Ge.set(B,te),!0},"files.stat":S=>{let R=String(_e(S).path??""),B=Ge.get(R);return B===void 0?R.length===0||R.endsWith("/Projects")||R.endsWith("/demo")?{kind:"folder",size:0,mtime:Date.now()}:null:{kind:"file",size:B.length,mtime:Date.now()}},"media.pick":()=>({items:Q.slice(0,2).map(he)}),"media.transcode":S=>{let R=_e(S),B=String(R.path??""),te=typeof R.to=="string"?R.to:B.replace(/\.[^./]+$/,"")+"-aac.mp4";return setTimeout(()=>ns["media.transcode"].emit({input:B,output:te,pct:100,state:"done"}),0),{path:te}},"library.list":()=>({items:Q.map(he),total:Q.length}),"library.search":S=>{let R=String(_e(S).query??"").toLowerCase();return Q.filter(B=>B.title.toLowerCase().includes(R)||B.name.toLowerCase().includes(R)).map(he)},"library.get":S=>{let R=_e(S),B=typeof R.path=="string"?R.path.split("/").pop()??"":"",te=B.length>0?Q.find(ft=>ft.name===B):Q.find(ft=>ft.hash===String(R.hash??""));return te===void 0?null:ke(te)},"library.thumbs":()=>({thumbs:[]}),"library.update":S=>{let R=_e(S),B=Q.find(te=>te.hash===String(R.hash??""));if(B===void 0)throw new Error("no such asset");return typeof R.title=="string"&&(B.title=R.title),Array.isArray(R.tags)&&(B.tags=R.tags.map(String)),typeof R.notes=="string"&&(B.notes=R.notes),ke(B)},"library.scan":()=>({added:0,removed:0,changed:0}),"library.transcript":S=>{let R=String(_e(S).hash??""),B=Q.find(te=>te.hash===R);return B!==void 0&&B.hasTranscript?{text:"A field recording."}:null},"library.transcribe":S=>{let R=String(_e(S).hash??"");if(Q.find(yg=>yg.hash===R)===void 0)throw new Error("no such asset");let te="dev-transcribe-"+String(kt.length+1),ft={id:te,hash:R,state:"done",pct:100};return kt.push(ft),setTimeout(()=>ns["library.transcribe"].emit({...ft}),0),{id:te}},"library.transcribeState":()=>({available:!0,engine:"parakeet",model:"ggml-parakeet-tdt-0.6b-v3-q4_0.bin",jobs:kt.map(S=>({...S}))}),"tasks.contribute":S=>{let R=_e(S).tasks;return F=Array.isArray(R)?R.filter(B=>typeof B=="object"&&B!==null).map(B=>({...B})):[],!0},"tasks.contributed":()=>({tasks:F.map(S=>({...S}))})},yl=s==="home"?Tg:s==="lockscreen"?Ig:["system.battery","system.theme","system.window"],Fs={},fg={"lock.theme":y,"lock.lines":h,"lock.music":H(),"lock.workout":ie(),"lock.live":$(),"lock.glance":b,"home.info":de(),"home.lines":h,"home.apps":x,"home.music":H(),"home.workout":ie(),"home.live":$(),"system.battery":E,"system.theme":Og,"system.window":pc()};for(let S of yl){let R=r[S];Fs[S]=Lg(R===void 0?fg[S]:R())}let wl={};for(let S of Ag){let R=r[S]??hg[S];wl[S]=(...B)=>{console.info("carlos (dev):",S);let te=R===void 0?null:R(...B),ft=Fs[Eg[S]??S];return ft!==void 0&&(ft.value=te),te}}let ns={"lock.pin":Se(),"lock.wake":Se(),"app.paused":Se(),"app.resumed":Se(),"library.changed":Se(),"library.transcribe":Se(),"media.transcode":Se(),"tasks.done":Se()},vl=new MessageChannel,Us=vl.port1,Dr=vl.port2,Vs=[oc(Us,wl)];for(let S of yl){let R=Fs[S];R!==void 0&&Vs.push(Ys(Us,S,R,{owner:!0}))}if(typeof globalThis.addEventListener=="function"){let S=()=>{let R=Fs["system.window"];R!==void 0&&(R.value=pc())};globalThis.addEventListener("resize",S),Vs.push({dispose:()=>globalThis.removeEventListener("resize",S)})}if(typeof document<"u"&&typeof document.addEventListener=="function"){let S=()=>ns[document.visibilityState==="hidden"?"app.paused":"app.resumed"].emit(null);document.addEventListener("visibilitychange",S),Vs.push({dispose:()=>document.removeEventListener("visibilitychange",S)})}Vs.push(qr(Us,ns));let Co=Br(Dr,{idPrefix:"dev:"}),gg=Co.request("app.info",[]);n.carlos={present:!0,ready:gg,can:()=>!0,request:(S,R)=>Co.request(S,R===void 0?[]:R),on:(S,R)=>ns[S]?.on(R)??(()=>{}),port:Dr};let xl=(S,R)=>{let B=Fs[S];B!==void 0?B.value=R:ns[S]?.emit(R),S==="lock.theme"&&Object.assign(y,R)},bg=()=>{for(let S of Vs)try{S.dispose()}catch{}Co.close(),typeof Us.close=="function"&&Us.close(),typeof Dr.close=="function"&&Dr.close(),Reflect.get(globalThis,"carlos")===n.carlos&&Reflect.deleteProperty(globalThis,"carlos")};return Reflect.set(globalThis,"__dev",{emit:xl}),{emit:xl,close:bg}};var jg=e=>{if(typeof e!="object"||e===null)return!1;let t=e;return(t.scheme==="dark"||t.scheme==="light")&&typeof t.roles=="object"&&t.roles!==null},zg=e=>Gr(e),hc=e=>{let t=Fe(null),s=()=>{let o=t.value;if(!jg(o))return;Al(zg(o)),Il(o.scheme);let i=globalThis.document?.documentElement;i!==void 0&&(i.dataset.scheme=o.scheme,i.dataset.colors=o.id)},r=Mo(s);globalThis.document!==void 0&&globalThis.document.readyState!=="complete"&&globalThis.addEventListener("load",s,{once:!0});let n=Ys(e.port,"system.theme",t,{owner:!1});return()=>{r.dispose(),n.dispose()}};var Ko=e=>e.replace(/\/+$/,""),fc={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",avif:"image/avif",gif:"image/gif",svg:"image/svg+xml",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/x-m4v",mkv:"video/x-matroska",wav:"audio/wav",mp3:"audio/mpeg",aac:"audio/aac",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",opus:"audio/opus"},gc=e=>["png","jpg","jpeg","webp","avif","gif","svg"].includes(e)?"image":["mp4","webm","mov","m4v","mkv"].includes(e)?"video":["wav","mp3","aac","ogg","flac","m4a","opus"].includes(e)?"audio":"other",Qr=class{entries=new Map;async read(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=this.entries.get(t);return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){this.entries.set(t,s)}async delete(t){let s=`${Ko(t)}/`;for(let r of[...this.entries.keys()])(r===t||r.startsWith(s))&&this.entries.delete(r)}async list(t){let s=Ko(t),r=s===""?"":`${s}/`,n=new Set;for(let i of this.entries.keys()){if(!i.startsWith(r))continue;let a=i.slice(r.length),c=a.indexOf("/");n.add(c<0?a:a.slice(0,c))}let o=[];for(let i of[...n].sort()){let a=`${s}/${i}`,c=this.entries.get(a);o.push({path:a,name:i,kind:c===void 0?"dir":"file",size:typeof c=="string"?c.length:c?.size??0,modified:0})}return o}async exists(t){if(this.entries.has(t))return!0;let s=`${Ko(t)}/`;for(let r of this.entries.keys())if(r.startsWith(s))return!0;return!1}};var bc=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Fg=async e=>{let t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,24)},Jr=class{constructor(t,s){this.files=t,this.root=s}prefix(t){return`${this.root}/media/_library/${t}`}async importToLibrary(t){let s=bc(t.name??""),r=await Fg(await t.arrayBuffer()),n=`${this.prefix(r)}.${s}`;return await this.files.exists(n)||await this.files.write(n,t),await this.files.write(`${this.prefix(r)}.md`,JSON.stringify({type:"asset",hash:r,ext:s,kind:gc(s),mimeType:t.type||fc[s]||"application/octet-stream",size:t.size,name:t.name??""},null,2)),`file:///media/_library/${r}.${s}`}libraryHashFromUri(t){let s=/^file:\/\/\/media\/_library\/([a-f0-9]+)\.[a-z0-9]+$/i.exec(t);return s?s[1]:null}newHashSource(t){return this.libraryHashFromUri(t)??t}async mediaItems(){let t=await this.files.list(`${this.root}/media/_library`),s=[];for(let r of t){if(r.kind!=="file"||/\.(md|json)$/i.test(r.name))continue;let[n]=r.name.split("."),o=bc(r.name);s.push({uri:`file:///media/_library/${r.name}`,hash:n,name:r.name,title:r.name,kind:gc(o),ext:o,size:r.size,mimeType:fc[o]||"application/octet-stream"})}return s}async readTranscript(t){let s=this.newHashSource(t),r=await this.files.read(`${this.prefix(s)}.transcript.json`);if(r===null)return null;try{return JSON.parse(r)}catch{return null}}async removeFromLibrary(t){let s=this.newHashSource(t);if(s==="")return 0;let r=`${s}.`,n=await this.files.list(`${this.root}/media/_library`).catch(()=>[]),o=0;for(let i of n)i.name.startsWith(r)&&(await this.files.delete(i.path),o+=1);return o}importerFor(t){return null}async runImporter(){return null}};var at=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)?e:{},Ce=e=>typeof e=="string"?e:"",Xr=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"bin",Ug=e=>{let t="";for(let s of e)t+=String.fromCharCode(s);return btoa(t)},Vg=e=>{let t=atob(e),s=new Uint8Array(t.length);for(let r=0;r<t.length;r+=1)s[r]=t.charCodeAt(r);return s},yc=async e=>{try{let s=at(await e.ready).served;return typeof s=="number"?s:0}catch{return 0}},wc=(e,t)=>{try{return e.can(t)}catch{return!1}},vc=e=>({async read(t){try{let s=at(await e.request("files.read",[{path:t,as:"text"}]));return typeof s.text=="string"?s.text:null}catch{return null}},async readBlob(t){try{let s=at(await e.request("files.read",[{path:t,as:"bytes"}])),r=Ce(s.data);if(r==="")return null;let n=Vg(r);return new Blob([n.buffer],{type:Lr(Xr(t))})}catch{return null}},async write(t,s){typeof s=="string"?await e.request("files.write",[{path:t,text:s}]):await e.request("files.write",[{path:t,data:Ug(new Uint8Array(await s.arrayBuffer()))}])},async delete(t){await e.request("files.remove",[t])},async list(t){let s=at(await e.request("files.list",[t]));return(Array.isArray(s.entries)?s.entries:[]).map(n=>{let o=at(n),i=Ce(o.name),a=o.kind==="folder";return{path:`${t.replace(/\/+$/,"")}/${i}`,name:i,kind:a?"dir":"file",size:typeof o.size=="number"?o.size:0,modified:typeof o.modified=="number"?o.modified:0}})},async exists(t){try{return await e.request("files.stat",[{path:t}])!==null}catch{return!1}}});var Bg=new Map([[2207042,"quota"],[2207051,"spam"],[2207050,"restricted"],[2207003,"media-fetch"],[2207052,"media-fetch"],[2207005,"media-format"],[2207026,"media-format"],[2207004,"media-size"],[2207009,"aspect-ratio"],[2207010,"caption"],[2207028,"carousel"],[2207027,"container"],[2207008,"container"],[2207001,"transient"],[2207032,"transient"],[2207053,"transient"]]),qg=new Map([[-2,"transient"],[-1,"transient"],[1,"transient"],[2,"transient"],[4,"rate-limit"],[17,"rate-limit"],[32,"rate-limit"],[613,"rate-limit"],[9,"quota"],[10,"auth"],[102,"auth"],[190,"auth"],[25,"restricted"],[368,"restricted"],[24,"container"],[9007,"container"],[9004,"media-fetch"],[36e3,"media-size"],[36001,"media-format"],[36003,"aspect-ratio"],[36004,"caption"],[352,"media-format"],[100,"params"]]),Wg=new Set(["transient","rate-limit","quota"]),Hg=new Set([2207003,2207027,2207008]),Kg=new Set([9007,24]),Yg=e=>e>=200&&e<300?"auth":e>=80001&&e<=80014?"rate-limit":qg.get(e),Gg=e=>{if(e===429)return"rate-limit";if(e===401||e===403)return"auth";if(e>=500)return"transient";if(e===400)return"params"},bs=e=>{if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"&&/^-?\d+$/.test(e))return Number(e)},Tt=e=>{if(!e||typeof e!="object")return{kind:"unknown",retryable:!1};let t=e;if(typeof t.kind=="string"&&typeof t.retryable=="boolean")return{kind:t.kind,retryable:t.retryable};let s=bs(t.code),r=bs(t.subcode),n=bs(t.status),o=(r===void 0?void 0:Bg.get(r))??(s===void 0?void 0:Yg(s))??(n===void 0?void 0:Gg(n));return o?{kind:o,retryable:Wg.has(o)||r!==void 0&&Hg.has(r)||r===void 0&&s!==void 0&&Kg.has(s)}:e instanceof TypeError?{kind:"transient",retryable:!0}:{kind:"unknown",retryable:!1}},ue=class extends Error{constructor(t,s={}){super(t),this.name="InstagramError",this.code=s.code,this.subcode=s.subcode,this.type=s.type,this.fbtraceId=s.fbtraceId,this.status=s.status,s.cause!==void 0&&(this.cause=s.cause);let r=Tt(this);this.kind=s.kind??r.kind,this.retryable=s.retryable??r.retryable}},Yo=(e,t)=>{if(!e||typeof e!="object")return null;let s=e;if(s.error&&typeof s.error=="object"){let r=s.error;return new ue(r.message||`Instagram request failed${t?` (HTTP ${t})`:""}`,{code:bs(r.code),subcode:bs(r.error_subcode),type:r.type,fbtraceId:r.fbtrace_id,status:t})}return typeof s.error_type=="string"||typeof s.error_message=="string"?new ue(String(s.error_message??s.error_type),{code:bs(s.code),type:typeof s.error_type=="string"?s.error_type:void 0,status:t}):null};var Qs="instagram_business_manage_messages",Zr=Object.freeze({instagram:Object.freeze({id:"instagram",authorizeUrl:"https://www.instagram.com/oauth/authorize",tokenUrl:"https://api.instagram.com/oauth/access_token",graphHost:"https://graph.instagram.com",exchangePath:"/access_token",exchangeGrant:"ig_exchange_token",refreshPath:"/refresh_access_token",refreshGrant:"ig_refresh_token",mePath:"/me",meFields:"user_id,username,name,account_type,profile_picture_url,followers_count,follows_count,media_count",scopes:Object.freeze(["instagram_business_basic","instagram_business_content_publish","instagram_business_manage_comments","instagram_business_manage_insights"]),optionalScopes:Object.freeze([Qs]),scopeSeparator:",",extraAuthorizeParams:Object.freeze({enable_fb_login:"0",force_reauth:"true"})}),facebook:Object.freeze({id:"facebook",authorizeUrl:"https://www.facebook.com/v23.0/dialog/oauth",tokenUrl:"https://graph.facebook.com/v23.0/oauth/access_token",graphHost:"https://graph.facebook.com",exchangePath:"/oauth/access_token",exchangeGrant:"fb_exchange_token",refreshPath:null,refreshGrant:null,mePath:"/me/accounts",meFields:"id,name,instagram_business_account{id,username,name,profile_picture_url,followers_count,follows_count,media_count}",scopes:Object.freeze(["instagram_basic","instagram_content_publish","instagram_manage_comments","instagram_manage_insights","pages_show_list","business_management"]),optionalScopes:Object.freeze([]),scopeSeparator:",",extraAuthorizeParams:Object.freeze({})})});var ws="v23.0",Jo="id,caption,media_type,media_product_type,media_url,permalink,thumbnail_url,timestamp,like_count,comments_count,children{id,media_type,media_url,thumbnail_url}",_c="id,text,timestamp,username,like_count,hidden,parent_id,from,replies{id,text,timestamp,username,like_count,hidden,parent_id,from}",Sc="id,created_time,from,to,message,attachments",Ac=`id,updated_time,participants,messages{${Sc}}`,Ic=Object.freeze(["reach","views","accounts_engaged","total_interactions","likes","comments","shares","saves","replies","follows_and_unfollows","profile_links_taps"]),xc=Object.freeze(["reach","likes","comments","saved","shares","total_interactions","views"]),Xo=Object.freeze({FEED:xc,REELS:Object.freeze([...xc,"ig_reels_avg_watch_time","ig_reels_video_view_total_time"]),STORY:Object.freeze(["reach","replies","navigation","follows","profile_visits","shares","views"])}),ys=86400,Qg=e=>typeof e=="string"?e:typeof e=="number"||typeof e=="boolean"?String(e):Array.isArray(e)&&e.every(t=>["string","number","boolean"].includes(typeof t))?e.join(","):JSON.stringify(e),$c=(e,t={})=>{for(let[s,r]of Object.entries(t))r!=null&&e.append(s,Qg(r));return e},Jg=async e=>{try{return await e.json()}catch{return null}},Js=e=>{if(typeof e=="number")return Math.floor(e>1e11?e/1e3:e);let t=e instanceof Date?e.getTime():Date.parse(e);if(Number.isNaN(t))throw new TypeError(`Not a date: ${String(e)}`);return Math.floor(t/1e3)},kc=e=>Math.floor(e/ys)*ys,en=e=>new Date(e*1e3).toISOString().slice(0,10),Xg=e=>en(Js(e.replace(/([+-]\d{2})(\d{2})$/,"$1:$2"))-ys),Zg=e=>{let t=e.total_value?e.total_value.value:e.values?.[0]?.value;return typeof t=="number"?t:void 0},Go=(e,t)=>{let s=new Map,r=(n,o,i)=>{if(typeof i!="number")return;let a=s.get(n)??{day:n};a[o]=i,s.set(n,a)};for(let n of e){n.total_value&&r(t,n.name,n.total_value.value);for(let o of n.values??[])o.end_time&&r(Xg(o.end_time),n.name,o.value)}return[...s.values()].sort((n,o)=>n.day.localeCompare(o.day))},Qo=e=>({data:e.data??[],after:e.paging?.next?e.paging.cursors?.after??null:null}),eb=e=>{let t=/\b(2207\d{3})\b/.exec(e??"");return t?Number(t[1]):void 0},tb=(e,t)=>new Promise((s,r)=>{let n=setTimeout(s,e);t?.addEventListener("abort",()=>{clearTimeout(n),r(t.reason)},{once:!0})}),Zo=({setup:e=Zr.instagram,token:t,fetch:s=globalThis.fetch,version:r=ws,userId:n})=>{let o=d=>d||n||"me",i=async(d,{method:p="GET",params:g,body:f,signal:y,versioned:v=!0}={})=>{let w=new URL(`${e.graphHost}${v?`/${r}`:""}${d}`);$c(w.searchParams,g);let _={method:p};if(y&&(_.signal=y),p==="POST"){let x=$c(new URLSearchParams,f);x.set("access_token",t),_.headers={"Content-Type":"application/x-www-form-urlencoded"},_.body=x.toString()}else w.searchParams.set("access_token",t);let m=await s(w.toString(),_),h=await Jg(m),b=Yo(h,m.status);if(b)throw b;if(!m.ok)throw new ue(`Instagram request failed with HTTP ${m.status}`,{status:m.status});return h},a=async(d,{signal:p}={})=>{let g=await i(`/${d}`,{params:{fields:"status_code,status"},signal:p});return{id:g.id??d,statusCode:g.status_code,status:g.status}},c=async({limit:d=25,fields:p=Jo,after:g,igUserId:f,signal:y}={})=>Qo(await i(`/${o(f)}/media`,{params:{fields:p,limit:d,after:g},signal:y}));return{request:i,me:(d=e.meFields)=>i(e.mePath,{params:{fields:d}}),media:c,async*mediaPages({max:d=1/0,after:p,...g}={}){let f=p,y=d;for(;y>0;){let v=await c({...g,after:f}),w=v.data.slice(0,y);if(!w.length||(y-=w.length,yield w,!v.after))return;f=v.after}},mediaItem:(d,p=Jo)=>i(`/${d}`,{params:{fields:p}}),createContainer:(d,p)=>i(`/${o(d)}/media`,{method:"POST",body:p}),containerStatus:a,waitForContainer:async(d,{intervalMs:p=5e3,timeoutMs:g=3e5,signal:f,sleep:y=tb,onStatus:v}={})=>{for(let w=0;;w+=p){f?.throwIfAborted();let _=await a(d,{signal:f});if(v?.(_),_.statusCode==="FINISHED"||_.statusCode==="PUBLISHED")return _;if(_.statusCode==="EXPIRED")throw new ue(`Container ${d} expired before it was published`,{code:24,subcode:2207008});if(_.statusCode==="ERROR"){let m=eb(_.status);throw new ue(`Container ${d} failed: ${_.status||"ERROR"}`,{subcode:m,kind:"container",retryable:m===void 0?!1:Tt({subcode:m}).retryable})}if(w+p>g)throw new ue(`Container ${d} was still ${_.statusCode} after ${g} ms`,{kind:"container",retryable:!0});await y(p,f)}},publishContainer:(d,p)=>i(`/${o(d)}/media_publish`,{method:"POST",body:{creation_id:p}}),permalink:async d=>(await i(`/${d}`,{params:{fields:"permalink"}})).permalink??null,publishingLimit:async d=>{let g=(await i(`/${o(d)}/content_publishing_limit`,{params:{fields:"quota_usage,config"}})).data?.[0]??{},f=g.config??{};return{used:g.quota_usage??0,total:f.quota_total??100,config:f}},comments:async(d,{limit:p=50,fields:g=_c,after:f,signal:y}={})=>Qo(await i(`/${d}/comments`,{params:{fields:g,limit:p,after:f},signal:y})),addComment:(d,p)=>i(`/${d}/comments`,{method:"POST",body:{message:p}}),replyToComment:(d,p)=>i(`/${d}/replies`,{method:"POST",body:{message:p}}),hideComment:(d,p=!0)=>i(`/${d}`,{method:"POST",body:{hide:p}}),deleteComment:d=>i(`/${d}`,{method:"DELETE"}),setCommentsEnabled:(d,p)=>i(`/${d}`,{method:"POST",body:{comment_enabled:p}}),accountInsights:async(d,{metrics:p=Ic,period:g="day",since:f,until:y,metricType:v="total_value",signal:w}={})=>{let _=y===void 0?kc(Date.now()/1e3):Js(y),m=f===void 0?_-ys:Js(f),h=`/${o(d)}/insights`;if(v!=="total_value"){let x=await i(h,{params:{metric:p,period:g,metric_type:v,since:m,until:_},signal:w});return Go(x.data??[],en(m))}let b=[];for(let x=kc(m);x<_;x+=ys){let E=await i(h,{params:{metric:p,period:g,metric_type:"total_value",since:x,until:Math.min(x+ys,_)},signal:w});b.push(...Go(E.data??[],en(x)))}return b},followerCount:async(d,{since:p,until:g,signal:f}={})=>{let y=await i(`/${o(d)}/insights`,{params:{metric:"follower_count",period:"day",since:p===void 0?void 0:Js(p),until:g===void 0?void 0:Js(g)},signal:f});return Go(y.data??[],en(Date.now()/1e3))},mediaInsights:async(d,{productType:p="FEED",metrics:g,signal:f}={})=>{let y=g??(p==="REELS"||p==="STORY"?Xo[p]:Xo.FEED),v=await i(`/${d}/insights`,{params:{metric:y},signal:f}),w={};for(let _ of v.data??[]){let m=Zg(_);m!==void 0&&(w[_.name]=m)}return w},sendMessage:(d,p,{igUserId:g}={})=>i(`/${o(g)}/messages`,{method:"POST",body:{recipient:typeof d=="string"?{id:d}:d,message:{text:p}}}),conversations:async({limit:d=25,fields:p="id,updated_time,participants",after:g,igUserId:f,signal:y}={})=>Qo(await i(`/${o(f)}/conversations`,{params:{platform:"instagram",fields:p,limit:d,after:g},signal:y})),conversation:(d,{fields:p=Ac,limit:g=20,signal:f}={})=>i(`/${d}`,{params:{fields:p.replace(/\bmessages\{/,`messages.limit(${g}){`)},signal:f}),refreshToken:()=>!e.refreshPath||!e.refreshGrant?Promise.reject(new ue(`The ${e.id} setup has no token refresh`,{kind:"params",retryable:!1})):i(e.refreshPath,{params:{grant_type:e.refreshGrant},versioned:!1})}};var sb=new Map([[413,"media-size"],[415,"media-format"]]),Tc=e=>{let t=String(e??"").trim().replace(/\/+$/,"");if(!t)throw new ue("No media host is configured: set the Instagram worker URL in Posts.",{kind:"params",retryable:!1});return t},rb=e=>e.split("/").map(encodeURIComponent).join("/"),nb=async e=>{try{let t=await e.json();return t&&typeof t=="object"?t:{}}catch{return{}}},Ec=async(e,t,s,r)=>{try{await e(`${t}/media/${rb(r)}`,{method:"DELETE",headers:{Authorization:`Bearer ${s}`}})}catch{}},tn=({serverUrl:e,key:t,fetch:s=globalThis.fetch})=>{let r=Tc(e);return{async host(n,{accountId:o,mime:i,name:a}){let c={Authorization:`Bearer ${t}`,"Content-Type":i,"X-Instagram-Account":o};a&&(c["X-File-Name"]=encodeURIComponent(a));let d=await s(`${r}/media`,{method:"POST",headers:c,body:n}),p=await nb(d);if(!d.ok){let w=typeof p.error=="string"&&p.error?p.error:`The media upload failed with HTTP ${d.status}.`,_=sb.get(d.status);throw new ue(w,{status:d.status,..._?{kind:_,retryable:!1}:{}})}let{key:g,url:f,expiresAt:y}=p;if(typeof g!="string"||typeof f!="string")throw new ue("The media host answered without the uploaded file's key and url.",{status:d.status,kind:"unknown",retryable:!1});return{url:f,key:g,expiresAt:typeof y=="string"?y:"",release:()=>Ec(s,r,t,g)}},release:n=>sn({serverUrl:e,key:t,fetch:s},n)}},sn=async({serverUrl:e,key:t,fetch:s=globalThis.fetch},r)=>{if(!r.length)return;let n=Tc(e);await Promise.all(r.map(o=>Ec(s,n,t,o)))};var vs="image/jpeg",ob=new Set(["png","webp","gif","bmp","x-ms-bmp","avif","tiff"]),ib=Object.freeze({"image/jpeg":"jpg","video/mp4":"mp4","video/quicktime":"mov"}),Dc=e=>String(e??"").split(";")[0].trim().toLowerCase(),Vt=e=>{let[t,s=""]=Dc(e).split("/");return t==="image"&&ob.has(s)},ei=e=>`${String(e??"").trim().replace(/\.[^./\\]*$/,"")||"image"}.jpg`,rn=e=>ib[Dc(e)]??null,Oc=e=>e.map(t=>({...t,convert:!!t.blob&&Vt(t.mime||t.blob?.type)}));var ti=async(e,{quality:t=.92,background:s="#ffffff"}={})=>{if(!Vt(e.type))return e;let r=await createImageBitmap(e);try{let n=new OffscreenCanvas(r.width,r.height),o=n.getContext("2d");if(!o)throw new Error("This browser cannot draw the image to convert it to JPEG.");return o.fillStyle=s,o.fillRect(0,0,r.width,r.height),o.drawImage(r,0,0),await n.convertToBlob({type:vs,quality:t})}finally{r.close()}};var ab=Object.freeze(["image","carousel","reel","story"]),Cc=2200,Mc=30,Pc=20,Rc=2,Lc=10,lb=9007,cb=2207027,db=12e4,ub=/(?<![\p{L}\p{N}_&#])#[\p{L}\p{N}_]+/gu,pb=/(?<![A-Za-z0-9_.@])@[A-Za-z0-9_.]+/g,mb=/\.(?:mp4|mov|m4v)(?:[?#]|$)/i,Nc=Object.freeze({image:"An image post",carousel:"A carousel",reel:"A reel",story:"A story"}),nn=e=>(e.mime||e.blob?.type||"").split(";")[0].trim().toLowerCase(),ri=e=>{let t=nn(e);return t?t.startsWith("video/"):mb.test(e.url??"")},hb=e=>{try{return new URL(String(e)).protocol==="https:"}catch{return!1}},fb=e=>Vt(e)||rn(e)!==null,gb=e=>Vt(e)||rn(e)==="jpg",jc=e=>{let{name:t}=e;return typeof t=="string"?t:""},zc=(e,t)=>!t||e.type===t?e:e.slice(0,e.size,t),Uc=(e,t)=>new Promise((s,r)=>{if(t?.aborted)return r(t.reason);let n=setTimeout(s,e);t?.addEventListener("abort",()=>{clearTimeout(n),r(t.reason)},{once:!0})}),bb=e=>{let{code:t,subcode:s}=e??{};return s===cb||s===void 0&&t===lb},ni=async e=>{await Promise.all(e.map(t=>t.release().catch(()=>{})))},Vc=e=>{if(!e||typeof e!="object")return"There is nothing to publish.";let{kind:t,items:s,caption:r}=e;if(!ab.includes(t))return`Instagram does not publish "${String(t)}": use image, carousel, reel or story.`;if(!Array.isArray(s)||!s.length)return"Add the media to publish.";if(t==="carousel"&&(s.length<Rc||s.length>Lc))return`A carousel takes ${Rc} to ${Lc} items; this one has ${s.length}.`;if(t!=="carousel"&&s.length!==1)return`${Nc[t]} takes exactly one item; this one has ${s.length}.`;for(let[c,d]of s.entries()){let p=`Item ${c+1}`;if(!d||!d.blob&&!d.url)return`${p} has no media: give it a file or a URL.`;if(!d.blob&&!hb(d.url))return`${p} is not at an https: address, and Instagram only fetches media over HTTPS.`;let g=nn(d);if(g&&!fb(g))return`${p} is ${g}. Instagram publishes JPEG, PNG, WebP, GIF, BMP, AVIF and TIFF images, and MP4 or MOV video.`;if(g&&t==="image"&&ri(d))return"An image post takes an image. Publish a video as a reel.";if(g&&t==="reel"&&!ri(d))return`${Nc[t]} takes a video, not ${g}.`}let n=e.options?.cover;if(n&&!(n.blob&&gb(n.mime||n.blob.type)))return"The cover must be an image file.";if(t==="story"||!r)return null;if(typeof r!="string")return"The caption must be text.";let o=[...r].length;if(o>Cc)return`The caption is ${o} characters long; Instagram allows ${Cc}.`;let i=r.match(ub)?.length??0;if(i>Mc)return`The caption has ${i} hashtags; Instagram allows ${Mc}.`;let a=r.match(pb)?.length??0;return a>Pc?`The caption mentions ${a} accounts; Instagram allows ${Pc}.`:null},yb=e=>({...typeof e.isAiGenerated=="boolean"?{is_ai_generated:e.isAiGenerated}:{},...typeof e.isPaidPartnership=="boolean"?{is_paid_partnership:e.isPaidPartnership}:{},...e.locationId?{location_id:e.locationId}:{},...e.userTags?.length?{user_tags:e.userTags}:{}}),si=(e,t,{caption:s,options:r={},isChild:n=!1,childrenIds:o=[]}={})=>{let i=ri(t),a=i?{video_url:t.url}:{image_url:t.url};if(n)return{...a,...i?{media_type:"VIDEO"}:{},is_carousel_item:!0};let c=s?{caption:s}:{},d={...t.coverUrl?{cover_url:t.coverUrl}:{},...typeof t.thumbOffset=="number"?{thumb_offset:t.thumbOffset}:{}};return{...{image:()=>({image_url:t.url,...c,...t.alt?{alt_text:t.alt}:{}}),carousel:()=>({media_type:"CAROUSEL",children:[...o],...c}),reel:()=>({media_type:"REELS",video_url:t.url,...c,share_to_feed:r.shareToFeed??!0,...d}),story:()=>({media_type:"STORIES",...a})}[e](),...yb(r)}},Fc=(e,t,s)=>({url:t,...s?{mime:s}:{},...e.alt?{alt:e.alt}:{},...e.coverUrl?{coverUrl:e.coverUrl}:{},...typeof e.thumbOffset=="number"?{thumbOffset:e.thumbOffset}:{}}),oi=async(e,t,{toJpeg:s=ti,onProgress:r,signal:n}={})=>{let{cover:o,...i}=e.options??{},a=i.jpegQuality,c=Oc(e.items),d=c.length;if((o||c.some(f=>f.blob))&&!t)throw new ue("There are files to upload and no media host to upload them to.",{kind:"params",retryable:!1});let p=[],g=async(f,y,v)=>{let w=await t.host(f,{accountId:e.accountId,mime:y,name:v});return p.push(w),w.url};try{let f=[];for(let[m,h]of c.entries()){if(n?.throwIfAborted(),!h.blob){f.push({item:h,blob:null,mime:nn(h),name:""});continue}let b=nn(h),x=zc(h.blob,b),E=jc(h.blob)||`${e.kind}-${m+1}.${rn(h.convert?vs:b)??"bin"}`;if(!h.convert){f.push({item:h,blob:x,mime:b,name:E});continue}r?.({step:"converting",index:m,total:d}),f.push({item:h,blob:await s(x,{quality:a}),mime:vs,name:ei(E)})}let y=o?zc(o.blob,o.mime||o.blob.type):null,v=ei(o&&jc(o.blob)||"cover");y&&Vt(y.type)&&(r?.({step:"converting"}),y=await s(y,{quality:a}));let w=[];for(let[m,{item:h,blob:b,mime:x,name:E}]of f.entries()){if(n?.throwIfAborted(),!b){w.push(Fc(h,String(h.url),x));continue}r?.({step:"hosting",index:m,total:d}),w.push(Fc(h,await g(b,x,E),x))}return y&&(r?.({step:"hosting"}),w[0]={...w[0],coverUrl:await g(y,vs,v)}),{request:{accountId:e.accountId,kind:e.kind,items:w,...e.caption?{caption:e.caption}:{},...Object.keys(i).length?{options:i}:{},...e.ref?{ref:e.ref}:{}},hosted:p}}catch(f){throw await ni(p),f}},wb=async(e,t,{kind:s,items:r,caption:n,options:o},i,a)=>{if(s!=="carousel")return a({step:"creating-container"}),(await e.createContainer(t,si(s,r[0],{caption:n,options:o}))).id;let c=r.length,d=[];for(let[p,g]of r.entries()){i.signal?.throwIfAborted(),a({step:"creating-children",index:p,total:c});let{id:f}=await e.createContainer(t,si(s,g,{isChild:!0}));a({step:"waiting-children",index:p,total:c,containerId:f}),await e.waitForContainer(f,i),d.push(f)}return a({step:"creating-container"}),(await e.createContainer(t,si(s,r[0],{caption:n,options:o,childrenIds:d}))).id},vb=async(e,t,s,{intervalMs:r=5e3,signal:n,sleep:o=Uc})=>{let i=Math.max(r,1);for(let a=0;;a+=i)try{return await e.publishContainer(t,s)}catch(c){if(!bb(c)||a+i>db)throw c;await o(r,n)}};var on=async(e,t,s,{onProgress:r,signal:n,pollIntervalMs:o=5e3,pollTimeoutMs:i=3e5,toJpeg:a=ti,sleep:c=Uc}={})=>{let d=Vc(s);if(d)throw new ue(d,{kind:"params",retryable:!1});let p=m=>r?.(m),{request:g,hosted:f}=await oi(s,t,{toJpeg:a,onProgress:r,signal:n}),y={intervalMs:o,timeoutMs:i,signal:n,sleep:c},v=s.accountId,w="",_="";try{w=await wb(e,v,g,y,p),p({step:"waiting-container",containerId:w}),await e.waitForContainer(w,y),n?.throwIfAborted(),p({step:"publishing",containerId:w}),{id:_}=await vb(e,v,w,y)}catch(m){throw m&&typeof m=="object"&&Tt(m).retryable?Object.assign(m,{hostedKeys:f.map(h=>h.key)}):f.length&&(p({step:"releasing"}),await ni(f)),m}try{p({step:"fetching-permalink",containerId:w});let m=await e.permalink(_).catch(()=>"");return{mediaId:_,permalink:m,containerId:w,hostedUrls:g.items.map(h=>String(h.url))}}finally{f.length&&(p({step:"releasing"}),await ni(f)),p({step:"done",containerId:w})}};var xb=5,qc=6e4,Wc=60*qc,ai=46*Wc,Bc=Object.freeze([1,5,15,60].map(e=>e*qc)),Hc=Object.freeze({kind:"expired-media",message:"The hosted media expired before the post was published.",retryable:!1}),Kc=Object.freeze({kind:"unknown",message:"Publishing stopped before Instagram confirmed the post. Check the account before trying again.",retryable:!1}),ii=e=>new Date(e).toISOString(),Yc=(e,t)=>e.filter(s=>s.status==="queued"&&Date.parse(s.dueAt)<=t).sort((s,r)=>Date.parse(s.dueAt)-Date.parse(r.dueAt)),$b=(e,t,s=Date.now())=>{if(t==="quota"){let r=new Date(s);return Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate()+1,0,5)-s}return t==="rate-limit"?Wc:Bc[Math.min(Math.max(e,1),Bc.length)-1]},Et=(e,t,s=Date.now())=>{let r=ii(s);if(t.type==="started")return{...e,status:"publishing",updatedAt:r};if(t.type==="published")return{...e,status:"published",attempts:e.attempts+1,lastError:null,result:t.result,updatedAt:r};if(t.type==="cancelled")return{...e,status:"cancelled",updatedAt:r};if(t.type==="retried")return{...e,status:"queued",dueAt:ii(s),updatedAt:r};let{error:n}=t,o=e.attempts+1,i=n.retryable&&o<xb;return{...e,status:i?"queued":"failed",attempts:o,lastError:n,dueAt:i?ii(s+$b(o,n.kind,s)):e.dueAt,updatedAt:r}},Gc=(e,t,s=ai)=>e.status==="queued"&&e.hosted.length>0&&t-Date.parse(e.createdAt)>s,Qc=e=>{let{kind:t,retryable:s}=Tt(e),{code:r,subcode:n,message:o}=e&&typeof e=="object"?e:{};return{...typeof r=="number"?{code:r}:{},...typeof n=="number"?{subcode:n}:{},message:typeof o=="string"&&o?o:String(e),kind:t,retryable:s}};var Zc="posts.instagram.workerUrl",ed="posts.instagram.workerKey",Jc="posts.instagram.queue",kb=3e4,_b=5*6e4,Sb=2e3,li=new Map,xs=()=>{try{if(typeof localStorage<"u")return localStorage}catch{}return{getItem:e=>li.get(e)??null,setItem:(e,t)=>{li.set(e,String(t))},removeItem:e=>{li.delete(e)}}},Me=()=>({url:(xs().getItem(Zc)??"").trim().replace(/\/+$/,""),key:(xs().getItem(ed)??"").trim()}),di=({url:e,key:t})=>(typeof e=="string"&&xs().setItem(Zc,e.trim().replace(/\/+$/,"")),typeof t=="string"&&xs().setItem(ed,t.trim()),Dt().configure(),Me());var Ab=e=>Number.isFinite(Date.parse(e)),Xc=e=>e instanceof Error?e.message:String(e),td=()=>{let e={accounts:[],queue:[],available:!1,connecting:!1,error:""},t=new Map,s=null,r=!1,n=null,o=(O,M)=>{for(let D of t.get(O)??[])try{D(M,void 0)}catch{}},i=(O,M)=>{let D=t.get(O)??new Set;return D.add(M),t.set(O,D),()=>D.delete(M)},a=(O,M)=>{e[O]=M,o(O,M)},c=async()=>{try{let O=xs().getItem(Jc),M=O?JSON.parse(O):[];return Array.isArray(M)?M:[]}catch{return[]}},d=async O=>{xs().setItem(Jc,JSON.stringify(O)),a("queue",O)},p=async(O,{method:M="GET",body:D}={})=>{let{url:$,key:C}=Me();if(!$||!C)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");let F=await fetch(`${$}${O}`,{method:M,headers:{Authorization:`Bearer ${C}`,"Content-Type":"application/json"},...D===void 0?{}:{body:JSON.stringify(D)}}),Y=await F.json().catch(()=>({}));if(!F.ok)throw new Error(typeof Y.error=="string"&&Y.error?Y.error:`The Instagram worker answered HTTP ${F.status}.`);return Y},g=async()=>{let{url:O,key:M}=Me(),D=!!(O&&M);if(e.available=D,!D){a("accounts",[]);return}try{let $=await p("/accounts");a("accounts",Array.isArray($.accounts)?$.accounts:[]),e.error&&a("error","")}catch($){a("error",Xc($))}o("available",e.available)},f=async()=>a("queue",await c()),y=O=>{let{url:M,key:D}=Me();if(!M||!D)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");return Zo({token:"worker",fetch:async(C,F={})=>{let Y=new URL(String(C)),Q=Y.pathname.startsWith(`/${ws}/`),he=Q?Y.pathname.slice(ws.length+1):Y.pathname,ke={};for(let[Ge,Oo]of Y.searchParams)Ge!=="access_token"&&(ke[Ge]=Oo);let kt;if(F.method==="POST"){let Ge=new URLSearchParams(String(F.body??""));Ge.delete("access_token"),kt=Object.fromEntries(Ge)}return await fetch(`${M}/graph`,{method:"POST",headers:{Authorization:`Bearer ${D}`,"Content-Type":"application/json"},body:JSON.stringify({account:O,path:he,method:F.method??"GET",params:ke,body:kt,versioned:Q})})},version:ws,userId:O})},v=async()=>{let O=new Map(e.accounts.map(D=>[D.id,`${D.connectedAt}|${D.refreshedAt}`])),M=Date.now()+_b;for(;Date.now()<M;){await new Promise($=>setTimeout($,Sb)),await g();let D=e.accounts.find($=>O.get($.id)!==`${$.connectedAt}|${$.refreshedAt}`);if(D)return D}throw new Error("The Instagram login did not finish. If the window is still open, finish the login there and tap Refresh.")},w=async({messages:O=!1}={})=>{let{url:M}=Me();if(!M)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");if(typeof window>"u")throw new Error("Connect Instagram from the Posts app.");if(e.connecting)throw new Error("An Instagram login is already open.");a("connecting",!0);try{if(!window.open(`${M}/oauth/start${O?"?messages=1":""}`,"instagram-oauth","popup,width=600,height=760"))throw new Error(`The login window was blocked. Open ${M}/oauth/start in a browser, then tap Refresh.`);return await v()}finally{a("connecting",!1)}},_=async(O,{accountId:M}={})=>{let D=await p("/accounts/token",{method:"POST",body:{access_token:O,...M?{accountId:M}:{}}});return await g(),D.account},m=async O=>{await p(`/accounts/${encodeURIComponent(O)}`,{method:"DELETE"}),await g()},h=async O=>{let M=await p(`/accounts/${encodeURIComponent(O)}/refresh`,{method:"POST"});return await g(),M.account??null},b=async(O,M)=>{let{url:D,key:$}=Me();if(!(!M.length||!D||!$))try{await sn({serverUrl:D,key:$,fetch},M)}catch{}},x=async O=>{let{url:M,key:D}=Me();if(!M||!D)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");let $=tn({serverUrl:M,key:D,fetch}),C=await on(y(O.accountId),$,O);return{mediaId:C.mediaId,permalink:C.permalink,containerId:C.containerId,hostedUrls:C.hostedUrls}},E=async(O,M,{id:D=crypto.randomUUID(),ref:$}={})=>{if(!O.accountId)throw new Error("Choose the Instagram account to publish to.");if(!Ab(M))throw new Error(`"${M}" is not a time to publish at.`);let{url:C,key:F}=Me();if(!C||!F)throw new Error("Set the Instagram worker URL and key in Posts' Accounts page first.");let Y=tn({serverUrl:C,key:F,fetch}),Q=await oi(O,Y),he=new Date().toISOString(),ke={id:D,...$?{ref:$}:{},accountId:O.accountId,request:Q.request,hosted:Q.hosted.map(_e=>({key:_e.key})),dueAt:new Date(M).toISOString(),attempts:0,lastError:null,status:"queued",createdAt:he,updatedAt:he},kt=(await c()).filter(_e=>_e.id!==D);return await d([...kt,ke]),de(),ke},L=async O=>{let M=await c(),D=M.find(C=>C.id===O);if(!D||D.status==="publishing"||D.status==="published"||D.status==="cancelled")return D??null;let $={...Et(D,{type:"cancelled"}),hosted:[]};return await d(M.map(C=>C.id===O?$:C)),await b(D.accountId,D.hosted.map(({key:C})=>C)),$},I=async O=>{let M=await c(),D=M.find(C=>C.id===O);if(!D||D.status==="publishing"||D.status==="published"||D.released)return D??null;let $=Et(D,{type:"retried"});return await d(M.map(C=>C.id===O?$:C)),de(),$},z=async O=>{let M=await c(),D=M.find($=>$.id===O);D&&(await d(M.filter($=>$.id!==O)),D.status!=="publishing"&&await b(D.accountId,D.hosted.map(({key:$})=>$)))},G=async O=>{let M=await c(),D=M.find(C=>C.id===O.id);if(!D||D.status!=="queued")return D??O;let $=Et(D,{type:"started"});await d(M.map(C=>C.id===D.id?$:C));try{let C=await on(y(D.accountId),null,D.request),F=(await c()).find(Q=>Q.id===D.id)??$,Y={...Et(F,{type:"published",result:C}),hosted:[]};return await d((await c()).map(Q=>Q.id===D.id?Y:Q)),await b(D.accountId,D.hosted.map(({key:Q})=>Q)),Y}catch(C){let F=Qc(C),Y=(await c()).find(ke=>ke.id===D.id)??$,Q=Et(Y,{type:"failed",error:F}),he=Q.status==="failed"?{...Q,hosted:[]}:Q;return await d((await c()).map(ke=>ke.id===D.id?he:ke)),he.status==="failed"&&await b(D.accountId,D.hosted.map(({key:ke})=>ke)),he}},H=async()=>{if(!(r||!Me().url)){r=!0;try{let O=await c();for(let D of O.filter($=>$.status==="publishing")){let $=Et(D,{type:"failed",error:Kc});await d((await c()).map(C=>C.id===D.id?{...$,hosted:[]}:C))}for(let D of O.filter($=>Gc($,Date.now(),ai))){let $=Et(D,{type:"failed",error:Hc});await d((await c()).map(C=>C.id===D.id?{...$,hosted:[]}:C))}let M=new Set;for(let D of Yc(await c(),Date.now())){if(M.has(D.accountId))continue;let $=await G(D);$.lastError&&$.status!=="published"&&M.add(D.accountId)}}finally{r=!1}}},de=()=>{s!==null||typeof setInterval>"u"||!Me().url||(s=setInterval(()=>{H()},kb),s.unref?.())},oe=async()=>n||(n=(async()=>{await f(),await g(),Me().url&&(await H(),de())})().finally(()=>{n=null}),n),ie=O=>{if(O)return O;let M=e.accounts[0];if(!M)throw new Error("Connect an Instagram account first.");return M.id},ae={get accounts(){return e.accounts},get queue(){return e.queue},get available(){return e.available},get connecting(){return e.connecting},get error(){return e.error},get activeId(){return e.accounts[0]?.id??""},get progress(){return null},get running(){return""},$ready:Promise.resolve(),$state:{subscribe:i},configure(){oe()},account:O=>e.accounts.find(M=>M.id===O)??null,connect:(O={})=>w({messages:!!O.scopes?.includes(Qs)}),connectWithToken:_,disconnect:m,refreshAccount:h,async enableMessages(O){try{return await w({messages:!0}),await h(O).catch(()=>null),""}catch(M){return Xc(M)}},canMessage:O=>!!e.accounts.find(D=>D.id===O)?.scopes?.includes(Qs),publishNow:x,schedule:E,cancel:L,retry:I,remove:z,job:O=>e.queue.find(M=>M.id===O)??null,media:(O,M)=>y(O).media({...M,igUserId:O}),comments:(O,M,D)=>y(ie(D)).comments(O,M),insights:(O,M)=>y(O).accountInsights(O,M),messages:(O,M)=>y(O).conversations({...M,igUserId:O}),conversation:(O,M,D)=>y(O).conversation(M,D),sendMessage:(O,M,D)=>y(O).sendMessage(M,D,{igUserId:O}),refresh:oe};return ae.$ready=oe(),ae},ci=null,Dt=()=>(ci===null&&(ci=td()),ci);var Ib=e=>e.split(".").pop()?.replace(/-/g," ")??e,sd=new Map,pe=(e,t,s={})=>(sd.set(e,{id:e,title:s.title??Ib(e),...s.icon===void 0?{}:{icon:s.icon},palette:s.palette===!0,run:t}),()=>sd.delete(e));var Te=Se(),Pe=Fe([]),nd=kl(()=>is.value),an=Fe(0),ui=Se(),Ck=Fe([]),Mk=Se(),fe=(e,t)=>{let s=e.peek();return e.subscribe(r=>{r!==s&&(s=r,t(r))})};var rd=!1;Ul.subscribe(e=>{rd||e===null||(rd=!0,ui.emit({newMode:null}))});fe(Fl.changed,()=>{Pe.value=Pe.peek().slice(),Te.emit({})});fe(Bl,()=>{an.value=an.peek()+1});fe(ql,()=>{an.value=an.peek()+1});var wt=new Map,Tb=(e,t)=>`${e}/${t}`,ln=async()=>{wt.clear();for(let[e,t]of[[Ks,"social-post"],[jr,"social-profile"],[ps,"social-experiment"]])for(let s of await yt(e)){if(s.kind!=="file"||!s.name.endsWith(".md"))continue;let r=await re(`${e}/${s.name}`);if(r===null)continue;let n=Ae(r);n.type===t&&wt.set(Tb(e,s.name.replace(/\.md$/,"")),n)}},pi=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,od=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),mi=e=>[...wt.entries()].find(([,t])=>t.type==="social-post"&&t.id===e)?.[0]??null,Eb=async(e,t)=>{let s=od(e)||t,r=`${Ks}/${s}`,n=2;for(;await Xs(r);)r=`${Ks}/${s}-${n++}`;return r},hi=e=>[...wt.entries()].find(([,t])=>t.type==="social-profile"&&t.id===e)?.[0]??null,Db=async(e,t,s)=>{let r=`${jr}/${od(e)||t}`;if(r===s)return r;let n=r,o=2;for(;;){let i=await Xs(n);if(!i||i.id===t)return n;n=`${r}-${o++}`}},Bt=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Xs=async e=>{let t=await re(`${e}.md`);return t===null?null:Ae(t)},fi=async(e,t,s="Save social record")=>{await we.snapshot([Ue(`${e}.md`)],s,()=>Ie(`${e}.md`,je(t))),wt.set(e,{...t})},Zs=async(e,t="Delete social record")=>{await we.snapshot([Ue(`${e}.md`)],t,()=>ds(`${e}.md`)),wt.delete(e)};var gi=e=>({id:e.id,type:e.type,title:e.title||"",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:Bt(e.postedUrls)?e.postedUrls:{},captions:Bt(e.captions)?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:Bt(e.publications)?e.publications:{},remoteMedia:Bt(e.remoteMedia)?e.remoteMedia:null,about:Array.isArray(e.about)?e.about.filter(t=>typeof t=="string"&&t):[],createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),cn=e=>({id:e.id,type:e.type,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}),Je=()=>{let e=[...wt.entries()].filter(([t])=>t.startsWith(`${Ks}/`)).map(([t,s])=>({...gi(s),slug:t}));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},ge=()=>{let e=[...wt.entries()].filter(([t])=>t.startsWith(`${jr}/`)).map(([t,s])=>({...cn(s),slug:t}));return e.sort((t,s)=>(t.displayName||t.handle||"").localeCompare(s.displayName||s.handle||"")),e},dn=async()=>{let e=ge();if(!e.length)return null;let{getSettings:t}=await import("./settings-34SMO6AQ.js"),s=await t();return e.find(r=>r.id===s.defaultProfileId)||e[0]},Ve=async e=>{let t=mi(e);if(!t)return null;let s=await Xs(t);return s?{...gi(s),body:String(s.body||""),slug:t}:null},lt=async e=>{let t=hi(e);if(!t)return null;let s=await Xs(t);return s?{...cn(s),body:String(s.body||""),slug:t}:null},Ob=e=>(String(e||"").split(`
`).map(s=>s.trim()).find(Boolean)||"").slice(0,80)||null,Ot=async e=>{if(!e?.id)throw new Error("Post id required");let t=new Date().toISOString(),s={type:"social-post",id:e.id,title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:Array.isArray(e.profileIds)?e.profileIds:[],assets:Array.isArray(e.assets)?e.assets:[],coverUri:e.coverUri||null,postedUrls:e.postedUrls||{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},...e.perSlideCaptions?{perSlideCaptions:!0}:{},...Array.isArray(e.slideCaptions)&&e.slideCaptions.some(n=>n)?{slideCaptions:e.slideCaptions}:{},tags:Array.isArray(e.tags)?e.tags:[],series:e.series||null,hook:e.hook||Ob(e.body),templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:Array.isArray(e.metrics)?e.metrics:[],...e.placement==="reel"||e.placement==="story"?{placement:e.placement}:{},...Bt(e.publications)&&Object.keys(e.publications).length?{publications:e.publications}:{},...e.remoteMedia?{remoteMedia:e.remoteMedia}:{},...e.about?.length?{about:e.about}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},r=e.slug||mi(e.id)||await Eb(String(s.title),e.id);return await fi(r,s,`Save post ${s.title}`),{...gi(s),body:String(s.body),slug:r}},Ct=async e=>{if(!e?.id)throw new Error("Profile id required");let t=new Date().toISOString(),s={type:"social-profile",id:e.id,platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:Array.isArray(e.defaultHashtags)?e.defaultHashtags:[],followerSnapshots:Array.isArray(e.followerSnapshots)?e.followerSnapshots:[],...e.instagramAccountId?{instagramAccountId:e.instagramAccountId}:{},...e.connectedAt?{connectedAt:e.connectedAt}:{},...e.insightsPulledAt?{insightsPulledAt:e.insightsPulledAt}:{},createdAt:e.createdAt||t,updatedAt:t,body:e.body||""},r=hi(e.id),n=await Db(String(s.handle),e.id,r);return await fi(n,s,`Save account ${s.handle||s.displayName}`),r&&r!==n&&await Zs(r,"Move account record"),{...cn(s),body:String(s.body),slug:n}},id=async(e,t)=>{let s=await lt(e);if(!s)return null;let r=[...s.followerSnapshots||[],{at:new Date().toISOString(),count:Number(t)||0}];return Ct({...s,followerSnapshots:r})},ad=async e=>{let t=mi(e);t&&await Zs(t,"Delete post")},un=async e=>{let t=hi(e);t&&await Zs(t,"Delete account")},ld=async()=>{let e=[];try{e=await yt(`${us}/profiles`)}catch{return}for(let t of e){if(t.kind!=="file"||!t.name.endsWith(".md"))continue;let s=await re(`${us}/profiles/${t.name}`);if(s===null)continue;let r=Ae(s);r.type!=="social-profile"||!r.id||(await Ct({...cn(r),body:String(r.body||"")}),await Zs(`${us}/profiles/${t.name.replace(/\.md$/,"")}`,"Move account record"))}},Mt=(e,t)=>{if(!e||e.status===t)return e;let s=new Date,r={status:t,updatedAt:s.toISOString()};if(t==="posted"&&!e.postedAt&&(r.postedAt=s.toISOString()),t==="scheduled"&&!e.scheduledAt){let n=Oe(),[o,i,a]=(bt(s.toISOString(),n).date||"").split("-").map(Number),c=new Date(Date.UTC(o,i-1,a));c.setUTCDate(c.getUTCDate()+1);let d=g=>String(g).padStart(2,"0"),p=`${c.getUTCFullYear()}-${d(c.getUTCMonth()+1)}-${d(c.getUTCDate())}`;r.scheduledAt=it(p,"09:00",n)}return{...e,...r}},Pt=(e={})=>({id:pi("post"),type:"social-post",title:e.title||"Untitled post",status:e.status||"draft",format:e.format==="carousel"?"carousel":"single",carouselSlug:e.carouselSlug||null,scheduledAt:e.scheduledAt||null,postedAt:e.postedAt||null,profileIds:e.profileIds||[],assets:e.assets||[],coverUri:e.coverUri||null,postedUrls:Bt(e.postedUrls)?e.postedUrls:{},captions:e.captions&&typeof e.captions=="object"?e.captions:{},perSlideCaptions:!!e.perSlideCaptions,slideCaptions:Array.isArray(e.slideCaptions)?e.slideCaptions:[],tags:e.tags||[],series:e.series||null,hook:e.hook||null,templateId:e.templateId||null,experimentId:e.experimentId||null,variant:e.variant||null,objective:e.objective||null,metrics:[],placement:e.placement==="reel"||e.placement==="story"?e.placement:"feed",publications:Bt(e.publications)?e.publications:{},remoteMedia:e.remoteMedia||null,about:e.about??[],body:e.body||""}),cd=(e,t)=>e?.captions&&e.captions[t]||e?.body||"",dd=(e,t)=>e?.perSlideCaptions&&Array.isArray(e.slideCaptions)&&e.slideCaptions[t]||"",bi=[{id:"keep",label:"Keep",icon:"check",variant:"success",hint:"It works. Make it part of the playbook."},{id:"kill",label:"Kill",icon:"x",variant:"danger",hint:"It didn't move the numbers. Stop doing it."},{id:"scale",label:"Scale",icon:"trending-up",variant:"info",hint:"It works big. Double down next week."}],ud=e=>bi.find(t=>t.id===e)||null,Cb=3,yi=e=>{let t=Math.floor(Number(e));return Number.isFinite(t)&&t>0?t:Cb},wi=e=>{let t=e.decision;return{id:e.id,type:e.type,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:yi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:t&&["keep","kill","scale"].includes(t.verdict||"")?{verdict:t.verdict,notes:t.notes||"",at:t.at||null}:null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null}},vi=()=>{let e=[...wt.entries()].filter(([t])=>t.startsWith(`${ps}/`)).map(([,t])=>wi(t));return e.sort((t,s)=>(s.updatedAt||"")<(t.updatedAt||"")?-1:1),e},pd=async e=>{let t=await Xs(`${ps}/${e}`);return t?{...wi(t),body:String(t.body||"")}:null},pn=async e=>{if(!e?.id)throw new Error("Experiment id required");let t=new Date().toISOString(),s={type:"social-experiment",id:e.id,title:e.title||"Untitled experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:Array.isArray(e.variants)?e.variants:[],durationWeeks:yi(e.durationWeeks),status:e.status==="concluded"?"concluded":"running",conclusion:e.conclusion||"",decision:e.decision&&["keep","kill","scale"].includes(e.decision.verdict)?{verdict:e.decision.verdict,notes:e.decision.notes||"",at:e.decision.at||t}:null,createdAt:e.createdAt||t,updatedAt:t,body:e.body||""};return await fi(`${ps}/${e.id}`,s,`Save experiment ${s.title}`),wi(s)},md=async e=>{await Zs(`${ps}/${e}`,"Delete experiment")},mn=(e={})=>({id:pi("exp"),type:"social-experiment",title:e.title||"New experiment",hypothesis:e.hypothesis||"",variable:e.variable||"",variants:e.variants||["A","B"],durationWeeks:yi(e.durationWeeks),status:"running",conclusion:"",decision:null,body:""}),hd=e=>Je().find(t=>t.carouselSlug===e)||null,qt=(e={})=>({id:pi("prof"),type:"social-profile",platform:e.platform||"custom",handle:e.handle||"",displayName:e.displayName||e.handle||"",avatar:e.avatar||null,defaultHashtags:e.defaultHashtags||[],instagramAccountId:e.instagramAccountId||null,connectedAt:e.connectedAt||null,insightsPulledAt:e.insightsPulledAt||null,createdAt:e.createdAt||null,updatedAt:e.updatedAt||null,body:e.body||""});var hn=864e5,Mb=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],K=e=>{let t=e?.metrics;return Array.isArray(t)&&t.length?t[t.length-1]:null},Xe=e=>{if(!e)return 0;let t=Number(e.views)||0;return t?((Number(e.likes)||0)+(Number(e.comments)||0)+(Number(e.saves)||0)+(Number(e.shares)||0))/t:0},Be=(e,t=Date.now())=>{if(e?.status!=="posted"||!e.postedAt)return null;let s=new Date(e.postedAt).getTime();if(!Number.isFinite(s))return null;let r=t-s,n=Array.isArray(e.metrics)?e.metrics:[];return n.length?!n.some(i=>{let a=new Date(i.at).getTime();return Number.isFinite(a)&&a-s>=6*hn})&&r>=7*hn&&r<=21*hn?"7d":null:r>=hn?"24h":null},tr=e=>{if(e?.format==="carousel")return"carousel";let t=e?.assets?.[0]||"";return!t&&e?.remoteMedia?e.remoteMedia.mediaType==="VIDEO"?"video":"image":/\.(mp4|webm|mov|mkv)$/i.test(t)?"video":"image"},Pb=e=>{if(!e.length)return 0;let t=[...e].sort((r,n)=>r-n),s=Math.floor(t.length/2);return t.length%2?t[s]:(t[s-1]+t[s])/2},gd=(e,t,s)=>{let r=s.map(o=>Number(K(o)?.views)||0),n=s.map(o=>Xe(K(o)));return{key:e,label:t,n:s.length,avgViews:r.length?Math.round(r.reduce((o,i)=>o+i,0)/r.length):0,medianViews:Math.round(Pb(r)),avgER:n.length?n.reduce((o,i)=>o+i,0)/n.length:0}},er=(e,t,s=r=>String(r))=>{let r=new Map;for(let n of e){let o=t(n);o!=null&&(r.has(o)||r.set(o,[]),r.get(o).push(n))}return[...r.entries()].map(([n,o])=>gd(n,s(n),o))},fd=[[0,"00\u201303"],[3,"03\u201306"],[6,"06\u201309"],[9,"09\u201312"],[12,"12\u201315"],[15,"15\u201318"],[18,"18\u201321"],[21,"21\u201324"]],sr=(e,t)=>{let s=(e||[]).filter(o=>o.status==="posted"&&o.postedAt&&K(o)),r=o=>tc(o.postedAt,t),n=o=>{let i=ec(o.postedAt,t);return fd.reduce((a,[c])=>i>=c?c:a,0)};return{byDay:er(s,r,o=>Mb[o]||String(o)).sort((o,i)=>Number(o.key)-Number(i.key)),byHour:er(s,n,o=>fd.find(([i])=>i===o)?.[1]||String(o)).sort((o,i)=>Number(o.key)-Number(i.key)),byKind:er(s,tr).sort((o,i)=>i.avgViews-o.avgViews),bySeries:er(s,o=>o.series||null).sort((o,i)=>i.avgViews-o.avgViews),byTemplate:er(s,o=>o.templateId||null).sort((o,i)=>i.avgViews-o.avgViews)}},bd=(e,t)=>{let s=(t||[]).filter(i=>i.experimentId===e.id),r=(e.variants||[]).map(i=>{let a=s.filter(c=>c.variant===i);return{...gd(i,i,a),posts:a}}),n=new Set(e.variants||[]),o=s.filter(i=>!i.variant||!n.has(i.variant));return{variants:r,unassigned:o,total:s.length}},fn=(e,t)=>{let s=(e||[]).filter(c=>c.status==="posted"),r=s.filter(c=>K(c)),n=r.map(c=>Number(K(c)?.views)||0),o=r.map(c=>Xe(K(c))),i=sr(e,t),a=c=>c.length?c.reduce((d,p)=>p.avgViews>d.avgViews?p:d):null;return{published:s.length,withMetrics:r.length,avgViews:n.length?Math.round(n.reduce((c,d)=>c+d,0)/n.length):0,avgER:o.length?o.reduce((c,d)=>c+d,0)/o.length:0,bestDay:a(i.byDay),bestHour:a(i.byHour)}},se=e=>{let t=Number(e)||0;return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,"")}M`:t>=1e3?`${(t/1e3).toFixed(1).replace(/\.0$/,"")}K`:String(t)},vt=e=>`${((Number(e)||0)*100).toFixed(1)}%`,Wt=e=>{let t=Xl(e?.objective);if(!t)return null;let s=K(e);if(!s)return null;let{key:r,label:n}=t.primaryMetric,o=r==="engagementRate"?vt(Xe(s)):se(s[r]);return{key:r,label:n,icon:t.icon,formatted:o}};var ct=[{id:"instagram",label:"Instagram",icon:"instagram",captionLimit:2200,hashtagLimit:30,defaultHashtags:[]},{id:"x",label:"X (Twitter)",icon:"twitter",captionLimit:280,hashtagLimit:5,defaultHashtags:[]},{id:"tiktok",label:"TikTok",icon:"music-2",captionLimit:2200,hashtagLimit:8,defaultHashtags:[]},{id:"youtube",label:"YouTube",icon:"youtube",captionLimit:5e3,hashtagLimit:15,defaultHashtags:[]},{id:"linkedin",label:"LinkedIn",icon:"linkedin",captionLimit:3e3,hashtagLimit:5,defaultHashtags:[]},{id:"threads",label:"Threads",icon:"at-sign",captionLimit:500,hashtagLimit:10,defaultHashtags:[]},{id:"facebook",label:"Facebook",icon:"facebook",captionLimit:63206,hashtagLimit:30,defaultHashtags:[]},{id:"custom",label:"Custom",icon:"globe",captionLimit:0,hashtagLimit:0,defaultHashtags:[]}],yd=new Map(ct.map(e=>[e.id,e])),ne=e=>yd.get(e)||yd.get("custom")||ct[ct.length-1],dt=[{id:"draft",label:"Draft",variant:"default",icon:"pencil",color:"var(--text-muted)"},{id:"scheduled",label:"Scheduled",variant:"warning",icon:"clock",color:"#f59e0b"},{id:"posted",label:"Posted",variant:"success",icon:"circle-check",color:"#10b981"},{id:"failed",label:"Failed",variant:"danger",icon:"circle-x",color:"#ef4444"},{id:"archived",label:"Archived",variant:"default",icon:"archive",color:"var(--text-muted)"}],wd=new Map(dt.map(e=>[e.id,e])),Ht=e=>wd.get(e)||wd.get("draft")||dt[0],vd=[{id:"feed",label:"Feed"},{id:"reel",label:"Reel"},{id:"story",label:"Story"}];var xd=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),Rb=e=>Date.parse(String(e||"")),xi=(e,t)=>`${e}:${t}`,$d=(e,t)=>{let s=e.from;if(s?.id&&t.instagramAccountId&&s.id===t.instagramAccountId)return!0;let r=xd(s?.username||e.username);return!!r&&r===xd(t.handle)},Lb=(e,t)=>(e.replies?.data||[]).some(s=>$d(s,t)),kd=(e,t,{privateReplies:s={}}={})=>{let r=[];for(let{post:o,profile:i}of e)for(let a of t[xi(o.id,i.id)]||[])$d(a,i)||r.push({postId:o.id,profileId:i.id,post:o,profile:i,comment:a,answered:Lb(a,i)||!!(a.id&&s[a.id]),hidden:!!a.hidden});let n=o=>Rb(o.comment.timestamp)||0;return r.sort((o,i)=>n(i)-n(o))},Nb=e=>!e.answered&&!e.hidden,_d=e=>{let t=e.filter(Nb);return{items:e,unanswered:t.length,hidden:e.filter(s=>s.hidden).length,posts:new Set(t.map(s=>s.postId)).size}};var Sd=20,Ad=2,Id=10,jb=/\.(mp4|mov|webm)$/i,zb=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,Fb=/(?<![\p{L}\p{N}_.@])@[A-Za-z0-9._]+/gu,Ub={expired:"The Instagram connection expired. Reconnect the account.",revoked:"Instagram access was removed for this account. Reconnect it."},Vb={converting:"hosting",hosting:"hosting","creating-children":"container","waiting-children":"container","creating-container":"container","waiting-container":"processing",publishing:"publishing","fetching-permalink":"publishing",releasing:"publishing",done:"done"};var $i=e=>e.match(zb)||[],Bb=e=>e.match(Fb)||[],qb=e=>`#${String(e).replace(/\s+/g,"").replace(/^#+/,"")}`,Wb=(e,t)=>e.perSlideCaptions&&e.slideCaptions[t]||"",Hb=e=>{let t=Date.parse(e);return Number.isFinite(t)?new Date(t).toISOString():e},Td=e=>{let t=String(e||"").trim();return/instagram\.com\/(?:[^/?#]+\/)?(?:p|reels?|tv)\/([\w-]+)/i.exec(t)?.[1]||t.replace(/[?#].*$/,"").replace(/\/+$/,"")},gn=e=>{if(e.format==="carousel"||e.assets.length>1)return"carousel";let t=e.placement==="story";return jb.test(e.assets[0]||"")?t?"story":"reel":t?"story":"image"},Ed=(e,t)=>{let{captionLimit:s,hashtagLimit:r}=ne("instagram"),n=String(e.captions.instagram||e.body||"").trim(),o=new Set($i(n).map(c=>c.toLowerCase())),i=$i(n).length,a=[];for(let c of t.defaultHashtags.map(qb)){let d=c.toLowerCase();if(c.length<2||o.has(d))continue;let p=[n,[...a,c].join(" ")].filter(Boolean).join(`
`);if(i+1>r||p.length>s)break;o.add(d),a.push(c),i++}return[n,a.join(" ")].filter(Boolean).join(`
`).trim()},Kb=e=>{let{captionLimit:t,hashtagLimit:s}=ne("instagram"),r=String(e||""),n=$i(r).length,o=Bb(r).length,i=[];return r.length>t&&i.push(`The caption has ${r.length} characters. Instagram allows ${t}.`),n>s&&i.push(`The caption has ${n} hashtags. Instagram allows ${s}.`),o>Sd&&i.push(`The caption mentions ${o} accounts. Instagram allows ${Sd}.`),i},ki=({post:e,profile:t,account:s,quota:r})=>{let n=[];t.platform!=="instagram"&&n.push("This profile is not an Instagram account."),s?s.status!=="active"&&n.push(Ub[s.status]||"The Instagram account is not active. Reconnect it."):n.push("Connect the Instagram account first.");let o=e.assets.length,i=gn(e);return!o&&!e.remoteMedia&&n.push("Add an image or a video to the post."),e.placement==="story"&&i==="carousel"?n.push("A story takes one image or one video, not a carousel."):i==="carousel"&&o&&(o<Ad||o>Id)&&n.push(`A carousel takes ${Ad} to ${Id} items. This one has ${o}.`),e.placement!=="story"&&n.push(...Kb(Ed(e,t))),r&&r.used>=r.total&&n.push(`The account used its ${r.total} posts for the last 24 hours. Try again later.`),n},_i=({post:e,profile:t,account:s,items:r,cover:n})=>{let o=gn(e),i={};return n&&(i.cover=n),o==="reel"&&(i.shareToFeed=e.placement!=="reel"),{accountId:s.id,kind:o,items:r.map((a,c)=>{let d=a.alt||Wb(e,c);return d?{...a,alt:d}:a}),caption:o==="story"?"":Ed(e,t),options:i}},Dd=e=>Vb[e]||"hosting",Yb=e=>e.media_product_type==="STORY"?"story":e.media_product_type==="REELS"?"reel":e.media_type==="CAROUSEL_ALBUM"?"carousel":e.media_type==="VIDEO"?"reel":"image",Od=(e,t,s=new Date().toISOString())=>{let r=String(e.caption||""),n=e.timestamp?Hb(e.timestamp):s,o=e.permalink||"",i=r.split(`
`).map(p=>p.trim()).find(Boolean)||"",a=e.children?.data[0],c=e.media_product_type==="REELS"?"reel":e.media_product_type==="STORY"?"story":"feed",d={mediaId:e.id,...o?{permalink:o}:{},publishedAt:n,kind:Yb(e)};return{title:i.slice(0,80)||`Instagram ${n.slice(0,10)}`,body:r,status:"posted",postedAt:n,format:e.media_type==="CAROUSEL_ALBUM"?"carousel":"single",placement:c,profileIds:[t.id],assets:[],remoteMedia:{id:e.id,mediaType:e.media_type||"",thumbnailUrl:e.thumbnail_url||e.media_url||a?.thumbnail_url||a?.media_url||"",permalink:o,...e.media_url?{mediaUrl:e.media_url}:{},fetchedAt:s},postedUrls:o?{[t.id]:o}:{},publications:{[t.id]:d},tags:["instagram-sync"]}},Cd=(e,t)=>{let s=e.find(n=>Object.values(n.publications).some(o=>o.mediaId===t.id));if(s)return s;if(!t.permalink)return null;let r=Td(t.permalink);return e.find(n=>Object.values(n.postedUrls).some(o=>o&&Td(o)===r))||null};var Md=e=>{let t={};for(let s of e){let r=String(s.day).slice(0,10),n=t[r]||{reach:0,views:0,accountsEngaged:0};s.reach!=null&&(n.reach=Number(s.reach)),s.views!=null&&(n.views=Number(s.views)),s.accounts_engaged!=null&&(n.accountsEngaged=Number(s.accounts_engaged)),s.follower_count!=null&&(n.followers=Number(s.follower_count)),t[r]=n}return t},Gb=e=>e.replies?.data||[],Si=(e,t)=>{let s=Date.parse(t||""),r=[],n=o=>{for(let i of o)(!Number.isFinite(s)||Date.parse(i.timestamp||"")>s)&&r.push(i),n(Gb(i))};return n(e),r};var Rd=e=>`${us}/insights/${e}.json`,Pd=e=>({profileId:e,pulledAt:null,days:{}}),rr=async e=>{let t=Rd(e);try{if(!await rc(t))return Pd(e);let s=await re(t),r=s===null?null:JSON.parse(s),n=r?.days;return{profileId:e,pulledAt:typeof r?.pulledAt=="string"?r.pulledAt:null,days:n&&typeof n=="object"&&!Array.isArray(n)?n:{}}}catch{return Pd(e)}},Ld=async(e,t,s=new Date().toISOString())=>{let n={...(await rr(e)).days};for(let[i,a]of Object.entries(t))n[i]={...n[i],...a};let o={profileId:e,pulledAt:s,days:Object.fromEntries(Object.entries(n).sort(([i],[a])=>i.localeCompare(a)))};return await Ie(Rd(e),JSON.stringify(o,null,2)),o};var Nd=null;var Qb=()=>Vl()?.providers?.instagram??null,jd=async()=>{if(!Nd)try{return Qb()}catch{return null}try{return(await Nd()).instagram}catch{return null}};var Xb=300,Bd=36e5,Ii=24*Bd,zd=6*Bd,Zb=30*Ii,ey=90*Ii,ty=15*6e4,sy=10*6e4,ry=500,Fd="The scheduled time passed before the post was queued. Publish it now or schedule it again.",nr="The Instagram tool does not expose comment replies, hiding or deleting yet.",bn=(e,t)=>`${e}:${t}`,Kt=e=>e instanceof Error?e.message:String(e),ny=(e,t)=>Date.parse(e)===Date.parse(t),Ud=e=>String(e||"").trim().replace(/^@+/,"").toLowerCase(),oy=e=>decodeURIComponent(e.split("/").pop()||e),Vd=(e,t)=>{let s=/\.([a-z0-9]+)$/i.exec(e)?.[1]?.toLowerCase()??"";return Lr(s==="jpeg"?"jpg":s,t.type||void 0)},iy=e=>{let t=Number.NEGATIVE_INFINITY;for(let s of Si(e,null))t=Math.max(t,Date.parse(s.timestamp||""));return Number.isFinite(t)?new Date(t).toISOString():null},Ai=()=>({enqueued:0,cancelled:0,failed:0,published:0}),qd={props:{publishing:{},insightsPulledAt:"",commentsSeen:{},commentsUnread:0,privateReplies:{},instagramSyncedAt:{},syncingInstagram:!1,instagramAvailable:!1,instagramAccounts:[]},sync:{insightsPulledAt:{to:"local",key:"social_insights_pulled_at"},commentsSeen:{to:"local",key:"social_comments_seen"},privateReplies:{to:"local",key:"social_private_replies"},instagramSyncedAt:{to:"local",key:"social_instagram_synced_at"}},_instagram:null,_commentResources:new Map,_commentsInbox:null,_syncing:null,_inboxWatch:new Map,_editFlushers:new Map,_reconciling:null,_reconcileAgain:!1,_reconcileTimer:0,_autoPullAt:0,async connected(){this.$own([()=>{clearTimeout(this._reconcileTimer);for(let t of this._inboxWatch.values())t();this._inboxWatch.clear(),this._commentsInbox?.dispose();for(let t of this._commentResources.values())t.dispose()},this.$state.subscribe("scope",()=>this._commentsInbox?.invalidate())]);let e=await jd();e&&(this._instagram=e,await e.$ready.catch(()=>{}),e.available&&(this.instagramAvailable=!0,this.instagramAccounts=[...e.accounts],this.$own([e.$state.subscribe("available",t=>{this.instagramAvailable=!!t}),e.$state.subscribe("accounts",t=>{this.instagramAccounts=Array.isArray(t)?[...t]:[],this._queueReconcile()}),e.$state.subscribe("queue",()=>this._queueReconcile())]),this._queueReconcile()))},available(){return this.instagramAvailable&&!!this._instagram},_requireInstagram(){if(!this.available()||!this._instagram)throw new Error("This app does not include Instagram publishing.");return this._instagram},accountFor(e){return!e?.instagramAccountId||!this.available()||!this._instagram?null:this._instagram.account(e.instagramAccountId)},connection(e){let t=this.accountFor(e);return t?t.status==="active"?"connected":t.status:"none"},hasConnectedProfiles(){return this.available()&&ge().some(e=>this.connection(e)==="connected")},_connectedProfile(e){let t=ge().find(s=>s.id===e);if(!t)throw new Error("Profile not found.");if(!t.instagramAccountId||this.connection(t)!=="connected")throw new Error("This profile is not connected to Instagram.");return{profile:t,accountId:t.instagramAccountId}},async connectInstagram({profileId:e=null}={}){let t=this._requireInstagram();return this.linkProfile(e,await t.connect())},async connectInstagramWithToken(e,t){let s=this._requireInstagram();return this.linkProfile(e,await s.connectWithToken(t))},async replaceInstagramToken(e,t){let s=this._requireInstagram(),r=ge().find(n=>n.id===e);if(!r?.instagramAccountId)throw new Error("This account is not connected to Instagram yet.");return this.linkProfile(e,await s.connectWithToken(t,{accountId:r.instagramAccountId}))},async linkProfile(e,t){let s=ge(),r=Ud(t.username),n=s.find(d=>d.id===e)??s.find(d=>d.instagramAccountId===t.id)??s.find(d=>d.platform==="instagram"&&Ud(d.handle)===r)??null,o=n&&await lt(n.id)||qt({platform:"instagram"}),i=new Date().toISOString(),a=t.followersCount,c=await this.saveProfile({...o,platform:"instagram",handle:t.username,displayName:t.name||o.displayName||t.username,avatar:t.profilePictureUrl||o.avatar,instagramAccountId:t.id,connectedAt:i,...typeof a=="number"?{followerSnapshots:[...o.followerSnapshots??[],{at:i,count:a}]}:{}});return this._queueReconcile(),c},async refreshProfile(e){let t=this._requireInstagram(),{accountId:s}=this._connectedProfile(e);return this._recordProfile(e,await t.refreshAccount(s))},async _recordProfile(e,t,s={},r=null){let n=r??await lt(e);if(!n)return null;let o=t?.followersCount;return this.saveProfile({...n,...t?.profilePictureUrl?{avatar:t.profilePictureUrl}:{},...typeof o=="number"?{followerSnapshots:[...n.followerSnapshots,{at:new Date().toISOString(),count:o}]}:{},...s})},async disconnectInstagram(e){let t=this._requireInstagram(),s=await lt(e);if(!s)throw new Error("Profile not found.");let r=s.instagramAccountId,n=ge().some(i=>i.id!==e&&i.instagramAccountId===r);r&&!n&&t.account(r)&&await t.disconnect(r);let o=await this.saveProfile({...s,instagramAccountId:null,connectedAt:null});return this._queueReconcile(),o},async enableMessages(e){let t=this._requireInstagram(),s=await t.enableMessages(e);return s||(this.instagramAccounts=[...t.accounts]),s},holdPostEdits(e,t){return this._editFlushers.set(e,t),()=>{this._editFlushers.get(e)===t&&this._editFlushers.delete(e)}},async flushPostEdits(e){await this._editFlushers.get(e)?.()},async schedulePost(e){await this.flushPostEdits(e);let t=await Ve(e);if(!t)throw new Error("Post not found.");if(t.status==="posted")throw new Error("This post is already published.");let s=Mt(t,"scheduled");if(Date.parse(s.scheduledAt||"")<Date.now())throw new Error("The time under When has passed. Pick a later one.");return s===t?t:this.savePost(s)},blockers(e,t){let s=ge().find(r=>r.id===t);return s?ki({post:e,profile:s,account:this.accountFor(s)}):["The account is not in this workspace."]},quota(e){return ve((async()=>{throw new Error("The publishing limit is unavailable through the Instagram tool.")}),{name:`social:quota:${e}`,ready:!1})},async _loadMedia(e){let t=[];for(let n of e.assets){let o=await cs(n);if(!o)throw new Error(`Could not read ${oy(n)}.`);t.push({blob:o,mime:Vd(n,o)})}let s=gn(e)==="reel"?e.coverUri:null,r=s?await cs(s):null;return{items:t,cover:s&&r?{blob:r,mime:Vd(s,r)}:null}},_trackPublish(e,t){let s={...this.publishing};t?s[e]=t:delete s[e],this.publishing=s},async publishPost(e,{profileIds:t,onProgress:s}={}){let r=this._requireInstagram();await this.flushPostEdits(e);let n=await Ve(e);if(!n)throw new Error("Post not found.");let o=ge(),i=!!t?.length,a=t?.length?t:n.profileIds.filter(f=>!n.publications[f]?.mediaId),c=[];for(let f of a){let y=o.find(_=>_.id===f);if(!y||!i&&this.connection(y)!=="connected")continue;let v=this.blockers(n,y.id);if(v.length)throw new Error(v[0]);let w=this.accountFor(y);if(!w)throw new Error("Connect the Instagram account first.");if(r.queue.some(_=>_.id===bn(n.id,w.id)&&_.status==="publishing"))throw new Error("This post is publishing on schedule right now.");c.push({profile:y,account:w})}if(!c.length)throw new Error("Connect an Instagram account to this post first.");let d=await this._loadMedia(n),p={},g=[];try{for(let{profile:f,account:y}of c){this._trackPublish(n.id,{profileId:f.id,stage:"hosting"});try{let v=r.queue.find(b=>b.id===bn(n.id,y.id)&&b.status==="queued");v&&await r.cancel(v.id);let w=_i({post:n,profile:f,account:y,...d}),_=await r.publishNow(w),m=Dd("done");s?.({step:"done",profileId:f.id,stage:m});let h=await this.writePublication(n.id,f.id,{mediaId:_.mediaId,permalink:_.permalink,publishedAt:new Date().toISOString(),kind:w.kind});h&&(p[f.id]=h),this._notify("success","Published on Instagram",`${n.title} on @${f.handle}.`)}catch(v){g.push(v);let w=await this.writePublication(n.id,f.id,{error:Kt(v)});w&&(p[f.id]=w),this._notify("error","Publishing failed",`${n.title} on @${f.handle}: ${Kt(v)}`)}}}finally{this._trackPublish(n.id,null)}if(g.length)throw g[0];return p},async writePublication(e,t,s){let r=await Ve(e);if(!r)return null;let n={...r.publications[t],...s},o={...r,publications:{...r.publications},postedUrls:{...r.postedUrls}};s.mediaId?(Object.assign(n,{jobId:null,dueAt:null,error:null}),o.status="posted",o.postedAt=r.postedAt||s.publishedAt||new Date().toISOString(),s.permalink&&(o.postedUrls[t]=s.permalink)):s.error&&(Object.assign(n,{jobId:null,dueAt:null}),Object.entries(r.publications).some(([a,c])=>a!==t&&c.mediaId)||(o.status="failed"));let i=Object.fromEntries(Object.entries(n).filter(([,a])=>a!=null));return Object.keys(i).length?o.publications[t]=i:delete o.publications[t],await this.savePost(o),o.publications[t]??null},_queueReconcile(){clearTimeout(this._reconcileTimer),this._reconcileTimer=globalThis.setTimeout(()=>{this._reconcileTimer=0,this.reconcileJobs().catch(e=>console.warn("[social] syncing posts with the Instagram queue failed:",Kt(e))).then(()=>this._autoPullInsights())},Xb)},reconcileJobs(){if(!this.available())return Promise.resolve(Ai());if(this._reconciling)return this._reconcileAgain=!0,this._reconciling;let e=async()=>{try{let t=Ai();do{this._reconcileAgain=!1;let s=await this._reconcilePass();for(let r of Object.keys(t))t[r]+=s[r]}while(this._reconcileAgain);return t}finally{this._reconciling=null}};return this._reconciling=e(),this._reconciling},async _reconcilePass(){let e=this._requireInstagram(),t=Ai(),s=Date.now(),r=new Map(e.queue.map(c=>[c.id,c])),n=new Map(ge().map(c=>[c.id,c])),o=Je(),i=new Set;for(let c of o)for(let d of c.profileIds){let p=n.get(d),g=c.publications[d]||{};if(!p||p.platform!=="instagram"||g.mediaId)continue;let{keep:f,change:y}=await this._reconcileTarget(c,p,g,r,s);f&&i.add(f),y&&t[y]++}let a=new Set(o.map(c=>c.id));for(let c of e.queue)c.status==="queued"&&c.ref&&a.has(c.ref)&&c.id===bn(c.ref,c.accountId)&&!i.has(c.id)&&(await e.cancel(c.id),t.cancelled++);return t},async _reconcileTarget(e,t,s,r,n){let o=this._requireInstagram(),i=this.accountFor(t),a=i?bn(e.id,i.id):null,c=s.jobId&&r.get(s.jobId)||a&&r.get(a)||null,d=!!c&&c?.id===s.jobId;if(c?.status==="published"&&c.result)return await this.writePublication(e.id,t.id,{mediaId:c.result.mediaId,permalink:c.result.permalink,publishedAt:c.updatedAt,kind:c.request.kind}),{change:"published"};if(c?.status==="publishing")return{keep:c.id};let p=!!c&&d&&c?.status==="failed"&&c.lastError?.kind==="expired-media";if(c&&d&&c.status==="failed"&&!p)return await this.writePublication(e.id,t.id,{error:c.lastError?.message||"Publishing failed."}),{change:"failed"};let g=e.status==="scheduled"?Date.parse(e.scheduledAt||""):Number.NaN;if(!Number.isFinite(g))return(s.jobId||s.dueAt)&&await this.writePublication(e.id,t.id,{jobId:null,dueAt:null}),{};if(!a||!i||i.status!=="active")return{};let f=new Date(g).toISOString(),y=d&&s.dueAt?s.dueAt:c?.dueAt;if(c?.status==="queued"&&c.id===a&&y&&ny(y,f))return(s.jobId!==a||s.dueAt!==f||s.error)&&await this.writePublication(e.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a};for(let v of new Set([s.jobId,a])){let w=v?r.get(v):null;w&&(w.status==="queued"&&await o.cancel(w.id),await o.remove(w.id))}if(!p&&g<n-(s.jobId&&!c?0:sy))return await this.writePublication(e.id,t.id,{error:Fd}),this._notify("error","Scheduled post missed",`${e.title} on @${t.handle}. ${Fd}`),{change:"failed"};try{let v=await Ve(e.id);if(!v)return{};let w=ki({post:v,profile:t,account:i});if(w.length)throw new Error(w[0]);let _=_i({post:v,profile:t,account:i,...await this._loadMedia(v)}),m=p?new Date(Math.max(g,n)).toISOString():f;return await o.schedule(_,m,{id:a,ref:v.id}),await this.writePublication(v.id,t.id,{jobId:a,dueAt:f,error:null}),{keep:a,change:"enqueued"}}catch(v){return await this.writePublication(e.id,t.id,{error:Kt(v)}),this._notify("error","Could not schedule the post",`${e.title} on @${t.handle}: ${Kt(v)}`),{change:"failed"}}},async syncInstagram(e=null,{limit:t=200}={}){let s=this._requireInstagram(),r=e?[this._connectedProfile(e)]:ge().filter(i=>this.connection(i)==="connected").map(i=>this._connectedProfile(i.id)),n=0,o=0;for(let{profile:i,accountId:a}of r){let c=Je(),d,p=0;do{let g=await s.media(a,{limit:Math.min(t-p,50),...d?{after:d}:{}});for(let f of g.data){let y=Od(f,i),v=Cd(c,f);if(!v){c=[...c,await this.savePost(Pt(y))],n++;continue}o++;let w=y.publications?.[i.id];w&&!Object.values(v.publications).some(_=>_.mediaId===f.id)&&await this.writePublication(v.id,i.id,w)}p+=g.data.length,d=g.after??void 0}while(d&&p<t)}return{created:n,matched:o}},syncRecent({force:e=!1,limit:t=50}={}){if(this._syncing)return this._syncing;let s=Date.now(),r=this.available()?this.scopedProfiles().filter(o=>this.connection(o)==="connected"&&(e||!(s-Date.parse(this.instagramSyncedAt[o.id]||"")<ty))):[];if(!r.length)return Promise.resolve({created:0,matched:0});this.syncingInstagram=!0;let n=async()=>{let o=0,i=0;try{for(let a of r){let c=await this.syncInstagram(a.id,{limit:t});o+=c.created,i+=c.matched,this.instagramSyncedAt={...this.instagramSyncedAt,[a.id]:new Date().toISOString()}}}finally{this.syncingInstagram=!1,this._syncing=null,this._commentsInbox?.invalidate()}return{created:o,matched:i}};return this._syncing=n(),this._syncing},async pullInsights({profileIds:e}={}){let t=this._requireInstagram(),s=Date.now(),r=new Date(s).toISOString(),n=e?.length?new Set(e):null,o=ge().filter(c=>(!n||n.has(c.id))&&this.connection(c)==="connected"),i=[],a=0;for(let c of o){let d=c.instagramAccountId;try{let p=await rr(c.id),g=Date.parse(p.pulledAt||""),f=new Date(Math.max(Number.isFinite(g)?g-Ii:0,s-Zb)),y=await t.insights(d,{since:f});await Ld(c.id,Md(y),r),await this._recordProfile(c.id,t.account(d),{insightsPulledAt:r},c),a++}catch(p){i.push(p),console.warn(`[social] pulling insights for @${c.handle} failed:`,Kt(p))}}if(!a&&i.length)throw i[0];return a&&(this.insightsPulledAt=r),{posts:0,profiles:a}},async _autoPullInsights(){let e=Date.now(),t=Date.parse(this.insightsPulledAt||"");if(Number.isFinite(t)&&e-t<zd||e-this._autoPullAt<zd||!this.hasConnectedProfiles())return null;this._autoPullAt=e;try{return await this.pullInsights()}catch(s){return console.warn("[social] pulling Instagram insights failed:",Kt(s)),null}},_commentTarget(e,t){let s=Je().find(n=>n.id===e)?.publications[t]?.mediaId,r=ge().find(n=>n.id===t)?.instagramAccountId;return s&&r?{mediaId:s,accountId:r}:null},comments(e,t){let s=this._commentTarget(e,t);if(!s)return null;let r=this._commentResources.get(s.mediaId);if(r)return r;let n=ve(async()=>{let o=this._requireInstagram(),i=[],a;do{let c=await o.comments(s.mediaId,a?{after:a}:{},s.accountId);i.push(...c.data),a=c.after??void 0}while(a&&i.length<ry);return i},{name:`social:comments:${s.mediaId}`,ready:!1,eager:!1});return this._commentResources.set(s.mediaId,n),n},async replyComment(e,t,s,r){throw new Error(nr)},async createComment(e,t,s){throw new Error(nr)},async hideComment(e,t,s,r=!0){throw new Error(nr)},async deleteComment(e,t,s){throw new Error(nr)},async setCommentsEnabled(e,t,s){throw new Error(nr)},async replyPrivately(e,t,s,r){let n=this._requireInstagram(),o=this._commentTarget(e,t);if(!o)throw new Error("This post is not published on that account.");let i=await n.sendMessage(o.accountId,{comment_id:s},r);return this.privateReplies={...this.privateReplies,[s]:new Date().toISOString()},this._commentsInbox?.invalidate(),i},commentTargets(){if(!this.available())return[];let e=Date.now(),t=new Map(ge().filter(r=>this.connection(r)==="connected").map(r=>[r.id,r])),s=[];for(let r of Je())if(this.inScope(r))for(let[n,o]of Object.entries(r.publications)){let i=t.get(n),a=Date.parse(o.publishedAt||r.postedAt||"");!i||!o.mediaId||this.scope!=="all"&&n!==this.scope||Number.isFinite(a)&&e-a<=ey&&s.push({post:r,profile:i})}return s},commentsInbox(){if(this._commentsInbox)return this._commentsInbox;let e=ve(()=>this._loadCommentsInbox(),{name:"social:comments-inbox",ready:!1});return this._commentsInbox=e,e},async _loadCommentsInbox(){let e=this.commentTargets(),t={},s=[];if(await Promise.all(e.map(async({post:n,profile:o})=>{let i=this.comments(n.id,o.id);if(i){this._watchComments(i);try{t[xi(n.id,o.id)]=await i.ensure()}catch(a){s.push(a)}}})),s.length&&s.length===e.length)throw s[0];let r=_d(kd(e,t,{privateReplies:this.privateReplies}));return this.commentsUnread=r.unanswered,r},_watchComments(e){if(this._inboxWatch.has(e))return;let t={first:!0};this._inboxWatch.set(e,e.subscribe(()=>{t.first?t.first=!1:this._commentsInbox?.invalidate()}))},async refreshCommentsInbox(){let e=this.commentsInbox();return await Promise.allSettled(this.commentTargets().map(({post:t,profile:s})=>this.comments(t.id,s.id)?.refresh())),e.refresh()},async checkComments(e,t){this._requireInstagram();let s=this._commentTarget(e,t),r=this.comments(e,t);if(!s||!r)return[];let n=await r.refresh(),o=this.commentsSeen[s.mediaId]||null,i=Si(n,o),a=iy(n);if(a&&a!==o&&(this.commentsSeen={...this.commentsSeen,[s.mediaId]:a}),o&&i.length){let c=Je().find(d=>d.id===e)?.title||"A post";this._notify("info",i.length===1?"1 new comment":`${i.length} new comments`,c)}return i},_notify(e,t,s){q.notify({title:t,body:s,kind:e==="warn"?"warning":e})}};var Yt=e=>Date.parse(String(e||"").replace(/([+-]\d{2})(\d{2})$/,"$1:$2")),$s=e=>[...e?.messages?.data??[]].sort((t,s)=>(Yt(t.created_time)||0)-(Yt(s.created_time)||0)),Ti=(e,t)=>!!e.from?.id&&e.from?.id!==t,Ei=(e,t,s=Date.now())=>{let r=Number.NEGATIVE_INFINITY;for(let o of e)Ti(o,t)&&(r=Math.max(r,Yt(o.created_time)||Number.NEGATIVE_INFINITY));if(!Number.isFinite(r))return{open:!1,closesAt:null};let n=r+864e5;return{open:s<n,closesAt:new Date(n).toISOString()}};var Wd=e=>{if(!e)return"";if(e.message)return e.message;let t=e.attachments?.data[0];return t?t.video_data?"Video":t.image_data?"Photo":"Attachment":""};var ay=(e,t,s="")=>{let r=s.replace(/^@+/,"").toLowerCase(),n=i=>!!i?.id&&i?.id!==t&&(!r||String(i?.username||"").toLowerCase()!==r),o=(e?.participants?.data??[]).find(n)??$s(e).map(i=>i.from).find(n);return{id:o?.id??"",username:o?.username??""}},ly=(e,t,s="")=>{let r=s.replace(/^@+/,"").toLowerCase();return(r?e?.participants?.data.find(o=>String(o.username||"").toLowerCase()===r):void 0)?.id||t},or=e=>Yt(e.updated_time)||Yt($s(e).at(-1)?.created_time)||0,Hd=e=>[...e].sort((t,s)=>or(s)-or(t));var Kd=({profile:e,accountId:t,conversation:s,done:r,now:n=Date.now()})=>{let o=ly(s,t,e.handle),i=$s(s),a=i.at(-1)??null;return{profileId:e.id,profile:e,selfId:o,conversation:s,other:ay(s,o,e.handle),last:a,inbound:!!(a&&Ti(a,o)),window:Ei(i,o,n),done:r}},Di=(e,t)=>{let s=new Set(t),r=e.map(n=>n.done===s.has(n.conversation.id)?n:{...n,done:s.has(n.conversation.id)});return{items:r,open:r.filter(n=>!n.done).length}},Yd=(e,t,s)=>{let r=s?Yt(s):Number.NEGATIVE_INFINITY;return e.filter(n=>Ti(n,t)&&Yt(n.created_time)>r)};var Gd=50,cy="id,updated_time,participants,messages.limit(10){id,created_time,from,to,message,attachments}",dy="The reply window closed 24 hours after their last message. Instagram lets you answer once they write again.",uy=e=>e instanceof Error?e.message:String(e),Qd=(e,t)=>`${e}:${t}`,Jd={props:{messagesDone:[],messagesSeen:{},messagesOpen:0},sync:{messagesDone:{to:"local",key:"social_messages_done"},messagesSeen:{to:"local",key:"social_messages_seen"}},_conversationResources:new Map,_threadResources:new Map,_inbox:null,_inboxKey:"",async connected(){this.$own([()=>{for(let e of[...this._conversationResources.values(),...this._threadResources.values()])e.dispose();this._inbox?.dispose()},this.$state.subscribe("scope",()=>this._watchInbox()),this.$state.subscribe("profiles",()=>this._watchInbox()),this.$state.subscribe("instagramAccounts",()=>this._watchInbox())])},_watchInbox(){let e=this.messagingProfiles().map(t=>`${t.id}:${t.instagramAccountId}`).join(",");e!==this._inboxKey&&(this._inboxKey=e,this._inbox?.invalidate())},messagesAvailable(e){return!e?.instagramAccountId||this.connection(e)!=="connected"?!1:this._instagram?.canMessage(e.instagramAccountId)??!1},messagingProfiles(){return this.available()?this.scopedProfiles().filter(e=>this.messagesAvailable(e)):[]},conversations(e){let t=this._conversationResources.get(e);if(t)return t;let s=ve(async()=>{let r=this._requireInstagram(),{accountId:n}=this._connectedProfile(e),o=[],i;do{let a=await r.messages(n,{fields:cy,...i?{after:i}:{}});o.push(...a.data),i=a.after??void 0}while(i&&o.length<Gd);return Hd(o.slice(0,Gd))},{name:`social:conversations:${e}`,ready:!1});return this._conversationResources.set(e,s),s},conversation(e,t){let s=Qd(e,t),r=this._threadResources.get(s);if(r)return r;let n=ve(async()=>{let o=this._requireInstagram(),{accountId:i}=this._connectedProfile(e);return await o.conversation(i,t)},{name:`social:conversation:${s}`,ready:!1});return this._threadResources.set(s,n),n},messagesInbox(){if(this._inbox)return this._inbox;let e=ve(async()=>{let t=Date.now(),s=[],r=[];for(let o of this.messagingProfiles())try{let i=await this.conversations(o.id).refresh(),a=String(o.instagramAccountId);for(let c of i)s.push(Kd({profile:o,accountId:a,conversation:c,done:!1,now:t}))}catch(i){r.push({profileId:o.id,handle:o.handle,message:uy(i)})}s.sort((o,i)=>or(i.conversation)-or(o.conversation));let n=Di(s,this.messagesDone);return this.messagesOpen=n.open,{...n,errors:r}},{name:"social:messages",ready:!1});return this._inbox=e,e},async refreshMessages(){for(let e of this._threadResources.values())e.invalidate();await this.messagesInbox().refresh()},async sendMessage(e,t,s){let r=this._requireInstagram(),n=s.trim();if(!n)throw new Error("Write a message to send.");let{accountId:o}=this._connectedProfile(e),i=this._inbox?.peek()?.items.find(d=>d.profileId===e&&d.other.id===t)??null,a=i?this._threadResources.get(Qd(e,i.conversation.id))?.peek():void 0;if(i&&!Ei($s(a??i.conversation),i.selfId).open)throw new Error(dy);let c=await r.sendMessage(o,t,n);return i&&await this.conversation(e,i.conversation.id).refresh(),await this.messagesInbox().refresh(),c},markConversationDone(e){this.messagesDone.includes(e)||(this.messagesDone=[...this.messagesDone,e]),this._applyDone()},reopenConversation(e){this.messagesDone=this.messagesDone.filter(t=>t!==e),this._applyDone()},_applyDone(){let e=this._inbox,t=e?.peek();if(!e||!t)return;let s=Di(t.items,this.messagesDone);this.messagesOpen=s.open,e.mutate(()=>({...t,...s}))},async checkMessages(){if(!this.available())return[];await this.refreshMessages();let e=this.messagesInbox().peek();if(!e)return[];let t=!Object.keys(this.messagesSeen).length,s={...this.messagesSeen},r=[],n=[];for(let o of e.items){let i=o.conversation.id,a=Yd($s(o.conversation),o.selfId,s[i]),c=a.at(-1);if(c?.created_time&&(s[i]=c.created_time,!t)){for(let d of a)r.push({handle:o.other.username,message:d});o.done&&n.push(i)}}if(Object.keys(s).some(o=>s[o]!==this.messagesSeen[o])&&(this.messagesSeen=s),n.length&&(this.messagesDone=this.messagesDone.filter(o=>!n.includes(o)),this._applyDone()),r.length){let o=[...new Set(r.map(c=>c.handle).filter(Boolean))],i=r[r.length-1],a=o.length===1?`@${o[0]}: ${Wd(i.message)}`:`From ${o.map(c=>`@${c}`).join(", ")}`;this._notify("info",r.length===1?"1 new message":`${r.length} new messages`,a)}return r.map(o=>o.message)}};var Xd="file:///media/_social/";var py=nt({name:"social",mixins:[qd,Jd],props:{posts:[],profiles:[],experiments:[],scope:"all",savedReplies:[]},sync:{scope:{to:"local",key:"social_scope"}},async connected(){this.$own([Te.on(()=>this.refresh()),fe(Pe,()=>this.refresh()),this.$state.subscribe("profiles",()=>{this.profiles.length&&!this.scopeProfile()&&(this.scope="all")})])},setScope(e){return this.scope=e!=="all"&&this.profiles.some(t=>t.id===e)?e:"all",this.scope},scopeProfile(){return this.scope==="all"?null:this.profiles.find(e=>e.id===this.scope)??null},inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},scopedPosts(){return this.posts.filter(e=>this.inScope(e))},scopedProfiles(){let e=this.scopeProfile();return e?[e]:this.profiles},scopedExperiments(){if(this.scope==="all")return this.experiments;let e=new Set(this.scopedPosts().map(t=>t.experimentId).filter(Boolean));return this.experiments.filter(t=>e.has(t.id))},async saveReply({id:e,title:t,text:s}){let r=await this.getSettings(),n={id:e||`reply_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,title:t,text:s},i=r.savedReplies.some(a=>a.id===n.id)?r.savedReplies.map(a=>a.id===n.id?n:a):[...r.savedReplies,n];return await this.saveSettings({...r,savedReplies:i}),this.savedReplies=i,n},async removeReply(e){let t=await this.getSettings(),s=t.savedReplies.filter(r=>r.id!==e);await this.saveSettings({...t,savedReplies:s}),this.savedReplies=s},async refresh(){if(!(await ce()).ready)return this.posts;await ln(),this.posts=Je(),this.profiles=ge(),this.experiments=vi();let e=await this.getSettings();return this.savedReplies=e.savedReplies,this.posts},listPosts(){return Je()},listProfiles(){return ge()},listExperiments(){return vi()},getPost(e){return Ve(e)},getProfile(e){return lt(e)},getExperiment(e){return pd(e)},newPost(e){return Pt(e)},newProfile(e){return qt(e)},newExperiment(e){return mn(e)},async savePost(e){let t=await Ot(e);return await this.refresh(),t},async saveProfile(e){let t=await Ct(e);return await this.refresh(),t},async saveExperiment(e){let t=await pn(e);return await this.refresh(),t},async deletePost(e){await ad(e),await this.refresh()},async deleteProfile(e){await un(e),await this.refresh()},async deleteExperiment(e){await md(e),await this.refresh()},setPostStatus(e,t){return Mt(e,t)},async logFollowerCount(e,t){let s=await id(e,t);return await this.refresh(),s},getActiveProfile(){return dn()},findPostByCarousel(e){return hd(e)},postsAbout(e){return Je().filter(t=>t.about.includes(e))},captionForPlatform(e,t){return cd(e,t)},slideCaption(e,t){return dd(e,t)},migrateProfilesToAccounts(){return ld()},platforms(){return ct},platform(e){return ne(e)},statusList(){return dt},status(e){return Ht(e)},verdicts(){return bi},verdictMeta(e){return ud(e)},latestSnapshot(e){return K(e)},engagementRate(e){return Xe(e)},metricsDue(e,t){return Be(e,t)},contentKind(e){return tr(e)},buildCuts(e){return sr(e,Oe())},experimentSummary(e,t){return bd(e,t)},kpis(e){return fn(e,Oe())},compactNumber(e){return se(e)},formatER(e){return vt(e)},objectiveMetric(e){return Wt(e)},getSettings(){return zr()},async saveSettings(e){return Fr(e)},resolveCta(e,t){return Ql(e,t)},defaultSettings(){return Gl},defaultElementToggles(){return Yl},createTrialVariants(){return Promise.resolve(null)},async fetchPostStats(e,t){return{}},async importerAvailable(e){return!1},socialRoot(){return Xd}}),A=py;var Mi=864e5,my=36e5,hy="2024-01-01",fy="16:00",gy=500,Pi=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],tu=e=>{let[t,s,r]=e.split("-").map(Number);return Math.round(Date.UTC(t,s-1,r)/Mi)},Zd=e=>new Date(e*Mi).toISOString().slice(0,10),eu=e=>new Date(e*Mi).getUTCDay(),by=(e,t)=>new Date(Date.UTC(e,t+1,0)).getUTCDate(),yy=e=>e.tz||Intl.DateTimeFormat().resolvedOptions().timeZone,Oi=e=>/^\d{1,2}:\d{2}$/.test(e.time||"")?e.time:fy,Ci=e=>{let t=Number(e.weekday);return Number.isInteger(t)&&t>=0&&t<=6?t:5},wy=(e,t)=>{if(eu(t)!==Ci(e))return!1;if(e.every!=="2-weeks")return!0;let s=tu(e.anchor||hy),r=s+(Ci(e)-eu(s)+7)%7;return t>=r&&(t-r)%14===0},vy=(e,t,s)=>{let r=by(t,s);if(e.day==="last")return r;let n=Number(e.day);return Math.min(Number.isInteger(n)&&n>=1?n:1,r)},ir=(e,t)=>{if(!e||e.every==="after-event")return null;let s=Date.parse(t),r=yy(e),n=Oi(e),o=tu(bt(new Date(s).toISOString(),r).date);if(e.every==="month"){let[i,a]=Zd(o).split("-").map(Number);for(let c=0;c<14;c++){let d=i+Math.floor((a-1+c)/12),p=(a-1+c)%12,g=`${d}-${String(p+1).padStart(2,"0")}-${String(vy(e,d,p)).padStart(2,"0")}`,f=it(g,n,r);if(f&&Date.parse(f)>s)return f}return null}for(let i=o-1;i<=o+15;i++){if(!wy(e,i))continue;let a=it(Zd(i),n,r);if(a&&Date.parse(a)>s)return a}return null},Ri=(e,t,s)=>{let r=Date.parse(s),n=[],o=ir(e,new Date(Date.parse(t)-1).toISOString());for(;o&&Date.parse(o)<r&&n.length<gy;)n.push(o),o=ir(e,o);return n},su=(e,t)=>new Date(Date.parse(e)-(Number(t)||0)*my).toISOString(),xy=e=>{let t=e%100;return t>=11&&t<=13?`${e}th`:`${e}${["th","st","nd","rd"][e%10]||"th"}`},ru=e=>{if(!e)return"";if(e.every==="after-event")return"After each event";if(e.every==="month")return e.day==="last"?"Monthly on the last day":`Monthly on the ${xy(Number(e.day)||1)}`;let t=Pi[Ci(e)];return e.every==="2-weeks"?`Every other ${t} ${Oi(e)}`:`Every ${t} ${Oi(e)}`},nu=(e,t)=>bt(e,t||Intl.DateTimeFormat().resolvedOptions().timeZone).date;var ou={complete:{from:["listed"],to:"filled"},incomplete:{from:["filled"],to:"listed"},start:{from:["listed","filled"],to:"rendering"},defer:{from:["rendering"],to:"listed"},render:{from:["rendering"],to:"rendered"},auto:{from:["rendering"],to:"approved"},approve:{from:["rendered"],to:"approved"},unapprove:{from:["approved"],to:"rendered"},publish:{from:["approved"],to:"published"},skip:{from:["listed","filled"],to:"skipped"},fail:{from:["rendering"],to:"failed"},retry:{from:["failed"],to:"rendering"},refill:{from:["rendered","approved"],to:"rendering"}},iu=["listed","filled","rendering","rendered","approved","published","skipped","failed"],au=(e,t)=>!!ou[t]?.from.includes(e),qe=(e,t,s={})=>{let r=ou[t];if(!r)throw new Error(`unknown edition event "${t}"`);if(!r.from.includes(e.status))throw new Error(`an edition that is ${e.status} cannot ${t}`);return{...e,...s,status:r.to,updatedAt:s.updatedAt||new Date().toISOString()}},Gt=(e,t={})=>({at:e,ideaId:t.ideaId??null,inputs:t.inputs??{},projects:[],renders:{},postId:null,status:"listed",startedAt:null,notifiedAt:null,error:null,updatedAt:t.updatedAt||new Date().toISOString()}),yn=e=>e!=="published"&&e!=="skipped",lu=e=>e.status==="rendered"||e.status==="failed"||e.status==="listed"&&!!e.notifiedAt,cu={listed:{label:"Listed",variant:"default"},filled:{label:"Ready",variant:"info"},rendering:{label:"Rendering",variant:"info"},rendered:{label:"To review",variant:"warning"},approved:{label:"Approved",variant:"success"},published:{label:"Published",variant:"success"},skipped:{label:"Skipped",variant:"default"},failed:{label:"Failed",variant:"danger"}};var wn="series",du="series",$y=["week","2-weeks","month","after-event"],ks=new Map,uu=e=>`series://${e}`,ky=()=>`ser_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,_y=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48),ji=e=>!!e&&typeof e=="object"&&!Array.isArray(e),vn=(e,t)=>e===""||e==null||!Number.isFinite(Number(e))?t:Number(e),Sy=e=>{let t=ji(e)?e:{};return{every:$y.includes(String(t.every))?t.every:"week",weekday:Math.min(6,Math.max(0,Math.trunc(vn(t.weekday,5)))),day:t.day==="last"?"last":Math.min(31,Math.max(1,Math.trunc(vn(t.day,1)))),time:/^\d{1,2}:\d{2}$/.test(String(t.time||""))?String(t.time):"16:00",tz:String(t.tz||"")||Intl.DateTimeFormat().resolvedOptions().timeZone,anchor:/^\d{4}-\d{2}-\d{2}$/.test(String(t.anchor||""))?String(t.anchor):""}},be=e=>typeof e=="string"&&e?e:null,ar=e=>ji(e)?e:{},Ay=e=>iu.includes(e),Iy=e=>{let t=ar(e),s=Gt(new Date(String(t.at)).toISOString(),{updatedAt:be(t.updatedAt)||void 0}),r=Array.isArray(t.projects)?t.projects.map(ar).filter(n=>be(n.slug)):[];return{...s,ideaId:be(t.ideaId),inputs:ar(t.inputs),projects:r.map(n=>({output:String(n.output||""),slug:String(n.slug)})),renders:ar(t.renders),postId:be(t.postId),status:Ay(t.status)?t.status:"listed",startedAt:be(t.startedAt),notifiedAt:be(t.notifiedAt),error:be(t.error)}},Ty=e=>[...e].sort((t,s)=>Date.parse(t.at)-Date.parse(s.at)),Rt=(e,t)=>({id:String(e.id||""),type:du,title:be(e.title)||"Untitled series",accountId:be(e.accountId),templateId:be(e.templateId),kind:be(e.kind),sourceId:be(e.sourceId)||"list",sourceOptions:ar(e.sourceOptions),cadence:Sy(e.cadence),mode:e.mode==="auto"?"auto":"review",leadTimeHours:vn(e.leadTimeHours,20),enabled:e.enabled!==!1,minItems:Math.max(0,Math.trunc(vn(e.minItems,0))),nextAt:be(e.nextAt),lastAt:be(e.lastAt),editions:Ty(Array.isArray(e.editions)?e.editions.filter(s=>ji(s)&&!Number.isNaN(Date.parse(String(s.at)))).map(Iy):[]),createdAt:be(e.createdAt),updatedAt:be(e.updatedAt),body:String(e.body||""),slug:t||be(e.slug)||""}),Li=e=>{let{slug:t,...s}=Rt(e);return s},zi=async()=>{ks.clear();for(let e of await yt(wn)){if(e.kind!=="file"||!e.name.endsWith(".md"))continue;let t=await re(`${wn}/${e.name}`);if(t===null)continue;let s=Ae(t);s.type===du&&ks.set(`${wn}/${e.name.replace(/\.md$/,"")}`,s)}},lr=()=>{let e=[...ks.entries()].map(([t,s])=>Rt(s,t));return e.sort((t,s)=>t.title.localeCompare(s.title)),e},xn=e=>[...ks.entries()].find(([,t])=>t.id===e)?.[0]??null,cr=async e=>{let t=xn(e);if(!t)return null;let s=await re(`${t}.md`);return s===null?null:Rt(Ae(s),t)},Ey=async(e,t)=>{let s=`${wn}/${_y(e)||t.replace(/_/g,"-")}`,r=s,n=2;for(;await re(`${r}.md`);)r=`${s}-${n++}`;return r},pu=(e={})=>Rt({minItems:3,...e,id:e.id||ky()}),Ni=(e,t)=>ks.set(e,t),Dy=e=>ks.delete(e),mu=async e=>{if(!e?.id)throw new Error("series id required");let t=xn(e.id),s=new Date().toISOString();if(t){let o=Ue(`${t}.md`),i=await we.snapshot([o],`Edit ${e.title}`,async()=>{let a=Li(e);return await Ie(`${t}.md`,je(a)),a});return Ni(t,i),Rt(i,t)}let r=await Ey(e.title,e.id),n={...Li(e),createdAt:e.createdAt||s,updatedAt:s};return await Ie(`${r}.md`,je(n)),Ni(r,n),Rt(n,r)},We=async(e,t,s)=>{let r=xn(e);if(!r)throw new Error(`unknown series "${e}"`);let n=Ue(`${r}.md`),o=await we.snapshot([n],t,async()=>{let i=await re(`${r}.md`),a=Rt(i===null?{}:Ae(i),r),c=Li(await s(a));return await Ie(`${r}.md`,je(c)),c});return Ni(r,o),Rt(o,r)},hu=async e=>{let t=xn(e);t&&(await we.snapshot([Ue(`${t}.md`)],"Delete series",()=>ds(`${t}.md`)),Dy(t))};var Fi=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());var Ze=e=>e.id||e.key||"",$n=e=>e.defaultValue!==void 0?e.defaultValue:e.default;var My=e=>e.media?"media-uri":e.type==="longtext"?"textarea":e.type==="list"?"array":e.type==="boolean"?"checkbox":e.type||"text",Py=e=>e.map(t=>typeof t=="string"?t:{value:t.value,label:t.label??t.value}),fu=(e,t)=>{let s=Ze(e),r={name:s,label:e.label||Fi(s),type:My(e),required:!!e.required};if(e.placeholder&&(r.placeholder=e.placeholder),e.help&&(r.help=e.help),e.options&&(r.options=Py(e.options)),$n(e)!==void 0&&(r.defaultValue=$n(e)),e.min!==void 0&&(r.min=e.min),e.step!==void 0&&(r.step=e.step),e.media&&(r.accept=e.media),e.type!=="list")return e.max!==void 0&&(r.max=e.max),r;r.itemFields=(e.itemSchema??[]).filter(i=>Ze(i)).map(i=>fu(i,t)),r.addLabel=t.addLabel??"Add",r.emptyLabel=t.emptyLabel??"No items yet. Click Add to begin.";let n=e.dataImporter,o=t.onImportClick;return n!==void 0&&n.length>0&&o!==void 0&&(r.actions=[{label:"Import",icon:"import",title:`Import data from ${n}`,onClick:()=>o(n)}]),r},kn=(e=[],t={})=>e.filter(s=>Ze(s)).map(s=>fu(s,t));var _n=e=>String(e).replace(/\[(\d+)\]/g,".$1").split(".").filter(t=>t!=="").map(t=>/^\d+$/.test(t)?Number(t):t),Ui=(e,t)=>{let s=e;for(let r of _n(t)){if(s==null||typeof s!="object")return;s=s[r]}return s},gu=(e,t,s)=>{let r=_n(t);if(!r.length)return e;let n=e;for(let o=0;o<r.length-1;o++){let i=r[o],a=n[i];(a==null||typeof a!="object")&&(n[i]=typeof r[o+1]=="number"?[]:{}),n=n[i]}return n[r[r.length-1]]=s,e};var An=e=>_n(e).join("."),_s=new Map,bu={text:["lc-input"],number:["lc-input"],date:["lc-input"],"datetime-local":["lc-input"],time:["lc-input"],password:["lc-input"],tel:["lc-input"],email:["lc-input"],url:["lc-input"],color:["lc-color-picker"],"week-hours":["lc-week-hours"],textarea:["lc-textarea"],json:["lc-textarea"],select:["lc-select"],"multi-select":["lc-select"],checkbox:["lc-checkbox"],switch:["lc-checkbox"],file:["lc-file-upload"],files:["lc-file-upload"],object:["lc-accordion"],array:["lc-button"]},Ee=(e,t)=>{_s.set(e,t)},yu=e=>_s.get(e);var wu=e=>{let t=new Set,s=r=>{let n=r.cmsType||r.type,o=bu[n]??(_s.has(n)?[]:bu.text);for(let i of o)t.add(i);if(r.type==="object")for(let i of r.fields||[])s(i);if(r.type==="array"){r.itemField&&s(r.itemField);for(let i of r.itemFields||[])s(i)}};for(let r of e)s(r);return t},Sn=(e,t,s=()=>{},r=l)=>(_s.get(e.cmsType||e.type)||_s.get("text"))(e,t,s,r),He=e=>{let t=e.detail;if(t&&typeof t=="object"){if("checked"in t)return t.checked;if("value"in t)return t.value}let s=e.target;return s?.type==="checkbox"?!!s.checked:s?.value},Bi=e=>Array.isArray(e)?e.map(t=>({value:typeof t=="object"?t.value:t,label:typeof t=="object"?t.label:t,...typeof t=="object"&&typeof t.leading=="string"?{leading:t.leading}:{}})):[],Ly=(e,t="")=>((s,r,n,o)=>o`
    <lc-input
      @input=${i=>n(He(i))}
      @change=${i=>n(He(i))}
      type=${e}
      name=${s.name}
      label=${s.label}
      value=${r??""}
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
  `);for(let[e,t]of[["text",""],["number",""],["date",""],["datetime-local",""],["time",""],["password",""],["tel",""],["email","email@example.com"],["url","https://"]])Ee(e,Ly(e,t));Ee("color",(e,t,s,r)=>r`
  <lc-color-picker
    @input=${n=>s(He(n))}
    @change=${n=>s(He(n))}
    name=${e.name}
    value=${typeof t=="string"?t:""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    ?alpha=${!!e.alpha}
    ?allow-clear=${!e.required}
    .swatches=${Bi(e.options).map(n=>String(n.value))}
  ></lc-color-picker>
`);Ee("week-hours",(e,t,s,r)=>r`
  <lc-week-hours
    @change=${n=>s(He(n))}
    name=${e.name}
    label=${e.label}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
  ></lc-week-hours>
`);Ee("textarea",(e,t,s,r)=>r`
  <lc-textarea
    @input=${n=>s(He(n))}
    @change=${n=>s(He(n))}
    name=${e.name}
    label=${e.label}
    value=${t||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    ?readonly=${e.readonly}
    placeholder=${e.placeholder||""}
    rows=${e.rows||3}
  ></lc-textarea>
`);Ee("select",(e,t,s,r)=>r`
  <lc-select
    @change=${n=>s(He(n))}
    name=${e.name}
    label=${e.label}
    ?searchable=${!!e.searchable}
    ?required=${e.required}
    ?disabled=${e.disabled}
    value=${t||""}
    placeholder=${e.placeholder||U("lc-select","placeholder")}
    .options=${Bi(e.options)}
  ></lc-select>
`);Ee("multi-select",(e,t,s,r)=>r`
  <lc-select
    @change=${n=>s(He(n))}
    name=${e.name}
    label=${e.label}
    multiple
    searchable
    .max=${Number(e.max)||0}
    placeholder=${e.placeholder||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .value=${Array.isArray(t)?t:[]}
    .options=${Bi(e.options)}
  ></lc-select>
`);var vu=((e,t,s,r)=>r`
  <lc-checkbox
    @change=${n=>s(He(n))}
    name=${e.name}
    ?checked=${t===!0}
    ?disabled=${e.disabled}
    label=${e.checkboxLabel??`Enable ${e.label}`}
  ></lc-checkbox>
`);Ee("checkbox",vu);Ee("switch",vu);Ee("file",(e,t,s,r)=>r`
  <lc-file-upload
    @change=${n=>s(n.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${t??null}
  ></lc-file-upload>
`);Ee("files",(e,t,s,r)=>r`
  <lc-file-upload
    @change=${n=>s(n.detail?.value)}
    name=${e.name}
    accept=${e.accept||""}
    multiple
    ?required=${e.required}
    ?disabled=${e.disabled}
    .maxSize=${e.maxSize??null}
    .value=${Array.isArray(t)?t:t==null?[]:[t]}
  ></lc-file-upload>
`);Ee("json",(e,t,s,r)=>r`
  <lc-textarea
    @input=${n=>s(He(n))}
    @change=${n=>s(He(n))}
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
`);var Vi=(e,t,s,r,n)=>{let o=e.errors??{},i=o[An(t.name)],a={...t,errors:o};return i?n`
    <div class="form-field has-error">
      ${Sn(a,s,r,n)}
      <span class="form-error" role="alert">${i}</span>
    </div>
  `:Sn(a,s,r,n)};Ee("object",(e,t,s,r)=>{let n=(e.fields||[]).map(o=>Vi(e,{...o,name:`${e.name}.${o.name}`},Ui(t,o.name),i=>s({...t&&typeof t=="object"?t:{},[o.name]:i}),r));return e.collapsible?r`
      <lc-accordion variant="bordered" class="lc-form-group-accordion">
        <div slot="title">${e.label||e.name}</div>
        <div class="lc-form-group-body">${n}</div>
      </lc-accordion>
    `:r`
    <fieldset class="lc-form-group">
      ${e.label?r`<legend>${e.label}</legend>`:""}
      ${n}
    </fieldset>
  `});Ee("array",(e,t,s,r)=>{let n=Array.isArray(t)?t:[],o=e.itemFields||[],i=!o.length&&e.itemField?e.itemField:null,a=()=>i?i.defaultValue??null:Object.fromEntries(o.map(f=>[f.name,f.defaultValue??null])),c=(f,y)=>s(n.map((v,w)=>w===f?y:v)),d=(f,y)=>{let v=f+y;if(v<0||v>=n.length)return;let w=[...n];[w[f],w[v]]=[w[v],w[f]],s(w)},p=e.max!=null&&n.length>=Number(e.max),g=e.emptyLabel??U("lc-field","nothingYet");return r`
    <fieldset class="lc-form-list">
      ${e.label?r`<legend>${e.label}</legend>`:""}
      ${n.length===0&&g?r`<p class="lc-form-list-empty">${g}</p>`:""}
      ${n.map((f,y)=>r`
        <div class="lc-form-list-item">
          <div class="lc-form-list-fields">
            ${i?Vi(e,{...i,name:`${e.name}[${y}]`,label:i.label||""},f,v=>s(n.map((w,_)=>_===y?v:w)),r):o.map(v=>Vi(e,{...v,name:`${e.name}[${y}].${v.name}`},Ui(f,v.name),w=>c(y,{...f&&typeof f=="object"?f:{},[v.name]:w}),r))}
          </div>
          <div class="lc-form-list-actions">
            <lc-button size="xs" ghost icon="chevron-up" ?disabled=${y===0}
              @click=${()=>d(y,-1)}></lc-button>
            <lc-button size="xs" ghost icon="chevron-down" ?disabled=${y===n.length-1}
              @click=${()=>d(y,1)}></lc-button>
            <lc-button size="xs" ghost icon="x"
              @click=${()=>s(n.filter((v,w)=>w!==y))}></lc-button>
          </div>
        </div>
      `)}
      <div class="lc-form-list-add">
        <lc-button size="sm" ?disabled=${p||e.disabled}
          @click=${()=>s([...n,a()])}>${e.addLabel||`Add ${e.label||e.name}`}</lc-button>
        ${(e.actions||[]).map(f=>r`
          <lc-button size="sm" ghost icon=${f.icon||P} title=${f.title||f.label}
            ?disabled=${e.disabled}
            @click=${()=>f.onClick?.(n)}>${f.label}</lc-button>
        `)}
      </div>
    </fieldset>
  `});var Ny=new Set(_s.keys()),xu=e=>Ny.has(e.cmsType||e.type);Ee("media-uri",(e,t,s,r)=>r`
  <library-uri-field
    name=${e.name}
    .value=${t??""}
    accept=${e.accept||""}
    placeholder=${e.placeholder||""}
    @change=${n=>s(n.detail?.value)}
  ></library-uri-field>
`);var $u=(e,t,s,r={})=>l`
  <lc-form
    layout="stacked"
    .fields=${kn(e,r)}
    .data=${t||{}}
    @field-change=${n=>s(n.detail.name,n.detail.value)}
  ></lc-form>
`;var jy=["coverTitle","title"],ku=e=>e.creates?e.variables.find(t=>t.type==="list"&&Ze(t))??null:null,zy=()=>W.templateKinds().filter(e=>ku(e)),_u=e=>e.kind?W.templateKind(e.kind):null,In=e=>{let t=_u(e);return t?ku(t):null},Su=(e,t)=>{let s=e?t.inputs[Ze(e)]:null;return Array.isArray(s)?s:[]},Au=(e,t)=>{let s=e?.itemSchema?.map(Ze).find(Boolean);return s?String(t?.[s]??"").trim()!=="":t!=null&&Object.values(t).some(r=>String(r??"").trim()!=="")},Fy=(e,t)=>{let s=In(e);return Su(s,t).filter(r=>Au(s,r)).length},Uy=e=>String(In(e)?.label||"entries").toLowerCase(),Vy={id:"list",label:"A list per edition",description:"Type in each edition's title and its entries: places, tips, picks.",icon:"list-ordered",kinds:()=>zy().map(e=>e.id),fields(e){let t=In(e),s=[{key:"title",label:"Edition title",type:"text",required:!0,placeholder:"5 bars in Copacabana"}];return t?[...s,{...t,default:[],itemSchema:(t.itemSchema||[]).filter(r=>!r.advanced)}]:s},editionLabel(e,t){return String(t.inputs.title||"").trim()||e.title},async ready(e,t){let s=Math.max(1,e.minItems||0),r=Fy(e,t);return r>=s?{ok:!0}:{ok:!1,missing:`${r} of ${s} ${Uy(e)} filled`}},async inputs(e,t){let s=_u(e),r=In(e),{title:n,...o}=t.inputs,i={...o};r&&(i[Ze(r)]=Su(r,t).filter(c=>Au(r,c)));let a=s?jy.find(c=>s.variables.some(d=>Ze(d)===c)):null;return a&&String(n||"").trim()&&(i[a]=String(n).trim()),i}},Iu=Vy;var Tu=No("studio.series.sources");var Eu=36e5,By=24*Eu,qy=30*6e4,Wy=3,Hy=100*By,me=e=>new Date(e).toISOString(),Du=e=>e instanceof Error?e.message:String(e),ut=e=>console.warn("[series]",Du(e)),Ky=e=>/^\/?series\//.test(String(e?.path||"")),et=(e,t)=>e.editions.find(s=>Date.parse(s.at)===Date.parse(t))??null,Lt=(e,t,s)=>{if(!et(e,t))throw new Error(`"${e.title}" has no edition at ${t}`);return{...e,editions:e.editions.map(r=>Date.parse(r.at)===Date.parse(t)?s(r):r)}},Tn=(e,t)=>{let s=Date.parse(t);return e.editions.filter(n=>yn(n.status)&&Date.parse(n.at)>s).sort((n,o)=>Date.parse(n.at)-Date.parse(o.at))[0]?.at??ir(e.cadence,t)},Yy=e=>!!e&&(e.status==="posted"||Object.values(e.publications||{}).some(t=>!!t?.mediaId)),qi=()=>A.listPosts(),Gy=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),Qy=(e,t)=>{let s={startedAt:t,error:null};if(e.status==="rendering"){if(Date.parse(t)-Date.parse(e.startedAt||t)<qy)throw new Error("this edition is already rendering");return qe(qe(e,"fail",{error:"the last render stalled"}),"retry",s)}return qe(e,{listed:"start",filled:"start",failed:"retry",rendered:"refill",approved:"refill"}[e.status]??"start",s)},Jy=nt({name:"series",props:{series:[],busy:{},lastTickAt:""},sync:{lastTickAt:{to:"local",key:"series_tick_at"}},_list:null,_timer:0,async connected(){this._list=ve(async()=>(await zi(),lr()),{name:"series:index",ready:!1,invalidateOn:Te,filter:(t,s)=>s!==Te||Ky(t)});let e=globalThis.navigator?.webdriver===!0;e||(this._timer=window.setInterval(()=>this.tick().catch(ut),Eu)),this.$own([this._list.subscribe(t=>{this.series=t??[]}),fe(Pe,()=>this._list.refresh().catch(ut)),ui.on(()=>{this._list.refresh().then(()=>e?void 0:this.tick()).catch(ut)}),()=>clearInterval(this._timer),()=>this._list.dispose()]),(await ce()).ready&&(await this._list.ensure(),await A.$ready,e||await this.tick().catch(ut))},async refresh(){return(await ce()).ready?(await zi(),await this._list.refresh()??[]):this.series},listSeries(){return lr()},getSeries(e){return cr(e)},newSeries(e={}){return pu({...e,cadence:{tz:W.audienceTz(),...e.cadence||{}}})},async saveSeries(e){let t=e.templateId&&!e.kind?await this._kindOf(e):e.kind,s=new Date().toISOString(),r=await mu({...e,kind:t,nextAt:Tn(e,s)});return await this.refresh(),r},async deleteSeries(e){await hu(e),await this.refresh()},sources(){return[Iu,...Tu.items.value]},source(e){return this.sources().find(t=>t.id===e)??null},sourceKinds(e){return e?typeof e.kinds=="function"?e.kinds():e.kinds:[]},sourceFields(e){let t=this.source(e.sourceId)?.fields;return t?typeof t=="function"?t(e):t:[]},editionLabel(e,t){return this.source(e.sourceId)?.editionLabel(e,t)||e.title},describeCadence(e){return ru(e)},nextEdition(e,t=Date.now()){let s=Date.parse(me(t)),r=e.editions.filter(o=>yn(o.status)&&Date.parse(o.at)>s);if(r.length)return r[0];let n=ir(e.cadence,me(t));return n?Gt(n):null},async ensureUpcoming(e,t=Date.now()){let s=me(t),r=me(Date.parse(s)+Hy),n=this.source(e.sourceId),o=e.cadence.every==="after-event"?await n?.occurrences?.(e,s,r)??[]:Ri(e.cadence,s,r),i=new Set(e.editions.map(d=>Date.parse(d.at))),a=o.slice(0,Wy).map(me).filter(d=>!i.has(Date.parse(d)));if(!a.length)return e;let c=await We(e.id,"List upcoming editions",d=>{let p=new Set(d.editions.map(y=>Date.parse(y.at))),g=a.filter(y=>!p.has(Date.parse(y))).map(y=>Gt(y,n?.defaults?.(d,y)??{})),f=[...d.editions,...g].sort((y,v)=>Date.parse(y.at)-Date.parse(v.at));return{...d,editions:f,nextAt:Tn({...d,editions:f},s)}});return await this.refresh(),c},async edition(e,t){let s=await cr(e);return s?et(s,me(t)):null},async setEdition(e,t,s){let r=me(t),n={...s};delete n.status,delete n.at;let o=new Date().toISOString(),i=await this._settle(await We(e,"Edit edition",a=>Lt(a,r,c=>({...c,...n,updatedAt:o}))),r);return await this.refresh(),et(i,r)},async addEdition(e,t,s={}){let r=me(t),n=await cr(e);if(!n)throw new Error(`unknown series "${e}"`);if(et(n,r))return this.setEdition(e,r,s.inputs?{inputs:s.inputs}:{});let o=this.source(n.sourceId),i=new Date().toISOString(),a=await We(e,"Add edition",d=>{let p=Gt(r,{...o?.defaults?.(d,r)??{},...s}),g=[...d.editions,p].sort((f,y)=>Date.parse(f.at)-Date.parse(y.at));return{...d,editions:g,nextAt:Tn({...d,editions:g},i)}}),c=await this._settle(a,r);return await this.refresh(),et(c,r)},async _settle(e,t){let s=et(e,t),r=this.source(e.sourceId);if(!s||!r||s.status!=="listed"&&s.status!=="filled")return e;let{ok:n}=await r.ready(e,s),o=n&&s.status==="listed"?"complete":!n&&s.status==="filled"?"incomplete":null;return o?We(e.id,n?"Edition ready":"Edition incomplete",i=>Lt(i,t,a=>au(a.status,o)?qe(a,o):a)):e},async _kindOf(e){return e.kind?e.kind:e.templateId?(await W.templateEntries()).find(t=>t.id===e.templateId)?.kind??null:null},_notify(e,t,s,r){let n=s==="warn"?"warning":s==="error"?"error":"info";q.notify({title:e,body:t,kind:n}),console.info(`[series] ${e} (${r}): ${t}`)},async fillEdition(e,t){let s=me(t);if(this.busy[e])throw new Error(`this series is already filling the edition of ${this.busy[e]}`);this.busy={...this.busy,[e]:s};let r=!1;try{let n=new Date().toISOString(),o=await We(e,"Fill edition",E=>Lt(E,s,L=>Qy(L,n)));r=!0,await this.refresh();let i=et(o,s),a=this.source(o.sourceId);if(!a)throw new Error(`no source "${o.sourceId}" is installed`);let c=await a.ready(o,i);if(!c.ok){let E=a.editionLabel(o,i)||o.title;return o=await We(e,"Edition waits for input",L=>Lt(L,s,I=>qe(I,"defer",{startedAt:null,notifiedAt:I.notifiedAt||n}))),i.notifiedAt||this._notify(`${o.title} needs input`,`${E}: ${c.missing||"the edition is not complete"}.`,"warn",e),{ok:!1,missing:c.missing,edition:et(o,s)??void 0}}if(!o.templateId)throw new Error("the series has no template");let d=await a.inputs(o,i),p=a.editionLabel(o,i)||o.title,g=await a.caption?.(o,i,d)||p,f=i.projects;if(f.length)for(let E of f)await W.refillTemplate(E.slug,{templateId:o.templateId,inputs:d});else f=(await W.createFromTemplate({templateId:o.templateId,inputs:d,name:p,slug:`${o.slug}/${nu(s,o.cadence.tz)}`,open:!1})).projects.map(({output:L,slug:I})=>({output:L,slug:I})),await We(e,"Record edition projects",L=>Lt(L,s,I=>({...I,projects:f})));let y={},v=[];for(let[E,L]of f.entries()){let I=await W.renderProject({slug:L.slug});if(!I.outputs)throw new Error("the render was cancelled");let z=i.renders[L.output];z&&z!==I.id&&await W.deleteRender(L.slug,z).catch(()=>{}),y[L.output]=I.id;let G=W.projectRenderUri(L.slug,I.id,"");E===0&&(v=I.outputs.map(H=>H.uri).filter(H=>H.startsWith(G)))}let _=W.templateKind(await this._kindOf(o)||"")?.creates==="carousel",m=o.mode==="auto",b=(i.postId?await A.getPost(i.postId):null)??A.newPost({profileIds:o.accountId?[o.accountId]:[]}),x=await A.savePost({...b,profileIds:o.accountId?[o.accountId]:b.profileIds,title:p,body:g,format:_?"carousel":"single",carouselSlug:_?f[0].slug:null,assets:v,coverUri:v[0]||null,series:o.id,templateId:o.templateId,scheduledAt:s,status:m?"scheduled":"draft"});return o=await We(e,m?"Schedule edition":"Edition ready to review",E=>{let L=Lt(E,s,I=>qe(I,m?"auto":"render",{projects:f,renders:y,postId:x.id,error:null,notifiedAt:null}));return{...L,lastAt:n,nextAt:Tn(L,n)}}),m&&A.reconcileJobs().catch(ut),{ok:!0,edition:et(o,s)??void 0,postId:x.id}}catch(n){if(!r)throw n;let o=Du(n);await We(e,"Edition failed",a=>Lt(a,s,c=>c.status==="rendering"?qe(c,"fail",{error:o}):{...c,error:o})).catch(ut);let i=this.series.find(a=>a.id===e);return this._notify(`${i?.title||"A series"} could not make its edition`,o,"error",e),{ok:!1,error:o}}finally{this.busy=Gy(this.busy,e),await this.refresh().catch(ut)}},async _move(e,t,s,r,n={}){let o=me(t),i=await We(e,r,a=>Lt(a,o,c=>qe(c,s,n)));return await this.refresh(),et(i,o)},async _post(e,t){let s=await this.edition(e,t);if(!s)throw new Error(`no edition at ${t}`);return{edition:s,post:s.postId?await A.getPost(s.postId):null}},async approveEdition(e,t){let s=me(t),{edition:r,post:n}=await this._post(e,s);qe(r,"approve"),n&&await A.savePost({...A.setPostStatus(n,"scheduled"),scheduledAt:s});let o=await this._move(e,s,"approve","Approve edition");return A.reconcileJobs().catch(ut),o},async unapproveEdition(e,t){let s=me(t),{edition:r,post:n}=await this._post(e,s);qe(r,"unapprove"),n&&await A.savePost(A.setPostStatus(n,"draft"));let o=await this._move(e,s,"unapprove","Unapprove edition");return A.reconcileJobs().catch(ut),o},skipEdition(e,t){return this._move(e,t,"skip","Skip edition")},async retryEdition(e,t){if((await this.edition(e,t))?.status!=="failed")throw new Error("only a failed edition is retried");return this.fillEdition(e,t)},async runNow(e,{at:t,inputs:s}={}){let r=await cr(e);if(!r)throw new Error(`unknown series "${e}"`);let n=t?me(t):this.nextEdition(r)?.at;if(!n)throw new Error("this series has no next edition; name one with at");return et(r,n)?s&&await this.setEdition(e,n,{inputs:s}):await this.addEdition(e,n,s?{inputs:s}:{}),this.fillEdition(e,n)},tick(e=Date.now()){let t=globalThis.navigator?.locks;return t?t.request("series:tick",{ifAvailable:!0},s=>s?this._tick(e):null):this._tick(e)},async _tick(e){let t=me(e),s=Date.parse(t),r=0;for(let o of lr()){if(!o.enabled)continue;let i=await this.ensureUpcoming(o,t),a=this.source(i.sourceId);for(let c of i.editions){if(c.status!=="listed"&&c.status!=="filled"||Date.parse(su(c.at,i.leadTimeHours))>s||s>=Date.parse(c.at)||this.busy[i.id]||c.notifiedAt&&a&&!(await a.ready(i,c)).ok)continue;(await this.fillEdition(i.id,c.at).catch(p=>(ut(p),{ok:!1}))).ok&&r++}}let n=await this.mirrorPublished();return this.lastTickAt=new Date().toISOString(),{filled:r,published:n}},async mirrorPublished(){let e=new Map(qi().map(s=>[s.id,s])),t=0;for(let s of lr()){let r=s.editions.filter(o=>o.status==="approved"&&o.postId&&Yy(e.get(o.postId)));if(!r.length)continue;let n=new Set(r.map(o=>Date.parse(o.at)));await We(s.id,"Mark editions published",o=>({...o,editions:o.editions.map(i=>n.has(Date.parse(i.at))&&i.status==="approved"?qe(i,"publish"):i)})),t+=r.length}return t&&await this.refresh(),t},forecast(e,t,{scope:s="all"}={}){let r=Date.parse(me(e)),n=Date.parse(me(t)),o=new Map(qi().map(a=>[a.id,a])),i=[];for(let a of this.series){if(!a.enabled||s&&s!=="all"&&a.accountId!==s)continue;let c=p=>({seriesId:a.id,title:a.title,at:p.at,status:p.status,mode:a.mode,label:this.editionLabel(a,p),postId:p.postId,accountId:a.accountId}),d=new Set(a.editions.map(p=>Date.parse(p.at)));for(let p of a.editions){let g=Date.parse(p.at);g<r||g>=n||!yn(p.status)||p.postId&&o.get(p.postId)?.status==="scheduled"||i.push(c(p))}for(let p of Ri(a.cadence,me(r),me(n)))d.has(Date.parse(p))||i.push(c(Gt(p)))}return i.sort((a,c)=>Date.parse(a.at)-Date.parse(c.at))},pastEditions(e){let t=qi(),s=new Map(t.map(i=>[i.id,i])),r=i=>{let a=A.latestSnapshot(i),c=Number(a?.reach);return Number.isFinite(c)&&c>0?c:null},n=t.filter(i=>i.status==="posted"&&(!e.accountId||i.profileIds.includes(e.accountId))).map(r).filter(i=>i!=null),o=n.length?n.reduce((i,a)=>i+a,0)/n.length:null;return e.editions.filter(i=>i.status==="published").sort((i,a)=>Date.parse(a.at)-Date.parse(i.at)).map(i=>{let a=i.postId?s.get(i.postId):null,c=r(a);return{at:i.at,label:this.editionLabel(e,i),postId:i.postId,publishedAt:a?.postedAt||null,reach:c,vsAvg:c!=null&&o?c/o:null}})},waitingCount(){return this.series.filter(e=>e.enabled).reduce((e,t)=>e+t.editions.filter(lu).length,0)},uri(e){return uu(e)}}),Z=Jy;var Ou=e=>String(e?.id||""),Cu=async e=>{try{return await e()}catch(t){return q.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},Xy=()=>[pe("series.new",()=>N("series://new"),{title:"New series",icon:"plus"}),pe("series.list",()=>N("series://list"),{title:"Show series",icon:"repeat"}),pe("series.open",e=>N(`series://${Ou(e)}`),{title:"Open series",icon:"repeat"}),pe("series.edit",e=>N(`series://edit/${Ou(e)}`),{title:"Edit series",icon:"pencil"}),pe("series.runNow",e=>Cu(async()=>{let t=e,s=await Z.runNow(t.id,{at:t.at});return s.ok?q.message("The edition is rendered and its post is ready.",{kind:"info"}):q.message(s.missing||s.error||"The edition was not made.",{kind:s.missing?"warning":"error"}),s}),{title:"Run series now",icon:"play"}),pe("series.approve",e=>Cu(()=>{let t=e;return Z.approveEdition(t.id,t.at)}),{title:"Approve edition",icon:"check"})],Mu={name:"series",routes:{"/series":{view:"series-list-view"},"/series/new":{view:"series-editor"},"/series/edit/:id":{view:"series-editor"},"/series/:id":{view:"series-list-view"}},sections:[{id:"series",title:"Series",icon:"repeat",path:"/series",order:30}],addresses:{fixed:[{uri:"series://list",path:"/series"},{uri:"series://new",path:"/series/new"}],parameterized:[{scheme:"series://edit/",route:"/series/edit/",param:"id"},{scheme:"series://",route:"/series/",param:"id"}]},controllers:[Z],register(){return Xy()}};var ee=e=>typeof e=="string"?e:e==null?"":String(e),En=(e,t,s)=>e.includes(t)?t:s,Pu=e=>`${e}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,Wi=e=>ee(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60),dr=async e=>{let t=await re(`${e}.md`);return t===null?null:Ae(t)},Ss=(e,t)=>Ie(`${e}.md`,je(t)),Ru=e=>ds(`${e}.md`),Dn=async(e,t)=>{let s=[];for(let r of await yt(e)){if(r.kind!=="file"||!r.name.endsWith(".md"))continue;let n=`${e}/${r.name.replace(/\.md$/,"")}`,o=await re(`${n}.md`);if(o===null)continue;let i=Ae(o);i.type===t&&s.push({slug:n,frontmatter:i})}return s},Lu=async(e,t,s)=>{let r=Wi(t)||Wi(s)||"record",n=`${e}/${r}`,o=2;for(;await re(`${n}.md`);)n=`${e}/${r}-${o++}`;return n},As=e=>Ue(`${e}.md`);var Fu="ideas",Uu="idea",Is=["captured","scripted","filming","studio","done"],Zy=["reel","carousel","image","story",""],ew=["manual","inbox","hook","series"],Qt=new Map;var tw=e=>Array.isArray(e)?e.map(t=>typeof t=="string"?{text:t,done:!1}:{text:ee(t?.text),done:!!t?.done}).filter(t=>t.text.trim()):[],On=(e={})=>{let t=Number(e.score);return{id:ee(e.id),type:Uu,...e.slug?{slug:ee(e.slug)}:{},title:ee(e.title).trim()||"Untitled idea",stage:En(Is,e.stage,"captured"),hook:ee(e.hook),topic:ee(e.topic),accountId:ee(e.accountId),format:En(Zy,e.format,""),scriptId:ee(e.scriptId),shotList:tw(e.shotList),projectSlug:ee(e.projectSlug),postId:ee(e.postId),seriesId:ee(e.seriesId),editionAt:ee(e.editionAt),source:En(ew,e.source,"manual"),thoughtId:ee(e.thoughtId),score:e.score===null||e.score===void 0||e.score===""||!Number.isFinite(t)?null:t,createdAt:e.createdAt?ee(e.createdAt):null,updatedAt:e.updatedAt?ee(e.updatedAt):null,body:ee(e.body)}},Nu=e=>Is.indexOf(e),Vu=(e,t)=>t?.postedAt?"done":e.projectSlug&&Nu(e.stage)<Nu("studio")?"studio":e.stage,Bu=e=>e.filter(t=>t.stage==="scripted"&&!t.projectSlug),ju=e=>ee(e).slice(0,10),qu=(e,t,s)=>e.find(r=>r.seriesId===t&&!!r.editionAt&&ju(r.editionAt)===ju(s))??null,zu=e=>new Set(ee(e).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(t=>t.length>2)),sw=(e,t)=>{let s=zu(e),r=zu(t);if(!s.size||!r.size)return 0;let n=0;for(let o of s)r.has(o)&&n++;return n/Math.max(s.size,r.size)},rw=.3,Wu=(e,t)=>{if(!e.hook.trim())return null;let s=null,r=0;for(let o of t){let i=sw(e.hook,o.hook);i>r&&(s=o,r=i)}if(!s||r<rw)return null;if(s.verdict==="kill")return 1;let n=s.verdict==="keep"||s.verdict==="scale"?1:0;return Math.max(1,Math.min(10,Math.round((s.reach??1)*5*r+n)))},Hu=async()=>{Qt.clear();for(let{slug:e,frontmatter:t}of await Dn(Fu,Uu))Qt.set(e,t)},Hi=()=>[...Qt.entries()].map(([e,t])=>On({...t,slug:e})).sort((e,t)=>(t.updatedAt||"")<(e.updatedAt||"")?-1:1),Ki=e=>[...Qt.entries()].find(([,t])=>t.id===e)?.[0]??null,Yi=async e=>{let t=Ki(e);if(!t)return null;let s=await dr(t);return s?On({...s,slug:t}):null},Ku=(e={})=>On({source:"manual",stage:"captured",...e,id:Pu("idea")}),Yu=async e=>{if(!e?.id)throw new Error("Idea id required");let t=new Date().toISOString(),{slug:s,...r}=On({...e}),n={...r,createdAt:r.createdAt||t,updatedAt:t},o=s||Ki(e.id);if(o)return await we.snapshot([As(o)],`Edit ${n.title}`,()=>Ss(o,n)),Qt.set(o,n),{...n,slug:o};let i=await Lu(Fu,n.title,e.id);return await Ss(i,n),Qt.set(i,n),{...n,slug:i}},Gu=async e=>{let t=Ki(e);t&&(await we.snapshot([As(t)],"Delete idea",()=>Ru(t)),Qt.delete(t))};var nw=/^\s*[-*]\s+["“](.+?)["”]\s*(.*)$/,ow=new Set(["keep","kill","scale"]),Ts=e=>e.trim().toLowerCase(),Qu=e=>Math.round(e*100)/100,iw=(e,t)=>{let s=/posts:\s*(\d+)/i.exec(t),r=/reach:\s*(\d+(?:\.\d+)?)\s*x?/i.exec(t),n=t.split("|").map(i=>i.trim().toLowerCase()).find(i=>ow.has(i))??"",o=/^\(from\s/i.test(t.trim());return{hook:e.trim(),posts:s?Number(s[1]):o?1:0,reach:r?Number(r[1]):null,verdict:n}},Gi=e=>{let t=new Map;for(let s of String(e||"").split(`
`)){let r=nw.exec(s);if(!r||!r[1].trim())continue;let n=iw(r[1],r[2]),o=t.get(Ts(n.hook));if(!o){t.set(Ts(n.hook),n);continue}o.posts+=n.posts,n.reach!==null&&(o.reach=n.reach),n.verdict&&(o.verdict=n.verdict)}return[...t.values()]},aw=e=>e.map(t=>[`- "${t.hook}"`,`posts: ${t.posts}`,t.reach===null?"":`reach: ${Qu(t.reach)}x`,t.verdict].filter(Boolean).join(" | ")).join(`
`),Ju=(e,t)=>{let s=aw([t]),r=!1,n=String(e||"").split(`
`).flatMap(i=>{let a=Gi(i)[0];return!a||Ts(a.hook)!==Ts(t.hook)?[i]:r?[]:(r=!0,[s])});if(r)return n.join(`
`);let o=String(e||"").trimEnd();return`${o?`${o}
`:""}${s}
`},Xu=(e,t,s)=>{let r=i=>{let a=s(i),c=Number(a?.reach??a?.views);return Number.isFinite(c)&&c>0?c:null},n=i=>{let a=i.filter(c=>c!==null);return a.length?a.reduce((c,d)=>c+d,0)/a.length:null},o=n(t.map(r));return e.map(i=>{let a=t.filter(d=>typeof d.hook=="string"&&Ts(d.hook)===Ts(i.hook)),c=n(a.map(r));return{...i,posts:a.length||i.posts,reach:c!==null&&o?Qu(c/o):i.reach,avgReach:c===null?null:Math.round(c)}})},Zu=e=>e.filter(t=>t.verdict!=="kill"&&t.reach!==null).reduce((t,s)=>{if(!t)return s;let r=s.reach,n=t.reach;return r>n||r===n&&s.posts>t.posts?s:t},null);var Nt="strategy",ur="strategy",GS=`${Nt}/hooks-library`,pr=new Map,Qi=(e,t)=>{let s=e.metadata&&typeof e.metadata=="object"?e.metadata:{};return{id:ee(e.id)||t.split("/").pop()||"strategy",slug:t,type:ee(e.type)||ur,title:ee(e.title)||"Untitled strategy",tags:Array.isArray(e.tags)?e.tags.map(ee).filter(Boolean):[],template:ee(s.template),body:ee(e.body)}},ep=async()=>{pr.clear();for(let{slug:e,frontmatter:t}of await Dn(Nt,ur))pr.set(e,t)},tp=()=>[...pr.entries()].map(([e,t])=>Qi(t,e)).sort((e,t)=>e.title.localeCompare(t.title)),Ji=async e=>{let t=e.startsWith(`${Nt}/`)?e:`${Nt}/${e}`,s=await dr(t);return s?Qi(s,t):null},sp=async e=>{let t=e.slug.startsWith(`${Nt}/`)?e.slug:`${Nt}/${e.slug}`,s={id:e.id||t.split("/").pop()||"strategy",slug:t.split("/").pop()||"strategy",type:ur,title:e.title,tags:e.tags,metadata:{template:e.template||t.split("/").pop()||"strategy"},body:e.body};return await we.snapshot([As(t)],`Edit ${e.title}`,()=>Ss(t,s)),pr.set(t,s),Qi(s,t)},rp=async(e,t,s)=>{let r=e.startsWith(`${Nt}/`)?e:`${Nt}/${e}`;return we.snapshot([As(r)],t,async()=>{let o=await dr(r)||{type:ur,tags:[ur]};return s(o),await Ss(r,o),pr.set(r,o),o})};var lw=["board","hooks"],cw={reel:"video",carousel:"carousel",image:"image",story:"image"},np=()=>A.listPosts(),op=e=>console.warn("[planning]",e instanceof Error?e.message:String(e)),dw=nt({name:"planning",props:{ideas:[],ideasMode:"board",hooks:[],strategyDocs:[]},sync:{ideasMode:{to:"local",key:"planning_ideas_mode"}},_list:null,_hooks:null,_docs:null,async connected(){this._list=ve(()=>this._load(),{name:"planning:ideas",ready:!1,eager:!0}),this._hooks=ve(()=>this.hookLibrary(),{name:"planning:hooks",ready:!1,invalidateOn:Te,filter:e=>e.path===Nr}),this._docs=ve(async()=>(await ep(),tp()),{name:"planning:strategy",ready:!1}),this.$own([this._list.subscribe(()=>{this.ideas=this._list.peek()||[]}),this._hooks.subscribe(()=>{this.hooks=this._hooks.peek()||[]}),this._docs.subscribe(()=>{this.strategyDocs=this._docs.peek()||[]}),fe(Pe,()=>this._list.refresh().catch(op)),Te.on(()=>this._list.refresh().catch(op)),()=>this._list.dispose(),()=>this._hooks.dispose(),()=>this._docs.dispose()]),(await ce()).ready&&await Promise.all([this._list.ensure(),this._hooks.ensure(),this._docs.ensure()])},async _load(){await Hu();let e=np(),t=new Map(e.map(s=>[s.id,s]));return Hi().map(s=>({...s,stage:Vu(s,s.postId?t.get(s.postId):null)}))},refresh(){return this._list.refresh()},listIdeas(){return Hi()},getIdea(e){return Yi(e)},newIdea(e){return Ku(e)},async saveIdea(e){let t=await Yu(e);return await this._list.refresh(),t},async deleteIdea(e){await Gu(e),await this._list.refresh()},async _require(e){let t=await Yi(e);if(!t)throw new Error(`unknown idea "${e}"`);return t},async moveIdea(e,t){if(!Is.includes(t))throw new Error(`unknown stage "${t}"`);let s=await this._require(e);return this.saveIdea({...s,stage:t})},async scriptIdea(e){let t=await this._require(e),s=Is.indexOf(t.stage)<Is.indexOf("scripted")?"scripted":t.stage;return this.saveIdea({...t,stage:s})},async startProject(e,{templateId:t}={}){let s=await this._require(e),r=s.format?cw[s.format]:"video",n=await W.createProject({name:s.title,templateId:t,kind:r});return this.saveIdea({...s,projectSlug:n.slug,stage:"studio"})},ideasReady(){return Bu(this.ideas)},ideaForSeries(e,t){return qu(this.ideas,e,t)},setIdeasMode(e){if(!lw.includes(e))throw new Error(`unknown ideas mode "${e}"`);return this.ideasMode=e,e},loadHooks(){return this._hooks.ensure()},async writeHook(e,t){return await rp(Nr,e,s=>{s.title||="Hooks Library",s.type||="strategy",s.tags||=["strategy"],s.body=Ju(String(s.body||""),t)}),this._hooks.refresh()},async hookLibrary(){let e=await Ji(Nr).catch(()=>null);return Gi(String(e?.body||""))},saveHookToLibrary(e,t){return W.saveHookToLibrary(e,t)},async hookStats(){return Xu(await this.hookLibrary(),np(),K)},async bestHook(){return Zu(await this.hookStats())},async scoreIdea(e){return Wu(e,await this.hookStats())},async refreshStrategy(){return await this._docs.refresh()??[]},getStrategyDoc(e){return Ji(e)},async saveStrategyDoc(e){let t=await sp(e);return await this._docs.refresh(),t}}),X=dw;var uw=async e=>{try{return await e()}catch(t){return q.message(t instanceof Error?t.message:String(t),{kind:"error"}),null}},pw=()=>[pe("planning.openIdeas",()=>N("planning://ideas"),{title:"Show ideas",icon:"lightbulb",palette:!0}),pe("planning.newIdea",()=>uw(async()=>{let e=await X.saveIdea(X.newIdea());return await N(`planning://idea/${e.id}`),e}),{title:"New idea",icon:"plus",palette:!0}),pe("planning.openHooks",()=>N("planning://hooks"),{title:"Open the hook library",icon:"zap"}),pe("planning.openStrategy",()=>N("planning://strategy"),{title:"Open strategy docs",icon:"compass",palette:!0})],ip={name:"planning",routes:{"/planning":{view:"planning-ideas-view"},"/planning/idea/:id":{view:"planning-idea-editor"},"/planning/hooks":{view:"planning-ideas-view"},"/planning/strategy":{view:"planning-strategy-view"},"/planning/strategy/:id":{view:"planning-strategy-view"}},sections:[{id:"planning",title:"Planning",icon:"lightbulb",path:"/planning",order:33}],addresses:{fixed:[{uri:"planning://ideas",path:"/planning"},{uri:"planning://hooks",path:"/planning/hooks"},{uri:"planning://strategy",path:"/planning/strategy"}],parameterized:[{scheme:"planning://idea/",route:"/planning/idea/",param:"id"},{scheme:"planning://strategy/",route:"/planning/strategy/",param:"id"}]},controllers:[X],register(){return pw()}};var mw="media/_social",Xi="reviews",mr=e=>`${mw}/${e}`;var hw=mr("progression.json"),ap={followers:[1e3,5e3,1e4,5e4,1e5],posts:[10,25,50,100,250],bestViews:[1e4,1e5,1e6],totalViews:[5e4,5e5,5e6],streakWeeks:[4,8,12,26,52]},fw=10,Cn={creator:{id:"creator",levels:[{name:"Rookie",icon:"sprout",points:0},{name:"Creator",icon:"pencil-line",points:30},{name:"Storyteller",icon:"clapperboard",points:80},{name:"Influencer",icon:"flame",points:150},{name:"Icon",icon:"crown",points:230}],ladders:ap,categories:{followers:{label:"Followers",icon:"users",description:"Total followers across profiles"},posts:{label:"Posts published",icon:"send",description:"Content shipped"},bestViews:{label:"Best post views",icon:"trending-up",description:"Your biggest hit"},totalViews:{label:"Total views",icon:"eye",description:"All-time reach"},streakWeeks:{label:"Posting streak",icon:"flame",description:"Consecutive weeks with a post"}}},travel:{id:"travel",levels:[{name:"Wanderer",icon:"footprints",points:0},{name:"Explorer",icon:"compass",points:30},{name:"Globetrotter",icon:"earth",points:80},{name:"Jetsetter",icon:"plane",points:150},{name:"Legend",icon:"mountain-snow",points:230}],ladders:ap,categories:{followers:{label:"Followers",icon:"users",description:"Total followers"},posts:{label:"Posts",icon:"send",description:"Posts published"},bestViews:{label:"Best post",icon:"trending-up",description:"Views on your biggest post"},totalViews:{label:"Total views",icon:"eye",description:"Views across all posts"},streakWeeks:{label:"Streak",icon:"flame",description:"Consecutive weeks posting"}}}},gw=e=>{if(!e||typeof e!="object")return null;let t=e,r=(typeof t.preset=="string"?Cn[t.preset]:null)||Cn.creator;return{id:typeof t.id=="string"?t.id:r.id,levels:Array.isArray(t.levels)&&t.levels.length?t.levels:r.levels,ladders:{...r.ladders,...t.ladders&&typeof t.ladders=="object"?t.ladders:{}},categories:{...r.categories,...t.categories&&typeof t.categories=="object"?t.categories:{}}}},lp=async(e="creator")=>{try{let t=await re(hw);if(t!==null){let s=gw(JSON.parse(t));if(s)return s}}catch{}return Cn[e]||Cn.creator},cp=fw;var dp=mr("goals.json"),up=mr("achievements.json"),pp=async(e,t)=>{try{let s=await re(e);return s===null?t:JSON.parse(s)??t}catch{return t}},mp=(e,t)=>Ie(e,JSON.stringify(t,null,2)),hp=async()=>{let e=await pp(dp,[]);return Array.isArray(e)?e:[]},Zi=e=>mp(dp,e),fp=({metric:e="posts",target:t=3,period:s="week",profileId:r=null,note:n=""}={})=>({id:`goal_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,metric:e,target:t,period:s,profileId:r,note:n,createdAt:new Date().toISOString()}),gp=async()=>pp(up,{unlocked:{}}),bp=e=>mp(up,e);var sa=e=>{let t=e?.followerSnapshots||[];return t.length&&Number(t[t.length-1].count)||0},yp=(e,t=null)=>(e||[]).filter(s=>!t||s.id===t).reduce((s,r)=>s+sa(r),0);var Mn=e=>{let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),s=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-s);let r=new Date(Date.UTC(t.getUTCFullYear(),0,1)),n=Math.ceil(((t.getTime()-r.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(n).padStart(2,"0")}`},ea=(e,t)=>new Date(e.getTime()+t*7*864e5),bw=(e,t)=>{let s=new Date(t);if(e==="week"){let r=s.getDay()||7;return new Date(s.getFullYear(),s.getMonth(),s.getDate()-(r-1)).getTime()}return e==="month"?new Date(s.getFullYear(),s.getMonth(),1).getTime():0},ta=(e,t,s)=>{let r=bw(t,s);return(e||[]).filter(n=>{if(!n.postedAt)return!1;let o=new Date(n.postedAt).getTime();return Number.isFinite(o)&&o>=r&&o<=s})},wp=e=>e.reduce((t,s)=>t+(Number(K(s)?.views)||0),0),vp=(e,{posts:t,profiles:s,now:r=Date.now()})=>{let n=e.profileId?(t||[]).filter(a=>(a.profileIds||[]).includes(e.profileId)):t||[],o=0;if(e.metric==="followers")o=yp(s,e.profileId);else if(e.metric==="posts")o=ta(n,e.period,r).length;else if(e.metric==="views")o=wp(ta(n,e.period,r));else if(e.metric==="er"){let a=ta(n,e.period,r).filter(d=>K(d)),c=a.reduce((d,p)=>d+Xe(K(p)),0);o=a.length?c/a.length*100:0}let i=Number(e.target)||0;return{current:o,target:i,pct:i>0?Math.min(1,o/i):0}},yw=(e,t=Date.now())=>{let s=new Set((e||[]).filter(f=>f.postedAt).map(f=>Mn(new Date(f.postedAt)))),r=new Date(t),n=Mn(r),o=s.has(n),i=0,a=o?r:ea(r,-1);for(;s.has(Mn(a));)i+=1,a=ea(a,-1);let c=0,d=[...s].sort(),p=0,g=null;for(let f of d){if(g){let[y,v]=g.split("-W").map(Number),w=ea(new Date(Date.UTC(y,0,4+(v-1)*7)),1);p=Mn(w)===f?p+1:1}else p=1;c=Math.max(c,p),g=f}return{current:i,best:c,postedThisWeek:o}},xp=(e,{posts:t,profiles:s,now:r=Date.now()})=>{let n=(t||[]).filter(c=>c.postedAt),o=yw(t,r),i={followers:yp(s),posts:n.length,bestViews:n.reduce((c,d)=>Math.max(c,Number(K(d)?.views)||0),0),totalViews:wp(n),streakWeeks:o.best},a=Object.entries(e.ladders).map(([c,d])=>{let p=e.categories[c]||{label:c,icon:"circle",description:""},g=i[c]||0,f=d.map(v=>({id:`${c}-${v}`,value:v,achieved:g>=v})),y=d.find(v=>g<v)??null;return{category:c,...p,rungs:f,current:g,next:y}});return{values:i,ladders:a,streak:o}},$p=(e,t)=>{let s=t?.unlocked||{},r=[];for(let n of e.ladders)for(let o of n.rungs)o.achieved&&!s[o.id]&&r.push({id:o.id,category:n.category,label:`${n.label} \xB7 ${o.value.toLocaleString()}`,icon:n.icon});return r},kp=(e,t)=>{let s=Object.keys(t?.unlocked||{}).length*cp,r=e.levels||[],n=r[0]||{name:"Level 1",icon:"sprout",points:0};for(let a of r)s>=a.points&&(n=a);let o=r.find(a=>a.points>s)||null,i=o?o.points-n.points:1;return{points:s,level:n,next:o,pctToNext:o?Math.min(1,(s-n.points)/i):1}};var ww=["January","February","March","April","May","June","July","August","September","October","November","December"],Es=[{key:"worked",heading:"What worked"},{key:"didNot",heading:"What did not"},{key:"change",heading:"One change for next week"}],Pn=e=>/^##\s+(.*)$/.exec(e.trim())?.[1]?.trim()??null,vw=e=>{let t=e.trim();return/^-\s*$/.test(t)?"":t},_p=e=>{let t=String(e||"").split(`
`),s={worked:"",didNot:"",change:""};for(let{key:r,heading:n}of Es){let o=t.findIndex(a=>Pn(a)===n);if(o===-1)continue;let i=t.length;for(let a=o+1;a<t.length;a++)if(Pn(t[a])!=null){i=a;break}s[r]=vw(t.slice(o+1,i).join(`
`))}return{worked:s.worked,didNot:s.didNot,change:s.change}},Sp=(e,t)=>{let s=String(e||"").split(`
`);for(let{key:r,heading:n}of Es){let o=t[r];if(o==null)continue;let i=["",o.trim()||"-",""],a=s.findIndex(d=>Pn(d)===n);if(a===-1){for(;s.length&&!s[s.length-1].trim();)s.pop();s=[...s,...s.length?[""]:[],`## ${n}`,...i];continue}let c=s.length;for(let d=a+1;d<s.length;d++)if(Pn(s[d])!=null){c=d;break}s=[...s.slice(0,a+1),...i,...s.slice(c)]}for(;s.length>1&&!s[s.length-1].trim()&&!s[s.length-2].trim();)s.pop();return s.join(`
`)},ra=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),hr=e=>{let t=new Date(Date.parse(`${ra(e,3)}T00:00:00Z`)),s=new Date(t.getTime()+(3-(t.getUTCDay()+6)%7)*864e5),r=Date.UTC(s.getUTCFullYear(),0,1);return Math.floor((s.getTime()-r)/864e5/7)+1},Ds=e=>{let t=ra(e,6),s=n=>Number(n.slice(8)),r=n=>ww[Number(n.slice(5,7))-1];return r(e)===r(t)?`${s(e)} to ${s(t)} ${r(t)}`:`${s(e)} ${r(e)} to ${s(t)} ${r(t)}`},Ap=(e,t)=>{if(typeof e.week=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.week))return e.week;let s=/(\d{4}-\d{2}-\d{2})/.exec(e.path)?.[1];return s?t(s):null},Ip=(e,t,s=6)=>Array.from({length:s},(r,n)=>{let o=ra(t,-7*n),i=e.find(a=>a.week===o)??null;return{start:o,number:hr(o),state:n===0?"now":i?"done":"skipped",review:i}}),Tp=e=>{let t=e.review?.sections.change.split(`
`).map(s=>s.replace(/^[-*]\s*/,"").trim()).find(Boolean);return t||(e.state==="now"?e.review?"Review started":"Numbers ready":e.review?"No change written":"No review")};var Rn=async(e,t=12)=>{let s=(await yt(Xi)).filter(n=>n.kind==="file"&&n.name.endsWith(".md")).sort((n,o)=>n.name<o.name?1:-1).slice(0,t),r=[];for(let n of s){let o=`${Xi}/${n.name.replace(/\.md$/,"")}`,i=await re(`${o}.md`);if(i===null)continue;let a=Ae(i);a.type==="review"&&r.push({path:o,title:typeof a.title=="string"?a.title:n.name.replace(/\.md$/,""),updatedAt:typeof a.updatedAt=="string"?a.updatedAt:null,week:Ap({week:a.week,path:o},e),sections:_p(String(a.body||""))})}return r};var Cp=864e5,xw=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$w={video:"Reels",carousel:"Carousels",image:"Images"},kw=new Set(["instagram-sync"]),_w=["7","30","90"],ca=e=>_w.includes(String(e))?Number(e):30,Mp=e=>new Date(e).toISOString().slice(0,10),zn=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},jn=e=>e.length?e.reduce((t,s)=>t+s,0)/e.length:0,tt=e=>e.reduce((t,s)=>t+s,0),Pp=e=>Number(e?.reach)||Number(e?.views)||0,Rp=e=>e.status==="posted"&&zn(e.postedAt)!=null,Lp=e=>(e.followerSnapshots||[]).map(t=>({at:zn(t.at),count:Number(t.count)||0})).filter(t=>t.at!=null).map(t=>({at:t.at,count:t.count})).sort((t,s)=>t.at-s.at),Jt=(e,t)=>tt(e.map(s=>{let r=Lp(s);return r.length?(r.filter(o=>o.at<=t).at(-1)??r[0]).count:0})),Np=e=>e.some(t=>Lp(t).length>0),Ep=(e,t)=>Array.from({length:t},(s,r)=>Mp(e-(t-1-r)*Cp)),Ln=(e,t,s)=>tt(e.map(r=>Number(r[t]?.[s])||0)),da=(e,t)=>tt(t.map(s=>Ln(e,s,"reach"))),la=(e,t,s)=>e.filter(r=>{let n=zn(r.postedAt);return Rp(r)&&n!=null&&n>=t&&n<s}),Os=(e,t,s)=>{let r=e-t,n=r>0?"up":r<0?"down":"flat",o=r>0?"+":r<0?"-":"";return s==="percent"?t?{delta:`${o}${Math.round(Math.abs(r/t)*100)}%`,trend:n}:null:s==="points"?{delta:`${o}${Math.abs(r*100).toFixed(1)}`,trend:n}:{delta:`${o}${Math.abs(Math.round(r)).toLocaleString("en-US")}`,trend:n}},na=(e,t,s)=>{let r=new Map;for(let n of e){let o=Mp(zn(n.postedAt));r.set(o,[...r.get(o)||[],n])}return t.map(n=>s(r.get(n)||[]))},Nn=e=>e.filter(t=>K(t)),oa=e=>jn(Nn(e).map(t=>Xe(K(t)))),ia=e=>tt(e.map(t=>Number(K(t)?.saves)||0)),Dp=e=>tt(e.map(t=>Pp(K(t)))),jp=({posts:e,profiles:t,accounts:s,days:r,now:n})=>{let o=r*Cp,i=Ep(n,r),a=Ep(n-o,r),c=la(e,n-o,n+1),d=la(e,n-2*o,n-o),p=s.some(b=>Object.keys(b).length>0),g=Jt(t,n),f=Jt(t,n-o),y=p?i.map(b=>Ln(s,b,"reach")):na(c,i,Dp),v=tt(y),w=p?tt(a.map(b=>Ln(s,b,"reach"))):Dp(d),_=tt(p?i.map(b=>Ln(s,b,"views")):c.map(b=>Number(K(b)?.views)||0)),m=oa(c),h=ia(c);return{days:r,followers:{value:g,known:Np(t),change:Os(g,f,"count"),series:i.map(b=>Jt(t,Date.parse(`${b}T23:59:59Z`)))},reach:{value:v,views:_,change:Os(v,w,"percent"),series:y},engagement:{value:m,change:Nn(c).length&&Nn(d).length?Os(m,oa(d),"points"):null,series:na(c,i,oa)},saves:{value:h,change:Nn(d).length?Os(h,ia(d),"count"):null,series:na(c,i,ia)}}},zp=(e,t,s=6)=>{if(!Np(e))return[];let r=new Date(t);return Array.from({length:s},(n,o)=>{let i=s-1-o,a=r.getUTCFullYear(),c=r.getUTCMonth()-i,d=i===0?t:Date.UTC(a,c+1,1)-1;return{label:xw[(c%12+12)%12],value:Jt(e,d)}})},aa=e=>{let t=String(e).replace(/[-_]+/g," ").trim();return t?t[0].toUpperCase()+t.slice(1):""},Sw=e=>{let t=tt(e.map(s=>s.n));return t?{n:t,avgViews:tt(e.map(s=>s.avgViews*s.n))/t}:null},Op=e=>e.length?e.reduce((t,s)=>s.avgViews>t.avgViews?s:t):null,Fp=(e,{limit:t=6,templateLabel:s=aa,tz:r}={})=>{let n=sr(e,r),o=e.filter(f=>Rp(f)&&K(f)),i=jn(o.map(f=>Number(K(f)?.views)||0));if(!i)return[];let a=[],c=Op(n.byHour);c&&a.push({label:`After ${String(c.key).padStart(2,"0")}:00`,n:c.n,avgViews:c.avgViews});for(let f of n.byKind)a.push({label:$w[String(f.key)]||aa(String(f.key)),n:f.n,avgViews:f.avgViews});let d=Sw(n.bySeries);d&&a.push({label:"Series",...d});let p=Op(n.byTemplate);p&&a.push({label:s(String(p.key)),n:p.n,avgViews:p.avgViews});let g=new Map;for(let f of o){let y=Number(K(f)?.views)||0,v=f.topic,w=new Set([...f.tags||[],...typeof v=="string"&&v?[v]:[]].map(_=>String(_).toLowerCase()));for(let _ of w)kw.has(_)||g.set(_,[...g.get(_)||[],y])}for(let[f,y]of g)y.length>=2&&a.push({label:aa(f),n:y.length,avgViews:jn(y)});return a.filter(f=>f.n>0).map(f=>({label:f.label,n:f.n,ratio:Math.round(f.avgViews/i*10)/10})).sort((f,y)=>y.ratio-f.ratio).slice(0,t)},Fn=(e,t,s)=>{let r=la(e,t,s).filter(o=>K(o)).map(o=>{let i=K(o);return{post:o,reach:Pp(i),views:Number(i?.views)||0,likes:Number(i?.likes)||0,saves:Number(i?.saves)||0}}),n=jn(r.map(o=>o.reach));return r.map(o=>({...o,vsAvg:n?o.reach/n:0})).sort((o,i)=>i.reach-o.reach)},ua=e=>`${(Math.round(e*10)/10).toFixed(1)}x`;var Vp=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Aw=/^\d{4}-\d{2}-\d{2}$/,Bp=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Iw={reel:"Reel",video:"Reel",carousel:"Carousel",image:"Image",story:"Story"},Tw={posted:{tone:"success",note:"Posted"},scheduled:{tone:"info",note:"Scheduled"},draft:{tone:"warning",note:"Draft"}},Xt=e=>{let t=Date.parse(String(e||""));return Number.isNaN(t)?null:t},Un=(e,t)=>{let s={},r=o=>new Intl.DateTimeFormat("en-US",{timeZone:o,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),n;try{n=r(t||void 0)}catch{n=r(void 0)}for(let o of n.formatToParts(new Date(e)))s[o.type]=o.value;return s},Ke=(e,t)=>{let s=Un(e,t);return`${s.year}-${s.month}-${s.day}`},Cs=(e,t)=>{let s=Un(e,t);return`${String(Number(s.hour)%24).padStart(2,"0")}:${s.minute}`},jt=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10),pa=e=>new Date(`${e}T00:00:00Z`).getUTCDay(),fr=(e,t,s)=>{let[r,n,o]=e.split("-").map(Number),[i,a]=String(t||"00:00").split(":").map(Number),c=Date.UTC(r,n-1,o,i||0,a||0),d=Un(c,s),p=Date.UTC(+d.year,+d.month-1,+d.day,+d.hour%24,+d.minute,+d.second)-c;return new Date(c-p).toISOString()},Ew=(e,t,s=Date.now())=>{if(Aw.test(e))return e;let r=Xt(e);return Ke(r??s,t)},xe=(e,t,s=0,r=Date.now())=>{let n=Ew(e,t,r),o=jt(n,-((pa(n)-s+7)%7)),i=Ke(r,t),a=Array.from({length:7},(c,d)=>{let p=jt(o,d);return{date:p,label:String(Number(p.slice(8))),weekday:Vp[pa(p)],isToday:p===i}});return{start:o,end:a[6].date,from:fr(o,"00:00",t),to:fr(jt(o,7),"00:00",t),days:a}},Dw=e=>{let t=String(e??"").trim().toLowerCase();return/^[0-6]$/.test(t)?Number(t):Vp.findIndex(r=>r.toLowerCase().startsWith(t.slice(0,3))&&t.length>=2)},Ow=e=>new Set((e?.days||[]).map(Dw).filter(t=>t>=0)),qp=e=>(e?.times||[]).map(t=>Bp.exec(String(t).trim())).filter(t=>!!t).map(t=>`${String(Number(t?.[1])).padStart(2,"0")}:${t?.[2]}`).sort(),Cw=e=>Math.max(0,Math.floor(Number(e?.postsPerWeek)||0)),Up=e=>{let[t,s]=e.split(":").map(Number);return(t||0)*60+(s||0)},Mw=e=>{let t=Array.isArray(e.metrics)?e.metrics:[],s=t[t.length-1],r=Number(s?.views);return Number.isFinite(r)&&r>0?r:null},ma=e=>`${String(e%24).padStart(2,"0")}:00`,Pw=(e,t)=>{let s=new Map;for(let o of e||[]){let i=o.status==="posted"?Xt(o.postedAt):null,a=Mw(o);if(i==null||a==null)continue;let c=Math.floor(Number(Un(i,t).hour)%24/3)*3;s.set(c,[...s.get(c)||[],a])}let r=null,n=0;for(let[o,i]of[...s.entries()].sort((a,c)=>a[0]-c[0])){let a=i.reduce((c,d)=>c+d,0)/i.length;a>n&&(r=o,n=a)}return r==null?null:{start:r,end:r+3,label:`${ma(r)} to ${ma(r+3)}`}},Vn=({posts:e=[],editions:t=[],cadence:s,now:r,tz:n,day:o,weekStart:i=0})=>{let a=xe(o||new Date(r).toISOString(),n,i,r),c=Date.parse(a.from),d=Date.parse(a.to),p=w=>{let _=Xt(w);return _!=null&&_>=c&&_<d},g=e.filter(w=>w.status==="posted"&&p(w.postedAt)).length,f=e.filter(w=>w.status==="scheduled"&&p(w.scheduledAt)).length,y=t.filter(w=>p(w.at)).length,v=Cw(s);return{posted:g,scheduled:f,editions:y,target:v,openSlots:Math.max(0,v-g-f-y),bestHours:Pw(e,n),streak:Rw(e,v,r,n,i)}},Rw=(e,t,s,r,n=0)=>{if(!t)return 0;let o=new Map;for(let c of e||[]){let d=c.status==="posted"?Xt(c.postedAt):null;if(d==null||d>s)continue;let p=xe(Ke(d,r),r,n,s).start;o.set(p,(o.get(p)||0)+1)}let i=xe(Ke(s,r),r,n,s).start,a=0;for((o.get(i)||0)>=t&&a++;;){if(i=jt(i,-7),(o.get(i)||0)<t)return a;a++}},ha=(e,t,s,{bestHours:r=null}={})=>{let n=Ow(s);if(n.size&&!n.has(pa(e)))return[];let o=(t||[]).filter(a=>a.date===e).map(a=>a.time).filter(a=>Bp.test(a)),i=qp(s);return i.length?i.filter(a=>!o.some(c=>Math.abs(Up(c)-Up(a))<60)):(t||[]).some(a=>a.date===e)?[]:[r?ma(r.start):"12:00"]},Lw=e=>typeof e.body=="string"&&!e.body.trim()&&!Object.values(e.captions||{}).some(t=>!!String(t||"").trim()),Wp=(e,t)=>{let s=e.status==="posted"&&e.postedAt||e.scheduledAt,r=Xt(s);if(r==null||!s)return null;let n=Tw[e.status]??{tone:"default",note:e.status?e.status[0].toUpperCase()+e.status.slice(1):"Draft"},o=e.status==="scheduled"&&Lw(e),i=Iw[e.format]||"";return{id:`post:${e.id}`,date:Ke(r,t),time:Cs(r,t),at:s,title:e.title||"Untitled post",detail:[i,n.note.toLowerCase()].filter(Boolean).join(", "),kind:"post",accountId:e.profileIds?.[0]||null,status:e.status,tone:o?"danger":n.tone,note:o?"Caption missing":n.note,thumb:e.coverUri||e.remoteMedia?.thumbnailUrl||null,uri:`social://post/${e.id}`,postId:e.id,seriesId:typeof e.series=="string"&&e.series?e.series:null}},Hp=(e,t,s="")=>{let r=Xt(e.at)??0,n=e.mode==="auto";return{id:`edition:${e.seriesId}:${e.at}`,date:Ke(r,t),time:Cs(r,t),at:e.at,title:e.label||e.title,detail:`${e.title} series, ${n?"auto-publish":"review first"}`,kind:"edition",accountId:e.accountId||null,status:e.status,tone:n?"info":"warning",note:n?"Auto":"Review",thumb:null,uri:e.postId?`social://post/${e.postId}`:s,postId:e.postId||null,seriesId:e.seriesId}},Kp=(e,{source:t,space:s,kind:r,tz:n})=>{let o=Xt(e.at)??0;return{id:`${t}:${e.id}`,date:Ke(o,n),time:Cs(o,n),at:e.at,title:e.title,detail:e.detail||"",kind:"entry",accountId:null,status:"",tone:"default",note:r?.label||e.kind,thumb:e.thumb||null,uri:e.uri||"",postId:null,seriesId:null,space:s,icon:r?.icon||"calendar",color:r?.color||""}},Yp=({days:e,events:t,cadence:s=null,openSlots:r,bestHours:n=null,today:o})=>{if(!r)return[];let i=qp(s),a=e.filter(d=>d.date>=o).map(d=>ha(d.date,t,s,{bestHours:n}).map(p=>({date:d.date,time:p}))),c=[];for(let d=0;c.length<r&&a.some(p=>p.length>d);d++)for(let p of a)p[d]&&c.length<r&&c.push(p[d]);return c.map(({date:d,time:p})=>({id:`slot:${d}:${p}`,date:d,time:p,title:"Open slot",kind:"slot",reason:i.includes(p)?`${p} is free`:n?`${p} suggested from your best hours`:`${p} is open`}))};var Nw=(e,t)=>{let s=W.audienceTz(),r=xe(t||new Date().toISOString(),s),n=Date.parse(r.from),o=Date.parse(r.to),i=(e||[]).filter(f=>{let y=Date.parse(f.postedAt||"");return f.status==="posted"&&y>=n&&y<o}),a=fn(e||[],s),c=W.positioningCached()?.cadence?.postsPerWeek,d=i.map(f=>{let y=K(f),v=y?`${se(y.views)} views`:"no metrics yet",w=Wt(f);return w&&w.key!=="views"&&(v+=`, ${w.formatted} ${w.label.toLowerCase()}`),`- ${f.title||"Untitled"} (${v})`}).join(`
`),p=c?` of ${c} planned`:"",g=Es.map(({heading:f})=>`## ${f}

-
`).join(`
`);return`## This week

- Posts published: ${i.length}${p}
- All-time average: ${se(a.avgViews)} views and ${vt(a.avgER)} engagement over ${a.withMetrics} measured posts

### Published this week

${d||"- Nothing published this week."}

${g}`},Bn=e=>xe(e||new Date().toISOString(),W.audienceTz()).start,fa=async({week:e=Bn()}={})=>{let s=(await Rn(a=>xe(a,W.audienceTz()).start)).find(a=>a.week===e);if(s)return{path:s.path,week:e,created:!1};let r=`reviews/${e}-weekly`,n=r,o=2;for(;await re(`${n}.md`)!==null;)n=`${r}-${o++}`;let i={id:n.split("/").pop(),type:"review",title:`Week ${hr(e)}, ${Ds(e)}`,week:e,tags:["review"],body:Nw(A.listPosts(),e)};return await we.snapshot([Ue(`${n}.md`)],"Start the weekly review",()=>Ie(`${n}.md`,je(i))),{path:n,week:e,created:!0}},jw=async e=>{let t=await re(`${e}.md`);return t===null?null:Ae(t)},Gp=async(e,t)=>{let s=await jw(e);if(!s)throw new Error(`The review "${e}" is missing.`);let r={...s,body:t(String(s.body||""))};await we.snapshot([Ue(`${e}.md`)],"Save the review",()=>Ie(`${e}.md`,je(r)))};var zw=["series","planning","insights"];var Qp=()=>zw;var ga=864e5,Fw=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*ga).toISOString().slice(0,10),Uw=e=>e.length===1?`@${String(e[0].handle||e[0].displayName).replace(/^@+/,"")}`:e.length===2?"both accounts":e.length?"all accounts":"no accounts yet",Vw=e=>e instanceof Error?e.message:String(e),Bw=()=>{let e=jo("studio").insights;return typeof e?.preset=="string"?e.preset:"creator"},qw=nt({name:"insights",props:{posts:[],profiles:[],experiments:[],period:"30",accountDays:{},reviews:[],selectedWeek:"",goals:[],achievements:{unlocked:{}},theme:null,growthState:null,progression:null},sync:{period:{to:"local",key:"insights_period"}},_inflight:null,_restart:!1,connected(){let e=()=>this.refresh().catch(()=>{});return this.$own([Te.on(e),fe(Pe,e),A.$state.subscribe("profiles",e)]),e()},refresh(){return this._inflight?(this._restart=!0,this._inflight):(this._inflight=(async()=>{if((await ce()).ready)do this._restart=!1,await this._load();while(this._restart)})().finally(()=>{this._inflight=null}),this._inflight)},async _load(){let e=A.listPosts(),t=A.listProfiles(),[s,r,n,o,i]=await Promise.all([lp(Bw()),hp(),gp(),Promise.all(t.map(d=>rr(d.id))),Rn(d=>Bn(d))]),a=xp(s,{posts:e,profiles:t}),c=$p(a,n);if(c.length){let d=new Date().toISOString();for(let p of c)n.unlocked[p.id]=d;await bp(n);for(let p of c)q.notify({title:`Milestone reached: ${p.label}`,body:"Logged on your achievements wall.",kind:"info"})}this.posts=e,this.profiles=t,this.experiments=A.listExperiments(),this.accountDays=Object.fromEntries(o.map(d=>[d.profileId,d.days])),this.reviews=i,this.goals=r,this.achievements=n,this.theme=s,this.growthState=a,this.progression=kp(s,n)},periodDays(){return ca(this.period)},setPeriod(e){return this.period=String(ca(e)),this.period},_scoped(){let e=A.scopeProfile(),t=this.posts.filter(r=>A.inScope(r)),s=e?this.profiles.filter(r=>r.id===e.id):this.profiles;return{posts:t,profiles:s,accounts:s.map(r=>this.accountDays[r.id]||{})}},results(e=Date.now()){let{posts:t,profiles:s,accounts:r}=this._scoped(),n=this.periodDays();return{stats:jp({posts:t,profiles:s,accounts:r,days:n,now:e}),months:zp(s,e),works:Fp(t,{tz:W.audienceTz()}),posts:Fn(t,e-n*ga,e+1)}},currentWeek(){return Bn()},selectWeek(e){this.selectedWeek=e},weekSummary(e,t=Date.now()){let{posts:s,profiles:r,accounts:n}=this._scoped(),o=W.audienceTz(),i=xe(e,o,0,t),a=Date.parse(i.from),c=Date.parse(i.to),d=Vn({posts:s,cadence:W.positioningCached()?.cadence??null,now:t,tz:o,day:i.start}),p=i.days.map(_=>_.date),g=p.map(_=>Fw(_,-7)),f=Fn(s,a,c),y=n.some(_=>Object.keys(_).length>0),v=y?da(n,p):f.reduce((_,m)=>_+m.reach,0),w=y?da(n,g):Fn(s,a-7*ga,a).reduce((_,m)=>_+m.reach,0);return{start:i.start,number:hr(i.start),range:Ds(i.start),accounts:Uw(r),posted:d.posted,target:d.target,followers:Jt(r,Math.min(c,t))-Jt(r,a),reach:v,reachChange:Os(v,w,"percent"),bestPost:f[0]?.post??null,bestReach:f[0]?.reach??0,hookPost:f.find(_=>String(_.post.hook||"").trim())?.post??null,editions:this._editions(a,c)}},_editions(e,t){return Qp().includes("series")?Z.listSeries().filter(s=>A.scope==="all"||s.accountId===A.scope).flatMap(s=>Z.pastEditions(s)).filter(s=>{let r=Date.parse(s.publishedAt||s.at);return r>=e&&r<t}).length:null},async saveReview(e,t){let{path:s}=await fa({week:e});return await Gp(s,r=>Sp(r,t)),await this.refresh(),s},async startWeeklyReview(){let e=await fa();return this.selectWeek(e.week),N("insights://reviews"),e},async addGoal(e){try{await Zi([...this.goals,fp(e)]),await this.refresh()}catch(t){q.message(Vw(t),{kind:"error"})}},async removeGoal(e){await Zi(this.goals.filter(t=>t.id!==e)),await this.refresh()}}),le=qw;var Ww=e=>q.message(e instanceof Error?e.message:String(e),{kind:"error"}),Hw=()=>[pe("insights.openResults",()=>N("insights://results"),{title:"Open results",icon:"chart-bar",palette:!0}),pe("insights.openReviews",()=>N("insights://reviews"),{title:"Open reviews",icon:"refresh-cw",palette:!0}),pe("insights.openGoals",()=>N("insights://goals"),{title:"Open goals",icon:"target"}),pe("insights.openLog",()=>N("insights://log"),{title:"Log metrics",icon:"clipboard-list"}),pe("insights.startWeeklyReview",()=>le.startWeeklyReview().catch(Ww),{title:"Start weekly review",icon:"plus",palette:!0})],Jp={name:"insights",routes:{"/insights":{view:"insights-results-view"},"/insights/results":{view:"insights-results-view"},"/insights/reviews":{view:"insights-reviews-view"},"/insights/goals":{view:"insights-goals-view"},"/insights/log":{view:"insights-journal-view"}},sections:[{id:"insights",title:"Insights",icon:"chart-line",path:"/insights",order:34}],addresses:{fixed:[{uri:"insights://results",path:"/insights/results"},{uri:"insights://dashboard",path:"/insights/results"},{uri:"insights://reviews",path:"/insights/reviews"},{uri:"insights://goals",path:"/insights/goals"},{uri:"insights://log",path:"/insights/log"}]},controllers:[le],register(){return Hw()}};var Kw="posts",pt="files",Yw=1,ba=e=>new Promise((t,s)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>s(e.error)}),ya=class{#s=null;#t(){return this.#s??=new Promise((t,s)=>{let r=indexedDB.open(Kw,Yw);r.onupgradeneeded=()=>{r.result.objectStoreNames.contains(pt)||r.result.createObjectStore(pt)},r.onsuccess=()=>t(r.result),r.onerror=()=>s(r.error)}),this.#s}async#e(t){let s=await this.#t();return await ba(t(s.transaction(pt,"readonly").objectStore(pt)))}async read(t){let s=await this.#e(r=>r.get(t));return s===void 0?null:typeof s=="string"?s:await s.text()}async readBlob(t){let s=await this.#e(r=>r.get(t));return s===void 0?null:typeof s=="string"?new Blob([s]):s}async write(t,s){let r=await this.#t();await ba(r.transaction(pt,"readwrite").objectStore(pt).put(s,t))}async delete(t){let s=await this.#t(),r=`${t.replace(/\/+$/,"")}/`,n=await ba(s.transaction(pt,"readonly").objectStore(pt).getAllKeys()),o=s.transaction(pt,"readwrite");for(let i of n)typeof i=="string"&&(i===t||i.startsWith(r))&&o.objectStore(pt).delete(i);await new Promise(i=>{o.oncomplete=()=>i(void 0),o.onerror=()=>i(void 0)})}async list(t){let s=t.replace(/\/+$/,""),r=s===""?"":`${s}/`,n=await this.#e(a=>a.getAllKeys()),o=new Set;for(let a of n){if(typeof a!="string"||!a.startsWith(r))continue;let c=a.slice(r.length),d=c.indexOf("/");c!==""&&o.add(d<0?c:c.slice(0,d))}let i=[];for(let a of[...o].sort()){let c=s===""?a:`${s}/${a}`,d=await this.readBlob(c);i.push({path:c,name:a,kind:d===null?"dir":"file",size:d?.size??0,modified:0})}return i}async exists(t){if(await this.#e(o=>o.get(t))!==void 0)return!0;let r=await this.#e(o=>o.getAllKeys()),n=`${t.replace(/\/+$/,"")}/`;return r.some(o=>typeof o=="string"&&o.startsWith(n))}},Zp=()=>typeof indexedDB>"u"?new Qr:new ya,wa=(e,t,s)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900"><rect width="720" height="900" fill="${t}"/><rect y="560" width="720" height="340" fill="${s}"/><text x="360" y="780" text-anchor="middle" font-family="sans-serif" font-size="56" font-weight="700" fill="#ffffff">${e}</text></svg>`)}`,ye=(e,t)=>{let s=new Date;return s.setUTCDate(s.getUTCDate()+e),s.setUTCHours(t,0,0,0),s.toISOString()},gr=wa("Sunrise run","#f97316","#d80073"),Xp=wa("The beaches","#0ea5e9","#22c55e"),em=async(e,t)=>{if((await e.list(`${t}/posts`)).length>0)return;let r=new Date().toISOString(),n=(o,i)=>e.write(`${t}/${o}.md`,je(i));await n("accounts/maya-makes",{type:"social-profile",id:"prof_maya",platform:"instagram",handle:"maya.makes",displayName:"Maya Makes",followerSnapshots:[{at:ye(-30,12),count:1820},{at:ye(-1,12),count:1974}],createdAt:ye(-90,12),updatedAt:r,body:"Weekend trips around Rio, made at home."}),await n("posts/sunrise-run",{type:"social-post",id:"post_sunrise",title:"Sunrise run at Ipanema",status:"posted",format:"single",postedAt:ye(-1,18),profileIds:["prof_maya"],assets:[gr],coverUri:gr,tags:["rio","running"],series:"Weekend agenda",metrics:[{at:ye(0,8),views:12800,likes:940,comments:61,saves:120,reach:15200}],createdAt:ye(-4,12),updatedAt:ye(-1,18),body:"Six kilometres before the beach filled up. The light at six is the whole point."}),await n("posts/beaches-carousel",{type:"social-post",id:"post_beaches",title:"The three beaches locals go to",status:"posted",format:"carousel",carouselSlug:"beaches",postedAt:ye(0,9),profileIds:["prof_maya"],assets:[Xp,gr,wa("Carousel 3","#22c55e","#0ea5e9")],coverUri:Xp,tags:["rio","beaches"],series:"Weekend agenda",metrics:[{at:ye(0,10),views:21400,likes:1680,comments:133,saves:410,reach:24800}],createdAt:ye(-6,12),updatedAt:ye(-3,12),body:"A carousel made in Carousel, framed and handed to Posts as three slides."}),await n("posts/friday-costs",{type:"social-post",id:"post_friday",title:"What a Friday costs",status:"scheduled",format:"single",scheduledAt:ye(3,9),profileIds:["prof_maya"],assets:[gr],coverUri:gr,tags:["rio"],metrics:[],createdAt:ye(-1,9),updatedAt:ye(-1,9),body:"The receipts from one Friday: transport, food, the beach kiosk."}),await n("series/weekend-agenda",{type:"series",id:"ser_weekend",title:"Weekend agenda",accountId:"prof_maya",sourceId:"list",sourceOptions:{},cadence:{every:"week",weekday:5,time:"18:00",tz:"America/Sao_Paulo",day:1,anchor:""},mode:"review",leadTimeHours:20,enabled:!0,minItems:3,editions:[],createdAt:ye(-20,12),updatedAt:r,body:"Three places worth the trip, every Friday."}),await n("ideas/sunrise-swim",{type:"idea",id:"idea_sunrise_swim",title:"Sunrise swim at Diabo",stage:"scripted",hook:"The beach before the city wakes",topic:"Rio mornings",accountId:"prof_maya",format:"reel",shotList:[{text:"Wide of the sand",done:!1},{text:"Close on the water",done:!1}],source:"manual",score:7,createdAt:ye(-2,8),updatedAt:ye(-2,8),body:"Open on the empty sand, cut to the first swimmer."})};var qn="Posts",Gw="media",va="Documents/Posts",Qw="Media",Jw=6;Rr(Mu.addresses??{});Rr(ip.addresses??{});Rr(Jp.addresses??{});var mt=null,tm=(e,t,s)=>{let r=new Jr(t,s),n=new Map,o=d=>{let p=n.get(d);if(p!==void 0)return p;try{let f=r.libraryHashFromUri(d);if(f!==null)return f}catch{}let g=/\/library\/([a-f0-9]+)\b/i.exec(d);return g?g[1]:null},i=async()=>{if(e===null)return[];try{let d=at(await e.request("library.list",[{limit:300}]));return(Array.isArray(d.items)?d.items:[]).map(g=>{let f=at(g),y=Ce(f.hash),v=Ce(f.url),w=Ce(f.name)||Ce(f.title)||y,_=Xr(w);return n.set(v,y),{uri:v,hash:y,name:w,title:Ce(f.title)||w,kind:Ce(f.kind)||Uo(_),ext:_,size:typeof f.size=="number"?f.size:0,mimeType:Ce(f.mime),...typeof f.width=="number"?{width:f.width}:{},...typeof f.height=="number"?{height:f.height}:{},...typeof f.duration=="number"?{duration:f.duration}:{}}})}catch{return[]}};return{library:{importToLibrary:d=>r.importToLibrary(d),removeFromLibrary:d=>r.removeFromLibrary(d),async mediaItems(){let[d,p]=await Promise.all([i(),r.mediaItems()]);return[...d,...p]},libraryHashFromUri:o,async readTranscript(){return null},importerFor:()=>null,runImporter:async()=>null},pick:async()=>{if(e===null)return[];try{let d=at(await e.request("media.pick",[{kinds:["image","video"]}])),p=Array.isArray(d.items)?d.items:[],g=[];for(let f of p){let y=at(f),v=Ce(y.url);if(v==="")continue;let w=Ce(y.name)||Ce(y.title)||"asset",_=Xr(w);g.push({uri:v,kind:Ce(y.kind)||Uo(_),ext:_,name:w})}return g}catch{return[]}}}},Xw=async()=>{let e=Zp(),t=tm(null,e,qn);zo({files:e,root:qn,media:Gw,config:{title:"Posts",folders:[qn]},library:t.library,social:{providers:{instagram:Dt()}}}),await em(e,qn);let s=await Wr();if(s===null||await yc(s)<Jw||!wc(s,"files:documents"))return;let r=vc(s),n=tm(s,r,va);zo({files:r,root:va,media:Qw,config:{title:"Posts",folders:[va]},library:n.library,social:{providers:{instagram:Dt()}}}),mt!==null&&(mt.pick=n.pick)},xa=()=>(mt!==null||(mt={ready:Promise.resolve(),pick:null},mt.ready=Xw()),mt.ready),sm=async()=>(await xa(),mt===null||mt.pick===null?[]:await mt.pick());var rm=typeof window>"u"?null:mc({id:"posts",name:"Posts"});rm!==null&&Reflect.set(window,"__dev",rm);typeof window<"u"&&await xa();if(typeof window<"u"){let e=await Wr();e!==null&&hc(e)}var nm=nc({name:"posts",host:"web",base:"/",scheme:"dark",root:"app-root",locale:"en",utilities:!0,theme:Gr(Yr("night"))});var Zw=e=>{let t=Object.entries(e);if(!t.some(([,r])=>r.sync))return e;let s=Object.fromEntries(t.map(([r,n])=>[r,n.sync?{...n,attribute:!1}:n]));return!s.dataPending&&t.some(([,r])=>r.sync&&r.query)&&(s.dataPending=u.boolean({defaultValue:!1})),s},om={name:"syncProps",props:Zw,test:({component:e})=>Object.values(e.properties||{}).some(t=>t.sync),events:{connected:({instance:e,component:t})=>{let s=e;e.$own(Object.entries(t.properties||{}).filter(([,r])=>r.sync).map(([r,n])=>Tl({store:e.$state,key:r,prop:n,host:s}).unbind))}}};V.use(om);var ev=e=>typeof e=="function"&&e.prototype instanceof V,j=(e,t)=>{if(ev(t)){V.register(e,t);return}V.define(t)};var im=T({tag:"lc-badge",props:{variant:"default",size:"md",outline:u.boolean(),soft:u.boolean(),dot:u.boolean(),corner:u.boolean(),place:u.string({defaultValue:"",enum:["","top-right","bottom-right","bottom-left","top-left"]}),primary:u.boolean(),secondary:u.boolean(),success:u.boolean(),danger:u.boolean(),warning:u.boolean(),info:u.boolean()},style:!0});var tv=[[1e12,"T"],[1e9,"B"],[1e6,"M"],[1e3,"K"]],lm=e=>{let t=Math.abs(e);for(let[s,r]of tv)if(t>=s)return`${am(e/s)}${r}`;return am(e)},am=e=>String(Number(e.toFixed(Math.abs(e)>=100?0:1))),cm=(e,t=4)=>{if(!(e>0))return t;let s=e/t,r=10**Math.floor(Math.log10(s));return([1,2,2.5,5,10].map(o=>o*r).find(o=>o>=s-1e-9)??10*r)*t};var dm=T({tag:"lc-bar-chart",style:!0,props:{data:u.array({defaultValue:[]}),height:200,variant:u.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error","info"]}),showLabels:!0,showValues:!1,horizontal:!1,gap:4,currentIndex:-1,showAxis:u.boolean(),formatValue:u.object({attribute:!1,defaultValue:null}),callout:u.string()},_format(e){return this.formatValue?this.formatValue(e):lm(e)},_bars(e,t){return this.data.map((s,r)=>{let n=s.value||0,o=r===this.currentIndex,i=o?"current":n?"filled":"empty",a=`${n/e*100}%`,c=o&&this.callout&&!this.horizontal;return this.horizontal?l`
          <div class="bar-group" data-state=${i}>
            ${t?l`<span class="bar-label" title=${s.label}>${s.label}</span>`:""}
            <div class="bar-track"><div class="bar" style=${`width:${a}`} title="${s.label}: ${n}"></div></div>
            ${this.showValues||o?l`<span class="bar-value">${n}</span>`:""}
          </div>`:l`
        <div class="bar-group" data-state=${i}>
          ${(this.showValues||o)&&!c?l`<span class="bar-value">${n}</span>`:""}
          <div
            class="bar"
            style=${`height:${a}`}
            title="${s.label}: ${n}"
          >${c?l`<span class="bar-callout">${this.callout}</span>`:""}</div>
          ${t?l`<span class="bar-label" title=${s.label}>${s.label}</span>`:""}
        </div>`})},render(){if(!this.data.length)return l`<div class="bar-chart-empty">${U("lc-chart","noData")}</div>`;let e=Math.max(...this.data.map(o=>o.value||0),1),t=`bar-chart bar-chart-${this.variant}${this.horizontal?" is-horizontal":""}`,s=this.callout&&!this.horizontal&&this.data[this.currentIndex]?" has-callout":"";if(!this.showAxis||this.horizontal)return l`
        <div
          class=${t+s}
          style="height:${this.horizontal?"auto":`${this.height}px`};gap:${this.gap}px"
        >
          ${this._bars(e,this.showLabels)}
        </div>`;let r=cm(e),n=[0,1,2,3,4].map(o=>({value:r*o/4,at:o*25}));return l`
      <div class="bar-chart-frame${s}" style="height:${this.height}px">
        <div class="bar-axis">
          ${n.map(o=>l`<span class="bar-tick" style="bottom:${o.at}%">${this._format(o.value)}</span>`)}
        </div>
        <div class="bar-plot">
          ${n.map(o=>l`<span class="bar-gridline" style="bottom:${o.at}%"></span>`)}
          <div class=${t} style="height:100%;gap:${this.gap}px">
            ${this._bars(r,!1)}
          </div>
        </div>
      </div>
      ${this.showLabels?l`<div class="bar-chart-labels" style="gap:${this.gap}px">
            ${this.data.map((o,i)=>l`<span class="bar-label" data-state=${i===this.currentIndex?"current":""} title=${o.label}>${o.label}</span>`)}
          </div>`:""}`}});var sv=(e,t,s)=>{if(!e.isRecurring)return[];let r=[],n=new Date(t),o=new Date(s),i=e.recurrenceEndDate?new Date(e.recurrenceEndDate):new Date(n.getTime()+31536e6),a=new Date(e.date),c=(p,g,f)=>{switch(g.recurrencePattern){case"daily":return!0;case"weekly":return p.getDay()===f.getDay();case"monthly":return p.getDate()===f.getDate();case"custom":return g.recurrenceDays?.includes(p.getDay());default:return!1}},d=(p,g)=>{switch(g){case"daily":p.setDate(p.getDate()+1);break;case"weekly":p.setDate(p.getDate()+7);break;case"monthly":p.setMonth(p.getMonth()+1);break;case"custom":p.setDate(p.getDate()+1);break}};for(;n<=o&&n<=i;)c(n,e,a)&&r.push({...e,id:`${e.id}-${De(n)}`,date:De(n),recurrenceParentId:e.id,isRecurring:!1}),d(n,e.recurrencePattern);return r},_a=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate(),De=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Hn=e=>{let[t,s,r]=String(e).split("-").map(Number);return new Date(t,(s||1)-1,r||1)},Wn=e=>/^\d{4}-\d{2}-\d{2}$/.test(e)?Hn(e):new Date(e),Sa=e=>De(Wn(e.date)),$a=e=>{let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()-e.getDay());return Array.from({length:7},(s,r)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()+r))},rv=e=>{let t=new Date,s=new Date(t.getTime()+6048e5);return e>=t&&e<=s},nv=(e,t)=>{let s=Hn(e),r=new Date;r.setHours(0,0,0,0);let n=new Date(r);return n.setDate(n.getDate()+1),_a(s,r)?"TODAY":_a(s,n)?"TOMORROW":rv(s)?s.toLocaleDateString(t,{weekday:"long"}).toUpperCase():s.toLocaleDateString(t,{month:"short",day:"numeric"}).toUpperCase()},um=e=>e.reduce((t,s)=>({...t,[Sa(s)]:[...t[Sa(s)]||[],s]}),{}),ka=(e,t,s)=>{let r=new Date(e);r.setHours(0,0,0,0);let n=new Date(t);n.setHours(23,59,59,999);let o=[];return s.forEach(i=>{if(i.isRecurring)o.push(...sv(i,r,n));else{let a=Wn(i.date);a>=r&&a<=n&&o.push(i)}}),o.sort((i,a)=>Wn(i.date).getTime()-Wn(a.date).getTime())},ov=(e,t,s)=>new Date(t,e,1).toLocaleDateString(s,{month:"long",year:"numeric"}).toUpperCase(),iv=(e,t,s)=>{let r=[],n=new Date(e,t,1),o=new Date(e,t+1,0),i=n.getDay(),a=o.getDate(),c=new Date;c.setHours(0,0,0,0);let d=um(s);for(let g=i-1;g>=0;g--){let f=new Date(e,t,-g),y=De(f);r.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:d[y]||[]})}for(let g=1;g<=a;g++){let f=new Date(e,t,g),y=De(f);f.setHours(0,0,0,0),r.push({date:f,day:g,isCurrentMonth:!0,isToday:f.getTime()===c.getTime(),events:d[y]||[]})}let p=42-r.length;for(let g=1;g<=p;g++){let f=new Date(e,t+1,g),y=De(f);r.push({date:f,day:f.getDate(),isCurrentMonth:!1,isToday:!1,events:d[y]||[]})}return r},pm=T({tag:"lc-calendar",style:!0,props:{events:u.array({defaultValue:[]}),viewMode:u.string({defaultValue:"month",enum:["list","month","week"]}),currentMonth:u.number(new Date().getMonth()),currentYear:u.number(new Date().getFullYear()),selectedDate:"",showDayPanel:!1,dayPanel:!0,showViewToggle:!0,showNavigation:!0,showTodayButton:!0,locale:"en",monthsAhead:3,renderEvent:u.function(),onDayDrop:u.function()},_handleDayDrop(e,t){t.preventDefault();let s=t.dataTransfer?.getData("text/plain");if(!s)return;let r=De(e.date);this.onDayDrop?.(r,s,t)},getEventsForCalendar(){if(this.viewMode==="list"){let s=new Date,r=new Date(s);return r.setMonth(r.getMonth()+this.monthsAhead),ka(s,r,this.events)}if(this.viewMode==="week"){let s=$a(this._weekAnchor());return ka(s[0],s[6],this.events)}let e=new Date(this.currentYear,this.currentMonth-this.monthsAhead,1),t=new Date(this.currentYear,this.currentMonth+this.monthsAhead+1,0);return ka(e,t,this.events)},handleNav(e){e===-1?this.currentMonth===0?(this.currentMonth=11,this.currentYear--):this.currentMonth--:this.currentMonth===11?(this.currentMonth=0,this.currentYear++):this.currentMonth++,this.showDayPanel=!1,this.$emit("month-change",{month:this.currentMonth,year:this.currentYear})},_weekAnchor(){return this.selectedDate?Hn(this.selectedDate):new Date},handleWeekNav(e){let t=this._weekAnchor();t.setDate(t.getDate()+e*7),this.selectedDate=De(t);let s=$a(t);this.$emit("week-change",{start:De(s[0]),end:De(s[6])})},handleWeekDayClick(e){let t=De(e.date);this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleTodayClick(){let e=new Date;this.viewMode==="week"&&(this.selectedDate=De(e)),this.currentMonth=e.getMonth(),this.currentYear=e.getFullYear(),this.showDayPanel=!1},handleViewToggle(e){this.viewMode=e},handleDayClick(e){let t=De(e.date),s=e.events.length>0;this.dayPanel?this.selectedDate===t?this.showDayPanel=!this.showDayPanel&&s:(this.selectedDate=t,this.showDayPanel=s):this.selectedDate=t,this.$emit("day-click",{date:t,events:e.events})},handleClosePanel(){this.showDayPanel=!1},handleEventClick(e,t){t?.stopPropagation(),this.$emit("event-click",{event:e})},getEventsForSelectedDay(){return this.selectedDate?this.getEventsForCalendar().filter(e=>Sa(e)===this.selectedDate):[]},render(){let e=this.getEventsForCalendar(),t=um(e);return l`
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
    `},renderWeekView(e){let t=new Date,s=$a(this._weekAnchor()),r=new Intl.DateTimeFormat(this.locale,{month:"short",day:"numeric",year:"numeric"}).formatRange(s[0],s[6]),n=!!this.onDayDrop;return l`
      <div class="week-view" part="lc-calendar-week-view">
        ${this.showNavigation?l`
          <div class="grid-header" part="lc-calendar-header">
            <button type="button" @click=${()=>this.handleWeekNav(-1)} class="nav-btn" part="lc-calendar-nav-btn lc-calendar-nav-btn-prev">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <h2 class="month-label" part="lc-calendar-month-label lc-calendar-week-label">${r}</h2>
            <button type="button" @click=${()=>this.handleWeekNav(1)} class="nav-btn" part="lc-calendar-nav-btn lc-calendar-nav-btn-next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        `:null}
        ${s.map(o=>{let i=De(o),a={date:o,day:o.getDate(),isCurrentMonth:!0,isToday:_a(o,t),events:e[i]||[]},c=this.selectedDate===i;return l`
            <div
              class="week-day"
              part="lc-calendar-week-day ${a.isToday?"lc-calendar-week-day-today":""} ${c?"lc-calendar-week-day-selected":""}"
              data-date=${i}
              @click=${()=>this.handleWeekDayClick(a)}
              @dragover=${n?d=>{d.preventDefault(),d.dataTransfer&&(d.dataTransfer.dropEffect="move")}:null}
              @drop=${n?d=>this._handleDayDrop(a,d):null}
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
        ${t.map(s=>{let r=e[s],n=nv(s,this.locale);return l`
            <div class="list-section" part="lc-calendar-list-section">
              <h2 class="list-section-title" part="lc-calendar-list-section-title">${n}</h2>
              <div class="list-items">
                ${r.map(o=>l`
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
    `},renderGridView(e){let t=iv(this.currentYear,this.currentMonth,e),s=ov(this.currentMonth,this.currentYear,this.locale),r=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];return l`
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
            ${r.map(n=>l`<div class="weekday" part="lc-calendar-weekday">${n}</div>`)}
          </div>
          <div class="days-grid" part="lc-calendar-days-grid">
            ${t.map(n=>{let o=this.selectedDate===De(n.date),i=n.events.length>0,a=!!this.onDayDrop;return l`
                <div
                  @click=${()=>this.handleDayClick(n)}
                  @dragover=${a?c=>{c.preventDefault(),c.dataTransfer&&(c.dataTransfer.dropEffect="move")}:null}
                  @drop=${a?c=>this._handleDayDrop(n,c):null}
                  class="day-cell ${n.isToday?"today":""} ${o?"selected":""} ${n.isCurrentMonth?"":"other-month"} ${i?"has-events":""}"
                  part="lc-calendar-day ${n.isToday?"lc-calendar-day-today":""} ${o?"lc-calendar-day-selected":""} ${n.isCurrentMonth?"":"lc-calendar-day-other-month"}"
                >
                  <span class="day-number" part="lc-calendar-day-number">${n.day}</span>
                  ${i?l`
                        <div class="day-events" part="lc-calendar-day-events">
                          ${n.events.slice(0,2).map(c=>this.renderEvent?this.renderEvent(c):l`
                                  <div
                                    class="event-indicator"
                                    part="lc-calendar-event"
                                    data-category="${c.category||""}"
                                  >
                                    ${c.title.length>12?c.title.substring(0,12)+"...":c.title}
                                  </div>
                                `)}
                          ${n.events.length>2?l`<div class="more-events" part="lc-calendar-more-events">+${n.events.length-2} more</div>`:null}
                        </div>
                      `:null}
                </div>
              `})}
          </div>
        </div>

        ${this.showDayPanel?this.renderDayDetailPanel():null}
      </div>
    `},renderDayDetailPanel(){let e=this.getEventsForSelectedDay(),s=Hn(this.selectedDate).toLocaleDateString(this.locale,{weekday:"long",month:"short",day:"numeric"}).toUpperCase();return l`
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
          ${e.length===0?l`<p class="panel-empty" part="lc-calendar-panel-empty">${U("lc-calendar","noneThisDay")}</p>`:e.map(r=>l`
                  <div
                    @click=${n=>this.handleEventClick(r,n)}
                    class="panel-item"
                    part="lc-calendar-panel-item"
                    data-category="${r.category||""}"
                  >
                    ${r.image?l`<img
                          src="${r.image}"
                          alt="${r.title}"
                          class="panel-item-image"
                          part="lc-calendar-panel-item-image"
                        />`:null}
                    <div class="panel-item-content" part="lc-calendar-panel-item-content">
                      <div class="panel-item-header">
                        <h4 class="panel-item-title" part="lc-calendar-panel-item-title">${r.title}</h4>
                        ${r.recurrenceParentId?l`<span class="recurring-badge" part="lc-calendar-recurring-badge">🔁</span>`:null}
                      </div>
                      <p class="panel-item-meta" part="lc-calendar-panel-item-meta">
                        ${r.time||""} ${r.venue||r.address?`\u2022 ${r.venue||r.address}`:""}
                      </p>
                    </div>
                  </div>
                `)}
        </div>
      </div>
    `}});var mm=T({tag:"lc-container",style:!0,props:{padding:u.string({defaultValue:"md",enum:["none","sm","md","lg"]}),overflow:u.string({enum:["visible","hidden","auto","scroll"]}),variant:u.string({enum:["default","filled","outlined","elevated"]})}});var hm=T({tag:"lc-device",props:{device:u.string({defaultValue:"iphone",enum:["iphone","android","ipad","desktop"]}),width:"375px",height:"812px",scale:"1",showNotch:!0,showControls:!0},style:!0,updated(){this.style.setProperty("--device-width",this.width),this.style.setProperty("--device-height",this.height),this.style.setProperty("--device-scale",this.scale)},render(){return l`

      <div part="lc-device-container" class="device-container">
        <div part="lc-device-screen" class="device-screen">
          ${this.showNotch&&this.device==="iphone"?l`<div part="lc-device-notch" class="device-notch"></div>`:""}

          <slot></slot>

          ${this.showControls&&this.device==="iphone"?l`<div part="lc-device-home-indicator" class="device-home-indicator"></div>`:""}
        </div>
      </div>
    `}});var fm=T({tag:"lc-draggable",style:!0,props:{"dragged-id":u.string(),handle:"",target:u.string(),onDragged:u.function(),_lastDownTarget:u.object({reactive:!1,defaultValue:null})},connected(){this.setAttribute("draggable","true");let e=(s=>this.handleDragStart(s)),t=(s=>this.handleDragEnd(s));if(this.addEventListener("dragstart",e),this.addEventListener("dragend",t),this.$own(()=>{this.removeEventListener("dragstart",e),this.removeEventListener("dragend",t)}),this.handle){let s=(r=>{this._lastDownTarget=r.target});this.addEventListener("mousedown",s,!0),this.$own(()=>this.removeEventListener("mousedown",s,!0))}},handleDragStart(e){if(this.handle){let t=this.querySelector(this.handle);if(!t||!this._lastDownTarget||!t.contains(this._lastDownTarget))return void e.preventDefault()}e.stopPropagation(),this.classList.add("dragging"),e.dataTransfer.setData("text/plain",this["dragged-id"]||""),e.dataTransfer.effectAllowed="move"},handleDragEnd(e){this.classList.remove("dragging"),this._lastDownTarget=null}});var gm=T({tag:"lc-droparea",style:!0,props:{_dropIndex:u.number({reactive:!1,defaultValue:-1}),onDropped:u.function(),"droparea-id":u.string(),orderable:!1,direction:"vertical"},connected(){this._dropIndex=-1;let e=this.handleDragOver.bind(this),t=this.handleDrop.bind(this),s=this.handleDragEnter.bind(this),r=this.handleDragLeave.bind(this);this.addEventListener("dragover",e),this.addEventListener("drop",t),this.addEventListener("dragenter",s),this.addEventListener("dragleave",r),this.$own(()=>{this.removeEventListener("dragover",e),this.removeEventListener("drop",t),this.removeEventListener("dragenter",s),this.removeEventListener("dragleave",r)})},handleDragOver(e){e.preventDefault(),e.dataTransfer.dropEffect="move",this.classList.add("over"),this.orderable&&!e._handledByOrderable?(e._handledByOrderable=!0,this._updateDropIndex(this.direction==="horizontal"?e.clientX:e.clientY)):this.orderable&&this._hideIndicator()},handleDrop(e){e.preventDefault(),e.stopPropagation(),this.classList.remove("over"),this._hideIndicator();let t=e.dataTransfer.getData("text/plain"),s=this["droparea-id"],r={draggedId:t,targetId:s,event:e,droparea:this,...this.orderable?{index:this._dropIndex}:{}};this.onDropped&&this.onDropped(r),this._dropIndex=-1},handleDragEnter(e){e.preventDefault(),this.classList.add("over")},handleDragLeave(e){e.relatedTarget&&this.contains(e.relatedTarget)||(this.classList.remove("over"),this._hideIndicator())},_getOrderableChildren(){return[...this.children].filter(e=>e.tagName!=="STYLE"&&!e.classList.contains("drop-indicator-line"))},_updateDropIndex(e){let t=this._getOrderableChildren(),s=this.direction==="horizontal",r=t.length;for(let a=0;a<t.length;a++){let c=t[a].getBoundingClientRect();if(s){let d=c.left+c.width/2;if(e<d){r=a;break}}else{let d=c.top+c.height/2;if(e<d){r=a;break}}}this._dropIndex=r;let n=this.getBoundingClientRect(),o;if(t.length===0)o=4;else if(r<t.length){let a=t[r].getBoundingClientRect();o=s?a.left-n.left:a.top-n.top}else{let c=t[t.length-1].getBoundingClientRect();o=s?c.right-n.left:c.bottom-n.top}let i=s?"--drop-indicator-x":"--drop-indicator-y";this.style.setProperty(i,`${o}px`),this.setAttribute("data-dropping","")},_hideIndicator(){this.removeAttribute("data-dropping"),this.style.removeProperty("--drop-indicator-y"),this.style.removeProperty("--drop-indicator-x")}});var bm=(e,t,s=["xs","sm","md","lg","xl","xxl"])=>{let r=_t.breakpoint,n=s.indexOf(r);for(let o=n;o>=0;o--){let i=s[o],a=i==="xs"?t:`${t}-${i}`;if(e.hasAttribute(a))return e.getAttribute(a);if(e[a]!==void 0&&e[a]!==null)return e[a]}return null};var ym=T({tag:"lc-grid",props:{columns:"auto-fit",minColumnWidth:"250px",cols:u.string(),rows:u.string(),gap:u.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl","2xl","3xl"]}),align:u.string({defaultValue:"stretch",enum:["start","center","end","stretch"]}),justify:u.string({defaultValue:"start",enum:["start","center","end","stretch"]}),_effectiveCols:u.string({attribute:!1}),_breakpoint:u.string({reactive:!1,defaultValue:""})},style:!0,connected(){this._breakpoint=_t.breakpoint,this._updateResponsiveCols(),this.$own(_t.subscribe(({breakpoint:e})=>{e!==this._breakpoint&&(this._breakpoint=e,this._updateResponsiveCols())}))},_updateResponsiveCols(){let e=bm(this,"columns");this._effectiveCols=e?String(e):this.columns},render(){let e=this._effectiveCols||this.columns,t=[],s=/^\d+$/.test(e);this.cols?t.push(`--lc-grid-cols: repeat(${this.cols}, 1fr)`):s&&t.push(`--lc-grid-cols: repeat(${e}, 1fr)`),this.rows&&t.push(`--lc-grid-rows: ${this.rows}`),this.minColumnWidth&&t.push(`--lc-grid-min-column-width: ${this.minColumnWidth}`);let r=t.length>0?t.join("; "):"";return l`
      <div part="lc-grid-container" class="grid" style=${r}>
        <slot></slot>
      </div>
    `}});var Aa=/^[a-z][a-z0-9-]*$/,av=/stroke-width="[\d.]+"/g;var lv=({body:e,width:t,height:s},{solid:r=!1,bold:n=!1}={})=>{let o=e.replaceAll("currentColor","#000"),i=r?o.replaceAll('fill="none"','fill="#000"'):o,a=n?i.replace(av,'stroke-width="2.5"'):i;return`data:image/svg+xml,${`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${s}">${a}</svg>`.replace(/\s+/g," ").replaceAll('"',"'").replaceAll("%","%25").replaceAll("#","%23").replaceAll("<","%3C").replaceAll(">","%3E")}`},cv=({body:e})=>e.includes('fill="none"'),dv=({body:e})=>/stroke-width="[\d.]+"/.test(e),wm=(e,t,{solid:s=!1,bold:r=!1}={})=>{if(!Aa.test(e)||s&&!cv(t)||r&&!dv(t))return"";let n=`:where(.lc-icon,lc-icon)[name="${e}"]${s?"[solid]":""}${r?"[bold]":""}`,o=lv(t,{solid:s,bold:r});return s||r?`${n}{--lc-icon-mask:url("${o}")}`:`${n}{--lc-icon-mask:url("${o}");--lc-icon-paint:currentColor}`};var vm=e=>/^\d+$/.test(String(e))?`:where(.lc-icon,lc-icon)[size="${e}"]{--lc-icon-size:${e}px}`:"";var Ia=e=>typeof e=="string"&&Aa.test(e),xm=new Map,Ea=new Set,$m=new Set,br=null,Kn="",km=()=>{let e=globalThis.document;return br||!e||typeof CSSStyleSheet>"u"||(br=new CSSStyleSheet,e.adoptedStyleSheets=[...e.adoptedStyleSheets,br]),br};var uv=e=>{if($m.has(e))return;let t=km();t&&($m.add(e),Kn+=`${vm(e)}
`,t.replaceSync(Kn))},pv=e=>{let t=xm.get(e);return t||xm.set(e,t=ls.load?ls.load(e):Promise.resolve(null)),t},Ta=new Set,mv=(e,t)=>{let s=globalThis.document;if(Ta.has(t)||!s||typeof getComputedStyle!="function"||typeof requestAnimationFrame!="function")return;let r=()=>requestAnimationFrame(()=>{!e.isConnected||e.name!==t||Ta.has(t)||ls.load||getComputedStyle(e).getPropertyValue("--lc-icon-mask").trim()===""&&(Ta.add(t),console.warn(`lc-icon "${t}" has no mask: no stylesheet on the page draws it and no icon loader is configured. In an app, write the name as a literal or list it in a module-level \`icons: [...]\` so the generation adds it.`))});s.readyState==="complete"?r():globalThis.addEventListener("load",r,{once:!0})},_m=(e,t)=>t?`${e}[${t}]`:e,Sm=(e,t)=>["",...e?["solid"]:[],...t?["bold"]:[]],hv=async(e,t,s)=>{let r=await pv(e),n=km();if(!r||!n)return;let o="";for(let i of Sm(t,s)){let a=_m(e,i);if(Ea.has(a))continue;Ea.add(a);let c=wm(e,r,{solid:i==="solid",bold:i==="bold"});c&&(o+=`${c}
`)}o&&(Kn+=o,n.replaceSync(Kn))},Am=T({tag:"lc-icon",style:!0,props:{name:u.string(),solid:u.boolean(),bold:u.boolean(),size:u.string(),color:u.string({enum:["primary","secondary","success","danger","warning","info","inverse"]})},getIcon(e,t=!1,s=!1){if(Ia(e)&&!ls.load&&mv(this,e),!(!Ia(e)||!ls.load||Sm(t,s).every(r=>Ea.has(_m(e,r)))))return _l(hv(e,t,s),"icon").then(()=>{this.isConnected&&this.$requestUpdate()},r=>console.error(`Error drawing icon: ${e}`,r))},willUpdate({changedProps:e}){if(this.applyNumericSize(),e.has("name")||e.has("solid")||e.has("bold"))return this.getIcon(this.name,this.solid,this.bold)},connected(){return this.applyNumericSize(),this.getIcon(this.name,this.solid,this.bold)},applyNumericSize(){this.size&&/^\d+$/.test(this.size)&&uv(this.size)},render(){return this.name&&!Ia(this.name)?this.name:null}});var Im=T({tag:"lc-alert",icons:["circle-check","circle-x","triangle-alert","info","sticky-note","lightbulb"],style:!0,props:{variant:u.string({defaultValue:"default",enum:["default","success","warning","error","info","note","tip"]}),icon:"",title:""},_getIcon(e){let t={success:"circle-check",error:"circle-x",warning:"triangle-alert",info:"info",note:"sticky-note",tip:"lightbulb",default:"info"};return this.icon||t[e]||t.default},render(){return l`
			<div part="lc-alert-alert" class="alert alert-${this.variant}" role="alert">
				<div part="lc-alert-icon" class="alert-icon">
					<lc-icon name=${this._getIcon(this.variant)}></lc-icon>
				</div>
				<div part="lc-alert-content" class="alert-content">
					${this.title?l`<div part="lc-alert-title" class="alert-title">${this.title}</div>`:""}
					<slot></slot>
				</div>
			</div>
		`}});var Tm=8,Em=T({tag:"lc-avatar",props:{src:u.string(),name:u.string(),seed:u.string(),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),shape:u.string({defaultValue:"circle",enum:["circle","square","rounded"]}),status:u.string({enum:["online","offline","busy","away"]}),ring:u.string({defaultValue:"",enum:["","muted","primary","secondary","highlight","bar"]}),icon:"user",_failed:u.boolean({attribute:!1,defaultValue:!1})},style:!0,willUpdate({changedProps:e}){e.has("src")&&(this._failed=!1)},updated({changedProps:e}){if(!(e.has("seed")||e.has("name")||e.has("src")||e.has("_failed")))return;let t=this.seed||this.name;if(!t||this.src&&!this._failed)return this.style.removeProperty("--lc-avatar-fill");let s=[...String(t)].reduce((n,o)=>n+o.charCodeAt(0),0)%Tm,r=Math.round(s*360/Tm);this.style.setProperty("--lc-avatar-fill",`var(--lc-avatar-swatch-${s}, hsl(${r} 60% 85%))`)},getInitials(e){if(!e)return null;let t=e.trim().split(/\s+/);return t.length===1?t[0].substring(0,2).toUpperCase():(t[0][0]+t[t.length-1][0]).toUpperCase()},render(){let e=this.getInitials(this.name);return l`
      ${this.src&&!this._failed?l`<img src="${this.src}" alt="${this.name||U("lc-avatar","alt")}" @error=${()=>{this._failed=!0}} />`:e?l`<span class="initials">${e}</span>`:l`<lc-icon name=${this.icon}></lc-icon>`}
      ${this.status?l`<span class="status status--${this.status}"></span>`:""}
    `}});var Dm=T({tag:"lc-card",extends:"lc-container",style:!0,props:{padding:u.string({defaultValue:"sm",enum:["none","xs","sm","md","lg"]}),borderWidth:u.string({defaultValue:"1",enum:["none","0","1","2","3"]}),borderStyle:u.string({defaultValue:"solid",enum:["solid","dashed","dotted"]}),shadow:u.string({defaultValue:"none",enum:["none","sm","md","lg"]}),hover:!1,gap:u.string({defaultValue:"md",enum:["none","xs","sm","md","lg","xl"]}),href:"",icon:u.string(),heading:u.string(),ariaLabel:u.string()},_click(e){if(!this.href)return;let t=e.composedPath(),s=this.querySelector(":scope > a[part~=lc-card-link]"),r=s?t.indexOf(s):-1;if(t.slice(0,r===-1?t.length:r).some(o=>o instanceof Element&&o.matches("button, a[href], lc-button, input, select, textarea, label, [role=button]")))return void e.preventDefault();Qe.click(e)},render(){let e=l`
      ${this.heading||this.icon?l`<div part="lc-card-header lc-card-header-row">
              ${this.icon?l`<span part="lc-card-icon"><lc-icon name=${this.icon} size="14"></lc-icon></span>`:P}
              ${this.heading?l`<span part="lc-card-heading">${this.heading}</span>`:P}
              <span part="lc-card-header-spacer"></span>
              <div part="lc-card-actions"><slot name="actions"></slot></div>
            </div>`:l`<slot name="header" part="lc-card-header"></slot>`}
      <slot part="lc-card-body"><slot></slot></slot>

      <slot part="lc-card-footer" name="footer"></slot>
    `;return this.href?l`<a part="lc-card-link" href=${Qe.href(this.href)} aria-label=${this.ariaLabel||P} @click=${t=>this._click(t)}>${e}</a>`:e}});var Om={sm:22,md:30,lg:40},Cm=T({tag:"lc-empty-state",style:!0,props:{icon:"",title:"",description:"",size:u.string({defaultValue:"md",enum:["sm","md","lg"]})},render(){return l`
      <div part="lc-empty-state-root" class="empty-state empty-state-${this.size}">
        ${this.icon?l`<div part="lc-empty-state-icon" class="empty-state-icon"><lc-icon name=${this.icon} size=${Om[this.size]||Om.md}></lc-icon></div>`:P}
        ${this.title?l`<div part="lc-empty-state-title" class="empty-state-title">${this.title}</div>`:P}
        ${this.description?l`<div part="lc-empty-state-description" class="empty-state-description">${this.description}</div>`:P}
        <div part="lc-empty-state-actions" class="empty-state-actions"><slot></slot></div>
      </div>
    `}});var Mm=T({tag:"lc-join",props:{orientation:u.string({defaultValue:"horizontal",enum:["horizontal","vertical"]})},style:!0});var Pm=T({tag:"lc-kanban",style:!0,props:{rows:u.array({defaultValue:[]}),columns:u.array({defaultValue:[]}),groupByField:"section",addable:!1,nestable:!1,addPlaceholder:"",onMove:u.function(),onAdd:u.function(),onSelect:u.function(),renderItem:u.function(),renderColumnActions:u.function(),newTitles:u.object({defaultValue:{}}),dropTarget:u.object({defaultValue:null})},_resolvedColumns(){if(this.columns.length)return this.columns;let e=new Set;for(let t of this.rows||[]){let s=t?.[this.groupByField];s!=null&&e.add(String(s))}return[...e].map(t=>({name:t}))},_rowsForColumn(e){return(this.rows||[]).filter(t=>String(t[this.groupByField]??"")===e)},_handleColumnDrop(e,t){if(e.defaultPrevented)return;let s=e.dataTransfer?.getData("text/plain");s&&(this.dropTarget=null,this.onMove?.(s,t,{beforeId:null,afterId:null,nestUnderId:null}))},_handleCardDragOver(e,t,s){e.preventDefault(),e.stopPropagation(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");let r=e.currentTarget.getBoundingClientRect(),o=(e.clientY-r.top)/r.height,i;this.nestable&&o>=.33&&o<=.67?i="on":o<.5?i="above":i="below";let a=String(t);(this.dropTarget?.cardId!==a||this.dropTarget?.zone!==i||this.dropTarget?.column!==s)&&(this.dropTarget={cardId:a,zone:i,column:s})},_handleCardDragLeave(e,t){e.relatedTarget&&e.currentTarget.contains(e.relatedTarget)||this.dropTarget?.cardId===String(t)&&(this.dropTarget=null)},_handleCardDrop(e,t,s){e.preventDefault(),e.stopPropagation();let r=e.dataTransfer?.getData("text/plain"),n=this.dropTarget?.zone||"below";this.dropTarget=null,r&&(String(t)===r&&n!=="on"||this.onMove?.(r,s,{beforeId:n==="above"?t:null,afterId:n==="below"?t:null,nestUnderId:n==="on"?t:null}))},_submitAdd(e){let t=(this.newTitles[e]||"").trim();t&&(this.onAdd?.(e,t),this.newTitles={...this.newTitles,[e]:""})},_defaultCard(e){let t=e.title||e.name||`#${e.id}`;return l`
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
                .ondrop=${r=>this._handleColumnDrop(r,t.name)}
              >
                ${s.map(r=>l`
                    <lc-draggable
                      dragged-id=${r.id}
                      class=${this._cardWrapperClass(r.id,t.name)}
                      @dragover=${n=>this._handleCardDragOver(n,r.id,t.name)}
                      @dragleave=${n=>this._handleCardDragLeave(n,r.id)}
                      @drop=${n=>this._handleCardDrop(n,r.id,t.name)}
                    >
                      ${this.renderItem?this.renderItem(r):this._defaultCard(r)}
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
                        @input=${r=>{this.newTitles={...this.newTitles,[t.name]:r.target.value}}}
                        @keydown=${r=>{r.key==="Enter"&&this._submitAdd(t.name)}}
                      />
                    </div>
                  `:""}
            </div>
          `})}
      </div>
    `}});var Rm=T({tag:"lc-label",props:{for:u.string(),text:u.string(),required:!1,inline:!1},style:!0,render(){return l`
      <label class="label" for=${this.for||""}>${this.text}${this.required?l`<span class="label-required">*</span>`:""}</label>
    `}});var Nm=null,jm=e=>{Nm=e},Lm=new Map,zm=e=>{let t=Nm,s=globalThis.customElements;if(t===null||s===void 0)return null;let r=e.filter(n=>s.get(n)===void 0);return r.length===0?null:Promise.all(r.map(n=>{let o=Lm.get(n);if(o!==void 0)return o;let i=t(n);return Lm.set(n,i),i})).then(()=>{})};var Da="lc-form",Fm="lc-input, lc-select, lc-textarea, lc-checkbox, lc-switch, lc-file-upload",yr=(e,t,s)=>{t.includes(".")||t.includes("[")?gu(e,t,s):e[t]=s},Yn=e=>String(e).padStart(2,"0"),fv=/^\d{4}-\d{2}-\d{2}$/,gv=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/,Um=(e,t=!1)=>{if(typeof e=="string"){if(fv.test(e))return t?`${e}T00:00`:e;if(gv.test(e)&&!/[Zz]|[+-]\d{2}:?\d{2}$/.test(e))return t?e.slice(0,16):e.slice(0,10)}let s=new Date(e);if(Number.isNaN(s.getTime()))return e;let r=`${s.getFullYear()}-${Yn(s.getMonth()+1)}-${Yn(s.getDate())}`;return t?`${r}T${Yn(s.getHours())}:${Yn(s.getMinutes())}`:r},Vm=T({tag:"lc-form",style:!0,props:{fields:u.array({defaultValue:[]}),data:u.object({defaultValue:{}}),loading:!1,typeHandlers:u.object({attribute:!1,defaultValue:{}}),errors:u.object({defaultValue:{}}),layout:u.string({defaultValue:"grid",enum:["grid","stacked"]}),_options:u.object({attribute:!1,defaultValue:()=>({})}),_loads:u.object({reactive:!1,defaultValue:()=>new Map}),_refusing:u.boolean({reactive:!1,defaultValue:!1}),_pendingControls:u.boolean({reactive:!1,defaultValue:!1}),_controlLoad:u.number({reactive:!1,defaultValue:0})},events:{"field-change":u.object({name:u.string(),value:u.any(),values:u.object()}),"form-invalid":u.object({errors:u.object()}),"form-submit":u.object()},connected(){for(let s of this.fields||[])s.loadOptions&&this.loadFieldOptions(s);let e=s=>this._onControlEdit(s),t=s=>this._onControlInvalid(s);this.addEventListener("input",e,!0),this.addEventListener("change",e,!0),this.addEventListener("invalid",t,!0),this.$own(()=>{this.removeEventListener("input",e,!0),this.removeEventListener("change",e,!0),this.removeEventListener("invalid",t,!0)}),this._syncControls()},updated({changedProps:e}={changedProps:new Map}){e.has("fields")&&this._syncControls()},async _syncControls(){let e=++this._controlLoad,t=zm([...wu(this.fields||[])]);if(t===null){this._pendingControls&&(this._pendingControls=!1,this.$requestUpdate());return}this._pendingControls||(this._pendingControls=!0,this.$requestUpdate()),await t.catch(()=>{}),this._controlLoad===e&&(this._pendingControls=!1,this.$requestUpdate())},_onControlInvalid(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;if(!s)return;let r=this.getFieldConfig(s);r.name&&(this.errors={...this.errors,[s]:t.validationMessage||U(Da,"required",{label:r.label||s})},!this._refusing&&(this._refusing=!0,queueMicrotask(()=>{this._refusing=!1,this.$emit("form-invalid",{errors:this.errors})})))},setErrors(e){this.errors=e?{...e}:{}},clearErrors(){this.errors={}},validate(){let e=this.collectFormData(),t={};for(let s of this.visibleFields()){if(!s.required)continue;let r=e[s.name];(r==null||r===""||Array.isArray(r)&&r.length===0)&&(t[s.name]=U(Da,"required",{label:s.label||s.name}))}return t},submit(){let e=this.querySelector("form");return e?(e.requestSubmit(),Object.keys(this.errors).length===0):!1},getFormControls(){return this.querySelectorAll(`${Fm}, input, select, textarea`)},getFieldConfig(e){return this.fields.find(t=>t.name===e)||{}},isFieldVisible(e,t){let{visibleIf:s}=e;if(!s)return!0;let r=t??this.data;return typeof s=="function"?!!s(r):!!r[s]},visibleFields(){return(this.fields||[]).filter(e=>this.isFieldVisible(e))},_fieldChanged(e,t){this.data={...this.data,[e.name]:t},this.$emit("field-change",{name:e.name,value:t,values:this.data}),this._reloadDependents(e.name)},_reloadDependents(e){for(let t of this.fields||[]){let s=t.dependsOn;!s||!(Array.isArray(s)?s:[s]).includes(e)||(this.data[t.name]!==void 0&&this.data[t.name]!==""&&(this.data={...this.data,[t.name]:Array.isArray(this.data[t.name])?[]:""}),this.loadFieldOptions(t))}},async loadFieldOptions(e){if(!e.loadOptions)return;let t=(this._loads.get(e.name)??0)+1;this._loads.set(e.name,t);let s=this._options[e.name]?.options??[];this._options={...this._options,[e.name]:{loading:!0,options:s,error:""}};try{let r=await e.loadOptions(this.data);if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:r||[],error:""}}}catch(r){if(this._loads.get(e.name)!==t)return;this._options={...this._options,[e.name]:{loading:!1,options:[],error:r instanceof Error?r.message:U(Da,"loadFailed")}}}},_withOptions(e,t){if(!e.loadOptions)return e;let s=this._options[e.name],r=s?.options??[],n=Array.isArray(t)?t:t===""||t==null?[]:[t],o=new Set(r.map(a=>typeof a=="object"?a.value:a)),i=n.filter(a=>!o.has(a)).map(a=>({value:a,label:String(a)}));return{...e,options:[...r,...i],disabled:e.disabled||!!s?.loading,...s?.error?{help:s.error}:{}}},collectFormData(){let e=this.getFormControls(),t={},s=new Set(this.visibleFields().map(r=>r.name));for(let r of this.fields||[])s.has(r.name)&&(r.cmsType||r.type==="object"||r.type==="array"||this.typeHandlers[r.type]?.render)&&this.data[r.name]!==void 0&&(t[r.name]=this.data[r.name]);return e.forEach(r=>{let n=r.closest(Fm);if(n&&n!==r)return;let o=r.getAttribute("name")||r.name;if(!o||!s.has(o))return;let i=r.tagName.toLowerCase(),a=this.getFieldConfig(o);if(i==="lc-checkbox"||i==="lc-switch"||r.type==="checkbox"){yr(t,o,r.checked===!0);return}if(r.type==="number"||r.getAttribute("type")==="number"){let p=r.value;yr(t,o,p!==""&&p!==null&&p!==void 0?parseFloat(String(p)):null);return}if(i==="lc-file-upload"){yr(t,o,r.value??(a.type==="files"?[]:null));return}if(r.multiple||r.hasAttribute("multiple")||a.type==="multi-select"){let p=r.value;yr(t,o,Array.isArray(p)?p:p&&p!==""?[p]:[]);return}let d=r.value;yr(t,o,d===""||d===void 0?null:d)}),t},serialize(e){let t={...e};for(let s of this.fields||[]){let r=t[s.name];if(r!=null&&!(s.type==="file"||s.type==="files")){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].serialize?.(r,s)??r;continue}switch(s.type){case"json":if(typeof r=="string")try{t[s.name]=JSON.parse(r)}catch{}break;case"textarea":if(s.name.includes("json")||typeof s.defaultValue=="object")try{t[s.name]=JSON.parse(r)}catch{}break;case"number":typeof r=="string"&&(t[s.name]=r===""?null:parseFloat(r)||0);break;case"switch":case"checkbox":typeof r=="string"&&(t[s.name]=r==="true"||r==="1");break}}}return t},deserialize(e){let t={...e};for(let s of this.fields||[]){let r=t[s.name];if(r!==void 0){if(this.typeHandlers[s.type]){t[s.name]=this.typeHandlers[s.type].deserialize?.(r,s)??r;continue}switch(s.type){case"json":typeof r!="string"&&(t[s.name]=JSON.stringify(r,null,2));break;case"textarea":(Array.isArray(r)||typeof r=="object"&&r!==null)&&(t[s.name]=JSON.stringify(r,null,2));break;case"date":r&&(t[s.name]=Um(r));break;case"datetime-local":r&&(t[s.name]=Um(r,!0));break}}}return t},_onControlEdit(e){let t=e.target,s=t?.getAttribute?.("name")||t?.name;!s||!this.getFieldConfig(s).name||queueMicrotask(()=>this._announceEdit(s))},_announceEdit(e){if(!this.isConnected)return;let t=this.collectFormData()[e];t!==this.data[e]&&this._fieldChanged(this.getFieldConfig(e),t)},_handleSubmit(e){e.preventDefault(),e.stopPropagation();let t=this.validate();if(Object.keys(t).length){this.setErrors(t),this.$emit("form-invalid",{errors:t});return}this.errors={};let s=this.collectFormData(),r=this.serialize(s);this.$emit("form-submit",r)},renderField(e,t){let s=this.typeHandlers[e.type]?.render;if(s)return s(e,t,o=>this._fieldChanged(e,o));let n=e.type==="object"||e.type==="array"||!!(e.cmsType&&yu(e.cmsType))?o=>this._fieldChanged(e,o):()=>queueMicrotask(()=>this._announceEdit(e.name));return Sn(e,t,n,l)},render(){let e=this.deserialize(this.data||{}),t=Object.fromEntries(Object.entries(this.errors).map(([s,r])=>[An(s),String(r)]));return l`
      <form @submit=${this._handleSubmit}>
        ${this._pendingControls?"":this.visibleFields().map(s=>{let r=e[s.name],n={...this._withOptions(s,r),errors:t},o=t[An(n.name)],i=n.help||n.description;return l`
            <div class="form-field ${n.class||""} ${o?"has-error":""}">
              ${n.label&&!xu(n)?l`<lc-label text=${n.label} ?required=${n.required}></lc-label>`:""}
              ${this.renderField(n,r)}
              ${i?l`<small class="form-hint">${i}</small>`:""}
              ${o?l`<span class="form-error" role="alert">${o}</span>`:""}
            </div>
          `})}
        <slot></slot>
      </form>
    `}});var Bm=T({mixins:[ms],tag:"lc-input",props:{type:u.string({defaultValue:"text",enum:["text","email","tel","url","search","password","number","date","datetime-local","time","month","week","color"]}),inputmode:u.string(),min:u.any({defaultValue:null}),max:u.any({defaultValue:null}),step:u.any({defaultValue:null}),prefix:"",ariaLabel:u.string()},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId(),t=l`<input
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
    `}});var qm=T({tag:"lc-list-row",style:!0,props:{href:"",icon:"",iconSize:"18",label:"",hint:"",meta:"",chevron:!1,flat:!1,unread:!1,wrap:!1,size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),disabled:!1,selected:u.boolean(),static:!1},events:{select:u.any()},_click(e){if(this.disabled)return void e.preventDefault();this.href&&Qe.click(e),this.$emit("select",{href:this.href})},render(){let e=l`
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
      </slot>`;return this.static?l`<div part="lc-list-row-row" aria-current=${this.selected?"true":P}>${e}</div>`:this.href?l`<a part="lc-list-row-row" href=${Qe.href(this.href)} aria-current=${this.selected?"true":P} @click=${t=>this._click(t)}>${e}</a>`:l`<button part="lc-list-row-row" type="button" ?disabled=${this.disabled} aria-current=${this.selected?"true":P} @click=${t=>this._click(t)}>${e}</button>`}});var Wm=T({tag:"lc-media-card",style:!0,props:{src:u.string(),alt:u.string(),aspect:"4/5",scrim:!0,closable:!1,_hasBody:u.boolean({attribute:!1})},events:{close:u.object({})},_onBodyChange(e){let t=e.target;this._hasBody=[...t.childNodes].some(s=>s.nodeType===Node.ELEMENT_NODE||(s.textContent??"").trim()!=="")},_close(e){e.stopPropagation(),this.$emit("close",{})},render(){return l`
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
    `}});var bv=0,Hm=!1,yv=e=>{if(e.key!=="Escape")return;let t=Re.stack.value.at(-1);t?.dismissible&&(e.preventDefault(),e.stopPropagation(),t.dismiss?.())},Km=()=>{document.body.style.overflow=Re.stack.value.some(e=>e.lockScroll)?"hidden":""},Re={stack:Fe([]),open(e,{dismiss:t,dismissible:s=!0,lockScroll:r=!1,restoreFocus:n=!0}={}){Hm||(document.addEventListener("keydown",yv,!0),Hm=!0);let o=document.activeElement,i=n&&o instanceof HTMLElement?o:null,a=`ov${bv+=1}`;return Re.stack.value=[...Re.stack.value,{id:a,host:e,dismiss:t,dismissible:s,lockScroll:r,opener:i}],Km(),a},close(e){let t=Re.stack.value.find(s=>s.id===e);t&&(Re.stack.value=Re.stack.value.filter(s=>s.id!==e),Km(),t.opener?.isConnected&&t.opener.focus())},isTop(e){return!!e&&Re.stack.value.at(-1)?.id===e},closeTop(){Re.close(Re.stack.value.at(-1)?.id??null)}};var Ym=({prop:e="open",lockScroll:t=!1,restoreFocus:s=!0,dismissible:r}={})=>os({props:{_overlayId:u.string({attribute:!1,defaultValue:null})},updated({changedProps:n}){if(!n.has(e))return;let o=this;this[e]&&!this._overlayId?this._overlayId=Re.open(this,{lockScroll:t,restoreFocus:s,dismissible:r??typeof o.onEscape=="function",dismiss:()=>o.onEscape?.()}):!this[e]&&this._overlayId&&(Re.close(this._overlayId),this._overlayId=null)},disconnected(){this._overlayId&&(Re.close(this._overlayId),this._overlayId=null)}});var Gm=T({mixins:[Ym({dismissible:!1,restoreFocus:!1})],tag:"lc-modal",props:{open:!1,closeOnEscape:!0,closeOnBackdropClick:!0,size:u.string({defaultValue:"md",enum:["sm","md","lg","xl"]}),variant:u.string({defaultValue:"default",enum:["default","media","sheet"]}),caption:"",dialog:u.object({reactive:!1,defaultValue:null})},style:!0,firstUpdated(){let e=this.querySelector("dialog");if(this.dialog=e,!!e){e.addEventListener("close",()=>{e.open||!this.open||(this.open=!1,this.$emit("modal-close",{returnValue:e.returnValue}))}),e.addEventListener("cancel",t=>{this.closeOnEscape?this.$emit("modal-cancel"):t.preventDefault()}),e.addEventListener("click",t=>{if(this.closeOnBackdropClick&&t.target===e){let s=e.getBoundingClientRect();s.top<=t.clientY&&t.clientY<=s.top+s.height&&s.left<=t.clientX&&t.clientX<=s.left+s.width||this.close()}});for(let t of this.querySelectorAll("[data-close]"))t.addEventListener("click",()=>this.close())}},updated({changedProps:e}){e.has("open")&&this.dialog&&(this.open&&!this.dialog.open?this.showModal():!this.open&&this.dialog.open&&this.dialog.close())},showModal(){this.dialog&&!this.dialog.open&&(this.dialog.showModal(),this.open=!0,this.$emit("modal-open"))},show(){this.dialog&&!this.dialog.open&&(this.dialog.show(),this.open=!0,this.$emit("modal-open"))},close(e){this.dialog?.open&&(this.dialog.close(e),this.open=!1,this.$emit("modal-close",{returnValue:this.dialog.returnValue}))},render(){return l`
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
    `}});var Qm=T({tag:"lc-pie-chart",style:!0,props:{data:u.array({defaultValue:[]}),size:200,donut:!1,donutWidth:40,showLabels:!1,showLegend:!0,centerLabel:u.string(),centerSub:u.string()},_colors:["var(--color-primary)","var(--color-secondary)","var(--color-success)","var(--color-warning)","var(--color-danger)","var(--color-info, #3b82f6)","#8b5cf6","#ec4899","#14b8a6","#f97316"],render(){if(!this.data||this.data.length===0)return l`<div class="pie-chart-empty">${U("lc-chart","noData")}</div>`;let e=this.data.reduce((i,a)=>i+(a.value||0),0);if(e===0)return l`<div class="pie-chart-empty">${U("lc-chart","noData")}</div>`;let t=this.size/2,s=t-10,r=this.donut?s-this.donutWidth:0,n=-90,o=this.data.map((i,a)=>{let c=(i.value||0)/e,d=c*360,p=n,g=n+d;return n=g,{...i,percentage:c,startAngle:p,endAngle:g,color:i.color||this._colors[a%this._colors.length]}});return l`
			<div class="pie-chart">
				<div class="pie-figure">
				<svg
					class="pie-chart-svg"
					width="${this.size}"
					height="${this.size}"
					viewBox="0 0 ${this.size} ${this.size}"
				>
					${o.map(i=>{let a=this._createSlicePath(t,s,r,i.startAngle,i.endAngle);return Bs`
							<path
								class="pie-slice"
								d="${a}"
								fill="${i.color}"
							>
								<title>${i.label}: ${i.value} (${Math.round(i.percentage*100)}%)</title>
							</path>
						`})}

					${this.donut?Bs`
						<circle
							class="pie-center"
							cx="${t}"
							cy="${t}"
							r="${r-2}"
							fill="var(--color-surface)"
						></circle>
					`:""}
				</svg>
				${this.donut&&(this.centerLabel||this.centerSub)?l`
					<div class="pie-center-text" style="max-width:${Math.max(r*1.6,0)}px">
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
		`},_createSlicePath(e,t,s,r,n){let o=r*Math.PI/180,i=n*Math.PI/180,a=e+t*Math.cos(o),c=e+t*Math.sin(o),d=e+t*Math.cos(i),p=e+t*Math.sin(i),g=n-r>180?1:0;if(s>0){let f=e+s*Math.cos(i),y=e+s*Math.sin(i),v=e+s*Math.cos(o),w=e+s*Math.sin(o);return`
				M ${a} ${c}
				A ${t} ${t} 0 ${g} 1 ${d} ${p}
				L ${f} ${y}
				A ${s} ${s} 0 ${g} 0 ${v} ${w}
				Z
			`}return`
			M ${e} ${e}
			L ${a} ${c}
			A ${t} ${t} 0 ${g} 1 ${d} ${p}
			Z
		`}});var Jm=T({tag:"lc-progress-bar",props:{value:0,max:100,variant:u.string({defaultValue:"default",enum:["default","success","danger","warning","info"]}),size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),showLabel:!1,striped:!1,animated:!1},style:!0,getPercentage(){return Math.min(100,Math.max(0,this.value/this.max*100))},render(){let e=this.getPercentage();return l`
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
    `}});var Xm=T({tag:"lc-segmented",props:{options:u.array({defaultValue:[]}),value:"",values:u.array({defaultValue:[]}),multiple:!1,disabled:!1,size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),block:!1,scrollable:!1,name:"",label:""},style:!0,events:{change:u.object({value:u.string(),values:u.array()})},_options(){return this.options.map(e=>typeof e=="object"?e:{value:e,label:e})},_isOn(e){return this.multiple?(this.values||[]).includes(e):e===this.value},_pick(e){if(!this.disabled){if(this.multiple)return this._toggle(e);e!==this.value&&(this.value=e,this.$emit("change",{value:e}))}},_toggle(e){let t=new Set(this.values||[]);t.has(e)?t.delete(e):t.add(e);let s=this._options().map(n=>n.value),r=[...s.filter(n=>t.has(n)),...[...t].filter(n=>!s.includes(n))];this.values=r,this.$emit("change",{value:e,values:r})},render(){let e=this._options(),t=this.multiple;return l`
      <div class="segmented-track" role=${t?"group":"radiogroup"} aria-label=${this.label||P} aria-disabled=${this.disabled?"true":"false"}>
        ${e.map(s=>{let r=this._isOn(s.value);return l`
          <button
            type="button"
            role=${t?P:"radio"}
            aria-checked=${t?P:r?"true":"false"}
            aria-pressed=${t?r?"true":"false":P}
            class="segmented-option${r?" is-selected":""}"
            ?disabled=${this.disabled}
            @click=${()=>this._pick(s.value)}
            aria-label=${s.icon?String(s.label??s.value):P}
            title=${s.icon?String(s.label??s.value):P}
          >${s.icon?l`<lc-icon name=${s.icon} size="14"></lc-icon>`:s.label??s.value}${s.count?l`<span class="segmented-count">${s.count}</span>`:P}</button>`})}
      </div>`}});var Zm=T({tag:"lc-sparkline",style:!0,props:{data:u.array({defaultValue:[]}),width:80,height:24,variant:u.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),showArea:!1,smooth:!0,_gradientId:u.string({reactive:!1,defaultValue:""})},render(){let e=this._normalizeData();if(e.length===0)return l`<span class="sparkline-empty">–</span>`;let t=Math.max(...e,1),s=Math.min(...e,0),r=t-s||1,n=2,o=this.width-n*2,i=this.height-n*2,a=e.length>1?o/(e.length-1):0,c=e.map((g,f)=>{let y=n+f*a,v=(g-s)/r,w=n+i-v*i;return{x:y,y:w,value:g}}),d=this._createPath(c),p=this._createAreaPath(c,this.height-n);return l`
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
		`},_normalizeData(){return!this.data||this.data.length===0?[]:this.data.map(e=>typeof e=="number"?e:e.value||0)},_area(e){return this._gradientId||=Ur("sparkline-area-"),Bs`
			<defs>
				<linearGradient id=${this._gradientId} x1="0" y1="0" x2="0" y2="1">
					<stop class="sparkline-area-top" offset="0"></stop>
					<stop class="sparkline-area-bottom" offset="1"></stop>
				</linearGradient>
			</defs>
			<path class="sparkline-area" d="${e}" fill="url(#${this._gradientId})"></path>
		`},_createPath(e){return e.length===0?"":e.length===1?`M ${e[0].x} ${e[0].y}`:this.smooth&&e.length>2?this._createSmoothPath(e):e.map((t,s)=>`${s===0?"M":"L"} ${t.x} ${t.y}`).join(" ")},_createSmoothPath(e){let t=`M ${e[0].x} ${e[0].y}`;for(let r=0;r<e.length-1;r++){let n=e[r],o=e[r+1],i=(n.x+o.x)/2;t+=` Q ${n.x} ${n.y}, ${i} ${(n.y+o.y)/2}`}let s=e[e.length-1];return t+=` T ${s.x} ${s.y}`,t},_createAreaPath(e,t){if(e.length===0)return"";let s=this._createPath(e),r=e[0],n=e[e.length-1];return`${s} L ${n.x} ${t} L ${r.x} ${t} Z`}});var eh=T({tag:"lc-spinner",props:{variant:u.string({defaultValue:"circular",enum:["circular","dots","bars"]}),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),primary:u.boolean(),secondary:u.boolean(),success:u.boolean(),danger:u.boolean(),warning:u.boolean(),info:u.boolean()},style:!0,render(){return this.variant==="circular"?l``:this.variant==="dots"?l`
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      `:this.variant==="bars"?l`
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      `:l``}});var th=T({tag:"lc-stat",props:{title:"",value:u.any(""),desc:"",size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:u.string({defaultValue:"default",enum:["default","primary","secondary","success","danger","warning","info"]}),centered:!1,delta:u.string(),trend:u.string({enum:["up","down","flat"],defaultValue:"flat"})},style:!0,render(){return l`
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
    `}});var wv=(e,t,s)=>t===-1?s==="done"?"done":"pending":e<t?"done":e>t?"pending":s==="idle"?"active":s,vv=(e,t,s)=>e==="done"?l`<lc-icon name="check"></lc-icon>`:e==="failed"?l`<lc-icon name="x"></lc-icon>`:s?P:e==="running"?l`<lc-spinner size="xs"></lc-spinner>`:String(t),sh=T({tag:"lc-stepper",style:!0,props:{steps:u.array({defaultValue:[]}),current:"",state:u.string({defaultValue:"idle",enum:["idle","running","done","failed"]}),error:"",size:u.string({defaultValue:"md",enum:["sm","md"]}),vertical:u.boolean()},render(){let e=this.steps.findIndex(t=>t.id===this.current);return l`
      <ol class="stepper-steps" part="lc-stepper-steps">
        ${this.steps.map((t,s)=>{let r=t.done?"done":wv(s,e,this.state);return l`
            <li
              class="stepper-step"
              part="lc-stepper-step"
              data-step=${t.id}
              data-state=${r}
              aria-current=${s===e?"step":P}
            >
              <span class="stepper-dot" part="lc-stepper-dot">${vv(r,s+1,this.vertical)}</span>
              ${this.vertical?l`<span class="stepper-text" part="lc-stepper-text">
                      <span class="stepper-label" part="lc-stepper-label">${t.label}</span>
                      ${t.description?l`<span class="stepper-description" part="lc-stepper-description">${t.description}</span>`:P}
                    </span>`:l`<span class="stepper-label" part="lc-stepper-label">${t.label}</span>`}
            </li>
          `})}
      </ol>
      ${this.state==="failed"&&this.error?l`<p class="stepper-error" part="lc-stepper-error" role="alert">${this.error}</p>`:""}
    `}});var rh=["aria-label","aria-labelledby","aria-describedby"],nh=T({tag:"lc-switch",props:{checked:!1,disabled:!1,name:"",value:"on",label:"",size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),variant:u.string({defaultValue:"primary",enum:["primary","secondary","success","warning","error"]}),_ariaWatch:u.object({reactive:!1,attribute:!1,defaultValue:null})},style:!0,connected(){let e=new MutationObserver(()=>this._forwardAria());e.observe(this,{attributes:!0,attributeFilter:rh}),this._ariaWatch=e,this.$own(()=>e.disconnect())},updated(){this._forwardAria()},_forwardAria(){let e=this.querySelector("input.switch-native");if(e instanceof HTMLElement)for(let t of rh){let s=this.getAttribute(t);s===null?e.removeAttribute(t):e.setAttribute(t,s)}},handleChange(e){e.stopPropagation(),this.checked=e.target.checked,this.$emit("change",{checked:this.checked}),this.$emit("input",{checked:this.checked})},render(){return l`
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
    `}});var Gn=e=>typeof e=="string"?e:e.name,xv=(e,t)=>{if(typeof t=="object"&&t.sortValue)return t.sortValue(e);let s=e[Gn(t)];if(s!==void 0||typeof t!="object"||!t.render)return s;let r=t.render(void 0,e);return typeof r=="string"||typeof r=="number"?r:void 0},$v=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),oh=e=>e==null||e===""||typeof e=="number"&&Number.isNaN(e),kv=(e,t)=>typeof e=="number"&&typeof t=="number"?e-t:typeof e=="boolean"||typeof t=="boolean"?Number(e)-Number(t):$v.compare(String(e),String(t)),ih=(e,t,s,r)=>{let n=s?t.find(i=>Gn(i)===s):null;if(!n)return e;let o=r==="desc"?-1:1;return e.map((i,a)=>({row:i,i:a,value:xv(i,n)})).sort((i,a)=>{let c=oh(i.value),d=oh(a.value);return c||d?c===d?i.i-a.i:c?1:-1:kv(i.value,a.value)*o||i.i-a.i}).map(({row:i})=>i)},Oa=(e,t)=>Math.max(1,Math.ceil(e/Math.max(1,t))),Qn=(e,t,s)=>Math.min(Math.max(1,Math.floor(e)||1),Oa(t,s)),ah=(e,t,s)=>e.slice((t-1)*s,t*s),lh=(e,t,s)=>s>0?{from:(e-1)*t+1,to:Math.min(s,e*t),total:s}:{from:0,to:0,total:0};var _v={boolean:e=>e?l`<lc-icon name="check"></lc-icon>`:null},Sv=e=>typeof e=="string"&&/^https?:\/\//.test(e),ch=Gn,dh=e=>typeof e=="object"?e.align:null,Av=(e,t,s)=>{if(typeof t=="object"&&typeof t.render=="function")return t.render(e,s);let r=typeof t=="string"?"string":t.type??"string",n=_v[r];return n?n.call(null,e)??e:Sv(e)?l`<a class="lc-table-link" href=${e} target="_blank" rel="noopener noreferrer" @click=${o=>o.stopPropagation()}>${e}</a>`:e},uh=T({tag:"lc-table",style:!0,dataQuery:!0,props:{columns:u.array({defaultValue:[]}),rows:u.array({defaultValue:[]}),selectRow:u.function(),isSelected:u.function(),sortable:!1,sortBy:u.string(),sortDir:"asc",emptyMessage:""},handleSort(e){this.sortDir=this.sortBy===e&&this.sortDir==="asc"?"desc":"asc",this.sortBy=e,this.dispatchEvent(new CustomEvent("sort",{detail:{sortBy:this.sortBy,sortDir:this.sortDir},bubbles:!0,composed:!0}))},renderHead(e){let t=ch(e),s=typeof e=="string"?e:e.label||e.name||"",r=this.sortable&&(typeof e=="object"?e.sortable!==!1:!0),n=r?this.sortBy===t?this.sortDir==="desc"?"descending":"ascending":"none":null;return l`
      <th align=${dh(e)??null} aria-sort=${n??null}
        @click=${r?()=>this.handleSort(t):null}>
        ${s}${r?l`<lc-icon class="lc-table-sort" name="chevron-up" size="14"></lc-icon>`:""}
      </th>`},render(){let e=this.rows.length>0;return l`
      <div class="lc-table-scroll">
        <table>
          <thead>
            <tr>${this.columns.map(t=>this.renderHead(t))}</tr>
          </thead>
          <tbody>
            ${this.rows.map(t=>{let s=this.selectRow;return l`
                <tr class=${[s?"clickable":"",this.isSelected?.(t)?"is-selected":""].filter(Boolean).join(" ")}
                  @click=${s?r=>s(t,r):null}>
                  ${this.columns.map(r=>l`<td align=${dh(r)??null}>${Av(t[ch(r)],r,t)}</td>`)}
                </tr>`})}
          </tbody>
        </table>
      </div>
      ${e?"":l`<div class="lc-table-empty">${this.emptyMessage||U("lc-table","noData")}</div>`}
    `}});var Jn=(e,t,s,{wrap:r=!1,orientation:n="vertical",homeEnd:o=!1}={})=>{if(s<=0)return null;if(o&&e==="Home")return t===0?null:0;if(o&&e==="End")return t===s-1?null:s-1;let i=n!=="horizontal",a=n!=="vertical",c=i&&e==="ArrowDown"||a&&e==="ArrowRight";if(!c&&!(i&&e==="ArrowUp"||a&&e==="ArrowLeft"))return null;if(t<0)return c?0:r?s-1:0;let p=c?1:-1,g=r?(t+p+s)%s:Math.min(s-1,Math.max(0,t+p));return g===t?null:g};var Iv="lc-tabs",ph=T({tag:"lc-tabs",props:{_tabsBaseId:u.string({reactive:!1,defaultValue:""}),_raf:u.number({reactive:!1,defaultValue:0}),_suppressClick:u.boolean({attribute:!1,defaultValue:!1,reactive:!1}),activeTab:0,tabs:u.array({attribute:!1,defaultValue:[],itemType:{id:u.string(),label:u.string(),icon:u.string(),badge:u.string(),closable:u.boolean(),disabled:u.boolean()}}),variant:u.string({defaultValue:"default",enum:["default","pills","underline"]}),vertical:u.boolean(),responsive:u.boolean(),reorderable:!1,fullWidth:!1},events:{"tab-change":u.number(),"tab-close":u.object(),"tab-reorder":u.object()},style:!0,connected(){this.$own(()=>{this._raf&&cancelAnimationFrame(this._raf),this._raf=0})},updated({changedProps:e}){e.has("activeTab")&&this.updateActivePanels(),e.has("tabs")&&(this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths())},firstUpdated(){this.querySelector("slot[name=panel]")?.addEventListener("slotchange",()=>{this.updateActivePanels()}),this._listenTabSlot(),this.updateActivePanels(),this.equalizeTabWidths(),this.addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent))return;let s=this._tabEls();if(!s.length)return;let n=t.composedPath()[0].matches?.("input, textarea, select, [contenteditable]"),o=t.composedPath(),i=s.find(d=>o.includes(d));if(n||!i)return;let a=s.indexOf(i);if((t.key==="Delete"||t.key==="Backspace")&&this._isClosable(i)){t.preventDefault(),this._emitClose(a);return}if(this.reorderable&&t.altKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){let d=this._reorderStep(t.key);if(d===0)return;let p=a+d;if(p<0||p>=s.length)return;t.preventDefault(),this._emitReorder(a,p);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))return;t.preventDefault();let c=Jn(t.key,this.activeTab,s.length,{wrap:!0,homeEnd:!0,orientation:this.vertical?"vertical":"horizontal"});c!==null&&(this.activeTab=c,this.updateActivePanels(),s[c].focus(),this.$emit("tab-change",c))})},_listenTabSlot(){let e=this.querySelector("slot[name=tab]");!e||e.dataset.lcTabsWired||(e.dataset.lcTabsWired="1",e.addEventListener("slotchange",()=>{this.updateActivePanels(),this.equalizeTabWidths()}))},_tabEls(){if(this.tabs.length)return[...this.querySelectorAll("[data-lc-tab]")];let t=this.querySelector("slot[name=tab]");return t?[...t.children]:[]},_tabFromNode(e){if(!(e instanceof Element))return null;let t=e.closest("[part~=lc-tabs-item]");if(t)return t.querySelector("[data-lc-tab]");let s=e.closest("[data-lc-tab], [slot=tab]");return s instanceof HTMLElement?s:null},_indexFromPath(e,t){for(let s of e){let r=this._tabFromNode(s);if(r&&t.includes(r))return t.indexOf(r)}return-1},_isClosable(e){return e.hasAttribute("closable")},_tabId(e,t){return e.hasAttribute("data-lc-tab")?this.tabs[t]?.id??null:e.dataset.lcId||null},_emitClose(e){let t=this._tabEls()[e];t&&this.$emit("tab-close",{index:e,id:this._tabId(t,e)})},_emitReorder(e,t){let s=this._tabEls();!s[e]||!s[t]||this.$emit("tab-reorder",{from:e,to:t,fromId:this._tabId(s[e],e),toId:this._tabId(s[t],t)})},_reorderStep(e){return this.vertical?e==="ArrowUp"?-1:e==="ArrowDown"?1:0:e==="ArrowLeft"?-1:e==="ArrowRight"?1:0},equalizeTabWidths(){let e=this._tabEls();e.length&&(e.forEach(t=>{t.style.minWidth=""}),!this.fullWidth&&(this._raf&&cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>{this._raf=0;let t=0;e.forEach(s=>{let r=s.getBoundingClientRect().width;r>t&&(t=r)}),!(t<=0)&&e.forEach(s=>{s.style.minWidth=`${t}px`})})))},updateActivePanels(){let e=this.querySelector("slot[name=panel]");if(!e)return;let t=[...e.children],s=this._tabEls();this._tabsBaseId||(this._tabsBaseId=this.id||Ur("lc-tabs-"));let r=this._tabsBaseId;s.forEach((n,o)=>{let i=`${r}-tab-${o}`,a=`${r}-panel-${o}`;if(!n.hasAttribute("data-lc-tab")&&!n.dataset.lcId){let c=n.getAttribute("value")??n.getAttribute("data-id");c&&(n.dataset.lcId=c)}n.setAttribute("role","tab"),n.setAttribute("id",i),n.setAttribute("aria-selected",o===this.activeTab?"true":"false"),n.setAttribute("tabindex",o===this.activeTab?"0":"-1"),t[o]&&n.setAttribute("aria-controls",a),o===this.activeTab?n.setAttribute("active",""):n.removeAttribute("active")}),t.forEach((n,o)=>{let i=`${r}-panel-${o}`,a=`${r}-tab-${o}`;n.setAttribute("role","tabpanel"),n.setAttribute("id",i),s[o]&&n.setAttribute("aria-labelledby",a),t.length>1&&(o===this.activeTab?n.removeAttribute("hide"):n.setAttribute("hide",""))})},selectTab(e){let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);if(s===-1)return;if(this._suppressClick){this._suppressClick=!1;return}let r=t[s];r.hasAttribute("disabled")||r.disabled||s!==this.activeTab&&(this.activeTab=s,this.updateActivePanels(),this.$emit("tab-change",s))},_onTabListClick(e){let t=e.composedPath().find(s=>s instanceof Element&&s.matches?.("[part~=lc-tabs-close]"));if(t){e.preventDefault(),e.stopPropagation();let s=this._tabEls(),r=t instanceof Element?this._tabFromNode(t):null,n=r?s.indexOf(r):-1;n!==-1&&this._emitClose(n);return}this.selectTab(e)},_onAuxClick(e){if(e.button!==1)return;let t=this._tabEls(),s=this._indexFromPath(e.composedPath(),t);s===-1||!this._isClosable(t[s])||(e.preventDefault(),this._emitClose(s))},_onPointerDown(e){if(!this.reorderable||e.button!==0)return;let t=e.composedPath();if(t.some(f=>f instanceof Element&&f.matches?.("[part~=lc-tabs-close]")))return;let s=this._tabEls(),r=this._indexFromPath(t,s);if(r===-1)return;let n=s[r],o=n.closest("[part~=lc-tabs-item]")??n,i=e.clientX,a=e.clientY,c=null,d=!1,p=f=>{let y=f.clientX-i,v=f.clientY-a;if(!d&&Math.hypot(y,v)<6)return;d||(d=!0,o.setAttribute("dragging","")),o.style.transform=this.vertical?`translateY(${v}px)`:`translateX(${y}px)`;let w=document.elementFromPoint(f.clientX,f.clientY),_=this._tabFromNode(w),m=_&&s.includes(_)?_:null;c&&c!==m&&c.removeAttribute("drag-over"),m&&m!==n&&m.setAttribute("drag-over",""),c=m===n?null:m},g=()=>{if(window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g),o.removeAttribute("dragging"),o.style.transform="",c?.removeAttribute("drag-over"),!d||(this._suppressClick=!0,setTimeout(()=>{this._suppressClick=!1},0),!c||c===n))return;let f=s.indexOf(c);f!==-1&&f!==r&&this._emitReorder(r,f)};window.addEventListener("pointermove",p),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g)},_renderDataTab(e){return l`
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
              aria-label=${U(Iv,"close",{label:e.label})}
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

    `}});var mh=T({tag:"lc-tag",props:{variant:u.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","error","info"]}),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg"]}),count:u.number({defaultValue:null}),outlined:!1,rounded:!0,closable:!1,clickable:!1,selected:!1,disabled:!1},style:!0,handleClose(e){e.stopPropagation(),this.disabled||this.$emit("close")},handleClick(e){this.disabled||!this.clickable||(e.stopPropagation(),this.$emit("click",e))},render(){return l`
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
    `}});var hh=({events:e="click",capture:t=!0,defer:s=!0}={})=>os({connected(){let r=Array.isArray(e)?e:[e],n=i=>{i.composedPath().includes(this)||this.onClickOutside?.(i)},o=()=>{if(!(typeof document>"u"))for(let i of r)document.addEventListener(i,n,{capture:t}),this.$own(()=>document.removeEventListener(i,n,{capture:t}))};if(s){let i=setTimeout(o,0);this.$own(()=>clearTimeout(i))}else o()}});var fh=T({mixins:[ms,hh()],tag:"lc-select",style:!0,props:{options:u.array({defaultValue:[]}),multiple:u.boolean(),searchable:u.boolean(),max:0,open:u.boolean({attribute:!1}),search:u.string({attribute:!1,defaultValue:""}),highlightIndex:u.number({attribute:!1,defaultValue:-1})},reportValidity(){let e=this.querySelector("select");if(!e)return!0;let t=e.reportValidity()!==!1;return e?.classList.toggle("input-error",!t),t},get selected(){return Array.isArray(this.value)?this.value:this.value===""||this.value==null?[]:[String(this.value)]},isSelected(e){return this.multiple?this.selected.includes(String(e)):e===this.value},_commit(e){this.value=e,this.$emit("input",{value:this.value}),this.$emit("change",{value:this.value})},updated({changedProps:e}){!e.has("open")||!this.open||this.querySelector(".select-dropdown")?.scrollIntoView?.({block:"nearest"})},_openList(){this.open=!0,this.search=""},_closeList(){this.open=!1,this.search="",this.highlightIndex=-1},onClickOutside(){this.open&&this._closeList()},get selectId(){return this.getInputId()},_getLabel(e){let t=e?.label??e;return t==null?"":String(t)},_getValue(e){return e?.value??e},_getLeading(e){let t=e&&typeof e=="object"?e.leading:"";return typeof t=="string"?t:""},_optionOf(e){return this.options.find(t=>String(this._getValue(t))===e)},_getSelectedLabel(){if(this.multiple)return this.selected.map(s=>{let r=this._optionOf(s);return r?this._getLabel(r):s}).join(", ");if(!this.value)return"";let e=this.options.find(s=>this._getValue(s)===this.value);if(!e)return this.value;let t=this._getLeading(e);return t?`${t} ${this._getLabel(e)}`:this._getLabel(e)},_getFilteredOptions(){if(!this.search)return this.options;let e=this.search.trim().toLowerCase();if(!e)return this.options;let t=[],s=[];for(let r of this.options){let n=this._getLabel(r).toLowerCase();n.startsWith(e)||n.split(/[\s(/-]+/).some(o=>o.startsWith(e))?t.push(r):n.includes(e)&&s.push(r)}return[...t,...s]},_full(){return this.multiple&&this.max>0&&this.selected.length>=this.max},_remove(e){this._commit(this.selected.filter(t=>t!==e))},_onSearchInput(e){e.stopPropagation(),this.search=e.target.value,this.highlightIndex=0,this.open||(this.open=!0),!this.search&&!this.value&&this._closeList()},_onSearchFocus(){this._openList()},_onSearchKeydown(e){let t=this._getFilteredOptions();if(e.key==="Backspace"&&this.multiple&&!this.search&&this.selected.length){e.preventDefault(),this._remove(this.selected[this.selected.length-1]);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),!this.open){this._openList();return}let s=Jn(e.key,this.highlightIndex,t.length);s!==null&&(this.highlightIndex=s)}else e.key==="Enter"&&this.open&&this.highlightIndex>=0&&t[this.highlightIndex]?(e.preventDefault(),this._selectOption(t[this.highlightIndex])):e.key==="Escape"&&this._closeList()},_selectOption(e){let t=String(this._getValue(e));if(this.multiple){let s=this.selected;if(!s.includes(t)&&this._full())return;this._commit(s.includes(t)?s.filter(r=>r!==t):[...s,t]),this._closeList();return}this._closeList(),this._commit(this._getValue(e))},_readNative(e){let t=e.target;return this.multiple?[...t.selectedOptions].map(s=>s.value):t.value},_onInput(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("input",{value:this.value})},_onChange(e){e.stopPropagation();let t=this._readNative(e);this.value=t,this.$emit("change",{value:this.value})},_toggleDropdown(e){if(e.preventDefault(),e.stopPropagation(),this.open)this._closeList();else{this._openList();let t=this.querySelector(".select-search-input");t&&t.focus()}},_hiddenValues(){return this.name?(this.multiple?this.selected:[this.value??""]).map(t=>l`<input type="hidden" name=${this.name} .value=${String(t)} />`):P},renderTags(){let{disabled:e,required:t,placeholder:s,label:r}=this,n=this.selectId,o=this.selected,i=this._full(),a=this._getFilteredOptions();return l`
      ${r?l`<div class="select-label-row"><lc-label for=${n} text=${r} ?required=${t}></lc-label>${this.max>0?l`<span class="select-count">${U("lc-select","count",{count:o.length,max:this.max})}</span>`:""}</div>`:""}
      <div class="select-wrapper select-tags" @mousedown=${c=>{c.target===c.currentTarget&&(c.preventDefault(),this.querySelector(".select-tags-input")?.focus())}}>
        ${o.map(c=>{let d=this._optionOf(c),p=this._getLeading(d);return l`<lc-tag closable size="sm" class="select-tag" data-value=${c} ?disabled=${e}
            @close=${g=>{g.stopPropagation(),this._remove(c)}}>${p?l`<span slot="icon" class="select-leading">${p}</span>`:""}${d?this._getLabel(d):c}</lc-tag>`})}
        ${i?"":l`<input
          type="text"
          id=${n}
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
    `},renderSearchable(){let{disabled:e,required:t,placeholder:s,label:r}=this,n=this.selectId,o=this._getFilteredOptions(),i=this.open?this.search:this._getSelectedLabel();return l`
      ${r?l`<lc-label for=${n} text=${r} ?required=${t}></lc-label>`:""}
      <div class="select-wrapper">
        <input
          type="text"
          id=${n}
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
    `},render(){if(this.searchable&&this.multiple)return this.renderTags();if(this.searchable)return this.renderSearchable();let{value:e,disabled:t,required:s,placeholder:r,name:n,label:o,options:i}=this,a=this.selectId;return l`
        ${o?l`<lc-label for=${a} text=${o} ?required=${s}></lc-label>`:""}
        <div class="select-wrapper">
          <select
            id=${a}
            name=${n||P}
            value=${this.multiple?"":e||""}
            ?multiple=${this.multiple}
            ?disabled=${t}
            ?required=${s}
            @input=${this._onInput.bind(this)}
            @change=${this._onChange.bind(this)}
          >
            ${r&&!this.multiple&&!e&&!i.some(c=>String(this._getValue(c))==="")?l`<option value="" disabled selected hidden>
                  ${r}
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
    `}});var gh=T({mixins:[ms],tag:"lc-textarea",props:{rows:4,cols:50,maxlength:u.number({defaultValue:null}),minlength:u.number({defaultValue:null}),resize:u.string({defaultValue:"vertical",enum:["none","both","horizontal","vertical"]})},style:!0,handleInput(e){e.stopPropagation(),this.value=e.target.value,this.$emit("input",{value:this.value})},handleChange(e){e.stopPropagation(),this.value=e.target.value,this.$emit("change",{value:this.value})},render(){let e=this.getInputId();return l`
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
    `}});var Tv=["top","bottom","left","right"],yh=(e,t="center")=>{let[s,r]=String(e??"").split("-"),n=Tv.includes(s)?s:"bottom";return{side:n,align:r==="left"||r==="top"||r==="start"?"start":r==="right"||r==="bottom"||r==="end"?"end":n==="left"||n==="right"?"center":t}},bh=(e,t,s,r)=>{let n=e+t>s?s-t-r:e;return n<r?r:n},wh=({trigger:e,floating:t,side:s,align:r,offset:n=0,viewport:o,gutter:i=8})=>{let a=(p,g,f)=>r==="center"?p+g/2-f/2:r==="end"?p+g-f:p,c=0,d=0;return s==="top"||s==="bottom"?(c=s==="bottom"?e.bottom+n:e.top-t.height-n,d=a(e.left,e.width,t.width)):(d=s==="right"?e.right+n:e.left-t.width-n,c=a(e.top,e.height,t.height)),{left:bh(d,t.width,o.width,i),top:bh(c,t.height,o.height,i)}};var Ev=6,vh=T({tag:"lc-tooltip",style:!0,props:{_parent:u.object({reactive:!1,defaultValue:null}),_showTimer:u.object({reactive:!1,defaultValue:null}),position:u.string({defaultValue:"top",enum:["top","bottom","left","right"]}),variant:u.string({defaultValue:"default",enum:["default","primary","secondary","success","warning","danger","info"]}),size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),delay:100},positionAt(e){let{side:t,align:s}=yh(this.position),{top:r,left:n}=wh({trigger:e,floating:this.getBoundingClientRect(),side:t,align:s,offset:Ev,viewport:{width:_t.width,height:_t.height}});this.style.top=`${r}px`,this.style.left=`${n}px`},show(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=setTimeout(()=>{if(this._parent){try{this.showPopover()}catch{}this.positionAt(this._parent.getBoundingClientRect())}},this.delay)},hide(){this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;try{this.hidePopover()}catch{}},connected(){this.setAttribute("popover","manual");let e=this.parentElement;if(!e)return;this._parent=e;let t=()=>this.show(),s=()=>this.hide();for(let r of["mouseenter","focusin"])e.addEventListener(r,t);for(let r of["mouseleave","focusout"])e.addEventListener(r,s);this.$own(()=>{this._showTimer&&clearTimeout(this._showTimer),this._showTimer=null;for(let r of["mouseenter","focusin"])e.removeEventListener(r,t);for(let r of["mouseleave","focusout"])e.removeEventListener(r,s);this._parent=null})}});var xh=(e,t,s=!1)=>t?s||t==="/"?e===t:e===t||e.startsWith(`${t}/`):!1;var $h=T({tag:"lc-link",style:!0,props:{content:u.object(),external:u.boolean(),skipRoute:u.boolean(),hideLabel:u.boolean(),disabled:u.boolean(),name:u.string(),alt:u.string(),label:u.string(),type:u.string(),href:u.string(),rel:u.string(),related:u.string(),ref:u.string(),icon:u.string(),iconSize:"md",tooltip:u.string(),tooltipPosition:u.string({defaultValue:"top",enum:["top","bottom","left","right"]}),active:u.boolean(),activeMatch:u.string(),exact:u.boolean(),confirmation:u.string(),popovertarget:u.string(),popovertargetaction:u.string(),tabindex:u.string(),ariaLabel:u.string(),ariaPressed:u.string()},_isActive(){return xh(Qe.path(),this.activeMatch||this.href,this.exact)},connected(){this.addEventListener("click",this._forwardHostClick),this.$own(()=>this.removeEventListener("click",this._forwardHostClick));let e=!0;this.$own(Sl.subscribe(()=>{if(e){e=!1;return}(this.activeMatch||this.exact)&&(this.active=this._isActive()),this.$requestUpdate()})),!(!this.activeMatch&&!this.exact)&&(this.active=this._isActive(),this.$own(Qe.subscribe(()=>{this.active=this._isActive()})))},_forwardHostClick(e){if(e.target!==this)return;let t=this.querySelector(":scope > [part~=lc-link-anchor]");t&&t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,detail:1}))},_handlePopoverTarget(e){if(!this.popovertarget)return!1;let t=document.getElementById(this.popovertarget);if(!t||typeof t.toggle!="function")return!1;e.preventDefault(),e.stopPropagation();let s=this,r=this.popovertargetaction||"toggle";return r==="toggle"?t.toggle(s):r==="show"?t._open(s):r==="hide"&&t._close(),!0},_defaultOnClick(e){if(this.disabled){e.preventDefault(),e.stopImmediatePropagation();return}if(!this._handlePopoverTarget(e)){if(this.confirmation&&!globalThis.confirm(this.confirmation)){e.preventDefault(),e.stopPropagation();return}this.href&&!this.skipRoute&&Qe.click(e,{external:this.external})}},_getHref(){if(!this.href)return this.href;let e=this.href;if(this.external||(e=Qe.href(e)),this.ref){let t=e.includes("?")?"&":"?";e=`${e}${t}ref=${encodeURIComponent(this.ref)}`}return e},firstUpdated(){let e=this.querySelector(":scope > [part~=lc-link-anchor]");e&&e.addEventListener("click",this._defaultOnClick)},render(){let e=l`
      ${this.icon?l`<lc-icon name=${this.icon} size=${this.iconSize} part="lc-link-icon"></lc-icon>`:null}
      <slot></slot>
      ${this.hideLabel?null:this.label}
      ${this.tooltip?l`<lc-tooltip position=${this.tooltipPosition}>${this.tooltip}</lc-tooltip>`:null}
    `,t=!this.href,s=this.tabindex!=null?"-1":P,r=this.ariaLabel||this.alt||this.label||P;if(t)return l`
        <button
          part="lc-link-anchor"
          name=${this.name||this.label||this.alt}
          aria-label=${r}
          aria-pressed=${this.ariaPressed||P}
          aria-current=${this.active?"true":P}
          aria-disabled=${this.disabled?"true":"false"}
          ?disabled=${this.disabled}
          type=${this.type==="submit"||this.type==="reset"?this.type:"button"}
          tabindex=${s}
        >
          ${e}
        </button>
      `;let n=this._getHref();return l`
      <a
        part="lc-link-anchor"
        href=${this.disabled?P:n||"#"}
        target=${this.external?"_blank":P}
        rel=${this.rel||(this.external?"noopener":P)}
        related=${this.related}
        name=${this.name||this.label||this.alt}
        alt=${this.alt||this.label||this.name}
        aria-label=${r}
        aria-pressed=${this.ariaPressed||P}
        aria-current=${this.active?"page":P}
        aria-disabled=${this.disabled?"true":"false"}
        ?disabled=${this.disabled}
        tabindex=${s}
      >
        ${e}
      </a>
    `}});var kh=T({tag:"lc-button",props:{variant:u.string(),primary:u.boolean(),secondary:u.boolean(),danger:u.boolean(),success:u.boolean(),ghost:u.boolean(),outline:u.boolean(),border:u.boolean(),flat:u.boolean(),size:u.string({defaultValue:"md",enum:["xs","sm","md","lg","xl"]}),wFull:!1,iconOnly:!1,selected:!1,glass:!1},extends:"lc-link",style:!0});var _h=[{id:"posts",label:"Posts published",unit:"posts"},{id:"followers",label:"Followers",unit:"followers"},{id:"views",label:"Views",unit:"views"},{id:"er",label:"Engagement rate",unit:"%"}],Sh=[{id:"week",label:"per week"},{id:"month",label:"per month"},{id:"total",label:"total"}],Dv=e=>_h.find(t=>t.id===e)?.label||e,Ov=e=>Sh.find(t=>t.id===e)?.label||e,Ah=T({tag:"insights-goals-view",props:{uri:"",posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),goals:u.array({defaultValue:[],sync:"insights"}),achievements:u.object({defaultValue:{unlocked:{}},sync:"insights"}),theme:u.object({sync:"insights"}),growthState:u.object({sync:"insights"}),progression:u.object({sync:"insights"}),formOpen:!1,formMetric:"posts",formTarget:"3",formPeriod:"week"},async _addGoal(){let e=Number(this.formTarget);!Number.isFinite(e)||e<=0||(await le.addGoal({metric:this.formMetric,target:e,period:this.formPeriod}),this.formOpen=!1)},async _removeGoal(e){await le.removeGoal(e)},_renderLevelHeader(){let e=this.progression;return e?.level?l`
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
                ${_h.map(t=>l`<option value=${t.id} ?selected=${this.formMetric===t.id}>${t.label}</option>`)}
              </select>
              <input type="number" min="1" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
                .value=${this.formTarget}
                @input=${t=>this.formTarget=t.target.value} />
              <select class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default"
                .value=${this.formPeriod}
                @change=${t=>this.formPeriod=t.target.value}>
                ${Sh.map(t=>l`<option value=${t.id} ?selected=${this.formPeriod===t.id}>${t.label}</option>`)}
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
        ${e.map(t=>{let s=vp(t,{posts:this.posts,profiles:this.profiles}),r=t.metric==="er"?`${s.current.toFixed(1)}%`:se(s.current);return l`
            <lc-card padding="sm" gap="sm">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold flex-1">${Dv(t.metric)} · ${se(t.target)} ${Ov(t.period)}</span>
                <span class="text-xs ${s.pct>=1?"text-success font-semibold":"text-muted"}">${r} / ${se(t.target)}</span>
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
    `:""},_renderAchievements(){let e=this.growthState,t=this.achievements.unlocked||{};if(!e?.ladders)return"";let s=e.ladders.flatMap(r=>r.rungs.map(n=>({...n,label:`${r.label} \xB7 ${se(n.value)}`,icon:r.icon})));return l`
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-[11px] font-semibold uppercase tracking-wider text-muted">Achievements</h2>
        <div class="grid grid-cols-4 gap-2 max-md:grid-cols-2">
          ${s.map(r=>{let n=t[r.id];return l`
              <div class="flex flex-col items-center gap-1 px-2 py-3 rounded border text-center ${n?"":"opacity-35"}"
                style="border-color: ${n?"color-mix(in srgb, var(--color-primary) 40%, transparent)":"var(--border-color)"}; background: var(--color-surface-darker);">
                <lc-icon name=${r.icon} size="18" class=${n?"text-primary":"text-muted"}></lc-icon>
                <span class="text-[10px] font-semibold leading-tight">${r.label}</span>
                <span class="text-[9px] text-muted">${n?new Date(n).toLocaleDateString():"locked"}</span>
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
    `}});var Cv=[["year",31536e6],["month",2592e6],["week",6048e5],["day",864e5],["hour",36e5],["minute",6e4]],zt=(e,t="en",s=Date.now())=>{let r=Date.parse(e||"");if(Number.isNaN(r))return"";let n=r-s;try{let o=new Intl.RelativeTimeFormat(t,{numeric:"auto"});for(let[i,a]of Cv)if(Math.abs(n)>=a)return o.format(Math.round(n/a),i);return o.format(0,"second")}catch{return""}};var Ca=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],Mv=e=>{if(!e)return"";let t=Date.now()-new Date(e).getTime();if(!Number.isFinite(t))return"";let s=Math.floor(t/864e5);return s<1?`${Math.max(1,Math.floor(t/36e5))}h ago`:`${s}d ago`},Pv=e=>A.platforms().find(t=>t.id===e)?.icon||"globe",Ih=e=>Object.values(e.publications||{}).some(t=>t.mediaId),Th=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Eh=T({tag:"insights-journal-view",props:{uri:"",posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),drafts:u.object({defaultValue:{}}),followerDrafts:u.object({defaultValue:{}}),savingAll:!1,canFetchStats:!1,fetchingId:"",statsError:"",insightsPulledAt:u.string({defaultValue:"",sync:"social"}),pulling:!1},connected(){A.importerAvailable("yt-dlp").then(e=>{this.canFetchStats=e}).catch(()=>{})},_openPost(e){N(`social://post/${e.id}`)},_logRows(){return this.posts.filter(t=>t.status==="posted"&&t.postedAt).sort((t,s)=>{let r=Be(t)?0:1,n=Be(s)?0:1;return r!==n?r-n:(s.postedAt||"")<(t.postedAt||"")?-1:1})},_setDraft(e,t,s){let r=this.drafts;this.drafts={...r,[e]:{...r[e]||{},[t]:s}}},_draftHasEdits(e){let t=this.drafts[e];return t&&Object.values(t).some(s=>s!==""&&s!=null)},async _logRow(e){let t=this.drafts[e.id]||{},s=K(e)||{},r={at:new Date().toISOString()};for(let[o]of Ca)r[o]=t[o]!==void 0&&t[o]!==""?Number(t[o])||0:Number(s[o])||0;await A.savePost({...e,metrics:[...e.metrics||[],r]});let n={...this.drafts};delete n[e.id],this.drafts=n},async _logAll(){if(!this.savingAll){this.savingAll=!0;try{let e=this._logRows().filter(t=>this._draftHasEdits(t.id));for(let t of e)await this._logRow(t);e.length&&q.notify({title:"Metrics logged",body:`${e.length} post${e.length===1?"":"s"} updated`,kind:"info"})}finally{this.savingAll=!1}}},async _logFollowers(e){let t=this.followerDrafts[e.id];t===void 0||t===""||(await A.logFollowerCount(e.id,Number(t)),this.followerDrafts={...this.followerDrafts,[e.id]:""},le.refresh())},_postUrl(e){return Object.values(e.postedUrls||{}).find(Boolean)||""},async _fetchRow(e){let t=this._postUrl(e);if(!t)return!1;this.fetchingId=e.id;try{let s=await A.fetchPostStats(t),r=this.drafts,n={...r[e.id]||{}},o=!1;for(let i of["views","likes","comments"])s?.[i]!=null&&(n[i]=String(s[i]),o=!0);return this.drafts={...r,[e.id]:n},o}catch(s){return this.statsError=s?.message||String(s),!1}finally{this.fetchingId=""}},async _pullInstagram(){if(!this.pulling){this.pulling=!0;try{let{posts:e,profiles:t}=await A.pullInsights();await le.refresh(),q.notify({title:"Insights pulled",body:`${Th(t,"account")} and ${Th(e,"post")} updated from Instagram.`,kind:"info"})}catch(e){q.notify({title:"Pulling insights failed",body:e instanceof Error?e.message:String(e),kind:"error"})}finally{this.pulling=!1}}},async _fetchAllDue(){this.statsError="";let e=this._logRows().filter(t=>Be(t)&&this._postUrl(t)&&!Ih(t));for(let t of e)await this._fetchRow(t)},_renderProfilesSection(){let e=this.profiles;return e.length?l`
      <lc-card padding="sm" gap="sm">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">Follower counts</div>
        <div class="flex flex-col gap-1.5">
          ${e.map(t=>{let s=sa(t),r=t.followerSnapshots||[];return l`
              <div class="flex items-center gap-2">
                <lc-icon name=${Pv(t.platform)} size="13" class="text-primary flex-shrink-0"></lc-icon>
                <span class="text-xs truncate flex-1">${t.displayName||t.handle}</span>
                ${r.length>1?l`<lc-sparkline .data=${r.map(n=>Number(n.count)||0)} width="60" height="16"></lc-sparkline>`:""}
                <span class="text-xs text-muted w-16 text-right">${s?se(s):"-"}</span>
                <input type="number" min="0"
                  class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[88px] text-right"
                  placeholder="new count"
                  .value=${this.followerDrafts[t.id]??""}
                  @input=${n=>this.followerDrafts={...this.followerDrafts,[t.id]:n.target.value}}
                  @keydown=${n=>{n.key==="Enter"&&this._logFollowers(t)}} />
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
                    ${Ca.map(([,s])=>l`<th class="font-medium text-right pr-1">${s}</th>`)}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${e.map(s=>{let r=Be(s),n=K(s)||{},o=this.drafts[s.id]||{},i=s.metrics||[];return l`
                      <tr class="border-t border-dim align-middle">
                        <td class="py-1.5 pr-2 max-w-[220px]">
                          <div class="flex items-center gap-1.5">
                            ${r?l`<span class="w-1.5 h-1.5 rounded-full bg-warning flex-shrink-0" title="Snapshot due (${r})"></span>`:""}
                            <a class="truncate text-default hover:text-primary cursor-pointer" @click=${()=>this._openPost(s)}>
                              ${s.title||"Untitled"}
                            </a>
                            ${r?l`<lc-tag size="sm" variant="warning">${r}</lc-tag>`:""}
                          </div>
                        </td>
                        <td class="pr-2 text-muted whitespace-nowrap">${Mv(s.postedAt)}</td>
                        <td class="pr-2">
                          ${i.length>1?l`<lc-sparkline .data=${i.map(a=>Number(a.views)||0)} width="60" height="18"></lc-sparkline>`:l`<span class="text-[10px] text-muted">${i.length?se(n.views):"-"}</span>`}
                        </td>
                        ${Ca.map(([a])=>l`
                          <td class="text-right pr-1">
                            <input type="number" min="0"
                              class="bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default w-[64px] text-right"
                              placeholder=${String(n[a]??0)}
                              .value=${o[a]??""}
                              @input=${c=>this._setDraft(s.id,a,c.target.value)} />
                          </td>
                        `)}
                        <td class="pl-1 whitespace-nowrap">
                          ${Ih(s)?l`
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
    `}});var Ma=5,Rv=/\.(png|jpe?g|webp|gif|avif)$/i,Lv={video:"Reel",carousel:"Carousel",image:"Image"},Zt=e=>Math.round(e).toLocaleString("en-US"),Pa=e=>e.coverUri||e.assets.find(t=>Rv.test(t))||"",Nv=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";let s=t.toLocaleDateString("en-GB",{day:"numeric",month:"short"}),r=t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return`${s} ${r}`},jv=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),Dh=T({tag:"insights-results-view",style:!0,props:{uri:"",scope:u.string({defaultValue:"all",sync:"social"}),posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),accountDays:u.object({defaultValue:{},sync:"insights"}),period:u.string({defaultValue:"30",sync:"insights"}),_all:!1,_thumbs:u.object({defaultValue:{}})},connected(){return this._loadThumbs()},updated({changedProps:e}){if(e.has("posts"))return this._loadThumbs()},async _loadThumbs(){let e=this.posts.filter(r=>!(r.id in this._thumbs)&&(Pa(r)||r.remoteMedia?.thumbnailUrl));if(!e.length)return;let t=await At(e.map(Pa).filter(Boolean)),s={...this._thumbs};for(let r of e)s[r.id]=t[Pa(r)]||r.remoteMedia?.thumbnailUrl||"";this._thumbs=s},_renderStats(e){let t=e.days,s=n=>n?`vs previous ${t} days`:`last ${t} days`,r=(n,o,i,a,c,d="")=>l`
      <lc-card class="rv-stat" padding="md" gap="sm" data-stat=${n}>
        <lc-stat title=${o} value=${i} delta=${a?.delta??""} trend=${a?.trend??"flat"} desc=${s(a)}></lc-stat>
        <lc-sparkline class="rv-spark" .data=${c} width="220" height="36" show-area></lc-sparkline>
        ${d}
      </lc-card>
    `;return l`
      <lc-grid class="rv-stats" min-column-width="200px" gap="md">
        ${r("followers","Followers",e.followers.known?Zt(e.followers.value):"0",e.followers.known?e.followers.change:null,e.followers.series,e.followers.known?"":l`<span class="rv-muted">No follower counts yet.</span>`)}
        ${r("reach","Reach",Zt(e.reach.value),e.reach.change,e.reach.series,l`<span class="rv-muted">${se(e.reach.views)} views</span>`)}
        ${r("engagement","Engagement",vt(e.engagement.value),e.engagement.change,e.engagement.series)}
        ${r("saves","Saves",Zt(e.saves.value),e.saves.change,e.saves.series)}
      </lc-grid>
    `},_renderFollowers(e){let t=e.at(-1)?.value??0,s=e.at(-2)?.value??t,r=t-s,n=`${r>0?"+":r<0?"-":""}${Math.abs(r).toLocaleString("en-US")} followers`;return l`
      <lc-card class="rv-followers" icon="users" heading="Followers" padding="md">
        <span slot="actions" class="rv-muted">${e.length} months</span>
        ${e.length?l`<lc-bar-chart .data=${e} height="180" show-axis .currentIndex=${e.length-1} callout=${n}></lc-bar-chart>`:l`<lc-empty-state size="sm" icon="users" description="Pull insights or connect an account to track followers."></lc-empty-state>`}
      </lc-card>
    `},_renderWorks(e){let t=Math.max(...e.map(s=>s.ratio),1);return l`
      <lc-card class="rv-works" icon="sparkles" heading="What works" padding="md">
        <span slot="actions" class="rv-muted">Views vs your average</span>
        ${e.length?e.map(s=>l`
              <div class="rv-work" data-work=${s.label}>
                <span class="rv-work-label" title=${`${s.n} posts`}>${s.label}</span>
                <lc-progress-bar class="rv-work-bar" size="sm" .value=${s.ratio} .max=${t} variant=${s.ratio>=1?"success":"default"}></lc-progress-bar>
                <span class="rv-work-value" ?data-up=${s.ratio>=1}>${ua(s.ratio)}</span>
              </div>
            `):l`<lc-empty-state size="sm" icon="sparkles" description="Posts with numbers show what works here."></lc-empty-state>`}
      </lc-card>
    `},_renderPosts(e){let t=this.scope==="all"&&this.profiles.length>1,s=this._all?e:e.slice(0,Ma),r=new Map(s.map(a=>[a.post.id,a.post])),n=a=>{let c=this.profiles.find(d=>a.profileIds.includes(d.id));return t&&c?l`<lc-badge soft dot size="xs">@${jv(c)}</lc-badge>`:""},o=[{name:"Post",render:(a,c)=>{let d=r.get(String(c.id));if(!d)return"";let p=this._thumbs[d.id];return l`
            <span class="rv-post">
              <span class="rv-thumb">${p?l`<img src=${p} alt="" />`:l`<lc-icon name="image" size="14"></lc-icon>`}</span>
              <span class="rv-post-text">
                <span class="rv-post-title">${d.title||"Untitled"}</span>
                <span class="rv-post-meta">${n(d)} ${Lv[tr(d)]||"Post"}, ${Nv(d.postedAt)}</span>
              </span>
            </span>
          `}},{name:"Reach",align:"right"},{name:"Views",align:"right"},{name:"Likes",align:"right"},{name:"Saves",align:"right"},{name:"vs avg",align:"right",render:(a,c)=>l`<span class="rv-ratio" ?data-up=${!!c.up}>${a}</span>`}],i=s.map(a=>({id:a.post.id,Reach:Zt(a.reach),Views:Zt(a.views),Likes:Zt(a.likes),Saves:Zt(a.saves),"vs avg":ua(a.vsAvg),up:a.vsAvg>=1}));return l`
      <lc-card class="rv-posts" icon="send" heading="Posts" padding="none">
        ${e.length>Ma?l`<lc-button slot="actions" size="xs" ghost data-all @click=${()=>{this._all=!this._all}}>
              ${this._all?`Top ${Ma}`:`All ${e.length} posts`}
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
    `}});var zv={worked:"",didNot:"",change:""},Oh={now:{label:"Now",variant:"info"},done:{label:"Done",variant:"success"},skipped:{label:"Skipped",variant:"default"}},Fv={worked:"The posts, times and hooks that pulled their weight, and why.",didNot:"What missed, and what it cost.",change:"One thing to do differently next week."},Uv=e=>e instanceof Error?e.message:String(e),Ch=T({tag:"insights-reviews-view",style:!0,props:{uri:"",scope:u.string({defaultValue:"all",sync:"social"}),posts:u.array({defaultValue:[],sync:"insights"}),profiles:u.array({defaultValue:[],sync:"insights"}),accountDays:u.object({defaultValue:{},sync:"insights"}),reviews:u.array({defaultValue:[],sync:"insights"}),selectedWeek:u.string({defaultValue:"",sync:"insights"}),_drafts:u.object({defaultValue:null}),_busy:""},willUpdate({changedProps:e}){e.has("selectedWeek")&&(this._drafts=null)},_selected(){return this.selectedWeek||le.currentWeek()},_values(e){return this._drafts??e?.sections??zv},_edit(e,t,s){this._drafts={...this._values(e),[t]:s}},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return q.message(Uv(s),{kind:"error"}),null}finally{this._busy=""}},async _save(e,t){let s=this._values(t);await this._run("save",()=>le.saveReview(e,s))&&(this._drafts=null,q.message("Review saved.",{kind:"info"}))},_promote(e){let t=e.hookPost;return t?this._run("promote",()=>W.saveHookToLibrary(t,{views:se(e.bestReach)})):null},_renderWeeks(e,t){return l`
      <lc-card class="rvw-weeks" icon="calendar" heading="Weeks" padding="none">
        ${e.map(s=>l`
          <lc-list-row flat class="rvw-week" data-week=${s.start} ?selected=${s.start===t}
            label=${s.state==="now"?`Week ${s.number}, ${Ds(s.start)}`:`Week ${s.number}`}
            hint=${Tp(s)}
            @click=${()=>le.selectWeek(s.start)}>
            <lc-badge slot="trailing" soft size="sm" variant=${Oh[s.state].variant} data-state=${s.state}>${Oh[s.state].label}</lc-badge>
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
    `},_renderCard(e,t){let s=this._values(t),r=!!this._busy;return l`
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
        ${Es.map(({key:n,heading:o})=>l`
          <div class="rvw-field" data-section=${n}>
            <span class="rvw-label">${o}</span>
            <lc-textarea rows="3" fullWidth resize="vertical" placeholder=${Fv[n]} .value=${s[n]}
              @input=${i=>this._edit(t,n,i.detail.value)}></lc-textarea>
          </div>
        `)}
        <div class="rvw-actions">
          <lc-button size="sm" primary data-save ?disabled=${r} @click=${()=>this._save(e.start,t)}>Save the review</lc-button>
          <lc-button size="sm" ghost data-promote ?disabled=${r||!e.hookPost}
            title=${e.hookPost?`From ${e.hookPost.title||"the best post"}`:"No post of this week has a hook"}
            @click=${()=>this._promote(e)}>Promote the hook to the library</lc-button>
        </div>
      </lc-card>
    `},render(){let e=this._selected(),t=Ip(this.reviews,le.currentWeek()),s=this.reviews.find(r=>r.week===e)??null;return l`
      <div class="rvw-inner">
        ${this._renderWeeks(t,e)}
        ${this._renderCard(le.weekSummary(e),s)}
      </div>
    `}});var Vv=/^[a-z][a-z\d+.-]*:/i,Bv=(e,t)=>{let s=new Date(e);if(Number.isNaN(s.getTime()))return"";try{return s.toLocaleString(t,{dateStyle:"medium",timeStyle:"short"})}catch{return s.toISOString()}},Mh=T({tag:"lc-comment",style:!0,props:{author:"",avatar:"",at:"",body:"",concealed:!1,href:"",actions:u.function({defaultValue:null})},render(){let e=typeof document>"u"?"en":document.documentElement.lang||"en",t=zt(this.at,e);return l`
      <lc-avatar class="comment-avatar" part="lc-comment-avatar" size="sm" src=${this.avatar} name=${this.author}></lc-avatar>
      <div class="comment-main" part="lc-comment-main">
        <div class="comment-header" part="lc-comment-header">
          ${this.href?l`<lc-link
                class="comment-author"
                part="lc-comment-author"
                href=${this.href}
                label=${this.author}
                ?external=${Vv.test(this.href)}
              ></lc-link>`:l`<span class="comment-author" part="lc-comment-author">${this.author}</span>`}
          ${t?l`<time class="comment-time" part="lc-comment-time" datetime=${this.at} title=${Bv(this.at,e)}>${t}</time>`:""}
          ${this.concealed?l`<lc-badge class="comment-hidden" part="lc-comment-hidden" size="xs">${U("lc-comment","hidden")}</lc-badge>`:""}
        </div>
        ${this.body?l`<p class="comment-body" part="lc-comment-body">${this.body}</p>`:""}
        ${this.actions?l`<div class="comment-actions" part="lc-comment-actions">${this.actions()}</div>`:""}
      </div>
    `}});var ze="lc-pagination",Ph=T({tag:"lc-pagination",props:{current:1,total:1,siblings:1,showFirst:!0,showLast:!0,showPrevNext:!0,size:u.string({defaultValue:"md",enum:["sm","md","lg"]}),variant:u.string({defaultValue:"default",enum:["default","simple","loadmore","pager"]}),previousLink:u.object({attribute:!1,defaultValue:null}),nextLink:u.object({attribute:!1,defaultValue:null}),loadmoreText:"",hasMore:!0,hrefFor:u.function()},style:!0,goToPage(e){e<1||e>this.total||e===this.current||(this.current=e,this.$emit("change",{page:this.current}))},next(){this.goToPage(this.current+1)},prev(){this.goToPage(this.current-1)},_loadMore(){this.$emit("loadmore")},_getPageNumbers(){let e=[],t=Math.max(1,this.current-this.siblings),s=Math.min(this.total,this.current+this.siblings);this.showFirst&&t>1&&(e.push(1),t>2&&e.push("..."));for(let r=t;r<=s;r++)e.push(r);return this.showLast&&s<this.total&&(s<this.total-1&&e.push("..."),e.push(this.total)),e},_ctrl(e,{cls:t="",label:s,content:r,disabled:n=!1}){let o=e===this.current,i=`pagination-button ${t} ${o?"active":""} ${n?"disabled":""}`.replace(/\s+/g," ").trim();return this.hrefFor?n?l`<span class=${i} aria-label=${s} aria-disabled="true">${r}</span>`:l`<lc-link class=${i} href=${this.hrefFor(e)} aria-label=${s} aria-current=${o?"page":P}>${r}</lc-link>`:l`<button type="button" class=${i} ?disabled=${n} @click=${()=>this.goToPage(e)} aria-label=${s} aria-current=${o?"page":"false"}>${r}</button>`},renderDefault(){let e=this._getPageNumbers(),t=this.current>1,s=this.current<this.total;return l`
      <nav class="pagination" role="navigation" aria-label=${U(ze,"nav")}>
        <ul class="pagination-list">
          ${this.showPrevNext?l`<li>${this._ctrl(this.current-1,{cls:"prev",label:U(ze,"prevPage"),disabled:!t,content:l`<lc-icon name="chevron-left" size="14"></lc-icon>`})}</li>`:P}

          ${e.map(r=>r==="..."?l`<li><span class="pagination-ellipsis">&hellip;</span></li>`:l`<li>${this._ctrl(r,{label:U(ze,"page",{page:r}),content:r})}</li>`)}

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
    `},_pagerLink(e,t){let s=t==="previous"?"chevron-left":"chevron-right",r=U(ze,t==="previous"?"prevPage":"nextPage");return e?l`
      <lc-link class="pagination-pager-link ${t}" href=${e.href} aria-label=${`${r}: ${e.label}`}>
        ${t==="previous"?l`<lc-icon name=${s} size="16"></lc-icon>`:P}
        <span class="pagination-pager-text">
          <span class="pagination-pager-hint">${e.hint||r}</span>
          <span class="pagination-pager-label">${e.label}</span>
        </span>
        ${t==="next"?l`<lc-icon name=${s} size="16"></lc-icon>`:P}
      </lc-link>
    `:l`<span class="pagination-pager-link ${t}" aria-disabled="true"></span>`},renderPager(){return l`
      <nav class="pagination pagination-pager" role="navigation" aria-label=${U(ze,"nav")}>
        ${this._pagerLink(this.previousLink,"previous")}
        ${this._pagerLink(this.nextLink,"next")}
      </nav>
    `},render(){return this.variant==="pager"?this.renderPager():this.variant==="simple"?this.renderSimple():this.variant==="loadmore"?this.renderLoadmore():this.renderDefault()}});var wr="MODEL:GET",vr="MODEL:QUERY",Xn="MODEL:COUNT",Zn="MODEL:EXISTS",eo="MODEL:FACETS",to="MODEL:ADD",so="MODEL:ADD_MANY",xr="MODEL:EDIT",ro="MODEL:REMOVE",no="MODEL:REMOVE_MANY";var qv=[];var Rh=e=>{let t=e.opts;for(let s of[...qv])t=s({...e,opts:t})??t;return t};var Wv="abcdefghijklmnopqrstuvwxyz0123456789",Lh=()=>{let e="";for(let t=0;t<15;t++)e+=Wv[Math.floor(Math.random()*36)];return e},Nh=async(e,t)=>{throw new Error(`Model "${t}": ${e} has no request to go through; call configureModel({ request })`)},jh=Nh,zh=Lh,Ra=(e={})=>{jh=e.request??Nh,zh=e.makeId??Lh},La=()=>jh,Na=()=>zh();var Le=e=>{let t={};for(let[s,r]of e)t[s]=r;return t},oo=(e,t)=>{let s=new Map;return Cr(e,(r,n)=>{n.relationship&&s.set(r,n)}),s.size===0?t:Le(Object.entries(t).flatMap(([r,n])=>{let o=s.get(r);return o===void 0?[[r,n]]:o.belongs?n===void 0?[[r,n]]:[[r,o.relationship==="belongs_many"&&Array.isArray(n)?n.map(St):St(n)]]:[]}))},Hv=(e,t)=>{let s=[];return Cr(e,(r,n)=>{if(t[r]!==void 0||n.defaultValue===void 0||n.relationship&&!n.belongs)return;let o=n.defaultValue;s.push([r,typeof o=="function"?o():o&&typeof o=="object"?structuredClone(o):o])}),s.length===0?t:Le([...Object.entries(t),...s])},Fh=(e,t)=>{let s=new Set;return Cr(e,(r,n)=>{n.immutable&&r!=="id"&&s.add(r)}),s.size===0?t:Le(Object.entries(t).filter(([r])=>!s.has(r)))},Kv=e=>(e?Or(e,"id"):void 0)?.$type==="number",Uh=(e,t,s=null)=>t.id!==void 0&&t.id!==null?t:s!==null?Le([...Object.entries(t),["id",s()]]):Kv(e)?t:Le([...Object.entries(t),["id",Na()]]),Vh=(e,t,s)=>{let r=t in e?e[t]:void 0,n=Hv(r,oo(r,s)),{valid:o,errors:i}=Pr(e,t,n,{operation:"add"});if(!o)throw new Mr(t,i);return n},Bh=(e,t,s,r,n)=>{let o=t in e?e[t]:void 0,i=oo(o,Le([...Object.entries(s),...Object.entries(r),["id",n]])),{valid:a,errors:c}=Pr(e,t,i,{operation:"edit"});if(!a)throw new Mr(t,c);return i};var qh=null;var Yv=e=>typeof e=="string"&&e.startsWith("data:"),Gv=e=>{let[t="",s=""]=e.split(","),r=t.match(/:(.*?);/)?.[1]||"application/octet-stream",n=atob(s),o=new Uint8Array(n.length);for(let i=0;i<n.length;i++)o[i]=n.charCodeAt(i);return new Blob([o],{type:r})},Wh=async(e,t,s)=>{let r=Yv(t)?Gv(t):t;return r instanceof Blob?(await e.upload(r,s)).url:t},Qv=(e,t,s)=>new Promise((r,n)=>{let o=[...t],i=t.length;i===0&&r(o),t.forEach((a,c)=>{Wh(e,a,s).then(d=>{o[c]=d,i-=1,i===0&&r(o)},n)})}),ja=async(e,t,s)=>{if(!qh||!e)return s;let r=qh,n=[];for(let o of Object.keys(e)){if(o.startsWith("$"))continue;let i=Or(e,o).fieldType,a=s[o];i==="file"?n.push([o,await Wh(r,a,{field:o,model:t})]):i==="files"&&Array.isArray(a)&&n.push([o,await Qv(r,a,{field:o,model:t})])}return Le([...Object.entries(s),...n])};var io=new Map,Hh=!1,Jv=e=>{let t=io.get(e.model);if(t){for(let{match:s,cb:r}of[...t])if(e.action==="remove"||e.action==="sync"||s(e.row))try{r(e)}catch(n){Hs.emit({type:"change_callback_failed",model:e.model,error:n})}}},Xv=()=>{Hh||(Hh=!0,Ws.on(Jv))},ao=(e,t,s)=>{Xv();let r={match:Pl(t),cb:s},n=io.get(e);return n||io.set(e,n=new Set),n.add(r),()=>{n.delete(r),n.size===0&&io.delete(e)}};var Kh=Symbol.for("lightstart.model.api"),za=e=>(typeof e=="object"||typeof e=="function")&&e!==null&&Reflect.get(e,Kh)===!0,Zv=e=>typeof e=="string"||typeof e=="number",$r=(e,t)=>t?{...e,opts:t}:e,Yh=(e,t)=>{let s=(o,i)=>La()(o,e,i),r=o=>Rh({model:e,schema:t(),opts:o});return{[Kh]:!0,name:e,get schema(){return t()},get(o,i){return Zv(o)?s(wr,{id:o,opts:r(i??{})}):s(wr,{opts:r(o??{})})},async getAll(o){let a=o?Object.fromEntries(Object.entries(o)):{};return a.total=!1,(await s(vr,{opts:r(a)})).rows},query(o){return s(vr,{opts:r(o??{})})},count(o){return s(Xn,{opts:r(o??{})})},exists(o){return s(Zn,{where:o??{}})},facets(o,i){return s(eo,{fields:o,opts:i??{}})},add:(o,i)=>s(to,$r({row:o},i)),addMany:(o,i)=>s(so,$r({rows:o},i)),edit(o,i,a){let c=p=>s(xr,$r({id:p,patch:i??{}},a));if(typeof o=="string"||typeof o=="number")return c(o);let d=o;return s(xr,$r({id:d.id,patch:{...d}},i))},remove:(o,i)=>s(ro,$r({id:o},i)),removeAll:(o={})=>s(no,{where:o})}};var ex=(e,t)=>{let s=e.schema?.[t]?.targetModel;return Array.isArray(s)?s:typeof s=="string"&&s!=="*"?[s]:[]},tx=e=>{let t={};for(let[s,r]of Object.entries(e))t[s]=r;return t},sx=(e,t,{name:s,eager:r,ready:n})=>{let o=0,i=!1,a=!1,c=!1,d=()=>{if(!i){a=!0;return}c||(c=!0,queueMicrotask(()=>{c=!1,p.refresh().catch(()=>{})}))},p=ve(async()=>{a=!1;let g=await e.query(t);return o=g.total,i=!0,a&&queueMicrotask(d),g.rows},{name:`query:${s}`,eager:r,ready:n});p.own(ao(e.name,void 0,d));for(let g of t.includes??[])for(let f of ex(e,g))p.own(ao(f,void 0,d));return{name:p.name,value:p.value,pending:p.pending,error:p.error,ensure:()=>p.ensure(),refresh:()=>p.refresh(),invalidate:()=>p.invalidate(),mutate:g=>p.mutate(g),peek:()=>p.peek(),subscribe:g=>p.subscribe(g),own:g=>p.own(g),dispose:()=>p.dispose(),get total(){return o}}},Gh=(e,t={})=>{let{name:s=e.name,eager:r=!0,ready:n,...o}=t;return sx(e,tx(o),{name:s,eager:r,ready:n})};var lo="lc-data-table",Qh=T({tag:"lc-data-table",style:!0,props:{columns:u.array({defaultValue:[]}),rows:u.array({defaultValue:[]}),query:u.object({attribute:!1,defaultValue:null}),pageSize:25,pageSizes:u.array({defaultValue:[25,50,100]}),page:1,sortBy:"",sortDir:u.string({defaultValue:"asc",enum:["asc","desc"]}),sortable:!0,selectRow:u.function(),isSelected:u.function(),emptyMessage:"",compact:!1,_queryKey:u.string({reactive:!1,defaultValue:""}),_resource:u.object({reactive:!1,defaultValue:null}),_queryOffs:u.array({reactive:!1,defaultValue:[]})},events:{"page-change":u.object({page:u.number(),pageSize:u.number()}),sort:u.object({sortBy:u.string(),sortDir:u.string()})},connected(){this._syncQuery(),this.$own(()=>this._disposeQuery())},willUpdate({changedProps:e}){let t=e.get("rows"),s=e.has("rows")&&t!==void 0&&t.length!==this.rows.length,r=["sortBy","sortDir","pageSize"].some(o=>e.has(o)&&e.get(o)!==void 0),n=e.has("query")&&e.get("query")!==void 0&&JSON.stringify(e.get("query"))!==JSON.stringify(this.query);(s||r||n)&&(this.page=1),this._syncQuery()},_syncQuery(){let e=this.query;if(!e?.model){this._resource!==null&&(this._disposeQuery(),this._queryKey="");return}let t=typeof e.model=="string"?Yh(e.model,()=>{}):e.model;if(!za(t))return;let s=JSON.stringify([t.name,e.where??null,e.includes??null,this.page,this.pageSize,this.sortBy,this.sortDir]);if(s===this._queryKey&&this._resource!==null)return;this._queryKey=s,this._disposeQuery();let r=Gh(t,{where:e.where,includes:e.includes,order:this.sortBy?this.sortDir==="desc"?`-${this.sortBy}`:this.sortBy:void 0,limit:this.pageSize,offset:(this.page-1)*this.pageSize}),n=()=>this.$requestUpdate();this._resource=r,this._queryOffs=[r.value.subscribe(n),r.pending.subscribe(n),r.error.subscribe(n)],r.ensure().catch(()=>{})},_disposeQuery(){let e=this._queryOffs;this._queryOffs=[];for(let s of e)s();let t=this._resource;this._resource=null,t?.dispose()},_count(){if(this.query?.model){let e=this._resource;return e!==null?e.total:0}return this.rows.length},_queryRows(){let e=this._resource,t=e!==null?e.value.value:void 0;return Array.isArray(t)?t:[]},_emptyMessage(){let e=this._resource;return e===null?this.emptyMessage:e.error.value?U(lo,"failed"):e.pending.value&&this._queryRows().length===0?U(lo,"loading"):this.emptyMessage},_go(e){let t=Qn(e,this._count(),this.pageSize);t!==this.page&&(this.page=t,this.$emit("page-change",{page:t,pageSize:this.pageSize}))},_resize(e){!(e>0)||e===this.pageSize||(this.pageSize=e,this.$emit("page-change",{page:1,pageSize:e}))},_sort(e){e.stopPropagation(),this.sortBy=e.detail.sortBy,this.sortDir=e.detail.sortDir,this.$emit("sort",{sortBy:this.sortBy,sortDir:this.sortDir})},_renderFooter(){let e=this._count();if(!e)return"";let t=Oa(e,this.pageSize),s=Qn(this.page,e,this.pageSize),r=this.pageSizes.filter(n=>n>0);return l`
      <div class="lc-data-table-footer" data-range>
        <span class="lc-data-table-range">${U(lo,"range",lh(s,this.pageSize,e))}</span>
        ${r.length>1&&e>Math.min(...r)?l`
          <label class="lc-data-table-size">
            <span>${U(lo,"perPage")}</span>
            <lc-select size="sm" data-page-size .value=${String(this.pageSize)} .options=${r.map(n=>({value:String(n),label:String(n)}))}
              @change=${n=>this._resize(Number(n.detail.value))}></lc-select>
          </label>
        `:""}
        ${t>1?l`<lc-pagination size="sm" .current=${s} .total=${t} @change=${n=>this._go(n.detail.page)}></lc-pagination>`:""}
      </div>
    `},render(){let e=n=>this._sort(n),t=!!this.query?.model,s=Qn(this.page,this._count(),this.pageSize),r=t?this._queryRows():ah(ih(this.rows,this.columns,this.sortBy,this.sortDir),s,this.pageSize);return l`
      <lc-table
        .columns=${this.columns}
        .rows=${r}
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
    `}});var rx=400,nx=[{value:"",label:"Not decided"},{value:"reel",label:"Reel"},{value:"carousel",label:"Carousel"},{value:"image",label:"Image"},{value:"story",label:"Story"}],ox=[{value:"captured",label:"Captured"},{value:"scripted",label:"Scripted"},{value:"filming",label:"Filming"},{value:"studio",label:"In the studio"},{value:"done",label:"Done"}],Jh=T({tag:"planning-idea-editor",style:!0,props:{id:"",idea:u.object({attribute:!1,defaultValue:null}),niches:u.array({attribute:!1,defaultValue:[]}),missing:!1,busy:!1,_current:u.object({reactive:!1,defaultValue:null}),_dirty:u.boolean({reactive:!1,defaultValue:!1}),_timer:u.number({reactive:!1,defaultValue:0})},connected(){return this.$own(A.$state.subscribe("profiles",()=>this.$requestUpdate())),this.$own(()=>{this.flush()}),Promise.all([this._load(),W.getPositioning().then(e=>{this.niches=e?.niches??[]}).catch(()=>{})])},willUpdate({changedProps:e}){if(e.has("id")&&this.id!==this.idea?.id)return this._load()},async _load(){await this.flush();let e=this.id?await X.getIdea(this.id):null;this._current=e,this.idea=e,this.missing=!e},_fields(){let e=this.idea,t=[...new Set([...this.niches,e?.topic||""].filter(Boolean))],s=A.profiles;return[{name:"title",label:"Title",type:"text",required:!0},{name:"hook",label:"Hook",type:"text",placeholder:"The first line they hear"},{name:"topic",label:"Topic",type:"select",options:[{value:"",label:"No topic"},...t.map(r=>({value:r,label:r}))]},{name:"accountId",label:"Account",type:"select",options:[{value:"",label:"Any account"},...s.map(r=>({value:r.id,label:`@${String(r.handle||r.displayName||"").replace(/^@+/,"")}`}))]},{name:"format",label:"Format",type:"select",options:nx},{name:"stage",label:"Stage",type:"select",options:ox},{name:"shotList",label:"Shot list",type:"array",addLabel:"Add a shot",emptyLabel:"No shots listed yet.",itemFields:[{name:"text",label:"Shot",type:"text"},{name:"done",label:"Done",type:"checkbox"}]},{name:"body",label:"Script",type:"textarea",rows:10,placeholder:"What you say, beat by beat"}]},edit(e,t){this._current&&(this._current={...this._current,[e]:t},this._dirty=!0,clearTimeout(this._timer),this._timer=window.setTimeout(()=>this.flush(),rx))},async flush(){clearTimeout(this._timer);let e=this._current;return!e||!this._dirty?e:(this._dirty=!1,X.saveIdea(e))},async _run(e){let t=this.idea;if(!t||this.busy)return null;this.busy=!0;try{await this.flush();let s=await e(t.id);return this._current=s,this.idea=s,s}finally{this.busy=!1}},_script(){return this._run(e=>X.scriptIdea(e))},async _startProject(){let e=await this._run(t=>X.startProject(t));e?.projectSlug&&await N(`studio://project/${e.projectSlug}`)},async _delete(){let e=this._current;e&&await q.confirm(`Delete "${e.title}"?`,{confirmLabel:"Delete"})&&(clearTimeout(this._timer),this._dirty=!1,await X.deleteIdea(e.id),this._current=null,this.idea=null,await N("planning://ideas"))},render(){let e=this.idea;return e?l`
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
      `}});var Xh=[{name:"captured",label:"Captured",icon:"lightbulb"},{name:"scripted",label:"Scripted",icon:"file-text"},{name:"filming",label:"Filming",icon:"video"},{name:"studio",label:"In the studio",icon:"clapperboard"}],ix=Xh.map(e=>e.name),ax={reel:"Reel",carousel:"Carousel",image:"Image",story:"Story"},lx=(e,t)=>{let s=e.postId?A.posts.find(r=>r.id===e.postId):null;return s?.scheduledAt&&Vo(s.scheduledAt,W.audienceTz())===t?{label:"Today",variant:"warning"}:e.seriesId?{label:"Series",variant:"info"}:e.projectSlug?{label:"Editing",variant:"primary"}:e.stage==="scripted"?{label:"Ready",variant:"success"}:e.score!=null?{label:`Hook ${Math.round(e.score)}/10`,variant:"success"}:null},cx=e=>e.projectSlug?{label:"Open in Projects",uri:`studio://project/${e.projectSlug}`}:e.stage==="captured"?{label:"Script it",uri:`planning://idea/${e.id}`}:{label:"Continue",uri:`planning://idea/${e.id}`},dx=e=>{let t=e.shotList.length?`shot list ${e.shotList.filter(s=>s.done).length} of ${e.shotList.length}`:"";return[ax[e.format]||"",t,e.topic].filter(Boolean).join(", ")},Zh=T({tag:"planning-ideas-view",style:!0,props:{id:"",ideas:u.array({defaultValue:[],sync:"planning"}),ideasMode:u.string({defaultValue:"board",sync:"planning"}),topic:"",draft:"",niches:u.array({attribute:!1,defaultValue:[]}),covers:u.object({attribute:!1,defaultValue:{}}),best:u.object({attribute:!1,defaultValue:null}),busy:!1,_covering:u.object({reactive:!1,defaultValue:null})},connected(){this._covering=new Set;let e=()=>this.$requestUpdate();return this.$own([A.$state.subscribe("scope",e),A.$state.subscribe("profiles",e)]),this.$own(Kl(Hl,()=>this._loadNiches())),this._loadCovers(),Promise.all([this._loadNiches(),this._loadBest()])},updated({changedProps:e}){if(e.has("ideas"))return this._loadCovers()},focusCapture(){requestAnimationFrame(()=>this.querySelector("[data-capture] input")?.focus())},async _loadNiches(){let e=await W.getPositioning().catch(()=>null);this.niches=e?.niches??[]},async _loadBest(){this.best=await X.bestHook().catch(()=>null)},async _loadCovers(){let e=this.ideas.filter(t=>t.projectSlug&&!this._covering.has(t.projectSlug));for(let t of e){this._covering.add(t.projectSlug);let s=await W.projectCover({slug:t.projectSlug,name:t.title}).catch(()=>null);s&&(this.covers={...this.covers,[t.projectSlug]:s})}},_scope(){return A.scope},_visible(){let e=this._scope(),t=this.topic.toLowerCase();return this.ideas.filter(s=>s.stage!=="done"&&(e==="all"||!s.accountId||s.accountId===e)&&(!t||s.topic.toLowerCase()===t))},async capture(){let e=this.draft.trim();if(!e||this.busy)return null;let t=this._scope();this.busy=!0;try{let s=await X.saveIdea(X.newIdea({title:e,topic:this.topic,source:"manual",accountId:t==="all"?"":t}));return this.draft="",s}finally{this.busy=!1}},async _useHook(){let e=this.best;if(!e)return;let t=this._scope(),s=await X.saveIdea(X.newIdea({title:e.hook,hook:e.hook,topic:this.topic,source:"hook",accountId:t==="all"?"":t}));await N(`planning://idea/${s.id}`)},async _move(e,t){let s=this.ideas.find(r=>r.id===e);!s||s.stage===t||!ix.includes(t)||await X.moveIdea(e,t)},_pickTopic(e){this.topic=this.topic===e?"":e},_renderAccount(e){let t=e?A.profiles.find(s=>s.id===e):null;return t?l`<span class="ideas-account"><span class="ideas-dot" style="background:${Ut(t.id)}"></span>@${String(t.handle||t.displayName||"").replace(/^@+/,"")}</span>`:""},_renderCard(e,t){let s=lx(e,t),r=cx(e),n=e.projectSlug?this.covers[e.projectSlug]:"",o=dx(e),i=l`
      ${n?"":s?l`<lc-badge soft size="sm" variant=${s.variant} data-tag>${s.label}</lc-badge>`:""}
      <span class="ideas-card-title">${e.title}</span>
      ${this._renderAccount(e.accountId)||o?l`<span class="ideas-card-meta">${this._renderAccount(e.accountId)}<span>${o}</span></span>`:""}
      <lc-button size="xs" ghost class="ideas-card-action" data-action
        @click=${a=>{a.stopPropagation(),N(r.uri)}}>${r.label}</lc-button>
    `;return n?l`
        <lc-media-card class="ideas-card" aspect="16/9" src=${n} data-idea=${e.id} @click=${()=>N(`planning://idea/${e.id}`)}>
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
    `},render(){if(this.ideasMode==="hooks")return l`<div class="ideas-page"><planning-hooks-view></planning-hooks-view></div>`;let e=Vo(new Date().toISOString(),W.audienceTz())||"";return l`
      <div class="ideas-page">
        ${this._renderTopics()}
        ${this._renderCapture()}
        <lc-kanban class="ideas-board"
          .rows=${this._visible()}
          .columns=${Xh}
          group-by-field="stage"
          .renderItem=${t=>this._renderCard(t,e)}
          .onMove=${(t,s)=>this._move(t,s)}></lc-kanban>
        ${this._renderHookNotice()}
      </div>
    `}});var ef=T({tag:"planning-strategy-view",style:!0,props:{id:"",strategyDocs:u.array({defaultValue:[],sync:"planning"}),doc:u.object({attribute:!1,defaultValue:null})},connected(){return this._load()},willUpdate({changedProps:e}){if(e.has("id"))return this._load()},async _load(){let e=this.id||this.strategyDocs[0]?.slug||"";this.doc=e?await X.getStrategyDoc(e):null},_select(e){N(`planning://strategy/${e.slug.split("/").pop()}`)},render(){let e=this.strategyDocs;if(!e.length)return l`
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
    `}});var ux=[{value:"week",label:"Every week"},{value:"2-weeks",label:"Every other week"},{value:"month",label:"Every month"},{value:"after-event",label:"After each event"}],px=[...Array.from({length:28},(e,t)=>({value:String(t+1),label:String(t+1)})),{value:"last",label:"Last day"}],mx=e=>({title:e.title,accountId:e.accountId||"",sourceId:e.sourceId,templateId:e.templateId||"",every:e.cadence.every,weekday:String(e.cadence.weekday),day:String(e.cadence.day),time:e.cadence.time,tz:e.cadence.tz,anchor:e.cadence.anchor,mode:e.mode,leadTimeHours:e.leadTimeHours,minItems:e.minItems,enabled:e.enabled}),hx=(e,t,s)=>{let r=String(t.templateId||"")||null,n={every:t.every||"week",weekday:Number(t.weekday),day:t.day==="last"?"last":Number(t.day)||1,time:String(t.time||"16:00"),tz:String(t.tz||e.cadence.tz),anchor:String(t.anchor||"")};return{...e,title:String(t.title||"").trim()||"Untitled series",accountId:String(t.accountId||"")||null,sourceId:String(t.sourceId||"list"),templateId:r,kind:s.find(o=>o.id===r)?.kind??(r===e.templateId?e.kind:null),cadence:n,mode:t.mode==="auto"?"auto":"review",leadTimeHours:Number(t.leadTimeHours)||0,minItems:Number(t.minItems)||0,enabled:t.enabled!==!1}},tf=T({tag:"series-editor",style:!0,props:{id:"",profiles:u.array({defaultValue:[],sync:"social"}),scope:u.string({defaultValue:"all",sync:"social"}),_base:u.object({defaultValue:null}),_values:u.object({defaultValue:{}}),_templates:u.array({defaultValue:[]}),_saving:!1},connected(){this._load()},_editingId(){return decodeURIComponent(String(this.id||""))},async _load(){let e=this._editingId(),t=this.scope!=="all"?this.scope:this.profiles[0]?.id,s=e?await Z.getSeries(e):Z.newSeries({accountId:t||null});s&&(this._base=s,this._values=mx(s),this._templates=await W.templateEntries().catch(()=>[]))},_spec(){let e=this._values,t=Z.sources(),s=Z.source(String(e.sourceId||"list")),r=new Set(Z.sourceKinds(s)),n=this._templates.filter(a=>r.has(a.kind)),o=String(e.every||"week"),i=[{key:"title",label:"Title",type:"text",required:!0,placeholder:"Top 5 in Rio"},{key:"accountId",label:"Account",type:"select",options:this.profiles.map(a=>({value:a.id,label:`@${a.handle||a.displayName}`}))},{key:"sourceId",label:"Editions come from",type:"select",options:t.map(a=>({value:a.id,label:a.label}))},{key:"templateId",label:"Template",type:"select",required:!0,options:n.map(a=>({value:a.id,label:a.name}))},{key:"every",label:"Cadence",type:"select",options:ux}];return(o==="week"||o==="2-weeks")&&i.push({key:"weekday",label:"Day",type:"select",options:Pi.map((a,c)=>({value:String(c),label:a}))}),o==="month"&&i.push({key:"day",label:"Day of the month",type:"select",options:px}),o==="2-weeks"&&i.push({key:"anchor",label:"Starting from",type:"date",help:"The first edition goes out on the chosen day on or after this date."}),o!=="after-event"&&i.push({key:"time",label:"Time",type:"time"}),i.push({key:"tz",label:"Timezone",type:"text",placeholder:"America/Sao_Paulo"},{key:"mode",label:"Mode",type:"select",options:[{value:"review",label:"Review first: each edition waits for your approval"},{value:"auto",label:"Auto-publish: each edition is scheduled as soon as it renders"}]},{key:"leadTimeHours",label:"Make each edition this many hours ahead",type:"number",min:1,step:1},{key:"minItems",label:"Fewest entries an edition goes out with",type:"number",min:1,step:1},{key:"enabled",label:"Make editions on their own",type:"boolean"}),i},async _save(){let e=this._base;if(!(!e||this._saving)){this._saving=!0;try{let t=await Z.saveSeries(hx(e,this._values,this._templates));N(`series://${t.id}`)}catch(t){q.message(t instanceof Error?t.message:String(t),{kind:"error"})}finally{this._saving=!1}}},async _delete(){let e=this._base;!e||!await q.confirm(`Delete "${e.title}"? Its posts and projects stay.`,{confirmLabel:"Delete"})||(await Z.deleteSeries(e.id),N("series://list"))},render(){if(!this._base)return l`<lc-empty-state icon="repeat" title="Loading"></lc-empty-state>`;let e=!!this._editingId();return l`
      <div class="series-editor">
        <lc-card icon="repeat" heading=${e?"Edit series":"New series"} padding="md">
          ${$u(this._spec(),this._values,(t,s)=>{this._values={...this._values,[t]:s}})}
          <div slot="footer" class="series-editor-actions">
            ${e?l`<lc-button variant="ghost" @click=${()=>this._delete()}>Delete</lc-button>`:P}
            <lc-button variant="primary" ?disabled=${this._saving||!String(this._values.templateId||"")} @click=${()=>this._save()}>
              ${e?"Save":"Create series"}
            </lc-button>
          </div>
        </lc-card>
      </div>`}});var fx=(e,t,s)=>{let r={};for(let n of new Intl.DateTimeFormat("en-US",{...s,timeZone:t||void 0}).formatToParts(new Date(e)))r[n.type]=n.value;return r};var sf=(e,t)=>{let s=fx(e,t,{weekday:"short",day:"numeric",month:"short"});return`${s.weekday} ${s.day} ${s.month}`};var rf=T({tag:"series-list-view",style:!0,props:{id:"",series:u.array({defaultValue:[],sync:"series"}),busy:u.object({defaultValue:{},sync:"series"}),scope:u.string({defaultValue:"all",sync:"social"}),profiles:u.array({defaultValue:[],sync:"social"}),selected:"",_templateNames:u.object({defaultValue:{}})},connected(){W.templateEntries().then(e=>{this._templateNames=Object.fromEntries(e.map(t=>[t.id,t.name]))}).catch(()=>{})},willUpdate({changedProps:e}){e.has("id")&&(this.selected=this.id)},_inScope(){let e=this.scope==="all"?this.series:this.series.filter(s=>s.accountId===this.scope),t=this.series.find(s=>s.id===this.selected);return t&&!e.includes(t)?[t,...e]:e},_renderAccount(e){let t=this.profiles.find(s=>s.id===e.accountId);return t?l`<span class="series-card-account"><span class="series-card-dot" style="background:${Ut(t.id)}"></span>@${String(t.handle||t.displayName).replace(/^@/,"")}</span>`:l`<span class="series-card-muted">No account</span>`},_template(e){return e.templateId?this._templateNames[e.templateId]||e.templateId:"No template"},_nextLine(e){if(this.busy[e.id])return"Rendering now";let t=Z.nextEdition(e);if(!t)return"Waits for the next event";let s=Z.editionLabel(e,t),r=sf(t.at,e.cadence.tz),n=t.status==="listed"?"":`, ${cu[t.status].label.toLowerCase()}`;return`${s===e.title?r:`${s}, ${r}`}${n}`},_renderCard(e,t){let s=e.mode==="auto";return l`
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
      </div>`}});var Ms=os({props:{accounts:u.array({defaultValue:[]})},connected(){this.accounts=A.instagramAccounts,this.$own(A.$state.subscribe("instagramAccounts",e=>{this.accounts=e}))}});var gx=ct.map(e=>({value:e.id,label:e.label})),bx={connected:{label:"Connected",variant:"success"},expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},yx=e=>e instanceof Error?e.message:String(e),Fa=(e,t)=>`${e} ${t}${e===1?"":"s"}`,wx=e=>{let t=new Date(e||"");return Number.isNaN(t.getTime())?"":t.toLocaleDateString(void 0,{dateStyle:"medium"})},vx=e=>({instagramAccountId:e.instagramAccountId,connectedAt:e.connectedAt,insightsPulledAt:e.insightsPulledAt,followerSnapshots:e.followerSnapshots}),xx=[{term:"Profile and media",detail:"posts, reach, views"},{term:"Publishing",detail:"reels, carousels, images, stories"},{term:"Comments",detail:"read, reply, hide"},{term:"Messages",detail:"reply within 24 hours"}],kr=e=>{let t=String(e||"").match(/^social:\/\/account\/([^?]+)/);return t?decodeURIComponent(t[1]):"new"},nf=T({tag:"social-account-view",style:!0,mixins:[Ms],props:{_loadedUri:u.object({reactive:!1,defaultValue:null}),uri:"",account:u.object(),profiles:u.array({defaultValue:[],sync:"social"}),loading:!0,saving:!1,_busy:"",_tokenOpen:!1,_token:"",_isDefault:!1,_byHand:!1},async connected(){(await ce()).ready&&(this._loadedUri=this.uri,await this._load())},updated(){if(this.uri!==this._loadedUri)return this._loadedUri=this.uri,this._load()},async _load(){this.loading=!0;let e=kr(this.uri);this.account=e==="new"?qt({platform:"instagram"}):await lt(e)||qt({platform:"instagram"}),this._isDefault=e!=="new"&&(await A.getSettings()).defaultProfileId===this.account.id,this.loading=!1},async _setDefault(e){let t=await A.getSettings(),s=e?this.account.id:t.defaultProfileId===this.account.id?"":t.defaultProfileId;await A.saveSettings({...t,defaultProfileId:s}),this._isDefault=s===this.account.id},_patch(e){this.account={...this.account,...e}},async _save(){if(!this.account?.handle?.trim()||this.saving)return;this.saving=!0;let e=kr(this.uri)==="new",t=e?null:await lt(this.account.id),s=await Ct(t?{...this.account,...vx(t)}:this.account);this.saving=!1,this.account={...this.account,...s},e&&N(`social://account/${s.id}`)},_stored(){let e=this.profiles.find(t=>t.id===this.account.id);return e&&(e.updatedAt||"")>=(this.account.updatedAt||"")?e:this.account},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return q.message(yx(s),{kind:"error"}),null}finally{this._busy=""}},_linked(e){if(this._token="",this._tokenOpen=!1,kr(this.uri)!=="new"){this.account={...this.account,...e};return}N(`social://account/${e.id}`)},_profileIdForLink(){return kr(this.uri)==="new"?null:this.account.id},async _connect(){let e=await this._run("connect",()=>A.connectInstagram({profileId:this._profileIdForLink()}));e&&this._linked(e)},async _connectWithToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>A.connectInstagramWithToken(this._profileIdForLink(),e));t&&this._linked(t)},async _replaceToken(){let e=this._token.trim();if(!e)return;let t=await this._run("token",()=>A.replaceInstagramToken(this.account.id,e));t&&(this._linked(t),q.message("The new token is in place.",{kind:"info"}))},async _disconnect(){let t=`Disconnect @${String(this.account.handle||"").replace(/^@+/,"")} from Instagram? Posts queued for it are cancelled.`;if(!await q.confirm(t,{confirmLabel:"Disconnect"}))return;let s=await this._run("disconnect",()=>A.disconnectInstagram(this.account.id));s&&(this.account={...this.account,...s})},async _sync(){let e=await this._run("sync",()=>A.syncInstagram(this.account.id));e&&q.message(`Added ${Fa(e.created,"post")} from Instagram. Matched ${Fa(e.matched,"existing post")}.`,{kind:"info"})},async _pull(){let e=await this._run("pull",()=>A.pullInsights({profileIds:[this.account.id]}));e&&q.message(`Updated insights for ${Fa(e.posts,"post")}.`,{kind:"info"})},async _enableMessages(e){let t=await this._run("messages",()=>A.enableMessages(e));t&&q.message(t,{kind:"error"})},_renderMessages(e,t){return A.messagesAvailable(e)?l`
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
    `},_renderConnection(){let e=this._stored(),t=A.connection(e),s=bx[t],r=t==="connected",n=this.accounts.find(a=>a.id===e.instagramAccountId)||null,o=!!this._busy,i=document.documentElement.lang||"en";return l`
      <lc-card class="sa-card" icon="instagram" heading="Instagram connection" data-card="connection">
        <lc-badge slot="actions" soft size="xs" variant=${s.variant}>${s.label}</lc-badge>
        ${r?l`
          ${n?.expiresAt||e.insightsPulledAt?l`
            <div class="sa-facts">
              ${n?.expiresAt?l`<span>Token valid until ${wx(n.expiresAt)}.</span>`:""}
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
    `},async _delete(){this.account?.id&&await q.confirm(`Delete account "${this.account.displayName||this.account.handle}"?`)&&(await un(this.account.id),N("social://accounts"))},_field(e,t,s,r=""){return l`
      <lc-input type="text" size="sm" fullWidth label=${e} placeholder=${r}
        .value=${t||""}
        @input=${n=>this._patch({[s]:n.detail.value})}></lc-input>
    `},_renderDetails(e){let t=this.account,s=ne(t.platform);return l`
      <lc-card class="sa-card" icon="at-sign" heading="Details" data-card="details">
        <div class="sa-fields">
          <lc-select size="sm" fullWidth label="Platform" .value=${t.platform} .options=${gx}
            @change=${r=>this._patch({platform:r.detail.value})}></lc-select>
          ${this._field("Handle",t.handle,"handle","@yourhandle")}
          ${this._field("Display name",t.displayName,"displayName","Your Brand")}
          ${this._field("Avatar URL",t.avatar,"avatar","https://\u2026 or a library asset URI")}
          <lc-input class="sa-wide" type="text" size="sm" fullWidth label="Default hashtags" placeholder="#brand, #creator"
            .value=${(t.defaultHashtags||[]).join(", ")}
            @input=${r=>this._patch({defaultHashtags:r.detail.value.split(",").map(n=>n.trim()).filter(Boolean)})}></lc-input>
        </div>
        ${s.captionLimit?l`
          <span class="sa-note">${s.label} captions: up to ${s.captionLimit.toLocaleString()} chars, ${s.hashtagLimit} hashtags max.</span>
        `:""}
        <div class="sa-save">
          ${e?"":l`
            <lc-switch size="sm" label="Use as default" ?checked=${this._isDefault}
              @change=${r=>this._setDefault(!!r.detail.checked)}></lc-switch>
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
            ${xx.map(({term:e,detail:t})=>l`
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
    `:l`<div class="sa-grid" data-layout="new">${this._renderDetails(!0)}</div>`},_renderAccount(){let e=this.account,t=ne(e.platform),s=String(e.handle||"").replace(/^@+/,""),r=e.platform==="instagram"&&A.available();return l`
      <header class="sa-head">
        <lc-avatar size="lg" src=${e.avatar||""} name=${e.displayName||s}></lc-avatar>
        <div class="sa-head-text">
          <h1 class="sa-title">${s?`@${s}`:"Account"}</h1>
          <span class="sa-sub">${t.label} account</span>
        </div>
      </header>
      <div class="sa-grid" data-layout=${r?"account":"single"}>
        ${r?this._renderConnection():""}
        ${this._renderDetails(!1)}
      </div>
      <lc-button size="sm" ghost class="sa-delete" icon="trash-2" @click=${()=>this._delete()}>Delete</lc-button>
    `},render(){return this.loading||!this.account?l`<div class="sa-page"><span class="sa-note">Loading…</span></div>`:l`
      <div class="sa-page">
        ${kr(this.uri)==="new"?this._renderNew():this._renderAccount()}
      </div>
    `}});var of=e=>{let t={};for(let s of e||[])for(let r of s.profileIds||[])t[r]=(t[r]||0)+1;return t},af=e=>{let t=[];for(let s of e||[])typeof s.series=="string"&&s.series&&!t.includes(s.series)&&t.push(s.series);return t};var $x={connected:{label:"Connected",variant:"success"},none:{label:"Not connected",variant:"default"},expired:{label:"Expired",variant:"warning"}},lf=T({tag:"social-accounts-view",style:!0,mixins:[Ms],props:{uri:"",profiles:u.array({defaultValue:[],sync:"social"}),posts:u.array({defaultValue:[],sync:"social"}),instagramSyncedAt:u.object({defaultValue:{},sync:"social"})},async connected(){if((await ce()).ready)return A.refresh()},_connection(e){if(e.platform!=="instagram"||!A.available())return null;let t=A.connection(e);return $x[t]??{label:t,variant:"warning"}},_columns(){let e=of(this.posts);return[{name:"Account",sortValue:t=>t.handle,render:(t,s)=>l`
          <span class="sav-account">
            <span class="sav-avatar" style=${s.avatar?`background-image:url(${s.avatar})`:""}>
              ${s.avatar?"":l`<lc-icon name=${ne(s.platform).icon} size="16"></lc-icon>`}
            </span>
            <span class="sav-names">
              <strong>@${s.handle}</strong>
              ${s.displayName?l`<span>${s.displayName}</span>`:""}
            </span>
          </span>`},{name:"Platform",sortValue:t=>t.platform,render:(t,s)=>ne(s.platform).label},{name:"Instagram",sortValue:t=>this._connection(t)?.label??"",render:(t,s)=>{let r=this._connection(s);return r?l`<lc-badge size="sm" soft variant=${r.variant}>${r.label}</lc-badge>`:""}},{name:"Messages",sortValue:t=>A.available()&&A.messagesAvailable(t)?1:0,render:(t,s)=>this._connection(s)?.label==="Connected"?A.messagesAvailable(s)?"On":"Off":""},{name:"Synced",sortValue:t=>this.instagramSyncedAt[t.id]??"",render:(t,s)=>this.instagramSyncedAt[s.id]?zt(this.instagramSyncedAt[s.id]):""},{name:"Posts",align:"right",sortValue:t=>e[t.id]??0,render:(t,s)=>String(e[s.id]??0)}]},render(){return l`
      <div class="sav-page">
        <lc-data-table
          data-social-accounts
          .columns=${this._columns()}
          .rows=${this.profiles}
          .selectRow=${e=>N(`social://account/${e.id}`)}
          emptyMessage="No accounts yet."
        ></lc-data-table>
      </div>
    `}});var kx={danger:"danger",warning:"warning",success:"success",info:"info"},cf=T({tag:"social-calendar-event",style:!0,props:{event:u.object({attribute:!1,defaultValue:null}),profile:u.object({attribute:!1,defaultValue:null}),thumb:"",compact:!1},_dragStart(e){let t=this.event;t&&(e.stopPropagation(),e.dataTransfer?.setData("text/plain",t.id),e.dataTransfer&&(e.dataTransfer.effectAllowed="move"))},_renderAccount(){let e=this.profile;if(!e)return"";let t=`@${String(e.handle||e.displayName||"").replace(/^@+/,"")}`;return l`<span class="social-cal-account"><span class="social-cal-dot" style="background:${Ut(e.id)}"></span>${t}</span>`},render(){let e=this.event;if(!e)return"";if(e.kind==="slot")return l`
        <div class="social-cal-slot" data-slot=${e.date} data-time=${e.time}>
          <lc-icon name="plus" size="14"></lc-icon>
          <span>Open slot, ${e.reason}</span>
        </div>
      `;let t=e.color||(this.profile?Ut(this.profile.id):"var(--color-surface-darker, var(--border-color))"),s=e.kind==="entry"?e.icon||"calendar":e.kind==="edition"?"repeat":"",r=e.kind==="post"&&e.status!=="posted",n=r?o=>this._dragStart(o):null;return this.compact?l`
        <div class="social-cal-chip" data-event=${e.id} data-kind=${e.kind} style="--social-cal-edge:${t}"
          draggable=${r?"true":"false"} @dragstart=${n}>
          ${s?l`<lc-icon name=${s} size="10"></lc-icon>`:""}
          <span class="social-cal-chip-time">${e.time}</span>
          <span class="social-cal-chip-title">${e.title}</span>
        </div>
      `:l`
      <div class="social-cal-event" data-event=${e.id} data-kind=${e.kind} style="--social-cal-edge:${t}"
        draggable=${r?"true":"false"} @dragstart=${n}>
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
        <lc-badge soft dot size="sm" variant=${kx[e.tone]||"default"} data-note>${e.note}</lc-badge>
      </div>
    `}});var df=Fe(0),jM=Fe(0),uf=(e,t)=>()=>{};var ff=[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"}],Ua=ff.map(e=>e.value),pf="Social",_x=new Set(["series","planning","insights","studio","library"]),_r=e=>_x.has(e)||is.value.includes(e),Sx=e=>new URLSearchParams(String(e||"").split("?")[1]||""),mf=e=>/^\d{4}-\d{2}-\d{2}$/.test(e),hf=(e,t)=>{let[s,r]=e.split("-").map(Number);return new Date(Date.UTC(s,r-1+t,1)).toISOString().slice(0,10)},co=(e,t)=>new Intl.DateTimeFormat("en",{...t,timeZone:"UTC"}).format(new Date(`${e}T00:00:00Z`)),Ax=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Ix=["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"],Tx=e=>Ix[e]??String(e),gf=T({tag:"social-calendar-view",style:!0,props:{uri:"",posts:u.array({defaultValue:[],sync:"social"}),profiles:u.array({defaultValue:[],sync:"social"}),scope:u.string({defaultValue:"all",sync:"social"}),mode:u.string({defaultValue:"week",enum:Ua}),anchor:"",positioning:u.object({attribute:!1,defaultValue:null}),thumbs:u.object({attribute:!1,defaultValue:{}}),space:"all",sourced:u.array({attribute:!1,defaultValue:[]}),_sourcedKey:u.string({reactive:!1,defaultValue:""}),_thumbing:u.object({reactive:!1,defaultValue:null})},async connected(){if(!(await ce()).ready)return;this._thumbing=new Set,await A.refresh(),this._applyUri();let e=()=>this.$requestUpdate();return this.$own(uf(df,()=>this._loadPositioning())),_r("series")&&this.$own(Z.$state.subscribe("series",e)),_r("planning")&&this.$own(X.$state.subscribe("ideas",e)),this.$own(fe(nd,()=>(this._sourcedKey="",this._loadSourced()))),this._loadThumbs(),this._loadPositioning().then(()=>this._loadSourced())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUri()},updated({changedProps:e}){if(e.has("anchor")||e.has("mode"))return Promise.all([this._loadThumbs(),this._loadSourced()]);if(e.has("posts"))return this._loadThumbs()},_sources(){return[]},_spaces(){return[pf,...new Set(this._sources().map(e=>e.space))]},async _loadSourced(){let e=this._sources(),{from:t,to:s}=this._range(),r=`${e.map(i=>i.id).join(",")}|${t}|${s}`;if(r===this._sourcedKey)return;this._sourcedKey=r;let n=this._tz(),o=await Promise.all(e.map(async i=>{let a=await i.entries(t,s).catch(()=>[]),c=new Map(i.kinds.map(d=>[d.id,d]));return a.map(d=>Kp(d,{source:i.id,space:i.space,kind:c.get(d.kind),tz:n}))}));r===this._sourcedKey&&(this.sourced=o.flat())},_inSpace(e){return this.space==="all"?!0:e.kind==="entry"?e.space===this.space:this.space===pf},_applyUri(){let e=Sx(this.uri),t=e.get("view")||"",s=e.get("date")||"";Ua.includes(t)&&(this.mode=t),mf(s)&&(this.anchor=s)},async _loadPositioning(){this.positioning=null},_tz(){return this.positioning?.timezone||Oe()},_today(){return Ke(Date.now(),this._tz())},_day(){return mf(this.anchor)?this.anchor:this._today()},_inScope(e){return this.scope==="all"||e.profileIds.includes(this.scope)},_scopedPosts(){return this.posts.filter(e=>this._inScope(e))},_profile(e){return this.profiles.find(t=>t.id===e)??null},_range(){let e=this._tz(),t=this._day();if(this.mode==="month"){let r=`${t.slice(0,7)}-01`;return{from:fr(jt(r,-7),"00:00",e),to:fr(jt(hf(r,1),14),"00:00",e)}}let s=xe(t,e);return{from:s.from,to:s.to}},_forecast(e,t){return _r("series")?Z.forecast(e,t,{scope:this.scope}):[]},_events(){let e=this._tz(),t=this._scopedPosts().map(i=>Wp(i,e)).filter(i=>!!i),s=new Set(t.map(i=>i.postId)),{from:r,to:n}=this._range(),o=this._forecast(r,n).filter(i=>!i.postId||!s.has(i.postId)).map(i=>Hp(i,e,Z.uri(i.seriesId)));return[...t,...o].sort((i,a)=>i.date===a.date?i.time.localeCompare(a.time):i.date.localeCompare(a.date))},_stats(){let e=this._tz(),t=xe(this._day(),e);return Vn({posts:this._scopedPosts(),editions:this._forecast(t.from,t.to),cadence:this.positioning?.cadence??null,now:Date.now(),tz:e,day:this._day()})},_slots(e,t){return this.mode==="month"?[]:Yp({days:xe(this._day(),this._tz()).days,events:e,cadence:this.positioning?.cadence??null,openSlots:t.openSlots,bestHours:t.bestHours,today:this._today()})},async _loadThumbs(){let e=this._scopedPosts().filter(n=>!this._thumbing.has(n.id)&&(n.coverUri||n.carouselSlug)&&!n.remoteMedia?.thumbnailUrl);if(!e.length)return;for(let n of e)this._thumbing.add(n.id);let t=e.map(n=>n.coverUri).filter(n=>!!n&&!/\.(mp4|webm|mov|mkv)$/i.test(n)),s=t.length?await At(t).catch(()=>({})):{},r={};for(let n of e){let o=n.coverUri?s[n.coverUri]:null;if(o)r[n.id]=o;else if(n.carouselSlug&&_r("studio")){let i=await W.projectCover({slug:n.carouselSlug,name:n.title}).catch(()=>null);i&&(r[n.id]=i)}}Object.keys(r).length&&(this.thumbs={...this.thumbs,...r})},_thumbOf(e){return e.kind==="entry"?e.thumb||"":e.kind!=="post"||!e.postId?"":this.thumbs[e.postId]||(e.thumb&&/^https?:/.test(e.thumb)?e.thumb:"")},async _dropOnDay(e,t){if(!t?.startsWith("post:"))return;let s=this.posts.find(i=>i.id===t.slice(5));if(!s||s.status==="posted")return;let r=this._tz(),n=s.scheduledAt&&bt(s.scheduledAt,r).time||"12:00",o=it(e,n,r);!o||o===s.scheduledAt||await A.savePost({...s,scheduledAt:o})},async _newPost(e,t){let s=e?it(e,t||"12:00",this._tz()):null,r=A.newPost({title:"New post",scheduledAt:s,profileIds:this.scope==="all"?[]:[this.scope]}),n=await A.savePost(r);await N(`social://post/${n.id}`)},_open(e){if(e.kind==="slot")return this._newPost(e.date,e.time);if(e.uri)return N(e.uri)},_step(e){let t=this._day();this.anchor=this.mode==="month"?hf(t,e):jt(t,e*(this.mode==="day"?1:7))},_setMode(e){Ua.includes(e)&&(this.mode=e)},_renderEvent(e,t=!1){let s=e.kind!=="slot"&&e.accountId?this._profile(e.accountId):null,r=e.kind==="slot"?"":this._thumbOf(e);return l`<social-calendar-event .event=${e} .profile=${s} thumb=${r} ?compact=${t}></social-calendar-event>`},_renderTopStrip(){let e=this._day(),t=this.mode==="day"?co(e,{weekday:"long",month:"long",day:"numeric",year:"numeric"}):co(e,{month:"long",year:"numeric"});return l`
      <div class="social-cal-strip">
        <div class="social-cal-switch">
          <lc-button size="sm" ghost iconOnly icon="chevron-left" tooltip="Previous" data-nav="prev" @click=${()=>this._step(-1)}></lc-button>
          <button class="social-cal-label" type="button" title="Back to today" data-month-label @click=${()=>{this.anchor=""}}>${t}</button>
          <lc-button size="sm" ghost iconOnly icon="chevron-right" tooltip="Next" data-nav="next" @click=${()=>this._step(1)}></lc-button>
        </div>
        <lc-segmented size="sm" .options=${ff} value=${this.mode}
          @change=${s=>this._setMode(s.detail.value)}></lc-segmented>
        <lc-button size="sm" primary icon="plus" data-new-post @click=${()=>this._newPost()}>New post</lc-button>
      </div>
    `},_renderWeekCard(e){let t=xe(this._day(),this._tz()),r=t.days.some(o=>o.isToday)?"This week":`Week of ${co(t.start,{month:"short",day:"numeric"})}`,n=[{id:"posted",label:"Posted",value:String(e.posted)},{id:"scheduled",label:"Scheduled",value:String(e.scheduled)},{id:"editions",label:"Series editions",value:String(e.editions)},{id:"open",label:"Open slots",value:e.target?String(e.openSlots):"No target"},{id:"best",label:"Best hours",value:e.bestHours?.label||"Not measured yet"},{id:"streak",label:"Streak",value:Ax(e.streak,"week")}];return l`
      <lc-card class="social-cal-week-card" icon="calendar-check" heading=${r} data-week-card>
        <dl class="social-cal-stats">
          ${n.map(o=>l`
            <div class="social-cal-stat" data-stat=${o.id}>
              <dt>${o.label}</dt>
              <dd data-value>${o.value}</dd>
            </div>
          `)}
        </dl>
      </lc-card>
    `},_renderNotice(e,t){let s=t[0],r=_r("planning")?X.ideasReady().length:0;if(!s&&!r)return"";let n=s&&e.bestHours&&Number(s.time.slice(0,2))>=e.bestHours.start&&Number(s.time.slice(0,2))<e.bestHours.end,o=[s?`${co(s.date,{weekday:"long"})} ${s.time} is open${n?" and it is your best hour.":"."}`:"",r?`${Tx(r)} ${r===1?"idea is":"ideas are"} scripted.`:""].filter(Boolean);return l`
      <lc-alert variant="tip" data-notice>
        <span>${o.join(" ")}</span>
        <div class="social-cal-notice-actions">
          ${s?l`<lc-button size="xs" @click=${()=>this._newPost(s.date,s.time)}>Plan a post</lc-button>`:""}
          ${r?l`<lc-button size="xs" ghost @click=${()=>N("planning://ideas")}>Open ideas</lc-button>`:""}
        </div>
      </lc-alert>
    `},_renderMini(){let e=this._day(),[t,s]=e.split("-").map(Number);return l`
      <lc-card class="social-cal-mini-card" padding="sm">
        <lc-calendar class="social-cal-mini" view-mode="month"
          .showViewToggle=${!1} .showNavigation=${!1} .showTodayButton=${!1} .dayPanel=${!1}
          .currentMonth=${s-1} .currentYear=${t} .selectedDate=${e}
          @day-click=${r=>{this.anchor=r.detail.date}}></lc-calendar>
      </lc-card>
    `},_renderDay(e){let t=this._day(),s=e.filter(r=>r.date===t);return l`
      <lc-card class="social-cal-day" padding="sm" data-day=${t}>
        ${s.length?s.map(r=>l`<div class="social-cal-day-row" @click=${()=>this._open(r)}>${this._renderEvent(r)}</div>`):l`<lc-empty-state size="sm" icon="calendar" description="Nothing on this day."></lc-empty-state>`}
      </lc-card>
    `},_renderCalendar(e){let t=this._day(),[s,r]=t.split("-").map(Number),n=this.mode==="month";return l`
      <lc-calendar class=${n?"social-cal-month":"social-cal-week"} view-mode=${n?"month":"week"}
        .showViewToggle=${!1} .showNavigation=${!1} .showTodayButton=${!1} .dayPanel=${!1}
        .currentMonth=${r-1} .currentYear=${s} .selectedDate=${t}
        .events=${e}
        .renderEvent=${o=>this._renderEvent(o,n)}
        .onDayDrop=${(o,i)=>this._dropOnDay(o,i)}
        @day-click=${o=>{this.anchor=o.detail.date}}
        @event-click=${o=>this._open(o.detail.event)}></lc-calendar>
    `},_renderSpaces(){let e=this._spaces();if(e.length<2)return"";let t=[{value:"all",label:e.length===2?"Both":"All"},...e.map(r=>({value:r,label:r}))],s=this._sources().flatMap(r=>r.kinds.map(n=>({...n,space:r.space})));return l`
      <div class="social-cal-spaces">
        <lc-segmented size="sm" data-cal-spaces .options=${t} value=${this.space}
          @change=${r=>{this.space=r.detail.value}}></lc-segmented>
        <span class="social-cal-legend" data-cal-legend>
          ${s.map(r=>l`<span class="social-cal-legend-item" data-kind=${r.id}><span class="social-cal-dot" style="background:${r.color}"></span>${r.label}<span class="social-cal-legend-space">${r.space}</span></span>`)}
        </span>
      </div>
    `},render(){let e=this._events(),t=this._stats(),s=this._slots(e,t),r=[...e,...this.sourced,...s].filter(n=>this._inSpace(n)).sort((n,o)=>n.date===o.date?n.time.localeCompare(o.time):n.date.localeCompare(o.date));return l`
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
            ${this.mode==="day"?this._renderDay(r):this._renderCalendar(r)}
            ${this.mode==="month"?l`<p class="social-cal-hint">Drag a post to another day to move it.</p>`:""}
          </main>
        </div>
      </div>
    `}});var uo=(e,t,{loading:s,empty:r,error:n,ensure:o=!0}={})=>()=>{o&&Promise.resolve(e.ensure()).catch(()=>{});let i=e.value.value;if(i!=null)return r&&Array.isArray(i)&&i.length===0?r():t(i);let a=e.error.value;return a?n?n(a):l`<lc-flex justify="center" class="py-16"><lc-text size="sm" class="text-muted">${U("lc-async","failed")}</lc-text></lc-flex>`:(e.pending.value,s?s():l`<lc-flex justify="center" class="py-16"><lc-spinner></lc-spinner></lc-flex>`)};var bf=e=>e instanceof Error?e.message:String(e),yf=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),Va=e=>e.username||e.from?.username||"",Ba=e=>`new:${e}`,wf=T({tag:"social-post-comments-panel",props:{post:u.object({attribute:!1,defaultValue:null}),profiles:u.array({attribute:!1,defaultValue:[]}),_active:"",_commentsEnabled:u.object({defaultValue:{}}),_reply:u.object({defaultValue:{open:"",drafts:{}}}),_busy:"",_checked:u.object({reactive:!1,defaultValue:()=>new Set})},updated(){let e=this.post,t=this._activeTarget();if(!e||!t)return;let s=`${e.id}:${t.mediaId}`;if(!this._checked.has(s))return this._checked.add(s),A.checkComments(e.id,t.profileId).catch(()=>[])},_targets(){let e=this.post;if(!e||!A.available())return[];let t=[];for(let[s,r]of Object.entries(e.publications)){let n=this.profiles.find(o=>o.id===s);r.mediaId&&n&&t.push({profileId:s,mediaId:r.mediaId,profile:n})}return t},_activeTarget(){let e=this._targets();return e.find(t=>t.profileId===this._active)||e[0]||null},async _run(e,t){if(this._busy)return null;this._busy=e;try{return await t()}catch(s){return q.message(bf(s),{kind:"error"}),null}finally{this._busy=""}},_setDraft(e,t){this._reply={...this._reply,drafts:{...this._reply.drafts,[e]:t}}},_clearDraft(e){let t=Object.fromEntries(Object.entries(this._reply.drafts).filter(([s])=>s!==e));this._reply={open:this._reply.open===e?"":this._reply.open,drafts:t}},_toggleReply(e){this._reply={...this._reply,open:this._reply.open===e?"":e}},async _setEnabled(e,t){let s=this.post;if(!s)return;let r=this._commentsEnabled[e.mediaId]??!0;this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:t},await this._run(`toggle:${e.mediaId}`,()=>A.setCommentsEnabled(s.id,e.profileId,t))||(this._commentsEnabled={...this._commentsEnabled,[e.mediaId]:r})},async _refresh(e){let t=this.post;t&&await this._run(`refresh:${e.mediaId}`,()=>A.checkComments(t.id,e.profileId))},async _comment(e){let t=this.post,s=Ba(e.mediaId),r=(this._reply.drafts[s]||"").trim();if(!t||!r)return;await this._run(`comment:${e.mediaId}`,()=>A.createComment(t.id,e.profileId,r))&&this._clearDraft(s)},async _sendReply(e,t){let s=this.post,r=(this._reply.drafts[t.id]||"").trim();if(!s||!r)return;await this._run(`reply:${t.id}`,()=>A.replyComment(s.id,e.profileId,t.id,r))&&this._clearDraft(t.id)},async _hide(e,t){let s=this.post;s&&await this._run(`hide:${t.id}`,()=>A.hideComment(s.id,e.profileId,t.id,!t.hidden))},async _delete(e,t){let s=this.post;if(!s)return;let r=Va(t),n=r?`Delete the comment from @${r}? This cannot be undone.`:"Delete this comment? This cannot be undone.";await q.confirm(n,{confirmLabel:"Delete"})&&await this._run(`delete:${t.id}`,()=>A.deleteComment(s.id,e.profileId,t.id))},_renderCommentActions(e,t,s){let r=!!this._busy;return l`
      ${s?l`<lc-button size="xs" variant="ghost" @click=${()=>this._toggleReply(t.id)}>Reply</lc-button>`:""}
      <lc-button size="xs" variant="ghost" ?disabled=${r} @click=${()=>this._hide(e,t)}>${t.hidden?"Unhide":"Hide"}</lc-button>
      <lc-button size="xs" variant="ghost" ?disabled=${r} @click=${()=>this._delete(e,t)}>Delete</lc-button>
    `},_renderComment(e,t,s){let r=Va(t);return l`
      <lc-comment
        author=${r||"Instagram user"}
        at=${t.timestamp||""}
        body=${t.text||""}
        href=${r?`https://www.instagram.com/${r}`:""}
        ?concealed=${!!t.hidden}
        .actions=${()=>this._renderCommentActions(e,t,s)}
      ></lc-comment>
    `},_renderReplyComposer(e,t){let s=this._reply.drafts[t.id]||"",r=Va(t);return l`
      <div class="flex flex-col gap-1.5 pl-10">
        <lc-textarea rows="2" fullWidth placeholder=${r?`Reply to @${r}`:"Reply"}
          .value=${s}
          @input=${n=>this._setDraft(t.id,n.detail.value)}></lc-textarea>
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
        ${s.length?l`<div class="flex flex-col gap-2 pl-10">${s.map(r=>this._renderComment(e,r,!1))}</div>`:""}
      </div>
    `},_renderPanel(e){let t=this.post,s=A.comments(t.id,e.profileId),r=this._commentsEnabled[e.mediaId]??!0,n=!!this._busy,o=this._reply.drafts[Ba(e.mediaId)]||"",i=l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <lc-switch size="sm" label="Comments enabled" ?checked=${r} ?disabled=${!s||n}
          @change=${a=>this._setEnabled(e,a.detail.checked)}></lc-switch>
        <lc-button size="sm" variant="ghost" ?disabled=${!s||n} @click=${()=>this._refresh(e)}>
          <lc-icon name="refresh-cw" size="13"></lc-icon> Refresh
        </lc-button>
      </div>
    `;return s?l`
      ${i}
      ${uo(s,a=>l`<div class="flex flex-col gap-3">${a.map(c=>this._renderThread(e,c))}</div>`,{empty:()=>l`<lc-empty-state size="sm" icon="message-circle" description="No comments yet."></lc-empty-state>`,loading:()=>l`<div class="flex justify-center py-4"><lc-spinner size="sm"></lc-spinner></div>`,error:a=>l`<lc-alert variant="error">${bf(a)}</lc-alert>`})}
      <div class="flex flex-col gap-1.5">
        <lc-textarea rows="2" fullWidth placeholder="Add a comment"
          .value=${o}
          @input=${a=>this._setDraft(Ba(e.mediaId),a.detail.value)}></lc-textarea>
        <lc-button size="sm" variant="primary" class="self-end" ?disabled=${!o.trim()||n}
          @click=${()=>this._comment(e)}>Comment</lc-button>
      </div>
    `:l`
        ${i}
        <span class="text-[11px] text-muted">Connect @${yf(e.profile)} to read the comments.</span>
      `},render(){let e=this._targets(),t=this._activeTarget();if(!t)return"";let s=e.indexOf(t);return l`
      <div class="flex flex-col gap-3">
        ${e.length>1?l`
            <lc-tabs variant="underline" .activeTab=${s}
              @tab-change=${r=>{this._active=e[r.detail]?.profileId||""}}>
              ${e.map(r=>l`<button slot="tab">@${yf(r.profile)}</button>`)}
              <div slot="panel" class="flex flex-col gap-3 pt-3">${this._renderPanel(t)}</div>
            </lc-tabs>
          `:l`<div class="flex flex-col gap-3">${this._renderPanel(t)}</div>`}
      </div>
    `}});var xf=/\.(mp4|mov|webm)$/i,Ex={expired:{label:"Expired",variant:"warning"},revoked:{label:"Revoked",variant:"danger"},none:{label:"Not connected",variant:"default"}},Dx={connected:"Instagram, connected",expired:"Instagram, the connection expired",revoked:"Instagram, access removed",none:"Instagram, not connected"},Ox={feed:"Reel, shared to feed",reel:"Reel only",story:"Story"},Cx=e=>e instanceof Error?e.message:String(e),Mx=e=>e?.platform==="instagram",Px=e=>String(e.handle||e.displayName||"").replace(/^@+/,""),vf=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:Oe()})}catch{return t.toLocaleString()}},Rx=e=>e.format==="carousel"||e.assets.length>1?["feed"]:e.assets.length&&!xf.test(e.assets[0])?["feed","story"]:["feed","reel","story"],$f=T({tag:"social-post-publish-panel",mixins:[Ms],props:{post:u.object({attribute:!1,defaultValue:null}),profiles:u.array({attribute:!1,defaultValue:[]}),publishing:u.object({defaultValue:{},sync:"social"}),_pending:"",_errors:u.object({defaultValue:{}})},events:{"placement-change":u.object({placement:u.string()})},_setPlacement(e){!this.post||e===this.post.placement||this.$emit("placement-change",{placement:e})},async _publish(e){let t=this.post;if(!t||this._pending)return;let s=`${t.id}:${e}`;this._errors=Object.fromEntries(Object.entries(this._errors).filter(([r])=>r!==s)),this._pending=e;try{await A.publishPost(t.id,{profileIds:[e]})}catch(r){this._errors={...this._errors,[s]:Cx(r)}}finally{this._pending=""}},_status(e,t,{running:s,error:r}){let n=e.publications[t.id];return s?{label:"Publishing",variant:"info"}:n?.mediaId?{label:"Published",variant:"success"}:r?{label:"Failed",variant:"danger"}:n?.jobId?{label:"Queued",variant:"warning"}:Ex[A.connection(t)]||{label:"Not published",variant:"default"}},_renderPlacement(e){let t=Rx(e),s=xf.test(e.assets[0]||"")&&e.assets.length===1,r=vd.filter(n=>t.includes(n.id)).map(n=>({value:n.id,label:s&&Ox[n.id]||n.label}));return l`
      <div class="flex flex-col gap-1.5">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Placement</span>
        <lc-segmented size="sm" block data-placement .value=${e.placement} .options=${r}
          @change=${n=>this._setPlacement(n.detail.value)}></lc-segmented>
      </div>
    `},_renderPublished(e){return l`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] text-muted">${e.publishedAt?`Published ${vf(e.publishedAt)}`:"Published"}</span>
        ${e.permalink?l`<lc-link class="text-[11px]" href=${e.permalink} external label="View on Instagram"></lc-link>`:""}
      </div>
    `},_renderActions(e,t,s,r){let n=A.blockers(e,t.id),o=!!this._pending||!!this.publishing[e.id],i=A.connection(t)==="connected";return l`
      <div class="flex items-center gap-2 flex-wrap">
        ${r?l`<lc-badge soft size="xs" data-quota variant=${r.used>=r.total?"danger":"success"}>${r.used} of ${r.total} today</lc-badge>`:""}
        <span class="flex-1"></span>
        ${i?l`<lc-button size="xs" ghost title=${n[0]||""} ?disabled=${n.length>0||o}
              @click=${()=>this._publish(t.id)}>
              <lc-icon name=${s?"rotate-ccw":"send"} size="12"></lc-icon> ${s?"Retry":"Publish to this account"}
            </lc-button>`:l`<lc-button size="xs" ghost @click=${()=>N(`social://account/${t.id}`)}>Open account</lc-button>`}
      </div>
    `},_renderQuotaActions(e,t,s){let r=A.connection(t)==="connected"?A.accountFor(t):null;if(!r)return this._renderActions(e,t,s,null);let n=()=>this._renderActions(e,t,s,null);return uo(A.quota(r.id),o=>this._renderActions(e,t,s,o),{loading:n,error:n})},_renderTarget(e,t){let s=e.publications[t.id]||{},r=this.publishing[e.id],n=r?.profileId===t.id?r:this._pending===t.id?{profileId:t.id,stage:"hosting"}:null,o=s.error||this._errors[`${e.id}:${t.id}`]||"",i=this._status(e,t,{running:n,error:o});return l`
      <div class="flex flex-col gap-2" data-profile=${t.id}>
        <div class="flex items-center gap-2 min-w-0">
          <lc-avatar size="sm" name=${t.displayName||t.handle} src=${t.avatar||""}></lc-avatar>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-medium text-default truncate">@${Px(t)}</span>
            <span class="text-[11px] text-muted truncate">${Dx[A.connection(t)]||""}</span>
          </div>
          <lc-badge soft dot size="xs" variant=${i.variant}>${i.label}</lc-badge>
        </div>
        ${s.mediaId&&!n?this._renderPublished(s):l`
            ${o&&!n?l`<lc-alert variant="error">${o}</lc-alert>`:""}
            ${s.jobId?l`<span class="text-[11px] text-muted">Queued for ${vf(s.dueAt)}</span>`:""}
            ${n?"":this._renderQuotaActions(e,t,o)}
          `}
      </div>
    `},render(){let e=this.post;if(!e)return"";let t=e.profileIds.map(r=>this.profiles.find(n=>n.id===r)).filter(Mx);if(!t.length)return"";let s=t.some(r=>!e.publications[r.id]?.mediaId);return l`
      <div class="flex flex-col gap-3">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Account</span>
        ${t.map(r=>this._renderTarget(e,r))}
        ${A.available()?"":l`<span class="text-[11px] text-muted">Publishing needs the host\u2019s Instagram provider; none is connected yet.</span>`}
        ${s?this._renderPlacement(e):""}
      </div>
    `}});var Lx=(e,t)=>A.fetchPostStats(e,t),Nx=e=>A.importerAvailable(e),jx=new Set(["series","planning","insights","studio","library"]),Ft=e=>jx.has(e),zx=dt.map(e=>({value:e.id,label:e.label})),Sr=/\.(mp4|webm|mov|mkv)$/i,Fx=/\.(png|jpe?g|webp|gif|avif)$/i,Ux=/(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu,Vx=/^(The caption|Add an image or a video)/,Bx=[["9:16",9/16],["4:5",4/5],["1:1",1],["16:9",16/9],["3:4",3/4],["4:3",4/3],["1.91:1",1.91]],qx=[{id:"hosting",label:"Hosted"},{id:"container",label:"Container created"},{id:"processing",label:"Instagram is processing the media"},{id:"publishing",label:"Published"}],Wx=(e,t)=>{let s=e/t,r=Bx.find(([,n])=>Math.abs(n-s)/n<.02);return r?r[0]:`${e}x${t}`},kf=e=>(String(e||"").match(Ux)||[]).length,po=e=>e.toLocaleString("en-US"),Hx=e=>bt(e||"",Oe()),Kx=(e,t)=>e?it(e,t||"",Oe()):null,qa=e=>e!==void 0,Yx=(e,t)=>{if(!t)return e;let s=r=>Object.entries(t.publications).some(([n,o])=>o[r]&&o[r]!==e.publications[n]?.[r]);return{...e,publications:t.publications,remoteMedia:t.remoteMedia,...s("mediaId")||s("error")?{status:t.status,postedAt:t.postedAt,postedUrls:{...e.postedUrls,...t.postedUrls}}:{}}},_f=e=>new URLSearchParams(String(e||"").split("?")[1]||"").get("tab")||"",Gx=e=>{let t=new Date(e||"");if(Number.isNaN(t.getTime()))return"";try{return t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short",timeZone:Oe()})}catch{return t.toLocaleString()}},Sf=T({tag:"social-post-editor-view",props:{_saveTimer:u.object({reactive:!1,defaultValue:null}),_inflightSave:u.object({reactive:!1,defaultValue:null}),_focusTab:u.string({reactive:!1,defaultValue:""}),_reloadSeq:u.number({reactive:!1,defaultValue:0}),uri:"",id:"",postId:"",post:u.object(),profiles:u.array({defaultValue:[],sync:"social"}),pickerOpen:!1,saving:!1,savedAt:0,error:"",slideIndex:0,dragFrom:-1,downloading:!1,experiments:u.array({defaultValue:[],sync:"social"}),posts:u.array({defaultValue:[],sync:"social"}),metricsDraft:u.object({defaultValue:{}}),fetchingStats:!1,statsError:"",canFetchStats:!1,assetUrls:u.object({defaultValue:{}}),settings:u.object({defaultValue:{}}),activeProfile:u.object(),tagDraft:"",seoDraft:"",activeChannel:"base",publishing:u.object({defaultValue:{},sync:"social"}),_pickMode:"add",_mediaFacts:u.object({defaultValue:null}),_releaseEdits:u.object({reactive:!1,defaultValue:null}),_connecting:u.object({reactive:!1,defaultValue:!0})},_assetUrl(e){return this.assetUrls[e]||""},async _refreshAssetUrls(){let e=this.post,t=[...e?.assets||[],...e?.coverUri?[e.coverUri]:[]];if(!t.length){this.assetUrls={};return}this.assetUrls=await At(t),await this._probeMedia()},async _probeMedia(){let e=this.post?.assets[0]||"";if(!e){this._mediaFacts=null;return}if(this._mediaFacts?.uri===e)return;let t=await cs(e),s=t?await Wl(t,Sr.test(e)?"video":"image"):{};this.post?.assets[0]===e&&(this._mediaFacts={uri:e,...s})},_holdEdits(){this._releaseEdits?.(),this._releaseEdits=this.postId?A.holdPostEdits(this.postId,()=>this._flushSave()):null},async connected(){if(this._connecting=!0,!(await ce()).ready)return;await A.refresh();let e=this._postUri();this.postId=this._idFromUri(e),this._focusTab=_f(e),await this._load(),this._connecting=!1,Nx("yt-dlp").then(t=>{this.canFetchStats=t}).catch(()=>{}),this.$own([Te.on(()=>this._reload())]),this.$own(fe(Pe,()=>this._reload()))},_postUri(){return this.uri?this.uri:this.id?`social://post/${this.id}`:""},disconnected(){this._saveTimer&&clearTimeout(this._saveTimer),this._releaseEdits?.(),this._releaseEdits=null},willUpdate({changedProps:e}){if(e.has("uri")||e.has("id")){let t=this._postUri();this._focusTab=_f(t);let s=this._idFromUri(t);s!==this.postId&&(this.postId=s,this._connecting||A.refresh().then(()=>this._load()).catch(()=>this._load()))}},updated(){if(this._focusTab!=="comments")return;let e=this.querySelector("[data-section=comments]");e&&(this._focusTab="",e.scrollIntoView({block:"start",behavior:"smooth"}))},_idFromUri(e){let t=String(e||"").match(/social:\/\/post\/([^?]+)/);return t?decodeURIComponent(t[1]):""},async _load(){if(this.error="",this.activeChannel="base",await ln(),this.settings=await zr(),this.activeProfile=await dn()||null,!this.postId||this.postId==="new"){let t=Pt({title:"New post"});await Ot(t),this.postId=t.id,this._holdEdits(),N(`social://post/${t.id}`),this.post=await Ve(t.id),this._refreshAssetUrls();return}this._holdEdits();let e=await Ve(this.postId);if(!e){this.error=`Post ${this.postId} not found.`;return}this.post=e,this._refreshAssetUrls()},async _reload(){if(!this.postId)return;let e=++this._reloadSeq,t=await Ve(this.postId);e===this._reloadSeq&&(t&&(this.post=t),this._refreshAssetUrls())},_patch(e){this.post={...this.post||{},...e},this._scheduleSave()},_scheduleSave(){this._saveTimer&&clearTimeout(this._saveTimer),this._saveTimer=setTimeout(()=>{this._saveTimer=null,this._save()},600)},async _save(){let e=this.post;if(!e?.id)return;this.saving=!0;let t=Ve(e.id).then(s=>Ot(Yx(e,s)));this._inflightSave=t;try{await t,this.savedAt=Date.now()}catch(s){this.error=s?.message||String(s)}this._inflightSave===t&&(this._inflightSave=null),this.saving=!1},async _flushSave(){if(this._saveTimer)return clearTimeout(this._saveTimer),this._saveTimer=null,this._save();this._inflightSave&&await this._inflightSave.catch(()=>null)},async _delete(){let e=this.post;e?.id&&await q.confirm(`Delete post "${e.title}"? This cannot be undone.`)&&(await A.deletePost(e.id),N("social://posts"))},async _saveHookToLibrary(){let e=this.post;if(e)try{await W.saveHookToLibrary(e)}catch(t){this.error=t?.message||String(t)}},_toggleProfile(e){let t=this.post,s=new Set(t?.profileIds||[]);s.has(e)?s.delete(e):s.add(e),this._patch({profileIds:[...s]})},_removeAsset(e){let t=this.post;this._patch({assets:(t?.assets||[]).filter(s=>s!==e)})},_openPicker(e){this._pickMode=e,this.pickerOpen=!0},_addAssetsFromPick(e){let t=this.post,s=Array.isArray(e?.uris)?e.uris:e?.uri?[e.uri]:[];if(this._pickMode==="cover"||this._pickMode==="replace"){s.length&&this._patch(this._pickMode==="cover"?{coverUri:s[0]}:{assets:s}),this.pickerOpen=!1,this._pickMode="add";return}let r=t?.assets||[],n=[...r];for(let o of s)o&&!n.includes(o)&&n.push(o);n.length!==r.length&&this._patch({assets:n}),this.pickerOpen=!1},_addAsset(e){let t=this.post;if(!e||(t?.assets||[]).includes(e)){this.pickerOpen=!1;return}this._patch({assets:[...t?.assets||[],e]}),this.pickerOpen=!1},_setStatus(e){let t=this.post;if(!t)return;let s=Mt(t,e);this._patch({status:s.status,postedAt:s.postedAt,scheduledAt:e==="scheduled"?s.scheduledAt:null})},_setPlacement(e){if(!(!this.post||this.post.placement===e))return this._patch({placement:e}),this._flushSave()},_hasInstagramTarget(e){return e.profileIds.some(t=>this.profiles.find(s=>s.id===t)?.platform==="instagram")},_hasPublishedMedia(e){return A.available()&&Object.values(e.publications).some(t=>t.mediaId)},_handleOf(e){let t=this.profiles.find(s=>s.id===e);return String(t?.handle||t?.displayName||e).replace(/^@+/,"")},_remoteThumb(){let e=this.post;return e&&!e.assets.length&&e.remoteMedia?.thumbnailUrl||""},_setScheduledDateTime(e,t){this._patch({scheduledAt:Kx(e,t)})},_setPostedUrl(e,t){let s=this.post;this._patch({postedUrls:{...s?.postedUrls||{},[e]:t}})},_captionLimits(){let e=this.post,t=this.profiles,s=(e?.profileIds||[]).map(r=>t.find(n=>n.id===r)).filter(Boolean).map(r=>ne(r.platform).captionLimit).filter(r=>r>0);return s.length?Math.min(...s):null},_channels(){let e=this.post,t=this.profiles||[],s=(e?.profileIds||[]).map(o=>t.find(i=>i.id===o)).filter(qa).map(o=>o.platform),r=new Set([...s,...Object.keys(e?.captions||{})]);return["base",...ct.map(o=>o.id).filter(o=>r.has(o))]},_activeCaptionGet(){let e=this.post;return this.activeChannel==="base"?e?.body||"":e?.captions&&e.captions[this.activeChannel]||""},_activeCaptionSet(e){if(this.activeChannel==="base"){this._patch({body:e});return}let t={...this.post?.captions||{}};e?t[this.activeChannel]=e:delete t[this.activeChannel],this._patch({captions:t})},_setChannel(e){if(e&&e!=="base"){let t={...this.post?.captions||{}};t[e]==null&&(t[e]=this.post?.body||"",this._patch({captions:t}))}this.activeChannel=e},_limitForChannel(){if(this.activeChannel==="base")return this._captionLimits();let e=ne(this.activeChannel).captionLimit;return e>0?e:null},_renderChannelTabs(){let e=this.post,t=this._channels(),s=n=>(n==="base"?e?.body||"":(e?.captions||{})[n]||"").length,r=ct.filter(n=>n.captionLimit!==0&&n.id!=="custom"&&!t.includes(n.id));return l`
      <div class="flex items-center gap-1 flex-wrap">
        ${t.map(n=>{let o=this.activeChannel===n,i=n==="base"?{label:"Base",icon:"layers"}:ne(n);return l`
            <button class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${o?"bg-primary text-inverse border-primary":"bg-surface-darker text-muted border-dim hover:text-default"}"
              @click=${()=>this._setChannel(n)}>
              <lc-icon name=${i.icon} size="12"></lc-icon>
              <span>${i.label}</span>
              <span class="opacity-60 tabular-nums">${s(n)}</span>
            </button>
          `})}
        ${r.length?l`
          <lc-select size="sm" placeholder="+ platform" .value=${""}
            .options=${r.map(n=>({label:n.label,value:n.id}))}
            @change=${n=>{n.detail.value&&this._setChannel(n.detail.value)}}></lc-select>
        `:""}
      </div>
    `},_renderHeader(){let e=this.post,t=Ht(e.status);return l`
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
    `},_instagramCaption(){let e=this.post;return String(e.captions.instagram||e.body||"")},async _useHook(){let e=this.post;if(!e)return;let t=String(e.hook||"").trim();if(!t&&Ft("planning")&&(t=String((await X.bestHook())?.hook||"").trim()),!t){q.message("Write a hook under Strategy first.",{kind:"warning"});return}let s=this._activeCaptionGet(),[r="",...n]=s.split(`
`);r.trim()!==t&&this._activeCaptionSet(r.trim()?`${t}
${s}`:[t,...n].join(`
`))},_useDefaultHashtags(){let e=this.post,t=this.profiles.find(n=>e.profileIds.includes(n.id)&&n.defaultHashtags.length)||this.activeProfile,s=(t?.defaultHashtags||[]).map(n=>`#${String(n).replace(/^#+/,"")}`).filter(n=>!this._captionHas(n));if(!s.length){q.message(t?.defaultHashtags.length?"The default hashtags are already in.":"Set default hashtags on the account first.",{kind:"info"});return}let r=this._activeCaptionGet();this._activeCaptionSet(`${r.trimEnd()}${r.trim()?`

`:""}${s.join(" ")}`)},_renderCaption(){let e=this._limitForChannel()||ne("instagram").captionLimit,t=ne(this.activeChannel==="base"?"instagram":this.activeChannel).hashtagLimit||ne("instagram").hashtagLimit,s=this._activeCaptionGet(),r=s.length,n=kf(s),o=this.activeChannel==="base",i=o?"":ne(this.activeChannel).label;return l`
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
          <span class="text-[11px] tabular-nums ${r>e?"text-danger":"text-muted"}" data-count="chars">${po(r)} of ${po(e)}</span>
          <span class="text-[11px] tabular-nums ${n>t?"text-danger":"text-muted"}" data-count="hashtags">${n} of ${t} hashtags</span>
          <span class="flex-1"></span>
          <lc-button size="xs" @click=${()=>this._useHook()}>Use the hook</lc-button>
          <lc-button size="xs" @click=${()=>this._useDefaultHashtags()}>Default hashtags</lc-button>
        </div>
        ${o?"":l`<span class="text-[10px] text-muted">Leave empty to fall back to the Base caption when posting to ${i}.</span>`}
        ${this._renderCaptionTools()}
      </div>
    `},_captionHas(e){let t=String(e||"").trim();if(!t)return!1;let s=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(^|\\s)${s}(?=\\s|$)`,"i").test(this._activeCaptionGet())},_toggleCaptionToken(e){let t=String(e||"").trim();if(!t)return;let s=this._activeCaptionGet(),r;if(this._captionHas(t)){let n=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");r=s.replace(new RegExp(`\\s*${n}(?=\\s|$)`,"i"),"")}else r=s.trimEnd()+(s.trim()?" ":"")+t;r=r.replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,`

`),this._activeCaptionSet(r)},async _addHashtag(){let e=String(this.tagDraft||"").trim().replace(/^#/,"");if(!e)return;let t=e.replace(/\s+/g,""),s=this.activeProfile;if(!s?.id)return;let r=Array.isArray(s.defaultHashtags)?s.defaultHashtags:[];if(!r.some(n=>n.replace(/^#/,"").toLowerCase()===t.toLowerCase())){let n={...s,defaultHashtags:[...r,t]};this.activeProfile=n,await Ct(n)}this.tagDraft="",this._toggleCaptionToken(`#${t}`)},async _addSeoKeyword(){let e=String(this.seoDraft||"").trim();if(!e)return;let t=this.settings||{},s=Array.isArray(t.seoKeywords)?t.seoKeywords:[];s.some(r=>r.toLowerCase()===e.toLowerCase())||(this.settings={...t,seoKeywords:[...s,e]},await Fr(this.settings)),this.seoDraft="",this._toggleCaptionToken(e)},_renderChip(e,t){let s=this._captionHas(e);return l`
      <button
        class="text-[11px] px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${s?"bg-accent text-accent-fg border-accent":"bg-surface-darker text-muted border-dim hover:text-default"}"
        @click=${()=>this._toggleCaptionToken(e)}>${t}</button>
    `},_renderCaptionTools(){let e=this.activeProfile,t=this.settings||{},s=(Array.isArray(e?.defaultHashtags)?e.defaultHashtags:[]).map(n=>`#${String(n).replace(/^#/,"")}`),r=Array.isArray(t.seoKeywords)?t.seoKeywords:[];return l`
      <div class="flex flex-col gap-2 mt-1 rounded-md border border-dim bg-surface-darker/40 p-2">
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">Hashtags</span>
          <div class="flex flex-wrap items-center gap-1">
            ${s.length?s.map(n=>this._renderChip(n,n)):l`<span class="text-[11px] text-muted">No profile hashtags yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add tag"
              class="w-24"
              .value=${this.tagDraft||""}
              @input=${n=>{this.tagDraft=n.detail.value}}
              @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),this._addHashtag())}}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${()=>this._addHashtag()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-muted">SEO keywords</span>
          <div class="flex flex-wrap items-center gap-1">
            ${r.length?r.map(n=>this._renderChip(n,n)):l`<span class="text-[11px] text-muted">No SEO keywords yet.</span>`}
            <lc-input
              size="sm"
              placeholder="add keyword"
              class="w-32"
              .value=${this.seoDraft||""}
              @input=${n=>{this.seoDraft=n.detail.value}}
              @keydown=${n=>{n.key==="Enter"&&(n.preventDefault(),this._addSeoKeyword())}}></lc-input>
            <lc-button size="sm" variant="ghost" @click=${()=>this._addSeoKeyword()}>
              <lc-icon name="plus" size="13"></lc-icon>
            </lc-button>
          </div>
        </div>
      </div>
    `},_isCarousel(){let e=this.post;return e?.format==="carousel"||(e?.assets||[]).length>1},_moveAsset(e,t){let s=[...this.post.assets||[]];if(e<0||t<0||e>=s.length||t>=s.length||e===t)return;let[r]=s.splice(e,1);s.splice(t,0,r),this._patch({assets:s})},async _collectSlideFiles(){let t=this.post.assets||[],s=[],r=0;for(let n of t){r++;let o=await cs(n);if(!o)continue;let i=(n.split(".").pop()||"png").toLowerCase();s.push({name:`${String(r).padStart(2,"0")}.${i}`,blob:o})}return s},_slug(){return(this.post.title||"carousel").replace(/[^a-z0-9]+/gi,"-").toLowerCase()},_triggerDownload(e,t){let s=document.createElement("a");s.href=URL.createObjectURL(e),s.download=t,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)},async _downloadEachSlide(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();for(let t of e)this._triggerDownload(t.blob,`${this._slug()}-${t.name}`),await new Promise(s=>setTimeout(s,250))}finally{this.downloading=!1}}},async _downloadZip(){if(!this.downloading){this.downloading=!0;try{let e=await this._collectSlideFiles();if(!e.length)return;this._triggerDownload(await Zl(e),`${this._slug()}.zip`)}finally{this.downloading=!1}}},_renderAssets(){let e=this.post,t=e.assets||[];return this._isCarousel()?this._renderCarousel(t):l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Assets (${t.length})</label>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2">
          ${this._remoteThumb()?l`
            <div class="relative rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
              <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${e.title||""} loading="lazy" />
            </div>
          `:""}
          ${t.map(s=>{let r=/\.(mp4|webm|mov|mkv)$/i.test(s);return l`
              <div class="relative group rounded-md overflow-hidden border border-dim bg-surface-darker" style="aspect-ratio:1/1;">
                ${r?l`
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
    `},_renderCarousel(e){let t=this.post,s=Math.max(0,Math.min(this.slideIndex,e.length-1)),r=e[s],n=r&&/\.(mp4|webm|mov|mkv)$/i.test(r);return l`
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
          ${r&&!n?l`
            <div class="absolute inset-0" style="background-image:url(${this._assetUrl(r)});background-size:cover;background-position:center;"></div>
          `:!r&&this._remoteThumb()?l`
            <img class="absolute inset-0 w-full h-full object-cover" src=${this._remoteThumb()} alt=${t.title||""} loading="lazy" />
          `:l`
            <div class="absolute inset-0 flex items-center justify-center text-muted">
              <lc-icon name=${n?"film":"image"} size="36" class="opacity-40"></lc-icon>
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
    `},_togglePerSlide(e){this._patch({perSlideCaptions:!!e})},_setSlideCaption(e,t){let s=this.post,r=Array.isArray(s?.slideCaptions)?[...s.slideCaptions]:[];for(;r.length<=e;)r.push("");r[e]=t,this._patch({slideCaptions:r})},_renderSlideCaptions(e,t){let s=this.post,r=!!s?.perSlideCaptions,n=(Array.isArray(s?.slideCaptions)?s.slideCaptions[e]:"")||"";return l`
      <div class="flex flex-col gap-2 mt-1 pt-2.5 border-t border-dim">
        <label class="flex items-center justify-between cursor-pointer">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Per-slide captions</span>
          <input type="checkbox" .checked=${r}
            @change=${o=>this._togglePerSlide(o.target.checked)} />
        </label>
        ${r?l`
          <div class="flex items-center justify-between">
            <span class="text-[11px] text-muted">Caption · Slide ${e+1}/${t}</span>
            <span class="text-[10px] text-muted">${n.length} chars</span>
          </div>
          <lc-textarea rows="4" fullWidth resize="vertical"
            placeholder=${`Caption for slide ${e+1}\u2026 Instagram shows this under this image.`}
            .value=${n}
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
          ${this.profiles.map(s=>{let r=t.has(s.id),n=ne(s.platform);return l`
              <button class="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border text-xs font-medium ${r?"bg-primary text-inverse border-primary":"bg-surface-darker text-default border-dim hover:border-primary"}"
                title=${n.label}
                @click=${()=>this._toggleProfile(s.id)}>
                <lc-avatar size="xs" name=${s.displayName||s.handle} src=${s.avatar||""}></lc-avatar>
                <lc-icon name=${n.icon} size="11"></lc-icon>
                <span>${s.handle||s.displayName}</span>
              </button>
            `})}
        </div>
      </div>
    `},_renderSchedule(){let e=this.post,{date:t,time:s}=Hx(e.scheduledAt),r=Object.entries(e.publications).filter(([,n])=>n.jobId);return l`
      <div class="flex flex-col gap-1.5" data-section="when">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">When <span class="text-muted/70 normal-case">(${sc(Oe())})</span></label>
        <div class="flex items-center gap-2">
          <input type="date" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default flex-1"
            .value=${t}
            @change=${n=>this._setScheduledDateTime(n.target.value,s)} />
          <input type="time" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default w-24"
            .value=${s}
            @change=${n=>this._setScheduledDateTime(t,n.target.value)} />
        </div>
        ${e.status==="scheduled"?l`
          <div class="flex flex-col gap-1">
            ${r.map(([n,o])=>l`
              <span class="text-[11px] text-muted">Queued for ${Gx(o.dueAt)} on @${this._handleOf(n)}</span>
            `)}
            <lc-button size="xs" variant="ghost" class="self-start" @click=${()=>this._setStatus("draft")}>
              <lc-icon name="calendar-x" size="12"></lc-icon> Unschedule
            </lc-button>
          </div>
        `:l`<span class="text-[11px] text-muted">Schedule puts the post in the queue for this time.</span>`}
      </div>
    `},_renderPostedUrls(){let e=this.post,t=this.profiles,s=(e.profileIds||[]).map(r=>t.find(n=>n.id===r)).filter(qa);return s.length?l`
      <div class="flex flex-col gap-1.5">
        <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Posted URLs</label>
        <div class="flex flex-col gap-2">
          ${s.map(r=>{let n=ne(r.platform);return l`
              <div class="flex flex-col gap-1">
                <div class="inline-flex items-center gap-1 text-[11px] text-muted">
                  <lc-icon name=${n.icon} size="11"></lc-icon>
                  <span class="truncate">${r.handle||r.displayName}</span>
                </div>
                <lc-input type="url" size="sm" fullWidth
                  placeholder="https://…"
                  .value=${(e.postedUrls||{})[r.id]||""}
                  @input=${o=>this._setPostedUrl(r.id,o.detail.value)}></lc-input>
              </div>
            `})}
        </div>
      </div>
    `:""},_seriesOptions(){return af(this.posts)},_seriesSelectOptions(){let e=String(this.post?.series||""),t=[{value:"",label:"None"},...Z.listSeries().map(s=>({value:s.id,label:s.title}))];return e&&!t.some(s=>s.value===e)&&t.push({value:e,label:e}),t},async _createExperiment(){let e=this.post,t=mn({title:e.series?`${e.series} experiment`:"New experiment"});await pn(t),this._patch({experimentId:t.id,variant:t.variants?.[0]||null}),N(`social://experiment/${t.id}`)},_renderStrategy(){let e=this.post,t=this.experiments.filter(o=>o.status==="running"),s=this.experiments.find(o=>o.id===e.experimentId),r=[{value:"",label:"None"},...t.map(o=>({value:o.id,label:o.title}))];e.experimentId&&!t.some(o=>o.id===e.experimentId)&&s&&r.push({value:s.id,label:`${s.title} (concluded)`});let n=s?[{value:"",label:"-"},...(s.variants||[]).map(o=>({value:o,label:o}))]:[];return l`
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
            .options=${[{value:"",label:"None"},...Jl.map(o=>({value:o.id,label:o.label}))]}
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
            .options=${r}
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
              .options=${n}
              @change=${o=>this._patch({variant:o.detail.value||null})}></lc-select>
          </div>
        `:""}
      </div>
    `},_logSnapshot(){let e=this.post,t=this.metricsDraft||{},s={at:new Date().toISOString(),views:Number(t.views)||0,likes:Number(t.likes)||0,comments:Number(t.comments)||0,saves:Number(t.saves)||0,shares:Number(t.shares)||0,follows:Number(t.follows)||0};this._patch({metrics:[...e.metrics||[],s]}),this.metricsDraft={}},async _fetchStats(){let e=this.post,t=Object.values(e.postedUrls||{}).find(Boolean);if(!t){this.statsError="Add a posted URL first.";return}this.statsError="",this.fetchingStats=!0;try{let s=await Lx(t),r={...this.metricsDraft};for(let n of["views","likes","comments"])s[n]!=null&&(r[n]=String(s[n]));this.metricsDraft=r,s.views==null&&s.likes==null&&s.comments==null&&(this.statsError="Fetched, but the platform exposed no counts. Enter manually.")}catch(s){this.statsError=s?.message||String(s)}finally{this.fetchingStats=!1}},_renderMetrics(){let e=this.post,t=e.metrics||[],s=K(e),r=this.metricsDraft||{},n=Object.values(e.postedUrls||{}).find(Boolean),o=[["views","Views"],["likes","Likes"],["comments","Comm."],["saves","Saves"],["shares","Shares"],["follows","Follows"]],i=(a,c)=>{this.metricsDraft={...r,[a]:c}};return l`
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Metrics</label>
          ${n?l`
            <a class="text-[10px] text-primary hover:underline" href=${n} target="_blank" rel="noopener">open ↗</a>
          `:""}
        </div>
        ${this.canFetchStats&&n?l`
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
                .value=${r[a]??""}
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
                <span class="text-default">${se(a.views)} views · ${vt(Xe(a))} ER</span>
              </div>
            `)}
          </div>
        `:l`<div class="text-[10px] text-muted">No snapshots yet. Log views at ~24h and ~7d.</div>`}
      </div>
    `},_instagramTargets(){return this.post.profileIds.map(t=>this.profiles.find(s=>s.id===t)).filter(qa).filter(t=>t.platform==="instagram")},_renderPreview(){let e=this.post,t=e.assets[0]||"",s=Sr.test(t),r=e.coverUri&&this._assetUrl(e.coverUri)||(t&&!s?this._assetUrl(t):"")||e.remoteMedia?.thumbnailUrl||"",n=this._instagramTargets()[0]||this.profiles.find(a=>e.profileIds.includes(a.id))||null,o=this._instagramCaption().trim(),i=Ft("library");return l`
      <lc-device width="264px" height="540px" data-preview>
        <lc-media-card src=${r} alt=${e.title||""} aspect="240/516">
          ${r?"":l`<lc-icon slot="top" name=${s?"film":"image"} size="28"></lc-icon>`}
          <span slot="bottom" class="flex flex-col gap-1">
            <span class="text-xs font-semibold">@${n?this._handleOf(n.id):"account"}</span>
            <span class="text-[11px] leading-snug whitespace-pre-line line-clamp-5" data-preview-caption>${o||"Your caption shows here as it will read on Instagram."}</span>
          </span>
        </lc-media-card>
      </lc-device>
      <div class="flex items-center justify-center gap-2 flex-wrap">
        ${i?l`<lc-button size="sm" @click=${()=>this._openPicker("replace")}>Change the render</lc-button>`:""}
        ${e.carouselSlug?l`<lc-button size="sm" @click=${()=>N(`studio://project/${e.carouselSlug}`)}>Edit in Projects</lc-button>`:""}
      </div>
    `},_renderCover(){let e=this.post,t=[...new Set([e.coverUri,...e.assets.filter(r=>Fx.test(r))].filter(Boolean))],s=Sr.test(e.assets[0]||"");return l`
      <lc-card icon="image" heading="Cover" data-section="cover">
        ${e.coverUri&&this._assetUrl(e.coverUri)?l`<a slot="actions" class="text-[11px] text-primary hover:underline" href=${this._assetUrl(e.coverUri)} download="cover.jpg">Download</a>`:""}
        <div class="flex flex-wrap gap-2">
          ${t.map(r=>l`
            <button class="relative w-[72px] rounded-md overflow-hidden border-2 cursor-pointer bg-surface-darker ${r===e.coverUri?"border-primary":"border-dim"}"
              style="aspect-ratio:9/16;" title=${r.split("/").pop()||""} data-cover=${r}
              @click=${()=>this._patch({coverUri:r===e.coverUri?null:r})}>
              <div class="absolute inset-0" style="background-image:url(${this._assetUrl(r)});background-size:cover;background-position:center;"></div>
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
            .options=${zx}
            @change=${t=>this._setStatus(t.detail.value)}></lc-select>
        </div>
      </lc-card>
    `},_mediaStep(){let e=this.post,t=e.assets.length;if(!t&&!e.remoteMedia)return{id:"media",label:"Add an image or a video",done:!1};if(this._isCarousel())return{id:"media",label:`${t} slides`,done:!0};let s=this._mediaFacts?.uri===e.assets[0]?this._mediaFacts:null,r=Sr.test(e.assets[0]||""),n=s?.width&&s.height?Wx(s.width,s.height):"",o=s?.duration?Math.round(s.duration/1e3):0;return r?{id:"media",label:[n?`Render is ${n}`:"Render added",o?`${o} seconds`:""].filter(Boolean).join(", "),done:!0}:{id:"media",label:n?`Image is ${n}`:"Image added",done:!0}},_readiness(){let e=this.post,{captionLimit:t,hashtagLimit:s}=ne("instagram"),r=[this._mediaStep()];if(Sr.test(e.assets[0]||"")&&r.push({id:"cover",label:"Cover chosen",description:e.coverUri?"":"Pick one under Cover.",done:!!e.coverUri}),e.placement!=="story"){let o=this._instagramCaption(),i=kf(o);r.push({id:"caption",label:"Caption",description:o.trim()?`${po(o.length)} of ${po(t)} characters`:"Write the caption.",done:!!o.trim()&&o.length<=t}),r.push({id:"hashtags",label:`Hashtags within ${s}`,description:`${i} of ${s}`,done:i<=s})}if(!A.available())return r;let n=this._instagramTargets();n.length||r.push({id:"account",label:"Pick an Instagram account",description:"Choose one under Publish.",done:!1});for(let o of n)A.blockers(e,o.id).filter(i=>!Vx.test(i)).forEach((i,a)=>r.push({id:`${o.id}:${a}`,label:i,description:n.length>1?`@${this._handleOf(o.id)}`:"",done:!1}));return r},_renderStages(e){let t=e.stage==="done",s=qx.map(r=>r.id===e.stage&&e.total&&e.total>1&&e.index!=null?{...r,description:`Item ${e.index+1} of ${e.total}`}:r);return l`
      <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Publishing${this._instagramTargets().length>1?` to @${this._handleOf(e.profileId)}`:""}</label>
      <lc-stepper vertical size="sm" data-stages .steps=${s} current=${t?"":e.stage} state=${t?"done":"running"}></lc-stepper>
    `},_renderChecklist(){let e=this.post,t=this._readiness(),s=t.find(n=>!n.done),r=this.publishing[e.id];return l`
      <lc-card icon="list-checks" heading="Before it goes out" data-section="checklist">
        <lc-stepper vertical size="sm" data-checklist .steps=${t} current=${s?.id||""} state=${s?"idle":"done"}></lc-stepper>
        ${r?this._renderStages(r):""}
      </lc-card>
    `},_renderExperiment(){let e=this.post;if(!e.experimentId)return"";let t=this.experiments.find(n=>n.id===e.experimentId),s=t?t.title:"an experiment",r=e.variant?`, variant ${e.variant}`:"";return l`<lc-alert variant="info" data-experiment>Part of ${s}${r}. Its numbers land in Results after 48 hours.</lc-alert>`},_renderStrategyCard(){let e=this.post;return l`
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
    `}});var Qx=[{id:"all",label:"All"},...dt.map(e=>({id:e.id,label:e.label})),{id:"needs-metrics",label:"Needs metrics"}],Jx=[{value:"updated",label:"Last updated"},{value:"scheduled",label:"Scheduled date"},{value:"title",label:"Title"}],Xx=["grid","kanban"],Zx=[{value:"here",label:"Made here"},{value:"instagram",label:"On Instagram"}],e$="instagram-sync",Af=e=>Object.values(e.publications).map(t=>t.publishedAt||"").sort().pop()||e.postedAt||"",t$=[{id:"grid",icon:"layout-grid",label:"Grid"},{id:"kanban",icon:"square-kanban",label:"Kanban"}],es=e=>{if(!e)return"";let t=new Date(e).getTime();if(!Number.isFinite(t))return"";let s=t-Date.now(),r=Math.abs(s),n=s<0?"ago":"in";return r<6e4?s<0?"just now":"soon":r<36e5?`${n==="ago"?"":"in "}${Math.round(r/6e4)}m${n==="ago"?" ago":""}`:r<864e5?`${n==="ago"?"":"in "}${Math.round(r/36e5)}h${n==="ago"?" ago":""}`:r<30*864e5?`${n==="ago"?"":"in "}${Math.round(r/864e5)}d${n==="ago"?" ago":""}`:new Date(e).toLocaleDateString()},If=T({tag:"social-posts-list-view",props:{uri:"",posts:u.array({defaultValue:[],sync:"social"}),profiles:u.array({defaultValue:[],sync:"social"}),scope:u.string({defaultValue:"all",sync:"social"}),instagramSyncedAt:u.object({defaultValue:{},sync:"social"}),syncingInstagram:u.boolean({defaultValue:!1,sync:"social"}),source:"here",statusFilter:"all",search:"",sortBy:"updated",viewMode:"grid",thumbs:u.object({defaultValue:{}})},async connected(){(await ce()).ready&&(await A.refresh(),this._refresh(),this.$own(Te.on(()=>this._refresh())),this.$own(fe(Pe,()=>this._refresh())),this._applyUriParams())},willUpdate({changedProps:e}){e.has("uri")&&this._applyUriParams()},_applyUriParams(){try{let e=this.uri.split("?")[1];if(!e)return;let t=new URLSearchParams(e);t.get("status")&&(this.statusFilter=t.get("status")||""),t.get("q")&&(this.search=t.get("q")||""),t.get("source")==="instagram"&&this._setSource("instagram");let s=t.get("view");if(s==="calendar"){let r=t.get("date");N(r&&/^\d{4}-\d{2}-\d{2}$/.test(r)?`social://calendar?date=${r}`:"social://calendar");return}s&&Xx.includes(s)&&(this.viewMode=s)}catch{}},_refresh(){this._refreshThumbs()},async _refreshThumbs(){let e=this.posts.map(t=>t.coverUri||t.assets?.[0]).filter(t=>t&&!/\.(mp4|webm|mov|mkv)$/i.test(t));e.length&&(this.thumbs={...this.thumbs,...await At(e)})},_setSource(e){this.source=e==="instagram"?"instagram":"here",this.source==="instagram"&&this._sync()},_sync(e){return A.syncRecent(e).catch(t=>q.message(`Instagram: ${t?.message||t}`,{kind:"error"}))},_onInstagram(e){return Object.entries(e.publications).some(([t,s])=>!!s.mediaId&&(this.scope==="all"||t===this.scope))},_inSource(){return this.posts.filter(e=>(this.scope==="all"||e.profileIds.includes(this.scope))&&(this.source==="instagram"?this._onInstagram(e):!e.tags.includes(e$)))},_connectedInScope(){return A.available()?A.scopedProfiles().filter(e=>A.connection(e)==="connected"):[]},_filtered(){let e=this.search.trim().toLowerCase(),t=this.source==="instagram";return this._inSource().filter(s=>t||this.statusFilter==="all"?!0:this.statusFilter==="needs-metrics"?!!Be(s):s.status===this.statusFilter).filter(s=>e?(s.title||"").toLowerCase().includes(e)||(s.body||"").toLowerCase().includes(e)||(s.tags||[]).some(r=>r.toLowerCase().includes(e)):!0).sort((s,r)=>t?Af(r).localeCompare(Af(s)):this.sortBy==="title"?(s.title||"").localeCompare(r.title||""):this.sortBy==="scheduled"?(s.scheduledAt||"9999")<(r.scheduledAt||"9999")?-1:1:(r.updatedAt||"")<(s.updatedAt||"")?-1:1)},_statusCounts(){let e=this._inSource(),t={all:e.length,"needs-metrics":0};for(let s of dt)t[s.id]=0;for(let s of e)t[s.status||""]!=null&&t[s.status||""]++,Be(s)&&t["needs-metrics"]++;return t},_profileById(e){return this.profiles.find(t=>t.id===e)},async _create(){let e=Pt({title:"New post",profileIds:this.scope==="all"?[]:[this.scope]});await Ot(e),N(`social://post/${e.id}`)},_open(e){N(`social://post/${e.id}`)},_switchView(e){if(this.viewMode===e)return;this.viewMode=e;let t=(this.uri||"social://posts").split("?")[0],s=new URLSearchParams;e!=="grid"&&s.set("view",e),this.statusFilter&&this.statusFilter!=="all"&&s.set("status",this.statusFilter),this.search&&s.set("q",this.search);let r=s.toString();N(r?`${t}?${r}`:t)},_renderStatusPill(e){let t=Ht(e||"");return l`
      <lc-tag size="sm" variant=${t.variant==="default"?"outlined":t.variant}>
        <lc-icon name=${t.icon} size="10"></lc-icon> ${t.label}
      </lc-tag>
    `},_renderProfileChips(e,t=3){return e?.length?l`
      <div class="flex items-center gap-1 flex-wrap">
        ${e.slice(0,t).map(s=>{let r=this._profileById(s);if(!r)return l`<span class="text-[10px] text-muted">@unknown</span>`;let n=ne(r.platform);return l`
            <span class="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-surface-light text-muted">
              <lc-icon name=${n.icon} size="10"></lc-icon>${r.handle||r.displayName}
            </span>
          `})}
        ${e.length>t?l`<span class="text-[10px] text-muted">+${e.length-t}</span>`:""}
      </div>
    `:""},_renderCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),r=t?this.thumbs[t]:"",n=t?"":e.remoteMedia?.thumbnailUrl||"",o=Object.values(e.publications).some(c=>c.mediaId),i=e.format==="carousel"||(e.assets||[]).length>1,a=(e.assets||[]).length;return l`
      <lc-card class="cursor-pointer overflow-hidden" hover gap="none" @click=${()=>this._open(e)}>
        <div class="relative w-full bg-surface-darker ${i?"carousel-cover":""}" style="aspect-ratio:16/9;">
          ${r&&!s?l`
            <div class="absolute inset-0" style="background-image:url(${r});background-size:cover;background-position:center;"></div>
          `:""}
          ${n?l`<img class="absolute inset-0 w-full h-full object-cover" src=${n} alt=${e.title||""} loading="lazy" />`:""}
          ${(!r||s)&&!n?l`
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
              ${(()=>{let c=K(e),d=Be(e),p=Wt(e);return l`
                  ${e.series?l`<span class="px-1.5 py-0.5 rounded bg-surface-light">${e.series}</span>`:""}
                  ${p?l`<span class="inline-flex items-center gap-0.5 text-default" title=${p.label}><lc-icon name=${p.icon} size="10"></lc-icon>${p.formatted}</span>`:c?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${se(c.views)}</span>`:""}
                  ${d?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics snapshot due (${d})"></span>`:""}
                `})()}
              ${e.status==="scheduled"&&e.scheduledAt?es(e.scheduledAt):e.status==="posted"&&e.postedAt?es(e.postedAt):es(e.updatedAt)}
            </span>
          </div>
        </div>
      </lc-card>
    `},_renderKanbanCard(e){let t=e.coverUri||e.assets?.[0],s=t&&/\.(mp4|webm|mov|mkv)$/i.test(t),r=t?this.thumbs[t]:"",n=Ht(e.status),o=e.status==="scheduled"&&e.scheduledAt?es(e.scheduledAt):e.status==="posted"&&e.postedAt?es(e.postedAt):es(e.updatedAt);return l`
      <lc-card hover gap="none" class="cursor-pointer overflow-hidden" @click=${()=>this._open(e)}>
        ${r&&!s?l`
          <div class="w-full h-[80px] bg-surface-darker" style="background-image:url(${r});background-size:cover;background-position:center;"></div>
        `:l`
          <div class="w-full h-[6px]" style="background:${n.color};"></div>
        `}
        <div class="p-2 flex flex-col gap-1">
          <div class="text-[13px] font-semibold text-default leading-tight" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
            ${e.title||"Untitled"}
          </div>
          <div class="flex items-center justify-between gap-2">
            ${this._renderProfileChips(e.profileIds,2)}
            <span class="inline-flex items-center gap-1.5 text-[10px] text-muted whitespace-nowrap">
              ${(()=>{let i=K(e),a=Be(e),c=Wt(e);return l`
                  ${c?l`<span class="inline-flex items-center gap-0.5 text-default" title=${c.label}><lc-icon name=${c.icon} size="10"></lc-icon>${c.formatted}</span>`:i?l`<span class="inline-flex items-center gap-0.5 text-default"><lc-icon name="eye" size="10"></lc-icon>${se(i.views)}</span>`:""}
                  ${a?l`<span class="w-1.5 h-1.5 rounded-full bg-warning" title="Metrics due (${a})"></span>`:""}
                `})()}
              ${o}
            </span>
          </div>
        </div>
      </lc-card>
    `},async _handleKanbanMove(e,t){let s=this.posts.find(n=>n.id===e);if(!s||s.status===t)return;let r=Mt(s,t);await Ot(r)},_renderKanban(e){let t=dt.map(s=>({name:s.id,label:s.label,icon:s.icon,color:s.color}));return l`
      <div class="studio-posts-kanban">
        <lc-kanban
          .rows=${e}
          .columns=${t}
          groupByField="status"
          .renderItem=${s=>this._renderKanbanCard(s)}
          .onMove=${(s,r)=>this._handleKanbanMove(s,r)}
          .onSelect=${s=>this._open(s)}
        ></lc-kanban>
      </div>
    `},_renderViewToggle(){return l`
      <div class="inline-flex items-center rounded border border-muted bg-surface overflow-hidden">
        ${t$.map(e=>l`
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
                  <span class="text-muted">${this.instagramSyncedAt[t.id]?`Synced ${es(this.instagramSyncedAt[t.id])}`:"Not synced yet"}</span>
                </div>
              `)}
            </div>
            <lc-button size="sm" variant="ghost" icon="refresh-cw" ?disabled=${this.syncingInstagram} @click=${()=>this._sync({force:!0})}>
              ${this.syncingInstagram?"Syncing":"Sync now"}
            </lc-button>`:l`
            <span class="text-xs text-muted">No Instagram account connected here.</span>
            <lc-button size="sm" variant="ghost" icon="user-plus" @click=${()=>N("social://account/new")}>Connect account</lc-button>`}
      </lc-card>
    `},_renderInstagramEmpty(){return this._connectedInScope().length?this.syncingInstagram?l`<lc-empty-state icon="refresh-cw" description="Reading the posts on Instagram."></lc-empty-state>`:l`<lc-empty-state icon="instagram" description="Nothing on Instagram yet."></lc-empty-state>`:l`<lc-empty-state icon="instagram" description="Connect an Instagram account to see its posts here."></lc-empty-state>`},render(){let e=this._filtered(),t=this._statusCounts(),s=this.source==="instagram",r=this.viewMode==="kanban"&&!s,n=!r;return l`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="mx-auto px-8 pt-6 pb-16 ${r?"max-w-none":"max-w-[1200px]"}">
          <header class="mb-5 flex items-start justify-between gap-4 flex-wrap">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Posts</h1>
              <p class="m-0 text-[13px] text-muted">Plan, schedule, and track everything you publish.</p>
            </div>
            <div class="flex items-center gap-2">
              <lc-segmented size="sm" data-posts-source .value=${this.source} .options=${Zx}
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

          ${n?l`
            <div class="grid grid-cols-[220px_minmax(0,1fr)] gap-6 items-start max-md:grid-cols-1">
              <aside class="sticky top-0">
                ${s?this._renderInstagramAside():l`
                <lc-card gap="md">
                  <div class="flex flex-col gap-2">
                    <div class="text-[10px] font-semibold tracking-wider uppercase text-muted">Status</div>
                    <div class="flex flex-col gap-1">
                      ${Qx.map(o=>l`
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
                  ${s?"":l`<lc-select size="sm" .value=${this.sortBy} .options=${Jx}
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
    `}});j("lc-badge",im);j("lc-bar-chart",dm);j("lc-calendar",pm);j("lc-container",mm);j("lc-device",hm);j("lc-draggable",fm);j("lc-droparea",gm);j("lc-grid",ym);j("lc-icon",Am);j("lc-alert",Im);j("lc-avatar",Em);j("lc-card",Dm);j("lc-empty-state",Cm);j("lc-join",Mm);j("lc-kanban",Pm);j("lc-label",Rm);j("lc-form",Vm);j("lc-input",Bm);j("lc-list-row",qm);j("lc-media-card",Wm);j("lc-modal",Gm);j("lc-pie-chart",Qm);j("lc-progress-bar",Jm);j("lc-segmented",Xm);j("lc-sparkline",Zm);j("lc-spinner",eh);j("lc-stat",th);j("lc-stepper",sh);j("lc-switch",nh);j("lc-table",uh);j("lc-tabs",ph);j("lc-tag",mh);j("lc-select",fh);j("lc-textarea",gh);j("lc-tooltip",vh);j("lc-link",$h);j("lc-button",kh);j("insights-goals-view",Ah);j("insights-journal-view",Eh);j("insights-results-view",Dh);j("insights-reviews-view",Ch);j("lc-comment",Mh);j("lc-pagination",Ph);j("lc-data-table",Qh);j("planning-idea-editor",Jh);j("planning-ideas-view",Zh);j("planning-strategy-view",ef);j("series-editor",tf);j("series-list-view",rf);j("social-account-view",nf);j("social-accounts-view",lf);j("social-calendar-event",cf);j("social-calendar-view",gf);j("social-post-comments-panel",wf);j("social-post-publish-panel",$f);j("social-post-editor-view",Sf);j("social-posts-list-view",If);jm(e=>e==="lc-accordion"?import("./accordion-NVLZF56X.js").then(t=>j("lc-accordion",t.default)):e==="lc-checkbox"?import("./checkbox-HXGCVJ6I.js").then(t=>j("lc-checkbox",t.default)):e==="lc-color-picker"?import("./color-picker-BL4HLUAW.js").then(t=>j("lc-color-picker",t.default)):e==="lc-file-upload"?import("./file-upload-KE7H3EYL.js").then(t=>j("lc-file-upload",t.default)):e==="lc-week-hours"?import("./week-hours-Y3RUFBW6.js").then(t=>j("lc-week-hours",t.default)):Promise.resolve());var Ef=Symbol("light.jsonSchema"),s$=new Set(["string","number","integer","boolean","array","object","null"]),r$=new Set(["$schema","$id","$comment","title","description","default","examples","format"]),n$=new Set([...r$,"type","enum","const","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","properties","required","additionalProperties","items","minItems","maxItems","anyOf","oneOf","allOf","nullable"]),st=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),mo=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),o$=(e,t)=>{switch(t){case"null":return e===null;case"object":return st(e);case"array":return Array.isArray(e);case"string":return typeof e=="string";case"number":return typeof e=="number"&&Number.isFinite(e);case"integer":return typeof e=="number"&&Number.isFinite(e)&&Number.isInteger(e);case"boolean":return typeof e=="boolean";default:return!1}},ho=(e,t)=>e?`${e}.${t}`:t,i$=(e,t)=>`${e}[${t}]`,$e=(e,t,s)=>({code:t,message:e?`${e}: ${s}`:s}),fo=(e,t)=>{if(e===t||typeof e=="number"&&typeof t=="number"&&Number.isNaN(e)&&Number.isNaN(t))return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object")return!1;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((o,i)=>fo(o,t[i]));let s=e,r=t,n=Object.keys(s);return n.length!==Object.keys(r).length?!1:n.every(o=>mo(r,o)&&fo(s[o],r[o]))},Tf=e=>{let t=JSON.stringify(e);return t===void 0?String(e):t},a$=e=>{if(e.length===1){let t=e[0];return t==="null"?"null":t==="integer"?"an integer":t==="object"?"an object":t==="array"?"an array":`a ${t}`}return`one of: ${e.join(", ")}`},l$=e=>{switch(e){case"string":return u.string();case"number":case"integer":return u.number();case"boolean":return u.boolean();case"array":return u.array();case"object":return u.object();default:return u.any()}},Ar=(e,t)=>{if(!st(e))return{problem:`schema must be an object at ${t}`};let s=e;for(let $ of Object.keys(s))if(!n$.has($))return{problem:`unsupported keyword ${$} at ${t}`};for(let $ of["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]){let C=s[$];if(C!==void 0&&!(typeof C=="number"&&Number.isFinite(C)))return{problem:`malformed ${$} at ${t}`}}if(typeof s.multipleOf=="number"&&s.multipleOf<=0)return{problem:`malformed multipleOf at ${t}`};for(let $ of["minLength","maxLength","minItems","maxItems"]){let C=s[$];if(C!==void 0&&!(typeof C=="number"&&Number.isInteger(C)&&C>=0))return{problem:`malformed ${$} at ${t}`}}let r=null;if(s.pattern!==void 0){if(typeof s.pattern!="string")return{problem:`malformed pattern at ${t}`};try{r=new RegExp(s.pattern)}catch($){let C=$ instanceof Error?$.message:String($);return{problem:`pattern at ${t} does not compile: ${C}`}}}let n=null;if(s.type!==void 0){if(typeof s.type=="string")n=[s.type];else if(Array.isArray(s.type)){let $=s.type;if(!$.every(C=>typeof C=="string"))return{problem:`malformed type at ${t}`};n=$}else return{problem:`malformed type at ${t}`};if(n.length===0)return{problem:`malformed type at ${t}`};for(let $ of n)if(!s$.has($))return{problem:`unsupported type "${$}" at ${t}`}}let o=!1;if(s.nullable!==void 0){if(typeof s.nullable!="boolean")return{problem:`malformed nullable at ${t}`};o=s.nullable}let i=o||n!==null&&n.includes("null"),a=null,c;if(s.properties!==void 0){if(!st(s.properties))return{problem:`malformed properties at ${t}`};a=[],c={};for(let[$,C]of Object.entries(s.properties)){let F=Ar(C,`${t}.properties.${$}`);if("problem"in F)return F;a.push([$,F]),c[$]=F.descriptor}}let d=null;if(s.required!==void 0){if(!Array.isArray(s.required))return{problem:`malformed required at ${t}`};let $=s.required;if(!$.every(C=>typeof C=="string"))return{problem:`malformed required at ${t}`};d=$}let p=null;if(s.enum!==void 0){if(!Array.isArray(s.enum))return{problem:`malformed enum at ${t}`};p=s.enum}let g=mo(s,"const"),f=s.const,y=null;if(s.items!==void 0){if(Array.isArray(s.items))return{problem:`unsupported keyword items at ${t} (tuple form)`};if(!st(s.items))return{problem:`malformed items at ${t}`};let $=Ar(s.items,`${t}.items`);if("problem"in $)return $;y=$}let v=null;if(s.additionalProperties!==void 0)if(typeof s.additionalProperties=="boolean")v=s.additionalProperties;else if(st(s.additionalProperties)){let $=Ar(s.additionalProperties,`${t}.additionalProperties`);if("problem"in $)return $;v=$}else return{problem:`malformed additionalProperties at ${t}`};let w=$=>{let C=s[$];if(C===void 0)return{nodes:null,problem:null};if(!Array.isArray(C))return{nodes:null,problem:`malformed ${$} at ${t}`};let F=C,Y=[];for(let Q=0;Q<F.length;Q+=1){let he=Ar(F[Q],`${t}.${$}[${Q}]`);if("problem"in he)return{nodes:null,problem:he.problem};Y.push(he)}return{nodes:Y,problem:null}},_=w("anyOf");if(_.problem)return{problem:_.problem};let m=w("oneOf");if(m.problem)return{problem:m.problem};let h=w("allOf");if(h.problem)return{problem:h.problem};let b=s.minimum,x=s.maximum,E=s.exclusiveMinimum,L=s.exclusiveMaximum,I=s.multipleOf,z=s.minLength,G=s.maxLength,H=s.minItems,de=s.maxItems,oe=new Set(a?a.map(([$])=>$):[]),ie=($,C)=>{if(n!==null&&!n.some(F=>o$($,F))&&!(o&&$===null))return $e(C,"type",`must be ${a$(n)}`);if(g&&!fo($,f))return $e(C,"const",`must equal ${Tf(f)}`);if(p!==null&&!p.some(F=>fo($,F)))return $e(C,"enum",`must be one of ${Tf(p)}`);if(typeof $=="string"){let F=[...$].length;if(z!==void 0&&F<z)return $e(C,"minLength",`must be at least ${z} characters`);if(G!==void 0&&F>G)return $e(C,"maxLength",`must be at most ${G} characters`);if(r!==null&&!r.test($))return $e(C,"pattern",`must match ${r}`)}if(typeof $=="number"&&Number.isFinite($)){if(b!==void 0&&$<b)return $e(C,"minimum",`must be at least ${b}`);if(x!==void 0&&$>x)return $e(C,"maximum",`must be at most ${x}`);if(E!==void 0&&$<=E)return $e(C,"exclusiveMinimum",`must be greater than ${E}`);if(L!==void 0&&$>=L)return $e(C,"exclusiveMaximum",`must be less than ${L}`);if(I!==void 0){let F=$/I;if(Math.abs(F-Math.round(F))>1e-9)return $e(C,"multipleOf",`must be a multiple of ${I}`)}}if(Array.isArray($)){if(H!==void 0&&$.length<H)return $e(C,"minItems",`must have at least ${H} items`);if(de!==void 0&&$.length>de)return $e(C,"maxItems",`must have at most ${de} items`);if(y!==null)for(let F=0;F<$.length;F+=1){let Y=y.check($[F],i$(C,F));if(Y)return Y}}if(st($)){if(d!==null){for(let F of d)if(!mo($,F))return $e(ho(C,F),"required","required")}if(a!==null){for(let[F,Y]of a)if(mo($,F)){let Q=Y.check($[F],ho(C,F));if(Q)return Q}}if(v!==null&&v!==!0){for(let F of Object.keys($))if(!oe.has(F)){if(v===!1)return{code:"additionalProperties",message:C?`${C}: extra key: ${F}`:`extra key: ${F}`};let Y=v.check($[F],ho(C,F));if(Y)return Y}}}if(_.nodes!==null&&!_.nodes.some(Y=>Y.check($,C)===null))return $e(C,"anyOf","must match at least one schema in anyOf");if(m.nodes!==null){let F=m.nodes.filter(Y=>Y.check($,C)===null).length;if(F!==1)return $e(C,"oneOf",`must match exactly one schema in oneOf (matched ${F})`)}if(h.nodes!==null)for(let F of h.nodes){let Y=F.check($,C);if(Y)return Y}return null},O={nullable:i,customValidator:$=>{let C=ie($,"");return C?[C.code,C.message]:[null,$]}},M=n===null?null:n.filter($=>$!=="null"),D;if(M===null||M.length===0)D=u.any(O);else if(M.length===1){let $=M[0];switch($){case"string":D=u.string(O);break;case"number":case"integer":D=u.number({...O,...b!==void 0?{min:b}:{},...x!==void 0?{max:x}:{},...$==="integer"?{integer:!0}:{}});break;case"boolean":D=u.boolean(O);break;case"array":D=u.array({...O,...y!==null?{itemType:y.descriptor}:{}});break;case"object":D=u.object({...O,...c!==void 0?{props:c}:{}});break;default:D=u.any(O)}}else D=u.union({...O,types:M.map($=>l$($))});return{descriptor:c$(D,s),check:ie}},c$=(e,t)=>{let s=t;try{s=structuredClone(t)}catch{s=t}return Object.defineProperty(e,Ef,{value:s,enumerable:!0,configurable:!0}),e},Wa=e=>{let t=Ar(e,"$");return"problem"in t?{problem:t.problem}:{type:t.descriptor}},Df=(e,t)=>{let s=Wa(e);if("problem"in s)return{ok:!1,problem:s.problem};let r=s.type.validate(t);return r.valid?{ok:!0,value:r.value}:{ok:!1,problem:typeof r.details=="string"?r.details:r.error??"invalid"}},Ha=e=>st(e)&&"$type"in e,Ps=e=>st(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,d$=e=>{try{return structuredClone(e)}catch{return e}},u$=(e,t)=>{let s={...e};return typeof t.title=="string"&&(s.title=t.title),typeof t.description=="string"&&(s.description=t.description),s},p$=e=>typeof e.type=="string"?e.type==="null"?e:{...e,type:[e.type,"null"]}:Array.isArray(e.type)?e.type.includes("null")?e:{...e,type:[...e.type,"null"]}:Array.isArray(e.anyOf)?{...e,anyOf:[...e.anyOf,{type:"null"}]}:e,Ka=(e,t)=>{let s={},r=[];for(let[n,o]of Object.entries(e)){let i=$l(o),a=go(i,ho(t,n));if(Ps(a))return{problem:a.problem};s[n]=a,i.required===!0&&r.push(n)}return{properties:s,required:r}},m$=(e,t)=>{if(Ha(e))return go(e,t);if(st(e)){let s=Ka(e,t);return Ps(s)?s:{type:"object",properties:s.properties,...s.required.length>0?{required:s.required}:{}}}return{problem:`malformed itemType at ${t}`}},go=(e,t)=>{if(!Ha(e))return{problem:`descriptor must be an object at ${t}`};let s=e,r=s[Ef];if(r!==void 0)return d$(r);if(s.relationship!==void 0)return{problem:`relationship cannot be expressed in JSON Schema at ${t}`};if(s.timestamp===!0)return{problem:`timestamp cannot be expressed in JSON Schema at ${t}`};if(s.fieldType==="file"||s.fieldType==="files")return{problem:`file cannot be expressed in JSON Schema at ${t}`};if(typeof s.customValidator=="function")return{problem:`customValidator cannot be expressed in JSON Schema at ${t}`};let n;switch(s.$type){case"any":n={};break;case"string":n={type:"string"},Array.isArray(s.enum)&&(n.enum=[...s.enum]);break;case"number":n={type:s.integer===!0?"integer":"number"},typeof s.min=="number"&&(n.minimum=s.min),typeof s.max=="number"&&(n.maximum=s.max);break;case"boolean":n={type:"boolean"};break;case"array":{if(n={type:"array"},s.itemType!==void 0){let i=m$(s.itemType,`${t}.items`);if(Ps(i))return i;n.items=i}typeof s.minItems=="number"&&(n.minItems=s.minItems),typeof s.maxItems=="number"&&(n.maxItems=s.maxItems);break}case"object":{if(n={type:"object"},s.props!==void 0){if(!st(s.props))return{problem:`malformed props at ${t}`};let i=Ka(s.props,`${t}.properties`);if(Ps(i))return i;n.properties=i.properties,i.required.length>0&&(n.required=i.required)}break}case"union":{let i=Array.isArray(s.types)?s.types:[],a=[];for(let c=0;c<i.length;c+=1){let d=go(i[c],`${t}.anyOf[${c}]`);if(Ps(d))return d;a.push(d)}n={anyOf:a};break}default:return{problem:`unsupported type "${String(s.$type)}" at ${t}`}}let o=u$(n,s);return s.nullable===!0?p$(o):o},Of=e=>{if(Ha(e))return go(e,"$");if(st(e)){let t=Ka(e,"$.properties");return Ps(t)?t:{type:"object",properties:t.properties,...t.required.length>0?{required:t.required}:{},additionalProperties:!1}}return{problem:"toJsonSchema needs a T descriptor or a fields record at $"}};var h$=/^[A-Za-z0-9_.-]{1,128}$/,f$=new Set(["$schema","$id","$comment","$ref","type","enum","const","title","description","default","examples","format","nullable","oneOf","anyOf","allOf","not","if","then","else","properties","patternProperties","additionalProperties","required","dependentRequired","items","minItems","maxItems","minLength","maxLength","pattern","minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf"]),Rf=globalThis,Rs=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Cf=e=>Rs(e)&&typeof e.$type=="string",Lf=e=>Rs(e)&&typeof e.registerTool=="function",Nf=e=>Rs(e)&&typeof e.problem=="string"&&Object.keys(e).length===1,g$=()=>{let e=Rf.document;if(!Rs(e))return null;let t=e.modelContext;return Lf(t)?t:null},b$=()=>{let e=Rf.window;if(!Rs(e))return null;let t=e.toolManager;return Lf(t)?t:null},y$=()=>{let e=b$();if(e!==null)return{kind:"v2",registerTool:(s,r)=>e.registerTool(s,r)};let t=g$();return t!==null?{kind:"v1",registerTool:(s,r)=>t.registerTool(s,r)}:null};var Mf=(e,t,s)=>{let r=Of(e);if(Nf(r))throw new Error(`webmcp: tool "${t}" has ${s} JSON Schema cannot express: ${r.problem}`);return r},Pf=(e,t,s)=>{if(Rs(e)&&!Cf(e)){let r=Object.keys(e),n=Object.values(e);if(!(n.some(Cf)||n.length>0&&!r.some(i=>f$.has(i)))){let i=Wa(e);if(Nf(i))throw new Error(`webmcp: tool "${t}" has ${s} schema that cannot be checked: ${i.problem}`);return Mf(i.type,t,s)}}return Mf(e,t,s)},w$=e=>{if(e===void 0)return;let t={};return e.readOnly!==void 0&&(t.readOnlyHint=e.readOnly),e.consequential!==void 0&&(t.consequentialHint=e.consequential),e.untrustedContent!==void 0&&(t.untrustedContentHint=e.untrustedContent),Object.keys(t).length>0?t:void 0},v$=e=>{if(typeof e.name!="string"||!h$.test(e.name))throw new Error(`webmcp: tool name "${String(e.name)}" must be 1-128 characters of A-Z a-z 0-9 _ - .`);if(typeof e.description!="string"||e.description==="")throw new Error(`webmcp: tool "${e.name}" needs a description`);let t=Pf(e.input,e.name,"an input"),s=e.output===void 0?void 0:Pf(e.output,e.name,"an output"),r=w$(e.annotations),n=async(a,c)=>{let d=Df(t,a);if(!d.ok)throw new Error(`webmcp: tool "${e.name}" got invalid input: ${d.problem}`);return await e.execute(a,{signal:c?.signal??new AbortController().signal})},o={name:e.name,description:e.description,inputSchema:t,execute:n};e.title!==void 0&&(o.title=e.title),s!==void 0&&(o.outputSchema=s),r!==void 0&&(o.annotations=r);let i={description:e.description,inputSchema:t,outputSchema:s??{}};return e.title!==void 0&&(i.title=e.title),r!==void 0&&(i.annotations=r),{v1:o,v2:{name:e.name,naturalLanguageProperties:i,execute:n}}},jf=(e,t={})=>{let s=y$();if(s===null)return()=>{};let r=e.map(i=>v$(i)),n=r.map(()=>new AbortController),o=()=>{for(let i of n)i.abort()};t.signal?.aborted?o():t.signal?.addEventListener("abort",o,{once:!0});for(let i=0;i<r.length;i+=1){let a=n[i],c=s.kind==="v2"?r[i].v2:r[i].v1;a.signal.aborted||s.registerTool(c,{signal:a.signal})}return o};var x$=20,bo=e=>e!==null&&typeof e=="object"?e:{},ts=(e,t)=>{let s=e[t];return typeof s=="string"?s:""},$$=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],yo=e=>e.status==="posted"&&e.postedAt||e.scheduledAt,zf=e=>({id:e.id,title:e.title,status:e.status,format:e.format,at:yo(e),profileIds:e.profileIds}),Ff=(e,t,s=Date.now())=>[{name:"week",title:"The week",description:"The current week's posts and its open posting slots.",input:{},annotations:{readOnly:!0},execute:()=>{let r=xe(new Date(s).toISOString()),n=Date.parse(r.from),o=Date.parse(r.to),i=e.posts.filter(d=>{let p=yo(d),g=p===null?Number.NaN:Date.parse(p);return Number.isFinite(g)&&g>=n&&g<o}),a=i.map(d=>{let p=Date.parse(yo(d));return{date:Ke(p),time:Cs(p)}}),c=r.days.flatMap(d=>ha(d.date,a,null).map(p=>({date:d.date,time:p})));return{start:r.start,end:r.end,days:r.days,posts:i.map(d=>{let p=Date.parse(yo(d));return{...zf(d),date:Ke(p),time:Cs(p)}}),slots:c}}},{name:"find_posts",title:"Find posts",description:"Search the person's posts by title, caption or tag.",input:{query:u.string({required:!0})},annotations:{readOnly:!0},execute:r=>{let n=ts(bo(r),"query").trim().toLowerCase();return{posts:e.posts.filter(i=>{let a=[i.title,i.body??"",...i.tags??[]].join(" ").toLowerCase();return n.length===0||a.includes(n)}).slice(0,x$).map(zf)}}},{name:"draft_post",title:"Draft a post",description:"Create a draft post with a caption, optional media and an optional scheduled time.",input:{caption:u.string({required:!0}),media:u.array({itemType:u.string()}),at:u.string()},annotations:{readOnly:!1,consequential:!1},execute:async r=>{let n=bo(r),o=ts(n,"caption"),i=ts(n,"at").trim(),a=o.split(`
`).map(p=>p.trim()).find(Boolean)?.slice(0,80)||"Untitled post",c=e.newPost({title:a,body:o,assets:$$(n.media),status:"draft",...i.length>0?{scheduledAt:i}:{}}),d=await e.savePost(c);return{id:d.id,status:d.status,at:d.scheduledAt??null}}},{name:"schedule_post",title:"Schedule a post",description:"Schedule an existing post at a time.",input:{id:u.string({required:!0}),at:u.string({required:!0})},annotations:{readOnly:!1,consequential:!0},execute:async r=>{let n=bo(r),o=ts(n,"id").trim(),i=ts(n,"at").trim(),a=e.posts.find(d=>d.id===o);if(a===void 0)throw new Error(`Posts has no post "${o}".`);let c=await e.savePost({...a,status:"scheduled",scheduledAt:i});return{id:c.id,status:c.status,at:c.scheduledAt??i}}},{name:"add_idea",title:"Add an idea",description:"Add an idea to the planning board, with an optional note.",input:{title:u.string({required:!0}),note:u.string()},annotations:{readOnly:!1,consequential:!1},execute:async r=>{let n=bo(r),o=t.newIdea({title:ts(n,"title").trim(),body:ts(n,"note")}),i=await t.saveIdea(o);return{id:i.id,title:i.title,stage:i.stage}}}];var Uf=nt({name:"tools",connected(){this.$own(jf(Ff(A,X)))}});var Vf={"/":{name:"posts-home",title:"Posts",view:"posts-page"},"/social":{name:"posts",title:"Posts",view:"posts-page"},"/social/calendar":{name:"posts-calendar",title:"Calendar",view:"calendar-page"},"/social/accounts":{name:"posts-accounts",title:"Accounts",view:"accounts-page"},"/social/account/:id":{name:"posts-account",title:"Account",view:"account-page"},"/social/post/:id":{name:"posts-post",title:"Post",view:"post-page"},"/planning":{name:"posts-ideas",title:"Ideas",view:"ideas-page"},"/planning/idea/:id":{name:"posts-idea",title:"Idea",view:"idea-page"},"/planning/hooks":{name:"posts-hooks",title:"Ideas",view:"ideas-page"},"/planning/strategy":{name:"posts-strategy",title:"Strategy",view:"strategy-page"},"/planning/strategy/:id":{name:"posts-strategy-doc",title:"Strategy",view:"strategy-page"},"/series":{name:"posts-series",title:"Series",view:"series-page"},"/series/new":{name:"posts-series-new",title:"Series",view:"series-editor-page"},"/series/edit/:id":{name:"posts-series-editor",title:"Series",view:"series-editor-page"},"/series/:id":{name:"posts-series-detail",title:"Series",view:"series-page"},"/insights":{name:"posts-insights",title:"Results",view:"results-page"},"/insights/results":{name:"posts-results",title:"Results",view:"results-page"},"/insights/reviews":{name:"posts-reviews",title:"Reviews",view:"reviews-page"},"/insights/goals":{name:"posts-goals",title:"Goals",view:"goals-page"},"/insights/log":{name:"posts-log",title:"Log metrics",view:"log-page"}};var Ya=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-account-view .uri=${`social://account/${this.id}`}></social-account-view></div>`}};V.register("account-page",Ya);var Ne=()=>{let e=qs.value;if(e===null)return"";let t=new URLSearchParams(e.query).toString();return t===""?e.path:`${e.path}?${t}`};var k$=e=>e instanceof Error?e.message:String(e),Ga=class extends V{instagramUrl="";instagramKey="";instagramMessage="";instagramBusy=!1;connected(){let t=Me();this.instagramUrl=t.url,this.instagramKey=t.key}_setMessage(t){this.instagramMessage=t,this.$requestUpdate()}async _saveWorker(){di({url:this.instagramUrl,key:this.instagramKey}),await Dt().refresh(),this._setMessage("Saved. The worker's accounts are listed below.")}async _refresh(){await Dt().refresh(),this._setMessage("Refreshed.")}async _connect(){if(!this.instagramBusy){this.instagramBusy=!0,this._setMessage("Opening the Instagram login in a window\u2026");try{await A.connectInstagram(),this._setMessage("Connected. The account's profile is linked.")}catch(t){this._setMessage(k$(t))}finally{this.instagramBusy=!1,this.$requestUpdate()}}}_workerCard(){let t=!!(this.instagramUrl.trim()&&this.instagramKey.trim());return l`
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
    `}};V.register("accounts-page",Ga);var _$=()=>{let e=document.getElementById("posts-dialogs");return e===null&&(e=document.createElement("div"),e.id="posts-dialogs",document.body.append(e)),e},Bf=()=>{let e=Fo.value,t=_$();if(e===null){t.replaceChildren();return}let s=e.kind==="confirm";t.innerHTML=`
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="posts-dialog-title">${s?"Confirm":"Enter a value"}</h2>
      <p class="posts-dialog-text"></p>
      ${s?"":'<input class="posts-dialog-input" type="text" />'}
      <div slot="footer" class="posts-dialog-actions">
        <lc-button class="posts-dialog-cancel">Cancel</lc-button>
        <lc-button class="posts-dialog-confirm" variant="${s&&e.danger?"danger":"primary"}">${s?e.confirmLabel:"OK"}</lc-button>
      </div>
    </lc-modal>`;let r=t.querySelector(".posts-dialog-text");r!==null&&(r.textContent=e.text);let n=t.querySelector(".posts-dialog-input");n!==null&&e.kind==="prompt"&&(n.value=e.value,n.placeholder=e.placeholder);let o=t.querySelector("lc-modal");o!==null&&(o.open=!0);let i=()=>{s?q.settle(!0):q.settle(n===null?e.value:n.value)},a=()=>q.settle(s?!1:null);t.querySelector(".posts-dialog-cancel")?.addEventListener("click",a),t.querySelector(".posts-dialog-confirm")?.addEventListener("click",i),t.querySelector("lc-modal")?.addEventListener("modal-close",a),n!==null&&n.addEventListener("keydown",c=>{c.key==="Enter"&&i()}),n?.focus()},qf=!1,Wf=()=>{qf||(qf=!0,Fo.subscribe(Bf),Bf())};Wf();var Hf=[{path:"/social/calendar",name:"Calendar",icon:"calendar-days"},{path:"/social",name:"Posts",icon:"send",match:["/social/post"]},{path:"/planning",name:"Ideas",icon:"lightbulb",match:["/planning"]},{path:"/series",name:"Series",icon:"repeat",match:["/series"]},{path:"/insights/results",name:"Results",icon:"chart-line",match:["/insights"]},{path:"/social/accounts",name:"Accounts",icon:"at-sign"}],Ls=e=>typeof e?.name=="string"?e.name:"",Kf=(e,t=[])=>{let s=qs.value?.path??"";return s===e||e==="/social"&&s==="/"?!0:t.some(r=>s===r||s.startsWith(`${r}/`))},Qa=class extends V{render(){let t=qs.value,s=Ls(t).startsWith("posts-post")||Ls(t).startsWith("posts-idea")||Ls(t).startsWith("posts-series-editor")||Ls(t).startsWith("posts-series-new")||Ls(t).startsWith("posts-account")||Ls(t).startsWith("posts-strategy");return l`
      <main class="posts-app ${s?"editing":"browsing"}">
        <aside class="posts-nav" aria-label="Posts">
          <div class="posts-brand">Posts</div>
          <nav class="posts-places">
            ${Hf.map(r=>l`
              <button class="posts-place ${Kf(r.path,r.match)?"on":""}" @click=${()=>as(r.path)}>
                <lc-icon name=${r.icon} size="16"></lc-icon>
                <span>${r.name}</span>
              </button>`)}
          </nav>
        </aside>
        <header class="posts-bar">
          <button class="posts-title" aria-label="Posts" @click=${()=>as("/social")}>Posts</button>
          <span class="posts-spacer"></span>
          <button class="posts-link" @click=${()=>as("/social")}>Posts</button>
          <button class="posts-link" @click=${()=>as("/social/calendar")}>Calendar</button>
        </header>
        <section class="posts-body"><app-container></app-container></section>
        <nav class="posts-tabs" aria-label="Posts">
          ${Hf.map(r=>l`
            <button class="posts-tab ${Kf(r.path,r.match)?"on":""}" @click=${()=>as(r.path)}>
              <lc-icon name=${r.icon} size="18"></lc-icon>
              <span>${r.name}</span>
            </button>`)}
        </nav>
      </main>
    `}};V.register("app-root",Qa);var Ja=class extends V{render(){return l`<div class="posts-page"><social-calendar-view .uri=${Ne()}></social-calendar-view></div>`}};V.register("calendar-page",Ja);var Xa=class extends V{render(){return l`<div class="posts-page"><insights-goals-view .uri=${Ne()}></insights-goals-view></div>`}};V.register("goals-page",Xa);var Za=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-idea-editor .id=${this.id}></planning-idea-editor></div>`}};V.register("idea-page",Za);var el=class extends V{render(){return l`<div class="posts-page"><planning-ideas-view></planning-ideas-view></div>`}};V.register("ideas-page",el);var uL=T({tag:"library-asset-picker-modal",props:{open:u.boolean({defaultValue:!1}),multi:u.boolean({defaultValue:!1}),_busy:!1},events:{pick:u.object({uri:u.string(),uris:u.array()}),close:u.object({})},updated({changedProps:e}){if(e.has("open")&&this.open)return this._choose()},async _choose(){if(!this._busy){this._busy=!0;try{let e=await sm();if(e.length===0){this.$emit("close",{});return}this.$emit("pick",this.multi?{uris:e.map(t=>t.uri)}:{uri:e[0].uri})}finally{this._busy=!1}}},render(){return l`<lc-modal ?open=${this.open} variant="sheet" size="sm" @close=${()=>this.$emit("close",{})}>
      <h2 slot="header">Choose media</h2>
      <p>${this._busy?"Choosing from the library\u2026":"The library is not connected."}</p>
    </lc-modal>`}});var tl=class extends V{render(){return l`<div class="posts-page"><insights-journal-view .uri=${Ne()}></insights-journal-view></div>`}};V.register("log-page",tl);var sl=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><social-post-editor-view .uri=${`social://post/${this.id}`}></social-post-editor-view></div>`}};V.register("post-page",sl);var rl=class extends V{render(){return l`<div class="posts-page"><social-posts-list-view .uri=${Ne()}></social-posts-list-view></div>`}};V.register("posts-page",rl);var nl=class extends V{render(){return l`<div class="posts-page"><insights-results-view .uri=${Ne()}></insights-results-view></div>`}};V.register("results-page",nl);var ol=class extends V{render(){return l`<div class="posts-page"><insights-reviews-view .uri=${Ne()}></insights-reviews-view></div>`}};V.register("reviews-page",ol);var il=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-editor .id=${this.id}></series-editor></div>`}};V.register("series-editor-page",il);var al=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><series-list-view .id=${this.id}></series-list-view></div>`}};V.register("series-page",al);var ll=class extends V.props({id:u.string({defaultValue:""})}){render(){return l`<div class="posts-page"><planning-strategy-view .id=${this.id}></planning-strategy-view></div>`}};V.register("strategy-page",ll);var S$={app:nm,models:[],seeds:[],controllers:[{name:"insights",controller:le},{name:"planning",controller:X},{name:"series",controller:Z},{name:"social",controller:A},{name:"studio",controller:W},{name:"tools",controller:Uf}],routes:Vf,views:["account-page","accounts-page","app-root","calendar-page","dialogs","goals-page","idea-page","ideas-page","library-picker","log-page","post-page","posts-page","results-page","reviews-page","series-editor-page","series-page","strategy-page"]},Yf=S$;var A$=(e,t,s,r)=>import("./indexeddb-P4NXBGVB.js").then(async n=>{Ol("indexeddb")||El("indexeddb",n.default);let o=Dl("indexeddb",{name:e,appStore:t,version:1,models:s,isDefaultAdapter:r});return await o.init(),o}),wo=class extends Ll{name="indexeddb";open(t,s,r,n,o){return A$(r.length>0?r:o?t.name:t.name+":"+s,s,n,o)}};async function cl(e,t,s,r,n){if(n.length===0)return r;let o=ot(t,s);if(!o)return gt.emit({type:"model_not_found",model:s}),r;let i=[];for(let a of n){let c=Ro(o,a);if(!c){gt.emit({type:"relationship_not_found",model:s,relationship:a});continue}if(!c.relationship){gt.emit({type:"not_a_relationship",model:s,field:a});continue}try{i.push([a,await I$(e,t,s,r,a,c)])}catch(d){Hs.emit({type:"relationship_load_failed",model:s,relationship:a,error:d}),i.push([a,c.many?[]:null])}}return Le([...Object.entries(r),...i])}async function Gf(e,t,s,r,n){if(!n||n.length===0||!r||r.length===0)return r;let o=ot(t,s);if(!o)return r;let i=[],a=[];for(let d of n){let p=Ro(o,d);p?.polymorphic&&p?.relationship==="belongs"?i.push(d):a.push(d)}let c=r.map(d=>Le(Object.entries(d)));if(a.length>0){let d=[];for(let p of c)d.push(cl(e,t,s,p,a));c=await Promise.all(d)}for(let d of i){let p=`${d}Type`,g=[];for(let y=0;y<c.length;y++)g.push(null);let f=new Map;for(let y=0;y<c.length;y++){let v=c[y],w=v[p],_=St(v[d]);if(!w||!_||!ot(t,w))continue;let m=f.get(w);m===void 0&&(m=new Map,f.set(w,m));let h=String(_),b=m.get(h);b===void 0?m.set(h,[y]):b.push(y)}await Promise.all([...f.entries()].map(async([y,v])=>{let w=await e.getAll(y,{where:{id:{in:[...v.keys()]}}});for(let _ of w)for(let m of v.get(String(_.id))??[])g[m]=_})),c=c.map((y,v)=>{let w=[d,g[v]];return Le([...Object.entries(y),w])})}return c}async function I$(e,t,s,r,n,o){let{relationship:i,targetModel:a,many:c,polymorphic:d}=o;if(i==="belongs"&&d){let f=St(r[n]);if(!f)return null;let y=`${n}Type`,v=r[y];return v?ot(t,v)?e.get(v,f):(gt.emit({type:"polymorphic_model_not_found",model:s,field:n,targetModel:v}),null):(gt.emit({type:"polymorphic_type_missing",model:s,field:n,typeField:y}),null)}let p=a;if(i==="belongs"){let f=St(r[n]);return f?e.get(p,f):null}if(i==="belongs_many"){let f=r[n];return!Array.isArray(f)||f.length===0?[]:e.getAll(p,{where:{id:{in:f.map(St)}}})}return i==="many"?e.getAll(p,{where:Lo(s,r,o)}):i==="one"?(await e.getAll(p,{where:Lo(s,r,o),limit:1}))[0]??null:(gt.emit({type:"unknown_relationship_type",relationship:o.relationship}),c?[]:null)}var vo=e=>e===void 0?{}:e,xo=e=>e,Qf=e=>({[wr]:async({model:t,id:s,opts:r})=>{let n=vo(r);return await e().get(t,s??n.where??null,n)},[vr]:async({model:t,opts:s})=>await e().query(t,vo(s)),[Xn]:async({model:t,opts:s})=>await e().count(t,vo(s)),[Zn]:async({model:t,where:s})=>await e().exists(t,s),[eo]:async({model:t,fields:s,opts:r})=>await e().facets(t,s,vo(r)),[to]:async({model:t,row:s,opts:r})=>await e().add(t,s,xo(r)),[so]:async({model:t,rows:s,opts:r})=>await e().addMany(t,s,xo(r)),[xr]:async({model:t,id:s,patch:r,opts:n})=>await e().edit(t,s,r,xo(n)),[ro]:async({model:t,id:s,opts:r})=>await e().remove(t,s,xo(r)),[no]:async({model:t,where:s})=>await e().removeAll(t,s)}),dl=e=>{let t=Qf(()=>e);return(s,r,n={})=>t[s]({model:r,...n})};var T$=e=>typeof e=="string"||typeof e=="number",Jf=e=>Object.fromEntries(Object.entries(e)),ul=(e,t,s,r)=>{if(typeof t!="function")throw new TypeError(`$hooks.${e} is not a function`);return t(s,r)},Xf=(e,t)=>{let s=e instanceof Error?e:new Error(String(e));return Reflect.set(s,"index",t),s},Zf=(e,t)=>Object.fromEntries(Object.entries(e).filter(([s])=>s!==t)),$o=e=>e===void 0?{}:e,ko=e=>e===void 0?{}:e,E$=(...e)=>Le(e.flatMap(t=>Object.entries(t)));function eg({models:e,databases:t={},defaultAdapter:s="indexeddb",changed:r=n=>Ws.emit(n)}){let n=r??(()=>{}),o=new Map,i=new Map,a=()=>{i.clear();for(let[b,x]of Object.entries(e)){if(b.startsWith("$"))continue;let E=x.$extension?`ext:${x.$extension}`:x.$store||s,L=ot(t,E);L||console.warn(`[store] no "${E}" database for model "${b}"; using "${s}"`),o.set(b,L?E:s)}},c=b=>{let x=o.get(b),E=x?ot(t,x):void 0;if(!E)throw new Error(`Model "${b}" is not mapped to any database. Registered models: ${[...o.keys()].join(", ")}`);return E},d=b=>{let x=g(b)?.$shadow;return x?ot(t,x)??null:null},p=b=>{let x=i.get(b);if(x)return x;let E=g(b),L=c(b);for(let I of Cl(E))L=I(L,{model:b,schema:E,store:h,shadow:d(b),changed:n});return i.set(b,L),L},g=b=>ot(e,b),f=(b,x)=>g(b)?.$hooks?.[x],y=(b,x,E)=>{n({model:b,action:x,row:E})},v=(b,x,E={})=>({model:b,store:h,operation:x,...E}),w=async(b,x,E,L)=>{let I=f(b,x);if(!I)return E;let z=await ul(x,I,E,L);return z??E},_=async(b,x,E,L)=>{let I=f(b,x);I&&await ul(x,I,E,L)},m=async(b,x,E)=>{let L=g(b),I=await w(b,"beforeAdd",Jf(x),v(b,"add",{importing:!!E.importing})),z=p(b),G=z.nextId,H=Uh(L,I,typeof G=="function"?()=>G.call(z,b,I):null);return ja(L,b,Vh(e,b,H))},h={models:e,databases:t,defaultAdapter:s,adapterFor:p,baseAdapterFor:c,shadowFor:d,addDatabase(b,x){t[b]=x,a()},addModels(b){for(let x of Object.keys(b))x in e||(e[x]=b[x]);a()},supportsOperator(b,x){let E=p(b),L=E.supportsOperator;return typeof L=="function"?L.call(E,x):!1},async get(b,x,E){let L=E===void 0?{}:E,I=p(b),z=null,G=L.locale?{locale:L.locale}:{};if(T$(x))z=await I.get(b,x,G);else if(x&&typeof x=="object"){let de={where:x,order:L.order,limit:1,total:!1};L.locale&&(de.locale=L.locale);let{rows:oe}=await I.query(b,de),ie=oe[0]??null;z=ie;let ae=g(b)?.$heavy??[];ie&&ae.some(O=>!(O in ie))&&(z=await I.get(b,ie.id,G)??ie)}if(!z)return null;let H=L.includes??[];return H.length&&(z=await cl(h,e,b,z,H)),L.fields?.length?Rl([z],[...L.fields,...H])[0]:z},async query(b,x){let E=$o(x);Ml(E);let{includes:L}=E,I=Zf(E,"includes"),{rows:z,total:G}=await p(b).query(b,I);return{rows:L?.length?await Gf(h,e,b,z,L):z,total:G}},async getAll(b,x){let E=Jf($o(x));return E.total=!1,(await h.query(b,E)).rows},async count(b,x){let E=$o(x);return E.locale===void 0?p(b).count(b,E.where):p(b).count(b,E.where,{locale:E.locale})},async exists(b,x){let E=p(b),L=E.exists;return typeof L=="function"?L.call(E,b,x):await E.count(b,x)>0},async facets(b,x,E){let L=p(b),I=L.facets;return typeof I=="function"?I.call(L,b,x,$o(E)):{}},async add(b,x,E){let L=ko(E),I=await m(b,x,L),z=await p(b).insert(b,I,L);return y(b,"add",z),await _(b,"afterAdd",z,v(b,"add",{importing:!!L.importing})),z},async addMany(b,x,E){let L=ko(E),I=p(b),z=[];for(let[oe,ie]of x.entries())try{z.push(await m(b,ie,L))}catch(ae){throw Xf(ae,oe)}let G=[],H=I.insertMany;if(typeof H=="function")G=await H.call(I,b,z,L);else for(let[oe,ie]of z.entries())try{G.push(await I.insert(b,ie,L))}catch(ae){throw Xf(ae,oe)}let de=v(b,"add",{importing:!!L.importing});for(let oe of G)y(b,"add",oe);for(let oe of G)await _(b,"afterAdd",oe,de);return G},async edit(b,x,E,L){let I=ko(L),z=g(b),G=p(b),H=v(b,"edit",{id:x}),de=await w(b,"beforeEdit",E$(oo(z,Fh(z,E)),{id:x}),H),oe=await G.get(b,x);if(!oe)throw new Error(`Record ${x} not found in model "${b}"`);let ie=await ja(z,b,Bh(e,b,oe,de,x)),ae=Zf(de,"id"),O;I.importing!==void 0?O=I.direct!==void 0?{importing:I.importing,direct:I.direct,patch:ae}:{importing:I.importing,patch:ae}:O=I.direct!==void 0?{direct:I.direct,patch:ae}:{patch:ae};let M=await G.update(b,ie,O);return y(b,"edit",M),await _(b,"afterEdit",M,H),M},async remove(b,x,E){let L=ko(E),I=p(b),z=v(b,"remove",{id:x}),G=f(b,"beforeRemove"),H=G||f(b,"afterRemove")?await I.get(b,x):null;return G&&await ul("beforeRemove",G,H,z)===!1?!1:(await I.delete(b,x,L),y(b,"remove",H??{id:x}),await _(b,"afterRemove",H,z),!0)},async removeAll(b,x){let E=await h.getAll(b,{where:x,fields:["id"]}),L=0;for(let I of E)await h.remove(b,I.id)&&(L+=1);return L},async truncate(b){let x=p(b),E=x.truncate;typeof E=="function"&&await E.call(x,b)},async runAfterAdd(b,x){await _(b,"afterAdd",x,v(b,"add"))},async exportData(){let b={};for(let x of o.keys())b[x]=(await c(x).query(x,{})).rows;return b},async importData(b){for(let[x,E]of Object.entries(b)){if(!o.has(x)){console.warn(`[store] import skips "${x}": no such model`);continue}Array.isArray(E)&&E.length&&await h.addMany(x,E,{importing:!0})}},async close(){for(let b of Object.values(t))await b.close()}};return a(),h}var tg=async(e,t,s=!1)=>{let r=Nl(e),n={};for(let i of jl(e,t,s))n[i.store]=await i.type.open(e.app,i.store,i.at,r,i.store==="main");let o=eg({models:r,databases:n,defaultAdapter:"main"});return Ra({request:dl(o)}),o};var _o=class{open(t,s,r){return tg(t,s,r)}};var sg=(e,t)=>{let s=[],r=0,n=0;for(let o=0;o<e.length;o++){let i=e[o];i==="["||i==="("?r++:i==="]"||i===")"?r--:i===t&&r===0&&(s.push(e.slice(n,o)),n=o+1)}return s.push(e.slice(n)),s},pl=e=>{if(typeof e!="string"||!e)return null;let t=sg(e,":"),s=[];for(let p of t){let g=s[s.length-1];g!==void 0&&g.includes("[")&&!D$(g)?s[s.length-1]=`${g}:${p}`:s.push(p)}let r=s.pop(),n=s;if(r===void 0||r==="")return null;let o=!1;r.startsWith("!")?(o=!0,r=r.slice(1)):r.endsWith("!")&&(o=!0,r=r.slice(0,-1));let i=!1;r.startsWith("-")&&r.length>1&&!r.startsWith("-[")&&(i=!0,r=r.slice(1));let a=r,c=null,d=sg(r,"/");if(d.length>1){let p=d[d.length-1];(/^\d+(?:\.\d+)?$/.test(p)||/^\[.*\]$/.test(p))&&(c=p.startsWith("[")?p.slice(1,-1):p,a=d.slice(0,-1).join("/"))}return{raw:e,variants:n,important:o,negative:i,base:r,stem:a,modifier:c}},D$=e=>{let t=0;for(let s of e)s==="["?t++:s==="]"&&t--;return t<=0},Ns=e=>{let t="",s=0;for(let r=0;r<e.length;r++){let n=e[r];e.slice(r,r+4).toLowerCase()==="url("&&s++,s>0&&n===")"&&s--,n==="\\"&&e[r+1]==="_"?(t+="_",r++):n==="_"&&s===0?t+=" ":t+=n}return O$(t)},O$=e=>/(?:calc|min|max|clamp)\(/i.test(e)?e.replace(/(?:calc|min|max|clamp)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi,t=>t.replace(/(?<=[\d%)])\+(?=[\d.(])/g," + ").replace(/(?<=[\d%)])-(?=[\d.(])/g," - ").replace(/(?<=[\d%)])([*/])(?=[\d.(])/g," $1 ")):e,J=e=>{if(!e.startsWith("[")||!e.endsWith("]"))return null;let t=e.slice(1,-1);if(!t)return null;let s=/^([a-z-]+):(.+)$/.exec(t);return s&&!s[1].startsWith("--")&&C$.has(s[1])?{type:s[1],value:Ns(s[2])}:{type:null,value:Ns(t)}},C$=new Set(["length","color","size","number","angle","percentage","url","image","position","family-name","generic-name","line-width","absolute-size","relative-size","shadow"]);var og=/^(?:#[0-9a-f]{3,8}$|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|hwb\(|color-mix\(|color\(|var\()/i,M$=new Set(["transparent","currentColor","inherit"]),P$=e=>og.test(e)||M$.has(e),R$=e=>og.test(e),js=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|vh|vw|dvh|svh|lvh|dvw|svw|lvw|vmin|vmax|ch|ex|cm|mm|in|pt|pc|%)?$/.test(e)||/^calc\(|^min\(|^max\(|^clamp\(/.test(e)||e==="0",L$=e=>{if(!/^\d+(?:\.\d+)?$/.test(e))return null;let t=Number(e);return t===0?"0px":`${t*.25}rem`},N$=e=>{let t=/^(\d+)\/(\d+)$/.exec(e);if(!t)return null;let s=Number(t[1])/Number(t[2])*100;return`${Number(s.toFixed(6))}%`};function xt(e,t={},s={}){let{keywords:r={},fractions:n=!0,arbitraryTypes:o=["length","size","percentage"]}=s;if(r[e]!==void 0)return r[e];if(t[e]!==void 0)return t[e];let i=L$(e);if(i!==null)return i;if(n){let c=N$(e);if(c!==null)return c}let a=J(e);return a&&(a.type===null||o.includes(a.type))?a.type===null&&R$(a.value)&&!a.value.startsWith("var(")?null:a.value:null}var Ir=(e,t,s)=>{let r=t===void 0?{}:t;if(r[e]!==void 0)return r[e];let n=J(e);return n?s!==null?s(n.value,n.type):n.value:null},rg=e=>{if(typeof e=="string")return e;let t=e.DEFAULT;return typeof t=="string"?t:null},ng=(e,t)=>{if(e[t]!==void 0)return rg(e[t]);let s=t.split("-");for(let r=s.length-1;r>0;r--){let n=s.slice(0,r).join("-"),o=s.slice(r).join("-"),i=e[n];if(i&&typeof i=="object"&&i[o]!==void 0)return rg(i[o])}return null},ml=(e,t)=>{if(t==null)return e;let s=/^\d+(?:\.\d+)?$/.test(t)?`${t}%`:t;return`color-mix(in srgb, ${e} ${s}, transparent)`},So=(e,t,s,r={})=>{let n=ng(r,e),o=n!==null?n:ng(s,e);if(o!==null)return ml(o,t);let i=J(e);return i&&(i.type==="color"||i.type===null&&P$(i.value))?ml(i.value,t):null},zs=(e,t={})=>{let s=t.max===void 0?100:t.max;if(/^\d+(?:\.\d+)?$/.test(e)){let n=Number(e);if(n<=s*2)return String(n/100)}let r=J(e);return r&&(r.type===null||r.type==="number"||r.type==="percentage")?r.value:null};function Ye(e,t={}){let s=t.keywords===void 0?{}:t.keywords;if(s[e]!==void 0)return s[e];if(/^\d+$/.test(e))return e;let r=J(e);return r&&(r.type===null||r.type==="number")?r.value:null}var ht=e=>/^-?\d/.test(e)?e.startsWith("-")?e.slice(1):`-${e}`:`calc(${e} * -1)`,j$={block:"display:block","inline-block":"display:inline-block",inline:"display:inline",flex:"display:flex","inline-flex":"display:inline-flex",grid:"display:grid","inline-grid":"display:inline-grid",table:"display:table","inline-table":"display:inline-table","table-caption":"display:table-caption","table-cell":"display:table-cell","table-column":"display:table-column","table-column-group":"display:table-column-group","table-footer-group":"display:table-footer-group","table-header-group":"display:table-header-group","table-row-group":"display:table-row-group","table-row":"display:table-row","flow-root":"display:flow-root",contents:"display:contents","list-item":"display:list-item",hidden:"display:none",visible:"visibility:visible",invisible:"visibility:hidden",collapse:"visibility:collapse",static:"position:static",fixed:"position:fixed",absolute:"position:absolute",relative:"position:relative",sticky:"position:sticky",isolate:"isolation:isolate","isolation-auto":"isolation:auto","float-left":"float:left","float-right":"float:right","float-none":"float:none","float-start":"float:inline-start","float-end":"float:inline-end","clear-left":"clear:left","clear-right":"clear:right","clear-both":"clear:both","clear-none":"clear:none","box-border":"box-sizing:border-box","box-content":"box-sizing:content-box","sr-only":"position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0","not-sr-only":"position:static;width:auto;height:auto;padding:0;margin:0;overflow:visible;clip:auto;white-space:normal","flex-row":"flex-direction:row","flex-row-reverse":"flex-direction:row-reverse","flex-col":"flex-direction:column","flex-col-reverse":"flex-direction:column-reverse","flex-wrap":"flex-wrap:wrap","flex-wrap-reverse":"flex-wrap:wrap-reverse","flex-nowrap":"flex-wrap:nowrap","flex-1":"flex:1 1 0%","flex-auto":"flex:1 1 auto","flex-initial":"flex:0 1 auto","flex-none":"flex:none",grow:"flex-grow:1","grow-0":"flex-grow:0",shrink:"flex-shrink:1","shrink-0":"flex-shrink:0","flex-grow":"flex-grow:1","flex-grow-0":"flex-grow:0","flex-shrink":"flex-shrink:1","flex-shrink-0":"flex-shrink:0","grid-flow-row":"grid-auto-flow:row","grid-flow-col":"grid-auto-flow:column","grid-flow-dense":"grid-auto-flow:dense","grid-flow-row-dense":"grid-auto-flow:row dense","grid-flow-col-dense":"grid-auto-flow:column dense","auto-cols-auto":"grid-auto-columns:auto","auto-cols-min":"grid-auto-columns:min-content","auto-cols-max":"grid-auto-columns:max-content","auto-cols-fr":"grid-auto-columns:minmax(0, 1fr)","auto-rows-auto":"grid-auto-rows:auto","auto-rows-min":"grid-auto-rows:min-content","auto-rows-max":"grid-auto-rows:max-content","auto-rows-fr":"grid-auto-rows:minmax(0, 1fr)","justify-normal":"justify-content:normal","justify-start":"justify-content:flex-start","justify-end":"justify-content:flex-end","justify-center":"justify-content:center","justify-between":"justify-content:space-between","justify-around":"justify-content:space-around","justify-evenly":"justify-content:space-evenly","justify-stretch":"justify-content:stretch","justify-items-start":"justify-items:start","justify-items-end":"justify-items:end","justify-items-center":"justify-items:center","justify-items-stretch":"justify-items:stretch","justify-self-auto":"justify-self:auto","justify-self-start":"justify-self:start","justify-self-end":"justify-self:end","justify-self-center":"justify-self:center","justify-self-stretch":"justify-self:stretch","content-normal":"align-content:normal","content-center":"align-content:center","content-start":"align-content:flex-start","content-end":"align-content:flex-end","content-between":"align-content:space-between","content-around":"align-content:space-around","content-evenly":"align-content:space-evenly","content-baseline":"align-content:baseline","content-stretch":"align-content:stretch","items-start":"align-items:flex-start","items-end":"align-items:flex-end","items-center":"align-items:center","items-baseline":"align-items:baseline","items-stretch":"align-items:stretch","self-auto":"align-self:auto","self-start":"align-self:flex-start","self-end":"align-self:flex-end","self-center":"align-self:center","self-stretch":"align-self:stretch","self-baseline":"align-self:baseline","place-content-center":"place-content:center","place-content-start":"place-content:start","place-content-end":"place-content:end","place-content-between":"place-content:space-between","place-content-around":"place-content:space-around","place-content-evenly":"place-content:space-evenly","place-content-baseline":"place-content:baseline","place-content-stretch":"place-content:stretch","place-items-start":"place-items:start","place-items-end":"place-items:end","place-items-center":"place-items:center","place-items-baseline":"place-items:baseline","place-items-stretch":"place-items:stretch","place-self-auto":"place-self:auto","place-self-start":"place-self:start","place-self-end":"place-self:end","place-self-center":"place-self:center","place-self-stretch":"place-self:stretch","overflow-auto":"overflow:auto","overflow-hidden":"overflow:hidden","overflow-clip":"overflow:clip","overflow-visible":"overflow:visible","overflow-scroll":"overflow:scroll","overflow-x-auto":"overflow-x:auto","overflow-y-auto":"overflow-y:auto","overflow-x-hidden":"overflow-x:hidden","overflow-y-hidden":"overflow-y:hidden","overflow-x-clip":"overflow-x:clip","overflow-y-clip":"overflow-y:clip","overflow-x-visible":"overflow-x:visible","overflow-y-visible":"overflow-y:visible","overflow-x-scroll":"overflow-x:scroll","overflow-y-scroll":"overflow-y:scroll","overscroll-auto":"overscroll-behavior:auto","overscroll-contain":"overscroll-behavior:contain","overscroll-none":"overscroll-behavior:none","overscroll-x-auto":"overscroll-behavior-x:auto","overscroll-x-contain":"overscroll-behavior-x:contain","overscroll-x-none":"overscroll-behavior-x:none","overscroll-y-auto":"overscroll-behavior-y:auto","overscroll-y-contain":"overscroll-behavior-y:contain","overscroll-y-none":"overscroll-behavior-y:none","scroll-auto":"scroll-behavior:auto","scroll-smooth":"scroll-behavior:smooth",truncate:"overflow:hidden;text-overflow:ellipsis;white-space:nowrap","text-ellipsis":"text-overflow:ellipsis","text-clip":"text-overflow:clip","text-left":"text-align:left","text-center":"text-align:center","text-right":"text-align:right","text-justify":"text-align:justify","text-start":"text-align:start","text-end":"text-align:end","text-wrap":"text-wrap:wrap","text-nowrap":"text-wrap:nowrap","text-balance":"text-wrap:balance","text-pretty":"text-wrap:pretty",uppercase:"text-transform:uppercase",lowercase:"text-transform:lowercase",capitalize:"text-transform:capitalize","normal-case":"text-transform:none",italic:"font-style:italic","not-italic":"font-style:normal",underline:"text-decoration-line:underline",overline:"text-decoration-line:overline","line-through":"text-decoration-line:line-through","no-underline":"text-decoration-line:none","decoration-solid":"text-decoration-style:solid","decoration-double":"text-decoration-style:double","decoration-dotted":"text-decoration-style:dotted","decoration-dashed":"text-decoration-style:dashed","decoration-wavy":"text-decoration-style:wavy","underline-offset-auto":"text-underline-offset:auto",antialiased:"-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale","subpixel-antialiased":"-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto","normal-nums":"font-variant-numeric:normal",ordinal:"font-variant-numeric:ordinal","slashed-zero":"font-variant-numeric:slashed-zero","lining-nums":"font-variant-numeric:lining-nums","oldstyle-nums":"font-variant-numeric:oldstyle-nums","proportional-nums":"font-variant-numeric:proportional-nums","tabular-nums":"font-variant-numeric:tabular-nums","diagonal-fractions":"font-variant-numeric:diagonal-fractions","stacked-fractions":"font-variant-numeric:stacked-fractions","whitespace-normal":"white-space:normal","whitespace-nowrap":"white-space:nowrap","whitespace-pre":"white-space:pre","whitespace-pre-line":"white-space:pre-line","whitespace-pre-wrap":"white-space:pre-wrap","whitespace-break-spaces":"white-space:break-spaces","break-normal":"overflow-wrap:normal;word-break:normal","break-words":"overflow-wrap:break-word","break-all":"word-break:break-all","break-keep":"word-break:keep-all","break-inside-avoid":"break-inside:avoid","hyphens-none":"hyphens:none","hyphens-manual":"hyphens:manual","hyphens-auto":"hyphens:auto","align-baseline":"vertical-align:baseline","align-top":"vertical-align:top","align-middle":"vertical-align:middle","align-bottom":"vertical-align:bottom","align-text-top":"vertical-align:text-top","align-text-bottom":"vertical-align:text-bottom","align-sub":"vertical-align:sub","align-super":"vertical-align:super","list-none":"list-style-type:none","list-disc":"list-style-type:disc","list-decimal":"list-style-type:decimal","list-inside":"list-style-position:inside","list-outside":"list-style-position:outside","line-clamp-none":"overflow:visible;display:block;-webkit-box-orient:horizontal;-webkit-line-clamp:none","bg-fixed":"background-attachment:fixed","bg-local":"background-attachment:local","bg-scroll":"background-attachment:scroll","bg-auto":"background-size:auto","bg-cover":"background-size:cover","bg-contain":"background-size:contain","bg-center":"background-position:center","bg-top":"background-position:top","bg-bottom":"background-position:bottom","bg-left":"background-position:left","bg-right":"background-position:right","bg-left-top":"background-position:left top","bg-left-bottom":"background-position:left bottom","bg-right-top":"background-position:right top","bg-right-bottom":"background-position:right bottom","bg-repeat":"background-repeat:repeat","bg-no-repeat":"background-repeat:no-repeat","bg-repeat-x":"background-repeat:repeat-x","bg-repeat-y":"background-repeat:repeat-y","bg-repeat-round":"background-repeat:round","bg-repeat-space":"background-repeat:space","bg-clip-border":"background-clip:border-box","bg-clip-padding":"background-clip:padding-box","bg-clip-content":"background-clip:content-box","bg-clip-text":"background-clip:text","bg-origin-border":"background-origin:border-box","bg-origin-padding":"background-origin:padding-box","bg-origin-content":"background-origin:content-box","bg-none":"background-image:none","bg-gradient-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-gradient-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-gradient-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-gradient-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-gradient-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-gradient-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-gradient-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-gradient-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","bg-linear-to-t":"background-image:linear-gradient(to top, var(--tw-gradient-stops))","bg-linear-to-tr":"background-image:linear-gradient(to top right, var(--tw-gradient-stops))","bg-linear-to-r":"background-image:linear-gradient(to right, var(--tw-gradient-stops))","bg-linear-to-br":"background-image:linear-gradient(to bottom right, var(--tw-gradient-stops))","bg-linear-to-b":"background-image:linear-gradient(to bottom, var(--tw-gradient-stops))","bg-linear-to-bl":"background-image:linear-gradient(to bottom left, var(--tw-gradient-stops))","bg-linear-to-l":"background-image:linear-gradient(to left, var(--tw-gradient-stops))","bg-linear-to-tl":"background-image:linear-gradient(to top left, var(--tw-gradient-stops))","border-solid":"border-style:solid","border-dashed":"border-style:dashed","border-dotted":"border-style:dotted","border-double":"border-style:double","border-hidden":"border-style:hidden","border-none":"border-style:none","border-collapse":"border-collapse:collapse","border-separate":"border-collapse:separate","table-auto":"table-layout:auto","table-fixed":"table-layout:fixed","caption-top":"caption-side:top","caption-bottom":"caption-side:bottom","outline-none":"outline:2px solid transparent;outline-offset:2px",outline:"outline-style:solid","outline-dashed":"outline-style:dashed","outline-dotted":"outline-style:dotted","outline-double":"outline-style:double","object-contain":"object-fit:contain","object-cover":"object-fit:cover","object-fill":"object-fit:fill","object-none":"object-fit:none","object-scale-down":"object-fit:scale-down","object-bottom":"object-position:bottom","object-center":"object-position:center","object-left":"object-position:left","object-left-bottom":"object-position:left bottom","object-left-top":"object-position:left top","object-right":"object-position:right","object-right-bottom":"object-position:right bottom","object-right-top":"object-position:right top","object-top":"object-position:top","aspect-auto":"aspect-ratio:auto","aspect-square":"aspect-ratio:1 / 1","aspect-video":"aspect-ratio:16 / 9","transition-none":"transition-property:none",grayscale:"filter:grayscale(100%)","grayscale-0":"filter:grayscale(0)",invert:"filter:invert(100%)","invert-0":"filter:invert(0)",sepia:"filter:sepia(100%)","sepia-0":"filter:sepia(0)","filter-none":"filter:none","backdrop-grayscale":"backdrop-filter:grayscale(100%)","backdrop-invert":"backdrop-filter:invert(100%)","backdrop-filter-none":"backdrop-filter:none","transform-none":"transform:none;translate:none;rotate:none;scale:none","transform-gpu":"transform:translateZ(0)","origin-center":"transform-origin:center","origin-top":"transform-origin:top","origin-top-right":"transform-origin:top right","origin-right":"transform-origin:right","origin-bottom-right":"transform-origin:bottom right","origin-bottom":"transform-origin:bottom","origin-bottom-left":"transform-origin:bottom left","origin-left":"transform-origin:left","origin-top-left":"transform-origin:top left","select-none":"user-select:none","select-text":"user-select:text","select-all":"user-select:all","select-auto":"user-select:auto","pointer-events-none":"pointer-events:none","pointer-events-auto":"pointer-events:auto",resize:"resize:both","resize-none":"resize:none","resize-x":"resize:horizontal","resize-y":"resize:vertical","touch-auto":"touch-action:auto","touch-none":"touch-action:none","touch-pan-x":"touch-action:pan-x","touch-pan-y":"touch-action:pan-y","touch-manipulation":"touch-action:manipulation","will-change-auto":"will-change:auto","will-change-scroll":"will-change:scroll-position","will-change-contents":"will-change:contents","will-change-transform":"will-change:transform","appearance-none":"appearance:none","appearance-auto":"appearance:auto","content-none":"content:none","fill-none":"fill:none","stroke-none":"stroke:none"},z$=new Set(["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out"]),Ao=e=>Array.isArray(e)?e.join(","):e,ss=(e,t)=>{let s=Ao(t);return e.map(r=>`${r}:${s}`)},rs=" > :not([hidden]) ~ :not([hidden])",F$={spin:["spin 1s linear infinite","@keyframes spin{to{transform:rotate(360deg)}}"],ping:["ping 1s cubic-bezier(0, 0, 0.2, 1) infinite","@keyframes ping{75%,100%{transform:scale(2);opacity:0}}"],pulse:["pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite","@keyframes pulse{50%{opacity:.5}}"],bounce:["bounce 1s infinite","@keyframes bounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,0.2,1)}}"]},U$={DEFAULT:"color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter",all:"all",colors:"color, background-color, border-color, text-decoration-color, fill, stroke",opacity:"opacity",shadow:"box-shadow",transform:"transform, translate, rotate, scale"},hl=class{constructor(t,s){this.prefix=t,this.fn=s,this.order=0}},k=(e,t)=>new hl(e,t),ig=e=>{let t=(m,h)=>b=>{if(b.negative&&!h.negative)return null;let x=xt(b.restBase,e.spacing,h);return x===null?null:ss(m,b.negative?ht(x):x)},s=(m,h)=>b=>{if(b.negative)return null;let x=So(b.restStem,b.modifier,e.colors,h);return x===null?null:ss(m,x)},r=(m,h,b,x)=>E=>{if(E.negative&&!b.negative)return null;let L=E.restBase===""?"DEFAULT":E.restBase,I=Ir(L,h,x);return I===null?null:E.negative?typeof I=="string"?ss(m,ht(I)):null:ss(m,I)},n=(m,h,b)=>[k(m,t([h],b)),k(`${m}x`,t([`${h}-left`,`${h}-right`],b)),k(`${m}y`,t([`${h}-top`,`${h}-bottom`],b)),k(`${m}t`,t([`${h}-top`],b)),k(`${m}r`,t([`${h}-right`],b)),k(`${m}b`,t([`${h}-bottom`],b)),k(`${m}l`,t([`${h}-left`],b))],o=m=>h=>{if(h.negative)return null;if(h.restBase==="")return ss(m,"1px");if(/^\d+(?:\.\d+)?$/.test(h.restBase))return ss(m,`${h.restBase}px`);let b=J(h.restBase);return b&&(b.type==="length"||b.type==="line-width"||b.type===null&&js(b.value))?ss(m,b.value):null},i=(m,h,b)=>x=>{if(x.negative)return null;let E=b?zs(x.restBase):Ye(x.restBase);return E===null?null:[`${m}:${h}(${E})`]},a=(m,h)=>b=>{let x=null;if(/^\d+(?:\.\d+)?$/.test(b.restBase))x=`${b.restBase}deg`;else{let E=J(b.restBase);E&&(E.type===null||E.type==="angle")&&(x=E.value)}return x===null?null:(b.negative&&(x=ht(x)),h?[`${m}:${h}(${x})`]:[`${m}:${x}`])},c=m=>{let h=e.fontSize[m.restStem];if(h!==void 0){let x=Array.isArray(h)?h[0]:h,E=Array.isArray(h)?h[1]??null:null,I=(m.modifier!==null?xt(m.modifier,e.spacing):null)??E;return I?[`font-size:${x}`,`line-height:${I}`]:[`font-size:${x}`]}let b=J(m.restBase);return b&&(b.type==="length"||b.type==="absolute-size"||b.type==="relative-size"||b.type===null&&js(b.value))?[`font-size:${b.value}`]:null},d=m=>h=>{if(h.negative)return null;let b=So(h.restStem,h.modifier,e.colors);return b===null?null:m==="from"?[`--tw-gradient-from:${b}`,"--tw-gradient-stops:var(--tw-gradient-from), var(--tw-gradient-to, transparent)"]:m==="via"?[`--tw-gradient-stops:var(--tw-gradient-from, transparent), ${b}, var(--tw-gradient-to, transparent)`]:[`--tw-gradient-to:${b}`]},p=[k("inset",t(["inset"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("inset-x",t(["left","right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("inset-y",t(["top","bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("top",t(["top"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("right",t(["right"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("bottom",t(["bottom"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("left",t(["left"],{negative:!0,keywords:{auto:"auto",full:"100%"}})),k("z",m=>{let h=Ye(m.restBase,{keywords:{auto:"auto",...e.zIndex}});return h===null?null:[`z-index:${m.negative?ht(h):h}`]}),k("order",m=>{let h=Ye(m.restBase,{keywords:{first:"-9999",last:"9999",none:"0"}});return h===null?null:[`order:${m.negative?ht(h):h}`]}),k("basis",t(["flex-basis"],{keywords:{auto:"auto",full:"100%"}})),k("flex",m=>{let h=J(m.restBase);return h?[`flex:${h.value}`]:null}),k("grow",m=>{let h=Ye(m.restBase);return h===null?null:[`flex-grow:${h}`]}),k("shrink",m=>{let h=Ye(m.restBase);return h===null?null:[`flex-shrink:${h}`]}),k("grid-cols",m=>{if(m.restBase==="none")return["grid-template-columns:none"];if(/^\d+$/.test(m.restBase))return[`grid-template-columns:repeat(${m.restBase}, minmax(0, 1fr))`];let h=J(m.restBase);return h?[`grid-template-columns:${h.value}`]:null}),k("grid-rows",m=>{if(m.restBase==="none")return["grid-template-rows:none"];if(/^\d+$/.test(m.restBase))return[`grid-template-rows:repeat(${m.restBase}, minmax(0, 1fr))`];let h=J(m.restBase);return h?[`grid-template-rows:${h.value}`]:null}),k("col-span",m=>m.restBase==="full"?["grid-column:1 / -1"]:/^\d+$/.test(m.restBase)?[`grid-column:span ${m.restBase} / span ${m.restBase}`]:null),k("col-start",m=>{let h=Ye(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-column-start:${h}`]}),k("col-end",m=>{let h=Ye(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-column-end:${h}`]}),k("col",m=>{if(m.restBase==="auto")return["grid-column:auto"];let h=J(m.restBase);return h?[`grid-column:${h.value}`]:null}),k("row-span",m=>m.restBase==="full"?["grid-row:1 / -1"]:/^\d+$/.test(m.restBase)?[`grid-row:span ${m.restBase} / span ${m.restBase}`]:null),k("row-start",m=>{let h=Ye(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-row-start:${h}`]}),k("row-end",m=>{let h=Ye(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`grid-row-end:${h}`]}),k("row",m=>{if(m.restBase==="auto")return["grid-row:auto"];let h=J(m.restBase);return h?[`grid-row:${h.value}`]:null}),k("gap",t(["gap"],{})),k("gap-x",t(["column-gap"],{})),k("gap-y",t(["row-gap"],{})),k("space-x",m=>{let h=xt(m.restBase,e.spacing);return h===null?null:{decls:[`margin-left:${m.negative?ht(h):h}`],childSelector:rs,keyframes:null}}),k("space-y",m=>{let h=xt(m.restBase,e.spacing);return h===null?null:{decls:[`margin-top:${m.negative?ht(h):h}`],childSelector:rs,keyframes:null}}),k("divide-x",m=>m.restBase===""?{decls:["border-left-width:1px"],childSelector:rs,keyframes:null}:/^\d+$/.test(m.restBase)?{decls:[`border-left-width:${m.restBase}px`],childSelector:rs,keyframes:null}:null),k("divide-y",m=>m.restBase===""?{decls:["border-top-width:1px"],childSelector:rs,keyframes:null}:/^\d+$/.test(m.restBase)?{decls:[`border-top-width:${m.restBase}px`],childSelector:rs,keyframes:null}:null),k("divide",m=>{let h=So(m.restStem,m.modifier,e.colors,e.borderColor);return h===null?null:{decls:[`border-color:${h}`],childSelector:rs,keyframes:null}}),k("columns",m=>{let h=Ye(m.restBase,{keywords:{auto:"auto"}});return h===null?null:[`columns:${h}`]})],g=[];for(let m of p)g.push(m);for(let m of n("p","padding",{}))g.push(m);for(let m of n("m","margin",{negative:!0,keywords:{auto:"auto"}}))g.push(m);let f=[k("w",t(["width"],{keywords:{auto:"auto",full:"100%",screen:"100vw",svw:"100svw",lvw:"100lvw",dvw:"100dvw",min:"min-content",max:"max-content",fit:"fit-content"}})),k("h",t(["height"],{keywords:{auto:"auto",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),k("size",t(["width","height"],{keywords:{auto:"auto",full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),k("min-w",t(["min-width"],{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}})),k("min-h",t(["min-height"],{keywords:{full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),k("max-w",m=>{if(m.negative)return null;let h=/^screen-(.+)$/.exec(m.restBase);if(h&&e.screens[h[1]])return[`max-width:${e.screens[h[1]]}`];let b=e.maxWidth[m.restBase];if(b!==void 0)return[`max-width:${b}`];let x=xt(m.restBase,e.spacing,{keywords:{full:"100%",min:"min-content",max:"max-content",fit:"fit-content"}});return x===null?null:[`max-width:${x}`]}),k("max-h",t(["max-height"],{keywords:{none:"none",full:"100%",screen:"100vh",svh:"100svh",lvh:"100lvh",dvh:"100dvh",min:"min-content",max:"max-content",fit:"fit-content"}})),k("text",c),k("text",s(["color"],e.textColor)),k("font",r(["font-weight"],e.fontWeight,{},(m,h)=>h==="number"||h===null&&/^\d+$/.test(m)?m:null)),k("font",r(["font-family"],e.fontFamily,{},(m,h)=>h==="family-name"||h==="generic-name"||h===null?m:null)),k("leading",m=>{let h=e.lineHeight[m.restBase];if(h!==void 0)return[`line-height:${h}`];let b=xt(m.restBase,e.spacing,{fractions:!1});return b===null?null:[`line-height:${b}`]}),k("tracking",r(["letter-spacing"],e.letterSpacing,{negative:!0},null)),k("line-clamp",m=>{let h=Ye(m.restBase);return h===null?null:["overflow:hidden","display:-webkit-box","-webkit-box-orient:vertical",`-webkit-line-clamp:${h}`]}),k("indent",t(["text-indent"],{negative:!0})),k("decoration",s(["text-decoration-color"],{})),k("decoration",m=>{if(m.restBase==="auto")return["text-decoration-thickness:auto"];if(m.restBase==="from-font")return["text-decoration-thickness:from-font"];if(/^\d+$/.test(m.restBase))return[`text-decoration-thickness:${m.restBase}px`];let h=J(m.restBase);return h&&(h.type==="length"||h.type===null&&js(h.value))?[`text-decoration-thickness:${h.value}`]:null}),k("underline-offset",m=>{if(/^\d+$/.test(m.restBase))return[`text-underline-offset:${m.restBase}px`];let h=J(m.restBase);return h?[`text-underline-offset:${h.value}`]:null}),k("bg",s(["background-color"],e.backgroundColor)),k("bg",m=>{let h=J(m.restBase);return h?h.type==="url"||h.type==="image"||/^url\(/.test(h.value)?[`background-image:${h.value}`]:h.type==="length"||h.type==="size"?[`background-size:${h.value}`]:h.type==="position"?[`background-position:${h.value}`]:null:null}),k("from",d("from")),k("via",d("via")),k("to",d("to")),k("border",o(["border-width"])),k("border",s(["border-color"],e.borderColor)),k("border-x",o(["border-left-width","border-right-width"])),k("border-x",s(["border-left-color","border-right-color"],e.borderColor)),k("border-y",o(["border-top-width","border-bottom-width"])),k("border-y",s(["border-top-color","border-bottom-color"],e.borderColor)),k("border-t",o(["border-top-width"])),k("border-t",s(["border-top-color"],e.borderColor)),k("border-r",o(["border-right-width"])),k("border-r",s(["border-right-color"],e.borderColor)),k("border-b",o(["border-bottom-width"])),k("border-b",s(["border-bottom-color"],e.borderColor)),k("border-l",o(["border-left-width"])),k("border-l",s(["border-left-color"],e.borderColor)),k("border-spacing",t(["border-spacing"],{})),k("rounded",r(["border-radius"],e.borderRadius,{},null)),k("rounded-t",r(["border-top-left-radius","border-top-right-radius"],e.borderRadius,{},null)),k("rounded-r",r(["border-top-right-radius","border-bottom-right-radius"],e.borderRadius,{},null)),k("rounded-b",r(["border-bottom-right-radius","border-bottom-left-radius"],e.borderRadius,{},null)),k("rounded-l",r(["border-top-left-radius","border-bottom-left-radius"],e.borderRadius,{},null)),k("rounded-tl",r(["border-top-left-radius"],e.borderRadius,{},null)),k("rounded-tr",r(["border-top-right-radius"],e.borderRadius,{},null)),k("rounded-br",r(["border-bottom-right-radius"],e.borderRadius,{},null)),k("rounded-bl",r(["border-bottom-left-radius"],e.borderRadius,{},null)),k("outline",m=>{if(/^\d+$/.test(m.restBase))return[`outline-width:${m.restBase}px`];let h=J(m.restBase);return h&&(h.type==="length"||h.type===null&&js(h.value))?[`outline-width:${h.value}`]:null}),k("outline",s(["outline-color"],{})),k("outline-offset",m=>{let h=null;if(/^\d+$/.test(m.restBase))h=`${m.restBase}px`;else{let b=J(m.restBase);b&&(h=b.value)}return h===null?null:[`outline-offset:${m.negative?ht(h):h}`]}),k("shadow",r(["box-shadow"],e.boxShadow,{},(m,h)=>h===null||h==="shadow"?m:null)),k("ring",m=>{let h=null;return m.restBase===""?h="3px":/^\d+$/.test(m.restBase)&&(h=`${m.restBase}px`),h===null?null:[`box-shadow:0 0 0 ${h} var(--tw-ring-color, rgb(59 130 246 / 0.5))`]}),k("ring",s(["--tw-ring-color"],{})),k("opacity",m=>{let h=zs(m.restBase);return h===null?null:[`opacity:${h}`]}),k("blur",m=>{let h=Ir(m.restBase===""?"DEFAULT":m.restBase,e.blur,null);return h===null?null:[`filter:blur(${Ao(h)})`]}),k("brightness",i("filter","brightness",!0)),k("contrast",i("filter","contrast",!0)),k("saturate",i("filter","saturate",!0)),k("hue-rotate",a("filter","hue-rotate")),k("drop-shadow",m=>{let h=Ir(m.restBase===""?"DEFAULT":m.restBase,e.dropShadow,null);return h===null?null:[`filter:drop-shadow(${Ao(h)})`]}),k("backdrop-blur",m=>{let h=Ir(m.restBase===""?"DEFAULT":m.restBase,e.blur,null);return h===null?null:[`backdrop-filter:blur(${Ao(h)})`]}),k("backdrop-brightness",i("backdrop-filter","brightness",!0)),k("backdrop-contrast",i("backdrop-filter","contrast",!0)),k("backdrop-saturate",i("backdrop-filter","saturate",!0)),k("backdrop-opacity",i("backdrop-filter","opacity",!0)),k("transition",m=>{let h=U$[m.restBase===""?"DEFAULT":m.restBase];if(h===void 0){let b=J(m.restBase);return b?[`transition-property:${b.value}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]:null}return[`transition-property:${h}`,`transition-timing-function:${e.transitionTimingFunction.DEFAULT}`,"transition-duration:150ms"]}),k("duration",m=>{if(/^\d+$/.test(m.restBase))return[`transition-duration:${m.restBase}ms`];let h=J(m.restBase);return h?[`transition-duration:${h.value}`]:null}),k("delay",m=>{if(/^\d+$/.test(m.restBase))return[`transition-delay:${m.restBase}ms`];let h=J(m.restBase);return h?[`transition-delay:${h.value}`]:null}),k("ease",r(["transition-timing-function"],e.transitionTimingFunction,{},null)),k("animate",m=>{if(m.restBase==="none")return["animation:none"];let h=F$[m.restBase];if(h)return{decls:[`animation:${h[0]}`],childSelector:null,keyframes:h[1]};let b=J(m.restBase);return b?[`animation:${b.value}`]:null}),k("translate-x",m=>{let h=xt(m.restBase,e.spacing,{keywords:{full:"100%"}});return h===null?null:[`--tw-translate-x:${m.negative?ht(h):h}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),k("translate-y",m=>{let h=xt(m.restBase,e.spacing,{keywords:{full:"100%"}});return h===null?null:[`--tw-translate-y:${m.negative?ht(h):h}`,"translate:var(--tw-translate-x, 0) var(--tw-translate-y, 0)"]}),k("rotate",a("rotate",null)),k("scale",m=>{let h=zs(m.restBase);return h===null?null:[`scale:${h}`]}),k("scale-x",m=>{let h=zs(m.restBase);return h===null?null:[`scale:${h} 1`]}),k("scale-y",m=>{let h=zs(m.restBase);return h===null?null:[`scale:1 ${h}`]}),k("skew-x",a("transform","skewX")),k("skew-y",a("transform","skewY")),k("cursor",m=>{if(z$.has(m.restBase))return[`cursor:${m.restBase}`];let h=J(m.restBase);return h?[`cursor:${h.value}`]:null}),k("will-change",m=>{let h=J(m.restBase);return h?[`will-change:${h.value}`]:null}),k("caret",s(["caret-color"],{})),k("accent",s(["accent-color"],{})),k("placeholder",s(["color"],{})),k("fill",s(["fill"],{})),k("stroke",s(["stroke"],{})),k("stroke",m=>{if(/^\d+$/.test(m.restBase))return[`stroke-width:${m.restBase}`];let h=J(m.restBase);return h&&(h.type==="length"||h.type==="number"||h.type===null&&js(h.value))?[`stroke-width:${h.value}`]:null}),k("aspect",m=>{let h=J(m.restBase);return h?[`aspect-ratio:${h.value}`]:null}),k("object",m=>{let h=J(m.restBase);return h?[`object-position:${h.value}`]:null}),k("content",m=>{let h=J(m.restBase);return h?[`content:${h.value}`]:null}),k("align",m=>{let h=J(m.restBase);return h?[`vertical-align:${h.value}`]:null}),k("list",m=>{let h=J(m.restBase);return h?[`list-style-type:${h.value}`]:null})];for(let m of f)g.push(m);let y=new Map,v=0;for(let[m,h]of Object.entries(j$))y.set(m,{decls:h.split(";"),childSelector:null,keyframes:null,order:v++});for(let m of g)m.order=v++;let w=m=>{let h=/^\[(--[\w-]+|[a-z-]+):(.+)\]$/.exec(m);return h?{decls:[`${h[1]}:${h[2].replace(/_/g," ")}`],childSelector:null,keyframes:null,order:v}:null};return{match:m=>{if(!m.negative&&!m.modifier){let h=y.get(m.base);if(h)return h}for(let h of g){let b=null;if(m.base===h.prefix?b="":m.base.startsWith(`${h.prefix}-`)&&(b=m.base.slice(h.prefix.length+1)),b===null)continue;let x=m.stem===h.prefix?"":m.stem.startsWith(`${h.prefix}-`)?m.stem.slice(h.prefix.length+1):b,E=h.fn({raw:m.raw,variants:m.variants,important:m.important,negative:m.negative,base:m.base,stem:m.stem,modifier:m.modifier,restBase:b,restStem:x});if(E!==null)return Array.isArray(E)?{decls:E,childSelector:null,keyframes:null,order:h.order}:{decls:E.decls,childSelector:E.childSelector,keyframes:E.keyframes,order:h.order}}return m.base.startsWith("[")?w(m.base):null}}};var fl=e=>{let t="";for(let s=0;s<e.length;s++){let r=e[s];s===0&&/\d/.test(r)?t+=`\\3${r} `:/[a-zA-Z0-9_-]/.test(r)?t+=r:t+=`\\${r}`}return t},Io={hover:":hover",focus:":focus","focus-within":":focus-within","focus-visible":":focus-visible",active:":active",visited:":visited",target:":target",first:":first-child",last:":last-child",only:":only-child",odd:":nth-child(odd)",even:":nth-child(even)","first-of-type":":first-of-type","last-of-type":":last-of-type","only-of-type":":only-of-type",empty:":empty",disabled:":disabled",enabled:":enabled",checked:":checked",indeterminate:":indeterminate",default:":default",required:":required",optional:":optional",valid:":valid",invalid:":invalid","in-range":":in-range","out-of-range":":out-of-range","placeholder-shown":":placeholder-shown",autofill:":autofill","read-only":":read-only",open:"[open]"},ag={before:"::before",after:"::after",placeholder:"::placeholder",file:"::file-selector-button",marker:"::marker",selection:"::selection","first-line":"::first-line","first-letter":"::first-letter",backdrop:"::backdrop"},lg={print:["print",3e5],"motion-reduce":["(prefers-reduced-motion: reduce)",31e4],"motion-safe":["(prefers-reduced-motion: no-preference)",31e4],portrait:["(orientation: portrait)",32e4],landscape:["(orientation: landscape)",32e4],"contrast-more":["(prefers-contrast: more)",33e4],"contrast-less":["(prefers-contrast: less)",33e4]},cg=e=>{let t=s=>parseInt(e[s]??"",10)||0;return(s,r)=>{let n=[],o="",i=[],a=0;for(let p of s){if(Io[p]!==void 0){o+=Io[p];continue}if(ag[p]!==void 0){o+=ag[p];continue}if(e[p]!==void 0){i.push(`(min-width: ${e[p]})`),a=Math.max(a,t(p));continue}if(p.startsWith("max-")&&e[p.slice(4)]!==void 0){let g=p.slice(4);i.push(`(max-width: ${parseInt(e[g]??"",10)-.02}px)`),a=Math.max(a,1e5+(1e5-t(g)));continue}if(lg[p]!==void 0){let[g,f]=lg[p];i.push(g),a=Math.max(a,f);continue}if(p==="dark"){n.push(":root.dark");continue}if(p==="ltr"||p==="rtl"){n.push(`[dir="${p}"]`);continue}if(p.startsWith("group-")){let g=Io[p.slice(6)];if(g===void 0)return null;n.push(`.group${g}`);continue}if(p.startsWith("peer-")){let g=Io[p.slice(5)];if(g===void 0)return null;n.push(`.peer${g} ~`);continue}if(p.startsWith("aria-")){let g=p.slice(5);g.startsWith("[")&&g.endsWith("]")?o+=`[aria-${Ns(g.slice(1,-1))}]`:o+=`[aria-${g}="true"]`;continue}if(p.startsWith("data-")){let g=p.slice(5);g.startsWith("[")&&g.endsWith("]")?o+=`[data-${Ns(g.slice(1,-1))}]`:o+=`[data-${g}]`;continue}if(p.startsWith("[")&&p.endsWith("]")){let g=Ns(p.slice(1,-1));if(!g.includes("&"))return null;let f=`.${fl(r)}${o}`,y=g.replaceAll("&",f);return{selector:n.length?`${n.join(" ")} ${y}`:y,medias:i,weight:a}}return null}let c=`.${fl(r)}${o}`;return{selector:n.length?`${n.join(" ")} ${c}`:c,medias:i,weight:a}}};var To=e=>{let t=new Map,s=new Set;for(let o of e){o.keyframes&&s.add(o.keyframes);let i=o.medias.join(" and "),a=t.get(i);a||t.set(i,a={weight:o.weight,rules:[]}),a.weight=Math.max(a.weight,o.weight),a.rules.push(o)}let r=Array.from(t.entries()).sort((o,i)=>o[0]===""?-1:i[0]===""?1:o[1].weight-i[1].weight||(o[0]<i[0]?-1:1)),n=[...Array.from(s).sort()];for(let[o,i]of r){i.rules.sort((c,d)=>c.order-d.order||(c.cls<d.cls?-1:c.cls>d.cls?1:0));let a=i.rules.map(c=>{let d=c.important?c.decls.map(p=>`${p} !important`).join(";"):c.decls.join(";");return`${c.selector}{${d}}`});o===""?n.push(...a):n.push(`@media ${o}{${a.join("")}}`)}return n.join(`
`)};var V$=/^(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\()/i,Eo=e=>typeof e=="string"&&V$.test(e.trim()),gl=(e={})=>{let t={};for(let[s,r]of Object.entries(e?.color??{}))Eo(r)&&(t[s]=`var(--color-${s})`);for(let[s,r]of Object.entries(e?.text??{}))s==="color"||t[s]||!Eo(r)||(t[s]=`var(--text-${s})`);return t},B$=e=>{let t={};for(let[s,r]of Object.entries(e??{}))typeof r=="string"&&/^[\d.]+(?:rem|px|em)$/.test(r.trim())&&(t[s]=`var(--text-${s})`);return t},$t=e=>({DEFAULT:`var(--color-${e})`,lighter:`var(--color-${e}-lighter)`,light:`var(--color-${e}-light)`,dark:`var(--color-${e}-dark)`,darker:`var(--color-${e}-darker)`}),dg={default:"var(--text-color)",muted:"var(--text-muted)",inverted:"var(--color-inverse)",canvas:"var(--canvas-background)",surface:$t("surface"),accent:$t("accent"),inverse:$t("inverse"),primary:$t("primary"),secondary:$t("secondary"),success:$t("success"),danger:$t("danger"),warning:$t("warning"),info:$t("info"),hover:"var(--color-hover)",focus:"var(--color-focus)",dim:"var(--border-color)",ide:{sidebar:"var(--ide-sidebar-background, var(--color-inverse))","sidebar-border":"var(--ide-sidebar-border, var(--color-surface))",content:"var(--ide-content-background, var(--color-inverse))"},"on-surface":"var(--color-on-surface)","on-accent":"var(--color-on-accent)","on-inverse":"var(--color-on-inverse)","on-primary":"var(--color-on-primary)","on-secondary":"var(--color-on-secondary)","on-success":"var(--color-on-success)","on-danger":"var(--color-on-danger)","on-warning":"var(--color-on-warning)","on-info":"var(--color-on-info)"},q$={inherit:"inherit",current:"currentColor",transparent:"transparent",black:"#000",white:"#fff"},rt={screens:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px","2xl":"1536px"},colors:{...q$,...dg},textColor:{DEFAULT:"var(--text-color)",bg:"var(--canvas-background)"},backgroundColor:{DEFAULT:"var(--canvas-background)",bg:"var(--canvas-background)"},borderColor:{DEFAULT:"var(--border-color)",bg:"var(--canvas-background)"},spacing:{px:"1px"},fontSize:{xs:["0.75rem","1rem"],sm:["0.875rem","1.25rem"],base:["1rem","1.5rem"],lg:["1.125rem","1.75rem"],xl:["1.25rem","1.75rem"],"2xl":["1.5rem","2rem"],"3xl":["1.875rem","2.25rem"],"4xl":["2.25rem","2.5rem"],"5xl":["3rem","1"],"6xl":["3.75rem","1"],"7xl":["4.5rem","1"],"8xl":["6rem","1"],"9xl":["8rem","1"]},fontWeight:{thin:"var(--font-thin, 100)",extralight:"var(--font-extralight, 200)",light:"var(--font-light, 300)",normal:"var(--font-normal, 400)",medium:"var(--font-medium, 500)",semibold:"var(--font-semibold, 600)",bold:"var(--font-bold, 700)",extrabold:"var(--font-extrabold, 800)",black:"var(--font-black, 900)"},fontFamily:{sans:'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',serif:'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',mono:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'},borderRadius:{none:"0px",xs:"0.125rem",sm:"0.25rem",DEFAULT:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem","2xl":"1rem","3xl":"1.5rem","4xl":"2rem",full:"9999px"},boxShadow:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)","2xl":"0 25px 50px -12px rgb(0 0 0 / 0.25)",inner:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",none:"0 0 #0000"},dropShadow:{sm:"0 1px 1px rgb(0 0 0 / 0.05)",DEFAULT:"0 1px 2px rgb(0 0 0 / 0.1)",md:"0 4px 3px rgb(0 0 0 / 0.07)",lg:"0 10px 8px rgb(0 0 0 / 0.04)",xl:"0 20px 13px rgb(0 0 0 / 0.03)","2xl":"0 25px 25px rgb(0 0 0 / 0.15)",none:"0 0 #0000"},lineHeight:{none:"1",tight:"1.25",snug:"1.375",normal:"1.5",relaxed:"1.625",loose:"2"},letterSpacing:{tighter:"-0.05em",tight:"-0.025em",normal:"0em",wide:"0.025em",wider:"0.05em",widest:"0.1em"},blur:{none:"0",sm:"4px",DEFAULT:"8px",md:"12px",lg:"16px",xl:"24px","2xl":"40px","3xl":"64px"},zIndex:{auto:"auto"},maxWidth:{none:"none",xs:"20rem",sm:"24rem",md:"28rem",lg:"32rem",xl:"36rem","2xl":"42rem","3xl":"48rem","4xl":"56rem","5xl":"64rem","6xl":"72rem","7xl":"80rem",prose:"65ch"},transitionTimingFunction:{DEFAULT:"cubic-bezier(0.4, 0, 0.2, 1)",linear:"linear",in:"cubic-bezier(0.4, 0, 1, 1)",out:"cubic-bezier(0, 0, 0.2, 1)","in-out":"cubic-bezier(0.4, 0, 0.2, 1)"}},Tr=(e,t,s=()=>!0)=>{let r={};for(let[n,o]of Object.entries(e??{}))typeof o=="string"&&s(n,o)&&(r[n]=`var(--${t}-${n})`);return r},W$=e=>{let t={};for(let[s,r]of Object.entries(e))typeof r=="string"&&!s.startsWith("on-")&&!e[`on-${s}`]&&(t[`on-${s}`]=`var(--color-on-${s})`);return t},H$=e=>{let t={};for(let[s,r]of Object.entries(e??{}))typeof r=="string"?t[s]=r:typeof r=="number"&&(t[s]=String(r));return t},Er=(e={},t={})=>{let s=t.palette===void 0?null:t.palette,r=gl(e),n=gl({color:e?.color}),o=s!==null?{...s,...rt.colors}:{...rt.colors};for(let[i,a]of Object.entries({...r,...W$(n)})){let c=o[i];o[i]=c&&typeof c=="object"?{...c,DEFAULT:a}:a}return{...rt,screens:{...rt.screens,...H$(e?.screens)},colors:o,spacing:{...rt.spacing,...Tr(e?.spacing,"spacing")},borderRadius:{...rt.borderRadius,...Tr(e?.radius,"radius")},boxShadow:{...rt.boxShadow,...Tr(e?.shadow,"shadow")},lineHeight:{...rt.lineHeight,...Tr(e?.leading,"leading")},fontSize:{...rt.fontSize,...B$(e?.text)},fontFamily:{...rt.fontFamily,...Tr(e?.font,"font",(i,a)=>i!=="google"&&i!=="size"&&!/^\d/.test(a)&&!Eo(a))}}};var bl=`*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--border-color,currentColor)}
::before,::after{--tw-content:''}`;var ug=(e={})=>{let t=e.theme===void 0?Er():e.theme,s=e.safelist===void 0?[]:e.safelist,r=ig(t),n=cg(t.screens),o=new Map,i=d=>{if(o.has(d))return o.get(d)??null;let p=a(d);return o.set(d,p),p},a=d=>{let p=pl(d);if(!p)return null;let g=r.match(p);if(!g)return null;let f=n(p.variants,d);return f?{cls:d,selector:g.childSelector!==null?f.selector+g.childSelector:f.selector,medias:f.medias,weight:f.weight,decls:g.decls,order:g.order,important:p.important,keyframes:g.keyframes===null?void 0:g.keyframes}:null};return{compile:i,generate:(d=[])=>{let p=[],g=[],f=[],y=new Set;for(let v of[...s,...d]){if(y.has(v))continue;y.add(v);let w=i(v);w?(p.push(v),f.push(w)):g.push(v)}return{css:To(f),matched:p,unknown:g}},stringify:To,theme:t}};var pg=(e,t={})=>{let s=t.doc??globalThis.document,r=t.raf??(I=>requestAnimationFrame(I)),n=t.preflight??!0,o=new Set,i=[],a=null,c=!1,d=null,p=()=>a||(a=s.querySelector("style[data-tw-runtime]"),a||(a=s.createElement("style"),a.setAttribute("data-tw-runtime",""),s.head.appendChild(a)),a),g=()=>{c=!1;let I=e.stringify(i),z=n?`${bl}
${I}`:I;p().textContent=z},f=()=>{c||(c=!0,r(g))},y=I=>{if(o.has(I))return;o.add(I);let z=e.compile(I);z?(i.push(z),f()):/[:[/]/.test(I)&&/[a-z]/i.test(I)&&!/^[a-z]+\/[a-z.+-]+$/.test(I)&&console.warn(`[tw] unknown class: ${I}`)},v=I=>{for(let z of I)y(z)},w=I=>{if(I.classList)for(let z of I.classList)y(z)},_=I=>{if(w(I),I.querySelectorAll)for(let z of I.querySelectorAll("[class]"))w(z)},m=I=>{for(let z of I)if(z.type==="attributes")w(z.target);else for(let G of z.addedNodes)G.nodeType===1&&_(G)},h={subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]},b=typeof WeakSet<"u"?new WeakSet:null,x=I=>{!I||b?.has(I)||(b?.add(I),_(I),d?.observe(I,h))};return{start:()=>{typeof MutationObserver<"u"&&(d=new MutationObserver(m)),x(s.documentElement),f()},stop:()=>{d?.disconnect(),d=null},addClasses:v,flush:g,seen:o,unknown:()=>[...o].filter(I=>!e.compile(I))}};var Do=class{runtime=null;start(t){if(this.runtime!==null)return;let s=ug({theme:Er(t)}),r=pg(s);r.start(),this.runtime=r}stop(){let t=this.runtime;this.runtime=null,t?.stop()}};await zl(Yf,{adapters:[new wo],stores:new _o,utilities:new Do});
